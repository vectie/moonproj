///|
// Local, editable proposals. Never dispatch a model while composing a draft.
fn founder_criteria(title : String) -> String {
  let intent = title.to_lower()
  if ["论文", "dissertation", "thesis"].any(x => intent.contains(x)) {
    "交付文件：审阅副本.docx、章节问题清单.md、开题承诺对照表.md。标明章节和原句，区分证据错误与写作建议。逐项对照开题材料，保留作者论点；资料不足时注明缺口，不代作学术判断。"
  } else if ["研究", "调研", "brief", "research"].any(x => {
      intent.contains(x)
    }) {
    "交付文件：研究简报.md、来源清单.md。结论可追溯到原始来源和日期，列出相反证据、未知项和可检验的下一步。"
  } else {
    "交付可直接使用的「" +
    title.trim().to_owned() +
    "」。逐项列出依据、核对结果和仍需我决定的问题。保留原件，不对外发送。"
  }
}

///|
fn founder_checklist(acceptance : String) -> (String, String) {
  guard acceptance.strip_prefix("交付文件：") is Some(list) else {
    return ("", acceptance)
  }
  match list.find("。") {
    Some(i) => (list[:i].to_owned(), list[i + 1:].to_owned())
    None => (list.to_owned(), "")
  }
}

///|
fn founder_update_criteria(
  acceptance : String,
  field : String,
  value : String,
) -> String {
  let (names, text) = founder_checklist(acceptance)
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
fn founder_expected(acceptance : String) -> Array[String] {
  let (names, _) = founder_checklist(acceptance)
  names
  .replace_all(old="，", new="、")
  .replace_all(old=",", new="、")
  .split("、")
  .map(x => x.trim().to_owned())
  .filter(x => !x.is_empty())
  .to_array()
}

///|
fn founder_missing(acceptance : String, report : Json) -> Array[String] {
  founder_expected(acceptance).filter(name => {
    !packet_files(report).any(f => {
      let mapped = products_text(f, "fulfills")
      (if mapped.is_empty() { products_text(f, "name") } else { mapped }) ==
      name
    })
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
fn founder_brief_update(
  emit : @rabbita.Emit[Msg],
  model : Model,
  draft : DispatchDraft,
  field : String,
  value : String,
) -> (Cmd, Model) {
  let books = founder_books(model)
  if field == "suggest" &&
    (draft.title.trim().is_empty() || !draft.acceptance.trim().is_empty()) {
    return (none, model)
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
    return p(draft.observed_problem.unwrap_or(""))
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
