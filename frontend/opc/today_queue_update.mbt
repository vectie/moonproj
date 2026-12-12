///|
extern "js" fn today_observed_at() -> String =
  #| () => new Date().toISOString()

///|
fn today_tasks_url(project : String) -> String {
  "/api/company/tasks?project_id=" + dispatch_url_encode(project)
}

///|
fn today_load_tasks(emit : @rabbita.Emit[Msg], state : TodayState) -> Cmd {
  company_setup_get(today_tasks_url(state.project_id), (status, body) => {
    emit(
      TodayAction(
        TasksRead(
          state.actor,
          state.epoch,
          state.project_id,
          state.work_request,
          status,
          body,
          today_observed_at(),
        ),
      ),
    )
  })
}

///|
fn today_reconcile(
  emit : @rabbita.Emit[Msg],
  command : Cmd,
  model : Model,
) -> (Cmd, Model) {
  if model.today.actor == model.dispatch_task_actor_id {
    return (
      command,
      if model.page != Overview {
        {
          ..model,
          today: { ..model.today, filters: today_filters_initial(), },
        }
      } else {
        model
      },
    )
  }
  let next = {
    ..model,
    today: {
      ..today_initial(),
      actor: model.dispatch_task_actor_id,
      epoch: model.today.epoch + 1,
      project_state: if model.dispatch_task_actor_id.is_empty() {
        "unauthorized"
      } else {
        "idle"
      },
    },
  }
  if [Workspace, Overview, Objectives, Fleet].contains(next.page) &&
    !next.today.actor.is_empty() {
    let (read, refreshed) = today_update(emit, Refresh, next)
    (@cmd.batch([command, read]), refreshed)
  } else {
    (command, next)
  }
}

