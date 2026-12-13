///|
#cfg(target="js")
fn dispatch_command_nonce() -> String {
  let token = @web.attempt(
    () => @web.string(@web.call(@web.global("crypto"), "randomUUID", [])),
    "",
  )
  @web.nonce() +
  "-" +
  (if token != "" {
    token
  } else {
    let rnd = @web.call(@web.global("Math"), "random", [])
    @web.string(@web.call(rnd, "toString", [@web.val(36)]))[2:].to_owned()
  })
}

///|
#cfg(target="js")
fn dispatch_today() -> String {
  @web.today()
}

///|
fn dispatch_result_text(
  response : String,
  section : String,
  key : String,
) -> String {
  let payload = @json.parse(response) catch { _ => Json::null() }
  match payload {
    Object(root) =>
      match root.get(section) {
        Some(Object(fields)) =>
          match fields.get(key) {
            Some(String(value)) => value
            _ => ""
          }
        _ => ""
      }
    _ => ""
  }
}

///|
fn dispatch_task_authority(model : Model, capability : String) -> Json {
  Json::object({
    "active": Json::boolean(true),
    "principal_id": Json::string("principal-opc-dispatch"),
    "actor_id": Json::string(model.dispatch_task_actor_id.trim().to_owned()),
    "capability": Json::string(capability),
    "scope": Json::string(
      "project:" + model.dispatch_task_project_id.trim().to_owned(),
    ),
  })
}

///|
fn request_dispatch_task_submit(
  emit : @rabbita.Emit[Msg],
  model : Model,
) -> Cmd {
  if !dispatch_report_requires_capture(model) {
    return dispatch_post_task_report(
      emit,
      model,
      dispatch_report_in_memory_body(model),
    )
  }
  @cmd.custom_cmd(scheduler => {
    match
      dispatch_report_operation_body(
        model,
        dispatch_report_in_memory_body(model),
      ) {
      Err(error) =>
        scheduler.add(emit(dispatch_failure(model, "提交验收", error)))
      Ok(body) =>
        if dispatch_selection_store(
            dispatch_report_operation_key(model),
            body.stringify(),
            true,
          ) {
          scheduler.add(dispatch_post_task_report(emit, model, body))
        } else {
          scheduler.add(
            emit(
              dispatch_failure(
                model, "提交验收", "无法保存准确报告操作，尚未提交。请启用浏览器本地存储后重试。",
              ),
            ),
          )
        }
    }
  })
}

///|
fn dispatch_new_report_body(model : Model) -> Json {
  let nonce = dispatch_command_nonce()
  let report_id = "OPC-REPORT-" + nonce
  let body = Json::object({
    "idempotency_key": Json::string("opc-dispatch-submit-" + nonce),
    "report_id": Json::string(report_id),
    "task_id": Json::string(model.dispatch_task_id),
    "project_id": Json::string(model.dispatch_task_project_id.trim().to_owned()),
    "progress_pct": Json::number(100),
    "report_date": Json::string(dispatch_today()),
    "summary": Json::string(dispatch_report_summary(model)),
    "evidence_ids": Json::array(
      dispatch_report_evidence(model).map(Json::string),
    ),
  })
  dispatch_report_with_source(body, model)
}

///|
fn dispatch_post_task_report(
  emit : @rabbita.Emit[Msg],
  model : Model,
  captured : Json,
) -> Cmd {
  let report_id = dispatch_json_text(captured, "report_id")
  let body = captured.stringify()
  @http.post(
    "/api/company/plan/tasks/" +
    dispatch_url_encode(model.dispatch_task_id) +
    "/report",
  )
  .with_text(body)
  .expect_text(result => {
    match result {
      Ok(response) => {
        let persisted_report_id = dispatch_result_text(
          response, "task_report", "aggregate_id",
        )
        let state = dispatch_result_text(response, "task_report", "state")
        if persisted_report_id != report_id || state != "observed" {
          emit(
            dispatch_failure(
              model,
              "提交验收",
              dispatch_response_error(response),
            ),
          )
        } else {
          @cmd.batch([
            if dispatch_report_requires_capture(model) {
              @cmd.custom_cmd(_ => {
                ignore(
                  dispatch_selection_store(
                    dispatch_report_operation_key(model),
                    body,
                    false,
                  ),
                )
              })
            } else {
              none
            },
            emit(
              DispatchTaskSubmitted(
                model.dispatch_task_id,
                model.dispatch_task_selection,
                persisted_report_id,
                dispatch_result_text(response, "task_report", "event_id"),
                dispatch_result_text(response, "task_report", "audit_id"),
              ),
            ),
          ])
        }
      }
      Err(error) =>
        emit(dispatch_failure(model, "提交验收", error.to_string()))
    }
  })
}

