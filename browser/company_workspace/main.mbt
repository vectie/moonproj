///|
using @host {
  type V,
  v,
  prop,
  global_value,
  undef,
  opt,
  call,
  invoke,
  make,
  put,
  lookup,
  truthy,
  string,
  number,
  same,
  combine,
  obj,
  merge,
  sequence,
  entries,
  spread,
  fallback,
  then_value,
  default_value,
  optional_method,
  type_name,
  wait,
  promise,
  scalar,
  wrap_exception,
  wrap_async,
  fallthrough,
  absent,
}

///|
let api_bindings : V = obj([])

///|
let k_svg : Ref[V] = Ref(undef())

///|
let sessions : Ref[V] = Ref(undef())

///|
let scheduled : Ref[V] = Ref(undef())

///|
let launch_rect : Ref[V] = Ref(undef())

///|
fn job_app_u_r_l(reference : V, page_u_r_l : V) -> V {
  let attempted = wrap_exception(() => {
    let url : V = make(global_value("URL"), [reference])
    let page : V = make(global_value("URL"), [page_u_r_l])
    let loopback : V = v(fn(host : V) -> V {
      return call(
        sequence([v("127.0.0.1"), v("localhost"), v("[::1]")]),
        "includes",
        [host],
      )
    })
    if truthy(
        fallback(
          fallback(
            fallback(
              fallback(
                fallback(
                  fallback(
                    fallback(
                      fallback(v(!same(prop(url, "protocol"), v("http:"))), () => {
                        v(!truthy(invoke(loopback, [prop(url, "hostname")])))
                      }),
                      () => {
                        v(
                          !truthy(
                            call(sequence([v("4201"), v("4199")]), "includes", [
                              prop(url, "port"),
                            ]),
                          ),
                        )
                      },
                    ),
                    () => v(!same(prop(url, "pathname"), v("/"))),
                  ),
                  () => prop(url, "username"),
                ),
                () => prop(url, "password"),
              ),
              () => {
                v(
                  !truthy(
                    optional_method(
                      call(prop(url, "searchParams"), "get", [v("workspace")]),
                      "startsWith",
                      [v("book-")],
                    ),
                  ),
                )
              },
            ),
            () => {
              v(!truthy(call(prop(url, "searchParams"), "get", [v("path")])))
            },
          ),
          () => {
            v(
              !truthy(
                call(sequence([v("wiki"), v("code")]), "includes", [
                  call(prop(url, "searchParams"), "get", [v("activity")]),
                ]),
              ),
            )
          },
        ),
      ) {
      return v("")
    }
    if truthy(invoke(loopback, [prop(page, "hostname")])) {
      put(url, "hostname", prop(page, "hostname")) |> ignore
    }
    return prop(url, "href")
  })
  match attempted {
    Ok(value) => return value
    Err(thrown) => {
      ignore(thrown)
      return v("")
    }
  }
}

///|
fn new_delivery_receipts(previous : V, next : V) -> V {
  return call(next, "filter", [
    v(fn(job : V) -> V {
      return then_value(
        then_value(
          then_value(prop(job, "parent"), () => prop(job, "receipt")),
          () => call(previous, "has", [prop(job, "id")]),
        ),
        () => {
          v(
            !same(
              call(previous, "get", [prop(job, "id")]),
              prop(job, "receipt"),
            ),
          )
        },
      )
    }),
  ])
}

///|
fn reduced(root : V) -> V {
  return fallback(
    fallback(v(same(prop(prop(root, "dataset"), "motion"), v("paused"))), () => {
      prop(
        call(global_value("window"), "matchMedia", [
          v("(prefers-reduced-motion: reduce)"),
        ]),
        "matches",
      )
    }),
    () => prop(global_value("document"), "hidden"),
  )
}

///|
fn svg(tag : V, attrs : V) -> V {
  let element : V = call(global_value("document"), "createElementNS", [
    k_svg.val,
    tag,
  ])
  for
    element_1550 in entries(
      call(global_value("Object"), "entries", [fallback(attrs, () => obj([]))]),
    ) {
    let group_1550 : V = element_1550
    let key : V = opt(group_1550, "0")
    let value : V = opt(group_1550, "1")
    call(element, "setAttribute", [key, value]) |> ignore
  }
  return element
}

///|
fn sync_tab_indicator(root : V) -> V {
  let nav : V = call(root, "querySelector", [v("[data-workspace-tabs]")])
  let indicator : V = optional_method(nav, "querySelector", [
    v("[data-workspace-tabs-indicator]"),
  ])
  let active : V = optional_method(nav, "querySelector", [
    v("[data-workspace-tab][aria-pressed=\"true\"]"),
  ])
  if truthy(
      fallback(fallback(v(!truthy(nav)), () => v(!truthy(indicator))), () => {
        v(!truthy(active))
      }),
    ) {
    return undef()
  }
  let nav_box : V = call(nav, "getBoundingClientRect", [])
  let tab_box : V = call(active, "getBoundingClientRect", [])
  if truthy(v(number(prop(tab_box, "width")) <= 0.0)) {
    return undef()
  }
  let x : V = combine(
    v(number(prop(tab_box, "left")) - number(prop(nav_box, "left"))),
    prop(nav, "scrollLeft"),
  )
  put(
    prop(indicator, "style"),
    "width",
    v(string(prop(tab_box, "width")) + "px"),
  )
  |> ignore
  put(
    prop(indicator, "style"),
    "transform",
    v("translateX(" + string(x) + "px)"),
  )
  |> ignore
  put(prop(indicator, "style"), "opacity", v("1")) |> ignore
  put(prop(nav, "dataset"), "indicatorReady", v("true")) |> ignore
  undef()
}

///|
fn work_transitions(previous : V, job : V) -> V {
  if truthy(v(!truthy(previous))) {
    return sequence([])
  }
  let events : V = sequence([])
  if truthy(
      then_value(prop(job, "decision"), () => {
        v(!same(prop(previous, "decision"), prop(job, "decision")))
      }),
    ) {
    call(events, "push", [sequence([v("decision"), prop(job, "command")])])
    |> ignore
  }
  for element_2494 in entries(prop(job, "members")) {
    let group_2494 : V = element_2494
    let command : V = opt(group_2494, "0")
    let done : V = opt(group_2494, "1")
    if truthy(v(!truthy(command))) {
      continue
    }
    if truthy(
        then_value(v(!truthy(done)), () => {
          v(!truthy(call(prop(previous, "members"), "has", [command])))
        }),
      ) {
      call(events, "push", [sequence([v("assigned"), command])]) |> ignore
    }
    if truthy(
        then_value(done, () => {
          v(same(call(prop(previous, "members"), "get", [command]), v(false)))
        }),
      ) {
      call(events, "push", [sequence([v("returned"), command])]) |> ignore
    }
  }
  if truthy(
      then_value(
        then_value(prop(job, "command"), () => {
          v(
            same(
              prop(job, "report"),
              combine(v("DELIVERY-"), prop(job, "command")),
            ),
          )
        }),
        () => v(!same(prop(previous, "report"), prop(job, "report"))),
      ),
    ) {
    call(events, "push", [sequence([v("integrated"), prop(job, "command")])])
    |> ignore
  }
  return events
}

///|
fn job_changes(before : V, now : V) -> V {
  if truthy(
      fallback(v(!truthy(before)), () => {
        v(same(prop(now, "stage"), v("unknown")))
      }),
    ) {
    return sequence([])
  }
  let changes : V = sequence([])
  if truthy(
      then_value(prop(now, "receipt"), () => {
        v(!same(prop(before, "receipt"), prop(now, "receipt")))
      }),
    ) {
    call(changes, "push", [v("目标已采纳")]) |> ignore
  }
  if truthy(
      then_value(prop(now, "report"), () => {
        v(!same(prop(before, "report"), prop(now, "report")))
      }),
    ) {
    call(changes, "push", [v("新交付版")]) |> ignore
  }
  if truthy(
      then_value(prop(now, "command"), () => {
        v(same(prop(before, "command"), prop(now, "command")))
      }),
    ) {
    let prior : V = make(global_value("Map"), [prop(before, "members")])
    let count : V = prop(
      call(prop(now, "members"), "filter", [
        v(fn(arg_0 : V) -> V {
          let group_3378 : V = arg_0
          let id : V = opt(group_3378, "0")
          let done : V = opt(group_3378, "1")
          return then_value(then_value(id, () => done), () => {
            v(same(call(prior, "get", [id]), v(false)))
          })
        }),
      ]),
      "length",
    )
    if truthy(count) {
      call(changes, "push", [combine(count, v(" 位专员交回"))]) |> ignore
    }
  }
  if truthy(
      then_value(
        then_value(v(!same(prop(now, "stage"), prop(before, "stage"))), () => {
          v(!same(prop(before, "stage"), v("unknown")))
        }),
        () => v(!truthy(prop(changes, "length"))),
      ),
    ) {
    call(changes, "push", [prop(now, "label")]) |> ignore
  }
  return changes
}

///|
fn seen_key(actor : V, project : V, id : V) -> V {
  return combine(
    v("moonproj.seen.1:"),
    call(global_value("JSON"), "stringify", [sequence([actor, project, id])]),
  )
}

