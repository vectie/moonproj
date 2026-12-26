///|
using @html {
  a,
  button,
  div,
  header,
  h1,
  h2,
  h3,
  input,
  main_,
  nav,
  nothing,
  p,
  section,
  small,
  span,
  strong,
  textarea,
}

///|
fn scope_name(scope : String) -> String {
  match scope {
    "cp" => "昌平 · 一人公司"
    "cn" => "全国 · 半导体与算电结合"
    "both" => "交叉探索"
    _ => "全部"
  }
}

///|
fn action(
  emit : @rabbita.Emit[Msg],
  label : String,
  msg : Msg,
  style : String,
) -> @html.Html {
  button(type_="button", class="act " + style, on_click=emit(msg), label)
}

///|
fn tag(scope : String) -> @html.Html {
  span(class="scope " + scope, scope_name(scope))
}

///|
fn source_view(
  emit : @rabbita.Emit[Msg],
  s : @board.Signal,
  standalone~ : Bool = false,
) -> @html.Html {
  div(class="source", [
    small(s.kind + " · " + s.date),
    a(
      href=s.url,
      escape=true,
      target=Blank,
      rel="noopener noreferrer",
      if standalone {
        "打开原文 ↗"
      } else {
        s.title + " ↗"
      },
    ),
    p(s.description()),
    action(emit, "从这条资料记想法", Record(s.id), "plain"),
  ])
}

///|
fn note_view(
  emit : @rabbita.Emit[Msg],
  m : Model,
  n : @board.Note,
) -> @html.Html {
  let sources = []
  for id in n.sources {
    if m.board.signal(id) is Some(s) {
      sources.push(source_view(emit, s))
    }
  }
  let group = references(n)
  let peers = (m.board.notes.rev() + m.desk.ideas).filter(other => {
    other.id != n.id && (group == references(other) || other.parent == n.id)
  })
  div(class="reading", [
    div(class="meta", [
      if n.scope == "both" &&
        !n.sources.any(id => m.board.signal(id) is Some({ scope: "both", .. })) {
        span(class="scope both", "跨项目联想")
      } else {
        tag(n.scope)
      },
      small(
        if n.resident == "我" {
          "我的想法"
        } else {
          "MoonTown · " + n.id
        },
      ),
    ]),
    h1(n.title),
    if m.board.note(n.parent) is Some(origin) {
      action(
        emit,
        "接续 · " + origin.title,
        Open("Explore", origin.id),
        "parent",
      )
    } else {
      nothing
    },
    if n.thought != n.title {
      p(class="prose", n.thought)
    } else {
      nothing
    },
    section(class="experiment", [
      if n.experiment != "" {
        h3("可以先试")
      } else {
        nothing
      },
      if n.experiment != "" {
        p(n.experiment)
      } else {
        nothing
      },
      div(class="actions", [
        action(
          emit,
          if m.trial(n.id) is Some(_) {
            "查看试验"
          } else {
            "开始本地试验"
          },
          Start(n.id),
          "primary",
        ),
        if m.live && !m.running {
          action(
            emit,
            "让居民接着想",
            Follow(n.scope, "接续 " + n.id + "「" + n.title + "」\n"),
            "secondary",
          )
        } else {
          nothing
        },
      ]),
    ]),
    if !peers.is_empty() {
      section(
        class="related",
        [
          h3("相关想法"),
          ..peers.map(x => {
            action(emit, x.title, Open("Explore", x.id), "parent")
          }),
        ],
      )
    } else {
      nothing
    },
    if !sources.is_empty() {
      section(class="references", [h3("参考资料"), ..sources])
    } else {
      nothing
    },
  ])
}