///|
fn request_dispatch_task_accept(
  emit : @rabbita.Emit[Msg],
  model : Model,
) -> Cmd {
  let idempotency_key = "opc-dispatch-accept-" + dispatch_command_nonce()
  let body = dispatch_accept_report_body(model, idempotency_key).stringify()
  @http.put(
    "/api/company/plan/tasks/" + dispatch_url_encode(model.dispatch_task_id),
  )
  .with_text(body)
  .expect_text(result => {
    match result {
      Ok(response) =>
        if dispatch_result_text(response, "task", "state") == "done" &&
          dispatch_result_text(response, "task", "task_id") ==
          model.dispatch_task_id {
          emit(
            DispatchTaskAccepted(
              model.dispatch_task_id,
              model.dispatch_task_selection,
              dispatch_result_text(response, "task", "event_id"),
              dispatch_result_text(response, "task", "audit_id"),
            ),
          )
        } else {
          emit(
            dispatch_failure(
              model,
              "接受结果",
              dispatch_response_error(response),
            ),
          )
        }
      Err(error) =>
        emit(dispatch_failure(model, "接受结果", error.to_string()))
    }
  })
}

///|
fn compact_kpi(
  label : String,
  value : String,
  note : String,
  tone : String,
) -> @html.Html {
  article(class="kpi-card kpi-\{tone}") <| [
    p(label),
    strong(value),
    small(note),
  ]
}

///|
fn section_title(title : String, note : String, badge : String) -> @html.Html {
  div(class="section-title") <| [
    div <| [
      h2(title),
      p(note),
    ],
    if badge.is_empty() {
      @html.nothing
    } else {
      status_badge(badge, tone="warning")
    },
  ]
}

///|
fn cockpit_view(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  today_view(emit, model)
}

///|
fn fleet_view(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  office_view(emit, model)
}

///|
fn dispatch_task_stage_label(stage : String) -> String {
  match stage {
    "pending" => "待启动"
    "in_progress" => "执行中"
    "submitted" => "待验收"
    "accepted" => "内部任务已接受"
    "loading" => "读取中"
    "blocked" => "任务阻塞"
    _ => "尚未创建"
  }
}

///|
fn dispatch_task_stage_tone(stage : String) -> String {
  match stage {
    "accepted" => "accent"
    "in_progress" => "violet"
    "submitted" => "warning"
    _ => "muted"
  }
}

///|
fn dispatch_task_input(
  id : String,
  label_text : String,
  value : String,
  placeholder : String,
  on_input : @rabbita.Emit[String],
  read_only~ : Bool = false,
) -> @html.Html {
  div(class="field") <| [
    label(attrs=@html.Attrs::build().for_(id), label_text),
    input(
      input_type=Text,
      attrs=@html.Attrs::build().id(id),
      value~,
      placeholder~,
      read_only~,
      on_input~,
    ),
  ]
}

