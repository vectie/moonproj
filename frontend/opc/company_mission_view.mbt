///|
fn mission_weight_rail(
  stages : Array[CharterStage],
  selected_stage : String,
) -> @html.Html {
  if stages.is_empty() {
    return @html.nothing
  }
  div(
    class="mission-weight-rail",
    attrs=@html.Attrs::build().aria_hidden("true"),
  ) <| stages.map(stage => {
    let weight = if stage.weight_pct > 0 { stage.weight_pct } else { 10 }
    span(
      class="mission-weight-segment",
      attrs=@html.Attrs::build()
        .data_set("stage-status", stage.status)
        .data_set(
          "selected",
          if selected_stage == stage.id {
            "true"
          } else {
            "false"
          },
        )
        .style("flex-grow", weight.to_string())
        .title(stage.title + " · " + weight.to_string() + "%"),
      "",
    )
  })
}

///|
fn workspace_mission_spine_view(
  emit : @rabbita.Emit[Msg],
  model : Model,
) -> @html.Html {
  let state = model.charter
  match state.charter {
    None if ["loading", "error"].contains(state.status) =>
      charter_empty_or_error_panel(emit, state, "公司使命与阶段脊柱")
    None => @html.nothing
    Some(charter) => {
      let achieved_pct = charter_achieved_pct(charter)
      let active_stage = charter_active_stage(charter)
      let selected = charter_find_stage(charter, model.workspace.selected_stage)
      let focus_stage = match selected {
        Some(s) => Some(s)
        None => active_stage
      }
      let jobs = workspace_jobs(model)
      section(
        class="mission-spine",
        attrs=@html.Attrs::build().aria_label("公司使命与阶段脊柱"),
      ) <| [
        div(class="mission-spine-head") <| [
          div(class="mission-spine-copy") <| [
            h1(charter.mission.title),
            if !charter.mission.north_star.is_empty() {
              p(class="mission-north-star", charter.mission.north_star)
            } else {
              @html.nothing
            },
          ],
          div(class="mission-spine-metrics") <| [
            span(
              class="mission-pct-pill",
              attrs=@html.Attrs::build().data_set(
                "achieved-pct",
                achieved_pct.to_string(),
              ),
              "已确认阶段权重 " + achieved_pct.to_string() + "%",
            ),
          ],
        ],
        mission_weight_rail(charter.stages, model.workspace.selected_stage),
        charter_inline_status_banner(emit, state, show_refresh=true),
        if !charter.stages.is_empty() {
          div(
            class="mission-stepper",
            attrs=@html.Attrs::build()
              .role("list")
              .aria_label("使命阶段进度"),
          ) <| charter.stages.map(stage => {
            let is_selected = model.workspace.selected_stage == stage.id
            button(
              type_="button",
              class="mission-stage-step",
              attrs=@html.Attrs::build()
                .data_set("stage-id", stage.id)
                .data_set("stage-status", stage.status)
                .aria_pressed(if is_selected { "true" } else { "false" })
                .title(
                  stage.title +
                  " · " +
                  charter_stage_status_label(stage.status) +
                  " · 权重 " +
                  stage.weight_pct.to_string() +
                  "%",
                ),
              on_click=emit(WorkspaceAction(SelectStage(stage.id))),
            ) <| [
              span(
                class="mission-stage-mark",
                attrs=@html.Attrs::build()
                  .aria_hidden("true")
                  .data_set("stage-status", stage.status),
                charter_stage_mark(stage.status),
              ),
              div(class="mission-stage-text") <| [
                strong(stage.title),
                small(
                  charter_stage_status_label(stage.status) +
                  " · " +
                  stage.weight_pct.to_string() +
                  "%",
                ),
              ],
            ]
          })
        } else {
          @html.nothing
        },
        match focus_stage {
          Some(stage) => {
            let linked_job = if stage.milestone_task_id.is_empty() {
              None
            } else {
              jobs.filter(j => j.id == stage.milestone_task_id).get(0)
            }
            div(
              class="mission-stage-detail",
              attrs=@html.Attrs::build()
                .data_set("stage-id", stage.id)
                .data_set("stage-status", stage.status),
            ) <| [
              div(class="mission-stage-detail-copy") <| [
                strong(stage.title),
                if !stage.outcome.is_empty() {
                  p(stage.outcome)
                } else {
                  @html.nothing
                },
              ],
              div(class="mission-stage-detail-actions") <| [
                match linked_job {
                  Some(job) =>
                    button(
                      type_="button",
                      class="button button-primary button-small",
                      on_click=emit(WorkspaceAction(Focus(job.id))),
                      "打开此阶段材料",
                    )
                  None => @html.nothing
                },
                if selected is Some(_) {
                  button(
                    type_="button",
                    class="workspace-quiet-button",
                    on_click=emit(WorkspaceAction(SelectStage(""))),
                    "显示全部阶段",
                  )
                } else {
                  @html.nothing
                },
              ],
            ]
          }
          None => @html.nothing
        },
      ]
    }
  }
}