///|
fn show_changes(root : V, board : V, jobs : V, state : V) -> V {
  let host : V = call(board, "querySelector", [v(".workspace-changes")])
  let actor : V = prop(prop(root, "dataset"), "actor")
  let project : V = prop(prop(board, "dataset"), "projectId")
  if truthy(v(!truthy(host))) {
    return undef()
  }
  let signature : V = call(global_value("JSON"), "stringify", [
    sequence([
      actor,
      project,
      prop(prop(board, "dataset"), "ready"),
      call(jobs, "map", [
        v(fn(j : V) -> V {
          return sequence([
            prop(j, "id"),
            prop(j, "command"),
            prop(j, "report"),
            prop(j, "receipt"),
            prop(prop(prop(j, "node"), "dataset"), "stage"),
            sequence(
              spread([
                v(call(global_value("Array"), "from", [prop(j, "members")])),
              ]).cast(),
            ),
          ])
        }),
      ]),
    ]),
  ])
  if truthy(
      then_value(v(same(prop(state, "history"), signature)), () => {
        v(same(host, prop(state, "host")))
      }),
    ) {
    return undef()
  }
  put(state, "history", signature) |> ignore
  put(state, "host", host) |> ignore
  let view : V = fallback(prop(host, "shadowRoot"), () => {
    call(host, "attachShadow", [obj([("mode", v("open"))])])
  })
  let updates : V = sequence([])
  put(state, "unread", make(global_value("Map"), [])) |> ignore
  if truthy(
      then_value(then_value(actor, () => project), () => {
        v(same(prop(prop(board, "dataset"), "ready"), v("true")))
      }),
    ) {
    for job in entries(jobs) {
      if truthy(
          v(
            same(
              prop(prop(prop(job, "node"), "dataset"), "stage"),
              v("unknown"),
            ),
          ),
        ) {
        continue
      }
      let key : V = seen_key(actor, project, prop(job, "id"))
      let now : V = obj([
        ("stage", prop(prop(prop(job, "node"), "dataset"), "stage")),
        ("command", prop(job, "command")),
        ("report", prop(job, "report")),
        ("receipt", prop(job, "receipt")),
        (
          "members",
          call(
            sequence(
              spread([
                v(call(global_value("Array"), "from", [prop(job, "members")])),
              ]).cast(),
            ),
            "filter",
            [
              v(fn(arg_0 : V) -> V {
                let group_4744 : V = arg_0
                let id : V = opt(group_4744, "0")
                return then_value(id, () => v(!same(id, prop(job, "command"))))
              }),
            ],
          ),
        ),
      ])
      let attempted = wrap_exception(() => {
        let before : V = call(global_value("JSON"), "parse", [
          call(global_value("localStorage"), "getItem", [key]),
        ])
        let label : V = prop(
          call(prop(job, "node"), "querySelector", [v(".job-status")]),
          "textContent",
        )
        let changes : V = job_changes(
          before,
          merge([obj([]), now, obj([("label", label)])]),
        )
        if truthy(
            then_value(v(!truthy(prop(changes, "length"))), () => {
              v(
                !same(
                  call(global_value("JSON"), "stringify", [before]),
                  call(global_value("JSON"), "stringify", [now]),
                ),
              )
            }),
          ) {
          call(global_value("localStorage"), "setItem", [
            key,
            call(global_value("JSON"), "stringify", [now]),
          ])
          |> ignore
        }
        if truthy(prop(changes, "length")) {
          call(prop(state, "unread"), "set", [
            prop(job, "id"),
            sequence([key, call(global_value("JSON"), "stringify", [now])]),
          ])
          |> ignore
          call(updates, "push", [
            sequence([prop(job, "node"), call(changes, "join", [v("、")])]),
          ])
          |> ignore
        }
        fallthrough
      })
      match attempted {
        Ok(value) => if !same(value, fallthrough) { return value }
        Err(thrown) => ignore(thrown)
      }
    }
  }
  call(view, "replaceChildren", []) |> ignore
  if truthy(v(!truthy(prop(updates, "length")))) {
    return undef()
  }
  let style : V = call(global_value("document"), "createElement", [v("style")])
  put(
    style,
    "textContent",
    v(
      "details{margin-block:12px;color:var(--ink);font-size:14px}summary{cursor:pointer}button{display:block;text-align:left;overflow-wrap:anywhere;padding:6px 0;background:none;border:0;color:var(--accent);cursor:pointer;font:inherit}button:hover{text-decoration:underline}",
    ),
  )
  |> ignore
  let list : V = call(global_value("document"), "createElement", [v("details")])
  let title : V = call(global_value("document"), "createElement", [v("summary")])
  put(
    title,
    "textContent",
    combine(
      combine(v("自上次查看以来 · "), prop(updates, "length")),
      v(" 项变化"),
    ),
  )
  |> ignore
  put(list, "open", v(false)) |> ignore
  call(list, "append", [title]) |> ignore
  for element_5955 in entries(updates) {
    let group_5955 : V = element_5955
    let node : V = opt(group_5955, "0")
    let label : V = opt(group_5955, "1")
    let item : V = call(global_value("document"), "createElement", [v("button")])
    put(item, "type", v("button")) |> ignore
    put(
      item,
      "textContent",
      combine(
        combine(
          prop(call(node, "querySelector", [v("h3")]), "textContent"),
          v(" · "),
        ),
        label,
      ),
    )
    |> ignore
    let id : V = prop(prop(node, "dataset"), "jobId")
    put(
      item,
      "onclick",
      v(fn() -> V {
        return optional_method(
          call(
            sequence(
              spread([
                v(
                  call(global_value("Array"), "from", [
                    call(board, "querySelectorAll", [v(".flow-job")]),
                  ]),
                ),
              ]).cast(),
            ),
            "find",
            [
              v(fn(n : V) -> V {
                return v(same(prop(prop(n, "dataset"), "jobId"), id))
              }),
            ],
          ),
          "click",
          [],
        )
      }),
    )
    |> ignore
    call(list, "append", [item]) |> ignore
  }
  call(view, "append", [style, list]) |> ignore
  undef()
}

