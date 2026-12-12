///|
fn workspace_test_model() -> Model {
  let base = objectives_test_model()
  let first = {
    ..today_test_task("work-1", "", "pending"),
    title: "1 · 研究计划：核对方法",
  }
  let second = {
    ..first,
    id: "work-2",
    title: "2 · 开题答辩：核对讲稿",
  }
  let third = {
    ..first,
    id: "work-3",
    title: "3 · 学位论文：核对证据",
  }
  {
    ..base,
    page: Workspace,
    workspace: workspace_initial(),
    today: {
      ..base.today,
      tasks: [base.today.tasks[0], third, first, second],
      task_metadata: {
        "goal-1": {
          "taskType": "key_node",
          "remarks": "可追溯的最终论文",
        },
        "work-1": {
          "taskType": "task",
          "parentTaskGuid": "goal-1",
          "sortOrder": 1,
          "source_context": {
            "reference": "http://127.0.0.1:4201/?workspace=book-research&activity=wiki&path=wiki/proposal.md",
          },
        },
        "work-2": {
          "taskType": "task",
          "parentTaskGuid": "goal-1",
          "sortOrder": 2,
        },
        "work-3": {
          "taskType": "task",
          "parentTaskGuid": "goal-1",
          "sortOrder": 3,
        },
      },
    },
  }
}

///|
test "returning from a restored task reads the idle desktop without starting work" {
  drafts_navigation_setup(
    "https://example.test/?page=dispatch&task=work-1", "dock",
  )
  defer drafts_navigation_cleanup()
  let base = workspace_test_model()
  let (command, next) = update(_ => none, WorkspaceAction(Flow), {
    ..base,
    page: Dispatch,
    today: { ..today_initial(), actor: base.dispatch_task_actor_id, },
  })
  drafts_test_execute(command)
  assert_eq(next.page, Workspace)
  assert_eq(next.today.project_state, "loading")
  assert_eq(drafts_navigation_requests(), "GET /api/company/projects")
}

///|
test "no execution does not imply delegation and acceptance is revision specific" {
  let base = workspace_test_model()
  let html = products_test_html(base)
  assert_false(html.contains("按计划推进"))
  assert_false(html.contains("项委派执行"))
  let job = workspace_jobs(base)[0]
  let meta = base.today.task_metadata.copy()
  meta["goal-1"] = {
    "taskType": "key_node",
    "objective_result": { "task_id": "work-1", "report_id": "DELIVERY-one" },
  }
  let model = { ..base, today: { ..base.today, task_metadata: meta, }, }
  for command in ["one", "two"] {
    meta["work-1"] = {
      "parentTaskGuid": "goal-1",
      "execution": { "state": "completed", "command_id": Json::string(command) },
    }
    assert_eq(workspace_needs_attention(model, job), command == "two")
  }
}

///|
test "workspace is the default and all existing routes remain available" {
  assert_eq(initial_model().page, Workspace)
  assert_eq(page_route_parse("workspace"), Some(Workspace))
  assert_eq(page_route_parse(page_route_token(Objectives)), Some(Objectives))
  assert_eq(page_route_parse("dispatch"), Some(Dispatch))
}

///|
test "dock jobs are real regular tasks in explicit order, never goal-as-agent apps" {
  let model = workspace_test_model()
  assert_eq(workspace_jobs(model).map(t => t.id), ["work-1", "work-2", "work-3"])
  let html = products_test_html(model)
  assert_true(html.contains("工作应用 Dock"))
  assert_true(html.contains("工作关系图"))
  assert_true(html.contains("data-parent=\"goal-1\""))
  assert_true(html.contains("data-chain=\"work-2\""))
  assert_false(html.contains("data-dock-job=\"goal-1\""))
  assert_eq(
    workspace_job_name("2 · 开题答辩：核对讲稿"),
    "2 · 开题答辩",
  )
  assert_true(
    workspace_jobs({ ..model, dispatch_task_actor_id: "other", }).is_empty(),
  )
}

///|
test "execution end and worker completion cannot become accepted delivery" {
  let task = workspace_jobs(workspace_test_model())[0]
  assert_eq(
    workspace_stage({ "execution": { "state": "completed" } }, task),
    "review",
  )
  assert_eq(
    workspace_stage(
      { "execution": { "state": "running", "control_state": "stopped" } },
      task,
    ),
    "stopped",
  )
  assert_eq(
    workspace_stage(
      { "execution": { "state": "completed", "control_state": "revising" } },
      task,
    ),
    "revising",
  )
  assert_eq(
    workspace_stage(
      {
        "selected_delivery_source": {
          "type": "continuation",
          "command_id": "missing",
        },
      },
      task,
    ),
    "unknown",
  )
  assert_eq(workspace_stage({ "accepted_report_id": "R" }, task), "accepted")
  assert_eq(workspace_stage({}, { ..task, status: "in_progress", }), "unknown")
}

