///|
// Local, editable proposals. Never dispatch a model while composing a draft.
fn founder_criteria(title : String) -> String {
  let intent = title.to_lower()
  if ["论文", "导师", "答辩", "dissertation", "thesis"].any(x => {
      intent.contains(x)
    }) {
    "交付文件：审阅副本.docx、章节问题清单.md、开题承诺对照表.md。保留作者论点和无关改动，确认审阅副本能重新打开。\n标明章节和原句，区分证据错误与写作建议。\n逐项对照开题承诺与实际结果，注明差异和依据。资料不足时注明缺口，不代作学术判断。"
  } else if ["研究", "调研", "简报", "brief", "research"].any(x => {
      intent.contains(x)
    }) {
    "交付文件：研究简报.md、来源清单.md。结论可追溯到原始来源和日期。\n列出相反证据、未知项和可检验的下一步。"
  } else {
    "交付可直接使用的「" +
    title.trim().to_owned() +
    "」。逐项列出依据、核对结果和仍需我决定的问题。保留原件，不对外发送。"
  }
}

///|
fn founder_update_criteria(
  acceptance : String,
  field : String,
  value : String,
) -> String {
  let (names, text) = @task_evidence.founder_checklist(acceptance)
  let names = if field == "files" {
    value.replace_all(old="。", new="、")
  } else {
    names
  }
  let text = if field == "criteria" { value } else { text }
  if names.is_empty() {
    text
  } else {
    "交付文件：" + names + "。" + text
  }
}

///|
fn founder_missing(acceptance : String, report : Json) -> Array[String] {
  @task_evidence.founder_expected(acceptance).filter(name => {
    !packet_files(report).any(f => job_promised_name(f) == name)
  })
}

///|
fn founder_books(model : Model) -> Array[CharterResource] {
  match model.charter.charter {
    Some(c) =>
      c.resources.filter(r => r.kind == "moonbook" && !r.desk_url.is_empty())
    None => []
  }
}

///|
fn founder_book_root(book : CharterResource) -> String {
  if ["read_write", "execute"].contains(book.access) &&
    book.uri.has_prefix("/") &&
    !book.uri.has_prefix("//") &&
    book.uri != "/" {
    book.uri
  } else {
    ""
  }
}

///|
// Opt in to reuse the checklist, not the accepted work, sources or authority.
fn founder_prior_checklist(
  model : Model,
  title : String,
) -> (String, String, String)? {
  let state = model.today
  if state.work_state != "ready" ||
    state.actor != model.dispatch_task_actor_id ||
    state.project_id.is_empty() ||
    title.trim().is_empty() {
    return None
  }
  let kind = founder_criteria(title)
  let mut best = None
  let mut stamp = ""
  for t in state.tasks {
    if t.project_id != state.project_id ||
      t.status != "done" ||
      !objective_is_node(state, t) ||
      founder_criteria(t.title) != kind {
      continue
    }
    let meta = objective_metadata(state, t.id)
    let result = products_field(meta, "objective_result")
    let date = products_text(meta, "createdAt")
    guard !products_text(result, "report_id").is_empty() &&
      products_text(meta, "remarks").strip_prefix("验收标准：")
      is Some(text) &&
      !text.trim().is_empty() &&
      (best is None || date > stamp) else {
      continue
    }
    best = Some((t.id, t.title, text.to_owned()))
    stamp = date
  }
  best
}

///|
fn founder_brief_update(
  emit : @rabbita.Emit[Msg],
  model : Model,
  draft : DispatchDraft,
  field : String,
  value : String,
) -> (Cmd, Model) {
  let books = founder_books(model)
  if ["suggest", "reuse"].contains(field) &&
    (draft.title.trim().is_empty() || !draft.acceptance.trim().is_empty()) {
    return (none, model)
  }
  if field == "reuse" {
    guard draft.project_id == model.today.project_id &&
      founder_prior_checklist(model, draft.title) is Some((id, _, criteria)) &&
      id == value else {
      return (none, model)
    }
    return dispatch_save_draft(emit, model, { ..draft, acceptance: criteria, })
  }
  let next = if field == "suggest" {
    { ..draft, acceptance: founder_criteria(draft.title), }
  } else {
    draft
  }
  let reference = next.source_reference.unwrap_or("")
  let candidates = if field == "book" {
    books.filter(b => b.id == value)
  } else {
    books.filter(b => {
      b.desk_url == reference || (reference.is_empty() && books.length() == 1)
    })
  }
  if candidates.length() != 1 {
    return dispatch_save_draft(emit, model, next)
  }
  let book = candidates[0]
  dispatch_save_draft(emit, model, {
    ..next,
    source_reference: Some(book.desk_url),
    observed_problem: Some(next.observed_problem.unwrap_or(next.title)),
    workspace: if field == "book" || next.workspace.is_empty() {
      founder_book_root(book)
    } else {
      next.workspace
    },
  })
}

///|
fn founder_book_picker(
  emit : @rabbita.Emit[Msg],
  model : Model,
  draft : DispatchDraft,
) -> @html.Html {
  if draft.source_reference.unwrap_or("").has_prefix("moonproj:files:") {
    return @html.nothing
  }
  let books = founder_books(model)
  if books.is_empty() {
    return @html.nothing
  }
  div(class="field") <| [
    label(
      attrs=@html.Attrs::build().for_("brief-book"),
      "主稿与资料所在的 MoonBook",
    ),
    @html.select(
      id="brief-book",
      on_change=emit.map(id => DraftAction(Input("book", id))),
    ) <| [
      @html.option(
        value="",
        disabled=true,
        selected=!books.any(b => draft.source_reference == Some(b.desk_url)),
        "选择已关联资料",
      ),
      ..books.map(book => {
        @html.option(
          value=book.id,
          selected=draft.source_reference == Some(book.desk_url),
          book.name +
          (if founder_book_root(book).is_empty() {
            " · 仅引用"
          } else {
            ""
          }),
        )
      }),
    ],
  ]
}

///|
// The proposed first sample is part of the editable brief, not another gate.
fn founder_sample(draft : DispatchDraft) -> String {
  let files = @task_evidence.founder_expected(draft.acceptance)
  guard files is [output, ..] else { return "" }
  let source = if draft.source_reference
    .unwrap_or("")
    .has_prefix("moonproj:files:") {
    ""
  } else {
    match draft.materials {
      Some([primary, ..]) => products_text(primary, "name")
      _ => ""
    }
  }
  let plan = if draft.acceptance.contains("本轮反馈：") {
    "对照上轮主稿做出一处原句、改稿和回复，保留无关段落。"
  } else if draft.title.contains("导师") ||
    output.to_lower().has_suffix(".docx") {
    "核对一处承诺与实际的差异，给出可直接替换的一段及依据，暂缓排版。"
  } else if draft.title.contains("简报") || draft.title.contains("客户") {
    "回答客户最重要的选择：给出一项推荐、一项未选方案和两者依据，暂缓扩写。"
  } else {
    return ""
  }
  "先做「" +
  output +
  "」" +
  (if source.is_empty() { "" } else { "，以「" + source + "」为主稿" }) +
  "：" +
  plan
}