///|
fn workspace_founder_focus_view(
  emit : @rabbita.Emit[Msg],
  model : Model,
  jobs : Array[TodayTask],
) -> @html.Html {
  let attention = jobs.filter(job => {
    !objective_is_node(model.today, job) &&
    workspace_needs_attention(model, job)
  })
  if attention.is_empty() ||
    (model.today.scope != "all" && model.today.work_state != "ready") {
    return @html.nothing
  }
  // Rank only existing actionable jobs. Keep the rest one click away.
  let chosen = founder_focus(model, attention)
  let ordered = [chosen, ..attention.filter(t => t.id != chosen.id)]
  let actions = ordered.mapi((index, job) => {
    let stage = workspace_job_stage(model, job)
    let question = workspace_question(model, job)
    button(
      type_="button",
      class="founder-focus-card",
      attrs=@html.Attrs::build()
        .data_set("focus-job-id", job.id)
        .data_set("stage", stage),
      on_click=emit(TodayAction(OpenTask(job.id))),
    ) <| [
      strong(
        if model.today.scope == "all" {
          model.today.projects
          .iter()
          .filter(p => p.id == job.project_id)
          .next()
          .map(p => p.name)
          .unwrap_or(job.project_id) +
          " · " +
          job.title
        } else {
          job.title
        },
      ),
      if index == 0 {
        span(founder_focus_reason(model, job, stage, question))
      } else if question.is_empty() {
        workspace_status(stage)
      } else {
        span(question)
      },
      if stage == "failed" && !job.execution_error.is_empty() {
        span(class="flow-job-error", job.execution_error)
      } else {
        @html.nothing
      },
    ]
  })
  section(
    class="founder-focus",
    attrs=@html.Attrs::build().aria_label("需要你处理"),
  ) <| [
    actions[0],
    if actions.length() > 1 {
      details([
        summary(
          "其余 " + (actions.length() - 1).to_string() + " 项待处理",
        ),
        div(class="founder-focus-grid") <| actions[1:].to_owned(),
      ])
    } else {
      @html.nothing
    },
  ]
}

///|
fn founder_focus(model : Model, jobs : Array[TodayTask]) -> TodayTask {
  fn rank(job : TodayTask) -> String {
    let due = if today_date_valid(job.due) { job.due } else { "9999-99-99" }
    (if workspace_question(model, job).is_empty() { "1" } else { "0" }) + due
  }
  let mut best = jobs[0]
  let mut priority = rank(best)
  for job in jobs {
    let candidate = rank(job)
    if candidate < priority {
      best = job
      priority = candidate
    }
  }
  best
}

///|
fn founder_focus_reason(
  model : Model,
  job : TodayTask,
  stage : String,
  question : String,
) -> String {
  let first = "先处理 · " +
    (if today_date_valid(job.due) { job.due + " 截止 · " } else { "" })
  if !question.is_empty() {
    return first + "团队等你回答：" + question
  }
  if job.id == model.dispatch_task_id &&
    packet_reports(model).get(0) is Some(report) {
    let review = job_review_for(model, report)
    if review.gaps is [gap, ..] {
      return first + "先核对：" + gap
    }
    if review.missing is [name, ..] {
      return first + "请补交 " + name
    }
  }
  let record = workspace_record(model, job)
  let acceptance = products_text(record, "remarks")
    .strip_prefix("验收标准：")
    .unwrap_or("")
    .to_owned()
  let output = @task_evidence.founder_expected(acceptance)
    .get(0)
    .unwrap_or("交付内容")
  first +
  (match stage {
    "submitted" | "review" | "file_review" =>
      "核对" + output + "，再决定是否验收"
    "failed" | "runtime_unavailable" =>
      "查看中断原因，决定是否继续"
    "waiting_approval" => "确认授权范围，团队才能继续"
    _ => "刷新进展，确认团队是否已交回"
  })
}