///|
fn dispatch_task_form(emit : @rabbita.Emit[Msg], source : Model) -> @html.Html {
  let model = dispatch_draft_form_model(source)
  let objective = dispatch_active_draft(source)
    .map(d => d.task_type == Some("key_node"))
    .unwrap_or(false)
  let frozen = match dispatch_active_draft(source) {
    Some(draft) => draft.state != "editing"
    None => true
  }
  let (names, criteria) = @task_evidence.founder_checklist(
    model.dispatch_task_acceptance,
  )
  form(
    class="inline-form",
    attrs=@html.Attrs::build()
      .id("dispatch-draft")
      .aria_label("创建正式编排任务"),
  ) <| [
    h3(if objective { "想要什么结果？" } else { "交付这项工作" }),
    service_picker(emit, source),
    dispatch_task_input(
      "dispatch-task-title",
      if objective {
        "目标结果"
      } else {
        "工作结果"
      },
      model.dispatch_task_title,
      "例如：审阅论文并比对开题承诺",
      emit.map(v => DraftAction(Input("title", v))),
      read_only=frozen,
    ),
    if !frozen &&
      !model.dispatch_task_title.trim().is_empty() &&
      model.dispatch_task_acceptance.trim().is_empty() {
      if founder_prior_checklist(model, model.dispatch_task_title)
        is Some((id, title, _)) {
        secondary_button(
          emit,
          DraftAction(Input("reuse", id)),
          "沿用已验收的「" + title + "」标准",
        )
      } else {
        secondary_button(
          emit,
          DraftAction(Input("suggest", "")),
          "建议交付清单与验收标准",
        )
      }
    } else {
      @html.nothing
    },
    if frozen {
      p("验收标准 · " + model.dispatch_task_acceptance)
    } else {
      div(class="brief-criteria") <| [
        dispatch_task_input(
          "brief-files",
          "交付文件",
          names,
          "按需填写，多个文件用顿号分隔",
          emit.map(v => DraftAction(Input("files", v))),
        ),
        if names.to_lower().contains(".docx") {
          small(
            "尚未验证执行环境能写入 Word。无法写入时保留原稿，标明缺件。",
          )
        } else {
          @html.nothing
        },
        dispatch_outcome_textarea(
          "dispatch-task-acceptance",
          "验收标准",
          criteria,
          "每行一项，负责人需注明对应文件和依据",
          emit.map(value => DraftAction(Input("criteria", value))),
        ),
      ]
    },
    if !frozen &&
      objective &&
      dispatch_active_draft(source) is Some(draft) &&
      !founder_sample(draft).is_empty() &&
      !criteria.contains("先做「") {
      let sample = founder_sample(draft)
      details(class="journey-details") <| [
        summary(
          if today_date_valid(draft.end_date) {
            draft.end_date + " 交付，建议先做什么？"
          } else {
            "建议先做什么？"
          },
        ),
        p(sample),
        secondary_button(
          emit,
          DraftAction(Input("criteria", criteria + "\n" + sample)),
          "加入验收标准",
        ),
      ]
    } else {
      @html.nothing
    },
    if dispatch_active_draft(source) is Some(draft) &&
      (objective || draft.parent_task_id is Some(_)) &&
      (!frozen || draft.state == "retryable") {
      brief_material_view(emit, draft)
    } else {
      @html.nothing
    },
    if dispatch_active_draft(source) is Some(draft) && !frozen {
      div <| [
        founder_book_picker(emit, source, draft),
        if !objective {
          div(class="field") <| [
            label(attrs=@html.Attrs::build().for_("brief-mode"), "工作方式"),
            @html.select(
              id="brief-mode",
              on_change=emit.map(v => DraftAction(Input("delivery_mode", v))),
            ) <| [
              @html.option(
                value="coordinated",
                selected=draft.delivery_mode == Some("coordinated"),
                "负责人整合 · 按需分工和独立复核",
              ),
              @html.option(
                value="solo",
                selected=draft.delivery_mode != Some("coordinated"),
                "单人处理 · 也可直接交已有文件",
              ),
            ],
          ]
        } else {
          @html.nothing
        },
      ]
    } else {
      @html.nothing
    },
    products_preparation_context(model),
    p(
      match dispatch_active_draft(source) {
        Some(draft) => draft.note
        None => "没有打开的本地草稿"
      },
    ),
    p(class="boundary-note", source.dispatch_draft_storage),
    dispatch_source_context_form(emit, source, frozen),
    if dispatch_active_draft(source)
      .map(d => d.delivery_mode == Some("coordinated"))
      .unwrap_or(false) {
      div <| [
        if frozen {
          p(
            "范围与约束 · " +
            dispatch_active_draft(source)
            .map(d => d.delivery_limits.unwrap_or(""))
            .unwrap_or(""),
          )
        } else {
          dispatch_outcome_textarea(
            "delivery-limits",
            "范围与约束",
            dispatch_active_draft(source)
            .map(d => d.delivery_limits.unwrap_or(""))
            .unwrap_or(""),
            "可做什么、不可做什么，以及时间或费用约束",
            emit.map(v => DraftAction(Input("delivery_limits", v))),
          )
        },
      ]
    } else {
      @html.nothing
    },
    match dispatch_active_draft(source) {
      Some(draft) if !draft.parent_task_id.unwrap_or("").is_empty() =>
        p(
          "归属目标 · " +
          draft.observed_problem.unwrap_or(draft.parent_task_id.unwrap_or("")),
        )
      _ => @html.nothing
    },
    if dispatch_active_draft(source)
      .map(d => d.research_brief is Some(_))
      .unwrap_or(false) {
      research_draft_context(emit, source)
    } else {
      @html.nothing
    },
    if objective {
      @html.nothing
    } else {
      details([
        summary("工作包与报价（可选）"),
        work_packet_view(emit, source),
        dispatch_offer_local_view(emit, source, frozen),
      ])
    },
    if !frozen || !model.dispatch_task_workspace.is_empty() {
      dispatch_task_input(
        "dispatch-task-workspace-input",
        "执行工作区（执行前填写）",
        model.dispatch_task_workspace,
        "MoonClaw 可访问的实际工作区路径",
        emit.map(value => DraftAction(Input("workspace", value))),
        read_only=frozen,
      )
    } else {
      @html.nothing
    },
    details(
      class="journey-details",
      open=model.dispatch_task_begin_date.is_empty() ||
        model.dispatch_task_end_date.is_empty() ||
        model.dispatch_task_end_date < model.dispatch_task_begin_date,
    ) <| [
      summary(
        "计划日期 · " +
        model.dispatch_task_begin_date +
        " 至 " +
        model.dispatch_task_end_date,
      ),
      div(class="form-grid") <| [
        dispatch_task_input(
          "dispatch-task-begin",
          "计划开始（必填）",
          model.dispatch_task_begin_date,
          "YYYY-MM-DD",
          emit.map(value => DraftAction(Input("begin_date", value))),
          read_only=frozen,
        ),
        dispatch_task_input(
          "dispatch-task-end",
          "计划完成（必填）",
          model.dispatch_task_end_date,
          "YYYY-MM-DD",
          emit.map(value => DraftAction(Input("end_date", value))),
          read_only=frozen,
        ),
      ],
    ],
    details(
      class="journey-details",
      open=model.dispatch_task_project_id.is_empty() ||
        model.dispatch_task_actor_id.is_empty(),
    ) <| [
      summary("公司项目与登录身份"),
      div(class="form-grid") <| [
        dispatch_task_input(
          "dispatch-task-project",
          "项目 ID",
          model.dispatch_task_project_id,
          "真实公司项目 ID",
          emit.map(value => DraftAction(Input("project_id", value))),
          read_only=frozen,
        ),
        div(class="field") <| [
          label("签名身份 · 来自网关会话"),
          p(
            if model.dispatch_task_actor_id.is_empty() {
              "尚未登录"
            } else {
              model.dispatch_task_actor_id
            },
          ),
          secondary_button(emit, LoadDispatchSession, "刷新登录身份"),
        ],
      ],
    ],
    details(class="journey-details") <| [
      summary("可选设置 · 模型与负责人"),
      div(class="form-grid") <| [
        dispatch_task_input(
          "dispatch-task-model",
          "执行模型（可选）",
          model.dispatch_task_model,
          "留空使用 MoonClaw 已配置模型",
          emit.map(value => DraftAction(Input("model", value))),
          read_only=frozen,
        ),
        dispatch_task_input(
          "dispatch-task-owner",
          "负责人 ID（可选）",
          model.dispatch_task_owner_id,
          "授权范围内的负责人",
          emit.map(value => DraftAction(Input("owner_id", value))),
          read_only=frozen,
        ),
      ],
    ],
    details(class="journey-details", open=frozen) <| [
      summary("草稿身份与恢复信息"),
      p(dispatch_draft_note(source)),
    ],
    div(class="form-actions") <| [
      dispatch_draft_create_button(emit, source),
      secondary_button(emit, DraftAction(Park), "暂存并关闭草稿"),
      if !model.products.prepared_product_id.is_empty() {
        secondary_button(
          emit,
          ProductsAction(CancelPreparation),
          "暂存草稿，返回产品",
        )
      } else {
        @html.nothing
      },
    ],
    details(class="journey-details") <| [
      summary("导出或另建草稿"),
      secondary_button(emit, ExportFounderPacket, "下载工作包 Markdown"),
      if source.page != Objectives {
        secondary_button(emit, DraftAction(New), "另建草稿")
      } else {
        @html.nothing
      },
    ],
  ]
}

