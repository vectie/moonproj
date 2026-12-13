///|
fn delivery_progress(model : Model) -> Json {
  verified_progress(
    model.dispatch_offer_task,
    model.dispatch_task_id,
    model.dispatch_run.map(r => r.command_id).unwrap_or(""),
  )
}

///|
fn verified_progress(record : Json, task : String, original : String) -> Json {
  let note = dispatch_json_field(record, "delivery_progress")
  let execution = dispatch_json_field(record, "execution")
  let revision = dispatch_json_field(
    dispatch_json_field(execution, "revision_request"),
    "snapshot",
  )
  let command = if !dispatch_json_text(revision, "command_id").is_empty() {
    dispatch_json_text(revision, "command_id")
  } else {
    original
  }
  if dispatch_json_text(note, "schema") == "moonproj.delivery-progress.v1" &&
    dispatch_json_text(note, "task_id") == task &&
    !command.is_empty() &&
    dispatch_json_text(note, "command_id") == command {
    note
  } else {
    Json::null()
  }
}

///|
fn delivery_contribution(note : Json, worker : String) -> Json {
  dispatch_continuation_array(note, "contributions")
  .filter(item => dispatch_json_text(item, "worker_id") == worker)
  .get(0)
  .unwrap_or(Json::null())
}

///|
fn delivery_accepted_current(model : Model) -> Bool {
  if dispatch_task_inspection_only(model) {
    return true
  }
  let current = packet_accepted_id(model)
  !current.is_empty() &&
  current == model.dispatch_task_report_id &&
  dispatch_report_matches_selection(model) &&
  delivery_run_state(model) == "completed" &&
  delivery_control(model).is_empty()
}

///|
fn delivery_now(model : Model) -> String {
  if model.dispatch_task_pending_action == "start" {
    return "正在请求开工。"
  }
  if model.dispatch_task_blocked &&
    model.dispatch_guidance.start_body is Some(_) {
    return "开工未确认。"
  }
  let control = delivery_control(model)
  if control == "stopped" {
    return "工作已停止，已有成果保留。"
  }
  if control == "stopping" {
    return "正在停止，等待执行团队确认。"
  }
  if control == "revising" && delivery_run_state(model) == "running" {
    let now = products_text(delivery_progress(model), "now")
    return if now.is_empty() { "负责人正在修改。" } else { now }
  }
  if ["revising", "resuming"].contains(control) {
    return "正在恢复这项交付，等待确认。"
  }
  if delivery_accepted_current(model) {
    return "你已验收这项交付。"
  }
  guard model.dispatch_run is Some(run) else { return "尚未开始。" }
  let state = delivery_run_state(model)
  if ["failed", "cancelled", "interrupted", "runtime_unavailable", "unknown"].contains(
      state,
    ) {
    let error = delivery_run_error(model)
    return if error.is_empty() {
      dispatch_native_label(Some({ ..run, state, }))
    } else {
      error
    }
  }
  if state == "completed" {
    return "本轮执行已结束。"
  }
  if state == "waiting_approval" {
    return "正在等待你的确认，工作尚未完成。"
  }
  let workers = delivery_workers(
    dispatch_json_field(model.dispatch_offer_task, "execution"),
  )
  if !workers.is_empty() &&
    workers.all(w => dispatch_json_field(w, "terminal") is True) {
    return "专员工作已结束，等待负责人整合或说明剩余问题；这不代表交付完成。"
  }
  let now = dispatch_json_text(delivery_progress(model), "now")
  match state {
    "queued" => "等待开始。"
    "running" if !now.is_empty() => now
    "running" => "团队正在执行；尚未提供具体工作说明。"
    _ => "执行状态待核实。"
  }
}

///|
fn delivery_latest_revision(model : Model) -> Json? {
  let execution = dispatch_json_field(model.dispatch_offer_task, "execution")
  let command = dispatch_json_text(
    dispatch_json_field(
      dispatch_json_field(execution, "revision_request"),
      "snapshot",
    ),
    "command_id",
  )
  if command.is_empty() {
    return dispatch_continuation_selected(model)
  }
  Some(
    dispatch_continuation_array(model.dispatch_offer_task, "continuations")
    .filter(r => dispatch_json_text(r, "command_id") == command)
    .get(0)
    .unwrap_or({
      "state": "unknown",
      "error": "本轮修改的执行状态尚未确认，请刷新。",
    }),
  )
}

///|
fn delivery_run_state(model : Model) -> String {
  match delivery_latest_revision(model) {
    Some(record) => dispatch_json_text(record, "state")
    None => model.dispatch_run.map(r => r.state).unwrap_or("")
  }
}