///|
fn trial_view(emit : @rabbita.Emit[Msg], m : Model, t : Trial) -> @html.Html {
  let id = t.idea.id
  div(class="reading", [
    div(class="meta", [
      tag(t.idea.scope),
      small(if t.done { "已结束" } else { "我的记录" }),
    ]),
    h1(t.idea.title),
    action(emit, "回看原想法和资料", Open("Ideas", id), "parent"),
    if latest_review(m, id) is Some((round, review)) {
      section(class="finding", [
        p(review),
        action(
          emit,
          "查看第 \{round} 轮试验",
          Open("Projects", cycle_key(round)),
          "parent",
        ),
      ])
    } else {
      nothing
    },
    section(class="experiment", [
      h3("下一步"),
      if t.step != "" {
        p(class="prose", t.step)
      } else {
        nothing
      },
      div(class="actions", [
        if !t.done {
          action(emit, "记录结果", Work(id, "result", ""), "primary")
        } else {
          nothing
        },
        if !t.done {
          action(emit, "修改下一步", Work(id, "step", t.step), "secondary")
        } else {
          nothing
        },
        action(
          emit,
          if t.done {
            "重新打开"
          } else {
            "结束试验"
          },
          Finish(id),
          "plain",
        ),
      ]),
    ]),
    if !t.results.is_empty() {
      section(
        class="results",
        [
          h3("试验记录"),
          if m.live && !m.running {
            action(
              emit,
              "带着最新结果继续探索",
              Follow(t.idea.scope, t.idea.title + "\n" + t.results[0]),
              "parent",
            )
          } else {
            nothing
          },
          ..t.results.map(x => p(class="prose", x)),
        ],
      )
    } else {
      nothing
    },
    small(
      "保存在此浏览器。仅在你提交探索时发送输入框里的内容。",
    ),
  ])
}

///|
fn choice(
  emit : @rabbita.Emit[Msg],
  title : String,
  scope : String,
  info : String,
  msg : Msg,
  current : Bool,
) -> @html.Html {
  button(
    type_="button",
    class=if current { "choice current" } else { "choice" },
    attrs=@html.Attrs::build().aria_pressed(
      if current {
        "true"
      } else {
        "false"
      },
    ),
    on_click=emit(msg),
    [div(class="meta", [tag(scope), small(info)]), strong(title)],
  )
}

///|
fn project_view(
  emit : @rabbita.Emit[Msg],
  m : Model,
  rows : Array[@html.Html],
) -> @html.Html {
  let prototype = sheet_rows(emit, m, rows)
  let history = cycle_rows(emit, m, rows, select_first=prototype is None)
  let report = if prototype is Some(_) { prototype } else { history }
  let work = m.desk.trials.filter(t => {
    @board.includes(m.focus, t.idea.scope) &&
    matches(m, t.idea.title + t.step + t.results.join(" "))
  })
  let id = if m.selected != "" {
    m.selected
  } else {
    work.get(0).map(t => t.idea.id).unwrap_or("")
  }
  for t in work {
    rows.push(
      choice(
        emit,
        t.idea.title,
        t.idea.scope,
        if t.done {
          "已结束"
        } else {
          "我的记录"
        },
        Open("Projects", t.idea.id),
        id == t.idea.id && report is None,
      ),
    )
  }
  if report is Some(html) {
    return html
  }
  if m.trial(id) is Some(t) {
    if m.query == "" {
      rows.push(h3(class="study-title", "研究项目"))
      for k in ["cp", "cn"] {
        rows.push(
          action(emit, scope_name(k) + " · 查看想法", Browse(k), "study"),
        )
      }
    }
    return trial_view(emit, m, t)
  }
  div(
    class="reading",
    [
      h1(
        if m.query == "" {
          "选择一个方向开始试验"
        } else {
          "没有匹配的试验"
        },
      ),
      ..["cp", "cn"]
      .filter(k => m.focus == "all" || m.focus == k || m.focus == "both")
      .map(k => {
        section(class="project", [
          h2(scope_name(k)),
          p(
            if k == "cp" {
              "寻找一个人能在昌平承接的工作，行业不限。"
            } else {
              "沿着全国的设备、算力和电力交易找机会，团队规模不限。"
            },
          ),
          action(emit, "查看这个项目的想法", Browse(k), "secondary"),
        ])
      }),
    ],
  )
}

