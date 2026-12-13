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
  same,
  combine,
  obj,
  merge,
  sequence,
  entries,
  default_value,
  wait,
  promise,
  wrap_async,
  fallthrough,
}

///|
let api_bindings : V = obj([])

///|
let plan : Ref[V] = Ref(undef())

///|
let time : Ref[V] = Ref(undef())

///|
let file : Ref[V] = Ref(undef())

///|
let tick : Ref[V] = Ref(undef())

///|
fn fixture(run : V, fetch_override : V) -> V {
  promise(() => {
    let directory : V = wait(() => {
      invoke(prop(prop(api_bindings, "dependency_3"), "mkdtemp"), [
        call(prop(prop(api_bindings, "dependency_5"), "default"), "join", [
          call(prop(prop(api_bindings, "dependency_4"), "default"), "tmpdir", []),
          v("moonproj-evidence-panel-"),
        ]),
      ])
    })
    let api : V = @host.checked(() => {
      invoke(
        prop(prop(api_bindings, "dependency_7"), "createDeliverableHost"),
        [
          obj([
            (
              "data",
              call(
                prop(prop(api_bindings, "dependency_5"), "default"),
                "join",
                [directory, v("data")],
              ),
            ),
            ("config", v(fn() -> V { promise(() => { return obj([]) }) })),
            (
              "readOperatorJson",
              v(fn() -> V {
                promise(() => {
                  return @host.reject(
                    invoke(global_value("Error"), [v("Unconfigured")]),
                  )
                })
              }),
            ),
            (
              "runMoonflow",
              v(fn() -> V {
                promise(() => {
                  return @host.reject(
                    invoke(global_value("Error"), [
                      v("Native execution forbidden in panel test"),
                    ]),
                  )
                })
              }),
            ),
            ("now", v(fn() -> V { return time.val })),
          ]),
        ],
      )
    })
    let h : V = @host.checked(() => {
      invoke(prop(prop(api_bindings, "dependency_0"), "harness"), [])
    })
    let requests : V = sequence([])
    let fetcher : V = v(fn(url : V, options : V) -> V {
      promise(() => {
        if truthy(v(!truthy(options))) {
          return obj([
            ("ok", v(true)),
            (
              "json",
              v(fn() -> V {
                promise(() => {
                  return obj([
                    ("deliverables", wait(() => call(api, "list", []))),
                  ])
                })
              }),
            ),
          ])
        }
        @host.checked(() => {
          call(requests, "push", [
            obj([
              ("url", url),
              (
                "body",
                call(global_value("JSON"), "parse", [prop(options, "body")]),
              ),
            ]),
          ])
        })
        |> ignore
        let attempted = wrap_async(() => {
          let value : V = wait(() => {
            call(api, "act", [
              call(call(url, "split", [v("/")]), "at", [v(-1.0)]),
              call(global_value("JSON"), "parse", [prop(options, "body")]),
            ])
          })
          return obj([
            ("ok", v(true)),
            ("json", v(fn() -> V { promise(() => { return value }) })),
          ])
        })
        match attempted {
          Ok(value) => return value
          Err(thrown) => {
            let error_value = thrown
            return obj([
              ("ok", v(false)),
              (
                "json",
                v(fn() -> V {
                  promise(() => {
                    return obj([("error", prop(error_value, "message"))])
                  })
                }),
              ),
            ])
          }
        }
      })
    })
    let dispose : V = @host.checked(() => {
      invoke(
        prop(prop(api_bindings, "dependency_8"), "mountDeliverablePanel"),
        [
          prop(h, "host"),
          obj([
            (
              "fetcher",
              if truthy(fetch_override) {
                v(fn(url : V, options : V) -> V {
                  return invoke(fetch_override, [url, options, fetcher])
                })
              } else {
                fetcher
              },
            ),
          ]),
        ],
      )
    })
    let fill : V = v(fn() -> V {
      call(h, "input", [
        v("planText"),
        invoke(prop(prop(api_bindings, "dependency_6"), "json"), [plan.val]),
      ])
      |> ignore
      call(h, "input", [v("outcome"), v("Outcome")]) |> ignore
      call(h, "input", [v("workspaceRoot"), directory]) |> ignore
      call(h, "input", [v("modelSelector"), v("moongate/model")]) |> ignore
      undef()
    })
    let attempted = wrap_async(() => {
      wait(() => invoke(tick.val, [])) |> ignore
      wait(() => {
        invoke(run, [
          obj([
            ("h", h),
            ("api", api),
            ("requests", requests),
            ("directory", directory),
            ("dispose", dispose),
            ("fill", fill),
          ]),
        ])
      })
      |> ignore
      fallthrough
    })
    @host.checked(() => invoke(dispose, [])) |> ignore
    wait(() => {
      invoke(prop(prop(api_bindings, "dependency_3"), "rm"), [
        directory,
        obj([("recursive", v(true)), ("force", v(true))]),
      ])
    })
    |> ignore
    match attempted {
      Ok(value) => if !same(value, fallthrough) { return value }
      Err(thrown) => return @host.reject(thrown)
    }
    undef()
  })
}

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  plan.val = obj([
    ("contract_id", v("moonproj.project-plan-artifact.v1")),
    ("project", obj([("project_id", v("evidence-compat"))])),
    ("workflow", obj([("status", v("pending_review")), ("accepted", v(false))])),
    (
      "authority_effects",
      call(global_value("Object"), "fromEntries", [
        call(
          sequence([
            v("spend_authorized"),
            v("accounting_posted"),
            v("payment_released"),
            v("contract_signed"),
            v("work_executed"),
          ]),
          "map",
          [v(fn(k : V) -> V { return sequence([k, v(false)]) })],
        ),
      ]),
    ),
    (
      "owners",
      sequence([obj([("owner_id", v("a")), ("display_name", v("A"))])]),
    ),
    (
      "tasks",
      sequence([
        obj([
          ("task_id", v("t")),
          ("name", v("Task")),
          ("owner_id", v("a")),
          ("dependencies", sequence([])),
          ("acceptance_gate_ids", sequence([v("g")])),
        ]),
      ]),
    ),
    (
      "acceptance_gates",
      sequence([
        obj([
          ("gate_id", v("g")),
          ("scope_type", v("task")),
          ("scope_id", v("t")),
          ("criteria", sequence([v("Check")])),
          ("required_evidence", sequence([v("Notes")])),
        ]),
      ]),
    ),
  ])
  time.val = v("2026-10-12T09:00:00Z")
  file.val = v(fn(arg_0 : V, arg_1 : V) -> V {
    let name : V = default_value(arg_0, () => v("source.md"))
    let text : V = default_value(arg_1, () => {
      v("﻿# Source\r\n<script>source only</script>\r\n")
    })
    let bytes : V = call(global_value("Buffer"), "from", [text])
    return obj([
      ("name", name),
      ("size", prop(bytes, "length")),
      ("arrayBuffer", v(fn() -> V { promise(() => { return bytes }) })),
    ])
  })
  tick.val = v(fn() -> V {
    return make(global_value("Promise"), [
      v(fn(resolve : V) -> V {
        return invoke(global_value("setTimeout"), [resolve, v(5)])
      }),
    ])
  })
  invoke(prop(prop(api_bindings, "dependency_1"), "default"), [
    v(
      "R606 empty evidence retains the exact pre-feature golden execution identity",
    ),
    v(fn() -> V {
      let options : V = obj([
        (
          "planText",
          invoke(prop(prop(api_bindings, "dependency_6"), "json"), [plan.val]),
        ),
        ("outcome", v("Outcome")),
        ("workspaceRoot", v("/tmp/w")),
        ("modelSelector", v("moongate/model")),
        ("artifactRoot", v("/tmp/w/data/deliverables")),
        ("recordedAt", time.val),
      ])
      for evidence_files in entries(sequence([undef(), sequence([])])) {
        let h : V = invoke(
          prop(prop(api_bindings, "dependency_6"), "compileDeliverable"),
          [merge([obj([]), options, obj([("evidenceFiles", evidence_files)])])],
        )
        call(prop(prop(api_bindings, "dependency_2"), "default"), "equal", [
          prop(h, "execution_digest"),
          v(
            "sha256:bb4938562e3163ba67442b32d578f2e6146d152fbe782fc0658a7eac089490e3",
          ),
        ])
        |> ignore
        call(prop(prop(api_bindings, "dependency_2"), "default"), "equal", [
          call(global_value("Object"), "hasOwn", [
            prop(h, "source"),
            v("local_evidence"),
          ]),
          v(false),
        ])
        |> ignore
      }
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_1"), "default"), [
    v(
      "R606 browser file reader preserves BOM/CRLF/non-ASCII raw bytes and rejects binary, oversized or invalid UTF-8 sources",
    ),
    v(fn() -> V {
      promise(() => {
        let input : V = @host.checked(() => {
          invoke(file.val, [v("客户.csv"), v("﻿name,value\r\n雪,1\r\n")])
        })
        let group_3517 : V = wait(() => {
          invoke(
            prop(prop(api_bindings, "dependency_8"), "readEvidenceFiles"),
            [sequence([input])],
          )
        })
        let read : V = opt(group_3517, "0")
        call(prop(prop(api_bindings, "dependency_2"), "default"), "deepEqual", [
          call(global_value("Buffer"), "from", [
            prop(read, "content_base64"),
            v("base64"),
          ]),
          wait(() => call(input, "arrayBuffer", [])),
        ])
        |> ignore
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_2"), "default"), "equal", [
            prop(read, "text"),
            v("﻿name,value\r\n雪,1\r\n"),
          ])
        })
        |> ignore
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_2"), "default"), "equal", [
            prop(read, "inspected"),
            v(false),
          ])
        })
        |> ignore
        for
          input in entries(
            sequence([
              invoke(file.val, [v("file.exe")]),
              invoke(file.val, [v("x.txt"), v("\u0000")]),
              obj([
                ("name", v("x.md")),
                ("size", v(1)),
                (
                  "arrayBuffer",
                  v(fn() -> V {
                    promise(() => {
                      return @host.checked(() => {
                        call(global_value("Buffer"), "from", [
                          sequence([v(255)]),
                        ])
                      })
                    })
                  }),
                ),
              ]),
              obj([
                ("name", v("x.md")),
                ("size", v(131073)),
                (
                  "arrayBuffer",
                  v(fn() -> V {
                    promise(() => {
                      return @host.reject(
                        invoke(global_value("Error"), [
                          v("Must reject before reading"),
                        ]),
                      )
                    })
                  }),
                ),
              ]),
            ]),
          ) {
          wait(() => {
            call(
              prop(prop(api_bindings, "dependency_2"), "default"),
              "rejects",
              [
                v(fn() -> V {
                  return invoke(
                    prop(
                      prop(api_bindings, "dependency_8"),
                      "readEvidenceFiles",
                    ),
                    [sequence([input])],
                  )
                }),
              ],
            )
          })
          |> ignore
        }
        wait(() => {
          call(prop(prop(api_bindings, "dependency_2"), "default"), "rejects", [
            v(fn() -> V {
              return invoke(
                prop(prop(api_bindings, "dependency_8"), "readEvidenceFiles"),
                [sequence([invoke(file.val, []), invoke(file.val, [])])],
              )
            }),
            make(global_value("RegExp"), [v("unique"), v("")]),
          ])
        })
        |> ignore
        undef()
      })
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_1"), "default"), [
    v(
      "R606 mounted intake inspects exact content, assigns named tasks, previews, saves and reinspects",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            @host.checked(() => call(f, "fill", [])) |> ignore
            wait(() => {
              call(prop(f, "h"), "upload", [sequence([invoke(file.val, [])])])
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("&lt;script&gt;source only&lt;\\/script&gt;"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "doesNotMatch",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [v("<script>source only"), v("")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(prop(prop(api_bindings, "dependency_2"), "default"), "ok", [
                prop(
                  call(prop(f, "h"), "get", [v("[data-action=\"create\"]")]),
                  "disabled",
                ),
              ])
            })
            |> ignore
            wait(() => call(prop(f, "h"), "click", [v("preview")])) |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "equal",
                [prop(prop(f, "requests"), "length"), v(0)],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [v("Inspect each source"), v("")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(prop(f, "h"), "check", [v("[data-evidence-inspected=\"0\"]")])
            })
            |> ignore
            @host.checked(() => {
              call(prop(f, "h"), "check", [v("[data-evidence-task=\"t\"]")])
            })
            |> ignore
            wait(() => call(prop(f, "h"), "click", [v("preview")])) |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "equal",
                [
                  prop(call(prop(f, "requests"), "at", [v(-1.0)]), "url"),
                  v("/api/deliverables/preview"),
                ],
              )
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_2"), "default"), "equal", [
              prop(wait(() => call(prop(f, "api"), "list", [])), "length"),
              v(0),
            ])
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("Exact evidence delegation preview"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("Task<\\/strong> \\(t\\)"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "equal",
                [
                  prop(
                    call(prop(f, "h"), "get", [v("[data-action=\"create\"]")]),
                    "disabled",
                  ),
                  v(false),
                ],
              )
            })
            |> ignore
            wait(() => call(prop(f, "h"), "click", [v("create")])) |> ignore
            call(prop(prop(api_bindings, "dependency_2"), "default"), "equal", [
              prop(wait(() => call(prop(f, "api"), "list", [])), "length"),
              v(1),
            ])
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("Saved local source\\/task mapping"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_2"), "default"), "equal", [
              prop(
                lookup(
                  prop(
                    prop(call(prop(f, "requests"), "at", [v(-1.0)]), "body"),
                    "evidenceFiles",
                  ),
                  v(0),
                ),
                "content_base64",
              ),
              call(
                wait(() => call(invoke(file.val, []), "arrayBuffer", [])),
                "toString",
                [v("base64")],
              ),
            ])
            |> ignore
            wait(() => call(prop(f, "h"), "click", [v("inspect-evidence")]))
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("Saved source: source.md"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            undef()
          })
        }),
        undef(),
      )
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_1"), "default"), [
    v(
      "R606 mounted changed plan, source mapping or form data invalidates preview; stale detached controls cannot submit",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            @host.checked(() => call(f, "fill", [])) |> ignore
            wait(() => {
              call(prop(f, "h"), "upload", [sequence([invoke(file.val, [])])])
            })
            |> ignore
            @host.checked(() => {
              call(prop(f, "h"), "check", [v("[data-evidence-inspected=\"0\"]")])
            })
            |> ignore
            @host.checked(() => {
              call(prop(f, "h"), "check", [v("[data-evidence-task=\"t\"]")])
            })
            |> ignore
            wait(() => call(prop(f, "h"), "click", [v("preview")])) |> ignore
            let stale_preview : V = @host.checked(() => {
              call(prop(f, "h"), "get", [v("[data-action=\"preview\"]")])
            })
            let stale_mapping : V = @host.checked(() => {
              call(prop(f, "h"), "get", [v("[data-evidence-task=\"t\"]")])
            })
            @host.checked(() => {
              call(prop(f, "h"), "input", [v("outcome"), v("Changed outcome")])
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "equal",
                [
                  prop(
                    call(prop(f, "h"), "get", [v("[data-action=\"create\"]")]),
                    "disabled",
                  ),
                  v(true),
                ],
              )
            })
            |> ignore
            let count : V = prop(prop(f, "requests"), "length")
            wait(() => call(prop(f, "h"), "click", [v("create")])) |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "equal",
                [prop(prop(f, "requests"), "length"), count],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("Preview the complete"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => put(stale_mapping, "checked", v(false)))
            |> ignore
            @host.checked(() => {
              call(prop(stale_mapping, "events"), "change", [
                obj([("target", stale_mapping)]),
              ])
            })
            |> ignore
            wait(() => call(prop(stale_preview, "events"), "click", []))
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "equal",
                [prop(prop(f, "requests"), "length"), count],
              )
            })
            |> ignore
            wait(() => call(prop(f, "h"), "click", [v("preview")])) |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "equal",
                [prop(prop(f, "requests"), "length"), combine(count, v(1))],
              )
            })
            |> ignore
            @host.checked(() => {
              call(prop(f, "h"), "check", [
                v("[data-evidence-task=\"t\"]"),
                v(false),
              ])
            })
            |> ignore
            wait(() => call(prop(f, "h"), "click", [v("create")])) |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "equal",
                [prop(prop(f, "requests"), "length"), combine(count, v(1))],
              )
            })
            |> ignore
            @host.checked(() => {
              call(prop(f, "h"), "check", [v("[data-evidence-task=\"t\"]")])
            })
            |> ignore
            wait(() => call(prop(f, "h"), "click", [v("preview")])) |> ignore
            @host.checked(() => {
              call(prop(f, "h"), "input", [
                v("planText"),
                invoke(prop(prop(api_bindings, "dependency_6"), "json"), [
                  merge([
                    obj([]),
                    plan.val,
                    obj([
                      (
                        "tasks",
                        sequence([
                          merge([
                            obj([]),
                            lookup(prop(plan.val, "tasks"), v(0)),
                            obj([("task_id", v("changed"))]),
                          ]),
                        ]),
                      ),
                    ]),
                  ]),
                ]),
              ])
            })
            |> ignore
            wait(() => call(prop(f, "h"), "click", [v("preview")])) |> ignore
            call(prop(prop(api_bindings, "dependency_2"), "default"), "equal", [
              prop(wait(() => call(prop(f, "api"), "list", [])), "length"),
              v(0),
            ])
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("Unresolved acceptance|existing task"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            undef()
          })
        }),
        undef(),
      )
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_1"), "default"), [
    v(
      "R606 mounted failed replacement preserves prior bytes and removal retains no-evidence preview and creation",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            @host.checked(() => call(f, "fill", [])) |> ignore
            wait(() => {
              call(prop(f, "h"), "upload", [sequence([invoke(file.val, [])])])
            })
            |> ignore
            wait(() => {
              call(prop(f, "h"), "upload", [
                sequence([invoke(file.val, [v("bad.exe")])]),
              ])
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [v("source.md"), v("")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [v("unique TXT"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => call(prop(f, "h"), "click", [v("evidence-remove")]))
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "equal",
                [
                  prop(
                    call(prop(f, "h"), "get", [v("[data-action=\"create\"]")]),
                    "disabled",
                  ),
                  v(true),
                ],
              )
            })
            |> ignore
            wait(() => call(prop(f, "h"), "click", [v("preview")])) |> ignore
            wait(() => call(prop(f, "h"), "click", [v("create")])) |> ignore
            let boards : V = wait(() => call(prop(f, "api"), "list", []))
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "equal",
                [prop(boards, "length"), v(1)],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "equal",
                [
                  prop(prop(lookup(boards, v(0)), "source"), "local_evidence"),
                  undef(),
                ],
              )
            })
            |> ignore
            undef()
          })
        }),
        undef(),
      )
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_1"), "default"), [
    v(
      "R606 mounted repeated previews serialize and late preview cannot redraw disposed panel",
    ),
    v(fn() -> V {
      promise(() => {
        let mut release : V = undef()
        let mut posts : V = v(0)
        let pending : V = @host.checked(() => {
          make(global_value("Promise"), [
            v(fn(resolve : V) -> V {
              ({
                release = resolve
                release
              })
              |> ignore
              undef()
            }),
          ])
        })
        ({
          let pending_item = fixture(
            v(fn(f : V) -> V {
              promise(() => {
                @host.checked(() => call(f, "fill", [])) |> ignore
                wait(() => {
                  call(prop(f, "h"), "upload", [
                    sequence([invoke(file.val, [])]),
                  ])
                })
                |> ignore
                @host.checked(() => {
                  call(prop(f, "h"), "check", [
                    v("[data-evidence-inspected=\"0\"]"),
                  ])
                })
                |> ignore
                @host.checked(() => {
                  call(prop(f, "h"), "check", [v("[data-evidence-task=\"t\"]")])
                })
                |> ignore
                let first : V = @host.checked(() => {
                  call(prop(f, "h"), "click", [v("preview")])
                })
                wait(() => call(prop(f, "h"), "click", [v("preview")]))
                |> ignore
                @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_2"), "default"),
                    "equal",
                    [posts, v(1)],
                  )
                })
                |> ignore
                let before : V = prop(prop(prop(f, "h"), "host"), "innerHTML")
                @host.checked(() => call(f, "dispose", [])) |> ignore
                @host.checked(() => invoke(release, [])) |> ignore
                wait(() => first) |> ignore
                @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_2"), "default"),
                    "equal",
                    [prop(prop(prop(f, "h"), "host"), "innerHTML"), before],
                  )
                })
                |> ignore
                call(
                  prop(prop(api_bindings, "dependency_2"), "default"),
                  "deepEqual",
                  [wait(() => call(prop(f, "api"), "list", [])), sequence([])],
                )
                |> ignore
                undef()
              })
            }),
            v(fn(url : V, options : V, next : V) -> V {
              promise(() => {
                if truthy(options) {
                  ({
                    let prior = posts
                    ({
                      posts = combine(posts, v(1))
                      posts
                    })
                    |> ignore
                    prior
                  })
                  |> ignore
                  wait(() => pending) |> ignore
                }
                return @host.checked(() => invoke(next, [url, options]))
              })
            }),
          )
          wait(() => pending_item)
        })
        |> ignore
        undef()
      })
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_1"), "default"), [
    v("R606 dismissed intake ignores a late asynchronous file read"),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            @host.checked(() => call(f, "fill", [])) |> ignore
            let mut release : V = undef()
            let pending : V = @host.checked(() => {
              make(global_value("Promise"), [
                v(fn(resolve : V) -> V {
                  ({
                    release = resolve
                    release
                  })
                  |> ignore
                  undef()
                }),
              ])
            })
            let read : V = @host.checked(() => {
              call(prop(f, "h"), "upload", [
                sequence([
                  obj([
                    ("name", v("later.txt")),
                    ("size", v(1)),
                    ("arrayBuffer", v(fn() -> V { return pending })),
                  ]),
                ]),
              ])
            })
            let before : V = prop(prop(prop(f, "h"), "host"), "innerHTML")
            @host.checked(() => call(f, "dispose", [])) |> ignore
            @host.checked(() => {
              invoke(release, [call(global_value("Buffer"), "from", [v("x")])])
            })
            |> ignore
            wait(() => read) |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "equal",
                [prop(prop(prop(f, "h"), "host"), "innerHTML"), before],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_2"), "default"),
                "equal",
                [prop(prop(f, "requests"), "length"), v(0)],
              )
            })
            |> ignore
            undef()
          })
        }),
        undef(),
      )
    }),
  ])
  |> ignore
  obj([])
}