///|
fn delivery_run_error(model : Model) -> String {
  match delivery_latest_revision(model) {
    Some(record) => dispatch_json_text(record, "error")
    None => model.dispatch_run.map(r => r.error).unwrap_or("")
  }
}

///|
fn delivery_stage_label(model : Model) -> String {
  if model.dispatch_task_blocked {
    return "待确认"
  }
  if model.dispatch_task_pending_action == "start" {
    return "等待回执"
  }
  match delivery_control(model) {
    "stopping" => "停止待确认"
    "stopped" => "已停止"
    "revising" => "修改中"
    "resuming" => "恢复待确认"
    _ => {
      if delivery_accepted_current(model) {
        return "已验收"
      }
      match model.dispatch_run {
        None if !packet_reports(model).is_empty() => "团队未开工"
        None => "待开始"
        Some(_) if delivery_run_state(model) == "completed" =>
          "本轮执行结束"
        Some(_) =>
          office_status_label(
            office_stage(delivery_run_state(model), "", false),
          )
      }
    }
  }
}

///|
fn delivery_selected_files(model : Model) -> (Array[Json], Array[Json]) {
  let revision = dispatch_continuation_selected(model)
  let human = dispatch_human_revision_selected(model)
  let artifacts = if human is Some(record) {
    [dispatch_json_field(record, "output")]
  } else if revision is Some(record) {
    dispatch_continuation_array(record, "artifact_refs")
  } else {
    model.dispatch_run
    .map(r => {
      r.artifacts.map(a => {
        (
          {
            "path": a.path,
            "evidence_id": a.evidence_id,
            "command_id": r.command_id,
          } : Json)
      })
    })
    .unwrap_or([])
  }
  let artifacts = artifacts.filter(a => {
    !dispatch_json_text(a, "path").has_prefix(".moonproj-progress-")
  })
  let note = delivery_progress(model)
  let output = dispatch_json_text(note, "output_path")
  let integrated = artifacts.filter(a => {
    !output.is_empty() &&
    dispatch_json_text(a, "path") == output &&
    dispatch_json_text(a, "command_id") ==
    dispatch_json_text(note, "command_id")
  })
  (artifacts, integrated)
}

///|
fn delivery_followup(
  model : Model,
  progress : Json,
  has_draft : Bool,
) -> (String, String) {
  if delivery_accepted_current(model) {
    return ("已保留验收记录。", "")
  }
  if model.dispatch_task_blocked {
    return ("请先刷新交付，核对实际状态。", "")
  }
  if founder_can_reply(model, products_text(progress, "question_key")) {
    return ("负责人等你确认。", products_text(progress, "needs_user"))
  }
  match delivery_control(model) {
    "stopped" => return ("已有成果保留。", "决定是否继续。")
    "stopping" | "revising" | "resuming" =>
      return ("等待执行状态确认。", "")
    _ => ()
  }
  if model.dispatch_run is None {
    if model.dispatch_task_pending_action == "start" {
      return ("等待执行回执。", "")
    }
    return (
      "负责人将在开工后组织交付。",
      if dispatch_setup_needed(model) {
        "先保存执行工作区。"
      } else {
        "确认材料和要求后，开始交付。"
      },
    )
  }
  let request = dispatch_json_text(progress, "needs_user")
  match delivery_run_state(model) {
    "completed" =>
      if packet_reports(model).get(0) is Some(report) &&
        !job_review_for(model, report).fixes().is_empty() {
        ("本版仍有缺口。", "核对缺口并决定是否要求补交。")
      } else if has_draft || !packet_reports(model).is_empty() {
        ("核对当前版本。", "接受结果或提出修改。")
      } else {
        (
          "尚未收到整合稿。", "检查已返回的内容，必要时要求补交。",
        )
      }
    "failed"
    | "cancelled"
    | "interrupted"
    | "runtime_unavailable"
    | "unknown" =>
      (
        "核对执行记录和已保留的成果。", "确认当前状态后再决定是否继续。",
      )
    "waiting_approval" =>
      (
        "确认后才能继续。",
        if request.is_empty() {
          "打开执行记录，处理待确认事项。"
        } else {
          request
        },
      )
    "queued" => ("等待开始。", "")
    _ => {
      let next = dispatch_json_text(progress, "next")
      (
        if next.is_empty() {
          "等待负责人提供下一步说明。"
        } else {
          next
        },
        request,
      )
    }
  }
}

