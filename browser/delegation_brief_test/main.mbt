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
  optional_method,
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
let text_a : Ref[V] = Ref(undef())

///|
let evidence_files : Ref[V] = Ref(undef())

///|
let input : Ref[V] = Ref(undef())

///|
let request : Ref[V] = Ref(undef())

///|
fn fixture(run : V) -> V {
  promise(() => {
    let root : V = wait(() => {
      invoke(prop(prop(api_bindings, "dependency_2"), "mkdtemp"), [
        call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
          call(prop(prop(api_bindings, "dependency_3"), "default"), "tmpdir", []),
          v("delegation-brief-"),
        ]),
      ])
    })
    let options : V = @host.checked(() => {
      obj([
        (
          "data",
          call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
            root,
            v("data"),
          ]),
        ),
        (
          "config",
          v(fn() -> V {
            promise(() => {
              return @host.reject(
                invoke(global_value("Error"), [
                  v("Brief must not read execution configuration"),
                ]),
              )
            })
          }),
        ),
        (
          "readOperatorJson",
          v(fn() -> V {
            promise(() => {
              return @host.reject(
                invoke(global_value("Error"), [
                  v("Brief must not read operator files"),
                ]),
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
                  v("Brief must not call native runtime"),
                ]),
              )
            })
          }),
        ),
        ("now", v(fn() -> V { return now.val })),
      ])
    })
    let api : V = @host.checked(() => {
      invoke(
        prop(prop(api_bindings, "dependency_5"), "createDeliverableHost"),
        [options],
      )
    })
    let attempted = wrap_async(() => {
      let value : V = @host.checked(() => invoke(input.val, [root]))
      let preview : V = wait(() => call(api, "act", [v("preview"), value]))
      let board : V = wait(() => {
        call(api, "act", [
          v("create"),
          merge([
            obj([]),
            value,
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
            ("options", options),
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
fn snapshot(root : V) -> V {
  promise(() => {
    let entries_value : V = wait(() => {
      invoke(prop(prop(api_bindings, "dependency_2"), "readdir"), [
        root,
        obj([("recursive", v(true)), ("withFileTypes", v(true))]),
      ])
    })
    return call(global_value("Object"), "fromEntries", [
      {
        let pending_item = call(global_value("Promise"), "all", [
          call(
            call(entries_value, "filter", [
              v(fn(entry : V) -> V { return call(entry, "isFile", []) }),
            ]),
            "map",
            [
              v(fn(entry : V) -> V {
                promise(() => {
                  let file : V = @host.checked(() => {
                    call(
                      prop(prop(api_bindings, "dependency_4"), "default"),
                      "join",
                      [prop(entry, "parentPath"), prop(entry, "name")],
                    )
                  })
                  return sequence([
                    call(
                      prop(prop(api_bindings, "dependency_4"), "default"),
                      "relative",
                      [root, file],
                    ),
                    invoke(prop(prop(api_bindings, "dependency_6"), "sha"), [
                      wait(() => {
                        invoke(
                          prop(prop(api_bindings, "dependency_2"), "readFile"),
                          [file],
                        )
                      }),
                    ]),
                  ])
                })
              }),
            ],
          ),
        ])
        wait(() => pending_item)
      },
    ])
  })
}

///|
let select_value : Ref[V] = Ref(undef())

///|
let settle : Ref[V] = Ref(undef())

///|
fn mounted(api : V, arg_1 : V) -> V {
  let extension_value : V = default_value(arg_1, () => obj([]))
  let h : V = invoke(prop(prop(api_bindings, "dependency_8"), "harness"), [])
  let downloads : V = sequence([])
  let calls : V = sequence([])
  let fetcher : V = v(fn(url : V, options : V) -> V {
    promise(() => {
      if truthy(v(!truthy(options))) {
        return obj([
          ("ok", v(true)),
          (
            "json",
            v(fn() -> V {
              promise(() => {
                return obj([("deliverables", wait(() => call(api, "list", [])))])
              })
            }),
          ),
        ])
      }
      let body : V = @host.checked(() => {
        call(global_value("JSON"), "parse", [prop(options, "body")])
      })
      @host.checked(() => call(calls, "push", [body])) |> ignore
      let attempted = wrap_async(() => {
        let value : V = wait(() => {
          call(api, "act", [
            call(call(url, "split", [v("/")]), "at", [v(-1.0)]),
            body,
          ])
        })
        wait(() => optional_method(extension_value, "delay", [body])) |> ignore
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
  return obj([
    ("h", h),
    ("downloads", downloads),
    ("calls", calls),
    (
      "dispose",
      invoke(
        prop(prop(api_bindings, "dependency_7"), "mountDeliverablePanel"),
        [
          prop(h, "host"),
          obj([
            ("fetcher", fetcher),
            (
              "download",
              v(fn(text : V, filename : V) -> V {
                return call(downloads, "push", [
                  obj([("text", text), ("filename", filename)]),
                ])
              }),
            ),
          ]),
        ],
      ),
    ),
  ])
}

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  now.val = v("2026-10-13T02:00:00Z")
  plan.val = obj([
    ("contract_id", v("moonproj.project-plan-artifact.v1")),
    ("project", obj([("project_id", v("brief-fixture"))])),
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
          [v(fn(key : V) -> V { return sequence([key, v(false)]) })],
        ),
      ]),
    ),
    (
      "owners",
      sequence([
        obj([("owner_id", v("a")), ("display_name", v("Alex"))]),
        obj([("owner_id", v("b")), ("display_name", v("Bao"))]),
      ]),
    ),
    (
      "tasks",
      call(sequence([v("first"), v("second"), v("third")]), "map", [
        v(fn(id : V, index : V) -> V {
          return obj([
            ("task_id", id),
            (
              "name",
              if truthy(v(same(index, v(0)))) {
                v("<script>Source [check](javascript:bad)</script>")
              } else {
                id
              },
            ),
            (
              "owner_id",
              if truthy(v(same(index, v(1)))) {
                v("b")
              } else {
                v("a")
              },
            ),
            (
              "dependencies",
              if truthy(v(same(index, v(1)))) {
                sequence([v("first")])
              } else {
                sequence([])
              },
            ),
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
  text_a.val = v(
    "﻿Original source\r\n```\n</textarea><script>bad()</script>\n`````\n",
  )
  evidence_files.val = sequence([
    obj([
      ("name", v("source.md")),
      (
        "content_base64",
        call(call(global_value("Buffer"), "from", [text_a.val]), "toString", [
          v("base64"),
        ]),
      ),
      ("task_ids", sequence([v("first"), v("third")])),
    ]),
    obj([
      ("name", v("other.md")),
      (
        "content_base64",
        call(
          call(global_value("Buffer"), "from", [v("OTHER OWNER SOURCE ONLY")]),
          "toString",
          [v("base64")],
        ),
      ),
      ("task_ids", sequence([v("second")])),
    ]),
  ])
  input.val = v(fn(root : V) -> V {
    return obj([
      (
        "planText",
        invoke(prop(prop(api_bindings, "dependency_6"), "json"), [plan.val]),
      ),
      ("outcome", v("Compare local sources")),
      ("workspaceRoot", root),
      ("modelSelector", v("moongate/private-model")),
      ("evidenceFiles", evidence_files.val),
    ])
  })
  request.val = v(fn(board : V, arg_1 : V) -> V {
    let extra : V = default_value(arg_1, () => obj([]))
    return merge([
      obj([
        ("id", prop(board, "id")),
        ("ownerId", v("a")),
        ("executionDigest", prop(board, "execution_digest")),
        ("includeSourceText", v(false)),
      ]),
      extra,
      obj([]),
    ])
  })
  select_value.val = v(fn(h : V, selector : V, value : V) -> V {
    let node : V = call(h, "get", [selector])
    put(node, "value", value) |> ignore
    call(prop(node, "events"), "change", [obj([("target", node)])]) |> ignore
    undef()
  })
  settle.val = v(fn() -> V {
    return make(global_value("Promise"), [
      v(fn(resolve : V) -> V {
        return invoke(global_value("setTimeout"), [resolve, v(15)])
      }),
    ])
  })
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "owner brief is a readable no-write exact-scope handoff with dependency owners, acceptance and downstream context",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_4161 : V = arg_0
            let root : V = prop(group_4161, "root")
            let api : V = prop(group_4161, "api")
            let board : V = prop(group_4161, "board")
            let options : V = prop(group_4161, "options")
            let before : V = wait(() => snapshot(root))
            let brief : V = wait(() => {
              call(api, "act", [
                v("delegation-brief"),
                invoke(request.val, [board]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(brief, "task_ids"), sequence([v("first"), v("third")])],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(brief, "source_text_included"), v(false)],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(brief, "content_digest"),
                  invoke(prop(prop(api_bindings, "dependency_6"), "sha"), [
                    prop(brief, "text"),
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
                  prop(brief, "text"),
                  make(global_value("RegExp"), [v("Check first"), v("")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(brief, "text"),
                  make(global_value("RegExp"), [v("Evidence third"), v("")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(brief, "text"),
                  make(global_value("RegExp"), [
                    v("second \\(second\\), Bao \\(b\\)"),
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
                  prop(brief, "text"),
                  make(global_value("RegExp"), [
                    v(
                      "Check second|OTHER OWNER SOURCE ONLY|Original source|private-model",
                    ),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
                v(!truthy(call(prop(brief, "text"), "includes", [root]))),
              ])
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(brief, "text"),
                  make(global_value("RegExp"), [
                    v("not a current execution-status report"),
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
                  prop(brief, "text"),
                  make(global_value("RegExp"), [v("No work starts"), v("")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "doesNotMatch",
                [
                  prop(brief, "text"),
                  make(global_value("RegExp"), [v("<script>"), v("")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
                call(prop(brief, "text"), "includes", [v("\\<script\\>")]),
              ])
            })
            |> ignore
            let next : V = @host.checked(() => {
              invoke(
                prop(
                  prop(api_bindings, "dependency_5"),
                  "createDeliverableHost",
                ),
                [options],
              )
            })
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                wait(() => {
                  call(next, "act", [
                    v("delegation-brief"),
                    merge([
                      obj([]),
                      invoke(request.val, [board]),
                      obj([("packetDigest", prop(brief, "content_digest"))]),
                    ]),
                  ])
                }),
                brief,
              ],
            )
            |> ignore
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [wait(() => snapshot(root)), before],
            )
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(wait(() => call(next, "list", [])), "length"),
              v(1),
            ])
            |> ignore
            let owner_b : V = wait(() => {
              call(api, "act", [
                v("delegation-brief"),
                invoke(request.val, [board, obj([("ownerId", v("b"))])]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(owner_b, "text"),
                  make(global_value("RegExp"), [
                    v("Wait for named acceptance of:[\\s\\S]*Alex \\(a\\)"),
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
                  prop(owner_b, "text"),
                  make(global_value("RegExp"), [v("Check first"), v("")]),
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
      "explicit opt-in includes only assigned full source bytes once, safely fenced, and changes packet digest",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_5565 : V = arg_0
            let api : V = prop(group_5565, "api")
            let board : V = prop(group_5565, "board")
            let excluded : V = wait(() => {
              call(api, "act", [
                v("delegation-brief"),
                invoke(request.val, [board]),
              ])
            })
            let included : V = wait(() => {
              call(api, "act", [
                v("delegation-brief"),
                invoke(request.val, [
                  board,
                  obj([("includeSourceText", v(true))]),
                ]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "notEqual",
                [
                  prop(excluded, "content_digest"),
                  prop(included, "content_digest"),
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
                    call(prop(included, "text"), "split", [text_a.val]),
                    "length",
                  ),
                  v(2),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(included, "text"),
                  make(global_value("RegExp"), [v("``````text"), v("")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "doesNotMatch",
                [
                  prop(included, "text"),
                  make(global_value("RegExp"), [
                    v("OTHER OWNER SOURCE ONLY"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(included, "source_refs"), "length"), v(1)],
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
                      v("delegation-brief"),
                      merge([
                        obj([]),
                        invoke(request.val, [
                          board,
                          obj([("includeSourceText", v(true))]),
                        ]),
                        obj([("packetDigest", prop(excluded, "content_digest"))]),
                      ]),
                    ])
                  }),
                  make(global_value("RegExp"), [
                    v("Preview this exact owner brief"),
                    v(""),
                  ]),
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
      "invalid owner, missing boolean, stale board and stale packet fail without creating work",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_6339 : V = arg_0
            let root : V = prop(group_6339, "root")
            let api : V = prop(group_6339, "api")
            let board : V = prop(group_6339, "board")
            let before : V = wait(() => snapshot(root))
            for
              extra in entries(
                sequence([
                  obj([("ownerId", v(""))]),
                  obj([("ownerId", v("../a"))]),
                  obj([("ownerId", v("absent"))]),
                  obj([("ownerId", v("__proto__"))]),
                  obj([("includeSourceText", v("true"))]),
                  obj([("includeSourceText", undef())]),
                  obj([("executionDigest", v("sha256:stale"))]),
                  obj([("packetDigest", v("sha256:stale"))]),
                ]),
              ) {
              wait(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "rejects",
                  [
                    v(fn() -> V {
                      return call(api, "act", [
                        v("delegation-brief"),
                        invoke(request.val, [board, extra]),
                      ])
                    }),
                  ],
                )
              })
              |> ignore
            }
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [wait(() => snapshot(root)), before],
            )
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
      "export verifies exact native plan and all saved evidence, including reference-only and download requests",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_6922 : V = arg_0
            let root : V = prop(group_6922, "root")
            let api : V = prop(group_6922, "api")
            let board : V = prop(group_6922, "board")
            let base : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [root, v("data/deliverables"), prop(board, "id")],
              )
            })
            let file : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [
                  base,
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
              )
            })
            let brief : V = wait(() => {
              call(api, "act", [
                v("delegation-brief"),
                invoke(request.val, [board]),
              ])
            })
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "writeFile"), [
                file,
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
                      v("delegation-brief"),
                      merge([
                        obj([]),
                        invoke(request.val, [board]),
                        obj([("packetDigest", prop(brief, "content_digest"))]),
                      ]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("bytes changed"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "rm"), [file])
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(api, "act", [
                      v("delegation-brief"),
                      invoke(request.val, [board]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("ENOENT"), v("")]),
                ],
              )
            })
            |> ignore
            let outside : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [root, v("outside.md")],
              )
            })
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "writeFile"), [
                outside,
                text_a.val,
              ])
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "symlink"), [
                outside, file,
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
                      v("delegation-brief"),
                      invoke(request.val, [board]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("symlink"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "rm"), [file])
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "writeFile"), [
                file,
                text_a.val,
              ])
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "writeFile"), [
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [base, v("source-plan.json")],
                ),
                combine(
                  invoke(prop(prop(api_bindings, "dependency_6"), "json"), [
                    plan.val,
                  ]),
                  v(" "),
                ),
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
                      v("delegation-brief"),
                      invoke(request.val, [board]),
                    ])
                  }),
                  make(global_value("RegExp"), [
                    v("Source plan bytes changed"),
                    v(""),
                  ]),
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
      "reassigned owner, specialist integration and capacity composition export the current scope and retained provenance",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_7996 : V = arg_0
            let api : V = prop(group_7996, "api")
            let board : V = prop(group_7996, "board")
            let change : V = obj([
              ("id", prop(board, "id")),
              ("taskId", v("first")),
              ("ownerId", v("b")),
              ("reason", v("Coverage while Alex is away")),
            ])
            let preview : V = wait(() => {
              call(api, "act", [v("owner-handoff-preview"), change])
            })
            let reassigned : V = wait(() => {
              call(api, "act", [
                v("owner-handoff"),
                merge([
                  obj([]),
                  change,
                  obj([("previewDigest", prop(preview, "execution_digest"))]),
                ]),
              ])
            })
            let delegated : V = wait(() => {
              call(api, "act", [
                v("specialists"),
                obj([
                  ("id", prop(reassigned, "id")),
                  ("taskId", v("second")),
                  (
                    "specialists",
                    call(sequence([v("facts"), v("writing")]), "map", [
                      v(fn(task_id : V) -> V {
                        return obj([
                          ("task_id", task_id),
                          ("name", task_id),
                          ("owner_id", v("b")),
                          (
                            "acceptance_criteria",
                            sequence([v("Review contribution")]),
                          ),
                          (
                            "required_evidence",
                            sequence([v("Contribution notes")]),
                          ),
                        ])
                      }),
                    ]),
                  ),
                ]),
              ])
            })
            let capacity : V = wait(() => {
              call(api, "act", [
                v("capacity"),
                obj([
                  ("id", prop(delegated, "id")),
                  ("ownerLimits", obj([("a", v(1)), ("b", v(1))])),
                ]),
              ])
            })
            let brief : V = wait(() => {
              call(api, "act", [
                v("delegation-brief"),
                invoke(request.val, [
                  capacity,
                  obj([("ownerId", v("b")), ("includeSourceText", v(true))]),
                ]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [
                  prop(brief, "task_ids"),
                  sequence([v("first"), v("facts"), v("writing"), v("second")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(brief, "text"),
                  make(global_value("RegExp"), [
                    v("Alex \\(a\\) → Bao \\(b\\)"),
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
                  prop(brief, "text"),
                  make(global_value("RegExp"), [
                    v("Coverage while Alex is away"),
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
                  prop(brief, "text"),
                  make(global_value("RegExp"), [
                    v("Specialist integration boundary"),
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
                  prop(brief, "text"),
                  make(global_value("RegExp"), [
                    v("Owner capacity lanes"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
                call(prop(brief, "text"), "includes", [prop(delegated, "id")]),
              ])
            })
            |> ignore
            @host.checked(() => {
              call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
                call(prop(brief, "text"), "includes", [
                  prop(capacity, "execution_digest"),
                ]),
              ])
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(brief, "text"),
                  make(global_value("RegExp"), [
                    v("No local source files assigned"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
                call(prop(brief, "text"), "includes", [text_a.val]),
              ])
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                lookup(
                  prop(
                    prop(
                      wait(() => call(api, "state", [prop(board, "id")])),
                      "source",
                    ),
                    "tasks",
                  ),
                  v(0),
                ),
                "owner_id",
              ),
              v("a"),
            ])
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
      "mounted owner selection previews, explicit source opt-in invalidates, and download reverifies exact bytes",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_9497 : V = arg_0
            let api : V = prop(group_9497, "api")
            let board : V = prop(group_9497, "board")
            let m : V = @host.checked(() => mounted(api, undef()))
            let group_9544 : V = m
            let h : V = prop(group_9544, "h")
            let attempted = wrap_async(() => {
              await_owner(h)
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(h, "get", [v("[data-action=\"brief-preview\"]")]),
                      "disabled",
                    ),
                    v(true),
                  ],
                )
              })
              |> ignore
              @host.checked(() => {
                invoke(select_value.val, [h, v("[data-brief-owner]"), v("a")])
              })
              |> ignore
              wait(() => call(h, "click", [v("brief-preview")])) |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(h, "get", [v("[data-action=\"brief-download\"]")]),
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
                      v("Source text excluded"),
                      v(""),
                    ]),
                  ],
                )
              })
              |> ignore
              let detached : V = @host.checked(() => {
                call(h, "get", [v("[data-action=\"brief-download\"]")])
              })
              @host.checked(() => call(h, "check", [v("[data-brief-source]")]))
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(h, "get", [v("[data-action=\"brief-download\"]")]),
                      "disabled",
                    ),
                    v(true),
                  ],
                )
              })
              |> ignore
              wait(() => call(prop(detached, "events"), "click", [])) |> ignore
              wait(() => call(h, "click", [v("brief-download")])) |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [prop(prop(m, "downloads"), "length"), v(0)],
                )
              })
              |> ignore
              wait(() => call(h, "click", [v("brief-preview")])) |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "match",
                  [
                    prop(prop(h, "host"), "innerHTML"),
                    make(global_value("RegExp"), [
                      v("Source text included"),
                      v(""),
                    ]),
                  ],
                )
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "ok",
                  [
                    call(prop(prop(h, "host"), "innerHTML"), "includes", [
                      v("&lt;/textarea&gt;&lt;script&gt;"),
                    ]),
                  ],
                )
              })
              |> ignore
              wait(() => call(h, "click", [v("brief-download")])) |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [prop(prop(m, "downloads"), "length"), v(1)],
                )
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "ok",
                  [
                    call(
                      prop(lookup(prop(m, "downloads"), v(0)), "text"),
                      "includes",
                      [text_a.val],
                    ),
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
                      call(prop(m, "calls"), "at", [v(-1.0)]),
                      "packetDigest",
                    ),
                    invoke(prop(prop(api_bindings, "dependency_6"), "sha"), [
                      prop(lookup(prop(m, "downloads"), v(0)), "text"),
                    ]),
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
                      call(prop(m, "calls"), "at", [v(-1.0)]),
                      "executionDigest",
                    ),
                    prop(board, "execution_digest"),
                  ],
                )
              })
              |> ignore
              wait(() => call(h, "click", [v("brief-download")])) |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [prop(prop(m, "downloads"), "length"), v(2)],
                )
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "deepEqual",
                  [
                    lookup(prop(m, "downloads"), v(0)),
                    lookup(prop(m, "downloads"), v(1)),
                  ],
                )
              })
              |> ignore
              wait(() => call(h, "click", [v("refresh")])) |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(h, "get", [v("[data-action=\"brief-download\"]")]),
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
                    prop(call(h, "get", [v("[data-brief-source]")]), "checked"),
                    v(false),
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
            @host.checked(() => call(m, "dispose", [])) |> ignore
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
      "mounted repeated preview, cancel, stale selection and disposal cannot restore or download a late packet",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_11047 : V = arg_0
            let api : V = prop(group_11047, "api")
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
            let m : V = @host.checked(() => {
              mounted(api, obj([("delay", v(fn() -> V { return delayed }))]))
            })
            let group_11192 : V = m
            let h : V = prop(group_11192, "h")
            let attempted = wrap_async(() => {
              await_owner(h)
              @host.checked(() => {
                invoke(select_value.val, [h, v("[data-brief-owner]"), v("a")])
              })
              |> ignore
              let button : V = @host.checked(() => {
                call(h, "get", [v("[data-action=\"brief-preview\"]")])
              })
              let pending : V = @host.checked(() => {
                call(prop(button, "events"), "click", [])
              })
              wait(() => call(prop(button, "events"), "click", [])) |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [prop(prop(m, "calls"), "length"), v(1)],
                )
              })
              |> ignore
              wait(() => call(h, "click", [v("brief-cancel")])) |> ignore
              @host.checked(() => {
                invoke(select_value.val, [h, v("[data-brief-owner]"), v("b")])
              })
              |> ignore
              @host.checked(() => invoke(release, [])) |> ignore
              wait(() => pending) |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(h, "get", [v("[data-action=\"brief-download\"]")]),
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
                  "doesNotMatch",
                  [
                    prop(prop(h, "host"), "innerHTML"),
                    make(global_value("RegExp"), [
                      v("Owner brief ready to inspect"),
                      v(""),
                    ]),
                  ],
                )
              })
              |> ignore
              wait(() => call(h, "click", [v("brief-preview")])) |> ignore
              let old_download : V = @host.checked(() => {
                call(h, "get", [v("[data-action=\"brief-download\"]")])
              })
              wait(() => call(h, "click", [v("brief-cancel")])) |> ignore
              wait(() => call(prop(old_download, "events"), "click", []))
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [prop(prop(m, "downloads"), "length"), v(0)],
                )
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(call(h, "get", [v("[data-brief-source]")]), "checked"),
                    v(false),
                  ],
                )
              })
              |> ignore
              fallthrough
            })
            @host.checked(() => invoke(release, [])) |> ignore
            @host.checked(() => call(m, "dispose", [])) |> ignore
            match attempted {
              Ok(value) => if !same(value, fallthrough) { return value }
              Err(thrown) => return @host.reject(thrown)
            }
            let mut finish : V = undef()
            let wait_value : V = @host.checked(() => {
              make(global_value("Promise"), [
                v(fn(resolve : V) -> V {
                  ({
                    finish = resolve
                    finish
                  })
                  |> ignore
                  undef()
                }),
              ])
            })
            let disposed : V = @host.checked(() => {
              mounted(api, obj([("delay", v(fn() -> V { return wait_value }))]))
            })
            await_owner(prop(disposed, "h"))
            @host.checked(() => {
              invoke(select_value.val, [
                prop(disposed, "h"),
                v("[data-brief-owner]"),
                v("a"),
              ])
            })
            |> ignore
            let pending : V = @host.checked(() => {
              call(prop(disposed, "h"), "click", [v("brief-preview")])
            })
            let html : V = prop(prop(prop(disposed, "h"), "host"), "innerHTML")
            @host.checked(() => call(disposed, "dispose", [])) |> ignore
            @host.checked(() => invoke(finish, [])) |> ignore
            wait(() => pending) |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(prop(disposed, "h"), "host"), "innerHTML"), html],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(disposed, "downloads"), "length"), v(0)],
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
      "mounted cancelled download never creates a file and changed saved bytes clear preview with repairable error",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_12536 : V = arg_0
            let root : V = prop(group_12536, "root")
            let api : V = prop(group_12536, "api")
            let board : V = prop(group_12536, "board")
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
            let m : V = @host.checked(() => {
              mounted(
                api,
                obj([
                  (
                    "delay",
                    v(fn(body : V) -> V {
                      return if truthy(prop(body, "packetDigest")) {
                        delayed
                      } else {
                        undef()
                      }
                    }),
                  ),
                ]),
              )
            })
            let attempted = wrap_async(() => {
              await_owner(prop(m, "h"))
              @host.checked(() => {
                invoke(select_value.val, [
                  prop(m, "h"),
                  v("[data-brief-owner]"),
                  v("a"),
                ])
              })
              |> ignore
              wait(() => call(prop(m, "h"), "click", [v("brief-preview")]))
              |> ignore
              let pending : V = @host.checked(() => {
                call(prop(m, "h"), "click", [v("brief-download")])
              })
              wait(() => call(prop(m, "h"), "click", [v("brief-cancel")]))
              |> ignore
              @host.checked(() => invoke(release, [])) |> ignore
              wait(() => pending) |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [prop(prop(m, "downloads"), "length"), v(0)],
                )
              })
              |> ignore
              @host.checked(() => {
                invoke(select_value.val, [
                  prop(m, "h"),
                  v("[data-brief-owner]"),
                  v("a"),
                ])
              })
              |> ignore
              wait(() => call(prop(m, "h"), "click", [v("brief-preview")]))
              |> ignore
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
                  v("tampered"),
                ])
              })
              |> ignore
              wait(() => call(prop(m, "h"), "click", [v("brief-download")]))
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [prop(prop(m, "downloads"), "length"), v(0)],
                )
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "match",
                  [
                    prop(prop(prop(m, "h"), "host"), "innerHTML"),
                    make(global_value("RegExp"), [v("bytes changed"), v("")]),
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
                      call(prop(m, "h"), "get", [
                        v("[data-action=\"brief-download\"]"),
                      ]),
                      "disabled",
                    ),
                    v(true),
                  ],
                )
              })
              |> ignore
              fallthrough
            })
            @host.checked(() => invoke(release, [])) |> ignore
            @host.checked(() => call(m, "dispose", [])) |> ignore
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
      "actual browser download adapter creates exact UTF-8 Markdown Blob, safe filename and revokes temporary URL",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_13560 : V = arg_0
            let api : V = prop(group_13560, "api")
            let h : V = @host.checked(() => {
              invoke(prop(prop(api_bindings, "dependency_8"), "harness"), [])
            })
            let blobs : V = sequence([])
            let clicks : V = sequence([])
            let revoked : V = sequence([])
            let old_document : V = prop(global_value("globalThis"), "document")
            let old_create : V = prop(global_value("URL"), "createObjectURL")
            let old_revoke : V = prop(global_value("URL"), "revokeObjectURL")
            @host.checked(() => {
              put(
                global_value("globalThis"),
                "document",
                obj([
                  (
                    "createElement",
                    @host.wrap_method(fn(_receiver : V, args_list : V) -> V {
                      let tag : V = @host.prop(args_list, "0")
                      call(
                        prop(prop(api_bindings, "dependency_1"), "default"),
                        "equal",
                        [tag, v("a")],
                      )
                      |> ignore
                      return obj([
                        (
                          "click",
                          @host.wrap_method(fn(
                            receiver : V,
                            _args_list : V,
                          ) -> V {
                            call(clicks, "push", [
                              obj([
                                ("href", prop(receiver, "href")),
                                ("filename", prop(receiver, "download")),
                              ]),
                            ])
                            |> ignore
                            undef()
                          }),
                        ),
                      ])
                    }),
                  ),
                ]),
              )
            })
            |> ignore
            @host.checked(() => {
              put(
                global_value("URL"),
                "createObjectURL",
                v(fn(blob : V) -> V {
                  call(blobs, "push", [blob]) |> ignore
                  return v("blob:local-brief")
                }),
              )
            })
            |> ignore
            @host.checked(() => {
              put(
                global_value("URL"),
                "revokeObjectURL",
                v(fn(url : V) -> V { return call(revoked, "push", [url]) }),
              )
            })
            |> ignore
            let fetcher : V = v(fn(url : V, options : V) -> V {
              promise(() => {
                return obj([
                  ("ok", v(true)),
                  (
                    "json",
                    v(fn() -> V {
                      promise(() => {
                        return if truthy(options) {
                          call(api, "act", [
                            call(call(url, "split", [v("/")]), "at", [v(-1.0)]),
                            call(global_value("JSON"), "parse", [
                              prop(options, "body"),
                            ]),
                          ])
                        } else {
                          obj([
                            ("deliverables", wait(() => call(api, "list", []))),
                          ])
                        }
                      })
                    }),
                  ),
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
              await_owner(h)
              @host.checked(() => {
                invoke(select_value.val, [h, v("[data-brief-owner]"), v("a")])
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "match",
                  [
                    prop(prop(h, "host"), "innerHTML"),
                    make(global_value("RegExp"), [
                      v(
                        "<details open><summary>Prepare an owner delegation brief",
                      ),
                      v(""),
                    ]),
                  ],
                )
              })
              |> ignore
              @host.checked(() => call(h, "check", [v("[data-brief-source]")]))
              |> ignore
              wait(() => call(h, "click", [v("brief-preview")])) |> ignore
              wait(() => call(h, "click", [v("brief-download")])) |> ignore
              wait(() => invoke(settle.val, [])) |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [prop(blobs, "length"), v(1)],
                )
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(lookup(blobs, v(0)), "type"),
                    v("text/markdown;charset=utf-8"),
                  ],
                )
              })
              |> ignore
              call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
                call(
                  wait(() => call(lookup(blobs, v(0)), "text", [])),
                  "includes",
                  [text_a.val],
                ),
              ])
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "match",
                  [
                    prop(lookup(clicks, v(0)), "filename"),
                    make(global_value("RegExp"), [
                      v("^deliverable-[a-f0-9]{24}-a-[a-f0-9]{12}-brief\\.md$"),
                      v(""),
                    ]),
                  ],
                )
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [prop(lookup(clicks, v(0)), "href"), v("blob:local-brief")],
                )
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "deepEqual",
                  [revoked, sequence([v("blob:local-brief")])],
                )
              })
              |> ignore
              fallthrough
            })
            @host.checked(() => invoke(dispose, [])) |> ignore
            if truthy(v(same(old_document, undef()))) {
              @host.checked(() => {
                call(global_value("Reflect"), "deleteProperty", [
                  global_value("globalThis"),
                  v("document"),
                ])
              })
              |> ignore
            } else {
              @host.checked(() => {
                put(global_value("globalThis"), "document", old_document)
              })
              |> ignore
            }
            @host.checked(() => {
              put(global_value("URL"), "createObjectURL", old_create)
            })
            |> ignore
            @host.checked(() => {
              put(global_value("URL"), "revokeObjectURL", old_revoke)
            })
            |> ignore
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
      "changing board or owner invalidates preview and detached controls cannot export the new selection",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_15212 : V = arg_0
            let api : V = prop(group_15212, "api")
            let board : V = prop(group_15212, "board")
            let root : V = prop(group_15212, "root")
            let other_input : V = @host.checked(() => {
              merge([
                obj([]),
                invoke(input.val, [root]),
                obj([("outcome", v("A different deliverable"))]),
              ])
            })
            let proposed : V = wait(() => {
              call(api, "act", [v("preview"), other_input])
            })
            let other : V = wait(() => {
              call(api, "act", [
                v("create"),
                merge([
                  obj([]),
                  other_input,
                  obj([("previewDigest", prop(proposed, "execution_digest"))]),
                ]),
              ])
            })
            let m : V = @host.checked(() => mounted(api, undef()))
            let attempted = wrap_async(() => {
              await_owner(prop(m, "h"))
              @host.checked(() => {
                invoke(select_value.val, [
                  prop(m, "h"),
                  v("[data-select]"),
                  prop(board, "id"),
                ])
              })
              |> ignore
              @host.checked(() => {
                invoke(select_value.val, [
                  prop(m, "h"),
                  v("[data-brief-owner]"),
                  v("a"),
                ])
              })
              |> ignore
              wait(() => call(prop(m, "h"), "click", [v("brief-preview")]))
              |> ignore
              let stale_owner : V = @host.checked(() => {
                call(prop(m, "h"), "get", [v("[data-brief-owner]")])
              })
              let stale_download : V = @host.checked(() => {
                call(prop(m, "h"), "get", [
                  v("[data-action=\"brief-download\"]"),
                ])
              })
              @host.checked(() => {
                invoke(select_value.val, [
                  prop(m, "h"),
                  v("[data-select]"),
                  prop(other, "id"),
                ])
              })
              |> ignore
              @host.checked(() => put(stale_owner, "value", v("a"))) |> ignore
              @host.checked(() => {
                call(prop(stale_owner, "events"), "change", [
                  obj([("target", stale_owner)]),
                ])
              })
              |> ignore
              wait(() => call(prop(stale_download, "events"), "click", []))
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(prop(m, "h"), "get", [
                        v("[data-action=\"brief-download\"]"),
                      ]),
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
                  [prop(prop(m, "downloads"), "length"), v(0)],
                )
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(prop(m, "h"), "get", [v("[data-brief-source]")]),
                      "checked",
                    ),
                    v(false),
                  ],
                )
              })
              |> ignore
              @host.checked(() => {
                invoke(select_value.val, [
                  prop(m, "h"),
                  v("[data-brief-owner]"),
                  v("a"),
                ])
              })
              |> ignore
              wait(() => call(prop(m, "h"), "click", [v("brief-preview")]))
              |> ignore
              let prior : V = @host.checked(() => {
                call(prop(m, "h"), "get", [
                  v("[data-action=\"brief-download\"]"),
                ])
              })
              @host.checked(() => {
                invoke(select_value.val, [
                  prop(m, "h"),
                  v("[data-brief-owner]"),
                  v("b"),
                ])
              })
              |> ignore
              wait(() => call(prop(prior, "events"), "click", [])) |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(prop(m, "h"), "get", [
                        v("[data-action=\"brief-download\"]"),
                      ]),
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
                  [prop(prop(m, "downloads"), "length"), v(0)],
                )
              })
              |> ignore
              wait(() => call(prop(m, "h"), "click", [v("brief-preview")]))
              |> ignore
              wait(() => call(prop(m, "h"), "click", [v("brief-download")]))
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(call(prop(m, "calls"), "at", [v(-1.0)]), "id"),
                    prop(other, "id"),
                  ],
                )
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(call(prop(m, "calls"), "at", [v(-1.0)]), "ownerId"),
                    v("b"),
                  ],
                )
              })
              |> ignore
              fallthrough
            })
            @host.checked(() => call(m, "dispose", [])) |> ignore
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

///|
/// A mounted board can still be reading its on-disk evidence after one tick.
async fn await_owner(h : V) -> Unit {
  for _ in 0..<100 {
    if truthy(call(prop(h, "host"), "querySelector", [v("[data-brief-owner]")])) {
      return
    }
    ignore(wait(() => invoke(settle.val, [])))
  }
  fail("Timed out waiting for the delegation owner selector")
}