///|
test "a newer collection revision supersedes an older focused task snapshot" {
  let base = workspace_test_model()
  let task = workspace_jobs(base)[0]
  let metadata = base.today.task_metadata.copy()
  metadata[task.id] = { "revision": 4, "execution": { "state": "completed" } }
  let model = {
    ..base,
    dispatch_task_id: task.id,
    dispatch_task_project_id: task.project_id,
    dispatch_offer_task: { "revision": 3, "execution": { "state": "running" } },
    today: { ..base.today, task_metadata: metadata, },
  }
  assert_eq(workspace_stage(workspace_record(model, task), task), "review")
}

///|
test "only a goal's exact selected report is a contribution receipt" {
  let base = workspace_test_model()
  let task = workspace_jobs(base)[0]
  assert_eq(workspace_receipt(base, task), "")
  let metadata = base.today.task_metadata.copy()
  metadata["goal-1"] = {
    "taskType": "key_node",
    "objective_result": { "task_id": "work-2", "report_id": "R2" },
  }
  let model = { ..base, today: { ..base.today, task_metadata: metadata, }, }
  assert_eq(workspace_receipt(model, task), "")
  assert_eq(workspace_receipt(model, workspace_jobs(model)[1]), "R2")
}

///|
test "opening and minimizing job apps only select and read, never start or stop work" {
  drafts_navigation_setup("https://example.test/?page=workspace", "dock")
  defer drafts_navigation_cleanup()
  let (command, opened) = update(
    _ => none,
    WorkspaceAction(Focus("work-1")),
    workspace_test_model(),
  )
  drafts_test_execute(command)
  assert_eq(opened.page, Workspace)
  assert_eq(opened.workspace.job, "work-1")
  assert_eq(opened.dispatch_task_pending_action, "load")
  assert_true(
    drafts_navigation_requests().contains("GET /api/company/tasks/work-1"),
  )
  assert_false(drafts_navigation_requests().contains("POST"))
  let (command, flow) = update(_ => none, WorkspaceAction(Flow), opened)
  drafts_test_execute(command)
  assert_eq(flow.workspace.job, "")
  assert_eq(flow.dispatch_task_id, "work-1")
  assert_eq(flow.dispatch_task_selection, opened.dispatch_task_selection)
  assert_false(drafts_navigation_requests().contains("stop"))
  let (_, untouched) = update(
    _ => none,
    WorkspaceAction(Focus("missing")),
    flow,
  )
  assert_eq(untouched.workspace.job, "")
}

///|
test "workspace deep links restore exactly one job, without moving into legacy Dispatch" {
  drafts_navigation_setup(
    "https://example.test/?page=workspace&task=work-2", "dock",
  )
  defer drafts_navigation_cleanup()
  let (_, model) = restore_page_route(
    _ => none,
    Workspace,
    "work-2",
    workspace_test_model(),
  )
  assert_eq(model.page, Workspace)
  assert_eq(model.workspace.job, "work-2")
  assert_eq(model.dispatch_task_id, "work-2")
  assert_true(dispatch_work_page(model))
  assert_eq(
    workspace_current_job({
      ..model,
      workspace: { ..model.workspace, job: "missing", pane: "progress", },
    }),
    None,
  )
}

///|
test "quiet flow refresh retains jobs and stale callbacks cannot replace the current company" {
  let base = workspace_test_model()
  let base = {
    ..base,
    today: { ..base.today, observed_at: "2026-11-24T12:00:00Z", },
  }
  let (_, loading) = workspace_update(_ => none, base, Refresh)
  assert_eq(loading.today.work_state, "loading")
  assert_eq(workspace_jobs(loading).length(), 3)
  let (_, failed) = today_update(
    _ => none,
    TasksRead(
      "founder",
      loading.today.epoch,
      "project-a",
      loading.today.work_request,
      503,
      "{}",
      "",
    ),
    loading,
  )
  assert_eq(workspace_jobs(failed).length(), 3)
  assert_true(
    products_test_html(failed).contains("保留上次读回的记录"),
  )
  let (_, stale) = workspace_update(
    _ => none,
    loading,
    Tick("founder", base.today.epoch, "project-a", base.today.work_request),
  )
  assert_eq(stale.today.work_request, loading.today.work_request)
  let (_, elsewhere) = workspace_update(
    _ => none,
    { ..base, page: Guide, },
    Tick("founder", base.today.epoch, "project-a", base.today.work_request),
  )
  assert_eq(elsewhere.today.work_state, "ready")
}