///|
fn dispatch_task_receipts(model : Model) -> @html.Html {
  if model.dispatch_task_event_id.is_empty() &&
    model.dispatch_task_audit_id.is_empty() {
    small("尚未收到事件或审计收据")
  } else {
    div(class="work-meta") <| [
      span("事件 · \{model.dispatch_task_event_id}"),
      span("审计 · \{model.dispatch_task_audit_id}"),
    ]
  }
}

///|
fn dispatch_task_action(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  if !model.dispatch_task_pending_action.is_empty() {
    status_badge("等待持久化收据", tone="warning")
  } else {
    match model.dispatch_task_stage {
      "pending" =>
        if dispatch_can_start(model) {
          primary_button(
            emit,
            StartDispatchTask,
            if model.dispatch_run is None {
              "Start · MoonClaw 执行"
            } else {
              dispatch_resume_label(model)
            },
          )
        } else {
          status_badge(
            dispatch_native_label(model.dispatch_run),
            tone="warning",
          )
        }
      "in_progress" =>
        if dispatch_can_start(model) {
          primary_button(emit, StartDispatchTask, dispatch_resume_label(model))
        } else if !dispatch_can_submit(model) {
          status_badge(
            dispatch_native_label(model.dispatch_run),
            tone="warning",
          )
        } else {
          div(class="inline-form") <| [
            if dispatch_report_evidence(model).is_empty() {
              dispatch_task_input(
                "dispatch-task-evidence",
                "证据 ID / 可追溯引用",
                model.dispatch_task_evidence_id,
                "真实制品、提交、报告或证据账本引用",
                emit.map(value => InputDispatchTaskEvidenceId(value)),
              )
            } else {
              small(
                "已保留原生执行与交付证据；完整引用见结果详情。",
              )
            },
            primary_button(emit, SubmitDispatchTask, "Submit · 提交验收"),
          ]
        }
      "submitted" =>
        div(class="inline-form") <| [
          if dispatch_can_submit(model) {
            primary_button(
              emit,
              SubmitDispatchTask,
              "Submit · 为已选新来源提交另一份报告",
            )
          } else {
            @html.nothing
          },
          if dispatch_can_accept_report(model) {
            primary_button(
              emit,
              AcceptDispatchTask,
              "Accept · 接受报告 " + model.dispatch_task_report_id,
            )
          } else {
            small(dispatch_accept_report_blocker(model))
          },
        ]
      "accepted" => status_badge("闭环完成", tone="accent")
      _ => status_badge("先创建任务", tone="muted")
    }
  }
}

