///|
fn workspace_status(stage : String) -> @html.Html {
  span(class="job-status", attrs=@html.Attrs::build().data_set("stage", stage)) <| [
    span(
      class="job-status-mark",
      attrs=@html.Attrs::build().aria_hidden("true"),
      "",
    ),
    span(workspace_stage_label(stage)),
  ]
}

///|
fn workspace_team(
  emit : @rabbita.Emit[Msg],
  model : Model,
  job : TodayTask,
  empty~ : String = "",
) -> @html.Html {
  let team = office_team(model, job)
  if team.is_empty() {
    return if empty.is_empty() { @html.nothing } else { p(empty) }
  }
  let specialists = team.filter(a => !a.parent.is_empty())
  let returned = specialists.filter(a => a.assignments[0].returned).length()
  div(
    class="workspace-team",
    attrs=@html.Attrs::build().aria_label(job.title + " 的团队"),
  ) <| [
    ..team
    .filter(a => a.parent.is_empty())
    .map(a => office_agent_button(emit, model, a, team, false)),
    if specialists.is_empty() {
      @html.nothing
    } else {
      small(
        class="team-count",
        "专员已交回 " +
        returned.to_string() +
        " / " +
        specialists.length().to_string(),
      )
    },
    ..specialists.map(a => office_agent_button(emit, model, a, team, false)),
  ]
}

///|
fn workspace_job_card(
  emit : @rabbita.Emit[Msg],
  model : Model,
  job : TodayTask,
  spotlight~ : Bool = false,
) -> @html.Html {
  let parent = workspace_parent(model, job)
  let stage = workspace_job_stage(model, job)
  let pinned = charter_is_critical_task(model.charter, job.id)
  let record = workspace_record(model, job)
  let command = products_text(products_field(record, "execution"), "command_id")
  let report = workspace_latest_report(model, job)
  let expected = @task_evidence.founder_expected(
    products_text(record, "remarks")
    .strip_prefix("验收标准：")
    .unwrap_or("")
    .to_owned(),
  )
  let card = button(
    type_="button",
    class="flow-job",
    attrs=@html.Attrs::build()
      .data_set("job-id", job.id)
      .data_set("parent", parent)
      .data_set("command", command)
      .data_set(
        "decision",
        if stage == "waiting_approval" ||
          !workspace_question(model, job).is_empty() {
          stage + workspace_question(model, job)
        } else {
          ""
        },
      )
      .data_set("report", report)
      .data_set("stage", stage)
      .data_set("receipt", workspace_receipt(model, job))
      .data_set("pinned", if pinned { "true" } else { "false" })
      .data_set("stage-spotlight", if spotlight { "true" } else { "false" })
      .aria_label(job.title + " · " + workspace_stage_label(stage))
      .title(job.title),
    on_click=emit(WorkspaceAction(Focus(job.id))),
  ) <| [
    span(class="flow-job-icon", attrs=@html.Attrs::build().aria_hidden("true")) <| [
      span(class="opc-glyph glyph-tasks", ""),
    ],
    div(class="flow-job-copy") <| [
      h3(job.title),
      workspace_status(stage),
      if !job.execution_error.is_empty() && stage == "failed" {
        p(class="flow-job-error", job.execution_error)
      } else {
        @html.nothing
      },
    ],
  ]
  div(class="work-chain", attrs=@html.Attrs::build().data_set("chain", job.id)) <| [
    card,
    workspace_team(emit, model, job),
    if !workspace_question(model, job).is_empty() {
      p(class="job-expected", workspace_question(model, job))
    } else {
      @html.nothing
    },
    if !report.is_empty() || workspace_needs_attention(model, job) {
      button(
        type_="button",
        class="workspace-quiet-button chain-output",
        on_click=emit(WorkspaceAction(FocusPane(job.id, "progress"))),
        workspace_action(model, job),
      )
    } else if !expected.is_empty() {
      p(class="job-expected", "应交 · " + expected.join("、"))
    } else {
      @html.nothing
    },
  ]
}