///|
fn today_update(
  emit : @rabbita.Emit[Msg],
  action : TodayMsg,
  model : Model,
) -> (Cmd, Model) {
  let state = model.today
  match action {
    NewObjective => objective_prepare(emit, model, None)
    DelegateObjective(id) => objective_prepare(emit, model, Some(id))
    ReviseObjective(id, work) =>
      objective_request_changes(emit, model, id, work)
    AcceptObjective(id, work) => objective_accept(emit, model, id, work)
    ObjectiveAccepted(actor, epoch, project, id, status, body) => {
      if actor != state.actor ||
        actor != model.dispatch_task_actor_id ||
        epoch != state.epoch ||
        project != state.project_id {
        return (none, model)
      }
      let result = @json.parse(body) catch { _ => Json::null() }
      if status >= 200 &&
        status < 300 &&
        products_text(products_field(result, "task"), "task_id") == id &&
        products_text(products_field(result, "task"), "state") == "done" {
        today_update(emit, RefreshTasks, {
          ..model,
          notice: "已记录你的目标接受决定。",
        })
      } else {
        (
          none,
          {
            ..model,
            notice: "目标接受结果尚未确认，请刷新核对后重试。" +
            products_text(result, "error"),
          },
        )
      }
    }
    Filter(actor, epoch, request, field, value) => {
      if model.page != Overview ||
        state.scope != "all" ||
        actor.is_empty() ||
        actor != state.actor ||
        actor != model.dispatch_task_actor_id ||
        epoch != state.epoch ||
        request != state.work_request {
        return (none, model)
      }
      let filters = today_filters_change(state, field, value)
      (none, { ..model, today: { ..state, filters, }, })
    }
    ChooseAll => today_portfolio_start(emit, model, false)
    RetryFailed => today_portfolio_start(emit, model, true)
    RetryProject(id) => today_portfolio_retry(emit, model, id)
    Refresh => {
      if state.actor.is_empty() || state.actor != model.dispatch_task_actor_id {
        return (
          emit(CompanySetupAction(Refresh)),
          {
            ..model,
            today: {
              ..state,
              project_state: "unauthorized",
              tasks: [],
              projects: [],
              project_id: "",
              work_state: "idle",
              observed_at: "",
              project_reads: [],
              project_request: state.project_request + 1,
              work_request: state.work_request + 1,
            },
          },
        )
      }
      let next = {
        ..state,
        project_state: "loading",
        project_note: "",
        projects: [],
        project_request: state.project_request + 1,
        work_request: state.work_request + 1,
        tasks: [],
        work_state: "idle",
        observed_at: "",
        project_reads: [],
      }
      (
        company_setup_get("/api/company/projects", (status, body) => {
          emit(
            TodayAction(
              ProjectListRead(
                next.actor,
                next.epoch,
                next.project_request,
                status,
                body,
              ),
            ),
          )
        }),
        { ..model, today: next, },
      )
    }
    ProjectListRead(actor, epoch, request, status, body) => {
      if actor != state.actor ||
        actor != model.dispatch_task_actor_id ||
        epoch != state.epoch ||
        request != state.project_request ||
        state.project_state != "loading" {
        return (none, model)
      }
      let read_state = products_read_state(status, body)
      let root = @json.parse(body) catch { _ => Json::null() }
      let projects = if read_state == "ready" &&
        !(products_field(root, "success") is False) {
        products_decode_projects(body)
      } else {
        None
      }
      match projects {
        None =>
          (
            none,
            {
              ..model,
              today: {
                ..state,
                projects: [],
                tasks: [],
                project_id: "",
                observed_at: "",
                project_reads: [],
                work_state: "idle",
                project_state: if read_state == "ready" {
                  "invalid"
                } else {
                  read_state
                },
              },
            },
          )
        Some(projects) => {
          let next = {
            ..state,
            projects,
            scope: if [Workspace, Objectives].contains(model.page) {
              "project"
            } else {
              state.scope
            },
            project_state: if projects.is_empty() {
              "empty"
            } else {
              "ready"
            },
            project_note: products_project_note(body),
            project_id: if projects.any(project => {
                project.id == state.project_id
              }) {
              state.project_id
            } else if [Workspace, Objectives, Fleet].contains(model.page) &&
              projects.length() == 1 {
              projects[0].id
            } else {
              ""
            },
          }
          let loaded = { ..model, today: next, }
          if next.scope == "all" {
            today_portfolio_start(emit, loaded, false)
          } else if next.project_id.is_empty() && model.page == Fleet {
            today_portfolio_start(emit, loaded, false)
          } else if next.project_id.is_empty() {
            (none, loaded)
          } else {
            today_update(emit, RefreshTasks, loaded)
          }
        }
      }
    }
    ChooseProject(id) => {
      if state.project_state != "ready" ||
        !state.projects.any(project => project.id == id) {
        return (none, model)
      }
      today_update(emit, RefreshTasks, {
        ..model,
        today: {
          ..state,
          scope: "project",
          filters: today_filters_initial(),
          project_reads: [],
          project_id: id,
          observed_at: "",
        },
      })
    }
    RefreshTasks => {
      if state.scope == "all" {
        return today_portfolio_start(emit, model, false)
      }
      if state.actor.is_empty() ||
        state.actor != model.dispatch_task_actor_id ||
        state.project_state != "ready" ||
        !state.projects.any(project => project.id == state.project_id) {
        return (none, model)
      }
      let next = {
        ..state,
        tasks: [],
        work_state: "loading",
        work_request: state.work_request + 1,
      }
      (today_load_tasks(emit, next), { ..model, today: next, })
    }
    TasksRead(actor, epoch, project, request, status, body, observed_at) => {
      if state.scope == "all" {
        return today_portfolio_read(
          emit, model, actor, epoch, project, request, status, body, observed_at,
        )
      }
      if actor != state.actor ||
        actor != model.dispatch_task_actor_id ||
        epoch != state.epoch ||
        project != state.project_id ||
        request != state.work_request ||
        state.project_state != "ready" ||
        state.work_state != "loading" {
        return (none, model)
      }
      let read_state = products_read_state(status, body)
      let tasks = if read_state == "ready" {
        today_decode_tasks(body, project)
      } else {
        None
      }
      match tasks {
        None =>
          (
            none,
            {
              ..model,
              today: {
                ..state,
                tasks: if model.page == Workspace {
                  state.tasks
                } else {
                  []
                },
                work_state: if read_state == "ready" {
                  "invalid"
                } else {
                  read_state
                },
              },
            },
          )
        Some(tasks) =>
          (
            none,
            {
              ..model,
              today: {
                ..state,
                tasks,
                task_metadata: objective_read_metadata(body),
                work_state: if tasks.is_empty() {
                  "empty"
                } else {
                  "ready"
                },
                observed_at,
              },
            },
          )
      }
    }
    OpenTask(id) => {
      if state.scope == "all" {
        if state.actor != model.dispatch_task_actor_id ||
          !["ready", "empty"].contains(state.project_state) ||
          today_portfolio_tasks(state).filter(task => task.id == id).length() !=
          1 {
          return (none, model)
        }
        guard state.project_reads
          .iter()
          .filter(row => {
            today_portfolio_success(row) && row.tasks.any(t => t.id == id)
          })
          .next()
          is Some(row) else {
          return (none, model)
        }
        return today_update(emit, OpenTask(id), {
          ..model,
          today: {
            ..state,
            scope: "project",
            project_id: row.project.id,
            work_state: row.state,
            tasks: row.tasks,
            observed_at: row.observed_at,
          },
        })
      }
      if state.work_state != "ready" ||
        state.actor != model.dispatch_task_actor_id ||
        !state.tasks.any(task => {
          task.id == id && task.project_id == state.project_id
        }) {
        return (none, model)
      }
      if model.page == Objectives ||
        products_text(objective_metadata(state, id), "taskType") == "key_node" {
        open_dispatch_task(
          emit,
          { ..model, dispatch_task_open_id: id, },
          page=Objectives,
        )
      } else {
        workspace_update(emit, model, FocusPane(id, "progress"))
      }
    }
  }
}
