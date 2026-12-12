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
  if model.workspace.tab == "mission" {
    return div(
      class="desktop-sheet-backdrop",
      attrs=@html.Attrs::build().data_set("desktop-sheet", "mission"),
    ) <| [
      button(
        type_="button",
        class="desktop-sheet-scrim",
        attrs=@html.Attrs::build().aria_label("关闭使命与阶段"),
        on_click=emit(WorkspaceAction(CloseSheet)),
        "",
      ),
      section(
        class="desktop-sheet",
        attrs=@html.Attrs::build()
          .role("dialog")
          .aria_label("公司使命与阶段"),
      ) <| [
        header(class="desktop-sheet-bar") <| [
          h2("公司使命与阶段"),
          secondary_button(emit, WorkspaceAction(CloseSheet), "返回桌面"),
        ],
        div(class="desktop-sheet-body") <| [
          workspace_mission_spine_view(emit, model),
        ],
      ],
    ]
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
fn workspace_flow_view(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  if model.page != Workspace {
    return @html.nothing
  }
  let has_app = workspace_has_open_app(model.workspace)
  if has_app {
    return @html.nothing
  }
  let sheet_open = model.workspace.tab == "org" ||
    model.workspace.tab == "mission" ||
    model.workspace.tab == "resources" ||
    !model.workspace.focused_agent.is_empty()
  let state = model.today
  let all_jobs = workspace_jobs(model)
  let priorities : Map[String, Int32] = Map([])
  for job in all_jobs {
    priorities[job.id] = match workspace_job_stage(model, job) {
      "running" | "revising" | "waiting_approval" => 0
      "queued" | "resuming" | "failed" | "stopped" => 1
      "submitted" | "review" | "file_review" | "changed" => 2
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
  let (lead, branch) = workspace_main_branch(
    model, goals, jobs, spotlight_task_id,
  )
  let projects = [
    ..state.project_reads.filter(r => r.project.id == lead),
    ..state.project_reads.filter(r => r.project.id != lead),
  ]
  div(
    class=if sheet_open { "company-flow is-dimmed" } else { "company-flow" },
    hidden=has_app,
    attrs=@html.Attrs::build().data_set("workspace-surface", "focus"),
  ) <| [
    if selected_stage is Some(stage) {
      secondary_button(
        emit,
        WorkspaceAction(SelectStage(stage.id)),
        stage.title + " · 显示全部阶段",
      )
    } else {
      @html.nothing
    },
    div(class="flow-heading") <| [
      h1(
        if model.workspace.layout == "team" {
          "Agent 编队"
        } else {
          "工作关系图"
        },
      ),
      if state.scope == "all" ||
        state.project_state != "ready" ||
        state.project_id.is_empty() {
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
      div(class="company-projects") <| projects.map(row => {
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
            workspace_board(
              emit,
              model,
              targets,
              group,
              spotlight_task_id,
              if id == lead {
                branch
              } else {
                ""
              },
              id,
              today_portfolio_success(row),
            )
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
        workspace_board(
          emit,
          model,
          goals,
          jobs,
          spotlight_task_id,
          branch,
          state.project_id,
          state.work_state == "ready",
        ),
      ]
    },
  ]
}

///|
fn workspace_dock_view(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  let latest = newest_tasks_first(model.today, workspace_jobs(model))
  let names = workspace_dock_names(latest)
  let home_active = model.page == Workspace &&
    !workspace_has_open_app(model.workspace) &&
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
    if latest.is_empty() && model.page != Workspace && model.page != Objectives {
      secondary_button(emit, Navigate(Objectives), "目标与任务")
    } else if latest.length() > 1 {
      @html.select(
        class="dock-task-picker",
        attrs=@html.Attrs::build().aria_label("切换任务"),
        on_change=emit.map(id => WorkspaceAction(Focus(id))),
      ) <| [
        @html.option(
          value="",
          disabled=true,
          selected=model.page != Workspace || model.workspace.job.is_empty(),
          "选择任务",
        ),
        ..latest.map(task => {
          @html.option(
            value=task.id,
            selected=model.page == Workspace && task.id == model.workspace.job,
            names[task.id],
          )
        }),
      ]
    } else {
      @html.nothing
    },
    ..workspace_dock_jobs(model, latest).map(job => {
      let stage = workspace_job_stage(model, job)
      let icon = match stage {
        "running" | "revising" | "resuming" => "agents"
        "submitted" | "review" | "file_review" | "changed" => "quality"
        "accepted" | "adopted" => "evidence"
        _ => "tasks"
      }
      let title = names[job.id]
      button(
        type_="button",
        class="dock-job",
        attrs=@html.Attrs::build()
          .data_set("dock-job", job.id)
          .data_set("stage", stage)
          .aria_pressed(
            if model.page == Workspace && model.workspace.job == job.id {
              "true"
            } else {
              "false"
            },
          )
          .aria_label(title + " · " + workspace_stage_label(stage))
          .title(title + " · " + workspace_stage_label(stage)),
        on_click=emit(WorkspaceAction(Focus(job.id))),
      ) <| [
        span(
          class="dock-job-icon",
          attrs=@html.Attrs::build().aria_hidden("true"),
        ) <| [
          span(class="opc-glyph glyph-" + icon, ""),
          span(class="dock-status-dot", ""),
        ],
        span(class="dock-job-name", workspace_job_name(title)),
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
    app_launcher(emit, model),
    if model.page != Workspace {
      nav(
        class="app-shortcuts",
        attrs=@html.Attrs::build().aria_label("常用应用"),
      ) <| [
        ..[Overview, Objectives, Products, Company].map(p => {
          app_link(emit, p, model.page)
        }),
      ]
    } else if model.today.projects.length() > 1 {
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
      hidden=model.page != Workspace || workspace_has_open_app(model.workspace),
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
      if model.page != Workspace {
        button(
          type_="button",
          class="workspace-quiet-button return-home",
          on_click=emit(WorkspaceAction(Flow)),
          "返回桌面",
        )
      } else {
        button(
          type_="button",
          class="workspace-quiet-button",
          disabled=model.today.project_state == "loading" ||
            model.today.work_state == "loading",
          attrs=@html.Attrs::build().aria_label("刷新工作状态"),
          on_click=emit(WorkspaceAction(Refresh)),
          title="刷新工作状态",
          [opc_glyph("refresh")],
        )
      },
      details(class="workspace-tools") <| [
        summary("公司"),
        div <| [
          secondary_button(
            emit,
            WorkspaceAction(Tab("mission")),
            "使命与阶段",
          ),
          secondary_button(emit, WorkspaceAction(Tab("org")), "组织与权力"),
          secondary_button(
            emit,
            WorkspaceAction(Tab("resources")),
            "资源清单",
          ),
          secondary_button(emit, Navigate(Company), "公司设置"),
          button(
            type_="button",
            class="workspace-quiet-button workspace-motion-toggle",
            attrs=@html.Attrs::build()
              .aria_label("暂停动态效果")
              .aria_pressed("false")
              .data_set("workspace-motion-toggle", ""),
            "动画",
          ),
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
  let has_app = model.page == Workspace &&
    workspace_has_open_app(model.workspace)
  let source = if resource_mode {
    model.workspace.resource_url
  } else {
    job.map(t => workspace_source(model, t)).unwrap_or("")
  }
  let show_files = workspace_material_pane(model)
  let split = !resource_mode && (show_files || !source.is_empty())
  let progress = has_app &&
    !resource_mode &&
    (!split || model.workspace.expanded)
  let app_id = if resource_mode {
    "resource:" + model.workspace.resource_url
  } else {
    model.workspace.job
  }
  let app_title = if resource_mode {
    model.workspace.resource_title
  } else {
    job
    .map(t => t.title)
    .unwrap_or(
      if model.dispatch_task_blocked {
        "任务详情"
      } else if !model.dispatch_task_title.is_empty() &&
        model.workspace.job == model.dispatch_task_id {
        model.dispatch_task_title
      } else {
        "正在打开工作…"
      },
    )
  }
  div(
    class="job-app-window",
    hidden=!has_app,
    attrs=@html.Attrs::build()
      .data_set("active-job", app_id)
      .data_set("split", if split { "true" } else { "false" })
      .data_set("expanded", if progress { "true" } else { "false" })
      .data_set(
        "pane",
        if resource_mode {
          "resource"
        } else if split {
          model.workspace.pane
        } else {
          "progress"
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
      if model.charter.persisted && job is Some(job) {
        let pinned = charter_is_critical_task(model.charter, job.id)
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
        )
      } else {
        @html.nothing
      },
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
      hidden=!split && !resource_mode,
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
      if split {
        button(
          type_="button",
          class="team-toggle",
          attrs=@html.Attrs::build().aria_expanded(
            if progress {
              "true"
            } else {
              "false"
            },
          ),
          on_click=emit(WorkspaceAction(ToggleTeam)),
          if progress {
            "收起团队"
          } else {
            "展开团队"
          },
        )
      } else {
        @html.nothing
      },
      if !resource_mode &&
        !products_text(model.packet.copy, "url").is_empty() &&
        workspace_has_materials(model.dispatch_offer_task) {
        button(
          type_="button",
          class="return-draft",
          on_click=emit(WorkspaceAction(ReturnDraft)),
          "返回工作稿",
        )
      } else {
        @html.nothing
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
      hidden=show_files || (!resource_mode && !split),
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
            (resource_mode || split) {
            "true"
          } else {
            "false"
          },
        ),
      "",
    ),
    if show_files {
      working_studio_view(emit, model)
    } else {
      @html.nothing
    },
    section(class="job-progress-pane", hidden=!progress) <| [
      if !progress {
        @html.nothing
      } else if !model.workspace.job.is_empty() &&
        model.dispatch_task_id == model.workspace.job {
        div <| [
          if job is Some(task) &&
            (!delivery_coordinated(model) || model.dispatch_run is None) &&
            !office_team(model, task).is_empty() {
            section <| [
              h2("本次团队"),
              workspace_team(emit, model, task),
            ]
          } else {
            @html.nothing
          },
          if show_files {
            div(class="studio-aside", "")
          } else {
            @html.nothing
          },
          workspace_instruction(emit, model),
          dispatch_durable_task_card(emit, model),
        ]
      } else {
        div <| [
          h2("本次团队"),
          p("正在读取这项工作的进展…"),
        ]
      },
    ],
  ]
}

///|
fn workspace_shell_view(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  section(
    class="company-workspace",
    attrs=@html.Attrs::build()
      .data_set("company-workspace", "")
      .data_set("page", page_route_token(model.page))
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
      attrs=@html.Attrs::build().id("main-content").tabindex(-1),
    ) <| [
      notice_view(emit, model.notice),
      workspace_flow_view(emit, model),
      workspace_overlay_sheet_view(emit, model),
      workspace_app_view(emit, model),
      if model.page == Workspace {
        @html.nothing
      } else {
        div(
          class="main-content",
          attrs=@html.Attrs::build().data_set(
            "app-page",
            page_route_token(model.page),
          ),
        ) <| [
          rehearsal_notice(model.page),
          page_view(emit, model),
        ]
      },
    ],
    workspace_dock_view(emit, model),
  ]
}

///|
// Workers report through the lead. Prefill the existing question or revision,
// never issue a second run from an inspector.
fn workspace_instruction(
  emit : @rabbita.Emit[Msg],
  model : Model,
) -> @html.Html {
  let value = model.workspace.instruction
  if value.is_empty() {
    return @html.nothing
  }
  let key = products_text(delivery_progress(model), "question_key")
  let id = model.workspace.job
  let reply = founder_can_reply(model, key)
  let revise = !model.dispatch_task_blocked &&
    !dispatch_task_inspection_only(model) &&
    model.packet.draft is Null &&
    model.packet.studio.report.is_empty() &&
    packet_accepted_id(model).is_empty() &&
    studio_can_revise(model, model.dispatch_task_report_id)
  div(class="inline-form studio-instructions") <| [
    dispatch_outcome_textarea(
      "team-instruction",
      "给负责人的指示",
      value,
      "说明需要如何处理",
      emit.map(v => {
        WorkspaceAction(Instruct(id, if v.is_empty() { " " } else { v }))
      }),
    ),
    if reply || revise {
      primary_button(
        emit,
        WorkspaceAction(UseInstruction),
        if reply {
          "填入当前回答"
        } else {
          "填入修改要求"
        },
      )
    } else {
      p(
        "暂存于当前窗口。负责人提问或交回可修改版后才能发送。",
      )
    },
    secondary_button(emit, WorkspaceAction(Instruct(id, "")), "放弃指示"),
  ]
}
