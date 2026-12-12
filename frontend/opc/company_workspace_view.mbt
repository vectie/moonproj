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
  div(
    class="workspace-team",
    attrs=@html.Attrs::build().aria_label(job.title + " 的团队"),
  ) <| team.map(agent => office_agent_button(emit, model, agent, team, false))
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
      .data_set("report", products_text(record, "latest_file_report"))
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
      if expected.is_empty() {
        @html.nothing
      } else {
        p(class="job-expected", "应交 · " + expected.join("、"))
      },
      if !job.execution_error.is_empty() && stage == "failed" {
        p(class="flow-job-error", job.execution_error)
      } else {
        @html.nothing
      },
    ],
  ]
  div(class="work-chain", attrs=@html.Attrs::build().data_set("chain", job.id)) <| [
    if !model.charter.persisted {
      card
    } else {
      div(
        class="flow-job-row",
        attrs=@html.Attrs::build().data_set(
          "pinned",
          if pinned {
            "true"
          } else {
            "false"
          },
        ),
      ) <| [
        card,
        button(
          type_="button",
          class="workspace-quiet-button flow-job-priority-toggle",
          disabled=model.charter.saving,
          attrs=@html.Attrs::build()
            .aria_pressed(if pinned { "true" } else { "false" })
            .aria_label(
              if pinned {
                "取消关注：" + job.title
              } else {
                "关注：" + job.title
              },
            )
            .title(if pinned { "取消关注" } else { "关注" }),
          on_click=emit(CharterAction(ToggleCriticalTask(job.id))),
          if pinned {
            "已关注"
          } else {
            "关注"
          },
        ),
      ]
    },
    workspace_team(emit, model, job),
  ]
}

///|
fn workspace_goal_group(
  emit : @rabbita.Emit[Msg],
  model : Model,
  goal : TodayTask,
  jobs : Array[TodayTask],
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
  section(class="flow-group", attrs=@html.Attrs::build().aria_label(goal.title)) <| [
    article(
      class="flow-goal",
      attrs=@html.Attrs::build().data_set("goal-id", goal.id),
    ) <| [
      h2(goal.title),
      if !requirement.is_empty() {
        details(class="flow-goal-details") <| [
          summary("交付要求"),
          p(requirement),
        ]
      } else {
        @html.nothing
      },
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
          if accepted {
            "查看已收版"
          } else if ["file_review", "review"].contains(
              workspace_job_stage(model, job),
            ) {
            "检查交付"
          } else {
            "继续工作"
          },
        )
      } else {
        @html.nothing
      },
      button(
        type_="button",
        class="workspace-quiet-button",
        on_click=emit(WorkspaceAction(ManageGoal(goal.id))),
        "管理目标",
      ),
    ],
    div(
      class="flow-jobs",
      attrs=@html.Attrs::build().aria_label("为此目标工作的任务"),
    ) <| (if jobs.is_empty() {
      [
        p("尚未安排工作。"),
        primary_button(emit, WorkspaceAction(Delegate(goal.id)), "安排工作"),
      ]
    } else {
      jobs.map(job => {
        workspace_job_card(
          emit,
          model,
          job,
          spotlight=!spotlight_task_id.is_empty() && job.id == spotlight_task_id,
        )
      })
    }),
  ]
}

///|
fn workspace_agent_short_name(name : String) -> String {
  name.split("（").next().unwrap_or(name[:]).to_owned()
}

///|
fn workspace_standing_agents(model : Model) -> Array[CharterRole] {
  match model.charter.charter {
    Some(charter) => charter.roles.filter(r => r.kind == "agent")
    None => []
  }
}

