///|
fn packet_version_view(
  emit : @rabbita.Emit[Msg],
  model : Model,
  report : Json,
  id : String,
  label : String,
  can_accept : Bool,
  acceptance : String,
  current~ : Bool = false,
) -> @html.Html {
  let review = job_review(
    acceptance,
    report,
    products_field(model.dispatch_offer_task, "execution"),
  )
  let missing = review.missing
  let fixes = review.fixes()
  let command = products_text(
    products_field(report, "delivery_source"),
    "command_id",
  )
  let native = job_team_report(report)
  article(class="packet-version") <| [
    strong(
      if current && !fixes.is_empty() {
        label + " · 待复核"
      } else {
        label
      },
    ),
    p(products_text(report, "summary")),
    if !native && !packet_files(report).is_empty() {
      small("自选文件 · 无团队复核记录")
    } else {
      @html.nothing
    },
    ..packet_files(report).mapi((i, file) => {
      let name = products_text(file, "name")
      let digest = products_text(file, "sha256")
      div(class="packet-output") <| [
        button(
          type_="button",
          class="button button-secondary button-small",
          attrs=@html.Attrs::build().title("下载此版 · SHA-256 " + digest),
          on_click=emit(PacketAction(Download(id, file))),
          "下载 " +
          name +
          " · " +
          (if digest.length() >= 8 { digest[:8].to_owned() } else { digest }),
        ),
        job_copy_button(
          emit,
          model,
          model.dispatch_task_id + "/" + id + "/" + i.to_string(),
          file,
        ),
        packet_evidence_view(model, file, native),
      ]
    }),
    if !missing.is_empty() {
      p(class="boundary-note", "缺少文件：" + missing.join("、"))
    } else {
      @html.nothing
    },
    if review.gaps is [important, .. rest] {
      div(class="packet-issues boundary-note") <| [
        p(important),
        if rest.is_empty() {
          @html.nothing
        } else {
          details([summary("查看其余核对项"), ..rest.map(gap => p(gap))])
        },
      ]
    } else {
      @html.nothing
    },
    if !review.applied.is_empty() {
      details(
        [
          summary("负责人如何落实你的决定"),
          ..review.applied.map(item => p(item)),
        ],
      )
    } else {
      @html.nothing
    },
    if can_accept &&
      current &&
      model.packet.draft is Null &&
      id == model.dispatch_task_report_id &&
      delivery_coordinated(model) &&
      delivery_run_state(model) == "completed" &&
      dispatch_report_matches_selection(model) &&
      !model.delivery.editing {
      if fixes.is_empty() {
        secondary_button(emit, DeliveryAction(PrepareFixes("")), "要求修改")
      } else {
        primary_button(
          emit,
          DeliveryAction(PrepareFixes(fixes)),
          "拟好补交要求",
        )
      }
    } else {
      @html.nothing
    },
    if model.delivery.editing &&
      id == model.dispatch_task_report_id &&
      !model.delivery.busy {
      delivery_revision_form(emit, model)
    } else if !can_accept ||
      model.delivery.editing ||
      model.packet.draft is Object(_) {
      @html.nothing
    } else if !fixes.is_empty() {
      secondary_button(
        emit,
        PacketAction(Accept(id)),
        if missing.is_empty() {
          "接受已知缺口并验收此版"
        } else {
          "接受缺件并验收此版"
        },
      )
    } else if !current {
      secondary_button(emit, PacketAction(Accept(id)), "验收此历史版")
    } else {
      primary_button(emit, PacketAction(Accept(id)), "验收这一版")
    },
    if can_accept &&
      model.packet.draft is Null &&
      model.dispatch_run is None &&
      dispatch_can_start(model) &&
      !dispatch_setup_needed(model) &&
      !packet_files(report).is_empty() {
      packet_start_view(emit, report, id, false)
    } else if !packet_accepted_id(model).is_empty() &&
      !packet_files(report).is_empty() &&
      !model.packet.busy {
      packet_start_view(emit, report, id, true)
    } else {
      @html.nothing
    },
    details(
      [
        summary("来源与版本"),
        p(id),
        if !products_text(report, "recorded_at").is_empty() {
          p(products_text(report, "recorded_at"))
        } else {
          @html.nothing
        },
        p(
          if packet_files(report).is_empty() {
            "已存报告"
          } else if native {
            "团队交付 · " + command
          } else {
            "用户选定的文件 · 未自动审查"
          },
        ),
        ..packet_files(report).map(file => {
          p(
            products_text(file, "name") + " · " + products_text(file, "sha256"),
          )
        }),
      ],
    ),
  ]
}

