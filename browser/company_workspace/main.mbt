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
    element_1500 in entries(
      call(global_value("Object"), "entries", [fallback(attrs, () => obj([]))]),
    ) {
    let group_1500 : V = element_1500
    let key : V = opt(group_1500, "0")
    let value : V = opt(group_1500, "1")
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
fn draw_wires(root : V, state : V) -> V {
  let board : V = call(root, "querySelector", [v(".flow-board")])
  let host : V = call(root, "querySelector", [v(".flow-wires")])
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
          ("rect", call(node, "getBoundingClientRect", [])),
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
    fallback(prop(state, "hoveredJob"), () => {
      opt(
        call(jobs, "find", [v(fn(j : V) -> V { return prop(j, "spotlight") })]),
        "id",
      )
    }),
    () => v(""),
  )
  let lines : V = call(jobs, "flatMap", [
    v(fn(job : V) -> V {
      let goal : V = call(goals, "get", [prop(job, "parent")])
      if truthy(v(!truthy(goal))) {
        return sequence([])
      }
      let narrow : V = v(number(prop(box, "width")) < 650.0)
      let x1 : V = v(
        number(
          if truthy(narrow) {
            prop(prop(job, "rect"), "left")
          } else {
            prop(prop(job, "rect"), "right")
          },
        ) -
        number(prop(box, "left")),
      )
      let y1 : V = v(
        number(
          combine(
            prop(prop(job, "rect"), "top"),
            v(number(prop(prop(job, "rect"), "height")) / 2.0),
          ),
        ) -
        number(prop(box, "top")),
      )
      let x2 : V = v(number(prop(goal, "left")) - number(prop(box, "left")))
      let y2 : V = v(
        number(
          combine(prop(goal, "top"), v(number(prop(goal, "height")) / 2.0)),
        ) -
        number(prop(box, "top")),
      )
      let middle : V = if truthy(narrow) {
        v(number(call(global_value("Math"), "min", [x1, x2])) - 18.0)
      } else {
        v(number(combine(x1, x2)) / 2.0)
      }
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
                string(middle) +
                " " +
                string(y1) +
                ", " +
                string(middle) +
                " " +
                string(y2) +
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
    let style_el : V = call(global_value("document"), "createElementNS", [
      k_svg.val,
      v("style"),
    ])
    put(
      style_el,
      "textContent",
      v(
        "@keyframes opc-wire-flow{to{stroke-dashoffset:-18}}.wire-path{transition:opacity 160ms ease,stroke-width 160ms ease}.wire-flowing{animation:opc-wire-flow 1.1s linear infinite}",
      ),
    )
    |> ignore
    call(defs, "append", [style_el]) |> ignore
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
        (
          "class",
          if truthy(
              then_value(
                then_value(prop(line, "emphasized"), () => live_motion),
                () => v(!truthy(prop(line, "receipt"))),
              ),
            ) {
            v("wire-path wire-flowing")
          } else {
            v("wire-path")
          },
        ),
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
  for element_9757 in entries(prop(state, "frames")) {
    let group_9757 : V = element_9757
    let key : V = opt(group_9757, "0")
    let frame : V = opt(group_9757, "1")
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
  if truthy(visible) {
    put(state, "lastJob", job) |> ignore
  }
  if truthy(v(!truthy(job))) {
    put(state, "lastJob", v("")) |> ignore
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
        ("receipts", make(global_value("Map"), [])),
        ("wires", v("")),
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
      v("pointerover"),
      v(fn(event : V) -> V {
        let card : V = optional_method(prop(event, "target"), "closest", [
          v(".flow-job"),
        ])
        if truthy(card) {
          invoke(update_hover, [
            fallback(prop(prop(card, "dataset"), "jobId"), () => v("")),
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
          v(".flow-job"),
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
          v(".flow-job"),
        ])
        if truthy(card) {
          invoke(update_hover, [
            fallback(prop(prop(card, "dataset"), "jobId"), () => v("")),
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
          v(".flow-job"),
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
              dot in entries(
                fallback(
                  optional_method(
                    opt(
                      call(root, "querySelector", [v(".flow-wires")]),
                      "shadowRoot",
                    ),
                    "querySelectorAll",
                    [v("[data-transfer]")],
                  ),
                  () => sequence([]),
                ),
              ) {
              call(dot, "remove", []) |> ignore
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
    call(prop(state, "receipts"), "clear", []) |> ignore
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
    for
      dot in entries(
        fallback(
          optional_method(
            opt(call(root, "querySelector", [v(".flow-wires")]), "shadowRoot"),
            "querySelectorAll",
            [v("[data-transfer]")],
          ),
          () => sequence([]),
        ),
      ) {
      call(dot, "remove", []) |> ignore
    }
  }
  app_views(root, state) |> ignore
  sync_tab_indicator(root) |> ignore
  for node in entries(call(root, "querySelectorAll", [v("[data-live-motion]")])) {
    call(node, "removeAttribute", [v("data-live-motion")]) |> ignore
  }
  if truthy(v(!truthy(reduced(root)))) {
    for
      node in entries(
        call(
          sequence(
            spread([
              v(
                call(global_value("Array"), "from", [
                  call(root, "querySelectorAll", [
                    v(".flow-job[data-stage=\"running\"]"),
                  ]),
                ]),
              ),
            ]).cast(),
          ),
          "slice",
          [v(0), v(2)],
        ),
      ) {
      put(prop(node, "dataset"), "liveMotion", v("true")) |> ignore
    }
  }
  if truthy(v(same(prop(prop(root, "dataset"), "active"), v("true")))) {
    draw_wires(root, state) |> ignore
  }
  let board : V = call(root, "querySelector", [v(".flow-board")])
  if truthy(then_value(board, () => v(!same(prop(state, "board"), board)))) {
    if truthy(prop(state, "board")) {
      call(prop(state, "observer"), "unobserve", [prop(state, "board")])
      |> ignore
    }
    call(prop(state, "observer"), "observe", [board]) |> ignore
    put(state, "board", board) |> ignore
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
      let clicked_action : V = optional_method(
        prop(event, "target"),
        "closest",
        [v(".topbar button, .topbar a, .desktop-sheet button")],
      )
      if truthy(clicked_action) {
        call(
          call(global_value("document"), "querySelectorAll", [
            v(".topbar details[open]"),
          ]),
          "forEach",
          [
            v(fn(menu : V) -> V {
              if truthy(
                  fallback(
                    v(!truthy(call(menu, "contains", [clicked_action]))),
                    () => {
                      v(!same(prop(clicked_action, "tagName"), v("SUMMARY")))
                    },
                  ),
                ) {
                put(menu, "open", v(false)) |> ignore
              }
              undef()
            }),
          ],
        )
        |> ignore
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
      if truthy(v(same(prop(event, "key"), v("Escape")))) {
        optional_method(
          call(global_value("document"), "querySelector", [
            v(".desktop-sheet-close"),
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
pub fn initialize(_bindings : V) -> V {
  k_svg.val = v("http://www.w3.org/2000/svg")
  sessions.val = make(global_value("WeakMap"), [])
  scheduled.val = v(false)
  launch_rect.val = absent
  if truthy(v(!same(v(type_name(global_value("document"))), v("undefined")))) {
    install_company_workspace() |> ignore
  }
  obj([
    ("jobAppURL", v(job_app_u_r_l)),
    ("newDeliveryReceipts", v(new_delivery_receipts)),
    ("installCompanyWorkspace", v(install_company_workspace)),
  ])
}