///|
fn draw_wires(root : V, state : V, board : V, hover : V) -> V {
  let host : V = call(board, "querySelector", [v(".flow-wires")])
  if truthy(
      fallback(fallback(v(!truthy(board)), () => v(!truthy(host))), () => {
        v(!truthy(prop(call(board, "getClientRects", []), "length")))
      }),
    ) {
    return undef()
  }
  let box : V = call(board, "getBoundingClientRect", [])
  let jobs : V = call(
    sequence(
      spread([
        v(
          call(global_value("Array"), "from", [
            call(board, "querySelectorAll", [v(".flow-job")]),
          ]),
        ),
      ]).cast(),
    ),
    "map",
    [
      v(fn(node : V) -> V {
        return obj([
          ("node", node),
          (
            "rect",
            call(
              call(node, "closest", [v(".work-chain")]),
              "getBoundingClientRect",
              [],
            ),
          ),
          (
            "members",
            make(global_value("Map"), [
              call(
                sequence(
                  spread([
                    v(
                      call(global_value("Array"), "from", [
                        call(
                          call(node, "closest", [v(".work-chain")]),
                          "querySelectorAll",
                          [v("[data-assignment]")],
                        ),
                      ]),
                    ),
                  ]).cast(),
                ),
                "map",
                [
                  v(fn(row : V) -> V {
                    return sequence([
                      prop(prop(row, "dataset"), "assignment"),
                      v(
                        same(prop(prop(row, "dataset"), "completed"), v("true")),
                      ),
                    ])
                  }),
                ],
              ),
            ]),
          ),
          ("command", prop(prop(node, "dataset"), "command")),
          ("decision", prop(prop(node, "dataset"), "decision")),
          ("report", prop(prop(node, "dataset"), "report")),
          ("id", prop(prop(node, "dataset"), "jobId")),
          ("parent", prop(prop(node, "dataset"), "parent")),
          ("receipt", prop(prop(node, "dataset"), "receipt")),
          (
            "spotlight",
            v(same(prop(prop(node, "dataset"), "stageSpotlight"), v("true"))),
          ),
        ])
      }),
    ],
  )
  show_changes(root, board, jobs, state) |> ignore
  let goals : V = make(global_value("Map"), [
    call(
      sequence(
        spread([
          v(
            call(global_value("Array"), "from", [
              call(board, "querySelectorAll", [v(".flow-goal")]),
            ]),
          ),
        ]).cast(),
      ),
      "map",
      [
        v(fn(node : V) -> V {
          return sequence([
            prop(prop(node, "dataset"), "goalId"),
            call(node, "getBoundingClientRect", []),
          ])
        }),
      ],
    ),
  ])
  let active_id : V = fallback(
    fallback(
      fallback(
        opt(
          opt(
            optional_method(
              call(board, "querySelector", [
                v(".office-agent-row[aria-pressed=\"true\"]"),
              ]),
              "closest",
              [v(".work-chain")],
            ),
            "dataset",
          ),
          "chain",
        ),
        () => hover,
      ),
      () => {
        opt(
          call(jobs, "find", [v(fn(j : V) -> V { return prop(j, "spotlight") })]),
          "id",
        )
      },
    ),
    () => v(""),
  )
  let lines : V = call(jobs, "flatMap", [
    v(fn(job : V) -> V {
      let goal : V = call(goals, "get", [prop(job, "parent")])
      let chain : V = call(prop(job, "node"), "closest", [v(".work-chain")])
      call(chain, "toggleAttribute", [
        v("data-highlight"),
        v(same(prop(job, "id"), active_id)),
      ])
      |> ignore
      if truthy(
          fallback(
            fallback(v(!truthy(goal)), () => {
              v(!truthy(prop(prop(job, "rect"), "width")))
            }),
            () => {
              v(
                number(prop(prop(job, "rect"), "top")) -
                number(prop(goal, "bottom")) >
                64.0,
              )
            },
          ),
        ) {
        return sequence([])
      }
      let x1 : V = v(
        number(
          combine(
            prop(prop(job, "rect"), "left"),
            v(number(prop(prop(job, "rect"), "width")) / 2.0),
          ),
        ) -
        number(prop(box, "left")),
      )
      let y1 : V = v(
        number(prop(prop(job, "rect"), "top")) - number(prop(box, "top")),
      )
      let x2 : V = v(
        number(
          combine(prop(goal, "left"), v(number(prop(goal, "width")) / 2.0)),
        ) -
        number(prop(box, "left")),
      )
      let y2 : V = v(number(prop(goal, "bottom")) - number(prop(box, "top")))
      let middle : V = v(number(combine(y1, y2)) / 2.0)
      let focused : V = fallback(v(!truthy(active_id)), () => {
        v(same(active_id, prop(job, "id")))
      })
      let emphasized : V = v(same(active_id, prop(job, "id")))
      return sequence([
        merge([
          obj([]),
          job,
          obj([
            ("focused", focused),
            ("emphasized", emphasized),
            (
              "path",
              v(
                "M " +
                string(x1) +
                " " +
                string(y1) +
                " C " +
                string(x1) +
                " " +
                string(middle) +
                ", " +
                string(x2) +
                " " +
                string(middle) +
                ", " +
                string(x2) +
                " " +
                string(y2),
              ),
            ),
          ]),
        ]),
      ])
    }),
  ])
  let changed : V = new_delivery_receipts(prop(state, "receipts"), jobs)
  put(
    state,
    "receipts",
    make(global_value("Map"), [
      call(jobs, "map", [
        v(fn(job : V) -> V {
          return sequence([prop(job, "id"), prop(job, "receipt")])
        }),
      ]),
    ]),
  )
  |> ignore
  let live_motion : V = v(!truthy(reduced(root)))
  if truthy(live_motion) {
    for job in entries(jobs) {
      for
        element_8399 in entries(
          work_transitions(
            call(prop(state, "jobs"), "get", [prop(job, "id")]),
            job,
          ),
        ) {
        let group_8399 : V = element_8399
        let event : V = opt(group_8399, "0")
        let command : V = opt(group_8399, "1")
        let member_value : V = call(
          sequence(
            spread([
              v(
                call(global_value("Array"), "from", [
                  call(
                    call(prop(job, "node"), "closest", [v(".work-chain")]),
                    "querySelectorAll",
                    [v("[data-assignment]")],
                  ),
                ]),
              ),
            ]).cast(),
          ),
          "find",
          [
            v(fn(row : V) -> V {
              return v(same(prop(prop(row, "dataset"), "assignment"), command))
            }),
          ],
        )
        let parts : V = if truthy(
            fallback(v(same(event, v("integrated"))), () => {
              v(same(event, v("decision")))
            }),
          ) {
          sequence([prop(job, "node")])
        } else {
          sequence([prop(job, "node"), member_value])
        }
        if truthy(v(same(event, v("returned")))) {
          call(parts, "reverse", []) |> ignore
        }
        call(parts, "forEach", [
          v(fn(part : V, i : V) -> V {
            return optional_method(part, "animate", [
              sequence([
                obj([
                  ("backgroundColor", v("var(--accent-soft)")),
                  ("transform", v("translateY(-2px)")),
                ]),
                obj([("transform", v("translateY(0)"))]),
              ]),
              obj([
                ("duration", v(620)),
                ("delay", v(number(i) * 150.0)),
                ("easing", v("cubic-bezier(.22,1,.36,1)")),
              ]),
            ])
          }),
        ])
        |> ignore
      }
    }
  }
  put(
    state,
    "jobs",
    make(global_value("Map"), [
      call(jobs, "map", [
        v(fn(job : V) -> V { return sequence([prop(job, "id"), job]) }),
      ]),
    ]),
  )
  |> ignore
  let signature : V = call(global_value("JSON"), "stringify", [
    sequence([
      prop(box, "width"),
      prop(box, "height"),
      active_id,
      live_motion,
      call(lines, "map", [
        v(fn(line : V) -> V {
          return sequence([prop(line, "path"), prop(line, "receipt")])
        }),
      ]),
    ]),
  ])
  if truthy(
      fallback(v(!same(signature, prop(state, "wires"))), () => {
        v(
          !truthy(
            optional_method(prop(host, "shadowRoot"), "querySelector", [
              v("svg"),
            ]),
          ),
        )
      }),
    ) {
    put(state, "wires", signature) |> ignore
    let shadow : V = fallback(prop(host, "shadowRoot"), () => {
      call(host, "attachShadow", [obj([("mode", v("open"))])])
    })
    let canvas : V = svg(
      v("svg"),
      obj([
        ("width", v("100%")),
        ("height", v("100%")),
        (
          "viewBox",
          v(
            "0 0 " +
            string(prop(box, "width")) +
            " " +
            string(prop(box, "height")),
          ),
        ),
        ("aria-hidden", v("true")),
      ]),
    )
    put(
      prop(canvas, "style"),
      "cssText",
      v(
        "position:absolute;inset:0;overflow:visible;pointer-events:none;color:var(--ink-muted)",
      ),
    )
    |> ignore
    let defs : V = svg(v("defs"), undef())
    let arrow_value : V = svg(
      v("marker"),
      obj([
        ("id", v("job-contribution-arrow")),
        ("markerWidth", v(7)),
        ("markerHeight", v(7)),
        ("refX", v(6)),
        ("refY", v(3.5)),
        ("orient", v("auto")),
      ]),
    )
    call(arrow_value, "append", [
      svg(
        v("path"),
        obj([
          ("d", v("M 0 0 L 6 3.5 L 0 7")),
          ("fill", v("none")),
          ("stroke", v("currentColor")),
          ("stroke-width", v(1.2)),
        ]),
      ),
    ])
    |> ignore
    let arrow_active : V = svg(
      v("marker"),
      obj([
        ("id", v("job-contribution-arrow-active")),
        ("markerWidth", v(7)),
        ("markerHeight", v(7)),
        ("refX", v(6)),
        ("refY", v(3.5)),
        ("orient", v("auto")),
      ]),
    )
    call(arrow_active, "append", [
      svg(
        v("path"),
        obj([
          ("d", v("M 0 0 L 6 3.5 L 0 7")),
          ("fill", v("none")),
          ("stroke", v("var(--accent)")),
          ("stroke-width", v(1.4)),
        ]),
      ),
    ])
    |> ignore
    call(defs, "append", [arrow_value, arrow_active]) |> ignore
    call(canvas, "append", [defs]) |> ignore
    for line in entries(lines) {
      let attrs : V = obj([
        ("d", prop(line, "path")),
        ("class", v("wire-path")),
        ("fill", v("none")),
        (
          "stroke",
          if truthy(prop(line, "emphasized")) {
            v("var(--accent)")
          } else {
            v("currentColor")
          },
        ),
        (
          "stroke-width",
          if truthy(prop(line, "emphasized")) {
            v(2.1)
          } else {
            v(1.4)
          },
        ),
        ("opacity", if truthy(prop(line, "focused")) { v(1) } else { v(0.28) }),
        (
          "stroke-dasharray",
          if truthy(prop(line, "receipt")) {
            v("")
          } else {
            v("4 5")
          },
        ),
        (
          "marker-end",
          if truthy(prop(line, "emphasized")) {
            v("url(#job-contribution-arrow-active)")
          } else {
            v("url(#job-contribution-arrow)")
          },
        ),
      ])
      call(canvas, "append", [svg(v("path"), attrs)]) |> ignore
    }
    call(shadow, "replaceChildren", [canvas]) |> ignore
  }
  if truthy(live_motion) {
    let canvas : V = optional_method(
      prop(host, "shadowRoot"),
      "querySelector",
      [v("svg")],
    )
    for job in entries(call(changed, "slice", [v(0), v(2)])) {
      let line : V = call(lines, "find", [
        v(fn(line : V) -> V {
          return v(same(prop(line, "id"), prop(job, "id")))
        }),
      ])
      if truthy(fallback(v(!truthy(canvas)), () => v(!truthy(line)))) {
        continue
      }
      let dot : V = svg(
        v("circle"),
        obj([
          ("r", v(4)),
          ("fill", v("var(--accent)")),
          ("data-transfer", v("true")),
        ]),
      )
      let motion : V = svg(
        v("animateMotion"),
        obj([
          ("path", prop(line, "path")),
          ("dur", v("900ms")),
          ("repeatCount", v(1)),
          ("fill", v("freeze")),
        ]),
      )
      call(dot, "append", [motion]) |> ignore
      call(canvas, "append", [dot]) |> ignore
      optional_method(motion, "beginElement", []) |> ignore
      invoke(global_value("setTimeout"), [
        v(fn() -> V { return call(dot, "remove", []) }),
        v(1000),
      ])
      |> ignore
    }
  }
  undef()
}

///|
fn ensure_moon_desk(_root : V, state : V, arg_2 : V) -> V {
  promise(() => {
    let force : V = default_value(arg_2, () => v(false))
    if truthy(prop(state, "deskChecking")) {
      return undef()
    }
    if truthy(
        then_value(v(same(prop(state, "deskStatus"), v("ready"))), () => {
          v(!truthy(force))
        }),
      ) {
      return undef()
    }
    @host.checked(() => put(state, "deskChecking", v(true))) |> ignore
    @host.checked(() => put(state, "deskStatus", v("connecting"))) |> ignore
    @host.checked(() => put(state, "deskError", v(""))) |> ignore
    @host.checked(() => schedule()) |> ignore
    let attempted = wrap_async(() => {
      let response : V = wait(() => {
        invoke(global_value("fetch"), [
          v("/api/company/moondesk/ensure"),
          obj([
            ("method", v("POST")),
            ("credentials", v("same-origin")),
            ("headers", obj([("Content-Type", v("application/json"))])),
            ("body", v("{}")),
          ]),
        ])
      })
      let payload : V = wait(() => {
        call(call(response, "json", []), "catch", [
          v(fn() -> V { return obj([]) }),
        ])
      })
      if truthy(
          then_value(then_value(prop(response, "ok"), () => payload), () => {
            prop(payload, "reachable")
          }),
        ) {
        @host.checked(() => put(state, "deskStatus", v("ready"))) |> ignore
        @host.checked(() => put(state, "deskError", v(""))) |> ignore
      } else {
        @host.checked(() => put(state, "deskStatus", v("offline"))) |> ignore
        @host.checked(() => {
          put(
            state,
            "deskError",
            fallback(opt(payload, "error"), () => {
              v("本地 MoonDesk 服务（127.0.0.1:4201）暂不可用。")
            }),
          )
        })
        |> ignore
      }
      fallthrough
    })
    match attempted {
      Ok(_) => ()
      Err(thrown) => {
        ignore(thrown)
        @host.checked(() => put(state, "deskStatus", v("offline"))) |> ignore
        @host.checked(() => {
          put(
            state,
            "deskError",
            v(
              "未能检查本地 MoonDesk 服务状态，请确认 MoonDesk 已启动。",
            ),
          )
        })
        |> ignore
      }
    }
    @host.checked(() => put(state, "deskChecking", v(false))) |> ignore
    @host.checked(() => schedule()) |> ignore
    undef()
  })
}

