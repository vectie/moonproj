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
  truthy,
  string,
  number,
  same,
  combine,
  obj,
  merge,
  sequence,
  fallback,
  then_value,
  default_value,
  type_name,
  wait,
  promise,
  throw_value,
  wrap_async,
  fallthrough,
  absent,
}

///|
let api_bindings : V = obj([])

///|
let digest : Ref[V] = Ref(undef())

///|
let json : Ref[V] = Ref(undef())

///|
let payload_digest : Ref[V] = Ref(undef())

///|
let terminal : Ref[V] = Ref(undef())

///|
fn assert_capability_receipt(invocation : V, receipt : V) -> V {
  let request : V = prop(invocation, "request")
  if truthy(
      fallback(
        fallback(
          fallback(
            fallback(
              fallback(
                fallback(
                  fallback(
                    fallback(
                      fallback(
                        fallback(
                          fallback(
                            fallback(
                              v(
                                !same(
                                  opt(receipt, "contract_id"),
                                  v("moonclaw.capability-invocation-receipt.v1"),
                                ),
                              ),
                              () => {
                                v(
                                  !same(
                                    prop(receipt, "request_id"),
                                    prop(request, "request_id"),
                                  ),
                                )
                              },
                            ),
                            () => {
                              v(
                                !same(
                                  prop(receipt, "attempt_id"),
                                  prop(request, "attempt_id"),
                                ),
                              )
                            },
                          ),
                          () => {
                            v(
                              !same(
                                prop(receipt, "idempotency_key"),
                                prop(request, "idempotency_key"),
                              ),
                            )
                          },
                        ),
                        () => {
                          v(
                            !same(
                              prop(receipt, "product_id"),
                              prop(request, "product_id"),
                            ),
                          )
                        },
                      ),
                      () => {
                        v(
                          !same(
                            prop(receipt, "adapter_id"),
                            prop(invocation, "adapter_id"),
                          ),
                        )
                      },
                    ),
                    () => {
                      v(
                        !same(
                          prop(receipt, "operation_ref"),
                          prop(request, "operation"),
                        ),
                      )
                    },
                  ),
                  () => {
                    v(
                      !same(
                        prop(receipt, "input_digest"),
                        prop(request, "input_digest"),
                      ),
                    )
                  },
                ),
                () => {
                  v(
                    !truthy(
                      call(
                        sequence([
                          v("submitted"),
                          v("running"),
                          v("succeeded"),
                          v("failed"),
                          v("cancelled"),
                          v("unknown"),
                        ]),
                        "includes",
                        [prop(receipt, "status")],
                      ),
                    ),
                  )
                },
              ),
              () => {
                v(!same(v(type_name(prop(receipt, "result_id"))), v("string")))
              },
            ),
            () => v(!truthy(prop(receipt, "result_id"))),
          ),
          () => {
            then_value(v(same(prop(receipt, "status"), v("succeeded"))), () => {
              v(
                !truthy(
                  call(
                    make(global_value("RegExp"), [
                      v("^sha256:[0-9a-f]{64}$"),
                      v(""),
                    ]),
                    "test",
                    [prop(receipt, "output_digest")],
                  ),
                ),
              )
            })
          },
        ),
        () => {
          then_value(v(same(prop(receipt, "status"), v("failed"))), () => {
            v(!truthy(prop(receipt, "error_kind")))
          })
        },
      ),
    ) {
    return throw_value(
      invoke(global_value("Error"), [
        v("MoonClaw receipt does not match the exact MoonFlow attempt"),
      ]),
    )
  }
  return receipt
}

///|
fn atomic_json(file : V, value : V) -> V {
  promise(() => {
    let temporary : V = v(
      string(file) + "." + string(prop(global_value("process"), "pid")) + ".tmp",
    )
    wait(() => {
      invoke(prop(prop(api_bindings, "dependency_1"), "writeFile"), [
        temporary,
        invoke(json.val, [value]),
        obj([("mode", v(384))]),
      ])
    })
    |> ignore
    wait(() => {
      invoke(prop(prop(api_bindings, "dependency_1"), "rename"), [
        temporary, file,
      ])
    })
    |> ignore
    undef()
  })
}

