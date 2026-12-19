///|
/// Scratch documents never enter Desk, resident context, or an HTTP request.
struct Scratch {
  id : String
  text : String
  rows : Array[Array[String]]
  error : String
}

///|
fn blank_sheet(id : String) -> Scratch {
  { id, text: "", rows: [], error: "", }
}

///|
fn process_text(s : Scratch, id : String, sheet : @board.Sheet) -> Scratch {
  if s.id != id {
    return blank_sheet(id)
  }
  let rows = sheet.batch(s.text) catch {
    _ =>
      return {
        ..s,
        rows: [],
        error: "无法处理，请检查工具公式或缩短单份原文。",
      }
  }
  let error = if rows.is_empty() ||
    rows.iter().all(r => r.iter().all(v => v == "")) {
    "没有提取到内容。请核对公告版式，或清空后载入样本。"
  } else {
    ""
  }
  { ..s, rows: if error == "" { rows } else { [] }, error, }
}

///|
fn results_table(
  cols : Array[String],
  rows : Array[Array[String]],
) -> @html.Html {
  div(class="sheet-scroll", [
    @html.table([
      @html.thead([@html.tr(cols.map(n => @html.th(n)))]),
      @html.tbody(
        rows.map(row => {
          @html.tr(row.map(x => @html.td(if x == "" { "待核" } else { x })))
        }),
      ),
    ]),
  ])
}

///|
fn timing(ms : Int32) -> String {
  if ms < 0 {
    return "复用记录"
  }
  if ms == 0 {
    "不到 1 毫秒"
  } else {
    "\{ms} 毫秒"
  }
}

///|
fn record(trial : @board.Prototype) -> @html.Html {
  guard trial.sheet is Some(sheet) else { return p(trial.reason) }
  let total = trial.rows.length()
  let local_ok = trial.rows.filter(r => r.actual == r.expected).length()
  let direct_ok = trial.rows.filter(r => r.direct == r.expected).length()
  let cols = sheet.columns.map(x => x.name)
  let details = []
  for i, row in trial.rows {
    let outputs = [
      ["参考"] + row.expected,
      ["工具"] + row.actual,
      ["模型"] + row.direct,
    ]
    if !row.previous.is_empty() {
      outputs.push(["上版"] + row.previous)
    }
    details.push(
      @html.details(class="case", [
        @html.summary(
          "样本 \{i+1} · " +
          (if row.actual == row.expected && row.direct == row.expected {
            "两者均一致"
          } else {
            "有差异"
          }),
        ),
        results_table(["来源"] + cols, outputs),
        p(row.body),
        @html.a(
          href=row.url,
          escape=true,
          target=Blank,
          rel="noopener noreferrer",
          "打开采购原文 ↗",
        ),
      ]),
    )
  }
  @html.details(
    class="sheet-review",
    [
      @html.summary(
        "第 \{trial.revision} 批 · \{trial.decision}　整行一致　工具 \{local_ok}/\{total}　模型 \{direct_ok}/\{total}",
      ),
      p(trial.lesson),
      p(trial.reason),
      small(
        "整批执行用时　工具 " +
        timing(trial.elapsed_ms) +
        " · 直接用模型 " +
        timing(trial.direct_ms) +
        "（含网络）",
      ),
      ..details,
    ],
  )
}

///|
fn sheet_view(
  emit : @rabbita.Emit[Msg],
  m : Model,
  id : String,
  build : @board.Prototype,
) -> @html.Html {
  guard build.sheet is Some(sheet) else {
    return div(class="reading", [
      tag(build.scope),
      h1("本轮暂不制作"),
      p(build.reason),
    ])
  }
  let work = if m.scratch.id == id { m.scratch } else { blank_sheet(id) }
  let history = m.board.prototypes.rev().filter(b => b.scope == build.scope)
  let documents = []
  for trial in history.rev() {
    for row in trial.rows {
      documents.push(row.body)
    }
  }
  let samples = documents.join("\n---\n")
  let filled = work.text.trim().length() > 0
  div(class="reading sheet", [
    div(class="meta", [
      tag(build.scope),
      small("MoonTown · " + build.decision + " · " + build.day),
    ]),
    h1(sheet.name),
    @html.details([
      @html.summary("适用场景和输入格式"),
      p(sheet.user),
      p(sheet.purpose),
    ]),
    textarea(
      rows=5,
      value=work.text,
      placeholder="粘贴一份原文。多份请用单独一行 --- 分隔。",
      attrs=@html.Attrs::build().aria_label("业务原文"),
      on_input=emit.map(text => PasteSample(id, text)),
      "",
    ),
    div(class="actions", [
      button(
        type_="button",
        class="act primary",
        disabled=!filled,
        on_click=emit(Process(id, sheet)),
        "生成表格",
      ),
      if !filled {
        action(
          emit,
          "载入真实样本",
          PasteSample(id, samples),
          "secondary",
        )
      } else {
        nothing
      },
      if work.rows.length() > 1 &&
        sheet.columns.search_by(col => col.name == "截止时间") is Some(i) {
        action(emit, "按截止时间排序", SortDeadline(i), "secondary")
      } else {
        nothing
      },
      if !work.rows.is_empty() {
        action(emit, "下载 CSV", ExportSheet(sheet), "secondary")
      } else {
        nothing
      },
      if filled {
        action(emit, "清空", PasteSample(id, ""), "plain")
      } else {
        nothing
      },
    ]),
    small("只在浏览器处理，不上传或保存原文。"),
    if work.error != "" {
      p(class="warning", work.error)
    } else {
      nothing
    },
    if !work.rows.is_empty() {
      div(class="sheet-output", [
        results_table(sheet.columns.map(c => c.name), work.rows),
        if work.rows.any(row => row.contains("")) {
          small("待核表示缺少明确值，导出时留空。")
        } else {
          nothing
        },
      ])
    } else {
      nothing
    },
    section(
      class="sheet-history",
      [
        h2("与直接用模型制表对照"),
        p(build.lesson),
        ..history.map(record),
        if m.live && !m.running {
          action(
            emit,
            "带着实测结果继续探索",
            Follow(build.scope, sheet.name + "\n" + build.lesson),
            "parent",
          )
        } else {
          nothing
        },
      ],
    ),
  ])
}

///|
fn sheet_rows(
  emit : @rabbita.Emit[Msg],
  m : Model,
  rows : Array[@html.Html],
) -> @html.Html? {
  let mut detail = None
  let seen = Set([])
  let latest = m.board.prototypes.rev()
  let tools = latest.filter(b => {
    if seen.contains(b.scope) || !@board.includes(m.focus, b.scope) {
      return false
    }
    seen.insert(b.scope)
    true
  })
  for
    b in tools.filter(b => b.decision != "放弃") +
    tools.filter(b => b.decision == "放弃") {
    let name = b.sheet.map(s => s.name).unwrap_or("暂不制作")
    if !matches(m, name + b.reason + b.lesson) {
      continue
    }
    let id = "mvp-" + b.scope
    let selected = m.selected == id || (m.selected == "" && detail is None)
    rows.push(
      choice(
        emit,
        name,
        b.scope,
        if b.sheet is None {
          "已放下"
        } else if b.decision == "放弃" {
          "已放弃 · 可试用"
        } else {
          "使用工具"
        },
        Open("Projects", id),
        selected,
      ),
    )
    if selected {
      detail = Some(sheet_view(emit, m, id, b))
    }
  }
  detail
}