///|
fn packet_view(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  let task = model.dispatch_task_id
  if task.is_empty() ||
    model.dispatch_task_stage == "loading" ||
    products_text(model.dispatch_offer_task, "taskType") == "key_node" {
    return @html.nothing
  }
  let packet = model.packet
  let reports = packet_reports(model)
  let parent = packet_parent(model)
  let receipt = products_field(
    objective_metadata(model.today, parent),
    "objective_result",
  )
  let adopted = packet_accepted_id(model)
  let open = !dispatch_task_inspection_only(model) &&
    model.dispatch_task_pending_action.is_empty() &&
    !packet.busy
  let can_accept = open &&
    !delivery_pollable(model) &&
    !model.dispatch_task_blocked &&
    adopted.is_empty() &&
    (
      parent.is_empty() ||
      (model.today.work_state == "ready" && !(receipt is Object(_)))
    )
  // Reports arrive newest first. A superseded draft isn't a new candidate.
  let candidate = reports
    .get(0)
    .filter(r => products_text(r, "reportGuid") != adopted)
  let latest = candidate.map(r => products_text(r, "reportGuid")).unwrap_or("")
  let history = reports.filter(r => {
    let version = products_text(r, "reportGuid")
    version != adopted && version != latest
  })
  let archived = reports
    .filter(r => products_text(r, "reportGuid") == adopted)
    .get(0)
    .unwrap_or(receipt)
  section(class="packet-desk") <| [
    if !packet.message.is_empty() ||
      packet.draft is Object(_) ||
      delivery_pollable(model) ||
      model.dispatch_task_blocked {
      @html.nothing
    } else {
      founder_return_view(model)
    },
    if !adopted.is_empty() && archived is Object(_) {
      packet_version_view(
        emit,
        model,
        archived,
        adopted,
        "已验收",
        false,
        model.dispatch_task_acceptance,
      )
    } else {
      @html.nothing
    },
    if candidate is Some(r) {
      packet_version_view(
        emit,
        model,
        r,
        products_text(r, "reportGuid"),
        if adopted.is_empty() {
          "候选版"
        } else {
          "有改动"
        },
        can_accept,
        model.dispatch_task_acceptance,
        current=true,
      )
    } else {
      @html.nothing
    },
    if !history.is_empty() {
      details(class="journey-details") <| [
        summary("其他历史版本"),
        ..history.map(r => {
          packet_version_view(
            emit,
            model,
            r,
            products_text(r, "reportGuid"),
            "历史版",
            can_accept,
            model.dispatch_task_acceptance,
          )
        }),
      ]
    } else {
      @html.nothing
    },
    if packet.draft is Object(_) && !packet.busy {
      div(class="inline-form") <| [
        ..packet_mapping_view(emit, model),
        dispatch_outcome_textarea(
          "packet-summary",
          "交付内容与已知缺口",
          packet.note,
          "说明这版完成了什么、还缺什么",
          emit.map(v => PacketAction(Note(v))),
        ),
        primary_button(emit, PacketAction(Save), "保存候选版"),
        secondary_button(emit, PacketAction(DiscardPacket), "取消"),
      ]
    } else if open && !model.delivery.editing {
      secondary_button(
        emit,
        PacketAction(Pick),
        if reports.is_empty() {
          "采用已有成果"
        } else {
          "添加新版本"
        },
      )
    } else {
      @html.nothing
    },
    if !packet.message.is_empty() &&
      (adopted.is_empty() || !packet.message.has_prefix("已保存候选版")) {
      p(attrs=@html.Attrs::build().role("status"), packet.message)
    } else {
      @html.nothing
    },
  ]
}

///|
fn packet_start_view(
  emit : @rabbita.Emit[Msg],
  report : Json,
  id : String,
  next : Bool,
) -> @html.Html {
  let title = if next {
    "以这版开下一轮"
  } else {
    "以这版开始团队复核"
  }
  let action = fn(i : Int32) -> Msg {
    PacketAction(if next { NextFrom(id, i) } else { StartFrom(id, i) })
  }
  let files = packet_files(report)
  if files.length() == 1 {
    secondary_button(emit, action(0), title)
  } else {
    details(class="journey-details") <| [
      summary(title),
      p(
        if next {
          "选择主稿，准备下一轮草稿，保留已收版。"
        } else {
          "选择主稿并启动团队，其余文件仅供参考。"
        },
      ),
      ..files.mapi((i, file) => {
        secondary_button(
          emit,
          action(i),
          products_text(file, "name") +
          (if next { " 作为主稿" } else { " 作为主稿开始" }),
        )
      }),
    ]
  }
}