///|
fn panel(emit : @rabbita.Emit[Msg], m : Model) -> @html.Html {
  let rows = []
  let mut detail = nothing
  let signals = m.tab == "Signals"
  let empty_state = div(class="empty", [
    h2(
      if m.query != "" {
        "没有匹配结果"
      } else if m.tab == "Ideas" {
        "还没有可以试的想法"
      } else {
        "暂时没有观察记录"
      },
    ),
    if m.query != "" {
      action(emit, "清除搜索", Search(""), "secondary")
    } else if m.focus != "all" {
      action(emit, "查看全部", Filter("all"), "secondary")
    } else {
      nothing
    },
  ])
  if m.tab == "Projects" {
    detail = project_view(emit, m, rows)
  } else if signals {
    let visible = m.board.signals.filter(s => {
      @board.includes(m.focus, s.scope) &&
      matches(m, s.title + s.detail + s.kind)
    })
    let id = if m.selected != "" {
      m.selected
    } else {
      visible.get(0).map(s => s.id).unwrap_or("")
    }
    for s in visible {
      rows.push(
        choice(
          emit,
          s.title,
          s.scope,
          s.kind,
          Open("Signals", s.id),
          id == s.id,
        ),
      )
    }
    detail = if m.board.signal(id) is Some(s) {
      div(
        class="reading",
        [
          tag(s.scope),
          h1(s.title),
          source_view(emit, s, standalone=true),
          ..m.board.notes
          .filter(n => n.sources.contains(id))
          .map(n => action(emit, n.title, Open("Explore", n.id), "parent")),
        ],
      )
    } else {
      empty_state
    }
  } else {
    let visible = if m.tab == "Ideas" {
      ideas(m)
    } else {
      m.board.notes
      .rev()
      .filter(n => {
        @board.includes(m.focus, n.scope) && matches(m, n.title + n.thought)
      })
    }
    let id = if m.selected != "" {
      m.selected
    } else {
      visible.get(0).map(n => n.id).unwrap_or("")
    }
    let groups : Map[String, Int32] = Map([])
    if m.tab == "Ideas" {
      for item in m.board.notes {
        let key = references(item)
        groups[key] = groups.get(key).unwrap_or(0) + 1
      }
    }
    let active = if m.tab == "Ideas" {
      m.idea(id).map(references)
    } else {
      None
    }
    for n in visible {
      let key = references(n)
      let selected = if active is Some(other) {
        key == other
      } else {
        id == n.id
      }
      let count = groups.get(key).unwrap_or(0)
      let info = if m.trial(n.id) is Some(t) {
        if t.done {
          "已结束"
        } else {
          "我的记录"
        }
      } else if n.resident == "我" {
        "我"
      } else if count > 1 {
        "\{count} 个角度"
      } else if n.parent != "" {
        "接续"
      } else if n.sources.is_empty() {
        "联想"
      } else {
        "\{n.sources.length()} 份资料"
      }
      rows.push(
        choice(emit, n.title, n.scope, info, Open(m.tab, n.id), selected),
      )
    }
    detail = if m.idea(id) is Some(n) {
      note_view(emit, m, n)
    } else {
      empty_state
    }
  }
  div(
    class=if rows.is_empty() && m.tab == "Projects" {
      "split single"
    } else {
      "split"
    },
    [
      if !rows.is_empty() || m.tab != "Projects" {
        section(class="rail", [
          div(class="rail-head", [
            if m.tab == "Explore" || signals {
              div(class="row", [
                action(
                  emit,
                  "居民观察",
                  Open("Explore", ""),
                  if signals {
                    "quiet"
                  } else {
                    "selected"
                  },
                ),
                action(
                  emit,
                  "公开资料",
                  Open("Signals", ""),
                  if signals {
                    "selected"
                  } else {
                    "quiet"
                  },
                ),
              ])
            } else {
              h3(
                if m.tab == "Ideas" {
                  "待尝试的想法"
                } else {
                  "居民与我的试验"
                },
              )
            },
            small(m.board.day),
          ]),
          div(class="choices", rows),
        ])
      } else {
        nothing
      },
      section(
        class="detail",
        attrs=@html.Attrs::build().id("venture-detail").aria_label("详情"),
        detail,
      ),
    ],
  )
}