///|
fn app_views(root : V, state : V) -> V {
  let host : V = call(root, "querySelector", [v("[data-job-app-host]")])
  if truthy(v(!truthy(host))) {
    return undef()
  }
  let apps : V = host
  if truthy(v(!truthy(prop(state, "appStyle")))) {
    let style : V = call(global_value("document"), "createElement", [v("style")])
    put(
      style,
      "textContent",
      v(
        ".job-app-host iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:var(--paper,#fff)}.job-app-host [hidden]{display:none!important}.job-app-host .app-message{position:absolute;inset:0;display:grid;align-content:center;justify-items:center;gap:10px;padding:24px;color:var(--ink-soft,#48546a);font:14px/1.6 system-ui;text-align:center}.job-app-host .app-message strong{color:var(--ink,#172033);font-size:15px}.job-app-host .app-message p{margin:0;max-width:440px}.job-app-host .app-retry-btn{margin-top:6px;min-height:34px;padding:0 14px;border-radius:7px;border:0;background:var(--accent,#087f8c);color:#fff;font:500 13px/1 system-ui;cursor:pointer}.job-app-host .app-retry-btn:hover{background:var(--accent-dark,#08616a)}",
      ),
    )
    |> ignore
    let message : V = call(global_value("document"), "createElement", [v("div")])
    put(message, "className", v("app-message")) |> ignore
    let heading : V = call(global_value("document"), "createElement", [
      v("strong"),
    ])
    let body : V = call(global_value("document"), "createElement", [v("p")])
    let retry_value : V = call(global_value("document"), "createElement", [
      v("button"),
    ])
    put(retry_value, "type", v("button")) |> ignore
    put(retry_value, "className", v("app-retry-btn")) |> ignore
    put(retry_value, "textContent", v("启动并连接 MoonDesk")) |> ignore
    put(retry_value, "hidden", v(true)) |> ignore
    call(retry_value, "addEventListener", [
      v("click"),
      v(fn() -> V {
        ({
          ensure_moon_desk(root, state, v(true)) |> ignore
          undef()
        })
        |> ignore
        undef()
      }),
    ])
    |> ignore
    call(message, "append", [heading, body, retry_value]) |> ignore
    call(apps, "append", [style, message]) |> ignore
    put(state, "appStyle", style) |> ignore
    put(state, "appMessage", message) |> ignore
    put(state, "appRetry", retry_value) |> ignore
  }
  let job : V = prop(prop(host, "dataset"), "job")
  let url : V = job_app_u_r_l(
    prop(prop(host, "dataset"), "source"),
    prop(prop(global_value("window"), "location"), "href"),
  )
  let visible : V = then_value(
    v(same(prop(prop(host, "dataset"), "visible"), v("true"))),
    () => v(same(prop(prop(root, "dataset"), "active"), v("true"))),
  )
  let identity : V = call(global_value("JSON"), "stringify", [
    sequence([prop(prop(root, "dataset"), "project"), job, url]),
  ])
  if truthy(
      then_value(
        then_value(
          then_value(
            then_value(then_value(then_value(visible, () => job), () => url), () => {
              v(!truthy(call(prop(state, "frames"), "has", [identity])))
            }),
            () => v(!same(prop(state, "deskStatus"), v("ready"))),
          ),
          () => v(!same(prop(state, "deskStatus"), v("offline"))),
        ),
        () => v(!truthy(prop(state, "deskChecking"))),
      ),
    ) {
    ({
      ensure_moon_desk(root, state, v(false)) |> ignore
      undef()
    })
    |> ignore
  }
  let can_mount_frame : V = invoke(global_value("Boolean"), [
    then_value(then_value(then_value(visible, () => job), () => url), () => {
      fallback(call(prop(state, "frames"), "has", [identity]), () => {
        v(same(prop(state, "deskStatus"), v("ready")))
      })
    }),
  ])
  for element_14747 in entries(prop(state, "frames")) {
    let group_14747 : V = element_14747
    let key : V = opt(group_14747, "0")
    let frame : V = opt(group_14747, "1")
    put(
      frame,
      "hidden",
      fallback(v(!truthy(can_mount_frame)), () => v(!same(key, identity))),
    )
    |> ignore
  }
  put(prop(state, "appRetry"), "hidden", v(true)) |> ignore
  put(
    prop(state, "appMessage"),
    "hidden",
    fallback(v(!truthy(visible)), () => {
      then_value(can_mount_frame, () => {
        call(prop(state, "frames"), "has", [identity])
      })
    }),
  )
  |> ignore
  if truthy(then_value(then_value(visible, () => job), () => v(!truthy(url)))) {
    let loading : V = v(
      same(prop(prop(host, "dataset"), "readState"), v("loading")),
    )
    let unavailable : V = v(
      same(prop(prop(host, "dataset"), "readState"), v("unavailable")),
    )
    put(
      lookup(prop(prop(state, "appMessage"), "children"), v(0)),
      "textContent",
      if truthy(loading) {
        v("正在读取这项工作…")
      } else if truthy(unavailable) {
        v("这项工作尚未载入")
      } else if truthy(prop(prop(host, "dataset"), "source")) {
        v("此任务关联了外部来源")
      } else {
        v("这项工作尚未关联可编辑材料")
      },
    )
    |> ignore
    put(
      lookup(prop(prop(state, "appMessage"), "children"), v(1)),
      "textContent",
      if truthy(loading) {
        v("保留已经打开的编辑器。")
      } else if truthy(unavailable) {
        v(
          "请刷新工作状态，或进入“团队与交付”核对读取结果。",
        )
      } else if truthy(prop(prop(host, "dataset"), "source")) {
        v(
          "用“独立打开”查看来源，或进入“团队与交付”。",
        )
      } else {
        v(
          "可以先在“团队与交付”中确认任务、工作区与交付要求。",
        )
      },
    )
    |> ignore
  } else if truthy(
      then_value(then_value(then_value(visible, () => job), () => url), () => {
        v(!truthy(can_mount_frame))
      }),
    ) {
    let offline : V = v(same(prop(state, "deskStatus"), v("offline")))
    put(
      lookup(prop(prop(state, "appMessage"), "children"), v(0)),
      "textContent",
      if truthy(offline) {
        v("无法连接本地 MoonDesk")
      } else {
        v("正在连接本地 MoonDesk…")
      },
    )
    |> ignore
    put(
      lookup(prop(prop(state, "appMessage"), "children"), v(1)),
      "textContent",
      if truthy(offline) {
        fallback(prop(state, "deskError"), () => {
          v("请确认 MoonDesk.app 已安装并运行在 127.0.0.1:4201。")
        })
      } else {
        v(
          "如果 MoonDesk 尚未启动，将自动在后台唤醒并载入当前工作材料。",
        )
      },
    )
    |> ignore
    put(prop(state, "appRetry"), "hidden", v(!truthy(offline))) |> ignore
  }
  if truthy(
      then_value(can_mount_frame, () => {
        v(!truthy(call(prop(state, "frames"), "has", [identity])))
      }),
    ) {
    let frame : V = call(global_value("document"), "createElement", [
      v("iframe"),
    ])
    let mut frame_url : V = url
    let attempted = wrap_exception(() => {
      let parsed : V = make(global_value("URL"), [
        url,
        prop(prop(global_value("window"), "location"), "origin"),
      ])
      if truthy(
          v(!truthy(call(prop(parsed, "searchParams"), "has", [v("locale")]))),
        ) {
        call(prop(parsed, "searchParams"), "set", [v("locale"), v("zh-Hans")])
        |> ignore
      }
      ({
        frame_url = call(parsed, "toString", [])
        frame_url
      })
      |> ignore
      fallthrough
    })
    match attempted {
      Ok(value) => if !same(value, fallthrough) { return value }
      Err(thrown) => ignore(thrown)
    }
    put(frame, "src", frame_url) |> ignore
    put(
      frame,
      "title",
      v(
        "MoonDesk · " +
        string(fallback(prop(prop(host, "dataset"), "title"), () => job)),
      ),
    )
    |> ignore
    call(frame, "setAttribute", [
      v("sandbox"),
      v(
        "allow-scripts allow-same-origin allow-forms allow-downloads allow-modals allow-popups",
      ),
    ])
    |> ignore
    put(prop(frame, "dataset"), "jobApp", job) |> ignore
    call(prop(state, "frames"), "set", [identity, frame]) |> ignore
    call(apps, "append", [frame]) |> ignore
    put(prop(state, "appMessage"), "hidden", v(true)) |> ignore
  }
  let external_value : V = call(root, "querySelector", [
    v("[data-workspace-source-link]"),
  ])
  if truthy(then_value(external_value, () => url)) {
    put(external_value, "href", url) |> ignore
  }
  if truthy(
      then_value(
        then_value(visible, () => v(!same(job, prop(state, "lastJob")))),
        () => v(!truthy(reduced(root))),
      ),
    ) {
    let pane : V = call(root, "querySelector", [v(".job-app-window")])
    for animation in entries(call(pane, "getAnimations", [])) {
      call(animation, "cancel", []) |> ignore
    }
    let box : V = call(pane, "getBoundingClientRect", [])
    let origin : V = if truthy(launch_rect.val) {
      v(
        string(
          call(global_value("Math"), "max", [
            v(0),
            v(
              number(
                combine(
                  prop(launch_rect.val, "x"),
                  v(number(prop(launch_rect.val, "width")) / 2.0),
                ),
              ) -
              scalar(box, "x"),
            ),
          ]),
        ) +
        "px " +
        string(prop(box, "height")) +
        "px",
      )
    } else {
      v("50% 100%")
    }
    call(pane, "animate", [
      sequence([
        obj([
          ("opacity", v(0.35)),
          ("transform", v("translateY(12px) scale(.96)")),
          ("transformOrigin", origin),
        ]),
        obj([
          ("opacity", v(1)),
          ("transform", v("none")),
          ("transformOrigin", origin),
        ]),
      ]),
      obj([("duration", v(240)), ("easing", v("cubic-bezier(.2,.8,.2,1)"))]),
    ])
    |> ignore
  }
  if truthy(
      then_value(job, () => {
        v(same(prop(prop(root, "dataset"), "active"), v("true")))
      }),
    ) {
    put(state, "lastJob", job) |> ignore
  }
  if truthy(
      then_value(then_value(v(!truthy(job)), () => prop(state, "lastJob")), () => {
        v(same(prop(prop(root, "dataset"), "active"), v("true")))
      }),
    ) {
    let card : V = call(
      sequence(
        spread([
          v(
            call(global_value("Array"), "from", [
              call(root, "querySelectorAll", [v(".flow-job")]),
            ]),
          ),
        ]).cast(),
      ),
      "find",
      [
        v(fn(n : V) -> V {
          return v(
            same(prop(prop(n, "dataset"), "jobId"), prop(state, "lastJob")),
          )
        }),
      ],
    )
    if truthy(card) {
      let target : V = if truthy(call(card, "closest", [v("[hidden]")])) {
        optional_method(
          call(card, "closest", [v(".branch")]),
          "querySelector",
          [v(".branch-row")],
        )
      } else {
        card
      }
      optional_method(target, "focus", [obj([("preventScroll", v(true))])])
      |> ignore
      optional_method(target, "scrollIntoView", [obj([("block", v("nearest"))])])
      |> ignore
      put(state, "lastJob", v("")) |> ignore
    }
  }
  if truthy(
      then_value(
        then_value(
          then_value(prop(state, "appVisible"), () => v(!truthy(job))),
          () => v(same(prop(prop(root, "dataset"), "active"), v("true"))),
        ),
        () => v(!truthy(reduced(root))),
      ),
    ) {
    optional_method(
      call(root, "querySelector", [v(".company-flow")]),
      "animate",
      [
        sequence([obj([("opacity", v(0.45))]), obj([("opacity", v(1))])]),
        obj([("duration", v(180)), ("easing", v("ease-out"))]),
      ],
    )
    |> ignore
  }
  put(state, "appVisible", visible) |> ignore
  undef()
}

