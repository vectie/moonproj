///|
fn packet_version_view(
  emit : @rabbita.Emit[Msg],
  report : Json,
  id : String,
  adopted : Bool,
  can_accept : Bool,
) -> @html.Html {
  let command = products_text(
    products_field(report, "delivery_source"),
    "command_id",
  )
  let native = !command.is_empty() && id == "DELIVERY-" + command
  article(class="packet-version") <| [
    strong(if adopted { "已验收" } else { "候选版" }),
    p(products_text(report, "summary")),
    if !products_text(report, "recorded_at").is_empty() {
      small(products_text(report, "recorded_at").replace_all(old="T", new=" "))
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
    if can_accept && !adopted {
      primary_button(emit, PacketAction(Accept(id)), "验收这一版")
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
  let state = model.dispatch_continuation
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
  let adopted = if products_text(receipt, "task_id") == task {
    products_text(receipt, "report_id")
  } else {
    state.accepted_report_id
  }
  let open = !dispatch_task_inspection_only(model) &&
    model.dispatch_task_pending_action.is_empty() &&
    !packet.busy
  let can_accept = open &&
    adopted.is_empty() &&
    (
      parent.is_empty() ||
      (model.today.work_state == "ready" && !(receipt is Object(_)))
    )
  let versions = reports.filter(r => products_text(r, "reportGuid") != adopted)
  let archived = reports
    .filter(r => products_text(r, "reportGuid") == adopted)
    .get(0)
    .unwrap_or(receipt)
  section(class="packet-desk") <| [
    if !adopted.is_empty() && archived is Object(_) {
      packet_version_view(emit, archived, adopted, true, false)
    } else {
      @html.nothing
    },
    ..versions.map(r => {
      packet_version_view(
        emit,
        r,
        products_text(r, "reportGuid"),
        false,
        can_accept,
      )
    }),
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
    if !packet.message.is_empty() {
      p(attrs=@html.Attrs::build().role("status"), packet.message)
    } else {
      @html.nothing
    },
  ]
}
