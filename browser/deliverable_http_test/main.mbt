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
  string,
  number,
  same,
  combine,
  obj,
  merge,
  sequence,
  entries,
  then_value,
  default_value,
  optional_invoke,
  wait,
  promise,
  wrap_async,
  fallthrough,
  absent,
}

///|
let api_bindings : V = obj([])

///|
let repository : Ref[V] = Ref(undef())

///|
fn free_port() -> V {
  promise(() => {
    let server : V = @host.checked(() => {
      call(
        prop(prop(api_bindings, "dependency_3"), "default"),
        "createServer",
        [],
      )
    })
    wait(() => {
      make(global_value("Promise"), [
        v(fn(resolve : V, reject : V) -> V {
          call(server, "once", [v("error"), reject]) |> ignore
          call(server, "listen", [v(0), v("127.0.0.1"), resolve]) |> ignore
          undef()
        }),
      ])
    })
    |> ignore
    let port : V = @host.checked(() => prop(call(server, "address", []), "port"))
    wait(() => {
      make(global_value("Promise"), [
        v(fn(resolve : V) -> V { return call(server, "close", [resolve]) }),
      ])
    })
    |> ignore
    return port
  })
}

///|
fn start(data : V, port : V) -> V {
  promise(() => {
    let process : V = @host.checked(() => {
      invoke(prop(prop(api_bindings, "dependency_2"), "spawn"), [
        prop(prop(global_value("globalThis"), "process"), "execPath"),
        sequence([v("scripts/portfolio_host.mjs")]),
        obj([
          ("cwd", repository.val),
          (
            "env",
            merge([
              obj([]),
              prop(prop(global_value("globalThis"), "process"), "env"),
              obj([
                ("MOONPROJ_PORT", invoke(global_value("String"), [port])),
                ("MOONPROJ_PORTFOLIO_DATA", data),
                (
                  "MOONPROJ_DIST",
                  call(
                    prop(prop(api_bindings, "dependency_6"), "default"),
                    "join",
                    [repository.val, v("frontend/opc_public")],
                  ),
                ),
                ("MOONPROJ_EXECUTION_CONFIG", v("")),
              ]),
            ]),
          ),
          ("stdio", sequence([v("ignore"), v("pipe"), v("pipe")])),
        ]),
      ])
    })
    wait(() => {
      make(global_value("Promise"), [
        v(fn(resolve : V, reject : V) -> V {
          let mut output : V = v("")
          let timer : V = invoke(global_value("setTimeout"), [
            v(fn() -> V {
              call(process, "kill", []) |> ignore
              invoke(reject, [
                invoke(global_value("Error"), [
                  v("Host startup timed out: " + string(output)),
                ]),
              ])
              |> ignore
              undef()
            }),
            v(5000),
          ])
          call(prop(process, "stderr"), "on", [
            v("data"),
            v(fn(data : V) -> V {
              ({
                output = combine(output, data)
                output
              })
              |> ignore
              undef()
            }),
          ])
          |> ignore
          call(prop(process, "stdout"), "on", [
            v("data"),
            v(fn(data : V) -> V {
              ({
                output = combine(output, data)
                output
              })
              |> ignore
              if truthy(call(output, "includes", [v("MoonProj portfolio:")])) {
                invoke(global_value("clearTimeout"), [timer]) |> ignore
                invoke(resolve, []) |> ignore
              }
              undef()
            }),
          ])
          |> ignore
          call(process, "once", [
            v("exit"),
            v(fn(code : V) -> V {
              invoke(global_value("clearTimeout"), [timer]) |> ignore
              invoke(reject, [
                invoke(global_value("Error"), [
                  v("Host exited " + string(code) + ": " + string(output)),
                ]),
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
    return v(fn() -> V {
      promise(() => {
        let closed : V = @host.checked(() => {
          make(global_value("Promise"), [
            v(fn(resolve : V) -> V {
              return call(process, "once", [v("exit"), resolve])
            }),
          ])
        })
        @host.checked(() => call(process, "kill", [v("SIGTERM")])) |> ignore
        wait(() => closed) |> ignore
        undef()
      })
    })
  })
}

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  repository.val = call(
    prop(prop(api_bindings, "dependency_6"), "default"),
    "resolve",
    [prop(prop(api_bindings, "meta"), "dirname"), v("..")],
  )
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "source assignment HTTP journey: intake → specialists → explicit sources → saved scope → owner brief after restart",
    ),
    v(fn() -> V {
      promise(() => {
        let root : V = wait(() => {
          invoke(prop(prop(api_bindings, "dependency_4"), "mkdtemp"), [
            call(prop(prop(api_bindings, "dependency_6"), "default"), "join", [
              call(
                prop(prop(api_bindings, "dependency_5"), "default"),
                "tmpdir",
                [],
              ),
              v("moonproj-source-assignment-http-"),
            ]),
          ])
        })
        let port : V = wait(() => free_port())
        let origin : V = v("http://127.0.0.1:" + string(port))
        let mut stop : V = undef()
        let plan : V = @host.checked(() => {
          obj([
            ("contract_id", v("moonproj.project-plan-artifact.v1")),
            ("project", obj([("project_id", v("sources-http"))])),
            (
              "workflow",
              obj([("status", v("pending_review")), ("accepted", v(false))]),
            ),
            (
              "authority_effects",
              obj([
                ("spend_authorized", v(false)),
                ("accounting_posted", v(false)),
                ("payment_released", v(false)),
                ("contract_signed", v(false)),
                ("work_executed", v(false)),
              ]),
            ),
            (
              "owners",
              sequence([
                obj([("owner_id", v("writer")), ("display_name", v("Writer"))]),
                obj([
                  ("owner_id", v("reviewer")),
                  ("display_name", v("Reviewer")),
                ]),
              ]),
            ),
            (
              "tasks",
              call(sequence([v("draft"), v("review")]), "map", [
                v(fn(id : V, index : V) -> V {
                  return obj([
                    ("task_id", id),
                    ("name", id),
                    (
                      "owner_id",
                      if truthy(index) {
                        v("reviewer")
                      } else {
                        v("writer")
                      },
                    ),
                    (
                      "dependencies",
                      if truthy(index) {
                        sequence([v("draft")])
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
              call(sequence([v("draft"), v("review")]), "map", [
                v(fn(id : V) -> V {
                  return obj([
                    ("gate_id", id),
                    ("scope_type", v("task")),
                    ("scope_id", id),
                    ("criteria", sequence([combine(v("Check "), id)])),
                    ("required_evidence", sequence([combine(v("Result "), id)])),
                  ])
                }),
              ]),
            ),
          ])
        })
        let post : V = v(fn(action : V, body : V, arg_2 : V) -> V {
          let from_value : V = default_value(arg_2, () => origin)
          return invoke(global_value("fetch"), [
            v(string(origin) + "/api/deliverables/" + string(action)),
            obj([
              ("method", v("POST")),
              (
                "headers",
                obj([
                  ("Content-Type", v("application/json")),
                  ("Origin", from_value),
                ]),
              ),
              ("body", call(global_value("JSON"), "stringify", [body])),
            ]),
          ])
        })
        let source_bytes : V = @host.checked(() => {
          call(global_value("Buffer"), "from", [
            v("﻿Synthetic specialist source\r\n"),
          ])
        })
        let attempted = wrap_async(() => {
          ({
            stop = wait(() => {
              start(
                call(
                  prop(prop(api_bindings, "dependency_6"), "default"),
                  "join",
                  [root, v("data")],
                ),
                port,
              )
            })
            stop
          })
          |> ignore
          let input : V = @host.checked(() => {
            obj([
              (
                "planText",
                combine(
                  call(global_value("JSON"), "stringify", [plan]),
                  v("\r\n"),
                ),
              ),
              ("outcome", v("Source-backed brief")),
              ("workspaceRoot", root),
              ("modelSelector", v("moongate/model")),
              (
                "evidenceFiles",
                sequence([
                  obj([
                    ("name", v("facts.md")),
                    (
                      "content_base64",
                      call(source_bytes, "toString", [v("base64")]),
                    ),
                    ("task_ids", sequence([v("draft")])),
                  ]),
                ]),
              ),
            ])
          })
          let preview : V = wait(() => {
            call(invoke(post, [v("preview"), input]), "then", [
              v(fn(response : V) -> V { return call(response, "json", []) }),
            ])
          })
          let original : V = wait(() => {
            call(
              invoke(post, [
                v("create"),
                merge([
                  obj([]),
                  input,
                  obj([("previewDigest", prop(preview, "execution_digest"))]),
                ]),
              ]),
              "then",
              [v(fn(response : V) -> V { return call(response, "json", []) })],
            )
          })
          let delegated : V = wait(() => {
            call(
              invoke(post, [
                v("specialists"),
                obj([
                  ("id", prop(original, "id")),
                  ("taskId", v("draft")),
                  (
                    "specialists",
                    call(sequence([v("facts"), v("alternatives")]), "map", [
                      v(fn(task_id : V) -> V {
                        return obj([
                          ("task_id", task_id),
                          ("name", task_id),
                          ("owner_id", v("reviewer")),
                          (
                            "acceptance_criteria",
                            sequence([v("Verify sources")]),
                          ),
                          ("required_evidence", sequence([v("Notes")])),
                        ])
                      }),
                    ]),
                  ),
                ]),
              ]),
              "then",
              [v(fn(response : V) -> V { return call(response, "json", []) })],
            )
          })
          let artifact : V = prop(
            lookup(
              prop(prop(prop(delegated, "source"), "local_evidence"), "files"),
              v(0),
            ),
            "artifact_ref",
          )
          let request : V = obj([
            ("id", prop(delegated, "id")),
            ("executionDigest", prop(delegated, "execution_digest")),
            ("taskId", v("facts")),
            ("artifactRefs", sequence([artifact])),
            ("reason", v("Check original facts before integration")),
          ])
          for
            action in entries(
              sequence([v("source-assignment-preview"), v("source-assignment")]),
            ) {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                wait(() => {
                  invoke(post, [action, request, v("https://untrusted.example")])
                }),
                "status",
              ),
              v(403),
            ])
            |> ignore
          }
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("source-assignment-preview"),
                  merge([
                    obj([]),
                    request,
                    obj([("artifactRefs", sequence([v("/tmp/private")]))]),
                  ]),
                ])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("source-assignment-preview"),
                  merge([
                    obj([]),
                    request,
                    obj([("executionDigest", v("stale"))]),
                  ]),
                ])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          let proposed_response : V = wait(() => {
            invoke(post, [v("source-assignment-preview"), request])
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(proposed_response, "status"),
              v(200),
            ])
          })
          |> ignore
          let proposed : V = wait(() => call(proposed_response, "json", []))
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              prop(
                wait(() => {
                  call(
                    invoke(global_value("fetch"), [
                      v(string(origin) + "/api/deliverables"),
                    ]),
                    "then",
                    [
                      v(fn(response : V) -> V {
                        return call(response, "json", [])
                      }),
                    ],
                  )
                }),
                "deliverables",
              ),
              "length",
            ),
            v(2),
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => invoke(post, [v("source-assignment"), request])),
              "status",
            ),
            v(400),
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("source-assignment"),
                  merge([
                    obj([]),
                    request,
                    obj([
                      ("taskId", v("alternatives")),
                      ("previewDigest", prop(proposed, "execution_digest")),
                    ]),
                  ]),
                ])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          let saved : V = wait(() => {
            invoke(post, [
              v("source-assignment"),
              merge([
                obj([]),
                request,
                obj([("previewDigest", prop(proposed, "execution_digest"))]),
              ]),
            ])
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(saved, "status"),
              v(200),
            ])
          })
          |> ignore
          let child : V = wait(() => call(saved, "json", []))
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(child, "status"),
              v("awaiting_import"),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
              call(
                prop(
                  call(prop(prop(child, "graph"), "items"), "find", [
                    v(fn(item : V) -> V {
                      return v(same(prop(item, "work_item_id"), v("facts")))
                    }),
                  ]),
                  "input_artifacts",
                ),
                "includes",
                [artifact],
              ),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                prop(prop(child, "source"), "tasks"),
                prop(prop(delegated, "source"), "tasks"),
              ],
            )
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [v("prepare"), obj([("id", prop(child, "id"))])])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          let served : V = wait(() => {
            call(
              invoke(global_value("fetch"), [
                v(string(origin) + "/deliverable_panel.js"),
              ]),
              "then",
              [v(fn(response : V) -> V { return call(response, "text", []) })],
            )
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
              served,
              make(global_value("RegExp"), [
                v("Assign source evidence to a task"),
                v(""),
              ]),
            ])
          })
          |> ignore
          wait(() => invoke(stop, [])) |> ignore
          ({
            stop = wait(() => {
              start(
                call(
                  prop(prop(api_bindings, "dependency_6"), "default"),
                  "join",
                  [root, v("data")],
                ),
                port,
              )
            })
            stop
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                call(
                  invoke(post, [
                    v("source-assignment"),
                    merge([
                      obj([]),
                      request,
                      obj([
                        ("previewDigest", prop(proposed, "execution_digest")),
                      ]),
                    ]),
                  ]),
                  "then",
                  [
                    v(fn(response : V) -> V {
                      return call(response, "json", [])
                    }),
                  ],
                )
              }),
              "id",
            ),
            prop(child, "id"),
          ])
          |> ignore
          let boards : V = prop(
            wait(() => {
              call(
                invoke(global_value("fetch"), [
                  v(string(origin) + "/api/deliverables"),
                ]),
                "then",
                [v(fn(response : V) -> V { return call(response, "json", []) })],
              )
            }),
            "deliverables",
          )
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(boards, "length"),
              v(3),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                prop(
                  call(boards, "find", [
                    v(fn(board : V) -> V {
                      return v(same(prop(board, "id"), prop(delegated, "id")))
                    }),
                  ]),
                  "source",
                ),
                prop(delegated, "source"),
              ],
            )
          })
          |> ignore
          call(
            prop(prop(api_bindings, "dependency_1"), "default"),
            "deepEqual",
            [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_4"), "readFile"), [
                  call(
                    prop(prop(api_bindings, "dependency_6"), "default"),
                    "join",
                    [root, v("data/deliverables"), prop(child, "id"), artifact],
                  ),
                ])
              }),
              source_bytes,
            ],
          )
          |> ignore
          call(
            prop(prop(api_bindings, "dependency_1"), "default"),
            "deepEqual",
            [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_4"), "readFile"), [
                  call(
                    prop(prop(api_bindings, "dependency_6"), "default"),
                    "join",
                    [
                      root,
                      v("data/deliverables"),
                      prop(child, "id"),
                      v("source-plan.json"),
                    ],
                  ),
                ])
              }),
              call(global_value("Buffer"), "from", [prop(input, "planText")]),
            ],
          )
          |> ignore
          let brief : V = wait(() => {
            call(
              invoke(post, [
                v("delegation-brief"),
                obj([
                  ("id", prop(child, "id")),
                  ("executionDigest", prop(child, "execution_digest")),
                  ("ownerId", v("reviewer")),
                  ("includeSourceText", v(true)),
                ]),
              ]),
              "then",
              [v(fn(response : V) -> V { return call(response, "json", []) })],
            )
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
              prop(brief, "text"),
              make(global_value("RegExp"), [
                v("Source assignment history"),
                v(""),
              ]),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
              prop(brief, "text"),
              make(global_value("RegExp"), [
                v("Synthetic specialist source"),
                v(""),
              ]),
            ])
          })
          |> ignore
          let next : V = merge([
            obj([]),
            request,
            obj([
              ("id", prop(child, "id")),
              ("executionDigest", prop(child, "execution_digest")),
              ("taskId", v("alternatives")),
            ]),
          ])
          let next_preview : V = wait(() => {
            call(invoke(post, [v("source-assignment-preview"), next]), "then", [
              v(fn(response : V) -> V { return call(response, "json", []) }),
            ])
          })
          for
            ref_value in entries(
              sequence([
                v("runtime/prepare-intent.json"),
                v(
                  ".moonsuite/products/moonflow/runs/" +
                  string(prop(child, "id")) +
                  "/projection.json",
                ),
              ]),
            ) {
            let file : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_6"), "default"),
                "join",
                [root, v("data/deliverables"), prop(child, "id"), ref_value],
              )
            })
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_4"), "mkdir"), [
                call(
                  prop(prop(api_bindings, "dependency_6"), "default"),
                  "dirname",
                  [file],
                ),
                obj([("recursive", v(true))]),
              ])
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_4"), "writeFile"), [
                file,
                v("null\n"),
              ])
            })
            |> ignore
            for
              action in entries(
                sequence([
                  v("source-assignment-preview"),
                  v("source-assignment"),
                ]),
              ) {
              let blocked : V = wait(() => {
                invoke(post, [
                  action,
                  merge([
                    obj([]),
                    next,
                    obj([
                      ("previewDigest", prop(next_preview, "execution_digest")),
                    ]),
                  ]),
                ])
              })
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [prop(blocked, "status"), v(400)],
                )
              })
              |> ignore
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(wait(() => call(blocked, "json", [])), "error"),
                  make(global_value("RegExp"), [
                    v("pending native preparation"),
                    v(""),
                  ]),
                ],
              )
              |> ignore
            }
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_4"), "readdir"), [
                    call(
                      prop(prop(api_bindings, "dependency_6"), "default"),
                      "join",
                      [root, v("data/deliverables")],
                    ),
                  ])
                }),
                "length",
              ),
              v(3),
            ])
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_4"), "readFile"), [
                  file,
                  v("utf8"),
                ])
              }),
              v("null\n"),
            ])
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_4"), "rm"), [file])
            })
            |> ignore
          }
          fallthrough
        })
        if truthy(stop) {
          wait(() => invoke(stop, [])) |> ignore
        }
        wait(() => {
          invoke(prop(prop(api_bindings, "dependency_4"), "rm"), [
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
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "prerequisite HTTP preview/save/restart preserves exact source bytes and rejects stale/cyclic/cross-origin scope",
    ),
    v(fn() -> V {
      promise(() => {
        let root : V = wait(() => {
          invoke(prop(prop(api_bindings, "dependency_4"), "mkdtemp"), [
            call(prop(prop(api_bindings, "dependency_6"), "default"), "join", [
              call(
                prop(prop(api_bindings, "dependency_5"), "default"),
                "tmpdir",
                [],
              ),
              v("moonproj-prerequisites-http-"),
            ]),
          ])
        })
        let port : V = wait(() => free_port())
        let origin : V = v("http://127.0.0.1:" + string(port))
        let mut stop : V = undef()
        let tasks : V = sequence([
          v("research"),
          v("draft"),
          v("review"),
          v("facts"),
        ])
        let plan : V = @host.checked(() => {
          obj([
            ("contract_id", v("moonproj.project-plan-artifact.v1")),
            ("project", obj([("project_id", v("prerequisite-http"))])),
            (
              "workflow",
              obj([("status", v("pending_review")), ("accepted", v(false))]),
            ),
            (
              "authority_effects",
              obj([
                ("spend_authorized", v(false)),
                ("accounting_posted", v(false)),
                ("payment_released", v(false)),
                ("contract_signed", v(false)),
                ("work_executed", v(false)),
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
              call(tasks, "map", [
                v(fn(id : V, index : V) -> V {
                  return obj([
                    ("task_id", id),
                    ("name", id),
                    ("owner_id", v("writer")),
                    (
                      "dependencies",
                      if truthy(v(same(index, v(1)))) {
                        sequence([v("research")])
                      } else if truthy(v(same(index, v(2)))) {
                        sequence([v("draft")])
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
              call(tasks, "map", [
                v(fn(id : V) -> V {
                  return obj([
                    ("gate_id", id),
                    ("scope_type", v("task")),
                    ("scope_id", id),
                    ("criteria", sequence([combine(v("Check "), id)])),
                    ("required_evidence", sequence([combine(v("Result "), id)])),
                  ])
                }),
              ]),
            ),
          ])
        })
        let post : V = v(fn(action : V, body : V, arg_2 : V) -> V {
          let from_value : V = default_value(arg_2, () => origin)
          return invoke(global_value("fetch"), [
            v(string(origin) + "/api/deliverables/" + string(action)),
            obj([
              ("method", v("POST")),
              (
                "headers",
                obj([
                  ("Content-Type", v("application/json")),
                  ("Origin", from_value),
                ]),
              ),
              ("body", call(global_value("JSON"), "stringify", [body])),
            ]),
          ])
        })
        let source_bytes : V = @host.checked(() => {
          call(global_value("Buffer"), "from", [
            v("﻿Facts with original CRLF\r\n"),
          ])
        })
        let attempted = wrap_async(() => {
          ({
            stop = wait(() => {
              start(
                call(
                  prop(prop(api_bindings, "dependency_6"), "default"),
                  "join",
                  [root, v("data")],
                ),
                port,
              )
            })
            stop
          })
          |> ignore
          let input : V = @host.checked(() => {
            obj([
              (
                "planText",
                combine(
                  call(global_value("JSON"), "stringify", [plan]),
                  v("\r\n"),
                ),
              ),
              ("outcome", v("Fact-checked brief")),
              ("workspaceRoot", root),
              ("modelSelector", v("moongate/model")),
              (
                "evidenceFiles",
                sequence([
                  obj([
                    ("name", v("facts.md")),
                    (
                      "content_base64",
                      call(source_bytes, "toString", [v("base64")]),
                    ),
                    ("task_ids", sequence([v("draft"), v("facts")])),
                  ]),
                ]),
              ),
            ])
          })
          let initial : V = wait(() => {
            call(invoke(post, [v("preview"), input]), "then", [
              v(fn(response : V) -> V { return call(response, "json", []) }),
            ])
          })
          let parent : V = wait(() => {
            call(
              invoke(post, [
                v("create"),
                merge([
                  obj([]),
                  input,
                  obj([("previewDigest", prop(initial, "execution_digest"))]),
                ]),
              ]),
              "then",
              [v(fn(response : V) -> V { return call(response, "json", []) })],
            )
          })
          let request : V = obj([
            ("id", prop(parent, "id")),
            ("executionDigest", prop(parent, "execution_digest")),
            ("taskId", v("draft")),
            ("dependencies", sequence([v("facts")])),
            ("reason", v("Replace preliminary research with checked facts")),
          ])
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("prerequisites-preview"),
                  request,
                  v("https://untrusted.example"),
                ])
              }),
              "status",
            ),
            v(403),
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("prerequisites"),
                  request,
                  v("https://untrusted.example"),
                ])
              }),
              "status",
            ),
            v(403),
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("prerequisites-preview"),
                  merge([
                    obj([]),
                    request,
                    obj([("dependencies", sequence([v("review")]))]),
                  ]),
                ])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("prerequisites-preview"),
                  merge([
                    obj([]),
                    request,
                    obj([("executionDigest", v("sha256:stale"))]),
                  ]),
                ])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          let preview_response : V = wait(() => {
            invoke(post, [v("prerequisites-preview"), request])
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(preview_response, "status"),
              v(200),
            ])
          })
          |> ignore
          let preview : V = wait(() => call(preview_response, "json", []))
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              prop(
                wait(() => {
                  call(
                    invoke(global_value("fetch"), [
                      v(string(origin) + "/api/deliverables"),
                    ]),
                    "then",
                    [
                      v(fn(response : V) -> V {
                        return call(response, "json", [])
                      }),
                    ],
                  )
                }),
                "deliverables",
              ),
              "length",
            ),
            v(1),
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => invoke(post, [v("prerequisites"), request])),
              "status",
            ),
            v(400),
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("prerequisites"),
                  merge([
                    obj([]),
                    request,
                    obj([
                      ("dependencies", sequence([])),
                      ("previewDigest", prop(preview, "execution_digest")),
                    ]),
                  ]),
                ])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          let saved_response : V = wait(() => {
            invoke(post, [
              v("prerequisites"),
              merge([
                obj([]),
                request,
                obj([("previewDigest", prop(preview, "execution_digest"))]),
              ]),
            ])
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(saved_response, "status"),
              v(200),
            ])
          })
          |> ignore
          let child : V = wait(() => call(saved_response, "json", []))
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(child, "status"),
              v("awaiting_import"),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                call(prop(prop(child, "graph"), "items"), "map", [
                  v(fn(item : V) -> V { return prop(item, "depends_on") }),
                ]),
                sequence([
                  sequence([]),
                  sequence([v("facts")]),
                  sequence([v("draft")]),
                  sequence([]),
                ]),
              ],
            )
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [v("prepare"), obj([("id", prop(child, "id"))])])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          let panel : V = wait(() => {
            call(
              invoke(global_value("fetch"), [
                v(string(origin) + "/deliverable_panel.js"),
              ]),
              "then",
              [v(fn(response : V) -> V { return call(response, "text", []) })],
            )
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
              panel,
              make(global_value("RegExp"), [
                v("Revise task prerequisites"),
                v(""),
              ]),
            ])
          })
          |> ignore
          wait(() => invoke(stop, [])) |> ignore
          ({
            stop = wait(() => {
              start(
                call(
                  prop(prop(api_bindings, "dependency_6"), "default"),
                  "join",
                  [root, v("data")],
                ),
                port,
              )
            })
            stop
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                call(
                  invoke(post, [
                    v("prerequisites"),
                    merge([
                      obj([]),
                      request,
                      obj([("previewDigest", prop(preview, "execution_digest"))]),
                    ]),
                  ]),
                  "then",
                  [
                    v(fn(response : V) -> V {
                      return call(response, "json", [])
                    }),
                  ],
                )
              }),
              "id",
            ),
            prop(child, "id"),
          ])
          |> ignore
          let boards : V = prop(
            wait(() => {
              call(
                invoke(global_value("fetch"), [
                  v(string(origin) + "/api/deliverables"),
                ]),
                "then",
                [v(fn(response : V) -> V { return call(response, "json", []) })],
              )
            }),
            "deliverables",
          )
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(boards, "length"),
              v(2),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                prop(
                  call(boards, "find", [
                    v(fn(board : V) -> V {
                      return v(same(prop(board, "id"), prop(parent, "id")))
                    }),
                  ]),
                  "graph",
                ),
                prop(parent, "graph"),
              ],
            )
          })
          |> ignore
          let run : V = @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_6"), "default"), "join", [
              root,
              v("data/deliverables"),
            ])
          })
          call(
            prop(prop(api_bindings, "dependency_1"), "default"),
            "deepEqual",
            [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_4"), "readFile"), [
                  call(
                    prop(prop(api_bindings, "dependency_6"), "default"),
                    "join",
                    [run, prop(child, "id"), v("source-plan.json")],
                  ),
                ])
              }),
              call(global_value("Buffer"), "from", [prop(input, "planText")]),
            ],
          )
          |> ignore
          call(
            prop(prop(api_bindings, "dependency_1"), "default"),
            "deepEqual",
            [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_4"), "readFile"), [
                  call(
                    prop(prop(api_bindings, "dependency_6"), "default"),
                    "join",
                    [
                      run,
                      prop(child, "id"),
                      prop(
                        lookup(
                          prop(
                            prop(prop(child, "source"), "local_evidence"),
                            "files",
                          ),
                          v(0),
                        ),
                        "artifact_ref",
                      ),
                    ],
                  ),
                ])
              }),
              source_bytes,
            ],
          )
          |> ignore
          let brief : V = wait(() => {
            call(
              invoke(post, [
                v("delegation-brief"),
                obj([
                  ("id", prop(child, "id")),
                  ("executionDigest", prop(child, "execution_digest")),
                  ("ownerId", v("writer")),
                  ("includeSourceText", v(false)),
                ]),
              ]),
              "then",
              [v(fn(response : V) -> V { return call(response, "json", []) })],
            )
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
              prop(brief, "text"),
              make(global_value("RegExp"), [
                v("Prerequisite revision context"),
                v(""),
              ]),
            ])
          })
          |> ignore
          fallthrough
        })
        if truthy(stop) {
          wait(() => invoke(stop, [])) |> ignore
        }
        wait(() => {
          invoke(prop(prop(api_bindings, "dependency_4"), "rm"), [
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
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "operator HTTP route saves/reloads a local deliverable and refuses unavailable execution without inventing state",
    ),
    v(fn() -> V {
      promise(() => {
        let root : V = wait(() => {
          invoke(prop(prop(api_bindings, "dependency_4"), "mkdtemp"), [
            call(prop(prop(api_bindings, "dependency_6"), "default"), "join", [
              call(
                prop(prop(api_bindings, "dependency_5"), "default"),
                "tmpdir",
                [],
              ),
              v("moonproj-deliverable-http-"),
            ]),
          ])
        })
        let port : V = wait(() => free_port())
        let origin : V = v("http://127.0.0.1:" + string(port))
        let mut stop : V = undef()
        let plan : V = obj([
          ("contract_id", v("moonproj.project-plan-artifact.v1")),
          ("project", obj([("project_id", v("synthetic-http-project"))])),
          (
            "workflow",
            obj([("status", v("pending_review")), ("accepted", v(false))]),
          ),
          (
            "authority_effects",
            obj([
              ("spend_authorized", v(false)),
              ("accounting_posted", v(false)),
              ("payment_released", v(false)),
              ("contract_signed", v(false)),
              ("work_executed", v(false)),
            ]),
          ),
          (
            "owners",
            sequence([
              obj([
                ("owner_id", v("owner")),
                ("display_name", v("Fixture owner")),
              ]),
            ]),
          ),
          (
            "tasks",
            sequence([
              obj([
                ("task_id", v("draft")),
                ("name", v("Write a brief")),
                ("owner_id", v("owner")),
                ("milestone_id", v("m1")),
                ("dependencies", sequence([])),
                ("acceptance_gate_ids", sequence([v("g1")])),
              ]),
            ]),
          ),
          (
            "acceptance_gates",
            sequence([
              obj([
                ("gate_id", v("g1")),
                ("scope_type", v("task")),
                ("scope_id", v("draft")),
                ("criteria", sequence([v("Brief contains source notes")])),
                ("required_evidence", sequence([v("Brief text")])),
              ]),
            ]),
          ),
        ])
        let post : V = v(fn(action : V, body : V, arg_2 : V) -> V {
          let from_value : V = default_value(arg_2, () => origin)
          return invoke(global_value("fetch"), [
            v(string(origin) + "/api/deliverables/" + string(action)),
            obj([
              ("method", v("POST")),
              (
                "headers",
                obj([
                  ("Content-Type", v("application/json")),
                  ("Origin", from_value),
                ]),
              ),
              ("body", call(global_value("JSON"), "stringify", [body])),
            ]),
          ])
        })
        let attempted = wrap_async(() => {
          ({
            stop = wait(() => {
              start(
                call(
                  prop(prop(api_bindings, "dependency_6"), "default"),
                  "join",
                  [root, v("data")],
                ),
                port,
              )
            })
            stop
          })
          |> ignore
          let initial : V = wait(() => {
            call(
              invoke(global_value("fetch"), [
                v(string(origin) + "/api/deliverables"),
              ]),
              "then",
              [v(fn(r : V) -> V { return call(r, "json", []) })],
            )
          })
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [prop(initial, "deliverables"), sequence([])],
            )
          })
          |> ignore
          let payload : V = @host.checked(() => {
            obj([
              ("planText", call(global_value("JSON"), "stringify", [plan])),
              ("outcome", v("Synthetic HTTP rehearsal brief")),
              ("workspaceRoot", root),
              ("modelSelector", v("moongate/approved-model")),
            ])
          })
          let denied : V = wait(() => {
            invoke(post, [v("create"), payload, v("https://untrusted.example")])
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(denied, "status"),
              v(403),
            ])
          })
          |> ignore
          let created : V = wait(() => invoke(post, [v("create"), payload]))
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(created, "status"),
              v(200),
            ])
          })
          |> ignore
          let board : V = wait(() => call(created, "json", []))
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(board, "status"),
              v("awaiting_import"),
            ])
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                call(invoke(post, [v("create"), payload]), "then", [
                  v(fn(r : V) -> V { return call(r, "json", []) }),
                ])
              }),
              "id",
            ),
            prop(board, "id"),
          ])
          |> ignore
          let blocked : V = wait(() => {
            invoke(post, [v("prepare"), obj([("id", prop(board, "id"))])])
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(blocked, "status"),
              v(400),
            ])
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
            prop(wait(() => call(blocked, "json", [])), "error"),
            make(global_value("RegExp"), [v("deliverable_review_file"), v("")]),
          ])
          |> ignore
          let html : V = wait(() => {
            call(
              invoke(global_value("fetch"), [v(string(origin) + "/")]),
              "then",
              [v(fn(r : V) -> V { return call(r, "text", []) })],
            )
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
              html,
              make(global_value("RegExp"), [v("deliverable_panel.js"), v("")]),
            ])
          })
          |> ignore
          let script : V = wait(() => {
            call(
              invoke(global_value("fetch"), [
                v(string(origin) + "/deliverable_panel.js"),
              ]),
              "then",
              [v(fn(r : V) -> V { return call(r, "text", []) })],
            )
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
              script,
              make(global_value("RegExp"), [v("Delegate a deliverable"), v("")]),
            ])
          })
          |> ignore
          wait(() => invoke(stop, [])) |> ignore
          ({
            stop = wait(() => {
              start(
                call(
                  prop(prop(api_bindings, "dependency_6"), "default"),
                  "join",
                  [root, v("data")],
                ),
                port,
              )
            })
            stop
          })
          |> ignore
          let restored : V = wait(() => {
            call(
              invoke(global_value("fetch"), [
                v(string(origin) + "/api/deliverables"),
              ]),
              "then",
              [v(fn(r : V) -> V { return call(r, "json", []) })],
            )
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(prop(restored, "deliverables"), "length"),
              v(1),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(lookup(prop(restored, "deliverables"), v(0)), "id"),
              prop(board, "id"),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                lookup(
                  prop(lookup(prop(restored, "deliverables"), v(0)), "tasks"),
                  v(0),
                ),
                "status",
              ),
              v("not_imported"),
            ])
          })
          |> ignore
          fallthrough
        })
        if truthy(stop) {
          wait(() => invoke(stop, [])) |> ignore
        }
        wait(() => {
          invoke(prop(prop(api_bindings, "dependency_4"), "rm"), [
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
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "capacity HTTP proposal survives restart and binds explicit lane edges without rewriting the original",
    ),
    v(fn() -> V {
      promise(() => {
        let root : V = wait(() => {
          invoke(prop(prop(api_bindings, "dependency_4"), "mkdtemp"), [
            call(prop(prop(api_bindings, "dependency_6"), "default"), "join", [
              call(
                prop(prop(api_bindings, "dependency_5"), "default"),
                "tmpdir",
                [],
              ),
              v("moonproj-capacity-http-"),
            ]),
          ])
        })
        let port : V = wait(() => free_port())
        let origin : V = v("http://127.0.0.1:" + string(port))
        let mut stop : V = undef()
        let plan : V = @host.checked(() => {
          obj([
            ("contract_id", v("moonproj.project-plan-artifact.v1")),
            ("project", obj([("project_id", v("capacity-http-project"))])),
            (
              "workflow",
              obj([("status", v("pending_review")), ("accepted", v(false))]),
            ),
            (
              "authority_effects",
              obj([
                ("spend_authorized", v(false)),
                ("accounting_posted", v(false)),
                ("payment_released", v(false)),
                ("contract_signed", v(false)),
                ("work_executed", v(false)),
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
              call(sequence([v("first"), v("second"), v("third")]), "map", [
                v(fn(id : V) -> V {
                  return obj([
                    ("task_id", id),
                    ("name", id),
                    ("owner_id", v("writer")),
                    ("milestone_id", v("m1")),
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
                    ("criteria", sequence([v("Sources checked")])),
                    ("required_evidence", sequence([v("Source notes")])),
                  ])
                }),
              ]),
            ),
          ])
        })
        let post : V = v(fn(action : V, body : V, arg_2 : V) -> V {
          let from_value : V = default_value(arg_2, () => origin)
          return invoke(global_value("fetch"), [
            v(string(origin) + "/api/deliverables/" + string(action)),
            obj([
              ("method", v("POST")),
              (
                "headers",
                obj([
                  ("Content-Type", v("application/json")),
                  ("Origin", from_value),
                ]),
              ),
              ("body", call(global_value("JSON"), "stringify", [body])),
            ]),
          ])
        })
        let attempted = wrap_async(() => {
          ({
            stop = wait(() => {
              start(
                call(
                  prop(prop(api_bindings, "dependency_6"), "default"),
                  "join",
                  [root, v("data")],
                ),
                port,
              )
            })
            stop
          })
          |> ignore
          let created : V = wait(() => {
            invoke(post, [
              v("create"),
              obj([
                ("planText", call(global_value("JSON"), "stringify", [plan])),
                ("outcome", v("Three researched sections")),
                ("workspaceRoot", root),
                ("modelSelector", v("moongate/approved-model")),
              ]),
            ])
          })
          let original : V = wait(() => call(created, "json", []))
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(created, "status"),
              v(200),
            ])
          })
          |> ignore
          let payload : V = obj([
            ("id", prop(original, "id")),
            ("ownerLimits", obj([("writer", v(2))])),
          ])
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("capacity"),
                  payload,
                  v("https://untrusted.example"),
                ])
              }),
              "status",
            ),
            v(403),
          ])
          |> ignore
          let scoped : V = wait(() => invoke(post, [v("capacity"), payload]))
          let child : V = wait(() => call(scoped, "json", []))
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(scoped, "status"),
              v(200),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                call(prop(prop(child, "graph"), "items"), "map", [
                  v(fn(i : V) -> V { return prop(i, "depends_on") }),
                ]),
                sequence([sequence([]), sequence([]), sequence([v("first")])]),
              ],
            )
          })
          |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(prop(prop(child, "source"), "capacity"), "parent_id"),
              prop(original, "id"),
            ])
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                call(invoke(post, [v("capacity"), payload]), "then", [
                  v(fn(r : V) -> V { return call(r, "json", []) }),
                ])
              }),
              "id",
            ),
            prop(child, "id"),
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [v("prepare"), obj([("id", prop(child, "id"))])])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          wait(() => invoke(stop, [])) |> ignore
          ({
            stop = wait(() => {
              start(
                call(
                  prop(prop(api_bindings, "dependency_6"), "default"),
                  "join",
                  [root, v("data")],
                ),
                port,
              )
            })
            stop
          })
          |> ignore
          let restored : V = wait(() => {
            call(
              invoke(global_value("fetch"), [
                v(string(origin) + "/api/deliverables"),
              ]),
              "then",
              [v(fn(r : V) -> V { return call(r, "json", []) })],
            )
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(prop(restored, "deliverables"), "length"),
              v(2),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                call(
                  prop(
                    prop(
                      call(prop(restored, "deliverables"), "find", [
                        v(fn(b : V) -> V {
                          return v(same(prop(b, "id"), prop(original, "id")))
                        }),
                      ]),
                      "graph",
                    ),
                    "items",
                  ),
                  "map",
                  [v(fn(i : V) -> V { return prop(i, "depends_on") })],
                ),
                sequence([sequence([]), sequence([]), sequence([])]),
              ],
            )
          })
          |> ignore
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                call(
                  prop(
                    prop(
                      call(prop(restored, "deliverables"), "find", [
                        v(fn(b : V) -> V {
                          return v(same(prop(b, "id"), prop(child, "id")))
                        }),
                      ]),
                      "graph",
                    ),
                    "items",
                  ),
                  "map",
                  [v(fn(i : V) -> V { return prop(i, "depends_on") })],
                ),
                sequence([sequence([]), sequence([]), sequence([v("first")])]),
              ],
            )
          })
          |> ignore
          fallthrough
        })
        if truthy(stop) {
          wait(() => invoke(stop, [])) |> ignore
        }
        wait(() => {
          invoke(prop(prop(api_bindings, "dependency_4"), "rm"), [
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
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "specialist HTTP proposals restart durably and preserve original plan bytes and scope",
    ),
    v(fn() -> V {
      promise(() => {
        let root : V = wait(() => {
          invoke(prop(prop(api_bindings, "dependency_4"), "mkdtemp"), [
            call(prop(prop(api_bindings, "dependency_6"), "default"), "join", [
              call(
                prop(prop(api_bindings, "dependency_5"), "default"),
                "tmpdir",
                [],
              ),
              v("moonproj-specialists-http-"),
            ]),
          ])
        })
        let port : V = wait(() => free_port())
        let origin : V = v("http://127.0.0.1:" + string(port))
        let mut stop : V = undef()
        let plan : V = obj([
          ("contract_id", v("moonproj.project-plan-artifact.v1")),
          ("project", obj([("project_id", v("specialists-http"))])),
          (
            "workflow",
            obj([("status", v("pending_review")), ("accepted", v(false))]),
          ),
          (
            "authority_effects",
            obj([
              ("spend_authorized", v(false)),
              ("accounting_posted", v(false)),
              ("payment_released", v(false)),
              ("contract_signed", v(false)),
              ("work_executed", v(false)),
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
            sequence([
              obj([
                ("task_id", v("brief")),
                ("name", v("Integrate brief")),
                ("owner_id", v("writer")),
                ("milestone_id", v("m1")),
                ("dependencies", sequence([])),
                ("acceptance_gate_ids", sequence([v("g1")])),
              ]),
            ]),
          ),
          (
            "acceptance_gates",
            sequence([
              obj([
                ("gate_id", v("g1")),
                ("scope_type", v("task")),
                ("scope_id", v("brief")),
                ("criteria", sequence([v("Compare verified sources")])),
                ("required_evidence", sequence([v("Final brief")])),
              ]),
            ]),
          ),
        ])
        let specs : V = @host.checked(() => {
          call(sequence([v("facts"), v("alternatives")]), "map", [
            v(fn(id : V) -> V {
              return obj([
                ("task_id", id),
                ("name", id),
                ("owner_id", v("writer")),
                ("acceptance_criteria", sequence([v("Inspect sources")])),
                ("required_evidence", sequence([v("Source notes")])),
              ])
            }),
          ])
        })
        let post : V = v(fn(action : V, body : V, arg_2 : V) -> V {
          let from_value : V = default_value(arg_2, () => origin)
          return invoke(global_value("fetch"), [
            v(string(origin) + "/api/deliverables/" + string(action)),
            obj([
              ("method", v("POST")),
              (
                "headers",
                obj([
                  ("Content-Type", v("application/json")),
                  ("Origin", from_value),
                ]),
              ),
              ("body", call(global_value("JSON"), "stringify", [body])),
            ]),
          ])
        })
        let attempted = wrap_async(() => {
          ({
            stop = wait(() => {
              start(
                call(
                  prop(prop(api_bindings, "dependency_6"), "default"),
                  "join",
                  [root, v("data")],
                ),
                port,
              )
            })
            stop
          })
          |> ignore
          let original : V = wait(() => {
            call(
              invoke(post, [
                v("create"),
                obj([
                  ("planText", call(global_value("JSON"), "stringify", [plan])),
                  ("outcome", v("Reviewed comparison brief")),
                  ("workspaceRoot", root),
                  ("modelSelector", v("moongate/approved-model")),
                ]),
              ]),
              "then",
              [v(fn(r : V) -> V { return call(r, "json", []) })],
            )
          })
          let payload : V = obj([
            ("id", prop(original, "id")),
            ("taskId", v("brief")),
            ("specialists", specs),
          ])
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("specialists"),
                  payload,
                  v("https://untrusted.example"),
                ])
              }),
              "status",
            ),
            v(403),
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("specialists"),
                  merge([obj([]), payload, obj([("specialists", sequence([]))])]),
                ])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          let response : V = wait(() => {
            invoke(post, [v("specialists"), payload])
          })
          let child : V = wait(() => call(response, "json", []))
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(response, "status"),
              v(200),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                call(prop(prop(child, "graph"), "items"), "map", [
                  v(fn(i : V) -> V { return prop(i, "depends_on") }),
                ]),
                sequence([
                  sequence([]),
                  sequence([]),
                  sequence([v("facts"), v("alternatives")]),
                ]),
              ],
            )
          })
          |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                prop(prop(child, "source"), "specialists"),
                "integration_task_id",
              ),
              v("brief"),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(child, "status"),
              v("awaiting_import"),
            ])
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [v("prepare"), obj([("id", prop(child, "id"))])])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          let script : V = wait(() => {
            call(
              invoke(global_value("fetch"), [
                v(string(origin) + "/deliverable_panel.js"),
              ]),
              "then",
              [v(fn(r : V) -> V { return call(r, "text", []) })],
            )
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
              script,
              make(global_value("RegExp"), [
                v("Create specialist delegation"),
                v(""),
              ]),
            ])
          })
          |> ignore
          wait(() => invoke(stop, [])) |> ignore
          ({
            stop = wait(() => {
              start(
                call(
                  prop(prop(api_bindings, "dependency_6"), "default"),
                  "join",
                  [root, v("data")],
                ),
                port,
              )
            })
            stop
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                call(invoke(post, [v("specialists"), payload]), "then", [
                  v(fn(r : V) -> V { return call(r, "json", []) }),
                ])
              }),
              "id",
            ),
            prop(child, "id"),
          ])
          |> ignore
          let boards : V = prop(
            wait(() => {
              call(
                invoke(global_value("fetch"), [
                  v(string(origin) + "/api/deliverables"),
                ]),
                "then",
                [v(fn(r : V) -> V { return call(r, "json", []) })],
              )
            }),
            "deliverables",
          )
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(boards, "length"),
              v(2),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                prop(
                  call(boards, "find", [
                    v(fn(b : V) -> V {
                      return v(same(prop(b, "id"), prop(original, "id")))
                    }),
                  ]),
                  "graph",
                ),
                prop(original, "graph"),
              ],
            )
          })
          |> ignore
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                prop(
                  call(boards, "find", [
                    v(fn(b : V) -> V {
                      return v(same(prop(b, "id"), prop(child, "id")))
                    }),
                  ]),
                  "source",
                ),
                prop(child, "source"),
              ],
            )
          })
          |> ignore
          fallthrough
        })
        if truthy(stop) {
          wait(() => invoke(stop, [])) |> ignore
        }
        wait(() => {
          invoke(prop(prop(api_bindings, "dependency_4"), "rm"), [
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
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R592 delegated capacity HTTP composition survives restart and preserves both parent scopes",
    ),
    v(fn() -> V {
      promise(() => {
        let root : V = wait(() => {
          invoke(prop(prop(api_bindings, "dependency_4"), "mkdtemp"), [
            call(prop(prop(api_bindings, "dependency_6"), "default"), "join", [
              call(
                prop(prop(api_bindings, "dependency_5"), "default"),
                "tmpdir",
                [],
              ),
              v("moonproj-delegated-capacity-http-"),
            ]),
          ])
        })
        let data : V = @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_6"), "default"), "join", [
            root,
            v("data"),
          ])
        })
        let port : V = wait(() => free_port())
        let origin : V = v("http://127.0.0.1:" + string(port))
        let mut stop : V = undef()
        let plan : V = obj([
          ("contract_id", v("moonproj.project-plan-artifact.v1")),
          ("project", obj([("project_id", v("delegated-capacity-http"))])),
          (
            "workflow",
            obj([("status", v("pending_review")), ("accepted", v(false))]),
          ),
          (
            "authority_effects",
            obj([
              ("spend_authorized", v(false)),
              ("accounting_posted", v(false)),
              ("payment_released", v(false)),
              ("contract_signed", v(false)),
              ("work_executed", v(false)),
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
            sequence([
              obj([
                ("task_id", v("brief")),
                ("name", v("Integrate brief")),
                ("owner_id", v("writer")),
                ("milestone_id", v("m1")),
                ("dependencies", sequence([])),
                ("acceptance_gate_ids", sequence([v("g1")])),
              ]),
            ]),
          ),
          (
            "acceptance_gates",
            sequence([
              obj([
                ("gate_id", v("g1")),
                ("scope_type", v("task")),
                ("scope_id", v("brief")),
                ("criteria", sequence([v("Compare verified sources")])),
                ("required_evidence", sequence([v("Final brief")])),
              ]),
            ]),
          ),
        ])
        let plan_text : V = @host.checked(() => {
          combine(
            call(global_value("JSON"), "stringify", [plan, absent, v(3)]),
            v("\n"),
          )
        })
        let specs : V = @host.checked(() => {
          call(sequence([v("facts"), v("alternatives"), v("costs")]), "map", [
            v(fn(id : V) -> V {
              return obj([
                ("task_id", id),
                ("name", id),
                ("owner_id", v("writer")),
                ("acceptance_criteria", sequence([v("Review " + string(id))])),
                ("required_evidence", sequence([v(string(id) + " notes")])),
              ])
            }),
          ])
        })
        let post : V = v(fn(action : V, body : V, arg_2 : V) -> V {
          let from_value : V = default_value(arg_2, () => origin)
          return invoke(global_value("fetch"), [
            v(string(origin) + "/api/deliverables/" + string(action)),
            obj([
              ("method", v("POST")),
              (
                "headers",
                obj([
                  ("Content-Type", v("application/json")),
                  ("Origin", from_value),
                ]),
              ),
              ("body", call(global_value("JSON"), "stringify", [body])),
            ]),
          ])
        })
        let bytes : V = v(fn(id : V, name : V) -> V {
          return invoke(prop(prop(api_bindings, "dependency_4"), "readFile"), [
            call(prop(prop(api_bindings, "dependency_6"), "default"), "join", [
              data,
              v("deliverables"),
              id,
              name,
            ]),
            v("utf8"),
          ])
        })
        let attempted = wrap_async(() => {
          ({
            stop = wait(() => start(data, port))
            stop
          })
          |> ignore
          let created : V = wait(() => {
            invoke(post, [
              v("create"),
              obj([
                ("planText", plan_text),
                ("outcome", v("Capacity-planned comparison")),
                ("workspaceRoot", root),
                ("modelSelector", v("moongate/approved-model")),
              ]),
            ])
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(created, "status"),
              v(200),
            ])
          })
          |> ignore
          let original : V = wait(() => call(created, "json", []))
          let split : V = wait(() => {
            invoke(post, [
              v("specialists"),
              obj([
                ("id", prop(original, "id")),
                ("taskId", v("brief")),
                ("specialists", specs),
              ]),
            ])
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(split, "status"),
              v(200),
            ])
          })
          |> ignore
          let delegated : V = wait(() => call(split, "json", []))
          let original_bytes : V = wait(() => {
            invoke(bytes, [prop(original, "id"), v("handoff.json")])
          })
          let delegated_bytes : V = wait(() => {
            invoke(bytes, [prop(delegated, "id"), v("handoff.json")])
          })
          let payload : V = obj([
            ("id", prop(delegated, "id")),
            ("ownerLimits", obj([("writer", v(1))])),
          ])
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("capacity"),
                  payload,
                  v("https://untrusted.example"),
                ])
              }),
              "status",
            ),
            v(403),
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("capacity"),
                  merge([
                    obj([]),
                    payload,
                    obj([("ownerLimits", obj([("writer", v(0))]))]),
                  ]),
                ])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("capacity"),
                  merge([
                    obj([]),
                    payload,
                    obj([("ownerLimits", obj([("writer", v(100))]))]),
                  ]),
                ])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          let response : V = wait(() => invoke(post, [v("capacity"), payload]))
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(response, "status"),
              v(200),
            ])
          })
          |> ignore
          let scoped : V = wait(() => call(response, "json", []))
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(scoped, "status"),
              v("awaiting_import"),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
              call(prop(scoped, "tasks"), "every", [
                v(fn(task : V) -> V {
                  return v(!truthy(prop(task, "dispatchable")))
                }),
              ]),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                call(prop(prop(scoped, "graph"), "items"), "map", [
                  v(fn(i : V) -> V { return prop(i, "depends_on") }),
                ]),
                sequence([
                  sequence([]),
                  sequence([v("facts")]),
                  sequence([v("alternatives")]),
                  sequence([v("facts"), v("alternatives"), v("costs")]),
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
                prop(prop(scoped, "source"), "specialists"),
                prop(prop(delegated, "source"), "specialists"),
              ],
            )
          })
          |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(prop(prop(scoped, "source"), "capacity"), "parent_id"),
              prop(delegated, "id"),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                prop(prop(scoped, "source"), "capacity"),
                "parent_execution_digest",
              ),
              prop(delegated, "execution_digest"),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                prop(
                  call(prop(scoped, "tasks"), "find", [
                    v(fn(t : V) -> V {
                      return v(same(prop(t, "task_id"), v("brief")))
                    }),
                  ]),
                  "acceptance_criteria",
                ),
                sequence([v("Compare verified sources")]),
              ],
            )
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            wait(() => {
              invoke(bytes, [prop(scoped, "id"), v("source-plan.json")])
            }),
            plan_text,
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [v("prepare"), obj([("id", prop(scoped, "id"))])])
              }),
              "status",
            ),
            v(400),
            v("no configured execution is invented"),
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("capacity"),
                  merge([obj([]), payload, obj([("id", prop(scoped, "id"))])]),
                ])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          let two_lanes_response : V = wait(() => {
            invoke(post, [
              v("capacity"),
              merge([
                obj([]),
                payload,
                obj([("ownerLimits", obj([("writer", v(2))]))]),
              ]),
            ])
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(two_lanes_response, "status"),
              v(200),
            ])
          })
          |> ignore
          let two_lanes : V = wait(() => call(two_lanes_response, "json", []))
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "notEqual",
              [prop(two_lanes, "id"), prop(scoped, "id")],
            )
          })
          |> ignore
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                call(prop(prop(two_lanes, "graph"), "items"), "map", [
                  v(fn(i : V) -> V { return prop(i, "depends_on") }),
                ]),
                sequence([
                  sequence([]),
                  sequence([]),
                  sequence([v("facts")]),
                  sequence([v("facts"), v("alternatives"), v("costs")]),
                ]),
              ],
            )
          })
          |> ignore
          wait(() => invoke(stop, [])) |> ignore
          ({
            stop = wait(() => start(data, port))
            stop
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                call(invoke(post, [v("capacity"), payload]), "then", [
                  v(fn(r : V) -> V { return call(r, "json", []) }),
                ])
              }),
              "id",
            ),
            prop(scoped, "id"),
          ])
          |> ignore
          let boards : V = prop(
            wait(() => {
              call(
                invoke(global_value("fetch"), [
                  v(string(origin) + "/api/deliverables"),
                ]),
                "then",
                [v(fn(r : V) -> V { return call(r, "json", []) })],
              )
            }),
            "deliverables",
          )
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(boards, "length"),
              v(4),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                prop(
                  call(boards, "find", [
                    v(fn(b : V) -> V {
                      return v(same(prop(b, "id"), prop(scoped, "id")))
                    }),
                  ]),
                  "source",
                ),
                prop(scoped, "source"),
              ],
            )
          })
          |> ignore
          for parent in entries(sequence([original, delegated])) {
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(boards, "find", [
                      v(fn(b : V) -> V {
                        return v(same(prop(b, "id"), prop(parent, "id")))
                      }),
                    ]),
                    "status",
                  ),
                  v("awaiting_import"),
                ],
              )
            })
            |> ignore
          }
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            wait(() => invoke(bytes, [prop(original, "id"), v("handoff.json")])),
            original_bytes,
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            wait(() => invoke(bytes, [prop(delegated, "id"), v("handoff.json")])),
            delegated_bytes,
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            wait(() => {
              invoke(bytes, [prop(original, "id"), v("source-plan.json")])
            }),
            plan_text,
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            wait(() => {
              invoke(bytes, [prop(delegated, "id"), v("source-plan.json")])
            }),
            plan_text,
          ])
          |> ignore
          fallthrough
        })
        if truthy(stop) {
          wait(() => invoke(stop, [])) |> ignore
        }
        wait(() => {
          invoke(prop(prop(api_bindings, "dependency_4"), "rm"), [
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
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R606 HTTP evidence preview/save/restart/inspection is exact and rejects stale scope and undeclared reads",
    ),
    v(fn() -> V {
      promise(() => {
        let root : V = wait(() => {
          invoke(prop(prop(api_bindings, "dependency_4"), "mkdtemp"), [
            call(prop(prop(api_bindings, "dependency_6"), "default"), "join", [
              call(
                prop(prop(api_bindings, "dependency_5"), "default"),
                "tmpdir",
                [],
              ),
              v("moonproj-evidence-http-"),
            ]),
          ])
        })
        let data : V = @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_6"), "default"), "join", [
            root,
            v("data"),
          ])
        })
        let port : V = wait(() => free_port())
        let origin : V = v("http://127.0.0.1:" + string(port))
        let mut stop : V = undef()
        let plan : V = @host.checked(() => {
          obj([
            ("contract_id", v("moonproj.project-plan-artifact.v1")),
            ("project", obj([("project_id", v("evidence-http"))])),
            (
              "workflow",
              obj([("status", v("pending_review")), ("accepted", v(false))]),
            ),
            (
              "authority_effects",
              obj([
                ("spend_authorized", v(false)),
                ("accounting_posted", v(false)),
                ("payment_released", v(false)),
                ("contract_signed", v(false)),
                ("work_executed", v(false)),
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
              call(sequence([v("facts"), v("brief")]), "map", [
                v(fn(id : V) -> V {
                  return obj([
                    ("task_id", id),
                    ("name", id),
                    ("owner_id", v("writer")),
                    ("dependencies", sequence([])),
                    ("acceptance_gate_ids", sequence([id])),
                  ])
                }),
              ]),
            ),
            (
              "acceptance_gates",
              call(sequence([v("facts"), v("brief")]), "map", [
                v(fn(id : V) -> V {
                  return obj([
                    ("gate_id", id),
                    ("scope_type", v("task")),
                    ("scope_id", id),
                    ("criteria", sequence([v("Inspect sources")])),
                    ("required_evidence", sequence([v("Source notes")])),
                  ])
                }),
              ]),
            ),
          ])
        })
        let post : V = v(fn(action : V, body : V, arg_2 : V) -> V {
          let from_value : V = default_value(arg_2, () => origin)
          return invoke(global_value("fetch"), [
            v(string(origin) + "/api/deliverables/" + string(action)),
            obj([
              ("method", v("POST")),
              (
                "headers",
                obj([
                  ("Content-Type", v("application/json")),
                  ("Origin", from_value),
                ]),
              ),
              ("body", call(global_value("JSON"), "stringify", [body])),
            ]),
          ])
        })
        let text : V = v("﻿{\"original\": \"雪\"}\r\n")
        let plan_text : V = @host.checked(() => {
          combine(
            call(global_value("JSON"), "stringify", [plan, absent, v(3)]),
            v("\n"),
          )
        })
        let payload : V = @host.checked(() => {
          obj([
            ("planText", plan_text),
            ("outcome", v("Source-backed brief")),
            ("workspaceRoot", root),
            ("modelSelector", v("moongate/approved-model")),
            (
              "evidenceFiles",
              sequence([
                obj([
                  ("name", v("facts.json")),
                  (
                    "content_base64",
                    call(
                      call(global_value("Buffer"), "from", [text]),
                      "toString",
                      [v("base64")],
                    ),
                  ),
                  ("task_ids", sequence([v("facts")])),
                ]),
              ]),
            ),
          ])
        })
        let attempted = wrap_async(() => {
          ({
            stop = wait(() => start(data, port))
            stop
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("preview"),
                  payload,
                  v("https://untrusted.example"),
                ])
              }),
              "status",
            ),
            v(403),
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(wait(() => invoke(post, [v("create"), payload])), "status"),
            v(400),
          ])
          |> ignore
          let preview_response : V = wait(() => {
            invoke(post, [v("preview"), payload])
          })
          let preview : V = wait(() => call(preview_response, "json", []))
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(preview_response, "status"),
              v(200),
            ])
          })
          |> ignore
          call(
            prop(prop(api_bindings, "dependency_1"), "default"),
            "deepEqual",
            [
              prop(
                wait(() => {
                  call(
                    invoke(global_value("fetch"), [
                      v(string(origin) + "/api/deliverables"),
                    ]),
                    "then",
                    [v(fn(r : V) -> V { return call(r, "json", []) })],
                  )
                }),
                "deliverables",
              ),
              sequence([]),
            ],
          )
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("create"),
                  merge([
                    obj([]),
                    payload,
                    obj([
                      ("outcome", v("Changed")),
                      ("previewDigest", prop(preview, "execution_digest")),
                    ]),
                  ]),
                ])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("preview"),
                  merge([
                    obj([]),
                    payload,
                    obj([
                      (
                        "evidenceFiles",
                        sequence([
                          merge([
                            obj([]),
                            lookup(prop(payload, "evidenceFiles"), v(0)),
                            obj([("path", v("/etc/passwd"))]),
                          ]),
                        ]),
                      ),
                    ]),
                  ]),
                ])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          let response : V = wait(() => {
            invoke(post, [
              v("create"),
              merge([
                obj([]),
                payload,
                obj([("previewDigest", prop(preview, "execution_digest"))]),
              ]),
            ])
          })
          let board : V = wait(() => call(response, "json", []))
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(response, "status"),
              v(200),
            ])
          })
          |> ignore
          let artifact_ref : V = prop(
            lookup(
              prop(prop(prop(board, "source"), "local_evidence"), "files"),
              v(0),
            ),
            "artifact_ref",
          )
          call(
            prop(prop(api_bindings, "dependency_1"), "default"),
            "deepEqual",
            [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_4"), "readFile"), [
                  call(
                    prop(prop(api_bindings, "dependency_6"), "default"),
                    "join",
                    [data, v("deliverables"), prop(board, "id"), artifact_ref],
                  ),
                ])
              }),
              call(global_value("Buffer"), "from", [text]),
            ],
          )
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_4"), "readFile"), [
                call(
                  prop(prop(api_bindings, "dependency_6"), "default"),
                  "join",
                  [
                    data,
                    v("deliverables"),
                    prop(board, "id"),
                    v("source-plan.json"),
                  ],
                ),
                v("utf8"),
              ])
            }),
            plan_text,
          ])
          |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
              call(
                prop(
                  lookup(prop(prop(board, "graph"), "items"), v(0)),
                  "input_artifacts",
                ),
                "includes",
                [artifact_ref],
              ),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
              v(
                !truthy(
                  call(
                    prop(
                      lookup(prop(prop(board, "graph"), "items"), v(1)),
                      "input_artifacts",
                    ),
                    "includes",
                    [artifact_ref],
                  ),
                ),
              ),
            ])
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("inspect-evidence"),
                  obj([("id", prop(board, "id")), ("artifactRef", artifact_ref)]),
                  v("https://untrusted.example"),
                ])
              }),
              "status",
            ),
            v(403),
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("inspect-evidence"),
                  obj([
                    ("id", prop(board, "id")),
                    ("artifactRef", v("../../etc/passwd")),
                  ]),
                ])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [v("prepare"), obj([("id", prop(board, "id"))])])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          wait(() => invoke(stop, [])) |> ignore
          ({
            stop = wait(() => start(data, port))
            stop
          })
          |> ignore
          let restored : V = prop(
            wait(() => {
              call(
                invoke(global_value("fetch"), [
                  v(string(origin) + "/api/deliverables"),
                ]),
                "then",
                [v(fn(r : V) -> V { return call(r, "json", []) })],
              )
            }),
            "deliverables",
          )
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(restored, "length"),
              v(1),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [prop(lookup(restored, v(0)), "source"), prop(board, "source")],
            )
          })
          |> ignore
          let inspected : V = wait(() => {
            invoke(post, [
              v("inspect-evidence"),
              obj([("id", prop(board, "id")), ("artifactRef", artifact_ref)]),
            ])
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(inspected, "status"),
              v(200),
            ])
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              prop(wait(() => call(inspected, "json", [])), "evidence"),
              "text",
            ),
            text,
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                call(
                  invoke(post, [
                    v("create"),
                    merge([
                      obj([]),
                      payload,
                      obj([("previewDigest", prop(preview, "execution_digest"))]),
                    ]),
                  ]),
                  "then",
                  [v(fn(r : V) -> V { return call(r, "json", []) })],
                )
              }),
              "id",
            ),
            prop(board, "id"),
          ])
          |> ignore
          let script : V = wait(() => {
            call(
              invoke(global_value("fetch"), [
                v(string(origin) + "/deliverable_panel.js"),
              ]),
              "then",
              [v(fn(r : V) -> V { return call(r, "text", []) })],
            )
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
              script,
              make(global_value("RegExp"), [v("data-evidence-files"), v("")]),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
              script,
              make(global_value("RegExp"), [
                v("Preview complete source\\/task mapping"),
                v(""),
              ]),
            ])
          })
          |> ignore
          fallthrough
        })
        if truthy(stop) {
          wait(() => invoke(stop, [])) |> ignore
        }
        wait(() => {
          invoke(prop(prop(api_bindings, "dependency_4"), "rm"), [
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
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R611 mounted task acceptance uses real HTTP preview/save, survives restart and cannot bypass changed preview or native review",
    ),
    v(fn() -> V {
      promise(() => {
        let group_29779 : V = wait(() => {
          invoke(prop(api_bindings, "load_0"), [])
        })
        let mount_deliverable_panel : V = prop(
          group_29779, "mountDeliverablePanel",
        )
        let group_29876 : V = wait(() => {
          invoke(prop(api_bindings, "load_1"), [])
        })
        let harness : V = prop(group_29876, "harness")
        let root : V = wait(() => {
          invoke(prop(prop(api_bindings, "dependency_4"), "mkdtemp"), [
            call(prop(prop(api_bindings, "dependency_6"), "default"), "join", [
              call(
                prop(prop(api_bindings, "dependency_5"), "default"),
                "tmpdir",
                [],
              ),
              v("moonproj-acceptance-http-"),
            ]),
          ])
        })
        let data : V = @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_6"), "default"), "join", [
            root,
            v("data"),
          ])
        })
        let port : V = wait(() => free_port())
        let origin : V = v("http://127.0.0.1:" + string(port))
        let mut stop : V = undef()
        let mut dispose : V = undef()
        let plan : V = @host.checked(() => {
          obj([
            ("contract_id", v("moonproj.project-plan-artifact.v1")),
            ("project", obj([("project_id", v("acceptance-http"))])),
            (
              "workflow",
              obj([("status", v("pending_review")), ("accepted", v(false))]),
            ),
            (
              "authority_effects",
              obj([
                ("spend_authorized", v(false)),
                ("accounting_posted", v(false)),
                ("payment_released", v(false)),
                ("contract_signed", v(false)),
                ("work_executed", v(false)),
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
              call(sequence([v("first"), v("second")]), "map", [
                v(fn(task_id : V, i : V) -> V {
                  return obj([
                    ("task_id", task_id),
                    ("name", v("Same visible name")),
                    ("owner_id", v("writer")),
                    ("milestone_id", v("m")),
                    (
                      "dependencies",
                      if truthy(i) {
                        sequence([v("first")])
                      } else {
                        sequence([])
                      },
                    ),
                    ("acceptance_gate_ids", sequence([v("g")])),
                  ])
                }),
              ]),
            ),
            (
              "acceptance_gates",
              sequence([
                obj([
                  ("gate_id", v("g")),
                  ("scope_type", v("milestone")),
                  ("scope_id", v("m")),
                  ("criteria", sequence([v("Deliver complete milestone")])),
                  ("required_evidence", sequence([v("Milestone evidence")])),
                ]),
              ]),
            ),
          ])
        })
        let post : V = v(fn(action : V, body : V) -> V {
          return invoke(global_value("fetch"), [
            v(string(origin) + "/api/deliverables/" + string(action)),
            obj([
              ("method", v("POST")),
              (
                "headers",
                obj([
                  ("Content-Type", v("application/json")),
                  ("Origin", origin),
                ]),
              ),
              ("body", call(global_value("JSON"), "stringify", [body])),
            ]),
          ])
        })
        let mut last_request : V = undef()
        let fetcher : V = v(fn(url : V, options : V) -> V {
          if truthy(options) {
            ({
              last_request = obj([
                ("url", url),
                (
                  "body",
                  call(global_value("JSON"), "parse", [prop(options, "body")]),
                ),
              ])
              last_request
            })
            |> ignore
          }
          return invoke(global_value("fetch"), [
            combine(origin, url),
            if truthy(options) {
              merge([
                obj([]),
                options,
                obj([
                  (
                    "headers",
                    merge([
                      obj([]),
                      prop(options, "headers"),
                      obj([("Origin", origin)]),
                    ]),
                  ),
                ]),
              ])
            } else {
              undef()
            },
          ])
        })
        let settle : V = v(fn(h : V) -> V {
          promise(() => {
            for i = v(0)
                truthy(
                 then_value(v(number(i) < 100.0), () => {
                   v(
                     !truthy(
                       call(prop(prop(h, "host"), "innerHTML"), "includes", [
                         v("data-action=\"prepare\""),
                       ]),
                     ),
                   )
                 }),
               )
                i = v(number(i) + 1.0) {
              wait(() => {
                make(global_value("Promise"), [
                  v(fn(resolve : V) -> V {
                    return invoke(global_value("setTimeout"), [resolve, v(5)])
                  }),
                ])
              })
              |> ignore
            }
            undef()
          })
        })
        let attempted = wrap_async(() => {
          ({
            stop = wait(() => start(data, port))
            stop
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(global_value("fetch"), [
                  v(string(origin) + "/deliverable_acceptance.js"),
                ])
              }),
              "status",
            ),
            v(200),
          ])
          |> ignore
          let h : V = @host.checked(() => invoke(harness, []))
          @host.checked(() => {
            dispose = invoke(mount_deliverable_panel, [
              prop(h, "host"),
              obj([("fetcher", fetcher)]),
            ])
            dispose
          })
          |> ignore
          wait(() => {
            make(global_value("Promise"), [
              v(fn(resolve : V) -> V {
                return invoke(global_value("setTimeout"), [resolve, v(20)])
              }),
            ])
          })
          |> ignore
          let plan_text : V = @host.checked(() => {
            combine(
              call(
                call(global_value("JSON"), "stringify", [plan, absent, v(2)]),
                "replaceAll",
                [v("\n"), v("\r\n")],
              ),
              v("\r\n"),
            )
          })
          wait(() => {
            call(h, "loadPlan", [
              sequence([
                obj([
                  ("name", v("saved-native-plan.json")),
                  (
                    "size",
                    call(global_value("Buffer"), "byteLength", [plan_text]),
                  ),
                  (
                    "arrayBuffer",
                    v(fn() -> V {
                      promise(() => {
                        return @host.checked(() => {
                          call(global_value("Buffer"), "from", [plan_text])
                        })
                      })
                    }),
                  ),
                ]),
              ]),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(h, "input", [v("outcome"), v("Reviewed task-specific brief")])
          })
          |> ignore
          @host.checked(() => call(h, "input", [v("workspaceRoot"), root]))
          |> ignore
          @host.checked(() => {
            call(h, "input", [v("modelSelector"), v("moongate/approved-model")])
          })
          |> ignore
          wait(() => call(h, "click", [v("preview")])) |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              last_request,
              undef(),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
              prop(prop(h, "host"), "innerHTML"),
              make(global_value("RegExp"), [v("first needs explicit"), v("")]),
            ])
          })
          |> ignore
          for id in entries(sequence([v("first"), v("second")])) {
            @host.checked(() => {
              call(h, "acceptance", [
                id,
                v("criteria"),
                v("Check " + string(id) + " source claims"),
              ])
            })
            |> ignore
            @host.checked(() => {
              call(h, "acceptance", [
                id,
                v("evidence"),
                v(string(id) + " source notes"),
              ])
            })
            |> ignore
          }
          wait(() => call(h, "click", [v("preview")])) |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
              prop(prop(h, "host"), "innerHTML"),
              make(global_value("RegExp"), [
                v("Exact task acceptance preview"),
                v(""),
              ]),
            ])
          })
          |> ignore
          call(
            prop(prop(api_bindings, "dependency_1"), "default"),
            "deepEqual",
            [
              prop(
                wait(() => {
                  call(
                    invoke(global_value("fetch"), [
                      v(string(origin) + "/api/deliverables"),
                    ]),
                    "then",
                    [v(fn(r : V) -> V { return call(r, "json", []) })],
                  )
                }),
                "deliverables",
              ),
              sequence([]),
            ],
          )
          |> ignore
          wait(() => call(h, "click", [v("create")])) |> ignore
          let saved : V = @host.checked(() => {
            invoke(global_value("structuredClone"), [prop(last_request, "body")])
          })
          let mut boards : V = prop(
            wait(() => {
              call(
                invoke(global_value("fetch"), [
                  v(string(origin) + "/api/deliverables"),
                ]),
                "then",
                [v(fn(r : V) -> V { return call(r, "json", []) })],
              )
            }),
            "deliverables",
          )
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(boards, "length"),
              v(1),
            ])
          })
          |> ignore
          let board : V = lookup(boards, v(0))
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(board, "status"),
              v("awaiting_import"),
            ])
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_4"), "readFile"), [
                call(
                  prop(prop(api_bindings, "dependency_6"), "default"),
                  "join",
                  [
                    data,
                    v("deliverables"),
                    prop(board, "id"),
                    v("source-plan.json"),
                  ],
                ),
                v("utf8"),
              ])
            }),
            plan_text,
          ])
          |> ignore
          let stale : V = @host.checked(() => {
            invoke(global_value("structuredClone"), [saved])
          })
          @host.checked(() => {
            put(
              prop(prop(stale, "taskCriteria"), "first"),
              "criteria",
              sequence([v("Changed after preview")]),
            )
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(wait(() => invoke(post, [v("create"), stale])), "status"),
            v(400),
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("create"),
                  merge([
                    obj([]),
                    saved,
                    obj([
                      (
                        "taskCriteria",
                        obj([
                          ("first", prop(prop(saved, "taskCriteria"), "first")),
                        ]),
                      ),
                    ]),
                  ]),
                ])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("create"),
                  merge([
                    obj([]),
                    saved,
                    obj([
                      (
                        "taskCriteria",
                        merge([
                          obj([]),
                          prop(saved, "taskCriteria"),
                          obj([
                            (
                              "missing",
                              prop(prop(saved, "taskCriteria"), "first"),
                            ),
                          ]),
                        ]),
                      ),
                    ]),
                  ]),
                ])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          @host.checked(() => invoke(dispose, [])) |> ignore
          wait(() => invoke(stop, [])) |> ignore
          ({
            stop = wait(() => start(data, port))
            stop
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                call(invoke(post, [v("create"), saved]), "then", [
                  v(fn(r : V) -> V { return call(r, "json", []) }),
                ])
              }),
              "id",
            ),
            prop(board, "id"),
          ])
          |> ignore
          let reopened : V = @host.checked(() => invoke(harness, []))
          @host.checked(() => {
            dispose = invoke(mount_deliverable_panel, [
              prop(reopened, "host"),
              obj([("fetcher", fetcher)]),
            ])
            dispose
          })
          |> ignore
          wait(() => invoke(settle, [reopened])) |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
              prop(prop(reopened, "host"), "innerHTML"),
              make(global_value("RegExp"), [
                v("Check first source claims"),
                v(""),
              ]),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
              prop(prop(reopened, "host"), "innerHTML"),
              make(global_value("RegExp"), [
                v("Required evidence: second source notes"),
                v(""),
              ]),
            ])
          })
          |> ignore
          wait(() => call(reopened, "click", [v("prepare")])) |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
              prop(prop(reopened, "host"), "innerHTML"),
              make(global_value("RegExp"), [v("deliverable_review_file"), v("")]),
            ])
          })
          |> ignore
          ({
            boards = prop(
              wait(() => {
                call(
                  invoke(global_value("fetch"), [
                    v(string(origin) + "/api/deliverables"),
                  ]),
                  "then",
                  [v(fn(r : V) -> V { return call(r, "json", []) })],
                )
              }),
              "deliverables",
            )
            boards
          })
          |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(boards, "length"),
              v(1),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                call(
                  prop(prop(lookup(boards, v(0)), "graph"), "items"),
                  "map",
                  [v(fn(item : V) -> V { return prop(item, "depends_on") })],
                ),
                sequence([sequence([]), sequence([v("first")])]),
              ],
            )
          })
          |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
              call(prop(lookup(boards, v(0)), "tasks"), "every", [
                v(fn(task : V) -> V {
                  return then_value(
                    v(same(prop(task, "status"), v("not_imported"))),
                    () => v(!truthy(prop(task, "dispatchable"))),
                  )
                }),
              ]),
            ])
          })
          |> ignore
          fallthrough
        })
        @host.checked(() => optional_invoke(dispose, [])) |> ignore
        if truthy(stop) {
          wait(() => invoke(stop, [])) |> ignore
        }
        wait(() => {
          invoke(prop(prop(api_bindings, "dependency_4"), "rm"), [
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
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "owner handoff HTTP routes bind preview, preserve durable parent and reopen after host restart",
    ),
    v(fn() -> V {
      promise(() => {
        let root : V = wait(() => {
          invoke(prop(prop(api_bindings, "dependency_4"), "mkdtemp"), [
            call(prop(prop(api_bindings, "dependency_6"), "default"), "join", [
              call(
                prop(prop(api_bindings, "dependency_5"), "default"),
                "tmpdir",
                [],
              ),
              v("moonproj-owner-http-"),
            ]),
          ])
        })
        let port : V = wait(() => free_port())
        let origin : V = v("http://127.0.0.1:" + string(port))
        let mut stop : V = undef()
        let plan : V = @host.checked(() => {
          obj([
            ("contract_id", v("moonproj.project-plan-artifact.v1")),
            ("project", obj([("project_id", v("owner-http"))])),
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
                  [v(fn(k : V) -> V { return sequence([k, v(false)]) })],
                ),
              ]),
            ),
            (
              "owners",
              sequence([
                obj([("owner_id", v("alex")), ("display_name", v("Alex"))]),
                obj([("owner_id", v("bao")), ("display_name", v("Bao"))]),
              ]),
            ),
            (
              "tasks",
              sequence([
                obj([
                  ("task_id", v("draft")),
                  ("name", v("Draft")),
                  ("owner_id", v("alex")),
                  ("dependencies", sequence([])),
                  ("acceptance_gate_ids", sequence([v("gate")])),
                ]),
              ]),
            ),
            (
              "acceptance_gates",
              sequence([
                obj([
                  ("gate_id", v("gate")),
                  ("scope_type", v("task")),
                  ("scope_id", v("draft")),
                  ("criteria", sequence([v("Source-backed draft")])),
                  ("required_evidence", sequence([v("Draft and notes")])),
                ]),
              ]),
            ),
          ])
        })
        let post : V = v(fn(action : V, body : V, arg_2 : V) -> V {
          let from_value : V = default_value(arg_2, () => origin)
          return invoke(global_value("fetch"), [
            v(string(origin) + "/api/deliverables/" + string(action)),
            obj([
              ("method", v("POST")),
              (
                "headers",
                obj([
                  ("Content-Type", v("application/json")),
                  ("Origin", from_value),
                ]),
              ),
              ("body", call(global_value("JSON"), "stringify", [body])),
            ]),
          ])
        })
        let attempted = wrap_async(() => {
          ({
            stop = wait(() => {
              start(
                call(
                  prop(prop(api_bindings, "dependency_6"), "default"),
                  "join",
                  [root, v("data")],
                ),
                port,
              )
            })
            stop
          })
          |> ignore
          let board : V = wait(() => {
            call(
              invoke(post, [
                v("create"),
                obj([
                  ("planText", call(global_value("JSON"), "stringify", [plan])),
                  ("outcome", v("Draft for review")),
                  ("workspaceRoot", root),
                  ("modelSelector", v("moongate/model")),
                ]),
              ]),
              "then",
              [v(fn(r : V) -> V { return call(r, "json", []) })],
            )
          })
          let body : V = obj([
            ("id", prop(board, "id")),
            ("taskId", v("draft")),
            ("ownerId", v("bao")),
            ("reason", v("Alex is unavailable")),
          ])
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("owner-handoff-preview"),
                  body,
                  v("https://untrusted.example"),
                ])
              }),
              "status",
            ),
            v(403),
          ])
          |> ignore
          let preview_response : V = wait(() => {
            invoke(post, [v("owner-handoff-preview"), body])
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(preview_response, "status"),
              v(200),
            ])
          })
          |> ignore
          let preview : V = wait(() => call(preview_response, "json", []))
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                lookup(prop(prop(preview, "source"), "tasks"), v(0)),
                "owner_name",
              ),
              v("Bao"),
            ])
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(wait(() => invoke(post, [v("owner-handoff"), body])), "status"),
            v(400),
          ])
          |> ignore
          let saved_response : V = wait(() => {
            invoke(post, [
              v("owner-handoff"),
              merge([
                obj([]),
                body,
                obj([("previewDigest", prop(preview, "execution_digest"))]),
              ]),
            ])
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(saved_response, "status"),
              v(200),
            ])
          })
          |> ignore
          let saved : V = wait(() => call(saved_response, "json", []))
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(saved, "status"),
              v("awaiting_import"),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "notEqual",
              [prop(saved, "id"), prop(board, "id")],
            )
          })
          |> ignore
          wait(() => invoke(stop, [])) |> ignore
          ({
            stop = wait(() => {
              start(
                call(
                  prop(prop(api_bindings, "dependency_6"), "default"),
                  "join",
                  [root, v("data")],
                ),
                port,
              )
            })
            stop
          })
          |> ignore
          let boards : V = prop(
            wait(() => {
              call(
                invoke(global_value("fetch"), [
                  v(string(origin) + "/api/deliverables"),
                ]),
                "then",
                [v(fn(r : V) -> V { return call(r, "json", []) })],
              )
            }),
            "deliverables",
          )
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(boards, "length"),
              v(2),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                lookup(
                  prop(
                    call(boards, "find", [
                      v(fn(b : V) -> V {
                        return v(same(prop(b, "id"), prop(board, "id")))
                      }),
                    ]),
                    "tasks",
                  ),
                  v(0),
                ),
                "owner_id",
              ),
              v("alex"),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                lookup(
                  prop(
                    call(boards, "find", [
                      v(fn(b : V) -> V {
                        return v(same(prop(b, "id"), prop(saved, "id")))
                      }),
                    ]),
                    "tasks",
                  ),
                  v(0),
                ),
                "owner_id",
              ),
              v("bao"),
            ])
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [v("prepare"), obj([("id", prop(saved, "id"))])])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          fallthrough
        })
        if truthy(stop) {
          wait(() => invoke(stop, [])) |> ignore
        }
        wait(() => {
          invoke(prop(prop(api_bindings, "dependency_4"), "rm"), [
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
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R630 real HTTP owner brief preview/download survives restart and rejects stale, cross-origin and damaged input without execution",
    ),
    v(fn() -> V {
      promise(() => {
        let root : V = wait(() => {
          invoke(prop(prop(api_bindings, "dependency_4"), "mkdtemp"), [
            call(prop(prop(api_bindings, "dependency_6"), "default"), "join", [
              call(
                prop(prop(api_bindings, "dependency_5"), "default"),
                "tmpdir",
                [],
              ),
              v("moonproj-brief-http-"),
            ]),
          ])
        })
        let port : V = wait(() => free_port())
        let origin : V = v("http://127.0.0.1:" + string(port))
        let mut stop : V = undef()
        let plan : V = obj([
          ("contract_id", v("moonproj.project-plan-artifact.v1")),
          ("project", obj([("project_id", v("brief-http"))])),
          (
            "workflow",
            obj([("status", v("pending_review")), ("accepted", v(false))]),
          ),
          (
            "authority_effects",
            obj([
              ("spend_authorized", v(false)),
              ("accounting_posted", v(false)),
              ("payment_released", v(false)),
              ("contract_signed", v(false)),
              ("work_executed", v(false)),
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
            sequence([
              obj([
                ("task_id", v("brief")),
                ("name", v("Write briefing")),
                ("owner_id", v("writer")),
                ("dependencies", sequence([])),
                ("acceptance_gate_ids", sequence([v("g1")])),
              ]),
            ]),
          ),
          (
            "acceptance_gates",
            sequence([
              obj([
                ("gate_id", v("g1")),
                ("scope_type", v("task")),
                ("scope_id", v("brief")),
                ("criteria", sequence([v("Check source claims")])),
                ("required_evidence", sequence([v("Source-backed brief")])),
              ]),
            ]),
          ),
        ])
        let post : V = v(fn(action : V, body : V, arg_2 : V) -> V {
          let from_value : V = default_value(arg_2, () => origin)
          return invoke(global_value("fetch"), [
            v(string(origin) + "/api/deliverables/" + string(action)),
            obj([
              ("method", v("POST")),
              (
                "headers",
                obj([
                  ("Content-Type", v("application/json")),
                  ("Origin", from_value),
                ]),
              ),
              ("body", call(global_value("JSON"), "stringify", [body])),
            ]),
          ])
        })
        let attempted = wrap_async(() => {
          ({
            stop = wait(() => {
              start(
                call(
                  prop(prop(api_bindings, "dependency_6"), "default"),
                  "join",
                  [root, v("data")],
                ),
                port,
              )
            })
            stop
          })
          |> ignore
          let input : V = @host.checked(() => {
            obj([
              ("planText", call(global_value("JSON"), "stringify", [plan])),
              ("outcome", v("A readable owner brief")),
              ("workspaceRoot", root),
              ("modelSelector", v("moongate/approved-model")),
              (
                "evidenceFiles",
                sequence([
                  obj([
                    ("name", v("facts.md")),
                    (
                      "content_base64",
                      call(
                        call(global_value("Buffer"), "from", [
                          v("LOCAL SOURCE FACTS"),
                        ]),
                        "toString",
                        [v("base64")],
                      ),
                    ),
                    ("task_ids", sequence([v("brief")])),
                  ]),
                ]),
              ),
            ])
          })
          let proposal : V = wait(() => {
            call(invoke(post, [v("preview"), input]), "then", [
              v(fn(response : V) -> V { return call(response, "json", []) }),
            ])
          })
          let board : V = wait(() => {
            call(
              invoke(post, [
                v("create"),
                merge([
                  obj([]),
                  input,
                  obj([("previewDigest", prop(proposal, "execution_digest"))]),
                ]),
              ]),
              "then",
              [v(fn(response : V) -> V { return call(response, "json", []) })],
            )
          })
          let base : V = @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_6"), "default"), "join", [
              root,
              v("data/deliverables"),
              prop(board, "id"),
            ])
          })
          let files_before : V = call(
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_4"), "readdir"), [
                base,
                obj([("recursive", v(true))]),
              ])
            }),
            "sort",
            [],
          )
          let body : V = obj([
            ("id", prop(board, "id")),
            ("ownerId", v("writer")),
            ("executionDigest", prop(board, "execution_digest")),
            ("includeSourceText", v(false)),
          ])
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("delegation-brief"),
                  body,
                  v("https://untrusted.example"),
                ])
              }),
              "status",
            ),
            v(403),
          ])
          |> ignore
          for
            extra in entries(
              sequence([
                obj([("ownerId", v("unknown"))]),
                obj([("executionDigest", v("stale"))]),
                obj([("includeSourceText", v("true"))]),
                obj([("packetDigest", v("stale"))]),
              ]),
            ) {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                wait(() => {
                  invoke(post, [
                    v("delegation-brief"),
                    merge([obj([]), body, obj([]), extra, obj([])]),
                  ])
                }),
                "status",
              ),
              v(400),
            ])
            |> ignore
          }
          let response : V = wait(() => {
            invoke(post, [v("delegation-brief"), body])
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(response, "status"),
              v(200),
            ])
          })
          |> ignore
          let brief : V = wait(() => call(response, "json", []))
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
              prop(brief, "text"),
              make(global_value("RegExp"), [v("Check source claims"), v("")]),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "doesNotMatch",
              [
                prop(brief, "text"),
                make(global_value("RegExp"), [
                  v("LOCAL SOURCE FACTS|approved-model"),
                  v(""),
                ]),
              ],
            )
          })
          |> ignore
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(brief, "source_text_included"),
              v(false),
            ])
          })
          |> ignore
          let included : V = wait(() => {
            call(
              invoke(post, [
                v("delegation-brief"),
                merge([obj([]), body, obj([("includeSourceText", v(true))])]),
              ]),
              "then",
              [v(fn(response : V) -> V { return call(response, "json", []) })],
            )
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
              prop(included, "text"),
              make(global_value("RegExp"), [v("LOCAL SOURCE FACTS"), v("")]),
            ])
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [
                  v("delegation-brief"),
                  merge([
                    obj([]),
                    body,
                    obj([
                      ("includeSourceText", v(true)),
                      ("packetDigest", prop(brief, "content_digest")),
                    ]),
                  ]),
                ])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          let js : V = wait(() => {
            call(
              invoke(global_value("fetch"), [
                v(string(origin) + "/deliverable_panel.js"),
              ]),
              "then",
              [v(fn(response : V) -> V { return call(response, "text", []) })],
            )
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
              js,
              make(global_value("RegExp"), [
                v("Prepare an owner delegation brief"),
                v(""),
              ]),
            ])
          })
          |> ignore
          wait(() => invoke(stop, [])) |> ignore
          ({
            stop = wait(() => {
              start(
                call(
                  prop(prop(api_bindings, "dependency_6"), "default"),
                  "join",
                  [root, v("data")],
                ),
                port,
              )
            })
            stop
          })
          |> ignore
          call(
            prop(prop(api_bindings, "dependency_1"), "default"),
            "deepEqual",
            [
              wait(() => {
                call(
                  invoke(post, [
                    v("delegation-brief"),
                    merge([
                      obj([]),
                      body,
                      obj([("packetDigest", prop(brief, "content_digest"))]),
                    ]),
                  ]),
                  "then",
                  [
                    v(fn(response : V) -> V {
                      return call(response, "json", [])
                    }),
                  ],
                )
              }),
              brief,
            ],
          )
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              prop(
                wait(() => {
                  call(
                    invoke(global_value("fetch"), [
                      v(string(origin) + "/api/deliverables"),
                    ]),
                    "then",
                    [
                      v(fn(response : V) -> V {
                        return call(response, "json", [])
                      }),
                    ],
                  )
                }),
                "deliverables",
              ),
              "length",
            ),
            v(1),
          ])
          |> ignore
          call(
            prop(prop(api_bindings, "dependency_1"), "default"),
            "deepEqual",
            [
              call(
                wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_4"), "readdir"), [
                    base,
                    obj([("recursive", v(true))]),
                  ])
                }),
                "sort",
                [],
              ),
              files_before,
            ],
          )
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => {
                invoke(post, [v("prepare"), obj([("id", prop(board, "id"))])])
              }),
              "status",
            ),
            v(400),
          ])
          |> ignore
          wait(() => {
            invoke(prop(prop(api_bindings, "dependency_4"), "writeFile"), [
              call(
                prop(prop(api_bindings, "dependency_6"), "default"),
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
              ),
              v("changed source"),
            ])
          })
          |> ignore
          let damaged : V = wait(() => {
            invoke(post, [
              v("delegation-brief"),
              merge([
                obj([]),
                body,
                obj([("packetDigest", prop(brief, "content_digest"))]),
              ]),
            ])
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(damaged, "status"),
              v(400),
            ])
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
            prop(wait(() => call(damaged, "json", [])), "error"),
            make(global_value("RegExp"), [v("bytes changed"), v("")]),
          ])
          |> ignore
          fallthrough
        })
        if truthy(stop) {
          wait(() => invoke(stop, [])) |> ignore
        }
        wait(() => {
          invoke(prop(prop(api_bindings, "dependency_4"), "rm"), [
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
    }),
  ])
  |> ignore
  obj([])
}