///|
fn task_read_error(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  section(class="task-read-error", attrs=@html.Attrs::build().role("alert")) <| [
    strong("暂时无法读取任务详情"),
    p(model.dispatch_task_note),
    if model.dispatch_task_pending_action.is_empty() {
      secondary_button(
        emit,
        RefreshDispatchTask(
          model.dispatch_task_id,
          model.dispatch_task_selection,
        ),
        "重新读取任务",
      )
    } else {
      p("正在重试…")
    },
  ]
}

///|
fn dispatch_durable_task_card(
  emit : @rabbita.Emit[Msg],
  model : Model,
) -> @html.Html {
  if (model.page == Workspace || model.page == Objectives) &&
    model.dispatch_task_stage == "loading" {
    if model.dispatch_task_blocked {
      return task_read_error(emit, model)
    }
    return p(
      attrs=@html.Attrs::build().role("status"),
      "正在读取工作与交付…",
    )
  }
  if delivery_coordinated(model) {
    let first = (
        !delivery_pollable(model) &&
        !model.dispatch_task_blocked &&
        !packet_reports(model).is_empty()
      ) ||
      model.packet.draft is Object(_)
    return div(class="task-deliverable") <| [
      if first {
        packet_view(emit, model)
      } else {
        @html.nothing
      },
      delivery_work_view(emit, model),
      if first {
        @html.nothing
      } else {
        packet_view(emit, model)
      },
      if !dispatch_reply_offers(model).is_empty() {
        details(class="journey-details") <| [
          summary("客户反馈"),
          dispatch_reply_view(emit, model),
        ]
      } else {
        @html.nothing
      },
    ]
  }
  let has_files = !packet_reports(model).is_empty()
  article(class="work-card focused-work") <| [
    if model.page == Workspace || has_files {
      @html.nothing
    } else {
      div(class="loop-head") <| [
        strong(model.dispatch_task_title),
        status_badge(
          dispatch_task_stage_label(model.dispatch_task_stage),
          tone=dispatch_task_stage_tone(model.dispatch_task_stage),
        ),
      ]
    },
    packet_view(emit, model),
    if model.page == Objectives || model.page == Workspace {
      @html.nothing
    } else {
      dispatch_journey_view(model)
    },
    div(id="dispatch-source-context") <| [
      p("验收标准 · " + model.dispatch_task_acceptance),
      if model.page == Objectives {
        details([
          summary("工作来源"),
          dispatch_source_context_view(model.dispatch_task_source_context),
        ])
      } else {
        dispatch_source_context_view(model.dispatch_task_source_context)
      },
    ],
    details(
      class="journey-details",
      open=!(dispatch_json_field(model.dispatch_offer_task, "offer_draft")
        is Null),
    ) <| [
      summary("客户方案与回复（可选）"),
      dispatch_offer_view(emit, model),
    ],
    if model.dispatch_task_product_id.is_empty() {
      @html.nothing
    } else {
      p(
        "产品 · " +
        dispatch_product_label(model, model.dispatch_task_product_id),
      )
    },
    details(class="journey-details", id="dispatch-task-receipts") <| [
      summary("任务身份与收据"),
      p("任务 · " + model.dispatch_task_id),
      p("公司项目 · " + model.dispatch_task_project_id),
      p(
        "负责人 · " +
        (if model.dispatch_task_owner_id.is_empty() {
          "未指定"
        } else {
          model.dispatch_task_owner_id
        }),
      ),
      a(
        href="?task=" + dispatch_url_encode(model.dispatch_task_id),
        "正式任务链接",
      ),
      if model.dispatch_task_report_id.is_empty() {
        @html.nothing
      } else {
        p(
          "任务报告 · " +
          model.dispatch_task_report_id +
          " / 创建时产品 · " +
          dispatch_product_label(model, model.dispatch_report_product_id),
        )
      },
      dispatch_task_receipts(model),
      dispatch_commitment_receipts_view(model.dispatch_task_commitment),
    ],
    if packet_delivered_without_run(model) {
      @html.nothing
    } else {
      section(class="journey-section", id="dispatch-execution") <| [
        h3("执行与结果"),
        dispatch_native_result(model, emit~),
        dispatch_execution_settings(emit, model),
        dispatch_guidance_view(emit, model),
        secondary_button(
          emit,
          RefreshDispatchTask(
            model.dispatch_task_id,
            model.dispatch_task_selection,
          ),
          "刷新状态",
        ),
      ]
    },
    if model.dispatch_run is Some(_) {
      section(class="journey-section") <| [
        h3(
          if model.dispatch_task_stage == "accepted" {
            "查看工作记录"
          } else {
            "需要调整？加入人工指令"
          },
        ),
        p(
          if model.dispatch_task_stage == "accepted" {
            "此任务已接受。可以查看原始工作，新的目标请另建任务。"
          } else {
            "在 MoonDesk 检查输出，或继续此工作。回来后明确选择要提交的结果。"
          },
        ),
        dispatch_desk_handoff_view(emit, model),
      ]
    } else {
      @html.nothing
    },
    dispatch_continuation_view(emit, model),
    if has_files && model.dispatch_run is None {
      @html.nothing
    } else if model.page == Objectives && dispatch_can_accept_report(model) {
      @html.nothing
    } else {
      section(
        id="dispatch-task-action",
        class="journey-section task-next-action",
      ) <| [
        h3(
          match model.dispatch_task_stage {
            "pending" => "准备好后开始执行"
            "submitted" => "检查报告并接受结果"
            "accepted" => "任务已接受"
            _ => "查看结果后提交报告"
          },
        ),
        dispatch_task_action(emit, model),
      ]
    },
    secondary_button(emit, ExportFounderPacket, "下载工作包 Markdown"),
    dispatch_learning_next(emit, model),
  ]
}