///|
fn locate(button : V) -> V {
  promise(() => {
    let group_17969 : V = prop(button, "dataset")
    let path : V = prop(group_17969, "passagePath")
    let filename : V = prop(group_17969, "filename")
    let quote : V = prop(group_17969, "quote")
    let result_value : V = prop(button, "nextElementSibling")
    if truthy(
        @host.checked(() => {
          fallback(v(!truthy(result_value)), () => {
            v(
              !truthy(
                call(path, "startsWith", [v("/api/company/delivery/file/")]),
              ),
            )
          })
        }),
      ) {
      return undef()
    }
    let output : V = @host.checked(() => {
      fallback(prop(result_value, "shadowRoot"), () => {
        call(result_value, "attachShadow", [obj([("mode", v("open"))])])
      })
    })
    @host.checked(() => {
      put(prop(prop(output, "host"), "dataset"), "sourcePath", path)
    })
    |> ignore
    @host.checked(() => {
      put(prop(prop(output, "host"), "dataset"), "sourceQuote", quote)
    })
    |> ignore
    let current_value : V = v(fn() -> V {
      return then_value(
        then_value(prop(button, "isConnected"), () => {
          v(same(prop(prop(button, "dataset"), "passagePath"), path))
        }),
        () => v(same(prop(prop(button, "dataset"), "quote"), quote)),
      )
    })
    @host.checked(() => {
      put(output, "textContent", v("正在核对交回版…"))
    })
    |> ignore
    let attempted = wrap_async(() => {
      let group_18465 : V = wait(() => {
        call(global_value("Promise"), "all", [
          sequence([
            invoke(prop(api_bindings, "load_0"), []),
            invoke(global_value("fetch"), [path]),
          ]),
        ])
      })
      let group_18466 : V = opt(group_18465, "0")
      let locate_passage : V = prop(group_18466, "locatePassage")
      let response : V = opt(group_18465, "1")
      if truthy(v(!truthy(prop(response, "ok")))) {
        return @host.reject(make(global_value("Error"), []))
      }
      let group_18609 : V = wait(() => call(response, "json", []))
      let data : V = prop(group_18609, "data")
      let group_18652 : V = wait(() => {
        invoke(locate_passage, [
          filename,
          data,
          call(call(path, "split", [v("/")]), "at", [v(-1.0)]),
          quote,
        ])
      })
      let number_value : V = prop(group_18652, "number")
      let before : V = prop(group_18652, "before")
      let after : V = prop(group_18652, "after")
      if truthy(@host.checked(() => v(!truthy(invoke(current_value, []))))) {
        return undef()
      }
      let match_value : V = @host.checked(() => {
        call(global_value("document"), "createElement", [v("mark")])
      })
      @host.checked(() => put(match_value, "textContent", quote)) |> ignore
      @host.checked(() => {
        call(output, "replaceChildren", [
          combine(
            combine(
              combine(
                combine(v("第 "), number_value),
                if truthy(
                    call(
                      make(global_value("RegExp"), [v("\\.docx$"), v("i")]),
                      "test",
                      [filename],
                    ),
                  ) {
                  v(" 段")
                } else {
                  v(" 行")
                },
              ),
              v(" · "),
            ),
            before,
          ),
          match_value,
          after,
        ])
      })
      |> ignore
      fallthrough
    })
    match attempted {
      Ok(value) => if !same(value, fallthrough) { return value }
      Err(thrown) => {
        ignore(thrown)
        if truthy(@host.checked(() => invoke(current_value, []))) {
          @host.checked(() => {
            put(
              output,
              "textContent",
              v("无法在此版唯一定位，请打开交回文件核对。"),
            )
          })
          |> ignore
        }
      }
    }
    undef()
  })
}

///|
fn reveal_file(root : V, state : V) -> V {
  for
    result_value in entries(
      call(root, "querySelectorAll", [v(".passage-result[data-source-path]")]),
    ) {
    if truthy(
        fallback(
          v(
            !same(
              opt(
                opt(prop(result_value, "previousElementSibling"), "dataset"),
                "passagePath",
              ),
              prop(prop(result_value, "dataset"), "sourcePath"),
            ),
          ),
          () => {
            v(
              !same(
                opt(
                  opt(prop(result_value, "previousElementSibling"), "dataset"),
                  "quote",
                ),
                prop(prop(result_value, "dataset"), "sourceQuote"),
              ),
            )
          },
        ),
      ) {
      optional_method(prop(result_value, "shadowRoot"), "replaceChildren", [])
      |> ignore
      call(global_value("Reflect"), "deleteProperty", [
        prop(result_value, "dataset"),
        v("sourcePath"),
      ])
      |> ignore
      call(global_value("Reflect"), "deleteProperty", [
        prop(result_value, "dataset"),
        v("sourceQuote"),
      ])
      |> ignore
    }
  }
  let target : V = call(root, "querySelector", [
    v(".packet-output[data-located]:not([data-located=\"\"])"),
  ])
  if truthy(v(!truthy(target))) {
    put(state, "anchor", v("")) |> ignore
    return undef()
  }
  if truthy(
      fallback(
        v(same(prop(state, "anchor"), prop(prop(target, "dataset"), "located"))),
        () => v(!same(prop(prop(root, "dataset"), "active"), v("true"))),
      ),
    ) {
    return undef()
  }
  for node = target
      truthy(then_value(node, () => v(!same(node, root))))
      node = prop(node, "parentElement") {
    if truthy(v(same(prop(node, "tagName"), v("DETAILS")))) {
      put(node, "open", v(true)) |> ignore
    }
  }
  if truthy(v(!truthy(prop(call(target, "getClientRects", []), "length")))) {
    return undef()
  }
  put(state, "anchor", prop(prop(target, "dataset"), "located")) |> ignore
  let evidence : V = call(target, "querySelector", [v(".packet-notes details")])
  if truthy(evidence) {
    put(evidence, "open", v(true)) |> ignore
  }
  call(target, "focus", [obj([("preventScroll", v(true))])]) |> ignore
  call(target, "scrollIntoView", [obj([("block", v("center"))])]) |> ignore
  let button : V = call(target, "querySelector", [v("[data-passage-path]")])
  if truthy(button) {
    ({
      locate(button) |> ignore
      undef()
    })
    |> ignore
  }
  undef()
}

