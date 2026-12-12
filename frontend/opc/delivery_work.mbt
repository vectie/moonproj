///|
struct DeliveryState {
  reply_key : String
  reply : String
  instruction : String
  editing : Bool
  pending : Json
  busy : Bool
}

///|
fn delivery_initial() -> DeliveryState {
  {
    reply_key: "",
    reply: "",
    instruction: "",
    editing: false,
    pending: Json::null(),
    busy: false,
  }
}

///|
enum DeliveryMsg {
  Reply(String, String)
  SendAnswer(String)
  Input(String)
  PrepareFixes(String)
  CancelEdit
  Stop
  Revise
  Resume
  Retry
  Read(String, Int32, Result[String, String])
}

///|
fn delivery_coordinated(model : Model) -> Bool {
  dispatch_json_text(model.dispatch_offer_task, "delivery_mode") ==
  "coordinated"
}

///|
fn delivery_control(model : Model) -> String {
  dispatch_json_text(
    dispatch_json_field(model.dispatch_offer_task, "execution"),
    "control_state",
  )
}

///|
fn delivery_pollable(model : Model) -> Bool {
  if delivery_control(model) == "stopped" {
    return false
  }
  dispatch_run_pollable(model.dispatch_run) ||
  ["stopping", "revising", "resuming"].contains(delivery_control(model))
}

///|
fn delivery_update(
  emit : @rabbita.Emit[Msg],
  model : Model,
  action : DeliveryMsg,
) -> (Cmd, Model) {
  match action {
    Reply(key, reply) =>
      (
        none,
        { ..model, delivery: { ..model.delivery, reply_key: key, reply, }, },
      )
    PrepareFixes(instruction) =>
      (
        none,
        {
          ..model,
          delivery: { ..model.delivery, editing: true, instruction, },
        },
      )
    Input(instruction) =>
      (none, { ..model, delivery: { ..model.delivery, instruction, }, })
    CancelEdit =>
      (none, { ..model, delivery: { ..model.delivery, editing: false, }, })
    Read(task, selection, response) => {
      if !dispatch_response_matches(model, task, selection) {
        return (none, model)
      }
      match response {
        Ok(body) =>
          match dispatch_decode_snapshot(body, task) {
            Some(snapshot) => {
              let (read, loaded) = update_model(
                emit,
                DispatchTaskLoaded(task, selection, snapshot),
                { ..model, delivery: delivery_initial(), },
              )
              (read, loaded)
            }
            None =>
              (
                none,
                {
                  ..model,
                  delivery: { ..model.delivery, busy: false, },
                  dispatch_task_pending_action: "",
                  notice: "交付操作尚未确认。刷新或重试同一请求。" +
                  dispatch_response_error(body),
                },
              )
          }
        Err(_) =>
          (
            none,
            {
              ..model,
              delivery: { ..model.delivery, busy: false, },
              dispatch_task_pending_action: "",
              notice: "交付操作结果尚未确认。可以刷新或重试同一请求；不会另建运行。",
            },
          )
      }
    }
    Stop | Revise | Resume | Retry | SendAnswer(_) => {
      if !dispatch_work_page(model) ||
        model.dispatch_task_actor_id.is_empty() ||
        model.dispatch_run is None ||
        model.delivery.busy ||
        !["", "load"].contains(model.dispatch_task_pending_action) {
        return (none, model)
      }
      let (operation, instruction) = match action {
        SendAnswer(key) => {
          if !founder_can_reply(model, key) ||
            model.delivery.reply_key != key ||
            model.delivery.reply.trim().is_empty() {
            return (
              none,
              { ..model, notice: "请核对当前问题并填写回答。", },
            )
          }
          ("answer-delivery", model.delivery.reply.trim().to_owned())
        }
        Stop => ("stop", "")
        Revise =>
          ("revise-delivery", model.delivery.instruction.trim().to_owned())
        Resume => ("resume-delivery", "")
        _ =>
          (
            dispatch_json_text(model.delivery.pending, "operation"),
            dispatch_json_text(model.delivery.pending, "instruction"),
          )
      }
      if operation.is_empty() ||
        (operation == "revise-delivery" && instruction.is_empty()) {
        return (none, { ..model, notice: "请写明需要怎样修改。", })
      }
      let pending = if action is Retry {
        model.delivery.pending
      } else {
        {
          "operation": operation,
          "instruction": instruction,
          "idempotency_key": "delivery-" + dispatch_command_nonce(),
          "authority": dispatch_task_authority(model, "project:task:update"),
        }
      }
      if action is SendAnswer(key) && pending is Object(fields) {
        fields["question_key"] = Json::string(key)
      }
      if action is Revise &&
        pending is Object(fields) &&
        packet_reports(model).get(0) is Some(report) &&
        products_text(report, "reportGuid") == model.dispatch_task_report_id &&
        !packet_files(report).is_empty() {
        fields["base_report"] = products_field(report, "reportGuid")
      }
      let task = model.dispatch_task_id
      let selection = model.dispatch_task_selection
      (
        @http.post(
          "/api/company/plan/tasks/" +
          dispatch_url_encode(task) +
          "/" +
          operation,
        )
        .with_json(pending)
        .expect_text(r => {
          emit(
            DeliveryAction(Read(task, selection, r.map_err(_ => "unconfirmed"))),
          )
        }),
        {
          ..model,
          delivery: { ..model.delivery, pending, busy: true, },
          dispatch_task_pending_action: "delivery",
          notice: "",
        },
      )
    }
  }
}