///|
fn delivery_overview_view(
  emit : @rabbita.Emit[Msg],
  model : Model,
) -> @html.Html {
  if model.dispatch_run is None && !packet_reports(model).is_empty() {
    return div <| [
      p("交付要求 · " + model.dispatch_task_acceptance),
      if workspace_material_pane(model) {
        @html.nothing
      } else if workspace_has_materials(model.dispatch_offer_task) {
        job_material_view(emit, model)
      } else {
        @html.nothing
      },
    ]
  }
  let progress = delivery_progress(model)
  let promised = dispatch_json_text(progress, "deliverable")
  let (files, criteria) = @task_evidence.founder_checklist(
    model.dispatch_task_acceptance,
  )
  let (artifacts, integrated) = delivery_selected_files(model)
  let (next, attention) = delivery_followup(
    model,
    progress,
    !integrated.is_empty() || dispatch_human_revision_selected(model) is Some(_),
  )
  section(class="delivery-overview") <| [
    div(
      class="delivery-situation",
      attrs=@html.Attrs::build().role("status").aria_live("polite"),
    ) <| [
      p <| [
        strong("现在 · "),
        span(delivery_now(model)),
      ],
      p <| [
        strong("接下来 · "),
        span(next),
      ],
      if !attention.is_empty() {
        p <| [
          strong("需要你 · "),
          span(attention),
        ]
      } else {
        @html.nothing
      },
      founder_answer_view(emit, model, progress),
    ],
    h3("你将收到"),
    if !promised.is_empty() && promised != model.dispatch_task_title {
      p(promised)
    } else {
      @html.nothing
    },
    if !files.is_empty() {
      p(files)
    } else {
      @html.nothing
    },
    if criteria.is_empty() {
      @html.nothing
    } else {
      p(class="delivery-criteria", "验收标准 · " + criteria)
    },
    if workspace_material_pane(model) {
      @html.nothing
    } else if workspace_has_materials(model.dispatch_offer_task) {
      job_material_view(emit, model)
    } else if dispatch_json_text(
        model.dispatch_task_source_context,
        "reference",
      ).is_empty() &&
      dispatch_json_text(model.dispatch_task_source_context, "problem").is_empty() {
      @html.nothing
    } else {
      section <| [
        h3("工作材料"),
        dispatch_source_context_view(
          model.dispatch_task_source_context,
          label="打开工作材料",
        ),
      ]
    },
    if model.dispatch_run is Some(_) {
      if model.page == Workspace && workspace_current_job(model) is Some(job) {
        section(class="delivery-contributions") <| [
          h3("谁在为交付做什么"),
          workspace_team(
            emit,
            model,
            job,
            empty="尚无可核实的成员记录。",
          ),
        ]
      } else {
        delivery_contributions_view(model)
      }
    } else {
      @html.nothing
    },
    if !packet_reports(model).is_empty() &&
      dispatch_human_revision_selected(model) is None {
      @html.nothing
    } else if model.dispatch_run is Some(_) ||
      !artifacts.is_empty() ||
      !integrated.is_empty() {
      delivery_current_output_view(emit, model, artifacts, integrated)
    } else {
      @html.nothing
    },
  ]
}

///|
fn delivery_contributions_view(model : Model) -> @html.Html {
  let execution = dispatch_json_field(model.dispatch_offer_task, "execution")
  let progress = delivery_progress(model)
  let workers = delivery_workers(execution)
  section(class="delivery-contributions") <| [
    h3("谁在为交付做什么"),
    p("负责人 · 分配工作、整合成果并核对交付要求。"),
    if workers.is_empty() {
      p(
        if model.dispatch_run is None {
          "尚未分配专员。"
        } else {
          "尚无可核实的专员记录。"
        },
      )
    } else {
      div <| workers.mapi((index, worker) => {
        let contribution = delivery_contribution(
          progress,
          dispatch_json_text(worker, "worker_id"),
        )
        let responsibility = dispatch_json_text(contribution, "responsibility")
        let target = dispatch_json_text(contribution, "contributes_to")
        let stage = office_status_label(
          office_stage(
            dispatch_json_text(worker, "status"),
            delivery_control(model),
            dispatch_json_field(worker, "terminal") is True,
          ),
        )
        details(class="delivery-contribution") <| [
          summary <| [
            strong(
              if responsibility.is_empty() {
                "专员 " + (index + 1).to_string()
              } else {
                responsibility
              },
            ),
            status_badge(stage, tone="info"),
            span(
              class="delivery-contribution-target",
              if target.is_empty() {
                "对交付的具体贡献尚未说明。"
              } else {
                "用于 · " + target
              },
            ),
          ],
          strong("已取得的成果"),
          p(
            if dispatch_json_text(worker, "summary").is_empty() {
              "尚无已保存的成果说明。"
            } else {
              dispatch_json_text(worker, "summary")
            },
          ),
          if dispatch_json_field(worker, "summary_truncated") is True {
            small("成果说明较长，此处仅显示部分。")
          } else {
            @html.nothing
          },
          div <| dispatch_continuation_array(worker, "artifact_references").map(item => {
              p(dispatch_json_text(item, "path"))
            },
          ),
          p(
            "专员的完成只代表这部分工作结束，不表示已整合、复核或验收。",
          ),
          details(class="journey-details") <| [
            summary("来源记录"),
            p(dispatch_json_text(worker, "worker_id")),
            p(dispatch_json_text(worker, "child_command_id")),
          ],
        ]
      })
    },
  ]
}