///|
fn workspace_agent_sheet_view(
  emit : @rabbita.Emit[Msg],
  model : Model,
) -> @html.Html {
  if model.workspace.focused_agent.is_empty() {
    return @html.nothing
  }
  match model.charter.charter {
    None => @html.nothing
    Some(charter) =>
      match
        charter.roles.filter(r => r.id == model.workspace.focused_agent).get(0) {
        None => @html.nothing
        Some(role) =>
          div(
            class="desktop-sheet-backdrop",
            attrs=@html.Attrs::build().data_set("desktop-sheet", "agent"),
          ) <| [
            button(
              type_="button",
              class="desktop-sheet-scrim",
              attrs=@html.Attrs::build().aria_label("关闭智能体详情"),
              on_click=emit(WorkspaceAction(CloseSheet)),
              "",
            ),
            section(
              class="desktop-sheet desktop-sheet-compact",
              attrs=@html.Attrs::build().role("dialog").aria_label(role.name),
            ) <| [
              header(class="desktop-sheet-bar") <| [
                div(class="desktop-sheet-bar-title") <| [
                  small(charter_tier_title(role.tier)),
                  h2(role.name),
                ],
                div(class="desktop-sheet-bar-actions") <| [
                  button(
                    type_="button",
                    class="workspace-quiet-button",
                    on_click=emit(WorkspaceAction(Tab("org"))),
                    "查看完整组织",
                  ),
                  button(
                    type_="button",
                    class="workspace-quiet-button desktop-sheet-close",
                    on_click=emit(WorkspaceAction(CloseSheet)),
                    "× 返回桌面",
                  ),
                ],
              ],
              div(class="desktop-sheet-body") <| [
                charter_role_card(charter, role),
              ],
            ],
          ]
      }
  }
}

///|
fn workspace_overlay_sheet_view(
  emit : @rabbita.Emit[Msg],
  model : Model,
) -> @html.Html {
  if model.page != Workspace {
    return @html.nothing
  }
  if !model.office.selected.is_empty() {
    let team = office_agents(model)
    return div(
      class="desktop-sheet-backdrop member-sheet",
      attrs=@html.Attrs::build().data_set("desktop-sheet", "member"),
    ) <| [
      button(
        type_="button",
        class="desktop-sheet-scrim",
        attrs=@html.Attrs::build().aria_label("关闭成员详情"),
        on_click=emit(OfficeAction(Close)),
        "",
      ),
      if team.filter(a => a.key == model.office.selected).get(0) is Some(agent) {
        office_inspector(emit, model, agent, team)
      } else {
        div(class="office-inspector") <| [
          p("本次记录已更新，请重新选择成员。"),
          secondary_button(emit, OfficeAction(Close), "关闭"),
        ]
      },
    ]
  }
  if workspace_has_open_app(model.workspace) {
    return @html.nothing
  }
  if model.workspace.tab == "org" {
    return div(
      class="desktop-sheet-backdrop",
      attrs=@html.Attrs::build().data_set("desktop-sheet", "org"),
    ) <| [
      button(
        type_="button",
        class="desktop-sheet-scrim",
        attrs=@html.Attrs::build().aria_label("关闭组织与权力面板"),
        on_click=emit(WorkspaceAction(CloseSheet)),
        "",
      ),
      section(
        class="desktop-sheet",
        attrs=@html.Attrs::build()
          .role("dialog")
          .aria_label("组织与权力结构"),
      ) <| [
        header(class="desktop-sheet-bar") <| [
          div(class="desktop-sheet-bar-title") <| [
            h2("组织与权力"),
          ],
          button(
            type_="button",
            class="workspace-quiet-button desktop-sheet-close",
            on_click=emit(WorkspaceAction(CloseSheet)),
            "× 返回桌面",
          ),
        ],
        div(class="desktop-sheet-body") <| [
          div(class="standing-roles") <| [
            ..workspace_standing_agents(model).map(role => {
              let short_name = workspace_agent_short_name(role.name)
              let active = model.workspace.focused_agent == role.id
              button(
                type_="button",
                class="dock-job dock-agent",
                attrs=@html.Attrs::build()
                  .data_set("dock-agent", role.id)
                  .data_set("tier", role.tier.to_string())
                  .data_set("status", role.status)
                  .aria_pressed(if active { "true" } else { "false" })
                  .aria_label("AI 角色：" + role.name)
                  .title(
                    role.name + " · " + charter_role_status_label(role.status),
                  ),
                on_click=emit(WorkspaceAction(InspectAgent(role.id))),
              ) <| [
                span(
                  class="dock-job-icon dock-agent-icon",
                  attrs=@html.Attrs::build().aria_hidden("true"),
                ) <| [
                  span(class="opc-glyph glyph-agents", ""),
                  span(class="dock-tier-badge", "T" + role.tier.to_string()),
                ],
                span(class="dock-job-name", short_name),
              ]
            }),
          ],
          workspace_org_view(emit, model),
        ],
      ],
    ]
  }
  if model.workspace.tab == "resources" {
    return div(
      class="desktop-sheet-backdrop",
      attrs=@html.Attrs::build().data_set("desktop-sheet", "resources"),
    ) <| [
      button(
        type_="button",
        class="desktop-sheet-scrim",
        attrs=@html.Attrs::build().aria_label("关闭资源清单面板"),
        on_click=emit(WorkspaceAction(CloseSheet)),
        "",
      ),
      section(
        class="desktop-sheet",
        attrs=@html.Attrs::build()
          .role("dialog")
          .aria_label("公司资源清单"),
      ) <| [
        header(class="desktop-sheet-bar") <| [
          div(class="desktop-sheet-bar-title") <| [
            h2("资源清单"),
          ],
          button(
            type_="button",
            class="workspace-quiet-button desktop-sheet-close",
            on_click=emit(WorkspaceAction(CloseSheet)),
            "× 返回桌面",
          ),
        ],
        div(class="desktop-sheet-body") <| [
          workspace_resources_view(emit, model),
        ],
      ],
    ]
  }
  workspace_agent_sheet_view(emit, model)
}