///|
test "legacy destinations retain the app host without duplicating the company flow or dock" {
  let html = products_test_html({ ..workspace_test_model(), page: Guide, })
  assert_true(html.contains("data-job-app-host"))
  assert_false(html.contains("data-dock-job="))
  assert_false(html.contains("class=\"flow-board\""))
}

///|
test "desktop names real inactivity, keeps selected job accessible and others in the picker" {
  let base = workspace_test_model()
  let tasks = base.today.tasks.copy()
  for i in 4..<11 {
    tasks.push({
      ..tasks[1],
      id: "work-" + i.to_string(),
      title: "Long title — " + i.to_string(),
    })
  }
  let model = {
    ..base,
    today: { ..base.today, tasks, },
    workspace: { ..base.workspace, job: "work-1", recent: ["work-2"], },
  }
  let jobs = newest_tasks_first(model.today, workspace_jobs(model))
  let dock = workspace_dock_jobs(model, jobs)
  assert_eq(dock.length(), 4)
  assert_true(dock.any(j => j.id == "work-1"))
  assert_true(dock.any(j => j.id == "work-2"))
  assert_eq(workspace_job_name("Long title — 7"), "Long title")
  let html = products_test_html(model)
  assert_false(html.contains("class=\"flow-board\""))
  let desktop = products_test_html({ ..model, workspace: workspace_initial(), })
  assert_true(desktop.contains("10 项未记录启动"))
  assert_true(html.contains("切换任务"))
  assert_true(html.contains("Long title — 7"))
}

///|
test "desktop starts across projects, isolates a failure and opens only the owning project" {
  drafts_navigation_setup("https://example.test/", "root")
  defer drafts_navigation_cleanup()
  let all = today_flows_projects({
    ..today_flows_initial("actor-a"),
    page: Workspace,
  })
  assert_eq(all.today.scope, "all")
  let first = portfolio_reply(
    all,
    "project-a",
    200,
    today_flows_tasks_body("A", "project-a"),
  )
  let second = portfolio_reply(
    first,
    "project-b",
    200,
    today_flows_tasks_body("B", "project-b"),
  )
  let done = portfolio_reply(second, "project A/&?#", 503, "")
  let html = products_test_html(done)
  for label in ["全公司", "Actual task A", "Actual task B", "重试读取"] {
    assert_true(html.contains(label))
  }
  let (_, opened) = update(
    _ => none,
    WorkspaceAction(FocusPane("B", "materials")),
    done,
  )
  assert_eq(opened.today.project_id, "project-b")
  assert_eq(opened.workspace.pane, "materials")
  assert_eq(workspace_jobs(opened).map(j => j.id), ["B"])
  let (_, home) = update(_ => none, WorkspaceAction(Flow), opened)
  assert_eq(home.today.scope, "all")
  assert_eq(home.workspace.job, "")
  let (_, refreshed) = update(_ => none, WorkspaceAction(Refresh), done)
  assert_eq(workspace_jobs(refreshed).length(), 2)
  assert_true(today_portfolio_busy(refreshed.today))
  let (_, scoped) = update(_ => none, WorkspaceAction(Scope("project-a")), done)
  assert_eq(scoped.today.project_id, "project-a")
  assert_true(scoped.today.project_reads.is_empty())
  let (_, restored) = update(_ => none, WorkspaceAction(Scope("")), scoped)
  assert_eq(restored.today.scope, "all")
}

///|
test "real stopped team survives layout switch and inspection never opens a different job" {
  let model = { ..office_test_model(), page: Workspace, }
  let team = office_agents(model)
  let (_, selected) = update(
    _ => none,
    WorkspaceAction(Member("work-1", team[1].key)),
    model,
  )
  assert_eq(selected.office.pending_task, "work-1")
  let (_, changed) = update(
    _ => none,
    WorkspaceAction(Layout("team")),
    selected,
  )
  let html = products_test_html(changed)
  for
    label in [
      "成员工作详情", "专员 1", "已停止", "已交回", "Agent 编队",
    ] {
    assert_true(html.contains(label))
  }
  assert_eq(changed.workspace.job, "")
  assert_eq(changed.office.selected, team[1].key)
  let (_, closed) = update(_ => none, OfficeAction(Close), changed)
  assert_true(closed.office.selected.is_empty())
  assert_eq(closed.dispatch_task_id, model.dispatch_task_id)
  let (_, opened) = update(
    _ => none,
    WorkspaceAction(FocusPane("work-1", "materials")),
    closed,
  )
  assert_true(products_test_html(opened).contains("本次团队"))
  assert_false(products_test_html(opened).contains("class=\"flow-board\""))
}