///|
fn delivery_work_view(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  if packet_delivered_without_run(model) {
    return details(class="journey-details") <| [
      summary("交付要求与来源"),
      p(model.dispatch_task_acceptance),
      if workspace_material_pane(model) {
        @html.nothing
      } else if workspace_has_materials(model.dispatch_offer_task) {
        job_material_view(emit, model)
      } else {
        dispatch_source_context_view(model.dispatch_task_source_context)
      },
      dispatch_commitment_receipts_view(model.dispatch_task_commitment),
    ]
  }
  let execution = dispatch_json_field(model.dispatch_offer_task, "execution")
  let control = delivery_control(model)
  let revision = dispatch_continuation_selected(model)
  let busy = model.delivery.busy ||
    !["", "load"].contains(model.dispatch_task_pending_action)
  article(class="work-card focused-work") <| [
    if model.page == Workspace {
      @html.nothing
    } else {
      div(class="loop-head") <| [
        if model.page == Objectives &&
          (
            packet_parent(model).is_empty() ||
            model.today.tasks.any(g => {
              g.id ==
              products_text(
                objective_metadata(model.today, model.dispatch_task_id),
                "parentTaskGuid",
              ) &&
              g.title == model.dispatch_task_title
            })
          ) {
          @html.nothing
        } else {
          strong(model.dispatch_task_title)
        },
        status_badge(delivery_stage_label(model), tone="info"),
      ]
    },
    delivery_overview_view(emit, model),
    if model.dispatch_task_blocked {
      details(class="journey-details") <| [
        summary(
          if model.dispatch_guidance.start_body is Some(_) {
            "检查 MoonClaw 连接与工作区 · 查看原因"
          } else {
            "查看失败原因"
          },
        ),
        p(model.dispatch_task_note),
      ]
    } else {
      @html.nothing
    },
    dispatch_guidance_view(emit, model),
    if model.dispatch_run is None {
      @html.nothing
    } else {
      details(class="journey-details") <| [
        summary("执行记录"),
        if revision is Some(record) {
          div(class="delivery-output") <| [
            p(dispatch_json_text(record, "summary")),
            div <| dispatch_continuation_array(record, "artifact_refs").map(item => {
              div <| [
                strong(dispatch_json_text(item, "path")),
                dispatch_output_button(
                  emit,
                  model,
                  dispatch_json_text(record, "command_id"),
                  dispatch_json_text(item, "path"),
                  dispatch_json_text(item, "evidence_id"),
                ),
              ]
            }),
          ]
        } else if control == "stopped" &&
          model.dispatch_run.map(r => r.state != "completed").unwrap_or(false) {
          div <| [
            p(
              model.dispatch_run
              .map(r => {
                if r.summary.is_empty() {
                  "尚无完整交付产物。"
                } else {
                  r.summary
                }
              })
              .unwrap_or("尚无完整交付产物。"),
            ),
            details(class="journey-details") <| [
              summary("停止前的执行记录"),
              dispatch_native_result(model, emit~),
            ],
          ]
        } else {
          dispatch_native_result(model, emit~)
        },
      ]
    },
    if !dispatch_json_text(model.dispatch_offer_task, "delivery_report_error").is_empty() {
      p(
        class="boundary-note",
        "输出已保留，报告尚未确认。刷新可继续同步。",
      )
    } else if model.dispatch_run
      .map(r => r.state == "completed")
      .unwrap_or(false) &&
      model.dispatch_task_report_id.is_empty() {
      p("正在登记交付报告…")
    } else {
      @html.nothing
    },
    if busy {
      p(
        attrs=@html.Attrs::build().role("status").aria_live("polite"),
        "正在提交交付操作…",
      )
    } else if control == "stopping" {
      div <| [
        p("尚未确认全部执行与专员会话停止。"),
        p(dispatch_json_text(execution, "control_error")),
        secondary_button(emit, DeliveryAction(Stop), "重试停止"),
      ]
    } else if control == "stopped" {
      div <| [
        p("交付已停止；已有结果保留。"),
        primary_button(emit, DeliveryAction(Resume), "继续交付"),
      ]
    } else if control == "revising" {
      div <| [
        p("正在继续同一交付，旧报告仍保留。"),
        p(dispatch_json_text(execution, "control_error")),
        if !dispatch_json_text(execution, "control_error").is_empty() {
          secondary_button(
            emit,
            DeliveryAction(Resume),
            "恢复同一修改请求",
          )
        } else {
          @html.nothing
        },
      ]
    } else {
      @html.nothing
    },
    if model.delivery.editing && !busy && packet_reports(model).is_empty() {
      delivery_revision_form(emit, model)
    } else {
      @html.nothing
    },
    div(class="form-actions") <| [
      if !busy &&
        dispatch_can_start(model) &&
        !dispatch_setup_needed(model) &&
        (model.dispatch_run is Some(_) || packet_reports(model).is_empty()) {
        primary_button(
          emit,
          StartDispatchTask,
          if model.dispatch_run is None {
            "开始交付"
          } else {
            "恢复原执行"
          },
        )
      } else {
        @html.nothing
      },
      if !busy &&
        model.dispatch_run is Some(_) &&
        control != "stopped" &&
        delivery_pollable(model) {
        secondary_button(emit, DeliveryAction(Stop), "停止这项交付")
      } else {
        @html.nothing
      },
      secondary_button(
        emit,
        RefreshDispatchTask(
          model.dispatch_task_id,
          model.dispatch_task_selection,
        ),
        "刷新交付",
      ),
      if !(model.delivery.pending is Null) &&
        model.dispatch_task_pending_action.is_empty() {
        secondary_button(emit, DeliveryAction(Retry), "重试同一请求")
      } else {
        @html.nothing
      },
    ],
    details(class="journey-details", open=model.dispatch_run is None) <| [
      summary("交付条件"),
      p(dispatch_json_text(model.dispatch_offer_task, "delivery_limits")),
      dispatch_execution_settings(emit, model),
    ],
    if !dispatch_json_text(execution, "worker_error").is_empty() {
      p(
        class="boundary-note",
        "专员记录暂不可读；这不表示专员已完成。" +
        dispatch_json_text(execution, "worker_error"),
      )
    } else {
      @html.nothing
    },
    small(
      "执行成本 · 尚无可核实的金额；不按完成任务数推算。",
    ),
    details(
      class="journey-details",
      open=model.dispatch_continuation.preview_revision != "" ||
        model.dispatch_continuation.preview_command != "" ||
        !model.dispatch_continuation.error.is_empty(),
    ) <| [
      summary("版本与修改"),
      dispatch_continuation_view(emit, model),
    ],
    details(class="journey-details") <| [
      summary("执行记录与其他工具"),
      p(model.dispatch_task_id),
      dispatch_task_receipts(model),
      secondary_button(emit, ExportFounderPacket, "下载交付工作包"),
    ],
  ]
}

///|
fn delivery_revision_form(
  emit : @rabbita.Emit[Msg],
  model : Model,
) -> @html.Html {
  div(class="inline-form") <| [
    dispatch_outcome_textarea(
      "delivery-revision",
      "需要怎样修改？",
      model.delivery.instruction,
      "保留什么、修改什么，以及如何验收",
      emit.map(v => DeliveryAction(Input(v))),
    ),
    primary_button(emit, DeliveryAction(Revise), "发送修改要求"),
    secondary_button(emit, DeliveryAction(CancelEdit), "取消修改"),
  ]
}
