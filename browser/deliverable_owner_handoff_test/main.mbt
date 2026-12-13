///|
using @host {
  type V,
  v,
  prop,
  global_value,
  undef,
  call,
  invoke,
  make,
  lookup,
  truthy,
  same,
  combine,
  obj,
  without,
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
let now : Ref[V] = Ref(undef())

///|
let plan : Ref[V] = Ref(undef())

///|
let options : Ref[V] = Ref(undef())

///|
let proposal : Ref[V] = Ref(undef())

///|
fn fixture(run : V) -> V {
  promise(() => {
    let root : V = wait(() => {
      invoke(prop(prop(api_bindings, "dependency_2"), "mkdtemp"), [
        call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
          call(prop(prop(api_bindings, "dependency_3"), "default"), "tmpdir", []),
          v("owner-handoff-"),
        ]),
      ])
    })
    let config : V = @host.checked(() => {
      obj([
        (
          "data",
          call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
            root,
            v("data"),
          ]),
        ),
        ("config", v(fn() -> V { promise(() => { return obj([]) }) })),
        (
          "readOperatorJson",
          v(fn() -> V {
            promise(() => {
              return @host.reject(
                invoke(global_value("Error"), [v("No approval")]),
              )
            })
          }),
        ),
        (
          "runMoonflow",
          v(fn() -> V {
            promise(() => {
              return @host.reject(
                invoke(global_value("Error"), [v("Forbidden native call")]),
              )
            })
          }),
        ),
        ("now", v(fn() -> V { return now.val })),
      ])
    })
    let api : V = @host.checked(() => {
      invoke(
        prop(prop(api_bindings, "dependency_6"), "createDeliverableHost"),
        [config],
      )
    })
    let attempted = wrap_async(() => {
      let input : V = merge([
        obj([]),
        options.val,
        obj([("workspaceRoot", root)]),
      ])
      let preview : V = wait(() => call(api, "act", [v("preview"), input]))
      let board : V = wait(() => {
        call(api, "act", [
          v("create"),
          merge([
            obj([]),
            input,
            obj([("previewDigest", prop(preview, "execution_digest"))]),
          ]),
        ])
      })
      wait(() => {
        invoke(run, [
          obj([
            ("root", root),
            ("api", api),
            ("board", board),
            ("config", config),
          ]),
        ])
      })
      |> ignore
      fallthrough
    })
    wait(() => {
      invoke(prop(prop(api_bindings, "dependency_2"), "rm"), [
        root,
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
let body : Ref[V] = Ref(undef())

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  now.val = v("2026-10-13T00:00:00Z")
  plan.val = obj([
    ("contract_id", v("moonproj.project-plan-artifact.v1")),
    ("project", obj([("project_id", v("handoff"))])),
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
      sequence([
        obj([("owner_id", v("a")), ("display_name", v("Alex"))]),
        obj([("owner_id", v("b")), ("display_name", v("Bao"))]),
        obj([("owner_id", v("unused")), ("display_name", v("Casey"))]),
      ]),
    ),
    (
      "tasks",
      call(sequence([v("first"), v("second"), v("third")]), "map", [
        v(fn(id : V, i : V) -> V {
          return obj([
            ("task_id", id),
            ("name", id),
            ("owner_id", if truthy(v(same(i, v(1)))) { v("b") } else { v("a") }),
            ("dependencies", sequence([])),
            ("acceptance_gate_ids", sequence([id])),
          ])
        }),
      ]),
    ),
    (
      "acceptance_gates",
      call(sequence([v("first"), v("second"), v("third")]), "map", [
        v(fn(id : V) -> V {
          return obj([
            ("gate_id", id),
            ("scope_type", v("task")),
            ("scope_id", id),
            ("criteria", sequence([combine(v("Check "), id)])),
            ("required_evidence", sequence([combine(v("Evidence "), id)])),
          ])
        }),
      ]),
    ),
  ])
  options.val = obj([
    (
      "planText",
      invoke(prop(prop(api_bindings, "dependency_5"), "json"), [plan.val]),
    ),
    ("outcome", v("Source-backed handoff")),
    ("workspaceRoot", v("/tmp/fixture")),
    ("modelSelector", v("moongate/model")),
    ("artifactRoot", v("/tmp/fixture/data/deliverables")),
    ("recordedAt", now.val),
    (
      "evidenceFiles",
      sequence([
        obj([
          ("name", v("source.md")),
          (
            "content_base64",
            call(
              call(global_value("Buffer"), "from", [v("Original evidence\r\n")]),
              "toString",
              [v("base64")],
            ),
          ),
          ("task_ids", sequence([v("first")])),
        ]),
      ]),
    ),
  ])
  proposal.val = v(fn(handoff : V, arg_1 : V) -> V {
    let extra : V = default_value(arg_1, () => obj([]))
    return invoke(
      prop(prop(api_bindings, "dependency_5"), "proposeOwnerHandoff"),
      [
        merge([
          obj([
            ("handoff", handoff),
            ("taskId", v("first")),
            ("ownerId", v("b")),
            ("reason", v("Alex is unavailable")),
            ("planText", prop(options.val, "planText")),
            ("recordedAt", now.val),
          ]),
          extra,
          obj([]),
        ]),
      ],
    )
  })
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "owner handoff retains gates, dependencies, evidence and parent; changes actual Claw accountability",
    ),
    v(fn() -> V {
      let parent : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "compileDeliverable"),
        [options.val],
      )
      let before : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "json"),
        [parent],
      )
      let child : V = invoke(proposal.val, [parent])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        invoke(prop(prop(api_bindings, "dependency_5"), "json"), [parent]),
        before,
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "notEqual", [
        prop(child, "execution_digest"),
        prop(parent, "execution_digest"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(lookup(prop(prop(child, "source"), "tasks"), v(0)), "owner_id"),
        v("b"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(lookup(prop(prop(child, "source"), "tasks"), v(0)), "owner_name"),
        v("Bao"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(prop(child, "source"), "local_evidence"),
        prop(prop(parent, "source"), "local_evidence"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        call(prop(prop(child, "source"), "tasks"), "map", [
          v(fn(arg_0 : V) -> V {
            let group_2348 : V = arg_0
            let _owner_id : V = prop(group_2348, "owner_id")
            let _owner_name : V = prop(group_2348, "owner_name")
            let t : V = without(group_2348, ["owner_id", "owner_name"])
            return t
          }),
        ]),
        call(prop(prop(parent, "source"), "tasks"), "map", [
          v(fn(arg_0 : V) -> V {
            let group_2405 : V = arg_0
            let _owner_id : V = prop(group_2405, "owner_id")
            let _owner_name : V = prop(group_2405, "owner_name")
            let t : V = without(group_2405, ["owner_id", "owner_name"])
            return t
          }),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        prop(
          lookup(prop(child, "requests"), v("inputs/first.json")),
          "objective",
        ),
        make(global_value("RegExp"), [v("Bao \\(b\\)"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          lookup(prop(prop(child, "source"), "owner_handoffs"), v(0)),
          "parent_execution_digest",
        ),
        prop(parent, "execution_digest"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "verifyApproval"),
            [
              child,
              obj([
                ("contract_id", v("moonproj.deliverable-review.v1")),
                ("decision", v("approved")),
                ("execution_digest", prop(parent, "execution_digest")),
                ("reviewer_id", v("r")),
                ("reviewed_at", now.val),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("exact named"), v("")]),
      ])
      |> ignore
      let next : V = invoke(proposal.val, [
        child,
        obj([("ownerId", v("a")), ("reason", v("Alex returned"))]),
      ])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(prop(prop(next, "source"), "owner_handoffs"), "length"),
        v(2),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          lookup(prop(prop(next, "source"), "owner_handoffs"), v(1)),
          "parent_id",
        ),
        prop(child, "id"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          lookup(
            prop(
              prop(
                invoke(proposal.val, [parent, obj([("ownerId", v("unused"))])]),
                "source",
              ),
              "tasks",
            ),
            v(0),
          ),
          "owner_name",
        ),
        v("Casey"),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "handoff rejects unknown/no-op/blank/changed source and existing capacity scope",
    ),
    v(fn() -> V {
      let h : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "compileDeliverable"),
        [options.val],
      )
      for
        extra in entries(
          sequence([
            obj([("ownerId", v("missing"))]),
            obj([("ownerId", v("a"))]),
            obj([("taskId", v("missing"))]),
            obj([("reason", v(" "))]),
            obj([("reason", call(v("x"), "repeat", [v(4097)]))]),
            obj([("planText", combine(prop(options.val, "planText"), v(" ")))]),
          ]),
        ) {
        call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
          v(fn() -> V { return invoke(proposal.val, [h, extra]) }),
        ])
        |> ignore
      }
      let capacity : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeCapacity"),
        [
          obj([
            ("handoff", h),
            ("ownerLimits", obj([("a", v(1)), ("b", v(1))])),
            ("recordedAt", now.val),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V { return invoke(proposal.val, [capacity]) }),
        make(global_value("RegExp"), [v("before capacity"), v("")]),
      ])
      |> ignore
      let specialized : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeSpecialists"),
        [
          obj([
            ("handoff", h),
            ("taskId", v("first")),
            ("recordedAt", now.val),
            (
              "specialists",
              call(sequence([v("x"), v("y")]), "map", [
                v(fn(task_id : V) -> V {
                  return obj([
                    ("task_id", task_id),
                    ("name", task_id),
                    ("owner_id", v("a")),
                    ("acceptance_criteria", sequence([v("Check")])),
                    ("required_evidence", sequence([v("Notes")])),
                  ])
                }),
              ]),
            ),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V { return invoke(proposal.val, [specialized]) }),
        make(global_value("RegExp"), [v("before capacity"), v("")]),
      ])
      |> ignore
      let child : V = invoke(proposal.val, [h])
      let capped : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeCapacity"),
        [
          obj([
            ("handoff", child),
            ("ownerLimits", obj([("a", v(1)), ("b", v(1))])),
            ("recordedAt", now.val),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          call(
            prop(prop(prop(capped, "source"), "capacity"), "assignments"),
            "find",
            [
              v(fn(t : V) -> V {
                return v(same(prop(t, "task_id"), v("first")))
              }),
            ],
          ),
          "owner_id",
        ),
        v("b"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(prop(prop(capped, "source"), "owner_handoffs"), "length"),
        v(1),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  body.val = v(fn(board : V) -> V {
    return obj([
      ("id", prop(board, "id")),
      ("taskId", v("first")),
      ("ownerId", v("b")),
      ("reason", v("Owner unavailable")),
    ])
  })
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "real durable host preview/save/restart/retry keeps exact original bytes and requires digest",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_4864 : V = arg_0
            let root : V = prop(group_4864, "root")
            let api : V = prop(group_4864, "api")
            let board : V = prop(group_4864, "board")
            let config : V = prop(group_4864, "config")
            let preview : V = wait(() => {
              call(api, "act", [
                v("owner-handoff-preview"),
                invoke(body.val, [board]),
              ])
            })
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(wait(() => call(api, "list", [])), "length"),
              v(1),
            ])
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(api, "act", [
                      v("owner-handoff"),
                      invoke(body.val, [board]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("Preview"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(api, "act", [
                      v("owner-handoff"),
                      merge([
                        obj([]),
                        invoke(body.val, [board]),
                        obj([
                          ("reason", v("Changed")),
                          ("previewDigest", prop(preview, "execution_digest")),
                        ]),
                      ]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("Preview"), v("")]),
                ],
              )
            })
            |> ignore
            let saved : V = wait(() => {
              call(api, "act", [
                v("owner-handoff"),
                merge([
                  obj([]),
                  invoke(body.val, [board]),
                  obj([("previewDigest", prop(preview, "execution_digest"))]),
                ]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(saved, "status"), v("awaiting_import")],
              )
            })
            |> ignore
            let restarted : V = @host.checked(() => {
              invoke(
                prop(
                  prop(api_bindings, "dependency_6"),
                  "createDeliverableHost",
                ),
                [config],
              )
            })
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                wait(() => {
                  call(restarted, "act", [
                    v("owner-handoff"),
                    merge([
                      obj([]),
                      invoke(body.val, [board]),
                      obj([("previewDigest", prop(preview, "execution_digest"))]),
                    ]),
                  ])
                }),
                "id",
              ),
              prop(saved, "id"),
            ])
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(wait(() => call(restarted, "list", [])), "length"),
              v(2),
            ])
            |> ignore
            let base : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [root, v("data/deliverables")],
              )
            })
            for
              ref_value in entries(
                sequence([
                  v("source-plan.json"),
                  prop(
                    lookup(
                      prop(
                        prop(prop(board, "source"), "local_evidence"),
                        "files",
                      ),
                      v(0),
                    ),
                    "artifact_ref",
                  ),
                ]),
              ) {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [
                  wait(() => {
                    invoke(
                      prop(prop(api_bindings, "dependency_2"), "readFile"),
                      [
                        call(
                          prop(prop(api_bindings, "dependency_4"), "default"),
                          "join",
                          [base, prop(board, "id"), ref_value],
                        ),
                      ],
                    )
                  }),
                  wait(() => {
                    invoke(
                      prop(prop(api_bindings, "dependency_2"), "readFile"),
                      [
                        call(
                          prop(prop(api_bindings, "dependency_4"), "default"),
                          "join",
                          [base, prop(saved, "id"), ref_value],
                        ),
                      ],
                    )
                  }),
                ],
              )
              |> ignore
            }
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(restarted, "act", [
                      v("prepare"),
                      obj([("id", prop(saved, "id"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [
                    v("deliverable_review_file"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            let projection : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [
                  base,
                  prop(board, "id"),
                  v(".moonsuite/products/moonflow/runs"),
                  prop(board, "id"),
                  v("projection.json"),
                ],
              )
            })
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "mkdir"), [
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "dirname",
                  [projection],
                ),
                obj([("recursive", v(true))]),
              ])
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "writeFile"), [
                projection,
                v("{}"),
              ])
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(api, "act", [
                      v("owner-handoff-preview"),
                      invoke(body.val, [board]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("unimported board"), v("")]),
                ],
              )
            })
            |> ignore
            undef()
          })
        }),
      )
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v("changed evidence blocks child save rather than copying damaged bytes"),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_6299 : V = arg_0
            let root : V = prop(group_6299, "root")
            let api : V = prop(group_6299, "api")
            let board : V = prop(group_6299, "board")
            let preview : V = wait(() => {
              call(api, "act", [
                v("owner-handoff-preview"),
                invoke(body.val, [board]),
              ])
            })
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "writeFile"), [
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [
                    root,
                    v("data/deliverables"),
                    prop(board, "id"),
                    prop(
                      lookup(
                        prop(
                          prop(prop(board, "source"), "local_evidence"),
                          "files",
                        ),
                        v(0),
                      ),
                      "artifact_ref",
                    ),
                  ],
                ),
                v("changed"),
              ])
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(api, "act", [
                      v("owner-handoff"),
                      merge([
                        obj([]),
                        invoke(body.val, [board]),
                        obj([
                          ("previewDigest", prop(preview, "execution_digest")),
                        ]),
                      ]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("changed"), v("")]),
                ],
              )
            })
            |> ignore
            undef()
          })
        }),
      )
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "mounted actual panel previews changed owner, invalidates on edits and saves reviewed child",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_6743 : V = arg_0
            let api : V = prop(group_6743, "api")
            let h : V = @host.checked(() => {
              invoke(prop(prop(api_bindings, "dependency_8"), "harness"), [])
            })
            let requests : V = sequence([])
            let fetcher : V = v(fn(url : V, opts : V) -> V {
              promise(() => {
                if truthy(v(!truthy(opts))) {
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
                let b : V = @host.checked(() => {
                  call(global_value("JSON"), "parse", [prop(opts, "body")])
                })
                @host.checked(() => {
                  call(requests, "push", [obj([("url", url), ("b", b)])])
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
                              b,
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
            let dispose : V = @host.checked(() => {
              invoke(
                prop(
                  prop(api_bindings, "dependency_7"),
                  "mountDeliverablePanel",
                ),
                [prop(h, "host"), obj([("fetcher", fetcher)])],
              )
            })
            let attempted = wrap_async(() => {
              wait(() => {
                make(global_value("Promise"), [
                  v(fn(r : V) -> V {
                    return invoke(global_value("setTimeout"), [r, v(15)])
                  }),
                ])
              })
              |> ignore
              @host.checked(() => {
                call(h, "input", [v("handoffTask"), v("first")])
              })
              |> ignore
              @host.checked(() => call(h, "input", [v("handoffOwner"), v("b")]))
              |> ignore
              @host.checked(() => {
                call(h, "input", [v("handoffReason"), v("Need coverage")])
              })
              |> ignore
              wait(() => call(h, "click", [v("owner-handoff-preview")]))
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(h, "get", [v("[data-action=\"owner-handoff\"]")]),
                      "disabled",
                    ),
                    v(false),
                  ],
                )
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "match",
                  [
                    prop(prop(h, "host"), "innerHTML"),
                    make(global_value("RegExp"), [
                      v("previous_owner_name"),
                      v(""),
                    ]),
                  ],
                )
              })
              |> ignore
              let stale : V = @host.checked(() => {
                call(h, "get", [v("[data-action=\"owner-handoff\"]")])
              })
              @host.checked(() => {
                call(h, "input", [v("handoffReason"), v("Changed reason")])
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(h, "get", [v("[data-action=\"owner-handoff\"]")]),
                      "disabled",
                    ),
                    v(true),
                  ],
                )
              })
              |> ignore
              wait(() => call(h, "click", [v("owner-handoff")])) |> ignore
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(wait(() => call(api, "list", [])), "length"), v(1)],
              )
              |> ignore
              wait(() => call(prop(stale, "events"), "click", [])) |> ignore
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(wait(() => call(api, "list", [])), "length"), v(1)],
              )
              |> ignore
              wait(() => call(h, "click", [v("owner-handoff-preview")]))
              |> ignore
              wait(() => call(h, "click", [v("owner-handoff")])) |> ignore
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(wait(() => call(api, "list", [])), "length"), v(2)],
              )
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "match",
                  [
                    prop(prop(h, "host"), "innerHTML"),
                    make(global_value("RegExp"), [
                      v("Owner handoff history"),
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
                    prop(prop(h, "host"), "innerHTML"),
                    make(global_value("RegExp"), [
                      v("separate review-pending"),
                      v(""),
                    ]),
                  ],
                )
              })
              |> ignore
              fallthrough
            })
            @host.checked(() => invoke(dispose, [])) |> ignore
            match attempted {
              Ok(value) => if !same(value, fallthrough) { return value }
              Err(thrown) => return @host.reject(thrown)
            }
            undef()
          })
        }),
      )
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "cancelled in-flight owner preview cannot restore stale scope or change a newer draft",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_8118 : V = arg_0
            let api : V = prop(group_8118, "api")
            let h : V = @host.checked(() => {
              invoke(prop(prop(api_bindings, "dependency_8"), "harness"), [])
            })
            let mut release : V = undef()
            let delayed : V = @host.checked(() => {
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
            let fetcher : V = v(fn(url : V, opts : V) -> V {
              promise(() => {
                if truthy(v(!truthy(opts))) {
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
                let value : V = wait(() => {
                  call(api, "act", [
                    call(call(url, "split", [v("/")]), "at", [v(-1.0)]),
                    call(global_value("JSON"), "parse", [prop(opts, "body")]),
                  ])
                })
                wait(() => delayed) |> ignore
                return obj([
                  ("ok", v(true)),
                  ("json", v(fn() -> V { promise(() => { return value }) })),
                ])
              })
            })
            let dispose : V = @host.checked(() => {
              invoke(
                prop(
                  prop(api_bindings, "dependency_7"),
                  "mountDeliverablePanel",
                ),
                [prop(h, "host"), obj([("fetcher", fetcher)])],
              )
            })
            let attempted = wrap_async(() => {
              wait(() => {
                make(global_value("Promise"), [
                  v(fn(r : V) -> V {
                    return invoke(global_value("setTimeout"), [r, v(15)])
                  }),
                ])
              })
              |> ignore
              @host.checked(() => {
                call(h, "input", [v("handoffTask"), v("first")])
              })
              |> ignore
              @host.checked(() => call(h, "input", [v("handoffOwner"), v("b")]))
              |> ignore
              @host.checked(() => {
                call(h, "input", [v("handoffReason"), v("Old reason")])
              })
              |> ignore
              let old : V = @host.checked(() => {
                call(h, "click", [v("owner-handoff-preview")])
              })
              wait(() => {
                make(global_value("Promise"), [
                  v(fn(r : V) -> V {
                    return invoke(global_value("setTimeout"), [r, v(0)])
                  }),
                ])
              })
              |> ignore
              wait(() => call(h, "click", [v("cancel-draft")])) |> ignore
              @host.checked(() => {
                call(h, "input", [v("handoffOwner"), v("unused")])
              })
              |> ignore
              @host.checked(() => {
                call(h, "input", [v("handoffReason"), v("New reason")])
              })
              |> ignore
              @host.checked(() => invoke(release, [])) |> ignore
              wait(() => old) |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(h, "get", [v("[data-action=\"owner-handoff\"]")]),
                      "disabled",
                    ),
                    v(true),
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
                      call(h, "get", [v("[data-field=\"handoffOwner\"]")]),
                      "value",
                    ),
                    v("unused"),
                  ],
                )
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "doesNotMatch",
                  [
                    prop(prop(h, "host"), "innerHTML"),
                    make(global_value("RegExp"), [
                      v("Owner handoff ready to inspect"),
                      v(""),
                    ]),
                  ],
                )
              })
              |> ignore
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(wait(() => call(api, "list", [])), "length"), v(1)],
              )
              |> ignore
              fallthrough
            })
            @host.checked(() => invoke(release, [])) |> ignore
            @host.checked(() => invoke(dispose, [])) |> ignore
            match attempted {
              Ok(value) => if !same(value, fallthrough) { return value }
              Err(thrown) => return @host.reject(thrown)
            }
            undef()
          })
        }),
      )
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "cancel clears a completed handoff preview and a repeated preview cannot reveal old save state",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_9240 : V = arg_0
            let api : V = prop(group_9240, "api")
            let h : V = @host.checked(() => {
              invoke(prop(prop(api_bindings, "dependency_8"), "harness"), [])
            })
            let mut release : V = undef()
            let mut previews : V = v(0)
            let mut saves : V = v(0)
            let delayed : V = @host.checked(() => {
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
            let fetcher : V = v(fn(url : V, opts : V) -> V {
              promise(() => {
                if truthy(v(!truthy(opts))) {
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
                if truthy(
                    @host.checked(() => {
                      call(url, "endsWith", [v("/owner-handoff")])
                    }),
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
                }
                let value : V = wait(() => {
                  call(api, "act", [
                    call(call(url, "split", [v("/")]), "at", [v(-1.0)]),
                    call(global_value("JSON"), "parse", [prop(opts, "body")]),
                  ])
                })
                if truthy(
                    @host.checked(() => {
                      then_value(
                        call(url, "endsWith", [v("/owner-handoff-preview")]),
                        () => {
                          v(
                            same(
                              {
                                previews = combine(previews, v(1))
                                previews
                              },
                              v(3),
                            ),
                          )
                        },
                      )
                    }),
                  ) {
                  wait(() => delayed) |> ignore
                }
                return obj([
                  ("ok", v(true)),
                  ("json", v(fn() -> V { promise(() => { return value }) })),
                ])
              })
            })
            let dispose : V = @host.checked(() => {
              invoke(
                prop(
                  prop(api_bindings, "dependency_7"),
                  "mountDeliverablePanel",
                ),
                [prop(h, "host"), obj([("fetcher", fetcher)])],
              )
            })
            let fill : V = v(fn() -> V {
              call(h, "input", [v("handoffTask"), v("first")]) |> ignore
              call(h, "input", [v("handoffOwner"), v("b")]) |> ignore
              call(h, "input", [v("handoffReason"), v("Need coverage")])
              |> ignore
              undef()
            })
            let attempted = wrap_async(() => {
              wait(() => {
                make(global_value("Promise"), [
                  v(fn(r : V) -> V {
                    return invoke(global_value("setTimeout"), [r, v(15)])
                  }),
                ])
              })
              |> ignore
              @host.checked(() => invoke(fill, [])) |> ignore
              wait(() => call(h, "click", [v("owner-handoff-preview")]))
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(h, "get", [v("[data-action=\"owner-handoff\"]")]),
                      "disabled",
                    ),
                    v(false),
                  ],
                )
              })
              |> ignore
              wait(() => call(h, "click", [v("cancel-draft")])) |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(h, "get", [v("[data-action=\"owner-handoff\"]")]),
                      "disabled",
                    ),
                    v(true),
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
                      call(h, "get", [v("[data-field=\"handoffOwner\"]")]),
                      "value",
                    ),
                    v(""),
                  ],
                )
              })
              |> ignore
              wait(() => call(h, "click", [v("owner-handoff")])) |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [saves, v(0)],
                )
              })
              |> ignore
              @host.checked(() => invoke(fill, [])) |> ignore
              wait(() => call(h, "click", [v("owner-handoff-preview")]))
              |> ignore
              let old_save : V = @host.checked(() => {
                call(h, "get", [v("[data-action=\"owner-handoff\"]")])
              })
              let pending : V = @host.checked(() => {
                call(h, "click", [v("owner-handoff-preview")])
              })
              wait(() => {
                make(global_value("Promise"), [
                  v(fn(r : V) -> V {
                    return invoke(global_value("setTimeout"), [r, v(0)])
                  }),
                ])
              })
              |> ignore
              wait(() => call(h, "click", [v("cancel-draft")])) |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(h, "get", [v("[data-action=\"owner-handoff\"]")]),
                      "disabled",
                    ),
                    v(true),
                  ],
                )
              })
              |> ignore
              @host.checked(() => invoke(release, [])) |> ignore
              wait(() => pending) |> ignore
              wait(() => call(prop(old_save, "events"), "click", [])) |> ignore
              wait(() => call(h, "click", [v("owner-handoff")])) |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [saves, v(0)],
                )
              })
              |> ignore
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(wait(() => call(api, "list", [])), "length"), v(1)],
              )
              |> ignore
              fallthrough
            })
            @host.checked(() => invoke(release, [])) |> ignore
            @host.checked(() => invoke(dispose, [])) |> ignore
            match attempted {
              Ok(value) => if !same(value, fallthrough) { return value }
              Err(thrown) => return @host.reject(thrown)
            }
            undef()
          })
        }),
      )
    }),
  ])
  |> ignore
  obj([])
}
