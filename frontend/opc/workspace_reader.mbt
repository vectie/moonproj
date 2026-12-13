///|
// The browser verifies the archived bytes and supplies selected text. This
// adapter can only prefill an existing form, never accept or send anything.
fn workspace_reader(
  emit : @rabbita.Emit[Msg],
  model : Model,
  origin : String,
  report : String,
  file : Json,
  revision~ : Bool = false,
) -> @html.Html {
  let name = products_text(file, "name")
  if model.page != Workspace || !workspace_readable(name) {
    return @html.nothing
  }
  let key = products_text(delivery_progress(model), "question_key")
  let reply = founder_can_reply(model, key)
  let revise = revision &&
    studio_can_revise(model, report) &&
    model.packet.draft is Null &&
    model.packet.studio.report.is_empty()
  let path = packet_file_path(origin, report, file)
  details(class="archive-reader") <| [
    summary(
      attrs=@html.Attrs::build().aria_label("阅读 · " + name),
      "阅读",
    ),
    div(
      class="reader-body",
      attrs=@html.Attrs::build()
        .data_set("archive-path", path)
        .data_set("filename", name)
        .data_set("version", report),
      "",
    ),
    if reply || revise {
      @html.textarea(
        class="reader-draft",
        rows=1,
        attrs=@html.Attrs::build().aria_label("引用选段"),
        on_input=emit.map(quote => {
          if reply {
            let prior = if model.delivery.reply_key == key {
              model.delivery.reply
            } else {
              ""
            }
            DeliveryAction(Reply(key, prior + quote))
          } else {
            DeliveryAction(PrepareFixes(model.delivery.instruction + quote))
          }
        }),
        "",
      )
    } else {
      @html.nothing
    },
  ]
}

///|
fn workspace_readable(name : String) -> Bool {
  let lower = name.to_lower()
  [".docx", ".md", ".markdown", ".txt", ".tsv", ".csv"].any(suffix => {
    lower.has_suffix(suffix)
  })
}
