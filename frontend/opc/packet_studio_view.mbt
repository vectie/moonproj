///|
fn studio_field(
  emit : @rabbita.Emit[Msg],
  form : PacketStudio,
  key : String,
  title : String,
  hint : String,
  long~ : Bool = false,
) -> @html.Html {
  let change = emit.map(v => PacketAction(Studio(Field(key, v))))
  if long {
    dispatch_outcome_textarea(
      "studio-" + key,
      title,
      form.value(key),
      hint,
      change,
    )
  } else {
    dispatch_task_input("studio-" + key, title, form.value(key), hint, change)
  }
}

///|
fn recipient_view(
  emit : @rabbita.Emit[Msg],
  form : PacketStudio,
  files : Array[Json],
) -> Array[@html.Html] {
  let names : Array[String] = []
  let choices = files.mapi((i, file) => {
    let key = "include" + i.to_string()
    let checked = form.value(key) == "yes"
    let name = products_text(file, "name")
    if checked {
      names.push(name)
    }
    label(class="recipient-item", for_=key) <| [
      input(
        id=key,
        input_type=Checkbox,
        checked~,
        on_change=emit.map(_ => {
          PacketAction(Studio(Field(key, if checked { "" } else { "yes" })))
        }),
      ),
      span(name),
    ]
  })
  [
    studio_field(emit, form, "recipient", "收件人", "例如：导师"),
    studio_field(
      emit,
      form,
      "message",
      "交付说明 · README.txt",
      "请审阅哪些改动？",
      long=true,
    ),
    ..choices,
    if names.is_empty() {
      small(
        "只勾选要交出的文件。原文件内的批注也会保留。",
      )
    } else {
      div(class="recipient-preview") <| [
        strong("给 " + form.value("recipient") + " 的文件"),
        p(form.value("message")),
        p("README.txt、" + names.join("、")),
      ]
    },
    primary_button(emit, PacketAction(Studio(Build)), "下载交付包"),
  ]
}

///|
fn studio_passage(
  emit : @rabbita.Emit[Msg],
  form : PacketStudio,
  i : Int32,
  file : Json,
) -> @html.Html {
  let key = i.to_string()
  let original = form.value("was" + key)
  let name = products_text(file, "name")
  if ![".docx", ".txt", ".md", ".markdown", ".csv", ".tsv"].any(ext => {
      name.to_lower().has_suffix(ext)
    }) {
    return small(name + " · 保留原文件")
  }
  if original.is_empty() {
    return details([
      summary("修改 " + name),
      studio_field(
        emit,
        form,
        "before" + key,
        "原句",
        "粘贴一段可唯一定位的原文",
        long=true,
      ),
      studio_field(
        emit,
        form,
        "after" + key,
        "改为",
        "留空两栏即沿用原版",
        long=true,
      ),
    ])
  }
  let suggestion = form.value("before" + key)
  div(class="studio-change") <| [
    strong(name),
    p("原句：" + original),
    p("负责人已改为：" + suggestion),
    studio_field(
      emit,
      form,
      "after" + key,
      "本次保留的文字",
      "可以直接改写",
      long=true,
    ),
    secondary_button(
      emit,
      PacketAction(Studio(Field("after" + key, original))),
      "恢复原句",
    ),
    secondary_button(
      emit,
      PacketAction(Studio(Field("after" + key, suggestion))),
      "采纳建议",
    ),
  ]
}

///|
fn studio_review_view(
  emit : @rabbita.Emit[Msg],
  model : Model,
  report : Json,
) -> Array[@html.Html] {
  let form = model.packet.studio
  let files = packet_files(report)
  let adopted = packet_accepted_id(model) == form.report
  let revise = studio_can_revise(model, form.report)
  let team = adopted ||
    revise ||
    (
      model.dispatch_run is None &&
      dispatch_can_start(model) &&
      !dispatch_setup_needed(model)
    )
  let roles = studio_roles(model)
  let items : Array[@html.Html] = [
    studio_field(
      emit,
      form,
      "feedback",
      if adopted {
        "对这版的新反馈"
      } else {
        "这次要改什么？"
      },
      "粘贴对方的意见和相关原句",
      long=true,
    ),
  ]
  if team {
    if !roles.is_empty() {
      items.push(
        div(class="field") <| [
          label(for_="feedback-role", "复核视角"),
          @html.select(
            id="feedback-role",
            on_change=emit.map(v => PacketAction(Studio(Field("role", v)))),
          ) <| [
            @html.option(
              value="",
              selected=form.value("role").is_empty(),
              "由负责人安排",
            ),
            ..roles.map(r => {
              @html.option(
                value=r.id,
                selected=r.id == form.value("role"),
                r.name,
              )
            }),
          ],
          ..roles
          .filter(r => r.id == form.value("role"))
          .map(r => small(r.mission)),
        ],
      )
    }
    if revise && !adopted {
      items.push(
        secondary_button(
          emit,
          PacketAction(Studio(Delegate(0))),
          "拟好团队修改要求",
        ),
      )
    } else {
      let title = if adopted {
        "准备下一轮草稿"
      } else {
        "交给团队开工"
      }
      let selected = form.value("primary")
      let mut index = 0
      if files.length() > 1 {
        for i, file in files {
          if products_text(file, "name") == selected {
            index = i
          }
        }
        items.push(
          div(class="field") <| [
            label(for_="studio-primary", "主稿（其余文件供参考）"),
            @html.select(
              id="studio-primary",
              on_change=emit.map(v => PacketAction(Studio(Field("primary", v)))),
            ) <| files.mapi((i, file) => {
              let name = products_text(file, "name")
              @html.option(value=name, selected=i == index, name)
            }),
          ],
        )
      }
      let action = PacketAction(Studio(Delegate(index)))
      items.push(
        if adopted {
          primary_button(emit, action, title)
        } else {
          secondary_button(emit, action, title)
        },
      )
    }
  }
  if !adopted {
    for i, file in files {
      items.push(studio_passage(emit, form, i, file))
    }
    items.push(
      studio_field(
        emit,
        form,
        "reply",
        "随稿回复（可选）",
        "另存为回复文本，不会发送",
        long=true,
      ),
    )
    let changes = !form.value("reply").trim().is_empty() ||
      files
      .mapi((i, _) => i.to_string())
      .any(k => form.value("before" + k) != form.value("after" + k))
    if changes {
      items.push(
        primary_button(emit, PacketAction(Studio(Build)), "生成修改副本"),
      )
    } else if !team {
      items.push(
        small("展开文件填写原句和改稿，或补充随稿回复。"),
      )
    }
  }
  items
}

///|
fn studio_view(
  emit : @rabbita.Emit[Msg],
  model : Model,
  report : Json,
) -> @html.Html {
  let form = model.packet.studio
  let fields = match form.mode {
    Review => studio_review_view(emit, model, report)
    Release => recipient_view(emit, form, packet_files(report))
    Recipe => service_view(emit, form)
  }
  div(class="inline-form packet-studio") <| [
    ..fields,
    secondary_button(emit, PacketAction(Studio(Close)), "关闭"),
  ]
}
