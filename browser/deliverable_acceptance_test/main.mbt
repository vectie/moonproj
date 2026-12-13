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
  same,
  combine,
  obj,
  merge,
  sequence,
  entries,
  then_value,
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
let as_file : Ref[V] = Ref(undef())

///|
let tick : Ref[V] = Ref(undef())

///|
let fill_rows : Ref[V] = Ref(undef())

///|
fn fixture(run : V, intercept : V) -> V {
  promise(() => {
    let directory : V = wait(() => {
      invoke(prop(prop(api_bindings, "dependency_2"), "mkdtemp"), [
        call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
          call(prop(prop(api_bindings, "dependency_3"), "default"), "tmpdir", []),
          v("moonproj-acceptance-"),
        ]),
      ])
    })
    let api : V = @host.checked(() => {
      invoke(
        prop(prop(api_bindings, "dependency_8"), "createDeliverableHost"),
        [
          obj([
            (
              "data",
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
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
                    invoke(global_value("Error"), [v("Execution forbidden")]),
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
      invoke(prop(prop(api_bindings, "dependency_9"), "harness"), [])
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
        let body : V = @host.checked(() => {
          call(global_value("JSON"), "parse", [prop(options, "body")])
        })
        @host.checked(() => {
          call(requests, "push", [obj([("url", url), ("body", body)])])
        })
        |> ignore
        let attempted = wrap_async(() => {
          return obj([
            ("ok", v(true)),
            (
              "json",
              v(fn() -> V {
                promise(() => {
                  return wait(() => {
                    call(api, "act", [
                      call(call(url, "split", [v("/")]), "at", [v(-1.0)]),
                      body,
                    ])
                  })
                })
              }),
            ),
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
    let safe_fetch : V = v(fn(url : V, options : V) -> V {
      promise(() => {
        let attempted = wrap_async(() => {
          let response : V = wait(() => invoke(fetcher, [url, options]))
          let value : V = wait(() => call(response, "json", []))
          return merge([
            obj([]),
            response,
            obj([("json", v(fn() -> V { promise(() => { return value }) }))]),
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
    let disposers : V = sequence([])
    let mount : V = v(fn(arg_0 : V) -> V {
      let target : V = default_value(arg_0, () => h)
      let dispose : V = invoke(
        prop(prop(api_bindings, "dependency_6"), "mountDeliverablePanel"),
        [
          prop(target, "host"),
          obj([
            (
              "fetcher",
              if truthy(intercept) {
                v(fn(url : V, options : V) -> V {
                  return invoke(intercept, [url, options, safe_fetch])
                })
              } else {
                safe_fetch
              },
            ),
          ]),
        ],
      )
      call(disposers, "push", [dispose]) |> ignore
      return dispose
    })
    let dispose : V = @host.checked(() => invoke(mount, []))
    let fill : V = v(fn() -> V {
      call(h, "input", [
        v("planText"),
        invoke(prop(prop(api_bindings, "dependency_7"), "json"), [
          invoke(plan.val, []),
        ]),
      ])
      |> ignore
      call(h, "input", [v("outcome"), v("Reviewed brief")]) |> ignore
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
            ("mount", mount),
          ]),
        ])
      })
      |> ignore
      fallthrough
    })
    @host.checked(() => {
      call(disposers, "forEach", [
        v(fn(dispose : V) -> V { return invoke(dispose, []) }),
      ])
    })
    |> ignore
    wait(() => {
      invoke(prop(prop(api_bindings, "dependency_2"), "rm"), [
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
  plan.val = v(fn() -> V {
    return obj([
      ("contract_id", v("moonproj.project-plan-artifact.v1")),
      ("project", obj([("project_id", v("acceptance-project"))])),
      (
        "workflow",
        obj([("status", v("pending_review")), ("accepted", v(false))]),
      ),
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
            [v(fn(key : V) -> V { return sequence([key, v(false)]) })],
          ),
        ]),
      ),
      (
        "owners",
        sequence([
          obj([("owner_id", v("writer")), ("display_name", v("Writer"))]),
        ]),
      ),
      (
        "tasks",
        call(sequence([v("research"), v("write")]), "map", [
          v(fn(id : V, i : V) -> V {
            return obj([
              ("task_id", id),
              ("name", v("Same name <unsafe>")),
              ("owner_id", v("writer")),
              ("milestone_id", v("m")),
              (
                "dependencies",
                if truthy(i) {
                  sequence([v("research")])
                } else {
                  sequence([])
                },
              ),
              (
                "acceptance_gate_ids",
                if truthy(i) {
                  sequence([v("project-gate")])
                } else {
                  sequence([v("milestone-gate")])
                },
              ),
            ])
          }),
        ]),
      ),
      (
        "acceptance_gates",
        sequence([
          obj([
            ("gate_id", v("milestone-gate")),
            ("scope_type", v("milestone")),
            ("scope_id", v("m")),
            ("criteria", sequence([v("Complete milestone <safely>")])),
            ("required_evidence", sequence([v("Milestone report")])),
          ]),
          obj([
            ("gate_id", v("project-gate")),
            ("scope_type", v("project")),
            ("scope_id", v("acceptance-project")),
            ("criteria", sequence([v("Review whole project")])),
            ("required_evidence", sequence([v("Project report")])),
          ]),
        ]),
      ),
    ])
  })
  time.val = v("2026-10-12T18:30:00Z")
  as_file.val = v(fn(text : V, arg_1 : V) -> V {
    let name : V = default_value(arg_1, () => v("saved-plan.json"))
    return obj([
      ("name", name),
      ("size", call(global_value("Buffer"), "byteLength", [text])),
      (
        "arrayBuffer",
        v(fn() -> V {
          promise(() => {
            return @host.checked(() => {
              call(global_value("Buffer"), "from", [text])
            })
          })
        }),
      ),
    ])
  })
  tick.val = v(fn() -> V {
    return make(global_value("Promise"), [
      v(fn(resolve : V) -> V {
        return invoke(global_value("setTimeout"), [resolve, v(5)])
      }),
    ])
  })
  fill_rows.val = v(fn(h : V) -> V {
    for id in entries(sequence([v("research"), v("write")])) {
      call(h, "acceptance", [
        id,
        v("criteria"),
        v("Check " + string(id) + "\nVerify sources for " + string(id)),
      ])
      |> ignore
      call(h, "acceptance", [id, v("evidence"), v(string(id) + " notes")])
      |> ignore
    }
    undef()
  })
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R611 shared plan inspection exposes inherited scope without silently accepting it",
    ),
    v(fn() -> V {
      let rows : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "acceptanceRows"),
        [
          invoke(prop(prop(api_bindings, "dependency_7"), "json"), [
            invoke(plan.val, []),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        call(rows, "map", [v(fn(row : V) -> V { return prop(row, "task_id") })]),
        sequence([v("research"), v("write")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
        call(rows, "every", [
          v(fn(row : V) -> V {
            return then_value(
              then_value(prop(row, "inherited"), () => {
                v(same(prop(row, "criteria"), v("")))
              }),
              () => v(same(prop(row, "evidence"), v(""))),
            )
          }),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(lookup(rows, v(0)), "owner_name"),
        v("Writer"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(lookup(rows, v(1)), "dependencies"),
        sequence([v("research")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "acceptanceMap"),
            [rows],
          )
        }),
        make(global_value("RegExp"), [v("research needs explicit"), v("")]),
      ])
      |> ignore
      call(rows, "forEach", [
        v(fn(row : V) -> V {
          put(
            row,
            "criteria",
            v(
              "  Check " +
              string(prop(row, "task_id")) +
              " \n\nSecond criterion",
            ),
          )
          |> ignore
          put(row, "evidence", v("  " + string(prop(row, "task_id")) + ".md  "))
          |> ignore
          undef()
        }),
      ])
      |> ignore
      let map_value : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "acceptanceMap"),
        [rows],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(map_value, "research"),
        obj([
          ("criteria", sequence([v("Check research"), v("Second criterion")])),
          ("required_evidence", sequence([v("research.md")])),
        ]),
      ])
      |> ignore
      call(
        prop(prop(api_bindings, "dependency_1"), "default"),
        "notDeepEqual",
        [prop(map_value, "research"), prop(map_value, "write")],
      )
      |> ignore
      for
        edit in entries(
          sequence([
            v(fn(p : V) -> V {
              put(lookup(prop(p, "tasks"), v(1)), "task_id", v("research"))
              |> ignore
              undef()
            }),
            v(fn(p : V) -> V {
              put(
                lookup(prop(p, "tasks"), v(0)),
                "dependencies",
                sequence([v("write")]),
              )
              |> ignore
              undef()
            }),
            v(fn(p : V) -> V {
              put(lookup(prop(p, "tasks"), v(0)), "owner_id", v("missing"))
              |> ignore
              undef()
            }),
            v(fn(p : V) -> V {
              put(
                lookup(prop(p, "acceptance_gates"), v(0)),
                "scope_id",
                v("wrong"),
              )
              |> ignore
              undef()
            }),
            v(fn(p : V) -> V {
              put(prop(p, "workflow"), "accepted", v(true)) |> ignore
              undef()
            }),
            v(fn(p : V) -> V {
              put(prop(p, "authority_effects"), "work_executed", v(true))
              |> ignore
              undef()
            }),
          ]),
        ) {
        let p : V = invoke(plan.val, [])
        invoke(edit, [p]) |> ignore
        call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
          v(fn() -> V {
            return invoke(
              prop(prop(api_bindings, "dependency_5"), "inspectAcceptancePlan"),
              [invoke(prop(prop(api_bindings, "dependency_7"), "json"), [p])],
            )
          }),
        ])
        |> ignore
      }
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R611 unique task IDs remain safe for duplicate names and object prototype property names",
    ),
    v(fn() -> V {
      let p : V = invoke(plan.val, [])
      put(
        p,
        "tasks",
        call(
          sequence([v("__proto__"), v("constructor"), v("toString")]),
          "map",
          [
            v(fn(task_id : V) -> V {
              return merge([
                obj([]),
                lookup(prop(p, "tasks"), v(0)),
                obj([("task_id", task_id)]),
              ])
            }),
          ],
        ),
      )
      |> ignore
      let rows : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "acceptanceRows"),
        [invoke(prop(prop(api_bindings, "dependency_7"), "json"), [p])],
      )
      call(rows, "forEach", [
        v(fn(row : V) -> V {
          put(row, "criteria", v("Check " + string(prop(row, "task_id"))))
          |> ignore
          put(row, "evidence", v("Notes")) |> ignore
          undef()
        }),
      ])
      |> ignore
      let map_value : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "acceptanceMap"),
        [rows],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        call(global_value("Object"), "getPrototypeOf", [map_value]),
        prop(global_value("Object"), "prototype"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        call(global_value("Object"), "keys", [map_value]),
        sequence([v("__proto__"), v("constructor"), v("toString")]),
      ])
      |> ignore
      let result_value : V = invoke(
        prop(prop(api_bindings, "dependency_7"), "compileDeliverable"),
        [
          obj([
            (
              "planText",
              invoke(prop(prop(api_bindings, "dependency_7"), "json"), [p]),
            ),
            ("taskCriteria", map_value),
            ("outcome", v("Outcome")),
            ("workspaceRoot", v("/tmp/approved")),
            ("modelSelector", v("moongate/model")),
            ("recordedAt", time.val),
            ("artifactRoot", v("/tmp/approved/data")),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        call(prop(prop(result_value, "source"), "tasks"), "map", [
          v(fn(task : V) -> V {
            return lookup(prop(task, "acceptance_criteria"), v(0))
          }),
        ]),
        sequence([
          v("Check __proto__"),
          v("Check constructor"),
          v("Check toString"),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_7"), "compileDeliverable"),
            [
              obj([
                (
                  "planText",
                  invoke(prop(prop(api_bindings, "dependency_7"), "json"), [p]),
                ),
                ("outcome", v("Outcome")),
                ("workspaceRoot", v("/tmp/approved")),
                ("modelSelector", v("moongate/model")),
                ("recordedAt", time.val),
                ("artifactRoot", v("/tmp/approved/data")),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [
          v("Task-specific acceptance is required"),
          v(""),
        ]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R611 unchanged native task criteria retain whitespace and embedded line breaks exactly",
    ),
    v(fn() -> V {
      let p : V = invoke(plan.val, [])
      put(p, "tasks", sequence([lookup(prop(p, "tasks"), v(0))])) |> ignore
      put(
        prop(p, "acceptance_gates"),
        string(v(0)),
        merge([
          obj([]),
          lookup(prop(p, "acceptance_gates"), v(0)),
          obj([
            ("scope_type", v("task")),
            ("scope_id", v("research")),
            ("criteria", sequence([v(" Check\nunchanged ")])),
            ("required_evidence", sequence([v(" Notes\nfile ")])),
          ]),
        ]),
      )
      |> ignore
      let rows : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "acceptanceRows"),
        [invoke(prop(prop(api_bindings, "dependency_7"), "json"), [p])],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(lookup(rows, v(0)), "inherited"),
        v(false),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(
          invoke(prop(prop(api_bindings, "dependency_5"), "acceptanceMap"), [
            rows,
          ]),
          "research",
        ),
        obj([
          ("criteria", sequence([v(" Check\nunchanged ")])),
          ("required_evidence", sequence([v(" Notes\nfile ")])),
        ]),
      ])
      |> ignore
      put(lookup(rows, v(0)), "criteria", v(" ")) |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "acceptanceMap"),
            [rows],
          )
        }),
        make(global_value("RegExp"), [v("explicit acceptance"), v("")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R611 saved plan reader preserves UTF-8/CRLF exact source and rejects invalid intake",
    ),
    v(fn() -> V {
      promise(() => {
        let text : V = @host.checked(() => {
          call(
            invoke(prop(prop(api_bindings, "dependency_7"), "json"), [
              invoke(plan.val, []),
            ]),
            "replaceAll",
            [v("\n"), v("\r\n")],
          )
        })
        call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
          wait(() => {
            invoke(
              prop(prop(api_bindings, "dependency_5"), "readNativePlanFile"),
              [invoke(as_file.val, [text])],
            )
          }),
          text,
        ])
        |> ignore
        for
          file in entries(
            sequence([
              invoke(as_file.val, [text, v("x.txt")]),
              invoke(as_file.val, [v("")]),
              invoke(as_file.val, [combine(v("﻿"), text)]),
              invoke(as_file.val, [v("{}")]),
              obj([("name", v("x.json")), ("size", v(1048577))]),
              obj([
                ("name", v("x.json")),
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
                ("name", v("x.json")),
                ("size", v(1)),
                (
                  "arrayBuffer",
                  v(fn() -> V {
                    promise(() => {
                      return @host.checked(() => {
                        call(global_value("Buffer"), "from", [v("{}")])
                      })
                    })
                  }),
                ),
              ]),
            ]),
          ) {
          wait(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "rejects",
              [
                v(fn() -> V {
                  return invoke(
                    prop(
                      prop(api_bindings, "dependency_5"),
                      "readNativePlanFile",
                    ),
                    [file],
                  )
                }),
              ],
            )
          })
          |> ignore
        }
        undef()
      })
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R611 mounted forms load saved plan, require task acceptance, preview exact board, save, reopen and retain review boundary",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            @host.checked(() => call(f, "fill", [])) |> ignore
            wait(() => {
              call(prop(f, "h"), "loadPlan", [
                sequence([
                  invoke(as_file.val, [
                    invoke(prop(prop(api_bindings, "dependency_7"), "json"), [
                      invoke(plan.val, []),
                    ]),
                  ]),
                ]),
              ])
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "doesNotMatch",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("Task-specific acceptance JSON"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("milestone m · inherited context"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("project acceptance-project · inherited context"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("Same name &lt;unsafe&gt; \\(research\\)"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "doesNotMatch",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [v("Same name <unsafe>"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => call(prop(f, "h"), "click", [v("preview")])) |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(f, "requests"), "length"), v(0)],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("research needs explicit"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => invoke(fill_rows.val, [prop(f, "h")])) |> ignore
            wait(() => call(prop(f, "h"), "click", [v("create")])) |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(f, "requests"), "length"), v(0)],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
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
            wait(() => call(prop(f, "h"), "click", [v("preview")])) |> ignore
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [wait(() => call(prop(f, "api"), "list", [])), sequence([])],
            )
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("Exact task acceptance preview"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("Required outputs: research notes"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("Complete proposed task graph"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            let preview : V = @host.checked(() => {
              prop(call(prop(f, "requests"), "at", [v(-1.0)]), "body")
            })
            wait(() => call(prop(f, "h"), "click", [v("create")])) |> ignore
            let group_8559 : V = wait(() => call(prop(f, "api"), "list", []))
            let board : V = opt(group_8559, "0")
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(board, "status"), v("awaiting_import")],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [
                  call(prop(prop(board, "source"), "tasks"), "map", [
                    v(fn(task : V) -> V {
                      return prop(task, "acceptance_criteria")
                    }),
                  ]),
                  sequence([
                    sequence([
                      v("Check research"),
                      v("Verify sources for research"),
                    ]),
                    sequence([v("Check write"), v("Verify sources for write")]),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [
                  call(prop(prop(board, "graph"), "items"), "map", [
                    v(fn(task : V) -> V { return prop(task, "depends_on") }),
                  ]),
                  sequence([sequence([]), sequence([v("research")])]),
                ],
              )
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [
                      prop(f, "directory"),
                      v("data/deliverables"),
                      prop(board, "id"),
                      v("source-plan.json"),
                    ],
                  ),
                  v("utf8"),
                ])
              }),
              prop(preview, "planText"),
            ])
            |> ignore
            wait(() => call(prop(f, "h"), "click", [v("create")])) |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(wait(() => call(prop(f, "api"), "list", [])), "length"),
              v(1),
            ])
            |> ignore
            @host.checked(() => call(f, "dispose", [])) |> ignore
            let reopened : V = @host.checked(() => {
              invoke(prop(prop(api_bindings, "dependency_9"), "harness"), [])
            })
            @host.checked(() => call(f, "mount", [reopened])) |> ignore
            wait(() => invoke(tick.val, [])) |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(prop(reopened, "host"), "innerHTML"),
                  make(global_value("RegExp"), [v("Check research"), v("")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(prop(reopened, "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("Required evidence: write notes"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            wait(() => call(reopened, "click", [v("prepare")])) |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(prop(reopened, "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("deliverable_review_file"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                lookup(wait(() => call(prop(f, "api"), "list", [])), v(0)),
                "status",
              ),
              v("awaiting_import"),
            ])
            |> ignore
            undef()
          })
        }),
        undef(),
      )
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R611 mounted edits invalidate previews; stale task and source controls cannot edit a replacement plan",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            @host.checked(() => call(f, "fill", [])) |> ignore
            @host.checked(() => invoke(fill_rows.val, [prop(f, "h")])) |> ignore
            wait(() => call(prop(f, "h"), "click", [v("preview")])) |> ignore
            let stale : V = @host.checked(() => {
              lookup(
                call(prop(prop(f, "h"), "host"), "querySelectorAll", [
                  v("[data-acceptance-field]"),
                ]),
                v(0),
              )
            })
            @host.checked(() => {
              call(prop(f, "h"), "acceptance", [
                v("research"),
                v("criteria"),
                v("Updated research"),
              ])
            })
            |> ignore
            @host.checked(() => {
              call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
                prop(
                  call(prop(f, "h"), "get", [v("[data-action=\"create\"]")]),
                  "disabled",
                ),
              ])
            })
            |> ignore
            let count : V = prop(prop(f, "requests"), "length")
            wait(() => call(prop(f, "h"), "click", [v("create")])) |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(f, "requests"), "length"), count],
              )
            })
            |> ignore
            wait(() => call(prop(f, "h"), "click", [v("preview")])) |> ignore
            let p : V = @host.checked(() => invoke(plan.val, []))
            @host.checked(() => {
              put(
                lookup(prop(p, "tasks"), v(0)),
                "name",
                v("Replacement scope"),
              )
            })
            |> ignore
            @host.checked(() => {
              call(prop(f, "h"), "input", [
                v("planText"),
                invoke(prop(prop(api_bindings, "dependency_7"), "json"), [p]),
              ])
            })
            |> ignore
            @host.checked(() => put(stale, "value", v("Stale acceptance")))
            |> ignore
            @host.checked(() => {
              call(prop(stale, "events"), "input", [obj([("target", stale)])])
            })
            |> ignore
            wait(() => call(prop(f, "h"), "click", [v("preview")])) |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("research needs explicit"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => invoke(fill_rows.val, [prop(f, "h")])) |> ignore
            wait(() => call(prop(f, "h"), "click", [v("preview")])) |> ignore
            for
              element_10315 in entries(
                sequence([
                  sequence([v("outcome"), v("Changed")]),
                  sequence([
                    v("workspaceRoot"),
                    combine(prop(f, "directory"), v("/other")),
                  ]),
                  sequence([v("modelSelector"), v("moongate/other")]),
                ]),
              ) {
              let group_10315 : V = element_10315
              let field : V = opt(group_10315, "0")
              let value : V = opt(group_10315, "1")
              @host.checked(() => call(prop(f, "h"), "input", [field, value]))
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "ok",
                  [
                    prop(
                      call(prop(f, "h"), "get", [v("[data-action=\"create\"]")]),
                      "disabled",
                    ),
                  ],
                )
              })
              |> ignore
              wait(() => call(prop(f, "h"), "click", [v("preview")])) |> ignore
            }
            wait(() => call(prop(f, "h"), "click", [v("cancel-draft")]))
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(prop(f, "h"), "get", [v("[data-field=\"planText\"]")]),
                    "value",
                  ),
                  v(""),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(prop(prop(f, "h"), "host"), "querySelectorAll", [
                      v("[data-acceptance-field]"),
                    ]),
                    "length",
                  ),
                  v(0),
                ],
              )
            })
            |> ignore
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [wait(() => call(prop(f, "api"), "list", [])), sequence([])],
            )
            |> ignore
            undef()
          })
        }),
        undef(),
      )
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R611 failed saved-plan replacement preserves edited acceptance and picker cancellation is a no-op",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            @host.checked(() => call(f, "fill", [])) |> ignore
            @host.checked(() => invoke(fill_rows.val, [prop(f, "h")])) |> ignore
            wait(() => call(prop(f, "h"), "loadPlan", [sequence([])])) |> ignore
            wait(() => {
              call(prop(f, "h"), "loadPlan", [
                sequence([invoke(as_file.val, [v("{}")])]),
              ])
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [v("Check research"), v("")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("native review-pending"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            wait(() => call(prop(f, "h"), "click", [v("preview")])) |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(f, "requests"), "length"), v(1)],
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
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v("R611 cancel and repeated clicks isolate a late preview from a new draft"),
    v(fn() -> V {
      promise(() => {
        let mut release : V = undef()
        let mut calls : V = v(0)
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
                @host.checked(() => invoke(fill_rows.val, [prop(f, "h")]))
                |> ignore
                let first : V = @host.checked(() => {
                  call(prop(f, "h"), "click", [v("preview")])
                })
                wait(() => call(prop(f, "h"), "click", [v("preview")]))
                |> ignore
                @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_1"), "default"),
                    "equal",
                    [calls, v(1)],
                  )
                })
                |> ignore
                wait(() => call(prop(f, "h"), "click", [v("cancel-draft")]))
                |> ignore
                @host.checked(() => call(f, "fill", [])) |> ignore
                @host.checked(() => invoke(fill_rows.val, [prop(f, "h")]))
                |> ignore
                @host.checked(() => {
                  call(prop(f, "h"), "input", [v("outcome"), v("New scope")])
                })
                |> ignore
                wait(() => call(prop(f, "h"), "click", [v("preview")]))
                |> ignore
                @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_1"), "default"),
                    "match",
                    [
                      prop(prop(prop(f, "h"), "host"), "innerHTML"),
                      make(global_value("RegExp"), [
                        v("Outcome: New scope"),
                        v(""),
                      ]),
                    ],
                  )
                })
                |> ignore
                @host.checked(() => invoke(release, [])) |> ignore
                wait(() => first) |> ignore
                @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_1"), "default"),
                    "match",
                    [
                      prop(prop(prop(f, "h"), "host"), "innerHTML"),
                      make(global_value("RegExp"), [
                        v("Outcome: New scope"),
                        v(""),
                      ]),
                    ],
                  )
                })
                |> ignore
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "deepEqual",
                  [wait(() => call(prop(f, "api"), "list", [])), sequence([])],
                )
                |> ignore
                wait(() => call(prop(f, "h"), "click", [v("create")])) |> ignore
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      lookup(wait(() => call(prop(f, "api"), "list", [])), v(0)),
                      "outcome",
                    ),
                    v("New scope"),
                  ],
                )
                |> ignore
                undef()
              })
            }),
            v(fn(url : V, options : V, next : V) -> V {
              promise(() => {
                if truthy(
                    @host.checked(() => {
                      then_value(call(url, "endsWith", [v("/preview")]), () => {
                        v(
                          same(
                            {
                              calls = combine(calls, v(1))
                              calls
                            },
                            v(1),
                          ),
                        )
                      })
                    }),
                  ) {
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
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R611 cancelled or disposed late file reads cannot restore discarded task forms",
    ),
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
            let text : V = @host.checked(() => {
              invoke(prop(prop(api_bindings, "dependency_7"), "json"), [
                invoke(plan.val, []),
              ])
            })
            let read : V = @host.checked(() => {
              call(prop(f, "h"), "loadPlan", [
                sequence([
                  obj([
                    ("name", v("late.json")),
                    ("size", call(global_value("Buffer"), "byteLength", [text])),
                    ("arrayBuffer", v(fn() -> V { return pending })),
                  ]),
                ]),
              ])
            })
            wait(() => call(prop(f, "h"), "click", [v("cancel-draft")]))
            |> ignore
            @host.checked(() => {
              invoke(release, [call(global_value("Buffer"), "from", [text])])
            })
            |> ignore
            wait(() => read) |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(prop(f, "h"), "get", [v("[data-field=\"planText\"]")]),
                    "value",
                  ),
                  v(""),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(prop(prop(f, "h"), "host"), "querySelectorAll", [
                      v("[data-acceptance-field]"),
                    ]),
                    "length",
                  ),
                  v(0),
                ],
              )
            })
            |> ignore
            let mut release_again : V = undef()
            let late : V = @host.checked(() => {
              make(global_value("Promise"), [
                v(fn(resolve : V) -> V {
                  ({
                    release_again = resolve
                    release_again
                  })
                  |> ignore
                  undef()
                }),
              ])
            })
            let again : V = @host.checked(() => {
              call(prop(f, "h"), "loadPlan", [
                sequence([
                  obj([
                    ("name", v("late.json")),
                    ("size", call(global_value("Buffer"), "byteLength", [text])),
                    ("arrayBuffer", v(fn() -> V { return late })),
                  ]),
                ]),
              ])
            })
            let before : V = prop(prop(prop(f, "h"), "host"), "innerHTML")
            @host.checked(() => call(f, "dispose", [])) |> ignore
            @host.checked(() => {
              invoke(release_again, [
                call(global_value("Buffer"), "from", [text]),
              ])
            })
            |> ignore
            wait(() => again) |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(prop(f, "h"), "host"), "innerHTML"), before],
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
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R611 repeated save clicks serialize and cancellation cannot misrepresent an in-flight save",
    ),
    v(fn() -> V {
      promise(() => {
        let mut release : V = undef()
        let mut saves : V = v(0)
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
                @host.checked(() => invoke(fill_rows.val, [prop(f, "h")]))
                |> ignore
                wait(() => call(prop(f, "h"), "click", [v("preview")]))
                |> ignore
                let first : V = @host.checked(() => {
                  call(prop(f, "h"), "click", [v("create")])
                })
                wait(() => call(prop(f, "h"), "click", [v("create")])) |> ignore
                @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_1"), "default"),
                    "equal",
                    [saves, v(1)],
                  )
                })
                |> ignore
                @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_1"), "default"),
                    "ok",
                    [
                      prop(
                        call(prop(f, "h"), "get", [
                          v("[data-action=\"cancel-draft\"]"),
                        ]),
                        "disabled",
                      ),
                    ],
                  )
                })
                |> ignore
                wait(() => call(prop(f, "h"), "click", [v("cancel-draft")]))
                |> ignore
                @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_1"), "default"),
                    "notEqual",
                    [
                      prop(
                        call(prop(f, "h"), "get", [
                          v("[data-field=\"planText\"]"),
                        ]),
                        "value",
                      ),
                      v(""),
                    ],
                  )
                })
                |> ignore
                @host.checked(() => invoke(release, [])) |> ignore
                wait(() => first) |> ignore
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(wait(() => call(prop(f, "api"), "list", [])), "length"),
                    v(1),
                  ],
                )
                |> ignore
                @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_1"), "default"),
                    "match",
                    [
                      prop(prop(prop(f, "h"), "host"), "innerHTML"),
                      make(global_value("RegExp"), [
                        v("Task board saved"),
                        v(""),
                      ]),
                    ],
                  )
                })
                |> ignore
                undef()
              })
            }),
            v(fn(url : V, options : V, next : V) -> V {
              promise(() => {
                if truthy(
                    @host.checked(() => call(url, "endsWith", [v("/create")])),
                  ) {
                  ({
                    let prior = saves
                    ({
                      saves = combine(saves, v(1))
                      saves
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
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R611 frontend packaging includes the shared module used by the production panel",
    ),
    v(fn() -> V {
      promise(() => {
        let build : V = wait(() => {
          invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
            make(global_value("URL"), [
              v("./build_opc_frontend.sh"),
              prop(prop(api_bindings, "meta"), "url"),
            ]),
            v("utf8"),
          ])
        })
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
            build,
            make(global_value("RegExp"), [
              v(
                "cp \"\\$ROOT\\/frontend\\/opc_public\\/deliverable_acceptance\\.js\" \"\\$DIST\\/deliverable_acceptance\\.js\"",
              ),
              v(""),
            ]),
          ])
        })
        |> ignore
        undef()
      })
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R611 oversize combined request fails before network and keeps the task draft repairable",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            @host.checked(() => call(f, "fill", [])) |> ignore
            @host.checked(() => invoke(fill_rows.val, [prop(f, "h")])) |> ignore
            let large : V = @host.checked(() => invoke(plan.val, []))
            @host.checked(() => {
              put(
                large,
                "unused_native_context",
                call(v("x"), "repeat", [v(1000000)]),
              )
            })
            |> ignore
            @host.checked(() => {
              call(prop(f, "h"), "input", [
                v("planText"),
                invoke(prop(prop(api_bindings, "dependency_7"), "json"), [large]),
              ])
            })
            |> ignore
            @host.checked(() => invoke(fill_rows.val, [prop(f, "h")])) |> ignore
            wait(() => call(prop(f, "h"), "click", [v("preview")])) |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(f, "requests"), "length"), v(0)],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(prop(prop(f, "h"), "host"), "innerHTML"),
                  make(global_value("RegExp"), [v("host request limit"), v("")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(prop(f, "h"), "input", [
                v("planText"),
                invoke(prop(prop(api_bindings, "dependency_7"), "json"), [
                  invoke(plan.val, []),
                ]),
              ])
            })
            |> ignore
            @host.checked(() => invoke(fill_rows.val, [prop(f, "h")])) |> ignore
            wait(() => call(prop(f, "h"), "click", [v("preview")])) |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(f, "requests"), "length"), v(1)],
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