///|
fn composer(emit : @rabbita.Emit[Msg], m : Model) -> @html.Html {
  let research = m.composer is ("explore" | "experiment")
  let (heading, hint, submit) = match m.composer {
    "experiment" =>
      (
        "自主试验", "可以补充真实反馈或删掉已有内容。", "开始试验",
      )
    "explore" =>
      (
        "继续探索", "留空由居民自由选题，也可以写下问题或试验反馈。",
        "运行一轮",
      )
    "step" => ("下一步", "最省事的试法是什么？", "保存")
    "result" =>
      (
        "记录结果", "观察到了什么？还有什么疑问？", "保存记录",
      )
    _ =>
      (
        "记想法", "写一句就够了。第一行用作标题。", "保存想法",
      )
  }
  let scope = if m.composer is ("step" | "result") &&
    m.trial(m.selected) is Some(t) {
    t.idea.scope
  } else if m.composer == "idea" &&
    m.focus == "all" &&
    m.board.signal(m.selected) is Some(s) {
    s.scope
  } else {
    m.focus
  }
  section(class="composer", [
    h3(heading + " · " + scope_name(scope)),
    textarea(
      rows=3,
      placeholder=hint,
      value=m.draft,
      maxlength=1500,
      disabled=m.running && research,
      attrs=@html.Attrs::build().id("venture-editor").aria_label(heading),
      on_input=emit.map(s => Draft(s)),
      "",
    ),
    if m.composer == "experiment" {
      p(
        "从 " +
        candidates(m).map(n => "「" + n.title + "」").join("、") +
        " 中自选，也可以全部暂停。发送这些想法、此前研究与上面的文字。最多两轮、四次模型调用，可能计费。只查公开资料，不联系客户或下单。",
      )
    } else if m.composer == "explore" {
      p(
        "只读探索。将发送上面的文字、公开资料及此前观察，最多调用 " +
        (if m.focus == "all" { "4" } else { "2" }) +
        " 次模型，可能计费。",
      )
    } else {
      nothing
    },
    div(class="actions", [
      button(
        type_="button",
        class="act primary",
        disabled=if research {
          m.running ||
          m.loading ||
          (m.composer == "experiment" && candidates(m).is_empty())
        } else {
          m.draft.trim().is_empty()
        },
        on_click=emit(Submit),
        if m.running && research {
          "正在探索…"
        } else {
          submit
        },
      ),
      if !m.running || !research {
        action(emit, "取消", Edit("", ""), "secondary")
      } else {
        nothing
      },
    ]),
  ])
}

///|
fn view(emit : @rabbita.Emit[Msg], m : Model) -> @html.Html {
  div(class="ventures", [
    header([
      a(
        href=if m.standalone { "./ventures.html" } else { "./index.html" },
        escape=true,
        class="brand",
        title=if m.standalone {
          "返回产业探索"
        } else {
          "返回公司工作台"
        },
        [
          @html.img(src="./moonproj.svg", alt="", width=27, height=27),
          strong("MoonProj"),
        ],
      ),
      nav(
        attrs=@html.Attrs::build().aria_label("机会工作区"),
        [
          ..["Explore", "Ideas", "Projects", "Factory"].map(tab => {
            action(
              emit,
              tab,
              Open(tab, ""),
              if m.tab == tab || (tab == "Explore" && m.tab == "Signals") {
                "tab active"
              } else {
                "tab"
              },
            )
          }),
        ],
      ),
      if m.tab == "Factory" {
        div(class="right", [
          action(emit, "下载项目模板", Factory(Plan), "secondary"),
        ])
      } else {
        div(class="right", [
          action(emit, "记想法", Edit("idea", ""), "secondary"),
          if m.running {
            small("居民正在探索…")
          } else if m.live && m.tab == "Projects" && !candidates(m).is_empty() {
            action(
              emit,
              "自主试验",
              Edit("experiment", experiment_draft(m)),
              "primary",
            )
          } else if m.live {
            action(emit, "继续探索", Edit("explore", ""), "primary")
          } else {
            nothing
          },
        ])
      },
    ]),
    if m.tab == "Factory" {
      factory_view(emit, m.lab)
    } else {
      main_([
        div(class="filters", [
          div(
            class="row",
            [
              ..["all", "cp", "cn", "both"].map(k => {
                action(
                  emit,
                  scope_name(k),
                  Filter(k),
                  if m.focus == k {
                    "filter active"
                  } else {
                    "filter"
                  },
                )
              }),
            ],
          ),
          input(
            value=m.query,
            placeholder="搜索当前视图",
            attrs=@html.Attrs::build().aria_label("搜索当前视图"),
            on_input=emit.map(s => Search(s)),
          ),
        ]),
        if m.message != "" {
          div(class="warning", attrs=@html.Attrs::build().role("alert"), [
            span(m.message),
            action(emit, "重新读取", Reload, "plain"),
          ])
        } else {
          nothing
        },
        if m.composer != "" {
          composer(emit, m)
        } else {
          nothing
        },
        if m.loading {
          p(class="empty", "正在读取研究记录…")
        } else {
          panel(emit, m)
        },
        if !m.board.gaps.is_empty() &&
          (m.tab == "Explore" || m.tab == "Signals") {
          small(class="gap", m.board.gaps.join(" · "))
        } else {
          nothing
        },
      ])
    },
  ])
}