///|
fn workspace_board(
  emit : @rabbita.Emit[Msg],
  model : Model,
  goals : Array[TodayTask],
  jobs : Array[TodayTask],
  spotlight_task_id : String,
) -> @html.Html {
  let grouped : Map[String, Array[TodayTask]] = Map([])
  let loose = []
  for goal in goals {
    grouped[goal.id] = []
  }
  let mut live = false
  for job in jobs {
    if grouped.get(workspace_parent(model, job)) is Some(group) {
      group.push(job)
    } else {
      loose.push(job)
      if products_field(workspace_record(model, job), "execution") is Object(_) {
        live = true
      }
    }
  }
  let independent = if loose.is_empty() {
    @html.nothing
  } else {
    section(class="flow-independent") <| [
      if goals.is_empty() {
        @html.nothing
      } else {
        h2("独立工作")
      },
      ..loose.map(job => workspace_job_card(emit, model, job)),
    ]
  }
  div(class="flow-board") <| [
    div(class="flow-wires", attrs=@html.Attrs::build().aria_hidden("true"), ""),
    if live {
      independent
    } else {
      @html.nothing
    },
    ..goals.map(goal => {
      workspace_goal_group(
        emit,
        model,
        goal,
        grouped[goal.id],
        spotlight_task_id~,
      )
    }),
    if live {
      @html.nothing
    } else {
      independent
    },
  ]
}