///|
test "the same materials stay mounted when collapsing the working team" {
  let model = workspace_test_model()
  let (_, opened) = update(_ => none, WorkspaceAction(Focus("work-1")), model)
  assert_eq(opened.workspace.pane, "materials")
  assert_true(opened.workspace.expanded)
  let (_, hidden) = update(_ => none, WorkspaceAction(ToggleTeam), opened)
  assert_false(hidden.workspace.expanded)
  assert_eq(hidden.workspace.job, "work-1")
  let html = products_test_html(hidden)
  assert_true(html.contains("data-split=\"true\""))
  assert_true(html.contains("data-visible=\"true\""))
  assert_true(html.contains("展开团队"))
  let (_, progress) = update(
    _ => none,
    WorkspaceAction(Pane("progress")),
    hidden,
  )
  assert_true(progress.workspace.expanded)
  assert_eq(progress.workspace.job, hidden.workspace.job)
  assert_true(products_test_html(progress).contains("data-visible=\"true\""))
}

///|
test "distinct jobs with identical titles are named in the picker without changing their records" {
  let first = workspace_jobs(workspace_test_model())[0]
  let names = workspace_dock_names([{ ..first, id: "new", }, first])
  assert_eq(names[first.id], "1 · " + first.title)
  assert_eq(names["new"], "2 · " + first.title)
  assert_eq(workspace_dock_names([first])[first.id], first.title)
}

///|
test "count only confirmed worker returns, not a stopped sibling or a failed worker" {
  let model = { ..office_test_model(), page: Workspace, }
  let html = products_test_html(model)
  assert_true(html.contains("专员已交回 1 / 2"))
  let team = office_agents(model)
  let child = team.filter(a => !a.parent.is_empty() && a.assignments[0].returned)[0]
  assert_eq(office_assignment_label(child.assignments[0]), "已交回")
  assert_eq(
    office_assignment_label({ ..child.assignments[0], returned: false, }),
    "执行结束",
  )
  assert_eq(
    office_assignment_label({
      ..child.assignments[0],
      stage: "执行失败",
      returned: false,
    }),
    "遇到问题",
  )
}

///|
test "a job with a submitted matched version is not an adopted goal" {
  let model = workspace_test_model()
  let job = workspace_jobs(model)[0]
  model.today.task_metadata[job.id] = {
    "status": "submitted",
    "execution": { "command_id": "r", "state": "completed" },
    "latest_file_report": "DELIVERY-r",
  }
  assert_eq(workspace_job_stage(model, job), "submitted")
  assert_eq(workspace_stage_label("submitted"), "待我验收")
}

///|
test "opening a detail without a report join cannot erase the portfolio version" {
  let model = workspace_test_model()
  let job = workspace_jobs(model)[0]
  model.today.task_metadata[job.id] = {
    "latest_file_report": "DELIVERY-r",
    "revision": 4,
  }
  let opened = {
    ..model,
    dispatch_task_id: job.id,
    dispatch_task_project_id: job.project_id,
    dispatch_offer_task: {
      "revision": 5,
      "execution": { "command_id": "r", "state": "completed" },
      "status": "in_progress",
      "latest_file_report": Json::null(),
    },
  }
  assert_eq(workspace_latest_report(opened, job), "DELIVERY-r")
  assert_eq(workspace_job_stage(opened, job), "submitted")
  assert_true(products_test_html(opened).contains("data-report=\"DELIVERY-r\""))
}

///|
test "one founder choice across projects, independent work and return" {
  let model = workspace_test_model()
  let goal = model.today.tasks[0]
  let other = { ..goal, id: "goal-2", project_id: "other", }
  let loose = { ..other, id: "loose", status: "pending", }
  let goals = [goal, other]
  let jobs = [..workspace_jobs(model), loose]
  let (_, pinned) = update(
    _ => none,
    WorkspaceAction(Prioritize(other.id)),
    model,
  )
  assert_eq(
    workspace_main_branch(pinned, goals, jobs, "work-1"),
    ("other", "goal-2"),
  )
  let (_, back) = update(_ => none, WorkspaceAction(Flow), pinned)
  assert_eq(
    workspace_main_branch(back, goals, jobs, "work-1"),
    ("other", "goal-2"),
  )
  let (_, selected) = update(
    _ => none,
    WorkspaceAction(Prioritize(loose.id)),
    model,
  )
  assert_eq(
    workspace_main_branch(selected, goals, jobs, "work-1"),
    ("other", "loose"),
  )
  assert_eq(
    workspace_main_branch(selected, [goal], workspace_jobs(model), "work-1"),
    (goal.project_id, goal.id),
  )
}