///|
fn read_archive(host : V) -> V {
  promise(() => {
    let group_20405 : V = prop(host, "dataset")
    let path : V = prop(group_20405, "archivePath")
    let filename : V = prop(group_20405, "filename")
    let version : V = prop(group_20405, "version")
    let view : V = @host.checked(() => {
      fallback(prop(host, "shadowRoot"), () => {
        call(host, "attachShadow", [obj([("mode", v("open"))])])
      })
    })
    let current_value : V = v(fn() -> V {
      return then_value(
        then_value(prop(host, "isConnected"), () => {
          v(same(prop(prop(host, "dataset"), "archivePath"), path))
        }),
        () => v(same(prop(prop(host, "dataset"), "filename"), filename)),
      )
    })
    @host.checked(() => {
      put(view, "textContent", v("正在核对文件版本…"))
    })
    |> ignore
    let attempted = wrap_async(() => {
      if truthy(
          @host.checked(() => {
            v(
              !truthy(
                call(path, "startsWith", [v("/api/company/delivery/file/")]),
              ),
            )
          }),
        ) {
        return @host.reject(make(global_value("Error"), []))
      }
      let group_20769 : V = wait(() => {
        call(global_value("Promise"), "all", [
          sequence([
            invoke(prop(api_bindings, "load_1"), []),
            invoke(global_value("fetch"), [path]),
          ]),
        ])
      })
      let group_20770 : V = opt(group_20769, "0")
      let archive_lines : V = prop(group_20770, "archiveLines")
      let response : V = opt(group_20769, "1")
      if truthy(v(!truthy(prop(response, "ok")))) {
        return @host.reject(make(global_value("Error"), []))
      }
      let group_20910 : V = wait(() => call(response, "json", []))
      let data : V = prop(group_20910, "data")
      let lines : V = wait(() => {
        invoke(archive_lines, [
          filename,
          data,
          call(call(path, "split", [v("/")]), "at", [v(-1.0)]),
        ])
      })
      if truthy(@host.checked(() => v(!truthy(invoke(current_value, []))))) {
        return undef()
      }
      let style : V = @host.checked(() => {
        call(global_value("document"), "createElement", [v("style")])
      })
      @host.checked(() => {
        put(
          style,
          "textContent",
          v(
            "textarea{box-sizing:border-box;display:block;width:100%;min-height:clamp(180px,40vh,560px);resize:vertical;border:1px solid var(--line);background:var(--paper);color:var(--ink);font:15px/1.8 system-ui;padding:1em}button{background:var(--accent);color:var(--paper);border:0;border-radius:6px;padding:8px 12px;cursor:pointer;margin:8px 0}small{display:block;color:var(--ink-soft)}",
          ),
        )
      })
      |> ignore
      let body : V = @host.checked(() => {
        call(global_value("document"), "createElement", [v("textarea")])
      })
      @host.checked(() => put(body, "readOnly", v(true))) |> ignore
      @host.checked(() => put(body, "value", call(lines, "join", [v("\n")])))
      |> ignore
      @host.checked(() => {
        call(body, "setAttribute", [
          v("aria-label"),
          combine(filename, v(" · 只读正文")),
        ])
      })
      |> ignore
      let action : V = @host.checked(() => {
        call(global_value("document"), "createElement", [v("button")])
      })
      let note : V = @host.checked(() => {
        call(global_value("document"), "createElement", [v("small")])
      })
      @host.checked(() => put(action, "type", v("button"))) |> ignore
      @host.checked(() => {
        put(
          action,
          "textContent",
          if truthy(prop(host, "nextElementSibling")) {
            v("选段写入反馈")
          } else {
            v("复制选段与出处")
          },
        )
      })
      |> ignore
      @host.checked(() => call(note, "setAttribute", [v("role"), v("status")]))
      |> ignore
      @host.checked(() => {
        put(note, "textContent", v("只读正文 · 选中文字可引用"))
      })
      |> ignore
      put(
        action,
        "onclick",
        v(fn() -> V {
          promise(() => {
            if truthy(
                @host.checked(() => v(!truthy(invoke(current_value, [])))),
              ) {
              return undef()
            }
            let selection : V = @host.checked(() => {
              call(prop(body, "value"), "slice", [
                prop(body, "selectionStart"),
                prop(body, "selectionEnd"),
              ])
            })
            if truthy(
                @host.checked(() => v(!truthy(call(selection, "trim", [])))),
              ) {
              @host.checked(() => {
                put(
                  note,
                  "textContent",
                  v("请先在正文中选一段文字。"),
                )
              })
              |> ignore
              @host.checked(() => call(body, "focus", [])) |> ignore
              return undef()
            }
            let index : V = @host.checked(() => {
              prop(
                call(
                  call(prop(body, "value"), "slice", [
                    v(0),
                    prop(body, "selectionStart"),
                  ]),
                  "split",
                  [v("\n")],
                ),
                "length",
              )
            })
            let quote : V = @host.checked(() => {
              combine(
                combine(
                  combine(
                    combine(
                      combine(
                        combine(
                          combine(
                            combine(combine(v("\n"), filename), v(" · ")),
                            version,
                          ),
                          v(" · 第 "),
                        ),
                        index,
                      ),
                      if truthy(
                          call(
                            make(global_value("RegExp"), [v("\\.docx$"), v("i")]),
                            "test",
                            [filename],
                          ),
                        ) {
                        v(" 段")
                      } else {
                        v(" 行")
                      },
                    ),
                    v("起：「"),
                  ),
                  selection,
                ),
                v("」\n"),
              )
            })
            let draft : V = prop(host, "nextElementSibling")
            if truthy(v(!truthy(draft))) {
              let attempted = wrap_async(() => {
                wait(() => {
                  call(
                    prop(global_value("navigator"), "clipboard"),
                    "writeText",
                    [quote],
                  )
                })
                |> ignore
                @host.checked(() => {
                  put(note, "textContent", v("已复制选段与出处。"))
                })
                |> ignore
                fallthrough
              })
              match attempted {
                Ok(value) => if !same(value, fallthrough) { return value }
                Err(thrown) => {
                  ignore(thrown)
                  @host.checked(() => call(body, "focus", [])) |> ignore
                  @host.checked(() => {
                    put(
                      note,
                      "textContent",
                      v("未能复制，请手动复制选中文字。"),
                    )
                  })
                  |> ignore
                }
              }
              return undef()
            }
            @host.checked(() => put(draft, "value", quote)) |> ignore
            @host.checked(() => {
              call(draft, "dispatchEvent", [
                make(global_value("Event"), [
                  v("input"),
                  obj([("bubbles", v(true))]),
                ]),
              ])
            })
            |> ignore
            @host.checked(() => {
              invoke(global_value("requestAnimationFrame"), [
                v(fn() -> V {
                  let pane : V = call(host, "closest", [v(".job-app-window")])
                  let field : V = optional_method(pane, "querySelector", [
                    v("#founder-reply, #delivery-revision"),
                  ])
                  if truthy(v(!truthy(field))) {
                    return undef()
                  }
                  if truthy(
                      v(
                        !truthy(
                          prop(call(field, "getClientRects", []), "length"),
                        ),
                      ),
                    ) {
                    optional_method(
                      call(pane, "querySelector", [
                        v(".job-app-panes button:nth-child(2)"),
                      ]),
                      "click",
                      [],
                    )
                    |> ignore
                  }
                  invoke(global_value("requestAnimationFrame"), [
                    v(fn() -> V {
                      call(field, "focus", []) |> ignore
                      call(field, "scrollIntoView", [
                        obj([("block", v("center"))]),
                      ])
                      |> ignore
                      undef()
                    }),
                  ])
                  |> ignore
                  undef()
                }),
              ])
            })
            |> ignore
            undef()
          })
        }),
      )
      |> ignore
      @host.checked(() => {
        call(view, "replaceChildren", [style, body, action, note])
      })
      |> ignore
      fallthrough
    })
    match attempted {
      Ok(value) => if !same(value, fallthrough) { return value }
      Err(thrown) => {
        ignore(thrown)
        if truthy(@host.checked(() => invoke(current_value, []))) {
          @host.checked(() => {
            put(
              view,
              "textContent",
              v(
                "无法读取或核对这一版。请重新展开或下载原文件。",
              ),
            )
          })
          |> ignore
        }
      }
    }
    undef()
  })
}