///|
fn workspace_flow_view(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  if model.page != Workspace {
    return @html.nothing
  }
  let has_app = workspace_has_open_app(model.workspace)
  if has_app {
    return @html.nothing
  }
  let sheet_open = model.workspace.tab == "org" ||
    model.workspace.tab == "resources" ||
    !model.workspace.focused_agent.is_empty()
  let state = model.today
  let all_jobs = workspace_jobs(model)
  let priorities : Map[String, Int32] = Map([])
  for job in all_jobs {
    priorities[job.id] = match workspace_job_stage(model, job) {
      "running" | "revising" | "waiting_approval" => 0
      "queued" | "resuming" | "failed" | "stopped" => 1
      "review" | "file_review" | "changed" => 2
      "pending" => 3
      _ => 4
    }
  }
  all_jobs.sort_by((a, b) => {
    let order = priorities[a.id] - priorities[b.id]
    order
  })
  let all_goals = workspace_catalog(model).filter(t => {
    objective_is_node(state, t)
  })
  let selected_stage = match model.charter.charter {
    Some(charter) => charter_find_stage(charter, model.workspace.selected_stage)
    None => None
  }
  let spotlight_task_id = match selected_stage {
    Some(stage) => stage.milestone_task_id
    None => ""
  }
  let (goals, jobs, stage_filter_note) = match selected_stage {
    Some(stage) if !stage.milestone_task_id.is_empty() => {
      let matched_jobs = all_jobs.filter(j => {
        j.id == stage.milestone_task_id ||
        workspace_parent(model, j) == stage.milestone_task_id
      })
      // Keep the parent goal connected so SVG contribution wires stay intact
      // when a stage points to a regular task rather than directly to a goal.
      let matched_goals = all_goals.filter(g => {
        g.id == stage.milestone_task_id ||
        matched_jobs.any(j => workspace_parent(model, j) == g.id)
      })
      if !matched_goals.is_empty() || !matched_jobs.is_empty() {
        (matched_goals, matched_jobs, "")
      } else {
        (
          all_goals,
          all_jobs,
          "阶段“" +
          stage.title +
          "”尚未关联具体目标，下方显示全部工作。",
        )
      }
    }
    Some(stage) =>
      (
        all_goals,
        all_jobs,
        "阶段“" +
        stage.title +
        "”尚未绑定单一目标，下方显示全部工作。",
      )
    None => (all_goals, all_jobs, "")
  }
  div(
    class=if sheet_open { "company-flow is-dimmed" } else { "company-flow" },
    hidden=has_app,
    attrs=@html.Attrs::build().data_set("workspace-surface", "focus"),
  ) <| [
    details(class="workspace-mission") <| [
      summary("公司使命与阶段"),
      workspace_mission_spine_view(emit, model),
    ],
    workspace_founder_focus_view(emit, model, jobs),
    div(class="flow-heading") <| [
      h1(
        if model.workspace.layout == "team" {
          "Agent 编队"
        } else {
          "工作关系图"
        },
      ),
      if state.scope == "all" {
        @html.nothing
      } else {
        button(
          type_="button",
          class="button button-secondary button-small",
          disabled=model.today.project_state != "ready" ||
            model.today.project_id.is_empty(),
          on_click=emit(TodayAction(NewObjective)),
          "定义目标",
        )
      },
    ],
    if state.work_state == "ready" &&
      !jobs.is_empty() &&
      jobs.all(j => workspace_job_stage(model, j) == "pending") {
      p(
        class="workspace-refresh-status",
        jobs.length().to_string() + " 项未记录启动",
      )
    } else {
      @html.nothing
    },
    if !stage_filter_note.is_empty() {
      p(class="workspace-refresh-status", stage_filter_note)
    } else {
      @html.nothing
    },
    if ["idle", "loading"].contains(state.project_state) ||
      (state.work_state == "loading" && jobs.is_empty()) {
      p(
        class="workspace-message",
        attrs=@html.Attrs::build().role("status"),
        "正在读取工作关系…",
      )
    } else if !["ready", "empty"].contains(state.project_state) {
      div(class="workspace-message") <| [
        p("公司项目尚未载入。"),
        secondary_button(emit, TodayAction(Refresh), "重试读取项目"),
        secondary_button(emit, OpenCompanyForm, "设置公司"),
      ]
    } else if state.projects.is_empty() {
      div(class="workspace-message") <| [
        p("还没有项目。"),
        secondary_button(emit, OpenCompanyForm, "设置公司"),
      ]
    } else if state.scope == "all" {
      div(class="company-projects") <| state.project_reads.map(row => {
        let id = row.project.id
        let group = jobs.filter(t => t.project_id == id)
        let targets = goals.filter(t => t.project_id == id)
        section(class="company-project") <| [
          header(class="flow-heading") <| [
            h2(row.project.name),
            if today_portfolio_success(row) {
              secondary_button(
                emit,
                WorkspaceAction(NewGoal(id)),
                "定义目标",
              )
            } else if ["queued", "loading"].contains(row.state) {
              span("正在刷新…")
            } else {
              secondary_button(
                emit,
                TodayAction(RetryProject(id)),
                "重试读取",
              )
            },
          ],
          if !group.is_empty() || !targets.is_empty() {
            workspace_board(emit, model, targets, group, spotlight_task_id)
          } else if today_portfolio_success(row) {
            p("暂无匹配的工作。")
          } else if ["queued", "loading"].contains(row.state) {
            @html.nothing
          } else {
            p(class="flow-job-error", "无法读取这个项目的工作。")
          },
        ]
      })
    } else if state.project_id.is_empty() {
      p(
        class="workspace-message",
        "选择一个项目，查看它的工作与交付。",
      )
    } else if !["ready", "empty"].contains(state.work_state) && jobs.is_empty() {
      div(class="workspace-message", attrs=@html.Attrs::build().role("alert")) <| [
        p("工作关系未能读回，不能推断工作已经结束。"),
        secondary_button(emit, TodayAction(RefreshTasks), "重试读取工作"),
      ]
    } else if goals.is_empty() && jobs.is_empty() {
      p(
        class="workspace-message",
        "这里还没有工作。先定义一个要交付的结果。",
      )
    } else {
      div <| [
        if state.work_state != "ready" && state.work_state != "empty" {
          p(
            class="workspace-refresh-status",
            attrs=@html.Attrs::build().role("status"),
            if state.work_state == "loading" {
              "正在刷新状态…"
            } else {
              "状态未能刷新；下方保留上次读回的记录。"
            },
          )
        } else {
          @html.nothing
        },
        workspace_board(emit, model, goals, jobs, spotlight_task_id),
      ]
    },
  ]
}