///|
fn delivery_current_output_view(
  emit : @rabbita.Emit[Msg],
  model : Model,
  artifacts : Array[Json],
  integrated : Array[Json],
) -> @html.Html {
  if delivery_accepted_current(model) {
    let state = model.dispatch_continuation
    let accepted = state.report_records
      .filter(r => {
        dispatch_json_text(r, "reportGuid") == packet_accepted_id(model)
      })
      .get(0)
    return section(class="delivery-current-output") <| [
      h3("已验收的交付记录"),
      match accepted {
        Some(report) => p(dispatch_json_text(report, "summary"))
        None =>
          p(
            "正在等待已验收版本的记录；当前工作区文件不代表验收时的内容。",
          )
      },
      dispatch_accepted_human_export_view(emit, model),
      details(class="journey-details") <| [
        summary("查看验收版本与报告"),
        dispatch_report_selection_view(emit, model),
      ],
    ]
  }
  let revision = dispatch_continuation_selected(model)
  let human = dispatch_human_revision_selected(model)
  let summary_text = if human is Some(_) {
    "已选择你在 MoonDesk 保存的修订。"
  } else if revision is Some(record) {
    dispatch_json_text(record, "summary")
  } else {
    model.dispatch_run.map(r => r.summary).unwrap_or("")
  }
  section(class="delivery-current-output") <| [
    h3("当前整合稿"),
    if human is Some(record) {
      div <| [
        p(summary_text),
        strong(
          dispatch_json_text(dispatch_json_field(record, "output"), "path"),
        ),
        secondary_button(
          emit,
          ContinuationAction(
            PreviewHumanRevision(dispatch_json_text(record, "revision_id")),
          ),
          "查看已选修订",
        ),
      ]
    } else if integrated.is_empty() {
      p(
        "尚无可查看的整合稿。专员成果与执行摘要不等于最终交付。",
      )
    } else if summary_text.is_empty() {
      @html.nothing
    } else {
      p(summary_text)
    },
    div <| integrated.map(item => {
      div(class="delivery-output-file") <| [
        strong(dispatch_json_text(item, "path")),
        if human is Some(_) {
          @html.nothing
        } else {
          dispatch_output_button(
            emit,
            model,
            dispatch_json_text(item, "command_id"),
            dispatch_json_text(item, "path"),
            dispatch_json_text(item, "evidence_id"),
          )
        },
      ]
    }),
    if human is None && !artifacts.is_empty() && integrated.is_empty() {
      details(class="journey-details") <| [
        summary("其他已记录的输出"),
        div <| artifacts.map(item => {
          div <| [
            p(dispatch_json_text(item, "path")),
            dispatch_output_button(
              emit,
              model,
              dispatch_json_text(item, "command_id"),
              dispatch_json_text(item, "path"),
              dispatch_json_text(item, "evidence_id"),
            ),
          ]
        }),
      ]
    } else {
      @html.nothing
    },
    if integrated.is_empty() && human is None {
      @html.nothing
    } else {
      p(
        "文本稿可在 MoonDesk 编辑并保存修订，返回这里选择交付版本；保存不会自动验收。",
      )
    },
    dispatch_desk_handoff_view(emit, model),
  ]
}

///|
fn delivery_workers(execution : Json) -> Array[Json] {
  dispatch_continuation_array(execution, "workers").filter(w => {
    let child = dispatch_json_text(w, "child_session_id")
    !child.is_empty() &&
    !dispatch_continuation_array(
      dispatch_json_field(execution, "control_receipt"),
      "sessions",
    ).any(node => {
      dispatch_json_text(node, "session_id") == child &&
      dispatch_json_text(node, "state") == "missing"
    })
  })
}