///|
fn enhance() -> V {
  ({
    scheduled.val = v(false)
    scheduled.val
  })
  |> ignore
  let root : V = call(global_value("document"), "querySelector", [
    v("[data-company-workspace]"),
  ])
  if truthy(v(!truthy(root))) {
    return undef()
  }
  let mut state : V = call(sessions.val, "get", [root])
  if truthy(v(!truthy(state))) {
    ({
      state = obj([
        ("actor", prop(prop(root, "dataset"), "actor")),
        ("frames", make(global_value("Map"), [])),
        ("boards", make(global_value("Map"), [])),
        ("lastJob", v("")),
        ("hoveredJob", v("")),
      ])
      state
    })
    |> ignore
    call(sessions.val, "set", [root, state]) |> ignore
    let attempted = wrap_exception(() => {
      put(
        prop(root, "dataset"),
        "motion",
        if truthy(
            v(
              same(
                call(global_value("localStorage"), "getItem", [
                  v("moonproj.workspace.motion"),
                ]),
                v("paused"),
              ),
            ),
          ) {
          v("paused")
        } else {
          v("enabled")
        },
      )
      |> ignore
      fallthrough
    })
    match attempted {
      Ok(value) => if !same(value, fallthrough) { return value }
      Err(thrown) => {
        ignore(thrown)
        put(prop(root, "dataset"), "motion", v("enabled")) |> ignore
      }
    }
    let observer : V = make(global_value("ResizeObserver"), [v(schedule)])
    call(root, "addEventListener", [
      v("toggle"),
      v(fn(event : V) -> V {
        let reader : V = prop(event, "target")
        if truthy(call(reader, "matches", [v(".archive-reader")])) {
          let host : V = call(reader, "querySelector", [
            v("[data-archive-path]"),
          ])
          if truthy(then_value(host, () => prop(reader, "open"))) {
            ({
              read_archive(host) |> ignore
              undef()
            })
            |> ignore
          } else {
            optional_method(opt(host, "shadowRoot"), "replaceChildren", [])
            |> ignore
          }
        }
        schedule() |> ignore
        undef()
      }),
      v(true),
    ])
    |> ignore
    call(observer, "observe", [root]) |> ignore
    put(state, "observer", observer) |> ignore
    let update_hover : V = v(fn(job_id : V) -> V {
      if truthy(v(same(prop(state, "hoveredJob"), job_id))) {
        return undef()
      }
      put(state, "hoveredJob", job_id) |> ignore
      schedule() |> ignore
      undef()
    })
    call(root, "addEventListener", [
      v("click"),
      v(fn(event : V) -> V {
        let card : V = optional_method(prop(event, "target"), "closest", [
          v(".flow-job, .work-chain, [data-dock-job], [data-focus-job-id]"),
        ])
        let job : V = fallback(
          fallback(
            fallback(opt(opt(card, "dataset"), "jobId"), () => {
              opt(opt(card, "dataset"), "chain")
            }),
            () => opt(opt(card, "dataset"), "dockJob"),
          ),
          () => opt(opt(card, "dataset"), "focusJobId"),
        )
        if truthy(
            fallback(v(!truthy(job)), () => {
              optional_method(prop(event, "target"), "closest", [
                v(".office-agent-row"),
              ])
            }),
          ) {
          return undef()
        }
        for board in entries(call(prop(state, "boards"), "values", [])) {
          let marker : V = optional_method(prop(board, "unread"), "get", [job])
          if truthy(marker) {
            let attempted = wrap_exception(() => {
              call(
                global_value("localStorage"),
                "setItem",
                spread([v(call(global_value("Array"), "from", [marker]))]).cast(),
              )
              |> ignore
              fallthrough
            })
            match attempted {
              Ok(value) => if !same(value, fallthrough) { return value }
              Err(thrown) => ignore(thrown)
            }
          }
        }
        undef()
      }),
      v(true),
    ])
    |> ignore
    call(root, "addEventListener", [
      v("pointerover"),
      v(fn(event : V) -> V {
        let card : V = optional_method(prop(event, "target"), "closest", [
          v(".work-chain"),
        ])
        if truthy(card) {
          invoke(update_hover, [
            fallback(prop(prop(card, "dataset"), "chain"), () => v("")),
          ])
          |> ignore
        }
        undef()
      }),
    ])
    |> ignore
    call(root, "addEventListener", [
      v("pointerout"),
      v(fn(event : V) -> V {
        let card : V = optional_method(prop(event, "target"), "closest", [
          v(".work-chain"),
        ])
        if truthy(
            then_value(card, () => {
              v(!truthy(call(card, "contains", [prop(event, "relatedTarget")])))
            }),
          ) {
          invoke(update_hover, [v("")]) |> ignore
        }
        undef()
      }),
    ])
    |> ignore
    call(root, "addEventListener", [
      v("focusin"),
      v(fn(event : V) -> V {
        let card : V = optional_method(prop(event, "target"), "closest", [
          v(".work-chain"),
        ])
        if truthy(card) {
          invoke(update_hover, [
            fallback(prop(prop(card, "dataset"), "chain"), () => v("")),
          ])
          |> ignore
        }
        undef()
      }),
    ])
    |> ignore
    call(root, "addEventListener", [
      v("focusout"),
      v(fn(event : V) -> V {
        let card : V = optional_method(prop(event, "target"), "closest", [
          v(".work-chain"),
        ])
        if truthy(
            then_value(card, () => {
              v(!truthy(call(card, "contains", [prop(event, "relatedTarget")])))
            }),
          ) {
          invoke(update_hover, [v("")]) |> ignore
        }
        undef()
      }),
    ])
    |> ignore
    call(root, "addEventListener", [
      v("click"),
      v(fn(event : V) -> V {
        let lookup_value : V = call(prop(event, "target"), "closest", [
          v("[data-passage-path]"),
        ])
        if truthy(lookup_value) {
          ({
            locate(lookup_value) |> ignore
            undef()
          })
          |> ignore
        }
        let ext_link : V = optional_method(prop(event, "target"), "closest", [
          v("[data-workspace-source-link]"),
        ])
        if truthy(
            then_value(then_value(ext_link, () => prop(ext_link, "href")), () => {
              v(
                same(
                  v(
                    type_name(
                      opt(prop(global_value("window"), "lepusa"), "invoke"),
                    ),
                  ),
                  v("function"),
                ),
              )
            }),
          ) {
          call(event, "preventDefault", []) |> ignore
          ({
            call(
              call(prop(global_value("window"), "lepusa"), "invoke", [
                v("opener.openUrl"),
                obj([("url", prop(ext_link, "href"))]),
              ]),
              "catch",
              [
                v(fn() -> V {
                  call(global_value("window"), "open", [
                    prop(ext_link, "href"),
                    v("_blank"),
                    v("noopener,noreferrer"),
                  ])
                  |> ignore
                  undef()
                }),
              ],
            )
            |> ignore
            undef()
          })
          |> ignore
          return undef()
        }
        if truthy(
            call(prop(event, "target"), "closest", [
              v(".workspace-tools button"),
            ]),
          ) {
          optional_method(
            call(root, "querySelector", [v(".workspace-tools")]),
            "removeAttribute",
            [v("open")],
          )
          |> ignore
        }
        if truthy(
            call(prop(event, "target"), "closest", [
              v("[data-workspace-motion-toggle]"),
            ]),
          ) {
          let paused : V = v(
            !same(prop(prop(root, "dataset"), "motion"), v("paused")),
          )
          put(
            prop(root, "dataset"),
            "motion",
            if truthy(paused) {
              v("paused")
            } else {
              v("enabled")
            },
          )
          |> ignore
          let attempted = wrap_exception(() => {
            call(global_value("localStorage"), "setItem", [
              v("moonproj.workspace.motion"),
              prop(prop(root, "dataset"), "motion"),
            ])
            |> ignore
            fallthrough
          })
          match attempted {
            Ok(value) => if !same(value, fallthrough) { return value }
            Err(thrown) => ignore(thrown)
          }
          if truthy(paused) {
            for
              animation in entries(
                call(root, "getAnimations", [obj([("subtree", v(true))])]),
              ) {
              call(animation, "cancel", []) |> ignore
            }
            for
              host in entries(
                call(root, "querySelectorAll", [v(".flow-wires")]),
              ) {
              for
                dot in entries(
                  fallback(
                    optional_method(
                      prop(host, "shadowRoot"),
                      "querySelectorAll",
                      [v("[data-transfer]")],
                    ),
                    () => sequence([]),
                  ),
                ) {
                call(dot, "remove", []) |> ignore
              }
            }
          }
          schedule() |> ignore
        }
        undef()
      }),
    ])
    |> ignore
  }
  if truthy(
      v(!same(prop(state, "actor"), prop(prop(root, "dataset"), "actor"))),
    ) {
    for frame in entries(call(prop(state, "frames"), "values", [])) {
      call(frame, "remove", []) |> ignore
    }
    call(prop(state, "frames"), "clear", []) |> ignore
    for board in entries(call(prop(state, "boards"), "keys", [])) {
      call(prop(state, "observer"), "unobserve", [board]) |> ignore
    }
    call(prop(state, "boards"), "clear", []) |> ignore
    put(state, "hoveredJob", v("")) |> ignore
    put(state, "lastJob", v("")) |> ignore
    put(state, "actor", prop(prop(root, "dataset"), "actor")) |> ignore
  }
  let toggle : V = call(root, "querySelector", [
    v("[data-workspace-motion-toggle]"),
  ])
  let paused : V = v(same(prop(prop(root, "dataset"), "motion"), v("paused")))
  if truthy(toggle) {
    call(toggle, "setAttribute", [
      v("aria-pressed"),
      invoke(global_value("String"), [paused]),
    ])
    |> ignore
    call(toggle, "setAttribute", [
      v("aria-label"),
      if truthy(paused) {
        v("启用动态效果")
      } else {
        v("暂停动态效果")
      },
    ])
    |> ignore
    put(
      toggle,
      "title",
      if truthy(paused) {
        v("动态效果已暂停")
      } else {
        v("暂停动态效果")
      },
    )
    |> ignore
  }
  if truthy(reduced(root)) {
    for
      animation in entries(
        call(root, "getAnimations", [obj([("subtree", v(true))])]),
      ) {
      call(animation, "cancel", []) |> ignore
    }
    for host in entries(call(root, "querySelectorAll", [v(".flow-wires")])) {
      for
        dot in entries(
          fallback(
            optional_method(prop(host, "shadowRoot"), "querySelectorAll", [
              v("[data-transfer]"),
            ]),
            () => sequence([]),
          ),
        ) {
        call(dot, "remove", []) |> ignore
      }
    }
  }
  for
    host in entries(
      call(root, "querySelectorAll", [
        v(".archive-reader[open] [data-archive-path]"),
      ]),
    ) {
    if truthy(
        then_value(prop(prop(host, "dataset"), "displaying"), () => {
          v(
            !same(
              prop(prop(host, "dataset"), "displaying"),
              prop(prop(host, "dataset"), "archivePath"),
            ),
          )
        }),
      ) {
      optional_method(prop(host, "shadowRoot"), "replaceChildren", []) |> ignore
      put(prop(host, "parentElement"), "open", v(false)) |> ignore
    }
    put(
      prop(host, "dataset"),
      "displaying",
      prop(prop(host, "dataset"), "archivePath"),
    )
    |> ignore
  }
  let surface : V = call(root, "querySelector", [v("[data-app-page]")])
  if truthy(v(!same(prop(state, "route"), prop(prop(root, "dataset"), "page")))) {
    if truthy(surface) {
      put(surface, "scrollTop", v(0)) |> ignore
    }
    if truthy(prop(state, "route")) {
      optional_method(
        call(root, "querySelector", [v("#main-content")]),
        "focus",
        [obj([("preventScroll", v(true))])],
      )
      |> ignore
    }
    put(state, "route", prop(prop(root, "dataset"), "page")) |> ignore
  }
  app_views(root, state) |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "mountStudio"), [
    root,
    v(fn() -> V { return v(!truthy(reduced(root))) }),
  ])
  |> ignore
  reveal_file(root, state) |> ignore
  sync_tab_indicator(root) |> ignore
  let boards : V = make(global_value("Set"), [
    if truthy(v(same(prop(prop(root, "dataset"), "active"), v("true")))) {
      call(root, "querySelectorAll", [v(".flow-board")])
    } else {
      sequence([])
    },
  ])
  for board in entries(call(prop(state, "boards"), "keys", [])) {
    if truthy(v(!truthy(call(boards, "has", [board])))) {
      call(prop(state, "observer"), "unobserve", [board]) |> ignore
      call(prop(state, "boards"), "delete", [board]) |> ignore
    }
  }
  for board in entries(boards) {
    if truthy(v(!truthy(call(prop(state, "boards"), "has", [board])))) {
      call(prop(state, "observer"), "observe", [board]) |> ignore
      call(prop(state, "boards"), "set", [
        board,
        obj([
          ("receipts", make(global_value("Map"), [])),
          ("jobs", make(global_value("Map"), [])),
          ("wires", v("")),
        ]),
      ])
      |> ignore
    }
    draw_wires(
      root,
      call(prop(state, "boards"), "get", [board]),
      board,
      prop(state, "hoveredJob"),
    )
    |> ignore
  }
  undef()
}