///|
fn dispatch_capability(arg_0 : V) -> V {
  promise(() => {
    let group_1632 : V = arg_0
    let mut invocation : V = prop(group_1632, "invocation")
    let journal_path : V = prop(group_1632, "journalPath")
    let receipt_path : V = prop(group_1632, "receiptPath")
    let gateway : V = prop(group_1632, "gateway")
    let reconcile_flow : V = prop(group_1632, "reconcileFlow")
    let reconcile_only : V = default_value(prop(group_1632, "reconcileOnly"), () => {
      v(false)
    })
    let before_submit : V = prop(group_1632, "beforeSubmit")
    let invocation_digest : V = @host.checked(() => {
      invoke(digest.val, [invoke(json.val, [invocation])])
    })
    let mut journal : V = undef()
    let attempted = wrap_async(() => {
      ({
        journal = call(global_value("JSON"), "parse", [
          wait(() => {
            invoke(prop(prop(api_bindings, "dependency_1"), "readFile"), [
              journal_path,
              v("utf8"),
            ])
          }),
        ])
        journal
      })
      |> ignore
      fallthrough
    })
    match attempted {
      Ok(value) => if !same(value, fallthrough) { return value }
      Err(thrown) => {
        let error_value = thrown
        if truthy(v(!same(prop(error_value, "code"), v("ENOENT")))) {
          return @host.reject(error_value)
        }
        @host.checked(() => {
          journal = obj([
            ("contract_id", v("moonproj.capability-dispatch-journal.v1")),
            ("invocation_digest", invocation_digest),
            (
              "invocation_payload_digest",
              invoke(payload_digest.val, [invocation]),
            ),
            ("request_id", prop(prop(invocation, "request"), "request_id")),
            ("attempt_id", prop(prop(invocation, "request"), "attempt_id")),
            (
              "idempotency_key",
              prop(prop(invocation, "request"), "idempotency_key"),
            ),
            ("phase", v("prepared")),
          ])
          journal
        })
        |> ignore
        let attempted = wrap_async(() => {
          wait(() => {
            invoke(prop(prop(api_bindings, "dependency_1"), "writeFile"), [
              journal_path,
              invoke(json.val, [journal]),
              obj([("flag", v("wx")), ("mode", v(384))]),
            ])
          })
          |> ignore
          fallthrough
        })
        match attempted {
          Ok(value) => if !same(value, fallthrough) { return value }
          Err(thrown) => {
            let write_error = thrown
            if truthy(v(!same(prop(write_error, "code"), v("EEXIST")))) {
              return @host.reject(write_error)
            }
            ({
              journal = call(global_value("JSON"), "parse", [
                wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_1"), "readFile"), [
                    journal_path,
                    v("utf8"),
                  ])
                }),
              ])
              journal
            })
            |> ignore
          }
        }
      }
    }
    if truthy(
        fallback(
          fallback(
            fallback(
              v(
                !same(
                  prop(journal, "contract_id"),
                  v("moonproj.capability-dispatch-journal.v1"),
                ),
              ),
              () => {
                v(
                  !same(
                    prop(journal, "request_id"),
                    prop(prop(invocation, "request"), "request_id"),
                  ),
                )
              },
            ),
            () => {
              v(
                !same(
                  prop(journal, "attempt_id"),
                  prop(prop(invocation, "request"), "attempt_id"),
                ),
              )
            },
          ),
          () => {
            v(
              !same(
                prop(journal, "idempotency_key"),
                prop(prop(invocation, "request"), "idempotency_key"),
              ),
            )
          },
        ),
      ) {
      return @host.reject(
        invoke(global_value("Error"), [
          v("Dispatch journal belongs to another invocation"),
        ]),
      )
    }
    let mut receipt : V = undef()
    let attempted = wrap_async(() => {
      ({
        receipt = assert_capability_receipt(
          invocation,
          call(global_value("JSON"), "parse", [
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_1"), "readFile"), [
                receipt_path,
                v("utf8"),
              ])
            }),
          ]),
        )
        receipt
      })
      |> ignore
      fallthrough
    })
    match attempted {
      Ok(value) => if !same(value, fallthrough) { return value }
      Err(thrown) => {
        let error_value = thrown
        if truthy(v(!same(prop(error_value, "code"), v("ENOENT")))) {
          return @host.reject(error_value)
        }
      }
    }
    if truthy(
        @host.checked(() => {
          then_value(
            v(!same(prop(journal, "invocation_digest"), invocation_digest)),
            () => {
              v(
                !truthy(
                  then_value(
                    then_value(
                      then_value(before_submit, () => v(!truthy(receipt))),
                      () => v(same(prop(journal, "phase"), v("prepared"))),
                    ),
                    () => {
                      v(
                        same(
                          prop(journal, "invocation_payload_digest"),
                          invoke(payload_digest.val, [invocation]),
                        ),
                      )
                    },
                  ),
                ),
              )
            },
          )
        }),
      ) {
      return @host.reject(
        invoke(global_value("Error"), [
          v("Dispatch journal belongs to another invocation"),
        ]),
      )
    }
    @host.checked(() => {
      put(
        journal,
        "invocation_payload_digest",
        fallback(prop(journal, "invocation_payload_digest"), () => {
          invoke(payload_digest.val, [invocation])
        }),
      )
    })
    |> ignore
    if truthy(
        @host.checked(() => {
          fallback(v(!truthy(receipt)), () => {
            v(!truthy(call(terminal.val, "has", [prop(receipt, "status")])))
          })
        }),
      ) {
      let attempted = wrap_async(() => {
        ({
          receipt = wait(() => invoke(gateway, [v("status"), invocation]))
          receipt
        })
        |> ignore
        if truthy(receipt) {
          @host.checked(() => {
            receipt = assert_capability_receipt(invocation, receipt)
            receipt
          })
          |> ignore
        }
        if truthy(v(!truthy(receipt))) {
          if truthy(
              then_value(v(same(prop(journal, "phase"), v("prepared"))), () => {
                v(!truthy(reconcile_only))
              }),
            ) {
            if truthy(before_submit) {
              let attempted = wrap_async(() => {
                let refreshed : V = wait(() => {
                  invoke(before_submit, [invocation])
                })
                if truthy(
                    @host.checked(() => {
                      v(
                        !same(
                          invoke(payload_digest.val, [refreshed]),
                          prop(journal, "invocation_payload_digest"),
                        ),
                      )
                    }),
                  ) {
                  return @host.reject(
                    invoke(global_value("Error"), [
                      v(
                        "Pre-submit refresh changed the approved invocation payload",
                      ),
                    ]),
                  )
                }
                @host.checked(() => {
                  invocation = refreshed
                  invocation
                })
                |> ignore
                fallthrough
              })
              match attempted {
                Ok(value) => if !same(value, fallthrough) { return value }
                Err(thrown) => {
                  let error_value = thrown
                  return obj([
                    ("status", v("blocked")),
                    ("blocker", prop(error_value, "message")),
                    ("requestId", prop(journal, "request_id")),
                    ("attemptId", prop(journal, "attempt_id")),
                  ])
                }
              }
            }
            @host.checked(() => {
              put(
                journal,
                "invocation_digest",
                invoke(digest.val, [invoke(json.val, [invocation])]),
              )
            })
            |> ignore
            @host.checked(() => put(journal, "phase", v("submitting")))
            |> ignore
            wait(() => atomic_json(journal_path, journal)) |> ignore
            ({
              receipt = assert_capability_receipt(
                invocation,
                wait(() => invoke(gateway, [v("submit"), invocation])),
              )
              receipt
            })
            |> ignore
          } else {
            ({
              receipt = wait(() => invoke(gateway, [v("reconcile"), invocation]))
              receipt
            })
            |> ignore
            if truthy(receipt) {
              @host.checked(() => {
                receipt = assert_capability_receipt(invocation, receipt)
                receipt
              })
              |> ignore
            }
          }
        } else if truthy(
            fallback(
              fallback(v(same(prop(receipt, "status"), v("unknown"))), () => {
                v(same(prop(receipt, "status"), v("submitted")))
              }),
              () => v(same(prop(receipt, "status"), v("running"))),
            ),
          ) {
          let reconciled : V = wait(() => {
            invoke(gateway, [v("reconcile"), invocation])
          })
          if truthy(reconciled) {
            @host.checked(() => {
              receipt = assert_capability_receipt(invocation, reconciled)
              receipt
            })
            |> ignore
          }
        }
        fallthrough
      })
      match attempted {
        Ok(value) => if !same(value, fallthrough) { return value }
        Err(thrown) => {
          let error_value = thrown
          @host.checked(() => put(journal, "phase", v("unknown"))) |> ignore
          wait(() => atomic_json(journal_path, journal)) |> ignore
          return obj([
            ("status", v("unknown")),
            ("blocker", prop(error_value, "message")),
            ("requestId", prop(journal, "request_id")),
            ("attemptId", prop(journal, "attempt_id")),
          ])
        }
      }
      if truthy(v(!truthy(receipt))) {
        @host.checked(() => put(journal, "phase", v("unknown"))) |> ignore
        wait(() => atomic_json(journal_path, journal)) |> ignore
        return obj([
          ("status", v("unknown")),
          (
            "blocker",
            v(
              "MoonClaw has no reconciled receipt; inspect the native attempt before retry",
            ),
          ),
          ("requestId", prop(journal, "request_id")),
          ("attemptId", prop(journal, "attempt_id")),
        ])
      }
      let attempted = wrap_async(() => {
        wait(() => {
          invoke(prop(prop(api_bindings, "dependency_1"), "writeFile"), [
            receipt_path,
            invoke(json.val, [receipt]),
            obj([("flag", v("wx")), ("mode", v(384))]),
          ])
        })
        |> ignore
        fallthrough
      })
      match attempted {
        Ok(value) => if !same(value, fallthrough) { return value }
        Err(thrown) => {
          let error_value = thrown
          if truthy(v(!same(prop(error_value, "code"), v("EEXIST")))) {
            return @host.reject(error_value)
          }
          let prior : V = assert_capability_receipt(
            invocation,
            call(global_value("JSON"), "parse", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_1"), "readFile"), [
                  receipt_path,
                  v("utf8"),
                ])
              }),
            ]),
          )
          if truthy(
              @host.checked(() => {
                then_value(call(terminal.val, "has", [prop(prior, "status")]), () => {
                  v(
                    !same(
                      invoke(json.val, [prior]),
                      invoke(json.val, [receipt]),
                    ),
                  )
                })
              }),
            ) {
            return @host.reject(
              invoke(global_value("Error"), [
                v(
                  "Existing terminal MoonClaw receipt conflicts with this attempt",
                ),
              ]),
            )
          }
          if truthy(
              @host.checked(() => {
                v(!same(invoke(json.val, [prior]), invoke(json.val, [receipt])))
              }),
            ) {
            wait(() => atomic_json(receipt_path, receipt)) |> ignore
          }
        }
      }
    }
    @host.checked(() => {
      put(
        journal,
        "phase",
        if truthy(call(terminal.val, "has", [prop(receipt, "status")])) {
          v("receipt-recorded")
        } else {
          v("unknown")
        },
      )
    })
    |> ignore
    @host.checked(() => {
      put(
        journal,
        "receipt_digest",
        invoke(digest.val, [invoke(json.val, [receipt])]),
      )
    })
    |> ignore
    wait(() => atomic_json(journal_path, journal)) |> ignore
    let projection : V = wait(() => invoke(reconcile_flow, [receipt_path]))
    @host.checked(() => {
      put(
        journal,
        "phase",
        if truthy(call(terminal.val, "has", [prop(receipt, "status")])) {
          v("flow-reconciled")
        } else {
          v("unknown")
        },
      )
    })
    |> ignore
    wait(() => atomic_json(journal_path, journal)) |> ignore
    return obj([
      ("status", prop(receipt, "status")),
      ("requestId", prop(receipt, "request_id")),
      ("attemptId", prop(receipt, "attempt_id")),
      ("resultId", prop(receipt, "result_id")),
      ("receiptDigest", prop(journal, "receipt_digest")),
      ("projection", projection),
    ])
  })
}

