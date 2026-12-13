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
  absent,
}

///|
let api_bindings : V = obj([])

///|
let invocation : Ref[V] = Ref(undef())

///|
let receipt : Ref[V] = Ref(undef())

///|
fn fixture(action : V) -> V {
  promise(() => {
    let root : V = wait(() => {
      invoke(prop(prop(api_bindings, "dependency_2"), "mkdtemp"), [
        call(prop(prop(api_bindings, "dependency_3"), "default"), "join", [
          call(prop(prop(api_bindings, "dependency_4"), "default"), "tmpdir", []),
          v("moonproj-dispatch-"),
        ]),
      ])
    })
    let attempted = wrap_async(() => {
      return wait(() => {
        invoke(action, [
          obj([
            (
              "journalPath",
              call(
                prop(prop(api_bindings, "dependency_3"), "default"),
                "join",
                [root, v("journal.json")],
              ),
            ),
            (
              "receiptPath",
              call(
                prop(prop(api_bindings, "dependency_3"), "default"),
                "join",
                [root, v("receipt.json")],
              ),
            ),
          ]),
        ])
      })
    })
    wait(() => {
      invoke(prop(prop(api_bindings, "dependency_2"), "rm"), [
        root,
        obj([("recursive", v(true)), ("force", v(true))]),
      ])
    })
    |> ignore
    match attempted {
      Ok(value) => return value
      Err(thrown) => return @host.reject(thrown)
    }
  })
}

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  invocation.val = obj([
    ("contract_id", v("moonclaw.capability-invocation.v1")),
    ("adapter_id", v("moonclaw-agent-goal-v1")),
    (
      "request",
      obj([
        ("request_id", v("request-1")),
        ("attempt_id", v("attempt-1")),
        ("idempotency_key", v("stable-key-1")),
        ("product_id", v("moonclaw")),
        ("operation", v("moonclaw/agent.goal.execute@0.1.5")),
        ("input_digest", v("sha256:" + string(call(v("1"), "repeat", [v(64)])))),
      ]),
    ),
  ])
  receipt.val = v(fn(status : V, arg_1 : V) -> V {
    let extra : V = default_value(arg_1, () => obj([]))
    return merge([
      obj([
        ("contract_id", v("moonclaw.capability-invocation-receipt.v1")),
        ("result_id", v("result-" + string(status))),
        ("request_id", prop(prop(invocation.val, "request"), "request_id")),
        ("attempt_id", prop(prop(invocation.val, "request"), "attempt_id")),
        (
          "idempotency_key",
          prop(prop(invocation.val, "request"), "idempotency_key"),
        ),
        ("product_id", prop(prop(invocation.val, "request"), "product_id")),
        ("adapter_id", prop(invocation.val, "adapter_id")),
        ("operation_ref", prop(prop(invocation.val, "request"), "operation")),
        ("input_digest", prop(prop(invocation.val, "request"), "input_digest")),
        ("status", status),
        (
          "output_digest",
          if truthy(v(same(status, v("succeeded")))) {
            v("sha256:" + string(call(v("2"), "repeat", [v(64)])))
          } else {
            v("")
          },
        ),
        (
          "output_artifacts",
          if truthy(v(same(status, v("succeeded")))) {
            sequence([v("outputs/result.json")])
          } else {
            sequence([])
          },
        ),
        (
          "error_kind",
          if truthy(v(same(status, v("failed")))) {
            v("adapter-failed")
          } else {
            v("")
          },
        ),
      ]),
      extra,
      obj([]),
    ])
  })
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "successful native receipt reconciles once and repeat uses durable result",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(files : V) -> V {
          promise(() => {
            let calls : V = sequence([])
            let flows : V = sequence([])
            let gateway : V = v(fn(action : V) -> V {
              promise(() => {
                @host.checked(() => call(calls, "push", [action])) |> ignore
                return @host.checked(() => {
                  if truthy(v(same(action, v("status")))) {
                    absent
                  } else {
                    invoke(receipt.val, [v("succeeded")])
                  }
                })
              })
            })
            let reconcile_flow : V = v(fn(file : V) -> V {
              promise(() => {
                call(flows, "push", [
                  call(global_value("JSON"), "parse", [
                    wait(() => {
                      invoke(
                        prop(prop(api_bindings, "dependency_2"), "readFile"),
                        [file, v("utf8")],
                      )
                    }),
                  ]),
                ])
                |> ignore
                return obj([("protocol", v("moonflow.run-projection.v3"))])
              })
            })
            let first : V = wait(() => {
              invoke(
                prop(prop(api_bindings, "dependency_5"), "dispatchCapability"),
                [
                  merge([
                    obj([("invocation", invocation.val)]),
                    files,
                    obj([
                      ("gateway", gateway),
                      ("reconcileFlow", reconcile_flow),
                    ]),
                  ]),
                ],
              )
            })
            let second : V = wait(() => {
              invoke(
                prop(prop(api_bindings, "dependency_5"), "dispatchCapability"),
                [
                  merge([
                    obj([("invocation", invocation.val)]),
                    files,
                    obj([
                      ("gateway", gateway),
                      ("reconcileFlow", reconcile_flow),
                    ]),
                  ]),
                ],
              )
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(first, "status"), v("succeeded")],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(second, "resultId"), prop(first, "resultId")],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [calls, sequence([v("status"), v("submit")])],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(flows, "length"), v(2)],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(lookup(flows, v(0)), "idempotency_key"),
                  prop(prop(invocation.val, "request"), "idempotency_key"),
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
    v("failure and remote cancellation are reconciled as actual receipts"),
    v(fn() -> V {
      promise(() => {
        for status in entries(sequence([v("failed"), v("cancelled")])) {
          ({
            let pending_item = fixture(
              v(fn(files : V) -> V {
                promise(() => {
                  let result_value : V = {
                    let pending_item = invoke(
                      prop(
                        prop(api_bindings, "dependency_5"),
                        "dispatchCapability",
                      ),
                      [
                        merge([
                          obj([("invocation", invocation.val)]),
                          files,
                          obj([
                            (
                              "gateway",
                              v(fn(action : V) -> V {
                                promise(() => {
                                  return @host.checked(() => {
                                    if truthy(v(same(action, v("status")))) {
                                      absent
                                    } else {
                                      invoke(receipt.val, [status])
                                    }
                                  })
                                })
                              }),
                            ),
                            (
                              "reconcileFlow",
                              v(fn(file : V) -> V {
                                promise(() => {
                                  return call(global_value("JSON"), "parse", [
                                    wait(() => {
                                      invoke(
                                        prop(
                                          prop(api_bindings, "dependency_2"),
                                          "readFile",
                                        ),
                                        [file, v("utf8")],
                                      )
                                    }),
                                  ])
                                })
                              }),
                            ),
                          ]),
                        ]),
                      ],
                    )
                    wait(() => pending_item)
                  }
                  @host.checked(() => {
                    call(
                      prop(prop(api_bindings, "dependency_1"), "default"),
                      "equal",
                      [prop(result_value, "status"), status],
                    )
                  })
                  |> ignore
                  @host.checked(() => {
                    call(
                      prop(prop(api_bindings, "dependency_1"), "default"),
                      "equal",
                      [prop(prop(result_value, "projection"), "status"), status],
                    )
                  })
                  |> ignore
                  undef()
                })
              }),
            )
            wait(() => pending_item)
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
      "timeout becomes unknown; restart performs status and reconcile without second submit",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(files : V) -> V {
          promise(() => {
            let calls : V = sequence([])
            let gateway : V = v(fn(action : V) -> V {
              promise(() => {
                @host.checked(() => call(calls, "push", [action])) |> ignore
                if truthy(v(same(action, v("status")))) {
                  return absent
                }
                if truthy(v(same(action, v("submit")))) {
                  return @host.reject(
                    invoke(global_value("Error"), [v("deadline exceeded")]),
                  )
                }
                return @host.checked(() => invoke(receipt.val, [v("succeeded")]))
              })
            })
            let first : V = wait(() => {
              invoke(
                prop(prop(api_bindings, "dependency_5"), "dispatchCapability"),
                [
                  merge([
                    obj([("invocation", invocation.val)]),
                    files,
                    obj([
                      ("gateway", gateway),
                      (
                        "reconcileFlow",
                        v(fn() -> V { promise(() => { return obj([]) }) }),
                      ),
                    ]),
                  ]),
                ],
              )
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(first, "status"), v("unknown")],
              )
            })
            |> ignore
            let recovered : V = wait(() => {
              invoke(
                prop(prop(api_bindings, "dependency_5"), "dispatchCapability"),
                [
                  merge([
                    obj([("invocation", invocation.val)]),
                    files,
                    obj([
                      ("gateway", gateway),
                      (
                        "reconcileFlow",
                        v(fn() -> V { promise(() => { return obj([]) }) }),
                      ),
                    ]),
                  ]),
                ],
              )
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(recovered, "status"), v("succeeded")],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [
                  calls,
                  sequence([
                    v("status"),
                    v("submit"),
                    v("status"),
                    v("reconcile"),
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
      "missing reconciliation after an uncertain submit remains blocked, including on retry",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(files : V) -> V {
          promise(() => {
            let mut submits : V = v(0)
            let gateway : V = v(fn(action : V) -> V {
              promise(() => {
                if truthy(v(same(action, v("submit")))) {
                  ({
                    let prior = submits
                    ({
                      submits = combine(submits, v(1))
                      submits
                    })
                    |> ignore
                    prior
                  })
                  |> ignore
                  return @host.reject(
                    invoke(global_value("Error"), [v("connection lost")]),
                  )
                }
                return absent
              })
            })
            wait(() => {
              invoke(
                prop(prop(api_bindings, "dependency_5"), "dispatchCapability"),
                [
                  merge([
                    obj([("invocation", invocation.val)]),
                    files,
                    obj([
                      ("gateway", gateway),
                      (
                        "reconcileFlow",
                        v(fn() -> V {
                          promise(() => {
                            return @host.reject(
                              invoke(global_value("Error"), [v("no receipt")]),
                            )
                          })
                        }),
                      ),
                    ]),
                  ]),
                ],
              )
            })
            |> ignore
            let retry_value : V = wait(() => {
              invoke(
                prop(prop(api_bindings, "dependency_5"), "dispatchCapability"),
                [
                  merge([
                    obj([("invocation", invocation.val)]),
                    files,
                    obj([
                      ("gateway", gateway),
                      (
                        "reconcileFlow",
                        v(fn() -> V {
                          promise(() => {
                            return @host.reject(
                              invoke(global_value("Error"), [v("no receipt")]),
                            )
                          })
                        }),
                      ),
                    ]),
                  ]),
                ],
              )
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(retry_value, "status"), v("unknown")],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [submits, v(1)],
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
    v("crash after receipt write replays only native MoonFlow reconciliation"),
    v(fn() -> V {
      return fixture(
        v(fn(files : V) -> V {
          promise(() => {
            let mut submits : V = v(0)
            let gateway : V = v(fn(action : V) -> V {
              promise(() => {
                return @host.checked(() => {
                  if truthy(v(same(action, v("status")))) {
                    absent
                  } else {
                    ({
                      let prior = submits
                      ({
                        submits = combine(submits, v(1))
                        submits
                      })
                      |> ignore
                      prior
                    })
                    |> ignore
                    invoke(receipt.val, [v("succeeded")])
                  }
                })
              })
            })
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return invoke(
                      prop(
                        prop(api_bindings, "dependency_5"),
                        "dispatchCapability",
                      ),
                      [
                        merge([
                          obj([("invocation", invocation.val)]),
                          files,
                          obj([
                            ("gateway", gateway),
                            (
                              "reconcileFlow",
                              v(fn() -> V {
                                promise(() => {
                                  return @host.reject(
                                    invoke(global_value("Error"), [
                                      v("MoonFlow stopped"),
                                    ]),
                                  )
                                })
                              }),
                            ),
                          ]),
                        ]),
                      ],
                    )
                  }),
                  make(global_value("RegExp"), [v("MoonFlow stopped"), v("")]),
                ],
              )
            })
            |> ignore
            let replay : V = wait(() => {
              invoke(
                prop(prop(api_bindings, "dependency_5"), "dispatchCapability"),
                [
                  merge([
                    obj([("invocation", invocation.val)]),
                    files,
                    obj([
                      ("gateway", gateway),
                      (
                        "reconcileFlow",
                        v(fn() -> V {
                          promise(() => { return obj([("recovered", v(true))]) })
                        }),
                      ),
                    ]),
                  ]),
                ],
              )
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(replay, "projection"), "recovered"), v(true)],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [submits, v(1)],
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
    v("identity and loopback transport checks fail closed"),
    v(fn() -> V {
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "assertCapabilityReceipt"),
            [
              invocation.val,
              invoke(receipt.val, [
                v("succeeded"),
                obj([("attempt_id", v("other"))]),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("exact MoonFlow attempt"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "capabilityGateway"),
            [v("https://example.com")],
          )
        }),
        make(global_value("RegExp"), [v("exact loopback"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "capabilityGateway"),
            [v("http://127.0.0.1:18123/path")],
          )
        }),
        make(global_value("RegExp"), [v("exact loopback"), v("")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "native client sends the bare invocation to exact MoonClaw capability routes",
    ),
    v(fn() -> V {
      promise(() => {
        let original : V = prop(global_value("globalThis"), "fetch")
        let calls : V = sequence([])
        @host.checked(() => {
          put(
            global_value("globalThis"),
            "fetch",
            v(fn(url : V, options : V) -> V {
              promise(() => {
                @host.checked(() => {
                  call(calls, "push", [
                    obj([
                      ("url", url),
                      ("method", prop(options, "method")),
                      (
                        "body",
                        call(global_value("JSON"), "parse", [
                          prop(options, "body"),
                        ]),
                      ),
                    ]),
                  ])
                })
                |> ignore
                return @host.checked(() => {
                  if truthy(call(url, "endsWith", [v("/status")])) {
                    obj([("status", v(404)), ("ok", v(false))])
                  } else {
                    obj([
                      ("status", v(200)),
                      ("ok", v(true)),
                      (
                        "json",
                        v(fn() -> V {
                          promise(() => {
                            return @host.checked(() => {
                              invoke(receipt.val, [v("succeeded")])
                            })
                          })
                        }),
                      ),
                    ])
                  }
                })
              })
            }),
          )
        })
        |> ignore
        let attempted = wrap_async(() => {
          let gateway : V = @host.checked(() => {
            invoke(
              prop(prop(api_bindings, "dependency_5"), "capabilityGateway"),
              [v("http://127.0.0.1:18123")],
            )
          })
          let authorized : V = merge([
            obj([]),
            invocation.val,
            obj([("config", obj([("provider_calls_forbidden", v(false))]))]),
          ])
          wait(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "rejects",
              [
                v(fn() -> V {
                  return invoke(gateway, [v("submit"), invocation.val])
                }),
                make(global_value("RegExp"), [v("forbidden"), v("")]),
              ],
            )
          })
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            wait(() => invoke(gateway, [v("status"), authorized])),
            absent,
          ])
          |> ignore
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              wait(() => invoke(gateway, [v("submit"), authorized])),
              "status",
            ),
            v("succeeded"),
          ])
          |> ignore
          @host.checked(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                call(calls, "map", [
                  v(fn(call_value : V) -> V { return prop(call_value, "url") }),
                ]),
                sequence([
                  v("http://127.0.0.1:18123/v1/capability/status"),
                  v("http://127.0.0.1:18123/v1/capability/submit"),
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
                call(calls, "map", [
                  v(fn(call_value : V) -> V { return prop(call_value, "body") }),
                ]),
                sequence([authorized, authorized]),
              ],
            )
          })
          |> ignore
          fallthrough
        })
        @host.checked(() => put(global_value("globalThis"), "fetch", original))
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
      "first-submit freshness may change only evaluation metadata and never the approved payload",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(files : V) -> V {
          promise(() => {
            let mut submits : V = v(0)
            let result_value : V = wait(() => {
              invoke(
                prop(prop(api_bindings, "dependency_5"), "dispatchCapability"),
                [
                  merge([
                    obj([("invocation", invocation.val)]),
                    files,
                    obj([
                      (
                        "gateway",
                        v(fn(action : V) -> V {
                          promise(() => {
                            if truthy(v(same(action, v("submit")))) {
                              ({
                                let prior = submits
                                ({
                                  submits = combine(submits, v(1))
                                  submits
                                })
                                |> ignore
                                prior
                              })
                              |> ignore
                            }
                            return absent
                          })
                        }),
                      ),
                      (
                        "reconcileFlow",
                        v(fn() -> V { promise(() => { return obj([]) }) }),
                      ),
                      (
                        "beforeSubmit",
                        v(fn(old : V) -> V {
                          promise(() => {
                            return merge([
                              obj([]),
                              old,
                              obj([
                                (
                                  "request",
                                  merge([
                                    obj([]),
                                    prop(old, "request"),
                                    obj([("operation", v("another-operation"))]),
                                  ]),
                                ),
                              ]),
                            ])
                          })
                        }),
                      ),
                    ]),
                  ]),
                ],
              )
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(result_value, "status"), v("blocked")],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [submits, v(0)],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(result_value, "blocker"),
                  make(global_value("RegExp"), [
                    v("changed the approved invocation payload"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                call(global_value("JSON"), "parse", [
                  wait(() => {
                    invoke(
                      prop(prop(api_bindings, "dependency_2"), "readFile"),
                      [prop(files, "journalPath"), v("utf8")],
                    )
                  }),
                ]),
                "phase",
              ),
              v("prepared"),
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
      "prepared journal recovers an interrupted timestamp-only refresh but uncertain journal never refreshes or resubmits",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(files : V) -> V {
          promise(() => {
            let mut refreshed : V = undef()
            let first : V = wait(() => {
              invoke(
                prop(prop(api_bindings, "dependency_5"), "dispatchCapability"),
                [
                  merge([
                    obj([("invocation", invocation.val)]),
                    files,
                    obj([
                      (
                        "gateway",
                        v(fn() -> V { promise(() => { return absent }) }),
                      ),
                      (
                        "reconcileFlow",
                        v(fn() -> V { promise(() => { return obj([]) }) }),
                      ),
                      (
                        "beforeSubmit",
                        v(fn(old : V) -> V {
                          promise(() => {
                            @host.checked(() => {
                              refreshed = merge([
                                obj([]),
                                old,
                                obj([
                                  ("evaluated_at", v("2026-10-12T11:00:00Z")),
                                  ("recorded_at", v("2026-10-12T11:00:00Z")),
                                ]),
                              ])
                              refreshed
                            })
                            |> ignore
                            return @host.reject(
                              invoke(global_value("Error"), [
                                v(
                                  "fixture stopped after refreshed packet persistence",
                                ),
                              ]),
                            )
                          })
                        }),
                      ),
                    ]),
                  ]),
                ],
              )
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(first, "status"), v("blocked")],
              )
            })
            |> ignore
            let mut submits : V = v(0)
            let mut refreshes : V = v(0)
            let unknown : V = wait(() => {
              invoke(
                prop(prop(api_bindings, "dependency_5"), "dispatchCapability"),
                [
                  merge([
                    obj([("invocation", refreshed)]),
                    files,
                    obj([
                      (
                        "gateway",
                        v(fn(action : V) -> V {
                          promise(() => {
                            if truthy(v(same(action, v("submit")))) {
                              ({
                                let prior = submits
                                ({
                                  submits = combine(submits, v(1))
                                  submits
                                })
                                |> ignore
                                prior
                              })
                              |> ignore
                              return @host.reject(
                                invoke(global_value("Error"), [
                                  v("fixture lost response after submit"),
                                ]),
                              )
                            }
                            return absent
                          })
                        }),
                      ),
                      (
                        "beforeSubmit",
                        v(fn(old : V) -> V {
                          promise(() => {
                            ({
                              let prior = refreshes
                              ({
                                refreshes = combine(refreshes, v(1))
                                refreshes
                              })
                              |> ignore
                              prior
                            })
                            |> ignore
                            return old
                          })
                        }),
                      ),
                      (
                        "reconcileFlow",
                        v(fn() -> V { promise(() => { return obj([]) }) }),
                      ),
                    ]),
                  ]),
                ],
              )
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(unknown, "status"), v("unknown")],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [submits, v(1)],
              )
            })
            |> ignore
            let retry_value : V = wait(() => {
              invoke(
                prop(prop(api_bindings, "dependency_5"), "dispatchCapability"),
                [
                  merge([
                    obj([("invocation", refreshed)]),
                    files,
                    obj([
                      (
                        "gateway",
                        v(fn(action : V) -> V {
                          promise(() => {
                            if truthy(v(same(action, v("submit")))) {
                              ({
                                let prior = submits
                                ({
                                  submits = combine(submits, v(1))
                                  submits
                                })
                                |> ignore
                                prior
                              })
                              |> ignore
                            }
                            return @host.checked(() => {
                              if truthy(v(same(action, v("reconcile")))) {
                                invoke(receipt.val, [v("succeeded")])
                              } else {
                                absent
                              }
                            })
                          })
                        }),
                      ),
                      (
                        "beforeSubmit",
                        v(fn(old : V) -> V {
                          promise(() => {
                            ({
                              let prior = refreshes
                              ({
                                refreshes = combine(refreshes, v(1))
                                refreshes
                              })
                              |> ignore
                              prior
                            })
                            |> ignore
                            return merge([
                              obj([]),
                              old,
                              obj([("evaluated_at", v("2026-10-12T12:00:00Z"))]),
                            ])
                          })
                        }),
                      ),
                      (
                        "reconcileFlow",
                        v(fn() -> V { promise(() => { return obj([]) }) }),
                      ),
                    ]),
                  ]),
                ],
              )
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(retry_value, "status"), v("succeeded")],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [submits, v(1)],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [refreshes, v(1)],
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
  obj([])
}