///|
fn schedule() -> V {
  if truthy(scheduled.val) {
    return undef()
  }
  ({
    scheduled.val = v(true)
    scheduled.val
  })
  |> ignore
  invoke(global_value("requestAnimationFrame"), [v(enhance)]) |> ignore
  undef()
}

///|
fn install_company_workspace() -> V {
  call(global_value("document"), "addEventListener", [
    v("keydown"),
    v(fn(event : V) -> V {
      if truthy(v(!same(prop(event, "key"), v("Escape")))) {
        return undef()
      }
      let launch : V = call(global_value("document"), "querySelector", [
        v(".app-launch[aria-expanded=\"true\"]"),
      ])
      if truthy(launch) {
        call(event, "preventDefault", []) |> ignore
        call(launch, "click", []) |> ignore
        call(launch, "focus", []) |> ignore
        return undef()
      }
      let tools : V = call(global_value("document"), "querySelector", [
        v(".workspace-tools[open]"),
      ])
      if truthy(tools) {
        call(event, "preventDefault", []) |> ignore
        put(tools, "open", v(false)) |> ignore
        call(call(tools, "querySelector", [v("summary")]), "focus", [])
        |> ignore
      }
      undef()
    }),
  ])
  |> ignore
  call(global_value("document"), "addEventListener", [
    v("focusin"),
    v(fn(event : V) -> V {
      if truthy(
          v(
            !truthy(
              optional_method(prop(event, "target"), "closest", [
                v(".app-launcher"),
              ]),
            ),
          ),
        ) {
        optional_method(
          call(global_value("document"), "querySelector", [
            v(".app-launch[aria-expanded=\"true\"]"),
          ]),
          "click",
          [],
        )
        |> ignore
      }
      let tools : V = call(global_value("document"), "querySelector", [
        v(".workspace-tools[open]"),
      ])
      if truthy(
          then_value(tools, () => {
            v(!truthy(call(tools, "contains", [prop(event, "target")])))
          }),
        ) {
        put(tools, "open", v(false)) |> ignore
      }
      undef()
    }),
  ])
  |> ignore
  call(global_value("document"), "addEventListener", [
    v("pointerdown"),
    v(fn(event : V) -> V {
      let tools : V = call(global_value("document"), "querySelector", [
        v(".workspace-tools[open]"),
      ])
      if truthy(
          then_value(tools, () => {
            v(!truthy(call(tools, "contains", [prop(event, "target")])))
          }),
        ) {
        put(tools, "open", v(false)) |> ignore
      }
      undef()
    }),
  ])
  |> ignore
  schedule() |> ignore
  call(make(global_value("MutationObserver"), [v(schedule)]), "observe", [
    fallback(call(global_value("document"), "getElementById", [v("app")]), () => {
      prop(global_value("document"), "body")
    }),
    obj([
      ("childList", v(true)),
      ("subtree", v(true)),
      ("attributes", v(true)),
      (
        "attributeFilter",
        sequence([
          v("data-page"),
          v("data-studio"),
          v("data-job"),
          v("data-source"),
          v("data-visible"),
          v("data-active"),
          v("data-parent"),
          v("data-stage"),
          v("data-receipt"),
          v("data-project"),
          v("data-actor"),
          v("data-read-state"),
          v("data-located"),
          v("data-command"),
          v("data-decision"),
          v("data-report"),
          v("data-layout"),
          v("data-ready"),
          v("data-project-id"),
          v("data-archive-path"),
          v("data-assignment"),
          v("data-completed"),
          v("data-stage-spotlight"),
          v("aria-pressed"),
        ]),
      ),
    ]),
  ])
  |> ignore
  call(global_value("document"), "addEventListener", [
    v("click"),
    v(fn(event : V) -> V {
      let target : V = optional_method(prop(event, "target"), "closest", [
        v("[data-dock-job],.flow-job"),
      ])
      if truthy(target) {
        ({
          launch_rect.val = call(target, "getBoundingClientRect", [])
          launch_rect.val
        })
        |> ignore
      }
      let external_value : V = optional_method(
        prop(event, "target"),
        "closest",
        [v("[data-open-external]")],
      )
      if truthy(then_value(external_value, () => prop(external_value, "href"))) {
        if truthy(
            v(
              same(
                v(
                  type_name(
                    opt(prop(global_value("window"), "lepusa"), "invoke"),
                  ),
                ),
                v("function"),
              ),
            ),
          ) {
          call(event, "preventDefault", []) |> ignore
          call(
            call(prop(global_value("window"), "lepusa"), "invoke", [
              v("opener.openUrl"),
              obj([("url", prop(external_value, "href"))]),
            ]),
            "catch",
            [
              v(fn() -> V {
                call(global_value("window"), "open", [
                  prop(external_value, "href"),
                  v("_blank"),
                  v("noopener,noreferrer"),
                ])
                |> ignore
                undef()
              }),
            ],
          )
          |> ignore
        }
      }
      undef()
    }),
    v(true),
  ])
  |> ignore
  call(global_value("window"), "addEventListener", [v("resize"), v(schedule)])
  |> ignore
  call(global_value("document"), "addEventListener", [
    v("keydown"),
    v(fn(event : V) -> V {
      if truthy(
          then_value(v(!truthy(prop(event, "defaultPrevented"))), () => {
            v(same(prop(event, "key"), v("Escape")))
          }),
        ) {
        optional_method(
          call(global_value("document"), "querySelector", [
            v(
              ".member-sheet .office-inspector-head button, .desktop-sheet-close",
            ),
          ]),
          "click",
          [],
        )
        |> ignore
      }
      undef()
    }),
  ])
  |> ignore
  call(global_value("window"), "addEventListener", [
    v("message"),
    v(fn(event : V) -> V {
      let data : V = opt(event, "data")
      if truthy(
          fallback(v(!truthy(data)), () => {
            v(!same(v(type_name(prop(data, "url"))), v("string")))
          }),
        ) {
        return undef()
      }
      if truthy(
          then_value(v(same(prop(data, "type"), v("moonsuite:open-url"))), () => {
            call(
              make(global_value("RegExp"), [
                v("^http:\\/\\/127\\.0\\.0\\.1:(4201|15721)\\b"),
                v(""),
              ]),
              "test",
              [prop(data, "url")],
            )
          }),
        ) {
        if truthy(
            v(
              same(
                v(
                  type_name(
                    opt(prop(global_value("window"), "lepusa"), "invoke"),
                  ),
                ),
                v("function"),
              ),
            ),
          ) {
          call(
            call(prop(global_value("window"), "lepusa"), "invoke", [
              v("opener.openUrl"),
              obj([("url", prop(data, "url"))]),
            ]),
            "catch",
            [
              v(fn() -> V {
                call(global_value("window"), "open", [
                  prop(data, "url"),
                  v("_blank"),
                  v("noopener,noreferrer"),
                ])
                |> ignore
                undef()
              }),
            ],
          )
          |> ignore
        } else {
          call(global_value("window"), "open", [
            prop(data, "url"),
            v("_blank"),
            v("noopener,noreferrer"),
          ])
          |> ignore
        }
        return undef()
      }
      if truthy(
          then_value(v(same(prop(data, "type"), v("moonsuite:navigate"))), () => {
            call(
              make(global_value("RegExp"), [
                v("^http:\\/\\/127\\.0\\.0\\.1:4173\\b"),
                v(""),
              ]),
              "test",
              [prop(data, "url")],
            )
          }),
        ) {
        call(prop(global_value("window"), "location"), "assign", [
          prop(data, "url"),
        ])
        |> ignore
      }
      undef()
    }),
  ])
  |> ignore
  call(global_value("document"), "addEventListener", [
    v("visibilitychange"),
    v(schedule),
  ])
  |> ignore
  call(
    call(global_value("window"), "matchMedia", [
      v("(prefers-reduced-motion: reduce)"),
    ]),
    "addEventListener",
    [v("change"), v(schedule)],
  )
  |> ignore
  undef()
}

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  k_svg.val = v("http://www.w3.org/2000/svg")
  sessions.val = make(global_value("WeakMap"), [])
  scheduled.val = v(false)
  launch_rect.val = absent
  if truthy(v(!same(v(type_name(global_value("document"))), v("undefined")))) {
    put(
      global_value("window"),
      "moonprojLoadPacketEdits",
      prop(api_bindings, "load_0"),
    )
    |> ignore
    install_company_workspace() |> ignore
  }
  obj([
    ("jobAppURL", v(job_app_u_r_l)),
    ("newDeliveryReceipts", v(new_delivery_receipts)),
    ("workTransitions", v(work_transitions)),
    ("jobChanges", v(job_changes)),
    ("seenKey", v(seen_key)),
    ("installCompanyWorkspace", v(install_company_workspace)),
  ])
}