///|
fn workspace_dock_view(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  if model.page != Workspace {
    return @html.nothing
  }
  let latest = newest_tasks_first(model.today, workspace_jobs(model))
  let home_active = !workspace_has_open_app(model.workspace) &&
    model.workspace.tab == "focus" &&
    model.workspace.focused_agent.is_empty()
  nav(
    class="job-dock",
    attrs=@html.Attrs::build().aria_label("工作应用 Dock"),
  ) <| [
    button(
      type_="button",
      class="dock-job dock-home",
      attrs=@html.Attrs::build()
        .aria_pressed(if home_active { "true" } else { "false" })
        .aria_label("工作全景")
        .title("返回公司桌面与项目流"),
      on_click=emit(WorkspaceAction(Flow)),
    ) <| [
      span(
        class="dock-job-icon",
        attrs=@html.Attrs::build().aria_hidden("true"),
      ) <| [
        span(class="opc-glyph glyph-overview", ""),
      ],
      span(class="dock-job-name", "桌面"),
    ],
    if latest.length() > 1 {
      @html.select(
        class="dock-task-picker",
        attrs=@html.Attrs::build().aria_label("切换任务"),
        on_change=emit.map(id => WorkspaceAction(Focus(id))),
      ) <| [
        @html.option(
          value="",
          disabled=true,
          selected=model.workspace.job.is_empty(),
          "选择任务",
        ),
        ..latest.map(task => {
          @html.option(
            value=task.id,
            selected=task.id == model.workspace.job,
            task.title,
          )
        }),
      ]
    } else {
      @html.nothing
    },
    ..workspace_dock_jobs(model, latest).map(job => {
      let stage = workspace_job_stage(model, job)
      button(
        type_="button",
        class="dock-job",
        attrs=@html.Attrs::build()
          .data_set("dock-job", job.id)
          .data_set("stage", stage)
          .aria_pressed(
            if model.workspace.job == job.id {
              "true"
            } else {
              "false"
            },
          )
          .aria_label(job.title + " · " + workspace_stage_label(stage))
          .title(job.title + " · " + workspace_stage_label(stage)),
        on_click=emit(WorkspaceAction(Focus(job.id))),
      ) <| [
        span(
          class="dock-job-icon",
          attrs=@html.Attrs::build().aria_hidden("true"),
        ) <| [
          span(class="opc-glyph glyph-tasks", ""),
          span(class="dock-status-dot", ""),
        ],
        span(class="dock-job-name", workspace_job_name(job.title)),
      ]
    }),
  ]
}