///|
fn workspace_action(model : Model, job : TodayTask) -> String {
  if !workspace_question(model, job).is_empty() {
    return "回答负责人"
  }
  match workspace_job_stage(model, job) {
    "pending" => "查看开工条件"
    "waiting_approval" => "查看待确认事项"
    "submitted" | "review" | "file_review" | "changed" => "核对交付"
    "adopted" | "accepted" => "查看已收版"
    "stopped" | "failed" => "查看恢复方式"
    _ => "查看进展"
  }
}

///|
fn workspace_branch_row(
  emit : @rabbita.Emit[Msg],
  model : Model,
  item : TodayTask,
  jobs : Array[TodayTask],
  accepted : Bool,
) -> @html.Html {
  let mut decisions = 0
  let mut issues = 0
  let mut reviews = 0
  let mut live = 0
  for job in jobs {
    let stage = workspace_job_stage(model, job)
    if !workspace_question(model, job).is_empty() || stage == "waiting_approval" {
      decisions += 1
    } else if ["failed", "runtime_unavailable", "stopped", "unknown"].contains(
        stage,
      ) {
      issues += 1
    } else if ["review", "submitted", "changed", "file_review"].contains(stage) {
      reviews += 1
    } else if ["running", "queued", "resuming", "revising", "stopping"].contains(
        stage,
      ) {
      live += 1
    }
  }
  let labels = []
  if decisions > 0 {
    labels.push(decisions.to_string() + " 待决定")
  }
  if issues > 0 {
    labels.push(issues.to_string() + " 异常")
  }
  if reviews > 0 {
    labels.push(reviews.to_string() + " 待核对")
  }
  if live > 0 && labels.is_empty() {
    labels.push(live.to_string() + " 进行中")
  }
  let status = if !labels.is_empty() {
    labels.join(" · ")
  } else if accepted {
    "已采纳"
  } else if jobs.is_empty() {
    "未安排"
  } else {
    workspace_stage_label(workspace_job_stage(model, jobs[0]))
  }
  button(
    type_="button",
    class="branch-row",
    attrs=@html.Attrs::build()
      .data_set("branch", item.id)
      .data_set("urgent", if decisions + issues > 0 { "true" } else { "false" })
      .aria_label("展开 " + item.title + " · " + status)
      .title(item.title),
    on_click=emit(WorkspaceAction(Prioritize(item.id))),
  ) <| [
    span(item.title),
    small(status),
  ]
}

///|
fn workspace_pin(
  emit : @rabbita.Emit[Msg],
  model : Model,
  id : String,
) -> @html.Html {
  let pinned = workspace_chosen(model) == id
  button(
    type_="button",
    class="workspace-quiet-button",
    on_click=emit(WorkspaceAction(Prioritize(if pinned { "" } else { id }))),
    if pinned {
      "恢复自动选择"
    } else {
      "固定为重点"
    },
  )
}

