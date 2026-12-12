///|
fn packet_version_view(
  emit : @rabbita.Emit[Msg],
  model : Model,
  report : Json,
  id : String,
  label : String,
  can_accept : Bool,
  acceptance : String,
) -> @html.Html {
  let missing = founder_missing(acceptance, report)
  let command = products_text(
    products_field(report, "delivery_source"),
    "command_id",
  )
  let native = !command.is_empty() && id == "DELIVERY-" + command
  article(class="packet-version") <| [
    strong(label),
    p(products_text(report, "summary")),
    if !products_text(report, "recorded_at").is_empty() {
      let stamp = products_text(report, "recorded_at").replace_all(
        old="T",
        new=" ",
      )
      small(if stamp.length() >= 19 { stamp[:19].to_owned() } else { stamp })
    } else {
      @html.nothing
    },
    ..packet_files(report).map(file => {
      let name = products_text(file, "name")
      let digest = products_text(file, "sha256")
      button(
        type_="button",
        class="button button-secondary button-small",
        attrs=@html.Attrs::build().title("下载此版 · SHA-256 " + digest),
        on_click=emit(PacketAction(Download(id, file))),
        "下载 " +
        name +
        " · " +
        (if digest.length() >= 8 { digest[:8].to_owned() } else { digest }),
      )
    }),
    if !missing.is_empty() {
      p(class="boundary-note", "未按清单找到：" + missing.join("、"))
    } else {
      @html.nothing
    },
    if can_accept {
      primary_button(
        emit,
        PacketAction(Accept(id)),
        if missing.is_empty() {
          "验收这一版"
        } else {
          "接受缺件并验收此版"
        },
      )
    } else {
      @html.nothing
    },
    if can_accept && model.dispatch_run is None && dispatch_can_start(model) {
      packet_start_view(emit, report, id)
    } else {
      @html.nothing
    },
    details(
      [
        summary("来源与版本"),
        p(id),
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
    founder_return_view(model),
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
        "候选版",
        can_accept,
        model.dispatch_task_acceptance,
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
        p(
          "仅保存副本 · " +
          dispatch_continuation_array(packet.draft, "input_files")
          .map(f => products_text(f, "name"))
          .join("、"),
        ),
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
    } else if open {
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
) -> @html.Html {
  let files = packet_files(report)
  if files.length() == 1 {
    secondary_button(emit, PacketAction(StartFrom(id, 0)), "以这版开始")
  } else {
    details(class="journey-details") <| [
      summary("以这版开始"),
      p("选择主稿并启动团队，其余文件仅供参考。"),
      ..files.mapi((i, file) => {
        secondary_button(
          emit,
          PacketAction(StartFrom(id, i)),
          "使用 " + products_text(file, "name") + " 开始",
        )
      }),
    ]
  }
}