///|
fn workspace_header_view(
  emit : @rabbita.Emit[Msg],
  model : Model,
) -> @html.Html {
  header(class="workspace-bar") <| [
    div(class="workspace-brand") <| [
      @html.img(src="./moonproj.svg", alt="", width=24, height=24),
      strong("MoonProj"),
    ],
    if model.today.projects.length() > 1 {
      @html.select(
        attrs=@html.Attrs::build().aria_label("公司项目"),
        on_change=emit.map(id => WorkspaceAction(Scope(id))),
      ) <| [
        @html.option(value="", selected=model.today.scope == "all", "全公司"),
        ..model.today.projects.map(project => {
          @html.option(
            value=project.id,
            selected=model.today.project_id == project.id,
            project.name,
          )
        }),
      ]
    } else {
      span(
        class="workspace-project",
        model.today.projects.get(0).map(p => p.name).unwrap_or("工作空间"),
      )
    },
    nav(
      hidden=workspace_has_open_app(model.workspace),
      class="workspace-tabs",
      attrs=@html.Attrs::build()
        .aria_label("工作空间视图")
        .data_set("workspace-tabs", ""),
    ) <| [
      span(
        class="workspace-tabs-indicator",
        attrs=@html.Attrs::build()
          .aria_hidden("true")
          .data_set("workspace-tabs-indicator", ""),
        "",
      ),
      ..[("map", "关系图", "overview"), ("team", "Agent 编队", "agents")].map(item => {
          let (mode, label, icon) = item
          button(
            type_="button",
            class="workspace-quiet-button workspace-tab",
            attrs=@html.Attrs::build()
              .data_set("workspace-tab", mode)
              .aria_pressed(
                if model.workspace.layout == mode {
                  "true"
                } else {
                  "false"
                },
              ),
            on_click=emit(WorkspaceAction(Layout(mode))),
          ) <| [
            span(
              class="opc-glyph glyph-" + icon,
              attrs=@html.Attrs::build().aria_hidden("true"),
              "",
            ),
            span(label),
          ]
        },
      ),
    ],
    div(class="workspace-bar-actions") <| [
      button(
        type_="button",
        class="workspace-quiet-button",
        disabled=model.today.project_state == "loading" ||
          model.today.work_state == "loading",
        attrs=@html.Attrs::build().aria_label("刷新工作状态"),
        on_click=emit(WorkspaceAction(Refresh)),
        "刷新",
      ),
      button(
        type_="button",
        class="workspace-quiet-button workspace-motion-toggle",
        attrs=@html.Attrs::build()
          .aria_label("暂停动态效果")
          .aria_pressed("false")
          .data_set("workspace-motion-toggle", ""),
        "动画",
      ),
      details(class="workspace-tools") <| [
        summary("工具"),
        div <| [
          secondary_button(emit, Navigate(Overview), "今日待办"),
          secondary_button(emit, Navigate(Objectives), "目标与任务"),
          secondary_button(emit, WorkspaceAction(Tab("org")), "组织与权力"),
          secondary_button(
            emit,
            WorkspaceAction(Tab("resources")),
            "资源清单",
          ),
          secondary_button(emit, Navigate(Company), "公司"),
          secondary_button(emit, Navigate(Guide), "使用指南"),
        ],
      ],
    ],
  ]
}