///|
fn dispatch_durable_board(
  emit : @rabbita.Emit[Msg],
  model : Model,
) -> @html.Html {
  div(class="focused-workspace") <| [
    dispatch_durable_task_card(emit, model),
  ]
}

///|
fn dispatch_view(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  if model.dispatch_task_stage == "loading" && !model.dispatch_task_form_open {
    return section(class="page") <| [
      h1("交付任务"),
      if model.dispatch_task_blocked {
        task_read_error(emit, model)
      } else {
        p(
          attrs=@html.Attrs::build().role("status"),
          "正在读取这项工作的交付与进展…",
        )
      },
      secondary_button(emit, Navigate(Objectives), "返回目标"),
    ]
  }
  let coordinated = delivery_coordinated(model)
  section(class="page") <| [
    if coordinated {
      div(class="page-intro") <| [
        h1("交付任务"),
        secondary_button(emit, Navigate(Objectives), "返回目标"),
      ]
    } else {
      page_intro(
        Dispatch,
        secondary_button(emit, Navigate(Objectives), "返回目标"),
      )
    },
    if coordinated {
      @html.nothing
    } else {
      dispatch_goal_flow(emit, model)
    },
    if coordinated {
      @html.nothing
    } else {
      details(class="journey-details") <| [
        summary("从研究导入工作（可选）"),
        research_import_view(emit, model),
      ]
    },
    if model.dispatch_task_form_open {
      dispatch_task_form(emit, model)
    } else {
      @html.nothing
    },
    if model.dispatch_task_blocked && coordinated {
      div(class="extension-boundary") <| [
        status_badge("操作未完成", tone="warning"),
        p(model.dispatch_task_note),
      ]
    } else {
      @html.nothing
    },
    section(id="dispatch-task-workspace", class="section-block") <| [
      if coordinated {
        @html.nothing
      } else {
        section_title(
          "当前正式任务",
          "执行 → 查看输出 → 按需人工调整 → 提交报告 → 接受结果",
          if model.dispatch_task_id.is_empty() {
            "0 个"
          } else {
            "1 个"
          },
        )
      },
      if model.dispatch_task_id.is_empty() {
        div(class="empty-panel") <| [
          strong("还没有正式任务"),
          p("从目标委派工作，或在下方恢复已有任务。"),
        ]
      } else {
        dispatch_durable_board(emit, model)
      },
    ],
    details(
      class="journey-details task-history",
      open=![
          "", "未保存到此浏览器", "已保存到此浏览器", "已读取此浏览器草稿",
        ].contains(model.dispatch_draft_storage) ||
        (
          model.dispatch_draft_storage == "未保存到此浏览器" &&
          !model.dispatch_drafts.is_empty()
        ) ||
        model.dispatch_drafts.any(draft => {
          [
            "uncertain", "retryable", "rejected", "saving", "creating", "recovering",
          ].contains(draft.state)
        }),
    ) <| [
      summary("其他任务 · 草稿、恢复与手动打开"),
      if coordinated {
        details(class="journey-details") <| [
          summary("从研究导入工作（可选）"),
          research_import_view(emit, model),
        ]
      } else {
        @html.nothing
      },
      dispatch_open_form(emit, model),
      dispatch_draft_list(emit, model),
      secondary_button(emit, OpenDispatchTaskForm, "创建独立任务草稿"),
    ],
  ]
}
