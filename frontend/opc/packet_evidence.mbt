///|
fn packet_copy_label(file : Json) -> String {
  let base = products_text(file, "base_sha256")
  if base.is_empty() {
    ""
  } else if base == products_text(file, "sha256") {
    "沿用原版"
  } else {
    "本次修改"
  }
}

///|
fn packet_mapping_view(
  emit : @rabbita.Emit[Msg],
  model : Model,
) -> Array[@html.Html] {
  let files = dispatch_continuation_array(model.packet.draft, "input_files")
  let missing = @task_evidence.founder_expected(model.dispatch_task_acceptance).filter(name => {
      !files.any(f => products_text(f, "name") == name)
    },
  )
  files.mapi((index, file) => {
    let name = products_text(file, "name")
    let suffix = packet_copy_label(file)
    let display = if suffix.is_empty() { name } else { name + " · " + suffix }
    let selected = products_text(file, "fulfills")
    if missing.is_empty() ||
      @task_evidence.founder_expected(model.dispatch_task_acceptance).contains(
        name,
      ) {
      p(display)
    } else {
      let id = "packet-match-" + index.to_string()
      div(class="field") <| [
        label(attrs=@html.Attrs::build().for_(id), display + " 对应"),
        @html.select(
          id~,
          on_change=emit.map(value => PacketAction(MapFile(index, value))),
        ) <| [
          @html.option(value="", selected=selected.is_empty(), "其他材料"),
          ..missing.map(item => {
            @html.option(
              value=item,
              selected=selected == item,
              disabled=files.any(f => {
                products_text(f, "fulfills") == item &&
                products_text(f, "name") != name
              }),
              item,
            )
          }),
        ],
      ]
    }
  })
}

///|
fn packet_evidence_view(
  model : Model,
  file : Json,
  native : Bool,
) -> @html.Html {
  let mapped = products_text(file, "fulfills")
  let change = products_text(file, "change")
  let passage = products_text(file, "passage")
  let worker = products_text(file, "worker_id")
  let child = products_text(file, "child_command_id")
  let contribution = products_text(file, "contribution")
  let matched = native &&
    !child.is_empty() &&
    !worker.is_empty() &&
    delivery_workers(products_field(model.dispatch_offer_task, "execution")).any(w => {
        products_text(w, "worker_id") == worker &&
        products_text(w, "child_command_id") == child &&
        products_field(w, "terminal") is True &&
        products_field(w, "successful") is True
      },
    )
  div(class="packet-notes") <| [
    if !mapped.is_empty() && mapped != products_text(file, "name") {
      small("对应 · " + mapped)
    } else {
      @html.nothing
    },
    if native && !change.is_empty() {
      p("本版 · " + change)
    } else {
      @html.nothing
    },
    if matched || (native && !passage.is_empty()) {
      details(
        [
          summary(
            if matched && !passage.is_empty() {
              "专员贡献 · " + worker
            } else {
              "负责人说明 · 未确认复核"
            },
          ),
          if matched && !contribution.is_empty() {
            p(worker + " · " + contribution)
          } else {
            @html.nothing
          },
          if !passage.is_empty() {
            p("负责人注明的依据 · " + passage)
          } else {
            p("未记录原文依据")
          },
          ..dispatch_json_strings(file, "criteria").map(line => {
            p("对应要求 · " + line)
          }),
          if matched {
            small("交回记录 · " + child)
          } else {
            @html.nothing
          },
        ],
      )
    } else if !native && packet_copy_label(file) == "本次修改" {
      small(packet_copy_label(file))
    } else {
      @html.nothing
    },
  ]
}