///|
fn workspace_goal_group(
  emit : @rabbita.Emit[Msg],
  model : Model,
  goal : TodayTask,
  jobs : Array[TodayTask],
  active~ : Bool,
  spotlight_task_id~ : String = "",
) -> @html.Html {
  let record = objective_metadata(model.today, goal.id)
  let accepted = products_field(record, "objective_result") is Object(_) &&
    goal.status == "done"
  let receipt = products_field(record, "objective_result")
  let recent = newest_tasks_first(model.today, jobs.copy())
  let target = if accepted {
    recent.iter().filter(t => t.id == products_text(receipt, "task_id")).next()
  } else if recent
    .iter()
    .filter(t => workspace_needs_attention(model, t))
    .next()
    is Some(urgent) {
    Some(urgent)
  } else if recent
    .iter()
    .filter(t => workspace_job_stage(model, t) == "running")
    .next()
    is Some(active) {
    Some(active)
  } else {
    recent.get(0)
  }
  let requirement = products_text(record, "remarks")
  let content = [
    article(
      class="flow-goal",
      attrs=@html.Attrs::build().data_set("goal-id", goal.id),
    ) <| [
      h2(goal.title),
      workspace_pin(emit, model, goal.id),
      if accepted {
        p(
          class="goal-state",
          "已采纳 · " + products_text(receipt, "summary"),
        )
      } else {
        @html.nothing
      },
      if target is Some(job) {
        primary_button(
          emit,
          WorkspaceAction(FocusPane(job.id, "progress")),
          if accepted && workspace_job_stage(model, job) == "adopted" {
            "查看已收版"
          } else {
            workspace_action(model, job)
          },
        )
      } else if !accepted {
        primary_button(emit, WorkspaceAction(Delegate(goal.id)), "安排工作")
      } else {
        @html.nothing
      },
      details(class="flow-goal-details") <| [
        summary("目标详情"),
        if requirement.is_empty() {
          @html.nothing
        } else {
          p(requirement)
        },
        secondary_button(
          emit,
          WorkspaceAction(ManageGoal(goal.id)),
          "管理目标",
        ),
      ],
    ],
    if jobs.is_empty() {
      @html.nothing
    } else {
      div(
        class="flow-jobs",
        attrs=@html.Attrs::build().aria_label("为此目标工作的任务"),
      ) <| jobs.map(job => {
        workspace_job_card(
          emit,
          model,
          job,
          spotlight=job.id == spotlight_task_id,
        )
      })
    },
  ]
  div(class="branch", attrs=@html.Attrs::build().data_set("root", goal.id)) <| [
    if active {
      @html.nothing
    } else {
      workspace_branch_row(emit, model, goal, jobs, accepted)
    },
    section(
      class="flow-group",
      hidden=!active,
      attrs=@html.Attrs::build().aria_label(goal.title),
    ) <| content,
  ]
}

///|
fn workspace_board(
  emit : @rabbita.Emit[Msg],
  model : Model,
  goals : Array[TodayTask],
  jobs : Array[TodayTask],
  spotlight_task_id : String,
  branch : String,
  project : String,
  ready : Bool,
) -> @html.Html {
  let grouped : Map[String, Array[TodayTask]] = Map([])
  let loose = []
  for goal in goals {
    grouped[goal.id] = []
  }
  for job in jobs {
    if grouped.get(workspace_parent(model, job)) is Some(group) {
      group.push(job)
    } else {
      loose.push(job)
    }
  }
  div(
    class="flow-board",
    attrs=@html.Attrs::build()
      .data_set("project-id", project)
      .data_set("ready", if ready { "true" } else { "false" }),
  ) <| [
    div(class="workspace-changes", ""),
    div(class="flow-wires", attrs=@html.Attrs::build().aria_hidden("true"), ""),
    ..[..goals, ..loose]
    .filter(t => t.id == branch)
    .map(t => {
      if grouped.get(t.id) is Some(children) {
        workspace_goal_group(
          emit,
          model,
          t,
          children,
          spotlight_task_id~,
          active=true,
        )
      } else {
        section(
          class="branch flow-solo",
          attrs=@html.Attrs::build().data_set("root", t.id),
        ) <| [
          workspace_pin(emit, model, t.id),
          workspace_job_card(emit, model, t),
        ]
      }
    }),
    ..goals
    .filter(g => g.id != branch)
    .map(g => {
      workspace_goal_group(
        emit,
        model,
        g,
        grouped[g.id],
        spotlight_task_id~,
        active=false,
      )
    }),
    ..loose
    .filter(j => j.id != branch)
    .map(j => {
      div(class="branch", attrs=@html.Attrs::build().data_set("root", j.id)) <| [
        workspace_branch_row(emit, model, j, [j], false),
        div(hidden=true) <| [
          workspace_job_card(emit, model, j),
        ],
      ]
    }),
  ]
}