///|
fn capability_gateway(base_url : V, arg_1 : V) -> V {
  let group_6882 : V = default_value(arg_1, () => obj([]))
  let timeout_ms : V = default_value(prop(group_6882, "timeoutMs"), () => {
    v(30000)
  })
  if truthy(
      fallback(
        v(
          !truthy(
            call(
              make(global_value("RegExp"), [
                v("^http:\\/\\/(?:127\\.0\\.0\\.1|localhost):[1-9][0-9]{0,4}$"),
                v(""),
              ]),
              "test",
              [base_url],
            ),
          ),
        ),
        () => {
          v(
            number(
              invoke(global_value("Number"), [
                prop(make(global_value("URL"), [base_url]), "port"),
              ]),
            ) >
            65535.0,
          )
        },
      ),
    ) {
    return throw_value(
      invoke(global_value("Error"), [
        v("MoonClaw gateway must be an exact loopback HTTP origin"),
      ]),
    )
  }
  return v(fn(action : V, invocation : V) -> V {
    promise(() => {
      if truthy(
          v(
            !same(
              opt(prop(invocation, "config"), "provider_calls_forbidden"),
              v(false),
            ),
          ),
        ) {
        return @host.reject(
          invoke(global_value("Error"), [
            v("Provider calls remain forbidden for this MoonClaw invocation"),
          ]),
        )
      }
      if truthy(
          @host.checked(() => {
            v(
              !truthy(
                call(
                  sequence([v("status"), v("submit"), v("reconcile")]),
                  "includes",
                  [action],
                ),
              ),
            )
          }),
        ) {
        return @host.reject(
          invoke(global_value("Error"), [
            v("Unsupported MoonClaw capability action"),
          ]),
        )
      }
      let response : V = wait(() => {
        invoke(global_value("fetch"), [
          v(string(base_url) + "/v1/capability/" + string(action)),
          obj([
            ("method", v("POST")),
            ("headers", obj([("Content-Type", v("application/json"))])),
            ("body", call(global_value("JSON"), "stringify", [invocation])),
            (
              "signal",
              call(global_value("AbortSignal"), "timeout", [timeout_ms]),
            ),
          ]),
        ])
      })
      if truthy(
          then_value(v(same(prop(response, "status"), v(404))), () => {
            v(!same(action, v("submit")))
          }),
        ) {
        return absent
      }
      if truthy(v(!truthy(prop(response, "ok")))) {
        return @host.reject(
          invoke(global_value("Error"), [
            v(
              "MoonClaw " +
              string(action) +
              " returned HTTP " +
              string(prop(response, "status")),
            ),
          ]),
        )
      }
      return @host.checked(() => call(response, "json", []))
    })
  })
}

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  @host.set_thrower(prop(bindings, "throwValue"))
  digest.val = v(fn(value : V) -> V {
    return v(
      "sha256:" +
      string(
        call(
          call(
            invoke(prop(prop(api_bindings, "dependency_0"), "createHash"), [
              v("sha256"),
            ]),
            "update",
            [value],
          ),
          "digest",
          [v("hex")],
        ),
      ),
    )
  })
  json.val = v(fn(value : V) -> V {
    return combine(
      call(global_value("JSON"), "stringify", [value, absent, v(2)]),
      v("\n"),
    )
  })
  payload_digest.val = v(fn(invocation : V) -> V {
    return invoke(digest.val, [
      invoke(json.val, [
        merge([
          obj([]),
          invocation,
          obj([("evaluated_at", absent), ("recorded_at", absent)]),
        ]),
      ]),
    ])
  })
  terminal.val = make(global_value("Set"), [
    sequence([v("succeeded"), v("failed"), v("cancelled")]),
  ])
  obj([
    ("assertCapabilityReceipt", v(assert_capability_receipt)),
    ("dispatchCapability", v(dispatch_capability)),
    ("capabilityGateway", v(capability_gateway)),
  ])
}