///|
fn workspace_app_view(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  let job = workspace_current_job(model)
  let resource_mode = model.workspace.job.is_empty() &&
    !model.workspace.resource_url.is_empty()
  let has_app = workspace_has_open_app(model.workspace)
  let source = if resource_mode {
    model.workspace.resource_url
  } else {
    job.map(t => workspace_source(model, t)).unwrap_or("")
  }
  let show_files = !resource_mode &&
    model.dispatch_task_id == model.workspace.job &&
    source.is_empty() &&
    !dispatch_continuation_array(job_materials(model), "files").is_empty()
  let app_id = if resource_mode {
    "resource:" + model.workspace.resource_url
  } else {
    model.workspace.job
  }
  let app_title = if resource_mode {
    model.workspace.resource_title
  } else {
    job.map(t => t.title).unwrap_or("正在打开工作…")
  }
  div(
    class="job-app-window",
    hidden=!has_app,
    attrs=@html.Attrs::build()
      .data_set("active-job", app_id)
      .data_set(
        "pane",
        if resource_mode {
          "resource"
        } else {
          model.workspace.pane
        },
      ),
  ) <| [
    header(class="job-app-titlebar") <| [
      button(
        type_="button",
        class="workspace-quiet-button",
        attrs=@html.Attrs::build().title(
          "返回全景；不会停止工作或关闭编辑器",
        ),
        on_click=emit(WorkspaceAction(Flow)),
        if resource_mode {
          "返回资源清单"
        } else {
          "返回全景"
        },
      ),
      h1(app_title),
      if resource_mode {
        @html.nothing
      } else {
        job
        .map(t => workspace_status(workspace_job_stage(model, t)))
        .unwrap_or(@html.nothing)
      },
    ],
    nav(
      class="job-app-panes",
      attrs=@html.Attrs::build().aria_label("当前工作的应用视图"),
    ) <| [
      button(
        type_="button",
        attrs=@html.Attrs::build().aria_pressed(
          if resource_mode || model.workspace.pane == "materials" {
            "true"
          } else {
            "false"
          },
        ),
        on_click=emit(WorkspaceAction(Pane("materials"))),
        "MoonDesk · 工作材料",
      ),
      if resource_mode {
        @html.nothing
      } else {
        button(
          type_="button",
          attrs=@html.Attrs::build().aria_pressed(
            if model.workspace.pane == "progress" {
              "true"
            } else {
              "false"
            },
          ),
          on_click=emit(WorkspaceAction(Pane("progress"))),
          "团队与交付",
        )
      },
      if !source.is_empty() {
        a(
          href=source,
          target=Blank,
          attrs=@html.Attrs::build()
            .rel("noopener noreferrer")
            .data_set("workspace-source-link", ""),
          "独立打开",
        )
      } else {
        @html.nothing
      },
    ],
    // This host remains in the root view even when changing routes. Its runtime
    // keeps each lazily opened app mounted, preserving unsaved edits.
    div(
      class="job-app-host",
      hidden=show_files ||
        (!resource_mode && model.workspace.pane != "materials"),
      attrs=@html.Attrs::build()
        .data_set("job-app-host", "")
        .data_set("job", app_id)
        .data_set("source", source)
        .data_set("title", app_title)
        .data_set(
          "read-state",
          if resource_mode || job is Some(_) {
            "ready"
          } else if ["idle", "loading"].contains(model.today.project_state) ||
            ["idle", "loading"].contains(model.today.work_state) {
            "loading"
          } else {
            "unavailable"
          },
        )
        .data_set(
          "visible",
          if model.page == Workspace &&
            has_app &&
            !show_files &&
            (resource_mode || model.workspace.pane == "materials") {
            "true"
          } else {
            "false"
          },
        ),
      "",
    ),
    if show_files && model.workspace.pane == "materials" {
      section(class="job-progress-pane") <| [
        job_material_view(emit, model),
        if !model.packet.message.is_empty() {
          p(attrs=@html.Attrs::build().role("status"), model.packet.message)
        } else {
          @html.nothing
        },
      ]
    } else {
      @html.nothing
    },
    if !resource_mode &&
      model.workspace.pane == "materials" &&
      job is Some(task) {
      let stage = workspace_job_stage(model, task)
      let question = workspace_question(model, task)
      let action = match stage {
        "pending" => "查看开工条件"
        "waiting_approval" => "查看待确认事项"
        "running" =>
          if !question.is_empty() {
            "回答负责人"
          } else {
            "查看进展"
          }
        "file_review" | "review" | "changed" => "核对交付"
        "adopted" | "accepted" => "查看已收版"
        "stopped" | "failed" => "查看恢复方式"
        _ => "查看工作详情"
      }
      section(class="job-team-rail") <| [
        h2("本次团队"),
        workspace_team(
          emit,
          model,
          task,
          empty="还没有成员执行记录。",
        ),
        if question.is_empty() {
          @html.nothing
        } else {
          p(question)
        },
        primary_button(emit, WorkspaceAction(Pane("progress")), action),
      ]
    } else {
      @html.nothing
    },
    section(
      class="job-progress-pane",
      hidden=resource_mode || model.workspace.pane != "progress",
    ) <| [
      if model.workspace.pane != "progress" {
        @html.nothing
      } else if !model.workspace.job.is_empty() &&
        model.dispatch_task_id == model.workspace.job {
        dispatch_durable_task_card(emit, model)
      } else {
        p("正在读取这项工作的真实进展…")
      },
    ],
  ]
}

///|
fn workspace_shell_view(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  section(
    class="company-workspace",
    hidden=model.page != Workspace,
    attrs=@html.Attrs::build()
      .data_set("company-workspace", "")
      .data_set("layout", model.workspace.layout)
      .data_set("actor", model.dispatch_task_actor_id)
      .data_set("project", model.today.project_id)
      .data_set(
        "active",
        if model.page == Workspace {
          "true"
        } else {
          "false"
        },
      ),
  ) <| [
    workspace_header_view(emit, model),
    main_(
      class="workspace-main",
      attrs=@html.Attrs::build()
        .id(
          if model.page == Workspace {
            "main-content"
          } else {
            "workspace-main-content"
          },
        )
        .tabindex(-1),
    ) <| [
      notice_view(emit, model.notice),
      workspace_flow_view(emit, model),
      workspace_overlay_sheet_view(emit, model),
      workspace_app_view(emit, model),
    ],
    workspace_dock_view(emit, model),
  ]
}
