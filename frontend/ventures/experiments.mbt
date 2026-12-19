///|
fn latest_review(m : Model, id : String) -> (Int32, String)? {
  for i, c in m.board.cycles.rev() {
    for a in c.attempts {
      if a.idea == id && a.review != "" {
        return Some((m.board.cycles.length() - i, a.review))
      }
    }
  }
  None
}

///|
fn visible_attempts(m : Model, c : @board.Cycle) -> Array[@board.Attempt] {
  c.attempts.filter(a => {
    m.board.note(a.idea) is Some(n) &&
    @board.includes(m.focus, n.scope) &&
    matches(
      m,
      n.title +
      a.reason +
      a.review +
      a.observation +
      (if m.focus == "all" { c.decision + c.next } else { "" }),
    )
  })
}

///|
fn readout(
  emit : @rabbita.Emit[Msg],
  m : Model,
  round : Int32,
  c : @board.Cycle,
) -> @html.Html {
  let items = []
  for a in visible_attempts(m, c) {
    guard m.board.note(a.idea) is Some(n) else { continue }
    let links = []
    for id in a.sources + n.sources.filter(id => !a.sources.contains(id)) {
      if m.board.signal(id) is Some(s) {
        links.push(
          div(class="source", [
            small(
              (if a.sources.contains(id) { "" } else { "原想法 · " }) +
              s.kind +
              " · " +
              s.date,
            ),
            @html.a(
              href=s.url,
              escape=true,
              target=Blank,
              rel="noopener noreferrer",
              s.title + " ↗",
            ),
            p(s.description()),
          ]),
        )
      }
    }
    items.push(
      section(class="finding", [
        div(class="meta", [
          tag(n.scope),
          small(if !a.terms.is_empty() { "已查询" } else { "暂缓" }),
        ]),
        h2(if a.terms.is_empty() { n.title } else { a.terms.join("、") }),
        p(if a.review != "" { a.review } else { a.reason }),
        if a.observation != "" {
          p(class="measured", a.observation)
        } else {
          nothing
        },
        @html.details(
          [
            @html.summary(
              if links.is_empty() {
                "查看判断依据"
              } else {
                "查看试法与原文"
              },
            ),
            if !a.terms.is_empty() {
              p("原想法 · " + n.title)
            } else {
              nothing
            },
            if a.review != "" {
              p(a.reason)
            } else {
              nothing
            },
            if a.expectation != "" {
              p(a.expectation)
            } else {
              nothing
            },
            ..links,
            action(emit, "回看原想法", Open("Explore", n.id), "plain"),
          ],
        ),
      ]),
    )
  }
  div(
    class="reading",
    [
      small("MoonTown · " + c.day),
      h1("第 \{round} 轮试验"),
      if m.focus == "all" {
        p(class="prose", c.decision)
      } else {
        nothing
      },
      if c.next != "" && m.focus == "all" {
        section(class="experiment", [
          h3(
            if round == m.board.cycles.length() {
              "接下来查什么"
            } else {
              "当时决定追查"
            },
          ),
          p(c.next),
        ])
      } else {
        nothing
      },
      ..items,
      if m.live && !m.running {
        action(
          emit,
          "带着结果继续探索",
          Follow(
            m.focus,
            if m.focus != "all" {
              visible_attempts(m, c).map(a => a.review).join("\n")
            } else if round == m.board.cycles.length() {
              ""
            } else {
              c.decision + "\n" + c.next
            },
          ),
          "secondary",
        )
      } else {
        nothing
      },
    ],
  )
}

///|
fn cycle_key(index : Int32) -> String {
  "cycle-\{index}"
}

///|
fn cycle_rows(
  emit : @rabbita.Emit[Msg],
  m : Model,
  rows : Array[@html.Html],
  select_first~ : Bool,
) -> @html.Html? {
  let mut detail = None
  for i, c in m.board.cycles.rev() {
    let attempts = visible_attempts(m, c)
    if attempts.is_empty() {
      continue
    }
    let n = m.board.cycles.length() - i
    let selected = m.selected == cycle_key(n) ||
      (select_first && m.selected == "" && detail is None)
    let examined = attempts.filter(a => !a.terms.is_empty())
    let ran = examined.length()
    let subject = if ran == 0 {
      attempts
      .map(a => m.board.note(a.idea).map(n => n.title).unwrap_or(""))
      .join(" · ")
    } else {
      examined.map(a => a.terms.join("、")).join(" · ")
    }
    rows.push(
      button(
        type_="button",
        class=if selected { "choice current" } else { "choice" },
        on_click=emit(Open("Projects", cycle_key(n))),
        [
          small(
            "第 \{n} 轮 · " +
            (if ran == 0 { "暂缓" } else { "\{ran} 项试验" }),
          ),
          strong(class="short", subject),
        ],
      ),
    )
    if selected {
      detail = Some(readout(emit, m, n, c))
    }
  }
  detail
}
