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
  accessor,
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
  throw_value,
  wrap_async,
  absent,
}

///|
let api_bindings : V = obj([])

///|
let timestamp : Ref[V] = Ref(undef())

///|
fn plan() -> V {
  return obj([
    ("contract_id", v("moonproj.project-plan-artifact.v1")),
    ("project", obj([("project_id", v("project-one"))])),
    ("workflow", obj([("status", v("pending_review")), ("accepted", v(false))])),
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
        obj([("owner_id", v("owner-a")), ("display_name", v("Alex"))]),
        obj([("owner_id", v("owner-b")), ("display_name", v("Bao"))]),
      ]),
    ),
    (
      "tasks",
      sequence([
        obj([
          ("task_id", v("research")),
          ("name", v("Gather source facts")),
          ("owner_id", v("owner-a")),
          ("milestone_id", v("m1")),
          ("dependencies", sequence([])),
          ("acceptance_gate_ids", sequence([v("research-gate")])),
        ]),
        obj([
          ("task_id", v("design")),
          ("name", v("Prepare design")),
          ("owner_id", v("owner-b")),
          ("milestone_id", v("m1")),
          ("dependencies", sequence([])),
          ("acceptance_gate_ids", sequence([v("design-gate")])),
        ]),
        obj([
          ("task_id", v("write")),
          ("name", v("Write brief")),
          ("owner_id", v("owner-a")),
          ("milestone_id", v("m1")),
          ("dependencies", sequence([v("research"), v("design")])),
          ("acceptance_gate_ids", sequence([v("write-gate")])),
        ]),
      ]),
    ),
    (
      "acceptance_gates",
      call(sequence([v("research"), v("design"), v("write")]), "map", [
        v(fn(id : V) -> V {
          return obj([
            ("gate_id", v(string(id) + "-gate")),
            ("scope_type", v("task")),
            ("scope_id", id),
            ("criteria", sequence([v(string(id) + " criterion is met")])),
            ("required_evidence", sequence([v(string(id) + " output text")])),
          ])
        }),
      ]),
    ),
  ])
}

///|
let make_value : Ref[V] = Ref(undef())

///|
fn projection_for(handoff : V) -> V {
  return obj([
    ("protocol", v("moonflow.run-projection.v3")),
    ("run_id", prop(handoff, "id")),
    ("book_id", prop(prop(handoff, "graph"), "book_id")),
    ("source_digest", prop(handoff, "execution_digest")),
    (
      "items",
      call(prop(prop(handoff, "graph"), "items"), "map", [
        v(fn(item : V) -> V {
          return merge([
            obj([]),
            invoke(global_value("structuredClone"), [item]),
            obj([
              ("status", v("ready")),
              ("attempt_count", v(0)),
              ("request_id", v("")),
              ("active_attempt_id", v("")),
              ("attempt_status", v("")),
              ("result_id", v("")),
              ("output_digest", v("")),
              ("artifacts", sequence([])),
              ("acceptance_review_id", v("")),
              ("acceptance_reviewer_id", v("")),
              ("acceptance_review_artifact", v("")),
            ]),
          ])
        }),
      ]),
    ),
  ])
}

///|
let review_for : Ref[V] = Ref(undef())

///|
fn fixture(run : V) -> V {
  promise(() => {
    let directory : V = wait(() => {
      invoke(prop(prop(api_bindings, "dependency_2"), "mkdtemp"), [
        call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
          call(prop(prop(api_bindings, "dependency_3"), "default"), "tmpdir", []),
          v("moonproj-deliverable-"),
        ]),
      ])
    })
    let settings : V = @host.checked(() => {
      obj([
        ("workspace_root", directory),
        ("model_selector", v("moongate/approved-model")),
        (
          "deliverable_review_file",
          call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
            directory,
            v("review.json"),
          ]),
        ),
        ("moonflow_binary", v("/fixture/moonflow")),
        (
          "catalog_file",
          call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
            directory,
            v("catalog.json"),
          ]),
        ),
        ("moonclaw_gateway", v("http://127.0.0.1:18999")),
      ])
    })
    let calls : V = sequence([])
    let submits : V = sequence([])
    let submitted_invocations : V = sequence([])
    let controls : V = obj([
      ("timeout", v(false)),
      ("lost", v(false)),
      ("noContent", v(false)),
      ("remoteStatus", v("succeeded")),
      ("currentTime", timestamp.val),
      ("failImport", v(false)),
      ("failAfterPrepare", v(false)),
      ("factoryError", v(false)),
    ])
    let root_for : V = v(fn(id : V) -> V {
      return call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
        directory,
        v("data/deliverables"),
        id,
      ])
    })
    let projection_path : V = v(fn(id : V) -> V {
      return call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
        invoke(root_for, [id]),
        v(
          ".moonsuite/products/moonflow/runs/" + string(id) + "/projection.json",
        ),
      ])
    })
    let read_projection : V = v(fn(id : V) -> V {
      promise(() => {
        return call(global_value("JSON"), "parse", [
          wait(() => {
            invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
              invoke(projection_path, [id]),
              v("utf8"),
            ])
          }),
        ])
      })
    })
    let put_value : V = v(fn(file : V, value : V) -> V {
      promise(() => {
        wait(() => {
          invoke(prop(prop(api_bindings, "dependency_2"), "mkdir"), [
            call(
              prop(prop(api_bindings, "dependency_4"), "default"),
              "dirname",
              [file],
            ),
            obj([("recursive", v(true))]),
          ])
        })
        |> ignore
        wait(() => {
          invoke(prop(prop(api_bindings, "dependency_2"), "writeFile"), [
            file,
            if truthy(v(same(v(type_name(value)), v("string")))) {
              value
            } else {
              invoke(prop(prop(api_bindings, "dependency_5"), "json"), [value])
            },
          ])
        })
        |> ignore
        undef()
      })
    })
    let get_handoff : V = v(fn(id : V) -> V {
      promise(() => {
        return call(global_value("JSON"), "parse", [
          wait(() => {
            invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [invoke(root_for, [id]), v("handoff.json")],
              ),
              v("utf8"),
            ])
          }),
        ])
      })
    })
    fn fake_flow(_binary : V, args : V) -> V {
      promise(() => {
        @host.checked(() => call(calls, "push", [lookup(args, v(0))])) |> ignore
        let group_6734 : V = args
        let action : V = opt(group_6734, "0")
        let root : V = opt(group_6734, "1")
        let id_or_graph : V = opt(group_6734, "2")
        if truthy(v(same(action, v("validate-work-graph-capabilities")))) {
          let graph : V = call(global_value("JSON"), "parse", [
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                lookup(args, v(1)),
                v("utf8"),
              ])
            }),
          ])
          let catalog : V = call(global_value("JSON"), "parse", [
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                lookup(args, v(2)),
                v("utf8"),
              ])
            }),
          ])
          let op : V = optional_method(prop(catalog, "operations"), "find", [
            v(fn(o : V) -> V {
              return v(
                same(
                  prop(o, "operation_ref"),
                  prop(lookup(prop(graph, "items"), v(0)), "operation"),
                ),
              )
            }),
          ])
          let accepted : V = @host.checked(() => {
            then_value(
              then_value(
                then_value(
                  then_value(
                    then_value(v(same(prop(catalog, "conformant"), v(true))), () => {
                      invoke(global_value("Boolean"), [op])
                    }),
                    () => {
                      v(
                        string(prop(op, "health_checked_at")) <=
                        string(lookup(args, v(3))),
                      )
                    },
                  ),
                  () => {
                    v(
                      string(prop(op, "health_valid_until")) >=
                      string(lookup(args, v(3))),
                    )
                  },
                ),
                () => {
                  v(
                    same(
                      prop(op, "authority"),
                      prop(
                        lookup(prop(graph, "items"), v(0)),
                        "requested_authority",
                      ),
                    ),
                  )
                },
              ),
              () => v(same(prop(op, "adapter_id"), v("moonclaw-agent-goal-v1"))),
            )
          })
          return @host.checked(() => {
            obj([
              ("contract_id", v("moonflow.graph-capability-report.v1")),
              ("graph_id", prop(graph, "graph_id")),
              ("catalog_id", prop(catalog, "catalog_id")),
              ("accepted", accepted),
              (
                "bindings",
                if truthy(accepted) {
                  call(prop(graph, "items"), "map", [
                    v(fn(item : V) -> V {
                      return obj([
                        ("work_item_id", prop(item, "work_item_id")),
                        ("operation_ref", prop(item, "operation")),
                        ("adapter_id", prop(op, "adapter_id")),
                        ("input_schema_ref", prop(op, "input_schema_ref")),
                        ("output_schema_ref", prop(op, "output_schema_ref")),
                        ("authority", prop(op, "authority")),
                        ("claim_ceiling", prop(op, "claim_ceiling")),
                        ("review_required", prop(op, "review_required")),
                      ])
                    }),
                  ])
                } else {
                  sequence([])
                },
              ),
            ])
          })
        }
        if truthy(v(same(action, v("import-conformant-graph")))) {
          if truthy(prop(controls, "failImport")) {
            return @host.reject(
              invoke(global_value("Error"), [
                v("Fixture native import unavailable"),
              ]),
            )
          }
          let graph : V = call(global_value("JSON"), "parse", [
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                id_or_graph,
                v("utf8"),
              ])
            }),
          ])
          ({
            let pending_item = invoke(put_value, [
              invoke(projection_path, [prop(graph, "graph_id")]),
              projection_for(
                wait(() => invoke(get_handoff, [prop(graph, "graph_id")])),
              ),
            ])
            wait(() => pending_item)
          })
          |> ignore
          return obj([])
        }
        let id : V = id_or_graph
        let projection : V = wait(() => invoke(read_projection, [id]))
        if truthy(v(same(action, v("prepare-next")))) {
          for item in entries(prop(projection, "items")) {
            if truthy(
                @host.checked(() => {
                  then_value(v(same(prop(item, "status"), v("ready"))), () => {
                    call(prop(item, "depends_on"), "every", [
                      v(fn(dep : V) -> V {
                        return v(
                          same(
                            prop(
                              call(prop(projection, "items"), "find", [
                                v(fn(i : V) -> V {
                                  return v(same(prop(i, "work_item_id"), dep))
                                }),
                              ]),
                              "status",
                            ),
                            v("accepted"),
                          ),
                        )
                      }),
                    ])
                  })
                }),
              ) {
              let refs : V = @host.checked(() => {
                sequence(
                  spread([
                    v(
                      call(global_value("Array"), "from", [
                        make(global_value("Set"), [
                          sequence(
                            spread([
                              v(
                                call(global_value("Array"), "from", [
                                  prop(item, "input_artifacts"),
                                ]),
                              ),
                              v(
                                call(global_value("Array"), "from", [
                                  call(prop(item, "depends_on"), "flatMap", [
                                    v(fn(dep : V) -> V {
                                      return prop(
                                        call(
                                          prop(projection, "items"),
                                          "find",
                                          [
                                            v(fn(i : V) -> V {
                                              return v(
                                                same(
                                                  prop(i, "work_item_id"),
                                                  dep,
                                                ),
                                              )
                                            }),
                                          ],
                                        ),
                                        "artifacts",
                                      )
                                    }),
                                  ]),
                                ]),
                              ),
                            ]).cast(),
                          ),
                        ]),
                      ]),
                    ),
                  ]).cast(),
                )
              })
              let parts : V = sequence([])
              for ref_value in entries(refs) {
                call(parts, "push", [
                  v(
                    string(ref_value) +
                    "|" +
                    string(
                      invoke(prop(prop(api_bindings, "dependency_5"), "sha"), [
                        wait(() => {
                          invoke(
                            prop(prop(api_bindings, "dependency_2"), "readFile"),
                            [
                              call(
                                prop(
                                  prop(api_bindings, "dependency_4"),
                                  "default",
                                ),
                                "join",
                                [root, ref_value],
                              ),
                            ],
                          )
                        }),
                      ]),
                    ),
                  ),
                ])
                |> ignore
              }
              let digest : V = @host.checked(() => {
                invoke(prop(prop(api_bindings, "dependency_5"), "sha"), [
                  call(parts, "join", [v("\n")]),
                ])
              })
              @host.checked(() => {
                call(global_value("Object"), "assign", [
                  item,
                  obj([
                    ("status", v("active")),
                    ("attempt_count", v(1)),
                    (
                      "request_id",
                      v(
                        "request-" +
                        string(id) +
                        "-" +
                        string(prop(item, "work_item_id")) +
                        "-a1",
                      ),
                    ),
                    (
                      "active_attempt_id",
                      v("attempt-" + string(prop(item, "work_item_id")) + "-1"),
                    ),
                    (
                      "idempotency_key",
                      v(
                        string(id) +
                        "/" +
                        string(prop(item, "work_item_id")) +
                        "/1/" +
                        string(digest),
                      ),
                    ),
                    ("input_digest", digest),
                    ("attempt_status", v("submitted")),
                  ]),
                ])
              })
              |> ignore
              let request : V = merge([
                obj([]),
                item,
                obj([
                  ("run_id", id),
                  ("book_id", prop(projection, "book_id")),
                  ("attempt_id", prop(item, "active_attempt_id")),
                  ("input_artifacts", refs),
                  ("created_at", lookup(args, v(4))),
                ]),
              ])
              wait(() => {
                invoke(put_value, [
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [
                      root,
                      v(
                        ".moonsuite/products/moonflow/runs/" +
                        string(id) +
                        "/dispatch/" +
                        string(prop(item, "request_id")) +
                        ".request.json",
                      ),
                    ],
                  ),
                  request,
                ])
              })
              |> ignore
            }
          }
        } else if truthy(v(same(action, v("reconcile-attempt")))) {
          let receipt : V = call(global_value("JSON"), "parse", [
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                lookup(args, v(3)),
                v("utf8"),
              ])
            }),
          ])
          let item : V = @host.checked(() => {
            call(prop(projection, "items"), "find", [
              v(fn(i : V) -> V {
                return v(
                  same(prop(i, "request_id"), prop(receipt, "request_id")),
                )
              }),
            ])
          })
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
              item,
              v("fixture result must match a prepared native request"),
            ])
          })
          |> ignore
          let states : V = obj([
            ("submitted", v("active")),
            ("running", v("active")),
            ("succeeded", v("review")),
            ("failed", v("failed")),
            ("cancelled", v("cancelled")),
            ("unknown", v("blocked")),
          ])
          @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
              lookup(states, prop(receipt, "status")),
              v("fixture must use an actual native attempt status"),
            ])
          })
          |> ignore
          @host.checked(() => {
            call(global_value("Object"), "assign", [
              item,
              obj([
                ("status", lookup(states, prop(receipt, "status"))),
                ("attempt_status", prop(receipt, "status")),
                ("result_id", prop(receipt, "result_id")),
                (
                  "output_digest",
                  if truthy(v(same(prop(receipt, "status"), v("succeeded")))) {
                    prop(receipt, "output_digest")
                  } else {
                    prop(item, "output_digest")
                  },
                ),
                (
                  "artifacts",
                  sequence(
                    spread([
                      v(
                        call(global_value("Array"), "from", [
                          make(global_value("Set"), [
                            sequence(
                              spread([
                                v(
                                  call(global_value("Array"), "from", [
                                    prop(item, "artifacts"),
                                  ]),
                                ),
                                v(
                                  call(global_value("Array"), "from", [
                                    prop(receipt, "output_artifacts"),
                                  ]),
                                ),
                              ]).cast(),
                            ),
                          ]),
                        ]),
                      ),
                    ]).cast(),
                  ),
                ),
                (
                  "blocker",
                  if truthy(v(same(prop(receipt, "status"), v("unknown")))) {
                    v("adapter outcome unknown; reconciliation required")
                  } else {
                    fallback(prop(receipt, "error_kind"), () => v(""))
                  },
                ),
              ]),
            ])
          })
          |> ignore
        } else {
          return @host.reject(
            invoke(global_value("Error"), [
              v("Unknown fixture command " + string(action)),
            ]),
          )
        }
        wait(() => {
          invoke(put_value, [invoke(projection_path, [id]), projection])
        })
        |> ignore
        if truthy(
            then_value(v(same(action, v("prepare-next"))), () => {
              prop(controls, "failAfterPrepare")
            }),
          ) {
          return @host.reject(
            invoke(global_value("Error"), [
              v("Fixture interrupted after native preparation"),
            ]),
          )
        }
        return projection
      })
    }
    let receipts : V = @host.checked(() => make(global_value("Map"), []))
    let success_receipts : V = @host.checked(() => make(global_value("Map"), []))
    let gateway_factory : V = v(fn() -> V {
      if truthy(prop(controls, "factoryError")) {
        return throw_value(
          invoke(global_value("Error"), [
            v("Fixture gateway configuration rejected before submission"),
          ]),
        )
      }
      return v(fn(action : V, invocation : V) -> V {
        promise(() => {
          let request : V = prop(invocation, "request")
          let key : V = prop(request, "request_id")
          if truthy(v(same(action, v("submit")))) {
            @host.checked(() => call(submits, "push", [key])) |> ignore
            @host.checked(() => {
              call(submitted_invocations, "push", [
                invoke(global_value("structuredClone"), [invocation]),
              ])
            })
            |> ignore
            let ref_value : V = v(
              "outputs/" + string(prop(request, "work_item_id")) + ".md",
            )
            let text : V = v(
              "# " +
              string(prop(request, "work_item_id")) +
              "\nReviewed content for " +
              string(prop(request, "run_id")) +
              "\n",
            )
            wait(() => {
              invoke(put_value, [
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [invoke(root_for, [prop(request, "run_id")]), ref_value],
                ),
                text,
              ])
            })
            |> ignore
            let goal_ref : V = v(
              ".moonsuite/products/moonclaw/agent-goal-receipts/" +
              string(prop(request, "work_item_id")) +
              ".json",
            )
            let journal_ref : V = v(
              ".moonsuite/products/moonclaw/mooncode/sessions/" +
              string(prop(prop(invocation, "input"), "session_id")) +
              "/journal.jsonl",
            )
            let journal : V = @host.checked(() => {
              invoke(prop(prop(api_bindings, "dependency_5"), "json"), [
                obj([("artifact_ref", ref_value)]),
              ])
            })
            wait(() => {
              invoke(put_value, [
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [invoke(root_for, [prop(request, "run_id")]), journal_ref],
                ),
                journal,
              ])
            })
            |> ignore
            let goal : V = @host.checked(() => {
              invoke(prop(prop(api_bindings, "dependency_5"), "json"), [
                obj([
                  ("contract_id", v("moonclaw.agent-goal-execution-receipt.v1")),
                  ("operation_ref", prop(request, "operation")),
                  ("execution_status", v("succeeded")),
                  ("goal_outcome", v("achieved")),
                  ("acceptance_status", v("review-required")),
                  ("session_id", prop(prop(invocation, "input"), "session_id")),
                  ("goal_id", prop(prop(invocation, "input"), "goal_id")),
                  ("receipt_ref", goal_ref),
                  ("journal_ref", journal_ref),
                  (
                    "artifact_evidence",
                    sequence(
                      spread([
                        sequence([
                          obj([
                            ("ref", journal_ref),
                            (
                              "digest",
                              invoke(
                                prop(prop(api_bindings, "dependency_5"), "sha"),
                                [journal],
                              ),
                            ),
                          ]),
                        ]),
                        v(
                          call(global_value("Array"), "from", [
                            if truthy(prop(controls, "noContent")) {
                              sequence([])
                            } else {
                              sequence([
                                obj([
                                  ("ref", ref_value),
                                  (
                                    "digest",
                                    invoke(
                                      prop(
                                        prop(api_bindings, "dependency_5"),
                                        "sha",
                                      ),
                                      [text],
                                    ),
                                  ),
                                ]),
                              ])
                            },
                          ]),
                        ),
                      ]).cast(),
                    ),
                  ),
                ]),
              ])
            })
            wait(() => {
              invoke(put_value, [
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [invoke(root_for, [prop(request, "run_id")]), goal_ref],
                ),
                goal,
              ])
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(prop(invocation, "input"), "workspace_root"),
                  invoke(root_for, [prop(request, "run_id")]),
                  v("goal and gateway artifacts share the exact Flow run root"),
                ],
              )
            })
            |> ignore
            let receipt : V = @host.checked(() => {
              obj([
                ("contract_id", v("moonclaw.capability-invocation-receipt.v1")),
                ("request_id", key),
                ("attempt_id", prop(request, "attempt_id")),
                ("idempotency_key", prop(request, "idempotency_key")),
                ("product_id", prop(request, "product_id")),
                ("operation_ref", prop(request, "operation")),
                ("adapter_id", prop(invocation, "adapter_id")),
                ("input_digest", prop(request, "input_digest")),
                ("status", v("succeeded")),
                (
                  "result_id",
                  v("result-" + string(prop(request, "attempt_id"))),
                ),
                (
                  "output_digest",
                  invoke(prop(prop(api_bindings, "dependency_5"), "sha"), [
                    v(
                      string(goal_ref) +
                      "|" +
                      string(
                        invoke(
                          prop(prop(api_bindings, "dependency_5"), "sha"),
                          [goal],
                        ),
                      ) +
                      "\n" +
                      string(journal_ref) +
                      "|" +
                      string(
                        invoke(
                          prop(prop(api_bindings, "dependency_5"), "sha"),
                          [journal],
                        ),
                      ),
                    ),
                  ]),
                ),
                ("output_artifacts", sequence([goal_ref, journal_ref])),
                ("external_job_id", v("fixture-job")),
                ("error_kind", v("")),
                ("compensable", v(false)),
                ("recorded_at", timestamp.val),
              ])
            })
            @host.checked(() => call(success_receipts, "set", [key, receipt]))
            |> ignore
            let returned : V = if truthy(
                v(same(prop(controls, "remoteStatus"), v("succeeded"))),
              ) {
              receipt
            } else {
              merge([
                obj([]),
                receipt,
                obj([
                  ("status", prop(controls, "remoteStatus")),
                  (
                    "result_id",
                    v(
                      string(prop(receipt, "result_id")) +
                      "-" +
                      string(prop(controls, "remoteStatus")),
                    ),
                  ),
                  ("output_digest", v("")),
                  ("output_artifacts", sequence([])),
                  (
                    "error_kind",
                    if truthy(
                        v(same(prop(controls, "remoteStatus"), v("failed"))),
                      ) {
                      v("fixture-adapter-failure")
                    } else {
                      v("")
                    },
                  ),
                ]),
              ])
            }
            @host.checked(() => call(receipts, "set", [key, returned]))
            |> ignore
            if truthy(prop(controls, "timeout")) {
              return @host.reject(
                invoke(global_value("Error"), [
                  v("fixture timeout after submit"),
                ]),
              )
            }
            return returned
          }
          if truthy(
              @host.checked(() => {
                then_value(
                  then_value(v(same(action, v("reconcile"))), () => {
                    v(same(prop(controls, "remoteStatus"), v("succeeded")))
                  }),
                  () => call(success_receipts, "has", [key]),
                )
              }),
            ) {
            @host.checked(() => {
              call(receipts, "set", [key, call(success_receipts, "get", [key])])
            })
            |> ignore
          }
          if truthy(prop(controls, "lost")) {
            return absent
          }
          return @host.checked(() => {
            fallback(call(receipts, "get", [key]), () => absent)
          })
        })
      })
    })
    wait(() => {
      invoke(put_value, [
        prop(settings, "catalog_file"),
        obj([
          ("contract_id", v("moonflow.capability-catalog.v1")),
          ("catalog_id", v("fixture-catalog")),
          ("compiled_at", timestamp.val),
          ("conformant", v(true)),
          (
            "products",
            sequence([
              obj([
                ("product_id", v("moonclaw")),
                ("pack_id", v("moonclaw")),
                ("pack_version", v("0.1.5")),
              ]),
            ]),
          ),
          ("issues", sequence([])),
          (
            "operations",
            sequence([
              obj([
                ("operation_ref", v("moonclaw/agent.goal.execute@0.1.5")),
                ("product_id", v("moonclaw")),
                ("pack_id", v("moonclaw")),
                ("pack_version", v("0.1.5")),
                ("tool_id", v("agent.goal.execute")),
                ("adapter_id", v("moonclaw-agent-goal-v1")),
                ("protocol", v("moonflow.adapter.v2")),
                ("authority", v("workspace-mutation")),
                (
                  "input_schema_ref",
                  v("moonclaw/agent-goal-execution-request@1.0.0"),
                ),
                (
                  "output_schema_ref",
                  v("moonclaw/agent-goal-execution-receipt@1.0.0"),
                ),
                ("claim_ceiling", v("digital-artifact")),
                ("idempotent", v(true)),
                ("review_required", v(true)),
                ("supports_cancel", v(true)),
                ("supports_reconcile", v(true)),
                ("health_checked_at", timestamp.val),
                ("health_valid_until", v("2026-10-12T10:00:00Z")),
                ("health_evidence_ref", v("health/fixture.json")),
                (
                  "health_evidence_digest",
                  invoke(prop(prop(api_bindings, "dependency_5"), "sha"), [
                    v("fixture-health-only"),
                  ]),
                ),
              ]),
            ]),
          ),
        ]),
      ])
    })
    |> ignore
    let api : V = {
      let arguments : FixedArray[V] = [
        obj([
          (
            "data",
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [directory, v("data")],
              )
            }),
          ),
          ("config", v(fn() -> V { promise(() => { return settings }) })),
          (
            "readOperatorJson",
            v(fn(file : V) -> V {
              promise(() => {
                return call(global_value("JSON"), "parse", [
                  wait(() => {
                    invoke(
                      prop(prop(api_bindings, "dependency_2"), "readFile"),
                      [file, v("utf8")],
                    )
                  }),
                ])
              })
            }),
          ),
          ("runMoonflow", v(fake_flow)),
          ("now", v(fn() -> V { return prop(controls, "currentTime") })),
          ("gatewayFactory", gateway_factory),
        ]),
      ]
      @host.checked(() => {
        invoke(
          prop(prop(api_bindings, "dependency_6"), "createDeliverableHost"),
          arguments,
        )
      })
    }
    fn create() -> V {
      promise(() => {
        return @host.checked(() => {
          call(api, "act", [
            v("create"),
            obj([
              (
                "planText",
                invoke(prop(prop(api_bindings, "dependency_5"), "json"), [
                  plan(),
                ]),
              ),
              ("outcome", v("A reviewed launch brief")),
              ("workspaceRoot", directory),
              ("modelSelector", prop(settings, "model_selector")),
            ]),
          ])
        })
      })
    }
    fn approve(id : V, arg_1 : V) -> V {
      promise(() => {
        let provider : V = default_value(arg_1, () => v(false))
        @host.checked(() => {
          put(settings, "moonclaw_workspace_root", invoke(root_for, [id]))
        })
        |> ignore
        let handoff : V = wait(() => invoke(get_handoff, [id]))
        wait(() => {
          invoke(put_value, [
            prop(settings, "deliverable_review_file"),
            merge([
              obj([]),
              invoke(review_for.val, [handoff]),
              obj([("provider_calls_approved", provider)]),
            ]),
          ])
        })
        |> ignore
        undef()
      })
    }
    fn accept(id : V, task_id : V) -> V {
      promise(() => {
        let p : V = wait(() => invoke(read_projection, [id]))
        let item : V = @host.checked(() => {
          call(prop(p, "items"), "find", [
            v(fn(i : V) -> V {
              return v(same(prop(i, "work_item_id"), task_id))
            }),
          ])
        })
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(item, "status"),
            v("review"),
            v("synthetic review must not precede output"),
          ])
        })
        |> ignore
        let ref_value : V = v("reviews/" + string(task_id) + ".json")
        let review : V = @host.checked(() => {
          obj([
            ("contract_id", v("moonflow.acceptance-review.v1")),
            ("decision", v("accepted")),
            ("review_id", v("review-" + string(task_id))),
            ("reviewer_id", v("independent-reviewer")),
            ("review_authority_id", v("fixture-only")),
            ("run_id", id),
            ("work_item_id", task_id),
            ("declaration_id", prop(item, "declaration_id")),
            ("result_id", prop(item, "result_id")),
            ("attempt_id", prop(item, "active_attempt_id")),
            ("output_digest", prop(item, "output_digest")),
            ("receipt_artifact", ref_value),
            (
              "criteria",
              call(prop(item, "acceptance_criteria"), "map", [
                v(fn(criterion : V) -> V {
                  return obj([
                    ("criterion", criterion),
                    ("satisfied", v(true)),
                    (
                      "evidence_refs",
                      sequence(
                        spread([
                          v(
                            call(global_value("Array"), "from", [
                              prop(item, "artifacts"),
                            ]),
                          ),
                        ]).cast(),
                      ),
                    ),
                    ("note", v("Synthetic reviewer checked fixture output")),
                  ])
                }),
              ]),
            ),
          ])
        })
        wait(() => {
          invoke(put_value, [
            call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
              invoke(root_for, [id]),
              ref_value,
            ]),
            review,
          ])
        })
        |> ignore
        @host.checked(() => {
          call(global_value("Object"), "assign", [
            item,
            obj([
              ("status", v("accepted")),
              ("acceptance_review_id", prop(review, "review_id")),
              ("acceptance_reviewer_id", prop(review, "review_authority_id")),
              ("acceptance_review_artifact", ref_value),
              (
                "artifacts",
                sequence(
                  spread([
                    v(
                      call(global_value("Array"), "from", [
                        prop(item, "artifacts"),
                      ]),
                    ),
                    sequence([ref_value]),
                  ]).cast(),
                ),
              ),
            ]),
          ])
        })
        |> ignore
        wait(() => invoke(put_value, [invoke(projection_path, [id]), p]))
        |> ignore
        undef()
      })
    }
    let attempted = wrap_async(() => {
      return wait(() => {
        invoke(run, [
          obj([
            ("api", api),
            ("directory", directory),
            ("settings", settings),
            ("create", v(create)),
            ("approve", v(approve)),
            ("accept", v(accept)),
            ("rootFor", root_for),
            ("getHandoff", get_handoff),
            ("put", put_value),
            ("readProjection", read_projection),
            ("projectionPath", projection_path),
            ("submits", submits),
            ("submittedInvocations", submitted_invocations),
            ("calls", calls),
            ("controls", controls),
          ]),
        ])
      })
    })
    wait(() => {
      invoke(prop(prop(api_bindings, "dependency_2"), "rm"), [
        directory,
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
fn finish(f : V, id : V) -> V {
  promise(() => {
    wait(() => call(f, "approve", [id, v(true)])) |> ignore
    wait(() => call(prop(f, "api"), "act", [v("prepare"), obj([("id", id)])]))
    |> ignore
    for task in entries(sequence([v("research"), v("design")])) {
      wait(() => {
        call(prop(f, "api"), "act", [
          v("dispatch"),
          obj([("id", id), ("taskId", task)]),
        ])
      })
      |> ignore
      wait(() => call(f, "accept", [id, task])) |> ignore
    }
    wait(() => call(prop(f, "api"), "act", [v("prepare"), obj([("id", id)])]))
    |> ignore
    wait(() => {
      call(prop(f, "api"), "act", [
        v("dispatch"),
        obj([("id", id), ("taskId", v("write"))]),
      ])
    })
    |> ignore
    wait(() => call(f, "accept", [id, v("write")])) |> ignore
    undef()
  })
}

///|
fn refresh_catalog(f : V, arg_1 : V, arg_2 : V) -> V {
  promise(() => {
    let checked_value : V = default_value(arg_1, () => v("2026-10-12T11:00:00Z"))
    let until : V = default_value(arg_2, () => v("2026-10-12T12:00:00Z"))
    let catalog : V = call(global_value("JSON"), "parse", [
      wait(() => {
        invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
          prop(prop(f, "settings"), "catalog_file"),
          v("utf8"),
        ])
      }),
    ])
    @host.checked(() => put(catalog, "compiled_at", checked_value)) |> ignore
    @host.checked(() => put(catalog, "conformant", v(true))) |> ignore
    @host.checked(() => {
      call(global_value("Object"), "assign", [
        lookup(prop(catalog, "operations"), v(0)),
        obj([
          ("health_checked_at", checked_value),
          ("health_valid_until", until),
          ("health_evidence_ref", v("health/refreshed.json")),
          (
            "health_evidence_digest",
            invoke(prop(prop(api_bindings, "dependency_5"), "sha"), [
              v("refreshed-" + string(checked_value)),
            ]),
          ),
        ]),
      ])
    })
    |> ignore
    wait(() => {
      call(f, "put", [prop(prop(f, "settings"), "catalog_file"), catalog])
    })
    |> ignore
    return catalog
  })
}

///|
fn capacity_plan() -> V {
  let value : V = plan()
  put(lookup(prop(value, "tasks"), v(1)), "owner_id", v("owner-a")) |> ignore
  return value
}

///|
let specialist_specs : Ref[V] = Ref(undef())

///|
fn panel_harness() -> V {
  let nodes : V = make(global_value("Map"), [])
  let node : V = v(fn(key : V, arg_1 : V) -> V {
    let dataset : V = default_value(arg_1, () => obj([]))
    if truthy(v(!truthy(call(nodes, "has", [key])))) {
      call(nodes, "set", [
        key,
        obj([
          ("dataset", dataset),
          ("value", v("")),
          ("events", obj([])),
          (
            "addEventListener",
            @host.wrap_method(fn(receiver : V, args_list : V) -> V {
              let type_value : V = @host.prop(args_list, "0")
              let listener : V = @host.prop(args_list, "1")
              put(prop(receiver, "events"), string(type_value), listener)
              |> ignore
              undef()
            }),
          ),
        ]),
      ])
      |> ignore
    }
    return call(nodes, "get", [key])
  })
  let fields : V = call(sequence([v(0), v(1)]), "flatMap", [
    v(fn(index : V) -> V {
      return call(
        sequence([v("name"), v("owner_id"), v("criteria"), v("evidence")]),
        "map",
        [
          v(fn(field : V) -> V {
            return invoke(node, [
              v(string(index) + "-" + string(field)),
              obj([
                ("specialistRow", invoke(global_value("String"), [index])),
                ("specialistField", field),
              ]),
            ])
          }),
        ],
      )
    }),
  ])
  let integration : V = invoke(node, [v("integration")])
  let saved : V = invoke(node, [v("saved")])
  let submit : V = invoke(node, [
    v("submit"),
    obj([("action", v("specialists"))]),
  ])
  let add : V = invoke(node, [v("add"), obj([("action", v("specialist-add"))])])
  let remove : V = invoke(node, [
    v("remove"),
    obj([("action", v("specialist-remove")), ("row", v("2"))]),
  ])
  let host : V = obj([
    ("innerHTML", v("")),
    (
      "querySelectorAll",
      v(fn(selector : V) -> V {
        return if truthy(v(same(selector, v("[data-specialist-field]")))) {
          fields
        } else if truthy(v(same(selector, v("[data-action]")))) {
          sequence([submit, add, remove])
        } else {
          sequence([])
        }
      }),
    ),
    (
      "querySelector",
      v(fn(selector : V) -> V {
        return if truthy(v(same(selector, v("[data-specialist-task]")))) {
          integration
        } else if truthy(v(same(selector, v("[data-select]")))) {
          saved
        } else {
          absent
        }
      }),
    ),
  ])
  let input : V = v(fn(index : V, field : V, value : V) -> V {
    let n : V = invoke(node, [v(string(index) + "-" + string(field))])
    put(n, "value", value) |> ignore
    call(
      prop(n, "events"),
      string(
        if truthy(v(same(field, v("owner_id")))) {
          v("change")
        } else {
          v("input")
        },
      ),
      [obj([("target", n)])],
    )
    |> ignore
    undef()
  })
  let fill : V = v(fn() -> V {
    for index = v(0)
        truthy(v(number(index) < 2.0))
        index = v(number(index) + 1.0) {
      invoke(input, [
        index,
        v("name"),
        v("Contribution " + string(combine(index, v(1)))),
      ])
      |> ignore
      invoke(input, [
        index,
        v("owner_id"),
        if truthy(index) {
          v("owner-b")
        } else {
          v("owner-a")
        },
      ])
      |> ignore
      invoke(input, [
        index,
        v("criteria"),
        v("Verify source claims\nCheck alternatives"),
      ])
      |> ignore
      invoke(input, [index, v("evidence"), v("Source notes")]) |> ignore
    }
    undef()
  })
  return obj([
    ("host", host),
    ("integration", integration),
    ("saved", saved),
    ("submit", submit),
    ("add", add),
    ("remove", remove),
    ("input", input),
    ("fill", fill),
  ])
}

///|
let same_owner_specs : Ref[V] = Ref(undef())

///|
fn capacity_panel_harness() -> V {
  let mut html : V = v("")
  let mut controls : V = obj([])
  let unescape : V = v(fn(text : V) -> V {
    return call(
      call(
        call(
          call(
            call(text, "replace", [
              make(global_value("RegExp"), [v("&quot;"), v("g")]),
              v("\""),
            ]),
            "replace",
            [make(global_value("RegExp"), [v("&#39;"), v("g")]), v("'")],
          ),
          "replace",
          [make(global_value("RegExp"), [v("&lt;"), v("g")]), v("<")],
        ),
        "replace",
        [make(global_value("RegExp"), [v("&gt;"), v("g")]), v(">")],
      ),
      "replace",
      [make(global_value("RegExp"), [v("&amp;"), v("g")]), v("&")],
    )
  })
  let node : V = v(fn(dataset : V, arg_1 : V) -> V {
    let value : V = default_value(arg_1, () => v(""))
    return obj([
      ("dataset", dataset),
      ("value", value),
      ("events", obj([])),
      (
        "addEventListener",
        @host.wrap_method(fn(receiver : V, args_list : V) -> V {
          let type_value : V = @host.prop(args_list, "0")
          let handler : V = @host.prop(args_list, "1")
          put(prop(receiver, "events"), string(type_value), handler) |> ignore
          undef()
        }),
      ),
    ])
  })
  let host : V = accessor(
    obj([
      (
        "innerHTML",
        v(fn(value : V) -> V {
          ({
            html = value
            html
          })
          |> ignore
          ({
            controls = obj([])
            controls
          })
          |> ignore
          if truthy(call(html, "includes", [v("data-select")])) {
            put(controls, "saved", invoke(node, [obj([])])) |> ignore
          }
          let field : V = call(html, "match", [
            make(global_value("RegExp"), [
              v(
                "<textarea data-field=\"ownerLimits\"[^>]*>([\\s\\S]*?)<\\/textarea>",
              ),
              v(""),
            ]),
          ])
          if truthy(field) {
            put(
              controls,
              "limits",
              invoke(node, [
                obj([("field", v("ownerLimits"))]),
                invoke(unescape, [lookup(field, v(1))]),
              ]),
            )
            |> ignore
          }
          if truthy(call(html, "includes", [v("data-action=\"capacity\"")])) {
            put(
              controls,
              "capacity",
              invoke(node, [obj([("action", v("capacity"))])]),
            )
            |> ignore
          }
          undef()
        }),
      ),
      (
        "querySelectorAll",
        v(fn(selector : V) -> V {
          return if truthy(v(same(selector, v("[data-field]")))) {
            call(sequence([prop(controls, "limits")]), "filter", [
              global_value("Boolean"),
            ])
          } else if truthy(v(same(selector, v("[data-action]")))) {
            call(sequence([prop(controls, "capacity")]), "filter", [
              global_value("Boolean"),
            ])
          } else {
            sequence([])
          }
        }),
      ),
      (
        "querySelector",
        v(fn(selector : V) -> V {
          return if truthy(v(same(selector, v("[data-select]")))) {
            prop(controls, "saved")
          } else if truthy(v(same(selector, v("[data-field=\"ownerLimits\"]")))) {
            prop(controls, "limits")
          } else {
            absent
          }
        }),
      ),
    ]),
    "innerHTML",
    v(fn() -> V { return html }),
  )
  return accessor(
    obj([
      ("host", host),
      (
        "select",
        v(fn(id : V) -> V {
          put(prop(controls, "saved"), "value", id) |> ignore
          call(prop(prop(controls, "saved"), "events"), "change", [
            obj([("target", prop(controls, "saved"))]),
          ])
          |> ignore
          undef()
        }),
      ),
      (
        "input",
        v(fn(value : V) -> V {
          put(prop(controls, "limits"), "value", value) |> ignore
          call(prop(prop(controls, "limits"), "events"), "input", [
            obj([("target", prop(controls, "limits"))]),
          ])
          |> ignore
          undef()
        }),
      ),
    ]),
    "controls",
    v(fn() -> V { return controls }),
  )
}

///|
let local_evidence : Ref[V] = Ref(undef())

///|
let evidence_payload : Ref[V] = Ref(undef())

///|
fn create_evidence(f : V, arg_1 : V) -> V {
  promise(() => {
    let files : V = default_value(arg_1, () => {
      sequence([invoke(local_evidence.val, [])])
    })
    let payload : V = @host.checked(() => {
      invoke(evidence_payload.val, [prop(f, "directory"), files])
    })
    let preview : V = wait(() => {
      call(prop(f, "api"), "act", [v("preview"), payload])
    })
    return @host.checked(() => {
      call(prop(f, "api"), "act", [
        v("create"),
        merge([
          obj([]),
          payload,
          obj([("previewDigest", prop(preview, "execution_digest"))]),
        ]),
      ])
    })
  })
}

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  @host.set_thrower(prop(bindings, "throwValue"))
  timestamp.val = v("2026-10-12T09:00:00Z")
  make_value.val = v(fn(arg_0 : V) -> V {
    let value : V = default_value(arg_0, () => plan())
    return invoke(
      prop(prop(api_bindings, "dependency_5"), "compileDeliverable"),
      [
        obj([
          (
            "planText",
            invoke(prop(prop(api_bindings, "dependency_5"), "json"), [value]),
          ),
          ("outcome", v("A reviewed launch brief")),
          ("workspaceRoot", v("/tmp/approved")),
          ("modelSelector", v("moongate/approved-model")),
          ("recordedAt", timestamp.val),
          ("artifactRoot", v("/tmp/approved/data/deliverables")),
        ]),
      ],
    )
  })
  review_for.val = v(fn(handoff : V) -> V {
    return obj([
      ("contract_id", v("moonproj.deliverable-review.v1")),
      ("decision", v("approved")),
      ("execution_digest", prop(handoff, "execution_digest")),
      ("reviewer_id", v("operator")),
      ("reviewed_at", timestamp.val),
      ("provider_calls_approved", v(false)),
    ])
  })
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "native plan becomes an owned dependency graph without declaring execution or authenticated assignment",
    ),
    v(fn() -> V {
      let handoff : V = invoke(make_value.val, [])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(lookup(prop(prop(handoff, "graph"), "items"), v(2)), "depends_on"),
        sequence([v("research"), v("design")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(
          lookup(prop(prop(handoff, "graph"), "items"), v(2)),
          "acceptance_criteria",
        ),
        sequence([v("write criterion is met")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(lookup(prop(prop(handoff, "source"), "tasks"), v(1)), "owner_name"),
        v("Bao"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          lookup(prop(handoff, "requests"), v("inputs/research.json")),
          "role",
        ),
        v("mooncode"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          prop(
            lookup(prop(handoff, "requests"), v("inputs/write.json")),
            "profile",
          ),
          "web_search",
        ),
        v(false),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        lookup(
          prop(
            prop(
              lookup(prop(handoff, "requests"), v("inputs/write.json")),
              "profile",
            ),
            "instructions",
          ),
          v(1),
        ),
        make(global_value("RegExp"), [v("projection.json"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          lookup(
            prop(
              invoke(
                prop(prop(api_bindings, "dependency_5"), "projectDeliverable"),
                [handoff, absent],
              ),
              "tasks",
            ),
            v(0),
          ),
          "dispatchable",
        ),
        v(false),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          invoke(
            prop(prop(api_bindings, "dependency_5"), "projectDeliverable"),
            [handoff, absent],
          ),
          "status",
        ),
        v("awaiting_import"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(invoke(make_value.val, []), "id"),
        prop(handoff, "id"),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "invalid graph ownership, missing prerequisites, cycles, scoped criteria and authority fail closed",
    ),
    v(fn() -> V {
      for
        mutate in entries(
          sequence([
            v(fn(p : V) -> V {
              put(lookup(prop(p, "tasks"), v(0)), "task_id", v("..")) |> ignore
              undef()
            }),
            v(fn(p : V) -> V {
              put(lookup(prop(p, "tasks"), v(0)), "owner_id", v("unknown"))
              |> ignore
              undef()
            }),
            v(fn(p : V) -> V {
              put(
                lookup(prop(p, "tasks"), v(0)),
                "dependencies",
                sequence([v("missing")]),
              )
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
              call(prop(p, "tasks"), "push", [lookup(prop(p, "tasks"), v(0))])
              |> ignore
              undef()
            }),
            v(fn(p : V) -> V {
              put(
                lookup(prop(p, "acceptance_gates"), v(0)),
                "scope_id",
                v("design"),
              )
              |> ignore
              undef()
            }),
            v(fn(p : V) -> V {
              put(
                lookup(prop(p, "acceptance_gates"), v(0)),
                "criteria",
                sequence([]),
              )
              |> ignore
              undef()
            }),
            v(fn(p : V) -> V {
              put(prop(p, "authority_effects"), "work_executed", v(true))
              |> ignore
              undef()
            }),
          ]),
        ) {
        let p : V = plan()
        invoke(mutate, [p]) |> ignore
        call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
          v(fn() -> V { return invoke(make_value.val, [p]) }),
        ])
        |> ignore
      }
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "exact operator review binds model, owner, dependencies and outcome; global configuration is not provider approval",
    ),
    v(fn() -> V {
      let handoff : V = invoke(make_value.val, [])
      let review : V = invoke(review_for.val, [handoff])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          invoke(prop(prop(api_bindings, "dependency_5"), "verifyApproval"), [
            handoff, review,
          ]),
          "reviewer_id",
        ),
        v("operator"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "verifyApproval"),
            [handoff, review, v(true)],
          )
        }),
        make(global_value("RegExp"), [v("explicit approval"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "verifyApproval"),
            [
              handoff,
              merge([
                obj([]),
                review,
                obj([
                  (
                    "execution_digest",
                    invoke(prop(prop(api_bindings, "dependency_5"), "sha"), [
                      v("another"),
                    ]),
                  ),
                ]),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("exact named"), v("")]),
      ])
      |> ignore
      let changed : V = invoke(global_value("structuredClone"), [handoff])
      put(
        lookup(prop(prop(changed, "source"), "tasks"), v(0)),
        "owner_id",
        v("other"),
      )
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "verifyApproval"),
            [changed, review],
          )
        }),
        make(global_value("RegExp"), [v("scope changed"), v("")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "foreign projections and altered declared dependencies never present ready work",
    ),
    v(fn() -> V {
      let handoff : V = invoke(make_value.val, [])
      let projection : V = projection_for(handoff)
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "projectDeliverable"),
            [
              handoff,
              merge([
                obj([]),
                projection,
                obj([
                  (
                    "source_digest",
                    invoke(prop(prop(api_bindings, "dependency_5"), "sha"), [
                      v("old"),
                    ]),
                  ),
                ]),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("exact deliverable"), v("")]),
      ])
      |> ignore
      put(lookup(prop(projection, "items"), v(2)), "depends_on", sequence([]))
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "projectDeliverable"),
            [handoff, projection],
          )
        }),
        make(global_value("RegExp"), [v("declaration changed"), v("")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "fixture workflow: outcome → owned parallel tasks → reviewed dependencies → ready dispatch → assembled actual bytes",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => call(f, "create", []))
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
                [prop(f, "calls"), sequence([])],
              )
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("prepare"),
                      obj([("id", prop(board, "id"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("ENOENT"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => call(f, "approve", [prop(board, "id")])) |> ignore
            let mut current_value : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [
                  call(
                    call(prop(current_value, "tasks"), "filter", [
                      v(fn(t : V) -> V { return prop(t, "dispatchable") }),
                    ]),
                    "map",
                    [v(fn(t : V) -> V { return prop(t, "task_id") })],
                  ),
                  sequence([v("research"), v("design")]),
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
                    return call(prop(f, "api"), "act", [
                      v("dispatch"),
                      obj([("id", prop(board, "id")), ("taskId", v("research"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("explicit approval"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => call(f, "approve", [prop(board, "id"), v(true)]))
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("dispatch"),
                      obj([("id", prop(board, "id")), ("taskId", v("write"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("active MoonFlow"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(board, "id")), ("taskId", v("research"))]),
              ])
            })
            |> ignore
            ({
              current_value = wait(() => {
                call(prop(f, "api"), "act", [
                  v("prepare"),
                  obj([("id", prop(board, "id"))]),
                ])
              })
              current_value
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(prop(current_value, "tasks"), "find", [
                      v(fn(t : V) -> V {
                        return v(same(prop(t, "task_id"), v("write")))
                      }),
                    ]),
                    "dispatchable",
                  ),
                  v(false),
                  v("execution success is not prerequisite acceptance"),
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
                    return call(prop(f, "api"), "act", [
                      v("assemble"),
                      obj([("id", prop(board, "id"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("named review"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => call(f, "accept", [prop(board, "id"), v("research")]))
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(board, "id")), ("taskId", v("design"))]),
              ])
            })
            |> ignore
            wait(() => call(f, "accept", [prop(board, "id"), v("design")]))
            |> ignore
            ({
              current_value = wait(() => {
                call(prop(f, "api"), "act", [
                  v("prepare"),
                  obj([("id", prop(board, "id"))]),
                ])
              })
              current_value
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(prop(current_value, "tasks"), "find", [
                      v(fn(t : V) -> V {
                        return v(same(prop(t, "task_id"), v("write")))
                      }),
                    ]),
                    "dispatchable",
                  ),
                  v(true),
                ],
              )
            })
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(board, "id")), ("taskId", v("write"))]),
              ])
            })
            |> ignore
            wait(() => call(f, "accept", [prop(board, "id"), v("write")]))
            |> ignore
            let assembled : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("assemble"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(prop(prop(assembled, "assembly"), "entries"), "length"),
                  v(3),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(prop(assembled, "assembly"), "customer_accepted"),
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
                  prop(assembled, "text"),
                  make(global_value("RegExp"), [v("Reviewed content"), v("")]),
                ],
              )
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                prop(
                  wait(() => {
                    call(prop(f, "api"), "act", [
                      v("assemble"),
                      obj([("id", prop(board, "id"))]),
                    ])
                  }),
                  "assembly",
                ),
                "content_digest",
              ),
              prop(prop(assembled, "assembly"), "content_digest"),
            ])
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(f, "submits"), "length"), v(3)],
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
      "fixture workflow: timeout/restart uses one attempt and never submits again while the outcome is unknown",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => call(f, "create", []))
            wait(() => call(f, "approve", [prop(board, "id"), v(true)]))
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            |> ignore
            @host.checked(() => put(prop(f, "controls"), "timeout", v(true)))
            |> ignore
            @host.checked(() => put(prop(f, "controls"), "lost", v(true)))
            |> ignore
            let first : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(board, "id")), ("taskId", v("research"))]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(first, "dispatch"), "status"), v("unknown")],
              )
            })
            |> ignore
            let unknown : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(board, "id")), ("taskId", v("research"))]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(unknown, "dispatch"), "status"), v("unknown")],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(f, "submits"), "length"), v(1)],
              )
            })
            |> ignore
            @host.checked(() => put(prop(f, "controls"), "lost", v(false)))
            |> ignore
            let recovered : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(board, "id")), ("taskId", v("research"))]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(recovered, "dispatch"), "status"), v("succeeded")],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(prop(recovered, "tasks"), "find", [
                      v(fn(t : V) -> V {
                        return v(same(prop(t, "task_id"), v("research")))
                      }),
                    ]),
                    "accepted",
                  ),
                  v(false),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(f, "submits"), "length"), v(1)],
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
      "fixture workflow: targeted correction invalidates its downstream output and retains unrelated reviewed bytes",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => call(f, "create", []))
            wait(() => finish(f, prop(board, "id"))) |> ignore
            let before : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("assemble"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            let child : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("rework"),
                obj([
                  ("id", prop(board, "id")),
                  ("taskId", v("research")),
                  (
                    "reason",
                    v("Correct the market size and update the final brief"),
                  ),
                ]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [
                  call(prop(child, "tasks"), "map", [
                    v(fn(t : V) -> V { return prop(t, "task_id") }),
                  ]),
                  sequence([v("research"), v("write")]),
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
                    lookup(prop(prop(child, "graph"), "items"), v(1)),
                    "depends_on",
                  ),
                  sequence([v("research")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(child, "status"), v("awaiting_import")],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    lookup(
                      prop(prop(prop(child, "source"), "rework"), "retained"),
                      v(0),
                    ),
                    "task_id",
                  ),
                  v("design"),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
                call(
                  prop(
                    lookup(prop(prop(child, "graph"), "items"), v(0)),
                    "input_artifacts",
                  ),
                  "some",
                  [
                    v(fn(ref_value : V) -> V {
                      return call(ref_value, "startsWith", [
                        v("retained/design/"),
                      ])
                    }),
                  ],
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
                    return call(prop(f, "api"), "act", [
                      v("prepare"),
                      obj([("id", prop(child, "id"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("exact named"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => call(f, "approve", [prop(child, "id"), v(true)]))
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(child, "id"))]),
              ])
            })
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(child, "id")), ("taskId", v("research"))]),
              ])
            })
            |> ignore
            wait(() => call(f, "accept", [prop(child, "id"), v("research")]))
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(child, "id"))]),
              ])
            })
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(child, "id")), ("taskId", v("write"))]),
              ])
            })
            |> ignore
            wait(() => call(f, "accept", [prop(child, "id"), v("write")]))
            |> ignore
            let after : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("assemble"),
                obj([("id", prop(child, "id"))]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(prop(after, "assembly"), "entries"), "length"), v(3)],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(after, "text"),
                  make(global_value("RegExp"), [
                    v("Retained: Prepare design"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                wait(() => {
                  call(prop(f, "api"), "act", [
                    v("assemble"),
                    obj([("id", prop(board, "id"))]),
                  ])
                }),
                "text",
              ),
              prop(before, "text"),
            ])
            |> ignore
            let grandchild : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("rework"),
                obj([
                  ("id", prop(child, "id")),
                  ("taskId", v("write")),
                  ("reason", v("Shorten the brief only")),
                ]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [
                  call(prop(grandchild, "tasks"), "map", [
                    v(fn(t : V) -> V { return prop(t, "task_id") }),
                  ]),
                  sequence([v("write")]),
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
                    prop(
                      prop(prop(grandchild, "source"), "rework"),
                      "carried_artifacts",
                    ),
                    "length",
                  ),
                  v(2),
                ],
              )
            })
            |> ignore
            let repeat : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("rework"),
                obj([
                  ("id", prop(child, "id")),
                  ("taskId", v("write")),
                  ("reason", v("Shorten the brief only")),
                ]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(repeat, "id"), prop(grandchild, "id")],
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
      "fixture integrity: modified outputs or symlinked artifacts block assembly and retained reuse",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => call(f, "create", []))
            wait(() => finish(f, prop(board, "id"))) |> ignore
            let file : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [
                  call(f, "rootFor", [prop(board, "id")]),
                  v("outputs/design.md"),
                ],
              )
            })
            let prior : V = wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                file,
                v("utf8"),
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
                    return call(prop(f, "api"), "act", [
                      v("assemble"),
                      obj([("id", prop(board, "id"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("bytes changed"), v("")]),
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
                    return call(prop(f, "api"), "act", [
                      v("rework"),
                      obj([
                        ("id", prop(board, "id")),
                        ("taskId", v("research")),
                        ("reason", v("Correct source")),
                      ]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("bytes changed"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "writeFile"), [
                file, prior,
              ])
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "rm"), [file])
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "symlink"), [
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [
                    call(f, "rootFor", [prop(board, "id")]),
                    v("outputs/research.md"),
                  ],
                ),
                file,
              ])
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("assemble"),
                      obj([("id", prop(board, "id"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("symlink"), v("")]),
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
      "fixture integrity: changed review identity and fake accepted prerequisite are rejected",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => call(f, "create", []))
            wait(() => finish(f, prop(board, "id"))) |> ignore
            let file : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [
                  call(f, "rootFor", [prop(board, "id")]),
                  v("reviews/design.json"),
                ],
              )
            })
            let review : V = call(global_value("JSON"), "parse", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                  file,
                  v("utf8"),
                ])
              }),
            ])
            @host.checked(() => put(review, "result_id", v("another-result")))
            |> ignore
            wait(() => call(f, "put", [file, review])) |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("assemble"),
                      obj([("id", prop(board, "id"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("Named review"), v("")]),
                ],
              )
            })
            |> ignore
            let p : V = wait(() => {
              call(f, "readProjection", [prop(board, "id")])
            })
            @host.checked(() => {
              put(lookup(prop(p, "items"), v(0)), "status", v("review"))
            })
            |> ignore
            let handoff : V = wait(() => {
              call(f, "getHandoff", [prop(board, "id")])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "throws",
                [
                  v(fn() -> V {
                    return invoke(
                      prop(
                        prop(api_bindings, "dependency_5"),
                        "projectDeliverable",
                      ),
                      [handoff, p],
                    )
                  }),
                  make(global_value("RegExp"), [
                    v("unaccepted prerequisites"),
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
      "fixture controls and exact-input binding: pause and altered prepared fields block any gateway call",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => call(f, "create", []))
            wait(() => call(f, "approve", [prop(board, "id"), v(true)]))
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            |> ignore
            let control : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [
                  call(f, "rootFor", [prop(board, "id")]),
                  v(
                    ".moonsuite/products/moonflow/runs/" +
                    string(prop(board, "id")) +
                    "/control.json",
                  ),
                ],
              )
            })
            wait(() => {
              call(f, "put", [
                control,
                obj([
                  ("contract_id", v("moonflow.run-control.v1")),
                  ("run_id", prop(board, "id")),
                  ("state", v("paused")),
                  ("authority_ceiling", v("")),
                ]),
              ])
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("dispatch"),
                      obj([("id", prop(board, "id")), ("taskId", v("research"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("run control"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "rm"), [control])
            })
            |> ignore
            let p : V = wait(() => {
              call(f, "readProjection", [prop(board, "id")])
            })
            let task : V = lookup(prop(p, "items"), v(0))
            let file : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [
                  call(f, "rootFor", [prop(board, "id")]),
                  v(
                    ".moonsuite/products/moonflow/runs/" +
                    string(prop(board, "id")) +
                    "/dispatch/" +
                    string(prop(task, "request_id")) +
                    ".request.json",
                  ),
                ],
              )
            })
            let request : V = call(global_value("JSON"), "parse", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                  file,
                  v("utf8"),
                ])
              }),
            ])
            @host.checked(() => {
              put(request, "requested_authority", v("external-effect"))
            })
            |> ignore
            wait(() => call(f, "put", [file, request])) |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("dispatch"),
                      obj([("id", prop(board, "id")), ("taskId", v("research"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [
                    v("Prepared request differs"),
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
                [prop(prop(f, "submits"), "length"), v(0)],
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
      "fixture recovery: duplicate create restores saved board without import or overwriting source; config drift blocks work",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let first : V = wait(() => call(f, "create", []))
            let second : V = wait(() => call(f, "create", []))
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(first, "id"), prop(second, "id")],
              )
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(wait(() => call(prop(f, "api"), "list", [])), "length"),
              v(1),
            ])
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(f, "calls"), sequence([])],
              )
            })
            |> ignore
            wait(() => call(f, "approve", [prop(first, "id"), v(true)]))
            |> ignore
            @host.checked(() => {
              put(prop(f, "settings"), "model_selector", v("moongate/other"))
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("prepare"),
                      obj([("id", prop(first, "id"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("differs"), v("")]),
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
      "production panel exposes owned prerequisites, exact status, rework and assembly with escaped text",
    ),
    v(fn() -> V {
      let handoff : V = invoke(make_value.val, [])
      let entry : V = merge([
        obj([]),
        invoke(prop(prop(api_bindings, "dependency_5"), "projectDeliverable"), [
          handoff, absent,
        ]),
        obj([
          ("source", prop(handoff, "source")),
          ("graph", prop(handoff, "graph")),
          ("execution_digest", prop(handoff, "execution_digest")),
        ]),
      ])
      put(
        lookup(prop(entry, "tasks"), v(0)),
        "name",
        v("<script>alert(1)</script>"),
      )
      |> ignore
      let html : V = invoke(
        prop(prop(api_bindings, "dependency_7"), "renderDeliverablePanel"),
        [
          obj([
            ("entries", sequence([entry])),
            ("selected", prop(entry, "id")),
            (
              "draft",
              obj([
                ("outcome", v("<unsafe>")),
                ("planText", v("</textarea>")),
                ("workspaceRoot", v("/tmp")),
                ("modelSelector", v("model")),
                ("reason", v("")),
              ]),
            ),
            ("busy", v(false)),
            ("error", v("")),
            ("notice", v("")),
            ("assembly", v("")),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        html,
        make(global_value("RegExp"), [v("Delegate a deliverable"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        html,
        make(global_value("RegExp"), [v("owner: Alex"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        html,
        make(global_value("RegExp"), [v("research, design"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        html,
        make(global_value("RegExp"), [v("data-action=\"prepare\""), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        html,
        make(global_value("RegExp"), [v("data-action=\"rework\""), v("")]),
      ])
      |> ignore
      call(
        prop(prop(api_bindings, "dependency_1"), "default"),
        "doesNotMatch",
        [html, make(global_value("RegExp"), [v("<script>alert"), v("")])],
      )
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        html,
        make(global_value("RegExp"), [v("&lt;\\/textarea&gt;"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        html,
        make(global_value("RegExp"), [
          v("data-action=\"assemble\" disabled"),
          v(""),
        ]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v("production panel disposal ignores a late disconnected-host response"),
    v(fn() -> V {
      promise(() => {
        let mut resolve : V = undef()
        let promise_value : V = @host.checked(() => {
          make(global_value("Promise"), [
            v(fn(r : V) -> V {
              ({
                resolve = r
                resolve
              })
              |> ignore
              undef()
            }),
          ])
        })
        let host : V = obj([
          ("innerHTML", v("")),
          ("querySelectorAll", v(fn() -> V { return sequence([]) })),
          ("querySelector", v(fn() -> V { return absent })),
        ])
        let dispose : V = @host.checked(() => {
          invoke(
            prop(prop(api_bindings, "dependency_7"), "mountDeliverablePanel"),
            [host, obj([("fetcher", v(fn() -> V { return promise_value }))])],
          )
        })
        let html : V = prop(host, "innerHTML")
        @host.checked(() => invoke(dispose, [])) |> ignore
        @host.checked(() => {
          invoke(resolve, [
            obj([
              ("ok", v(true)),
              (
                "json",
                v(fn() -> V {
                  promise(() => {
                    return obj([
                      (
                        "deliverables",
                        sequence([
                          obj([
                            ("id", v("late")),
                            ("outcome", v("Late response")),
                          ]),
                        ]),
                      ),
                    ])
                  })
                }),
              ),
            ]),
          ])
        })
        |> ignore
        wait(() => {
          make(global_value("Promise"), [
            v(fn(r : V) -> V {
              return invoke(global_value("setImmediate"), [r])
            }),
          ])
        })
        |> ignore
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(host, "innerHTML"),
            html,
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
      "milestone-wide criteria require explicit per-task adaptation before becoming execution acceptance",
    ),
    v(fn() -> V {
      let value : V = plan()
      put(
        lookup(prop(value, "acceptance_gates"), v(0)),
        "scope_type",
        v("milestone"),
      )
      |> ignore
      put(lookup(prop(value, "acceptance_gates"), v(0)), "scope_id", v("m1"))
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V { return invoke(make_value.val, [value]) }),
        make(global_value("RegExp"), [
          v("Task-specific acceptance is required for research"),
          v(""),
        ]),
      ])
      |> ignore
      let handoff : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "compileDeliverable"),
        [
          obj([
            (
              "planText",
              invoke(prop(prop(api_bindings, "dependency_5"), "json"), [value]),
            ),
            ("outcome", v("A brief")),
            ("workspaceRoot", v("/tmp/approved")),
            ("artifactRoot", v("/tmp/approved/data")),
            ("modelSelector", v("moongate/model")),
            ("recordedAt", timestamp.val),
            (
              "taskCriteria",
              obj([
                (
                  "research",
                  obj([
                    ("criteria", sequence([v("Check three sources")])),
                    ("required_evidence", sequence([v("Source notes")])),
                  ]),
                ),
              ]),
            ),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(
          lookup(prop(prop(handoff, "graph"), "items"), v(0)),
          "acceptance_criteria",
        ),
        sequence([v("Check three sources")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "fixture integrity: a receipt and journal without produced artifact evidence cannot stand in for a deliverable",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => call(f, "create", []))
            wait(() => call(f, "approve", [prop(board, "id"), v(true)]))
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            |> ignore
            @host.checked(() => put(prop(f, "controls"), "noContent", v(true)))
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(board, "id")), ("taskId", v("research"))]),
              ])
            })
            |> ignore
            wait(() => call(f, "accept", [prop(board, "id"), v("research")]))
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("prepare"),
                      obj([("id", prop(board, "id"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [
                    v("no content-digested deliverable artifacts"),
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
      "fixture integrity: modified prepared input bytes block before any provider call",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => call(f, "create", []))
            wait(() => call(f, "approve", [prop(board, "id"), v(true)]))
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "writeFile"), [
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [
                    call(f, "rootFor", [prop(board, "id")]),
                    v("inputs/research.json"),
                  ],
                ),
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
                    return call(prop(f, "api"), "act", [
                      v("dispatch"),
                      obj([("id", prop(board, "id")), ("taskId", v("research"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [
                    v("Prepared input bytes changed"),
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
                [prop(prop(f, "submits"), "length"), v(0)],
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
      "fixture interruption: concurrent dispatch clicks are serialized and never duplicate submission",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => call(f, "create", []))
            wait(() => call(f, "approve", [prop(board, "id"), v(true)]))
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            |> ignore
            let results : V = wait(() => {
              call(global_value("Promise"), "allSettled", [
                sequence([
                  call(prop(f, "api"), "act", [
                    v("dispatch"),
                    obj([("id", prop(board, "id")), ("taskId", v("research"))]),
                  ]),
                  call(prop(f, "api"), "act", [
                    v("dispatch"),
                    obj([("id", prop(board, "id")), ("taskId", v("research"))]),
                  ]),
                ]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(results, "filter", [
                      v(fn(r : V) -> V {
                        return v(same(prop(r, "status"), v("fulfilled")))
                      }),
                    ]),
                    "length",
                  ),
                  v(1),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(
                    prop(
                      call(results, "find", [
                        v(fn(r : V) -> V {
                          return v(same(prop(r, "status"), v("rejected")))
                        }),
                      ]),
                      "reason",
                    ),
                    "message",
                  ),
                  make(global_value("RegExp"), [
                    v("operation in progress"),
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
                [prop(prop(f, "submits"), "length"), v(1)],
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
      "fixture recovery: an interrupted local materialization is repaired by repeating the same create",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => call(f, "create", []))
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "rm"), [
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [
                    call(f, "rootFor", [prop(board, "id")]),
                    v("inputs/research.json"),
                  ],
                ),
              ])
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "rm"), [
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [
                    call(f, "rootFor", [prop(board, "id")]),
                    v("source-plan.json"),
                  ],
                ),
              ])
            })
            |> ignore
            let restored : V = wait(() => call(f, "create", []))
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(restored, "id"), prop(board, "id")],
              )
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                call(global_value("JSON"), "parse", [
                  wait(() => {
                    invoke(
                      prop(prop(api_bindings, "dependency_2"), "readFile"),
                      [
                        call(
                          prop(prop(api_bindings, "dependency_4"), "default"),
                          "join",
                          [
                            call(f, "rootFor", [prop(board, "id")]),
                            v("inputs/research.json"),
                          ],
                        ),
                        v("utf8"),
                      ],
                    )
                  }),
                ]),
                "contract_id",
              ),
              v("moonclaw.agent-goal-execution-request.v1"),
            ])
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                call(global_value("JSON"), "parse", [
                  wait(() => {
                    invoke(
                      prop(prop(api_bindings, "dependency_2"), "readFile"),
                      [
                        call(
                          prop(prop(api_bindings, "dependency_4"), "default"),
                          "join",
                          [
                            call(f, "rootFor", [prop(board, "id")]),
                            v("source-plan.json"),
                          ],
                        ),
                        v("utf8"),
                      ],
                    )
                  }),
                ]),
                "contract_id",
              ),
              v("moonproj.project-plan-artifact.v1"),
            ])
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(f, "calls"), sequence([])],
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
      "native blocked/unknown receipt remains reconcilable and forbids rework until the original effect is established",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => call(f, "create", []))
            wait(() => call(f, "approve", [prop(board, "id"), v(true)]))
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(board, "id")), ("taskId", v("design"))]),
              ])
            })
            |> ignore
            wait(() => call(f, "accept", [prop(board, "id"), v("design")]))
            |> ignore
            @host.checked(() => {
              put(prop(f, "controls"), "remoteStatus", v("unknown"))
            })
            |> ignore
            let unknown : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(board, "id")), ("taskId", v("research"))]),
              ])
            })
            let task : V = @host.checked(() => {
              call(prop(unknown, "tasks"), "find", [
                v(fn(t : V) -> V {
                  return v(same(prop(t, "task_id"), v("research")))
                }),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(task, "status"), v("blocked")],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(task, "attempt_status"), v("unknown")],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(task, "dispatchable"), v(false)],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(task, "reconcilable"), v(true)],
              )
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("rework"),
                      obj([
                        ("id", prop(board, "id")),
                        ("taskId", v("research")),
                        ("reason", v("Try another execution")),
                      ]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("uncertain work"), v("")]),
                ],
              )
            })
            |> ignore
            let html : V = @host.checked(() => {
              invoke(
                prop(
                  prop(api_bindings, "dependency_7"),
                  "renderDeliverablePanel",
                ),
                [
                  obj([
                    ("entries", sequence([unknown])),
                    ("selected", prop(board, "id")),
                    ("draft", obj([])),
                    ("busy", v(false)),
                    ("error", v("")),
                    ("notice", v("")),
                    ("assembly", v("")),
                  ]),
                ],
              )
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  html,
                  make(global_value("RegExp"), [
                    v("Reconcile same attempt:"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            let still_unknown : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(board, "id")), ("taskId", v("research"))]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(prop(still_unknown, "tasks"), "find", [
                      v(fn(t : V) -> V {
                        return v(same(prop(t, "task_id"), v("research")))
                      }),
                    ]),
                    "status",
                  ),
                  v("blocked"),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(prop(f, "submits"), "length"),
                  v(2),
                  v("only design and the original research were submitted"),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              put(prop(f, "controls"), "remoteStatus", v("succeeded"))
            })
            |> ignore
            let recovered : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(board, "id")), ("taskId", v("research"))]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(prop(recovered, "tasks"), "find", [
                      v(fn(t : V) -> V {
                        return v(same(prop(t, "task_id"), v("research")))
                      }),
                    ]),
                    "status",
                  ),
                  v("review"),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(f, "submits"), "length"), v(2)],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(prop(recovered, "tasks"), "find", [
                      v(fn(t : V) -> V {
                        return v(same(prop(t, "task_id"), v("write")))
                      }),
                    ]),
                    "dispatchable",
                  ),
                  v(false),
                  v("recovered success still awaits review"),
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
      "native blocked/unknown without a local dispatch journal still never authorizes submit",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => call(f, "create", []))
            wait(() => call(f, "approve", [prop(board, "id"), v(true)]))
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            |> ignore
            let projection : V = wait(() => {
              call(f, "readProjection", [prop(board, "id")])
            })
            let task : V = lookup(prop(projection, "items"), v(0))
            @host.checked(() => {
              call(global_value("Object"), "assign", [
                task,
                obj([
                  ("status", v("blocked")),
                  ("attempt_status", v("unknown")),
                  ("result_id", v("external-unknown-receipt")),
                  (
                    "blocker",
                    v("adapter outcome unknown; reconciliation required"),
                  ),
                ]),
              ])
            })
            |> ignore
            wait(() => {
              call(f, "put", [
                call(f, "projectionPath", [prop(board, "id")]),
                projection,
              ])
            })
            |> ignore
            @host.checked(() => put(prop(f, "controls"), "lost", v(true)))
            |> ignore
            let unresolved : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(board, "id")), ("taskId", v("research"))]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(unresolved, "dispatch"), "status"), v("unknown")],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(f, "submits"), "length"), v(0)],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(lookup(prop(unresolved, "tasks"), v(0)), "reconcilable"),
                  v(true),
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
      "native failed and cancelled receipts are terminal states rather than active retries",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => call(f, "create", []))
            wait(() => call(f, "approve", [prop(board, "id"), v(true)]))
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            |> ignore
            for
              element_31968 in entries(
                sequence([
                  sequence([v("research"), v("failed")]),
                  sequence([v("design"), v("cancelled")]),
                ]),
              ) {
              let group_31968 : V = element_31968
              let task_id : V = opt(group_31968, "0")
              let status : V = opt(group_31968, "1")
              @host.checked(() => {
                put(prop(f, "controls"), "remoteStatus", status)
              })
              |> ignore
              let current_value : V = wait(() => {
                call(prop(f, "api"), "act", [
                  v("dispatch"),
                  obj([("id", prop(board, "id")), ("taskId", task_id)]),
                ])
              })
              let task : V = @host.checked(() => {
                call(prop(current_value, "tasks"), "find", [
                  v(fn(t : V) -> V {
                    return v(same(prop(t, "task_id"), task_id))
                  }),
                ])
              })
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [prop(task, "status"), status],
                )
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [prop(task, "reconcilable"), v(false)],
                )
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [prop(task, "dispatchable"), v(false)],
                )
              })
              |> ignore
            }
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(f, "submits"), "length"), v(2)],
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
      "catalog recovery: rejected first candidate and failed first import do not poison the saved board",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => call(f, "create", []))
            wait(() => call(f, "approve", [prop(board, "id"), v(true)]))
            |> ignore
            let catalog : V = call(global_value("JSON"), "parse", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                  prop(prop(f, "settings"), "catalog_file"),
                  v("utf8"),
                ])
              }),
            ])
            @host.checked(() => put(catalog, "conformant", v(false))) |> ignore
            wait(() => {
              call(f, "put", [
                prop(prop(f, "settings"), "catalog_file"),
                catalog,
              ])
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("prepare"),
                      obj([("id", prop(board, "id"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("does not validate"), v("")]),
                ],
              )
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                wait(() => call(prop(f, "api"), "state", [prop(board, "id")])),
                "status",
              ),
              v("awaiting_import"),
            ])
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return invoke(
                      prop(prop(api_bindings, "dependency_2"), "readFile"),
                      [
                        call(
                          prop(prop(api_bindings, "dependency_4"), "default"),
                          "join",
                          [
                            call(f, "rootFor", [prop(board, "id")]),
                            v("flow/capability-catalog.json"),
                          ],
                        ),
                      ],
                    )
                  }),
                  make(global_value("RegExp"), [v("ENOENT"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => {
              refresh_catalog(f, timestamp.val, v("2026-10-12T10:00:00Z"))
            })
            |> ignore
            @host.checked(() => put(prop(f, "controls"), "failImport", v(true)))
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("prepare"),
                      obj([("id", prop(board, "id"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [
                    v("native import unavailable"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => put(prop(f, "controls"), "failImport", v(false)))
            |> ignore
            wait(() => {
              refresh_catalog(
                f,
                v("2026-10-12T09:01:00Z"),
                v("2026-10-12T10:01:00Z"),
              )
            })
            |> ignore
            @host.checked(() => {
              put(prop(f, "controls"), "currentTime", v("2026-10-12T09:02:00Z"))
            })
            |> ignore
            let recovered : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(recovered, "id"), prop(board, "id")],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(prop(recovered, "tasks"), "filter", [
                      v(fn(t : V) -> V { return prop(t, "dispatchable") }),
                    ]),
                    "length",
                  ),
                  v(2),
                ],
              )
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_2"), "readdir"), [
                    call(
                      prop(prop(api_bindings, "dependency_4"), "default"),
                      "join",
                      [
                        call(f, "rootFor", [prop(board, "id")]),
                        v("flow/catalogs"),
                      ],
                    ),
                  ])
                }),
                "length",
              ),
              v(3),
              v(
                "failed candidates remain evidence without becoming a permanent selected catalog",
              ),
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
      "catalog freshness: delayed dependent work uses renewed health and retains the earlier attempt catalog",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => call(f, "create", []))
            wait(() => call(f, "approve", [prop(board, "id"), v(true)]))
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            |> ignore
            for task_id in entries(sequence([v("research"), v("design")])) {
              wait(() => {
                call(prop(f, "api"), "act", [
                  v("dispatch"),
                  obj([("id", prop(board, "id")), ("taskId", task_id)]),
                ])
              })
              |> ignore
              wait(() => call(f, "accept", [prop(board, "id"), task_id]))
              |> ignore
            }
            let prior : V = wait(() => {
              call(prop(f, "api"), "state", [prop(board, "id")])
            })
            let research_id : V = @host.checked(() => {
              prop(
                call(prop(prior, "tasks"), "find", [
                  v(fn(t : V) -> V {
                    return v(same(prop(t, "task_id"), v("research")))
                  }),
                ]),
                "request_id",
              )
            })
            let prior_file : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [
                  call(f, "rootFor", [prop(board, "id")]),
                  v("runtime/catalogs"),
                  v(string(research_id) + ".json"),
                ],
              )
            })
            let original : V = wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                prior_file,
                v("utf8"),
              ])
            })
            @host.checked(() => {
              put(prop(f, "controls"), "currentTime", v("2026-10-12T11:05:00Z"))
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("prepare"),
                      obj([("id", prop(board, "id"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("does not validate"), v("")]),
                ],
              )
            })
            |> ignore
            let fresh : V = wait(() => refresh_catalog(f, undef(), undef()))
            let current_value : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(current_value, "execution_digest"),
                  prop(board, "execution_digest"),
                ],
              )
            })
            |> ignore
            let write : V = @host.checked(() => {
              call(prop(current_value, "tasks"), "find", [
                v(fn(t : V) -> V {
                  return v(same(prop(t, "task_id"), v("write")))
                }),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(write, "dispatchable"), v(true)],
              )
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                  prior_file,
                  v("utf8"),
                ])
              }),
              original,
            ])
            |> ignore
            let new_record : V = call(global_value("JSON"), "parse", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [
                      call(f, "rootFor", [prop(board, "id")]),
                      v("runtime/catalogs"),
                      v(string(prop(write, "request_id")) + ".json"),
                    ],
                  ),
                  v("utf8"),
                ])
              }),
            ])
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(new_record, "catalog_digest"),
                  invoke(prop(prop(api_bindings, "dependency_5"), "sha"), [
                    invoke(prop(prop(api_bindings, "dependency_5"), "json"), [
                      fresh,
                    ]),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "notEqual",
                [
                  prop(new_record, "catalog_digest"),
                  prop(
                    call(global_value("JSON"), "parse", [original]),
                    "catalog_digest",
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
                  prop(new_record, "evaluated_at"),
                  prop(prop(f, "controls"), "currentTime"),
                ],
              )
            })
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(board, "id")), ("taskId", v("write"))]),
              ])
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(f, "submits"), "length"), v(3)],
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
      "catalog refresh cannot change selected operation authority and cannot overwrite original invocation evidence",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => call(f, "create", []))
            wait(() => call(f, "approve", [prop(board, "id"), v(true)]))
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            |> ignore
            @host.checked(() => {
              put(prop(f, "controls"), "remoteStatus", v("unknown"))
            })
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(board, "id")), ("taskId", v("research"))]),
              ])
            })
            |> ignore
            let invocation_ref : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [
                  call(f, "rootFor", [prop(board, "id")]),
                  v("runtime/research/invocation.json"),
                ],
              )
            })
            let original : V = wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                invocation_ref,
                v("utf8"),
              ])
            })
            let original_catalog : V = call(global_value("JSON"), "parse", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [
                      call(f, "rootFor", [prop(board, "id")]),
                      v("runtime/research/invocation-catalog.json"),
                    ],
                  ),
                  v("utf8"),
                ])
              }),
            ])
            let changed : V = wait(() => refresh_catalog(f, undef(), undef()))
            @host.checked(() => {
              put(
                lookup(prop(changed, "operations"), v(0)),
                "authority",
                v("external-effect"),
              )
            })
            |> ignore
            wait(() => {
              call(f, "put", [
                prop(prop(f, "settings"), "catalog_file"),
                changed,
              ])
            })
            |> ignore
            @host.checked(() => {
              put(prop(f, "controls"), "currentTime", v("2026-10-12T11:05:00Z"))
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("prepare"),
                      obj([("id", prop(board, "id"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("does not validate"), v("")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              put(
                lookup(prop(changed, "operations"), v(0)),
                "authority",
                v("workspace-mutation"),
              )
            })
            |> ignore
            wait(() => {
              call(f, "put", [
                prop(prop(f, "settings"), "catalog_file"),
                changed,
              ])
            })
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            |> ignore
            @host.checked(() => {
              put(prop(f, "controls"), "remoteStatus", v("succeeded"))
            })
            |> ignore
            let reconciled : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(board, "id")), ("taskId", v("research"))]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(lookup(prop(reconciled, "tasks"), v(0)), "status"),
                  v("review"),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(f, "submits"), "length"), v(1)],
              )
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                  invocation_ref,
                  v("utf8"),
                ])
              }),
              original,
            ])
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              invoke(prop(prop(api_bindings, "dependency_5"), "sha"), [
                wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                    call(
                      prop(prop(api_bindings, "dependency_4"), "default"),
                      "join",
                      [
                        call(f, "rootFor", [prop(board, "id")]),
                        v("flow/capability-catalog.json"),
                      ],
                    ),
                  ])
                }),
              ]),
              prop(original_catalog, "catalog_digest"),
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
      "interrupted native preparation retains the exact historical catalog when recovery sees refreshed health",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => call(f, "create", []))
            wait(() => call(f, "approve", [prop(board, "id"), v(true)]))
            |> ignore
            @host.checked(() => {
              put(prop(f, "controls"), "failAfterPrepare", v(true))
            })
            |> ignore
            let original : V = call(global_value("JSON"), "parse", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                  prop(prop(f, "settings"), "catalog_file"),
                  v("utf8"),
                ])
              }),
            ])
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("prepare"),
                      obj([("id", prop(board, "id"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [
                    v("interrupted after native preparation"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            wait(() => refresh_catalog(f, undef(), undef())) |> ignore
            @host.checked(() => {
              put(prop(f, "controls"), "currentTime", v("2026-10-12T11:05:00Z"))
            })
            |> ignore
            @host.checked(() => {
              put(prop(f, "controls"), "failAfterPrepare", v(false))
            })
            |> ignore
            let current_value : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            for
              task in entries(
                call(prop(current_value, "tasks"), "filter", [
                  v(fn(t : V) -> V { return prop(t, "request_id") }),
                ]),
              ) {
              let record : V = call(global_value("JSON"), "parse", [
                wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                    call(
                      prop(prop(api_bindings, "dependency_4"), "default"),
                      "join",
                      [
                        call(f, "rootFor", [prop(board, "id")]),
                        v("runtime/catalogs"),
                        v(string(prop(task, "request_id")) + ".json"),
                      ],
                    ),
                    v("utf8"),
                  ])
                }),
              ])
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(record, "catalog_digest"),
                    invoke(prop(prop(api_bindings, "dependency_5"), "sha"), [
                      invoke(prop(prop(api_bindings, "dependency_5"), "json"), [
                        original,
                      ]),
                    ]),
                  ],
                )
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [prop(record, "evaluated_at"), timestamp.val],
                )
              })
              |> ignore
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
      "interrupted first dispatch requires current health before its first submit and can refresh a definitely unsent packet",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => call(f, "create", []))
            wait(() => call(f, "approve", [prop(board, "id"), v(true)]))
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            |> ignore
            @host.checked(() => {
              put(prop(f, "controls"), "factoryError", v(true))
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("dispatch"),
                      obj([("id", prop(board, "id")), ("taskId", v("research"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [
                    v("configuration rejected"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            let invocation_file : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [
                  call(f, "rootFor", [prop(board, "id")]),
                  v("runtime/research/invocation.json"),
                ],
              )
            })
            let original : V = call(global_value("JSON"), "parse", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                  invocation_file,
                  v("utf8"),
                ])
              }),
            ])
            let journal_file : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [
                  call(f, "rootFor", [prop(board, "id")]),
                  v("runtime/research/journal.json"),
                ],
              )
            })
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return invoke(
                      prop(prop(api_bindings, "dependency_2"), "readFile"),
                      [journal_file],
                    )
                  }),
                  make(global_value("RegExp"), [v("ENOENT"), v("")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              put(prop(f, "controls"), "currentTime", v("2026-10-12T11:05:00Z"))
            })
            |> ignore
            @host.checked(() => {
              put(prop(f, "controls"), "factoryError", v(false))
            })
            |> ignore
            let validations_before : V = @host.checked(() => {
              prop(
                call(prop(f, "calls"), "filter", [
                  v(fn(c : V) -> V {
                    return v(same(c, v("validate-work-graph-capabilities")))
                  }),
                ]),
                "length",
              )
            })
            let blocked : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(board, "id")), ("taskId", v("research"))]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(blocked, "dispatch"), "status"), v("blocked")],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(prop(blocked, "dispatch"), "blocker"),
                  make(global_value("RegExp"), [v("does not validate"), v("")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(prop(f, "submits"), "length"),
                  v(0),
                  v("expired saved health never permits a first submit"),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
                v(
                  scalar(
                    call(prop(f, "calls"), "filter", [
                      v(fn(c : V) -> V {
                        return v(same(c, v("validate-work-graph-capabilities")))
                      }),
                    ]),
                    "length",
                  ) >
                  number(validations_before),
                ),
              ])
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                call(global_value("JSON"), "parse", [
                  wait(() => {
                    invoke(
                      prop(prop(api_bindings, "dependency_2"), "readFile"),
                      [journal_file, v("utf8")],
                    )
                  }),
                ]),
                "phase",
              ),
              v("prepared"),
              v("known unsent work is not labelled unknown"),
            ])
            |> ignore
            let fresh : V = wait(() => refresh_catalog(f, undef(), undef()))
            let recovered : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(board, "id")), ("taskId", v("research"))]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(recovered, "dispatch"), "status"), v("succeeded")],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(f, "submits"), "length"), v(1)],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    lookup(prop(f, "submittedInvocations"), v(0)),
                    "evaluated_at",
                  ),
                  prop(prop(f, "controls"), "currentTime"),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [
                  prop(lookup(prop(f, "submittedInvocations"), v(0)), "request"),
                  prop(original, "request"),
                  v("freshness never changes attempt/idempotency/payload"),
                ],
              )
            })
            |> ignore
            let current_value : V = call(global_value("JSON"), "parse", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                  invocation_file,
                  v("utf8"),
                ])
              }),
            ])
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(current_value, "evaluated_at"),
                  prop(prop(f, "controls"), "currentTime"),
                ],
              )
            })
            |> ignore
            let record : V = call(global_value("JSON"), "parse", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [
                      call(f, "rootFor", [prop(board, "id")]),
                      v("runtime/research/invocation-catalog.json"),
                    ],
                  ),
                  v("utf8"),
                ])
              }),
            ])
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(record, "catalog_digest"),
                  invoke(prop(prop(api_bindings, "dependency_5"), "sha"), [
                    invoke(prop(prop(api_bindings, "dependency_5"), "json"), [
                      fresh,
                    ]),
                  ]),
                ],
              )
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_2"), "readdir"), [
                    call(
                      prop(prop(api_bindings, "dependency_4"), "default"),
                      "join",
                      [
                        call(f, "rootFor", [prop(board, "id")]),
                        v("runtime/research/invocations"),
                      ],
                    ),
                  ])
                }),
                "length",
              ),
              v(2),
              v("the earlier unsent snapshot remains inspectable"),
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
      "owner capacity creates review-bound dependency lanes without changing authored plan or acceptance",
    ),
    v(fn() -> V {
      let original : V = invoke(make_value.val, [capacity_plan()])
      let before : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "json"),
        [original],
      )
      let child : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeCapacity"),
        [
          obj([
            ("handoff", original),
            ("ownerLimits", obj([("owner-a", v(1))])),
            ("recordedAt", timestamp.val),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "notEqual", [
        prop(child, "id"),
        prop(original, "id"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        invoke(prop(prop(api_bindings, "dependency_5"), "json"), [original]),
        before,
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(prop(child, "source"), "plan_digest"),
        prop(prop(original, "source"), "plan_digest"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(prop(prop(child, "source"), "capacity"), "parent_execution_digest"),
        prop(original, "execution_digest"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(lookup(prop(prop(child, "graph"), "items"), v(1)), "depends_on"),
        sequence([v("research")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(lookup(prop(prop(child, "graph"), "items"), v(2)), "depends_on"),
        sequence([v("research"), v("design")]),
      ])
      |> ignore
      for task in entries(prop(prop(child, "source"), "tasks")) {
        let prior : V = call(prop(prop(original, "source"), "tasks"), "find", [
          v(fn(t : V) -> V {
            return v(same(prop(t, "task_id"), prop(task, "task_id")))
          }),
        ])
        call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
          prop(task, "acceptance_criteria"),
          prop(prior, "acceptance_criteria"),
        ])
        |> ignore
        call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
          prop(task, "required_evidence"),
          prop(prior, "required_evidence"),
        ])
        |> ignore
        call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
          prop(task, "owner_id"),
          prop(prior, "owner_id"),
        ])
        |> ignore
      }
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "verifyApproval"),
            [child, invoke(review_for.val, [original])],
          )
        }),
        make(global_value("RegExp"), [v("exact named"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          invoke(prop(prop(api_bindings, "dependency_5"), "proposeCapacity"), [
            obj([
              ("handoff", original),
              ("ownerLimits", obj([("owner-a", v(1))])),
              ("recordedAt", timestamp.val),
            ]),
          ]),
          "id",
        ),
        prop(child, "id"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "proposeCapacity"),
            [
              obj([
                ("handoff", child),
                ("ownerLimits", obj([("owner-a", v(1))])),
                ("recordedAt", timestamp.val),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("existing capacity or rework"), v("")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "capacity lanes respect topological order even when source tasks are reversed",
    ),
    v(fn() -> V {
      let value : V = capacity_plan()
      call(prop(value, "tasks"), "reverse", []) |> ignore
      let child : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeCapacity"),
        [
          obj([
            ("handoff", invoke(make_value.val, [value])),
            ("ownerLimits", obj([("owner-a", v(1))])),
            ("recordedAt", timestamp.val),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        call(
          prop(prop(prop(child, "source"), "capacity"), "assignments"),
          "map",
          [v(fn(a : V) -> V { return prop(a, "task_id") })],
        ),
        sequence([v("research"), v("design"), v("write")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(
          call(prop(prop(child, "graph"), "items"), "find", [
            v(fn(i : V) -> V {
              return v(same(prop(i, "work_item_id"), v("design")))
            }),
          ]),
          "depends_on",
        ),
        sequence([v("research")]),
      ])
      |> ignore
      for
        invalid in entries(
          sequence([
            absent,
            sequence([]),
            obj([]),
            obj([("owner-a", v(0))]),
            obj([("owner-a", v(1.1))]),
            obj([("owner-a", v("1"))]),
            obj([("owner-a", v(101))]),
            obj([("owner-a", v(1)), ("outsider", v(1))]),
          ]),
        ) {
        call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
          v(fn() -> V {
            return invoke(
              prop(prop(api_bindings, "dependency_5"), "proposeCapacity"),
              [
                obj([
                  ("handoff", invoke(make_value.val, [value])),
                  ("ownerLimits", invalid),
                  ("recordedAt", timestamp.val),
                ]),
              ],
            )
          }),
          make(global_value("RegExp"), [v("one integer capacity"), v("")]),
        ])
        |> ignore
      }
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "proposeCapacity"),
            [
              obj([
                ("handoff", invoke(make_value.val, [value])),
                ("ownerLimits", obj([("owner-a", v(100))])),
                ("recordedAt", timestamp.val),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("no dependency edges"), v("")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "capacity scopes are durable, idempotent, leave original untouched and cannot rescope imported work",
    ),
    v(fn() -> V {
      promise(() => {
        ({
          let pending_item = fixture(
            v(fn(ctx : V) -> V {
              promise(() => {
                let original : V = wait(() => {
                  call(prop(ctx, "api"), "act", [
                    v("create"),
                    obj([
                      (
                        "planText",
                        invoke(
                          prop(prop(api_bindings, "dependency_5"), "json"),
                          [capacity_plan()],
                        ),
                      ),
                      ("outcome", v("Capacity-limited brief")),
                      ("workspaceRoot", prop(ctx, "directory")),
                      (
                        "modelSelector",
                        prop(prop(ctx, "settings"), "model_selector"),
                      ),
                    ]),
                  ])
                })
                let child : V = wait(() => {
                  call(prop(ctx, "api"), "act", [
                    v("capacity"),
                    obj([
                      ("id", prop(original, "id")),
                      ("ownerLimits", obj([("owner-a", v(1))])),
                    ]),
                  ])
                })
                @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_1"), "default"),
                    "equal",
                    [prop(child, "status"), v("awaiting_import")],
                  )
                })
                |> ignore
                @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_1"), "default"),
                    "deepEqual",
                    [
                      prop(
                        lookup(prop(prop(child, "graph"), "items"), v(1)),
                        "depends_on",
                      ),
                      sequence([v("research")]),
                    ],
                  )
                })
                |> ignore
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      wait(() => {
                        call(prop(ctx, "api"), "act", [
                          v("capacity"),
                          obj([
                            ("id", prop(original, "id")),
                            ("ownerLimits", obj([("owner-a", v(1))])),
                          ]),
                        ])
                      }),
                      "id",
                    ),
                    prop(child, "id"),
                  ],
                )
                |> ignore
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "deepEqual",
                  [
                    prop(
                      lookup(
                        prop(
                          prop(
                            wait(() => {
                              call(prop(ctx, "api"), "state", [
                                prop(original, "id"),
                              ])
                            }),
                            "graph",
                          ),
                          "items",
                        ),
                        v(1),
                      ),
                      "depends_on",
                    ),
                    sequence([]),
                  ],
                )
                |> ignore
                @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_1"), "default"),
                    "equal",
                    [prop(prop(ctx, "calls"), "length"), v(0)],
                  )
                })
                |> ignore
                @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_1"), "default"),
                    "equal",
                    [prop(prop(ctx, "submits"), "length"), v(0)],
                  )
                })
                |> ignore
                let saved : V = wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                    call(
                      prop(prop(api_bindings, "dependency_4"), "default"),
                      "join",
                      [
                        call(ctx, "rootFor", [prop(child, "id")]),
                        v("source-plan.json"),
                      ],
                    ),
                    v("utf8"),
                  ])
                })
                @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_1"), "default"),
                    "equal",
                    [
                      saved,
                      invoke(prop(prop(api_bindings, "dependency_5"), "json"), [
                        capacity_plan(),
                      ]),
                    ],
                  )
                })
                |> ignore
                wait(() => call(ctx, "approve", [prop(child, "id")])) |> ignore
                wait(() => {
                  call(prop(ctx, "api"), "act", [
                    v("prepare"),
                    obj([("id", prop(child, "id"))]),
                  ])
                })
                |> ignore
                let projection : V = wait(() => {
                  call(ctx, "readProjection", [prop(child, "id")])
                })
                @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_1"), "default"),
                    "equal",
                    [
                      prop(
                        call(prop(projection, "items"), "find", [
                          v(fn(i : V) -> V {
                            return v(
                              same(prop(i, "work_item_id"), v("research")),
                            )
                          }),
                        ]),
                        "status",
                      ),
                      v("active"),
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
                        call(prop(projection, "items"), "find", [
                          v(fn(i : V) -> V {
                            return v(same(prop(i, "work_item_id"), v("design")))
                          }),
                        ]),
                        "status",
                      ),
                      v("ready"),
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
                        return call(prop(ctx, "api"), "act", [
                          v("capacity"),
                          obj([
                            ("id", prop(child, "id")),
                            ("ownerLimits", obj([("owner-a", v(2))])),
                          ]),
                        ])
                      }),
                      make(global_value("RegExp"), [
                        v("unimported board"),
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
      "capacity UI shows proposal controls and exact added edges with escaped owner labels",
    ),
    v(fn() -> V {
      let handoff : V = invoke(make_value.val, [capacity_plan()])
      let projected : V = merge([
        obj([]),
        invoke(prop(prop(api_bindings, "dependency_5"), "projectDeliverable"), [
          handoff, absent,
        ]),
        obj([
          ("source", prop(handoff, "source")),
          ("graph", prop(handoff, "graph")),
        ]),
      ])
      let mut html : V = invoke(
        prop(prop(api_bindings, "dependency_7"), "renderDeliverablePanel"),
        [
          obj([
            ("entries", sequence([projected])),
            ("selected", prop(projected, "id")),
            ("draft", obj([])),
            ("busy", v(false)),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        html,
        make(global_value("RegExp"), [v("Create capacity-scoped board"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        html,
        make(global_value("RegExp"), [v("owner-a"), v("")]),
      ])
      |> ignore
      let child : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeCapacity"),
        [
          obj([
            ("handoff", handoff),
            ("ownerLimits", obj([("owner-a", v(1))])),
            ("recordedAt", timestamp.val),
          ]),
        ],
      )
      ({
        html = invoke(
          prop(prop(api_bindings, "dependency_7"), "renderDeliverablePanel"),
          [
            obj([
              (
                "entries",
                sequence([
                  merge([
                    obj([]),
                    invoke(
                      prop(
                        prop(api_bindings, "dependency_5"),
                        "projectDeliverable",
                      ),
                      [child, absent],
                    ),
                    obj([
                      ("source", prop(child, "source")),
                      ("graph", prop(child, "graph")),
                    ]),
                  ]),
                ]),
              ),
              ("selected", prop(child, "id")),
              ("draft", obj([])),
              ("busy", v(false)),
            ]),
          ],
        )
        html
      })
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        html,
        make(global_value("RegExp"), [v("Owner capacities: owner-a: 1"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        html,
        make(global_value("RegExp"), [v("design waits for research"), v("")]),
      ])
      |> ignore
      call(
        prop(prop(api_bindings, "dependency_1"), "default"),
        "doesNotMatch",
        [
          html,
          make(global_value("RegExp"), [v("data-action=\"capacity\""), v("")]),
        ],
      )
      |> ignore
      undef()
    }),
  ])
  |> ignore
  specialist_specs.val = v(fn() -> V {
    return sequence([
      obj([
        ("task_id", v("facts")),
        ("name", v("Fact-check contribution")),
        ("owner_id", v("owner-a")),
        ("acceptance_criteria", sequence([v("Verify the source claims")])),
        ("required_evidence", sequence([v("Checked source notes")])),
      ]),
      obj([
        ("task_id", v("alternatives")),
        ("name", v("Alternative analysis")),
        ("owner_id", v("owner-b")),
        ("acceptance_criteria", sequence([v("Compare two alternatives")])),
        ("required_evidence", sequence([v("Comparison text")])),
      ]),
    ])
  })
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "specialists fan out after prerequisites and retain original integration and downstream acceptance",
    ),
    v(fn() -> V {
      let original : V = invoke(make_value.val, [])
      let before : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "json"),
        [original],
      )
      let child : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeSpecialists"),
        [
          obj([
            ("handoff", original),
            ("taskId", v("write")),
            ("specialists", invoke(specialist_specs.val, [])),
            ("recordedAt", timestamp.val),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        invoke(prop(prop(api_bindings, "dependency_5"), "json"), [original]),
        before,
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(
          call(prop(prop(child, "source"), "tasks"), "find", [
            v(fn(t : V) -> V { return v(same(prop(t, "task_id"), v("facts"))) }),
          ]),
          "dependencies",
        ),
        sequence([v("research"), v("design")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        call(prop(prop(child, "source"), "tasks"), "find", [
          v(fn(t : V) -> V { return v(same(prop(t, "task_id"), v("write"))) }),
        ]),
        merge([
          obj([]),
          lookup(prop(prop(original, "source"), "tasks"), v(2)),
          obj([
            (
              "dependencies",
              sequence([
                v("research"),
                v("design"),
                v("facts"),
                v("alternatives"),
              ]),
            ),
          ]),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(prop(child, "source"), "plan_digest"),
        prop(prop(original, "source"), "plan_digest"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "notEqual", [
        prop(child, "execution_digest"),
        prop(original, "execution_digest"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "verifyApproval"),
            [child, invoke(review_for.val, [original])],
          )
        }),
        make(global_value("RegExp"), [v("exact named"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        prop(
          lookup(prop(child, "requests"), v("inputs/write.json")),
          "objective",
        ),
        make(global_value("RegExp"), [
          v("Integrate the independently reviewed"),
          v(""),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(
          lookup(prop(child, "requests"), v("inputs/facts.json")),
          "criteria",
        ),
        sequence([
          obj([
            ("id", v("criterion-1")),
            ("criterion", v("Verify the source claims")),
          ]),
        ]),
      ])
      |> ignore
      let first : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeSpecialists"),
        [
          obj([
            ("handoff", original),
            ("taskId", v("research")),
            ("specialists", invoke(specialist_specs.val, [])),
            ("recordedAt", timestamp.val),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(
          call(prop(prop(first, "source"), "tasks"), "find", [
            v(fn(t : V) -> V { return v(same(prop(t, "task_id"), v("write"))) }),
          ]),
          "dependencies",
        ),
        sequence([v("research"), v("design")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "proposeCapacity"),
            [
              obj([
                ("handoff", child),
                ("ownerLimits", obj([("owner-a", v(1)), ("owner-b", v(1))])),
                ("recordedAt", timestamp.val),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("no dependency edges"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "proposeSpecialists"),
            [
              obj([
                ("handoff", child),
                ("taskId", v("write")),
                ("specialists", invoke(specialist_specs.val, [])),
                ("recordedAt", timestamp.val),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("original unstarted"), v("")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "specialist proposals reject unsafe, ambiguous, missing and authority-expanding fields",
    ),
    v(fn() -> V {
      let args : V = obj([
        ("handoff", invoke(make_value.val, [])),
        ("taskId", v("write")),
        ("recordedAt", timestamp.val),
      ])
      for
        edit in entries(
          sequence([
            v(fn(s : V) -> V { return call(s, "pop", []) }),
            v(fn(s : V) -> V {
              put(lookup(s, v(0)), "task_id", v("write")) |> ignore
              undef()
            }),
            v(fn(s : V) -> V {
              put(lookup(s, v(1)), "task_id", prop(lookup(s, v(0)), "task_id"))
              |> ignore
              undef()
            }),
            v(fn(s : V) -> V {
              put(lookup(s, v(0)), "task_id", v("../escape")) |> ignore
              undef()
            }),
            v(fn(s : V) -> V {
              put(lookup(s, v(0)), "owner_id", v("unknown")) |> ignore
              undef()
            }),
            v(fn(s : V) -> V {
              put(lookup(s, v(0)), "acceptance_criteria", sequence([]))
              |> ignore
              undef()
            }),
            v(fn(s : V) -> V {
              put(lookup(s, v(0)), "required_evidence", sequence([v("")]))
              |> ignore
              undef()
            }),
            v(fn(s : V) -> V {
              put(lookup(s, v(0)), "name", v("")) |> ignore
              undef()
            }),
            v(fn(s : V) -> V {
              put(lookup(s, v(0)), "dependencies", sequence([])) |> ignore
              undef()
            }),
            v(fn(s : V) -> V {
              put(lookup(s, v(0)), "provider_calls_approved", v(true)) |> ignore
              undef()
            }),
          ]),
        ) {
        let specs : V = invoke(specialist_specs.val, [])
        invoke(edit, [specs]) |> ignore
        call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
          v(fn() -> V {
            return invoke(
              prop(prop(api_bindings, "dependency_5"), "proposeSpecialists"),
              [merge([obj([]), args, obj([("specialists", specs)])])],
            )
          }),
        ])
        |> ignore
      }
      for
        specs in entries(
          sequence([
            absent,
            obj([]),
            call(invoke(global_value("Array"), [v(11)]), "fill", [
              lookup(invoke(specialist_specs.val, []), v(0)),
            ]),
          ]),
        ) {
        call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
          v(fn() -> V {
            return invoke(
              prop(prop(api_bindings, "dependency_5"), "proposeSpecialists"),
              [merge([obj([]), args, obj([("specialists", specs)])])],
            )
          }),
        ])
        |> ignore
      }
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "proposeSpecialists"),
            [
              merge([
                obj([]),
                args,
                obj([
                  ("taskId", v("missing")),
                  ("specialists", invoke(specialist_specs.val, [])),
                ]),
              ]),
            ],
          )
        }),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "specialist workflow completes contributions before integration, preserving review and dispatch boundaries",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let original : V = wait(() => call(f, "create", []))
            let original_handoff : V = wait(() => {
              call(f, "getHandoff", [prop(original, "id")])
            })
            let payload : V = @host.checked(() => {
              obj([
                ("id", prop(original, "id")),
                ("taskId", v("write")),
                ("specialists", invoke(specialist_specs.val, [])),
              ])
            })
            let child : V = wait(() => {
              call(prop(f, "api"), "act", [v("specialists"), payload])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(child, "status"), v("awaiting_import")],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(f, "calls"), "length"), v(0)],
              )
            })
            |> ignore
            @host.checked(() => {
              put(prop(f, "controls"), "currentTime", v("2026-10-12T09:00:01Z"))
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                wait(() => {
                  call(prop(f, "api"), "act", [v("specialists"), payload])
                }),
                "id",
              ),
              prop(child, "id"),
            ])
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [
                      call(f, "rootFor", [prop(child, "id")]),
                      v("source-plan.json"),
                    ],
                  ),
                  v("utf8"),
                ])
              }),
              invoke(prop(prop(api_bindings, "dependency_5"), "json"), [plan()]),
            ])
            |> ignore
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                wait(() => call(f, "getHandoff", [prop(original, "id")])),
                original_handoff,
              ],
            )
            |> ignore
            wait(() => call(f, "approve", [prop(original, "id"), v(true)]))
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("prepare"),
                      obj([("id", prop(child, "id"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("exact named"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => call(f, "approve", [prop(child, "id"), v(true)]))
            |> ignore
            let mut state : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(child, "id"))]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [
                  call(
                    call(prop(state, "tasks"), "filter", [
                      v(fn(t : V) -> V { return prop(t, "dispatchable") }),
                    ]),
                    "map",
                    [v(fn(t : V) -> V { return prop(t, "task_id") })],
                  ),
                  sequence([v("research"), v("design")]),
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
                    return call(prop(f, "api"), "act", [
                      v("specialists"),
                      merge([obj([]), payload, obj([("id", prop(child, "id"))])]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("unimported"), v("")]),
                ],
              )
            })
            |> ignore
            for task_id in entries(sequence([v("research"), v("design")])) {
              wait(() => {
                call(prop(f, "api"), "act", [
                  v("dispatch"),
                  obj([("id", prop(child, "id")), ("taskId", task_id)]),
                ])
              })
              |> ignore
              wait(() => call(f, "accept", [prop(child, "id"), task_id]))
              |> ignore
            }
            ({
              state = wait(() => {
                call(prop(f, "api"), "act", [
                  v("prepare"),
                  obj([("id", prop(child, "id"))]),
                ])
              })
              state
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [
                  call(
                    call(prop(state, "tasks"), "filter", [
                      v(fn(t : V) -> V { return prop(t, "dispatchable") }),
                    ]),
                    "map",
                    [v(fn(t : V) -> V { return prop(t, "task_id") })],
                  ),
                  sequence([v("facts"), v("alternatives")]),
                ],
              )
            })
            |> ignore
            for task_id in entries(sequence([v("facts"), v("alternatives")])) {
              wait(() => {
                call(prop(f, "api"), "act", [
                  v("dispatch"),
                  obj([("id", prop(child, "id")), ("taskId", task_id)]),
                ])
              })
              |> ignore
            }
            ({
              state = wait(() => {
                call(prop(f, "api"), "act", [
                  v("prepare"),
                  obj([("id", prop(child, "id"))]),
                ])
              })
              state
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(prop(state, "tasks"), "find", [
                      v(fn(t : V) -> V {
                        return v(same(prop(t, "task_id"), v("write")))
                      }),
                    ]),
                    "dispatchable",
                  ),
                  v(false),
                ],
              )
            })
            |> ignore
            wait(() => call(f, "accept", [prop(child, "id"), v("facts")]))
            |> ignore
            ({
              state = wait(() => {
                call(prop(f, "api"), "act", [
                  v("prepare"),
                  obj([("id", prop(child, "id"))]),
                ])
              })
              state
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(prop(state, "tasks"), "find", [
                      v(fn(t : V) -> V {
                        return v(same(prop(t, "task_id"), v("write")))
                      }),
                    ]),
                    "dispatchable",
                  ),
                  v(false),
                ],
              )
            })
            |> ignore
            wait(() => call(f, "accept", [prop(child, "id"), v("alternatives")]))
            |> ignore
            ({
              state = wait(() => {
                call(prop(f, "api"), "act", [
                  v("prepare"),
                  obj([("id", prop(child, "id"))]),
                ])
              })
              state
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(prop(state, "tasks"), "find", [
                      v(fn(t : V) -> V {
                        return v(same(prop(t, "task_id"), v("write")))
                      }),
                    ]),
                    "dispatchable",
                  ),
                  v(true),
                ],
              )
            })
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(child, "id")), ("taskId", v("write"))]),
              ])
            })
            |> ignore
            wait(() => call(f, "accept", [prop(child, "id"), v("write")]))
            |> ignore
            let integration : V = @host.checked(() => {
              call(prop(f, "submittedInvocations"), "find", [
                v(fn(i : V) -> V {
                  return v(
                    same(prop(prop(i, "request"), "work_item_id"), v("write")),
                  )
                }),
              ])
            })
            @host.checked(() => {
              call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
                call(
                  prop(prop(integration, "request"), "input_artifacts"),
                  "includes",
                  [v("reviews/facts.json")],
                ),
              ])
            })
            |> ignore
            @host.checked(() => {
              call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
                call(
                  prop(prop(integration, "request"), "input_artifacts"),
                  "includes",
                  [v("reviews/alternatives.json")],
                ),
              ])
            })
            |> ignore
            let result_value : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("assemble"),
                obj([("id", prop(child, "id"))]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    prop(prop(result_value, "assembly"), "entries"),
                    "length",
                  ),
                  v(5),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(prop(result_value, "assembly"), "customer_accepted"),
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
                  prop(result_value, "text"),
                  make(global_value("RegExp"), [
                    v("Fact-check contribution"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                wait(() => call(prop(f, "api"), "state", [prop(original, "id")])),
                "status",
              ),
              v("awaiting_import"),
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
      "specialist UI exposes contribution scope and escapes retained provenance",
    ),
    v(fn() -> V {
      let handoff : V = invoke(make_value.val, [])
      let mut entry : V = merge([
        obj([]),
        invoke(prop(prop(api_bindings, "dependency_5"), "projectDeliverable"), [
          handoff, absent,
        ]),
        obj([
          ("source", prop(handoff, "source")),
          ("graph", prop(handoff, "graph")),
        ]),
      ])
      let mut html : V = invoke(
        prop(prop(api_bindings, "dependency_7"), "renderDeliverablePanel"),
        [
          obj([
            ("entries", sequence([entry])),
            ("selected", prop(entry, "id")),
            (
              "draft",
              obj([
                (
                  "specialistRows",
                  sequence([
                    obj([
                      ("task_id", v("part")),
                      ("name", v("<script>")),
                      ("owner_id", v("owner-a")),
                      ("criteria", v("")),
                      ("evidence", v("")),
                    ]),
                  ]),
                ),
              ]),
            ),
            ("busy", v(false)),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        html,
        make(global_value("RegExp"), [v("Create specialist delegation"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        html,
        make(global_value("RegExp"), [v("&lt;script&gt;"), v("")]),
      ])
      |> ignore
      let child : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeSpecialists"),
        [
          obj([
            ("handoff", handoff),
            ("taskId", v("write")),
            ("specialists", invoke(specialist_specs.val, [])),
            ("recordedAt", timestamp.val),
          ]),
        ],
      )
      ({
        entry = merge([
          obj([]),
          invoke(
            prop(prop(api_bindings, "dependency_5"), "projectDeliverable"),
            [child, absent],
          ),
          obj([
            ("source", prop(child, "source")),
            ("graph", prop(child, "graph")),
          ]),
        ])
        entry
      })
      |> ignore
      ({
        html = invoke(
          prop(prop(api_bindings, "dependency_7"), "renderDeliverablePanel"),
          [
            obj([
              ("entries", sequence([entry])),
              ("selected", prop(entry, "id")),
              ("draft", obj([])),
              ("busy", v(false)),
            ]),
          ],
        )
        html
      })
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        html,
        make(global_value("RegExp"), [
          v("Original integration gate: write"),
          v(""),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        html,
        make(global_value("RegExp"), [
          v("Contributions: facts, alternatives"),
          v(""),
        ]),
      ])
      |> ignore
      call(
        prop(prop(api_bindings, "dependency_1"), "default"),
        "doesNotMatch",
        [
          html,
          make(global_value("RegExp"), [v("data-action=\"specialists\""), v("")]),
        ],
      )
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        html,
        make(global_value("RegExp"), [v("data-action=\"capacity\""), v("")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "mounted specialist form validates, adds/removes rows, submits selected integration and resets stale selection",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let original : V = wait(() => call(f, "create", []))
            let h : V = @host.checked(() => panel_harness())
            let requests : V = sequence([])
            let dispose : V = {
              let arguments : FixedArray[V] = [
                prop(h, "host"),
                obj([
                  (
                    "fetcher",
                    v(fn(url : V, options : V) -> V {
                      promise(() => {
                        if truthy(v(!truthy(options))) {
                          return obj([
                            ("ok", v(true)),
                            (
                              "json",
                              v(fn() -> V {
                                promise(() => {
                                  return obj([
                                    (
                                      "deliverables",
                                      wait(() => {
                                        call(prop(f, "api"), "list", [])
                                      }),
                                    ),
                                  ])
                                })
                              }),
                            ),
                          ])
                        }
                        let payload : V = @host.checked(() => {
                          call(global_value("JSON"), "parse", [
                            prop(options, "body"),
                          ])
                        })
                        @host.checked(() => {
                          call(requests, "push", [
                            obj([("url", url), ("payload", payload)]),
                          ])
                        })
                        |> ignore
                        return @host.checked(() => {
                          obj([
                            ("ok", v(true)),
                            (
                              "json",
                              v(fn() -> V {
                                promise(() => {
                                  return @host.checked(() => {
                                    call(prop(f, "api"), "act", [
                                      call(call(url, "split", [v("/")]), "at", [
                                        v(-1.0),
                                      ]),
                                      payload,
                                    ])
                                  })
                                })
                              }),
                            ),
                          ])
                        })
                      })
                    }),
                  ),
                ]),
              ]
              @host.checked(() => {
                invoke(
                  prop(
                    prop(api_bindings, "dependency_7"),
                    "mountDeliverablePanel",
                  ),
                  arguments,
                )
              })
            }
            wait(() => {
              make(global_value("Promise"), [
                v(fn(resolve : V) -> V {
                  return invoke(global_value("setTimeout"), [resolve, v(10)])
                }),
              ])
            })
            |> ignore
            @host.checked(() => put(prop(h, "integration"), "value", v("write")))
            |> ignore
            @host.checked(() => {
              call(prop(prop(h, "integration"), "events"), "change", [
                obj([("target", prop(h, "integration"))]),
              ])
            })
            |> ignore
            wait(() => call(prop(prop(h, "submit"), "events"), "click", []))
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(requests, "length"), v(0)],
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
                    v("Every contribution needs"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => call(h, "fill", [])) |> ignore
            wait(() => call(prop(prop(h, "add"), "events"), "click", []))
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(prop(h, "host"), "innerHTML"),
                  make(global_value("RegExp"), [v("Contribution 3"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => call(prop(prop(h, "remove"), "events"), "click", []))
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "doesNotMatch",
                [
                  prop(prop(h, "host"), "innerHTML"),
                  make(global_value("RegExp"), [v("Contribution 3"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => call(prop(prop(h, "submit"), "events"), "click", []))
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(requests, "length"), v(1)],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(lookup(requests, v(0)), "url"),
                  v("/api/deliverables/specialists"),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(prop(lookup(requests, v(0)), "payload"), "id"),
                  prop(original, "id"),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(prop(lookup(requests, v(0)), "payload"), "taskId"),
                  v("write"),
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
                    lookup(
                      prop(
                        prop(lookup(requests, v(0)), "payload"),
                        "specialists",
                      ),
                      v(0),
                    ),
                    "acceptance_criteria",
                  ),
                  sequence([v("Verify source claims"), v("Check alternatives")]),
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
                    v("Original integration gate: write"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              put(prop(h, "saved"), "value", prop(original, "id"))
            })
            |> ignore
            @host.checked(() => {
              call(prop(prop(h, "saved"), "events"), "change", [
                obj([("target", prop(h, "saved"))]),
              ])
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "doesNotMatch",
                [
                  prop(prop(h, "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("value=\"Contribution 1\""),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            wait(() => call(prop(prop(h, "submit"), "events"), "click", []))
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(requests, "length"),
                  v(1),
                  v("switching board clears stale form contents"),
                ],
              )
            })
            |> ignore
            @host.checked(() => invoke(dispose, [])) |> ignore
            undef()
          })
        }),
      )
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "specialist mounted repeated clicks serialize and late results cannot redraw a dismissed panel",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            wait(() => call(f, "create", [])) |> ignore
            let h : V = @host.checked(() => panel_harness())
            let mut release : V = undef()
            let mut writes : V = v(0)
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
            let dispose : V = {
              let arguments : FixedArray[V] = [
                prop(h, "host"),
                obj([
                  (
                    "fetcher",
                    v(fn(_url : V, options : V) -> V {
                      promise(() => {
                        if truthy(v(!truthy(options))) {
                          return obj([
                            ("ok", v(true)),
                            (
                              "json",
                              v(fn() -> V {
                                promise(() => {
                                  return obj([
                                    (
                                      "deliverables",
                                      wait(() => {
                                        call(prop(f, "api"), "list", [])
                                      }),
                                    ),
                                  ])
                                })
                              }),
                            ),
                          ])
                        }
                        ({
                          let prior = writes
                          ({
                            writes = combine(writes, v(1))
                            writes
                          })
                          |> ignore
                          prior
                        })
                        |> ignore
                        wait(() => pending) |> ignore
                        return @host.checked(() => {
                          obj([
                            ("ok", v(true)),
                            (
                              "json",
                              v(fn() -> V {
                                promise(() => {
                                  return @host.checked(() => {
                                    call(prop(f, "api"), "act", [
                                      v("specialists"),
                                      call(global_value("JSON"), "parse", [
                                        prop(options, "body"),
                                      ]),
                                    ])
                                  })
                                })
                              }),
                            ),
                          ])
                        })
                      })
                    }),
                  ),
                ]),
              ]
              @host.checked(() => {
                invoke(
                  prop(
                    prop(api_bindings, "dependency_7"),
                    "mountDeliverablePanel",
                  ),
                  arguments,
                )
              })
            }
            wait(() => {
              make(global_value("Promise"), [
                v(fn(resolve : V) -> V {
                  return invoke(global_value("setTimeout"), [resolve, v(10)])
                }),
              ])
            })
            |> ignore
            @host.checked(() => call(h, "fill", [])) |> ignore
            @host.checked(() => put(prop(h, "integration"), "value", v("write")))
            |> ignore
            let first : V = @host.checked(() => {
              call(prop(prop(h, "submit"), "events"), "click", [])
            })
            wait(() => call(prop(prop(h, "submit"), "events"), "click", []))
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [writes, v(1)],
              )
            })
            |> ignore
            let before : V = prop(prop(h, "host"), "innerHTML")
            @host.checked(() => invoke(dispose, [])) |> ignore
            @host.checked(() => invoke(release, [])) |> ignore
            wait(() => first) |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(h, "host"), "innerHTML"), before],
              )
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(wait(() => call(prop(f, "api"), "list", [])), "length"),
              v(2),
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
      "generated specialist IDs avoid existing task collisions and form owners come from the board",
    ),
    v(fn() -> V {
      let rows : V = invoke(
        prop(prop(api_bindings, "dependency_7"), "specialistRows"),
        [
          obj([
            (
              "tasks",
              sequence([
                obj([("task_id", v("specialist-1")), ("owner_id", v("alpha"))]),
                obj([("task_id", v("specialist-3")), ("owner_id", v("beta"))]),
              ]),
            ),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        call(rows, "map", [v(fn(r : V) -> V { return prop(r, "task_id") })]),
        sequence([v("specialist-2"), v("specialist-4")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        call(rows, "map", [v(fn(r : V) -> V { return prop(r, "owner_id") })]),
        sequence([v("alpha"), v("beta")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  same_owner_specs.val = v(fn() -> V {
    return call(invoke(specialist_specs.val, []), "map", [
      v(fn(spec : V) -> V {
        return merge([obj([]), spec, obj([("owner_id", v("owner-a"))])])
      }),
    ])
  })
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R592 capacity composes specialist provenance and preserves the exact integration gate",
    ),
    v(fn() -> V {
      let original : V = invoke(make_value.val, [])
      let delegated : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeSpecialists"),
        [
          obj([
            ("handoff", original),
            ("taskId", v("write")),
            ("specialists", invoke(same_owner_specs.val, [])),
            ("recordedAt", timestamp.val),
          ]),
        ],
      )
      let before : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "json"),
        [delegated],
      )
      let child : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeCapacity"),
        [
          obj([
            ("handoff", delegated),
            ("ownerLimits", obj([("owner-a", v(1)), ("owner-b", v(1))])),
            ("recordedAt", timestamp.val),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        invoke(prop(prop(api_bindings, "dependency_5"), "json"), [delegated]),
        before,
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(prop(child, "source"), "specialists"),
        prop(prop(delegated, "source"), "specialists"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(prop(prop(child, "source"), "capacity"), "parent_id"),
        prop(delegated, "id"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(prop(prop(child, "source"), "capacity"), "parent_execution_digest"),
        prop(delegated, "execution_digest"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(prop(prop(child, "source"), "specialists"), "parent_id"),
        prop(original, "id"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(prop(child, "source"), "plan_digest"),
        prop(prop(original, "source"), "plan_digest"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(prop(prop(child, "source"), "capacity"), "added_dependencies"),
        sequence([
          obj([
            ("task_id", v("alternatives")),
            ("prerequisite_id", v("facts")),
            ("owner_id", v("owner-a")),
            ("lane", v(1)),
          ]),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(prop(prop(child, "source"), "capacity"), "original_dependencies"),
        call(prop(prop(delegated, "source"), "tasks"), "map", [
          v(fn(t : V) -> V {
            return obj([
              ("task_id", prop(t, "task_id")),
              ("dependencies", prop(t, "dependencies")),
            ])
          }),
        ]),
      ])
      |> ignore
      for task in entries(prop(prop(delegated, "source"), "tasks")) {
        let scoped : V = call(prop(prop(child, "source"), "tasks"), "find", [
          v(fn(t : V) -> V {
            return v(same(prop(t, "task_id"), prop(task, "task_id")))
          }),
        ])
        call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
          merge([
            obj([]),
            scoped,
            obj([("dependencies", prop(task, "dependencies"))]),
          ]),
          task,
          v("only prerequisites may change"),
        ])
        |> ignore
        call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
          call(prop(task, "dependencies"), "every", [
            v(fn(id : V) -> V {
              return call(prop(scoped, "dependencies"), "includes", [id])
            }),
          ]),
        ])
        |> ignore
      }
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        call(prop(prop(child, "source"), "tasks"), "find", [
          v(fn(t : V) -> V { return v(same(prop(t, "task_id"), v("write"))) }),
        ]),
        call(prop(prop(delegated, "source"), "tasks"), "find", [
          v(fn(t : V) -> V { return v(same(prop(t, "task_id"), v("write"))) }),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        prop(
          lookup(prop(child, "requests"), v("inputs/write.json")),
          "objective",
        ),
        make(global_value("RegExp"), [
          v("Integrate the independently reviewed specialist contributions"),
          v(""),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(
          lookup(prop(child, "requests"), v("inputs/write.json")),
          "criteria",
        ),
        prop(
          lookup(prop(delegated, "requests"), v("inputs/write.json")),
          "criteria",
        ),
      ])
      |> ignore
      for prior in entries(sequence([original, delegated])) {
        call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
          v(fn() -> V {
            return invoke(
              prop(prop(api_bindings, "dependency_5"), "verifyApproval"),
              [child, invoke(review_for.val, [prior])],
            )
          }),
          make(global_value("RegExp"), [v("exact named"), v("")]),
        ])
        |> ignore
      }
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          invoke(prop(prop(api_bindings, "dependency_5"), "verifyApproval"), [
            child,
            invoke(review_for.val, [child]),
          ]),
          "provider_calls_approved",
        ),
        v(false),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "verifyApproval"),
            [child, invoke(review_for.val, [child]), v(true)],
          )
        }),
        make(global_value("RegExp"), [v("explicit approval"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          invoke(
            prop(prop(api_bindings, "dependency_5"), "projectDeliverable"),
            [child, absent],
          ),
          "status",
        ),
        v("awaiting_import"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
        call(
          prop(
            invoke(
              prop(prop(api_bindings, "dependency_5"), "projectDeliverable"),
              [child, absent],
            ),
            "tasks",
          ),
          "every",
          [v(fn(t : V) -> V { return v(!truthy(prop(t, "dispatchable"))) })],
        ),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R592 lane bounds hold for all reachable acceptance frontiers with mixed owners and reversed tasks",
    ),
    v(fn() -> V {
      for reverse in entries(sequence([v(false), v(true)])) {
        for a in entries(sequence([v(1), v(2)])) {
          for b in entries(sequence([v(1), v(2)])) {
            let value : V = plan()
            if truthy(reverse) {
              call(prop(value, "tasks"), "reverse", []) |> ignore
            }
            let original : V = invoke(make_value.val, [value])
            let specs : V = call(
              sequence([
                v("facts"),
                v("alternatives"),
                v("evidence"),
                v("critique"),
                v("summary"),
              ]),
              "map",
              [
                v(fn(id : V, i : V) -> V {
                  return obj([
                    ("task_id", id),
                    ("name", id),
                    (
                      "owner_id",
                      if truthy(v(number(i) < 3.0)) {
                        v("owner-a")
                      } else {
                        v("owner-b")
                      },
                    ),
                    (
                      "acceptance_criteria",
                      sequence([v("Review " + string(id))]),
                    ),
                    ("required_evidence", sequence([v(string(id) + " notes")])),
                  ])
                }),
              ],
            )
            let delegated : V = invoke(
              prop(prop(api_bindings, "dependency_5"), "proposeSpecialists"),
              [
                obj([
                  ("handoff", original),
                  ("taskId", v("write")),
                  ("specialists", specs),
                  ("recordedAt", timestamp.val),
                ]),
              ],
            )
            let limits : V = obj([("owner-a", a), ("owner-b", b)])
            let scoped : V = invoke(
              prop(prop(api_bindings, "dependency_5"), "proposeCapacity"),
              [
                obj([
                  ("handoff", delegated),
                  ("ownerLimits", limits),
                  ("recordedAt", timestamp.val),
                ]),
              ],
            )
            let tasks : V = prop(prop(scoped, "source"), "tasks")
            let order : V = call(
              prop(prop(prop(scoped, "source"), "capacity"), "assignments"),
              "map",
              [v(fn(t : V) -> V { return prop(t, "task_id") })],
            )
            for task in entries(tasks) {
              call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
                call(prop(task, "dependencies"), "every", [
                  v(fn(dep : V) -> V {
                    return v(
                      number(call(order, "indexOf", [dep])) <
                      number(call(order, "indexOf", [prop(task, "task_id")])),
                    )
                  }),
                ]),
                v("lanes never create a cycle"),
              ])
              |> ignore
            }
            for mask = v(0)
                truthy(
                 v(
                   number(mask) <
                   number(
                     call(global_value("Math"), "pow", [
                       v(2),
                       prop(tasks, "length"),
                     ]),
                   ),
                 ),
               )
                mask = v(number(mask) + 1.0) {
              let accepted : V = make(global_value("Set"), [
                call(
                  call(tasks, "filter", [
                    v(fn(__value : V, i : V) -> V {
                      return v(
                        number(mask).to_int() &
                        number(v(number(v(1)).to_int() << number(i).to_int())).to_int(),
                      )
                    }),
                  ]),
                  "map",
                  [v(fn(t : V) -> V { return prop(t, "task_id") })],
                ),
              ])
              if truthy(
                  call(tasks, "some", [
                    v(fn(t : V) -> V {
                      return then_value(
                        call(accepted, "has", [prop(t, "task_id")]),
                        () => {
                          call(prop(t, "dependencies"), "some", [
                            v(fn(dep : V) -> V {
                              return v(!truthy(call(accepted, "has", [dep])))
                            }),
                          ])
                        },
                      )
                    }),
                  ]),
                ) {
                continue
              }
              let ready : V = call(tasks, "filter", [
                v(fn(t : V) -> V {
                  return then_value(
                    v(!truthy(call(accepted, "has", [prop(t, "task_id")]))),
                    () => {
                      call(prop(t, "dependencies"), "every", [
                        v(fn(dep : V) -> V {
                          return call(accepted, "has", [dep])
                        }),
                      ])
                    },
                  )
                }),
              ])
              for
                element_60478 in entries(
                  call(global_value("Object"), "entries", [limits]),
                ) {
                let group_60478 : V = element_60478
                let owner : V = opt(group_60478, "0")
                let limit : V = opt(group_60478, "1")
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "ok",
                  [
                    v(
                      scalar(
                        call(ready, "filter", [
                          v(fn(t : V) -> V {
                            return v(same(prop(t, "owner_id"), owner))
                          }),
                        ]),
                        "length",
                      ) <=
                      number(limit),
                    ),
                  ],
                )
                |> ignore
              }
            }
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                prop(
                  call(tasks, "find", [
                    v(fn(t : V) -> V {
                      return v(same(prop(t, "task_id"), v("write")))
                    }),
                  ]),
                  "acceptance_criteria",
                ),
                prop(
                  call(prop(prop(original, "source"), "tasks"), "find", [
                    v(fn(t : V) -> V {
                      return v(same(prop(t, "task_id"), v("write")))
                    }),
                  ]),
                  "acceptance_criteria",
                ),
              ],
            )
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
              call(
                prop(
                  prop(prop(delegated, "source"), "specialists"),
                  "contribution_ids",
                ),
                "every",
                [
                  v(fn(id : V) -> V {
                    return call(
                      prop(
                        call(tasks, "find", [
                          v(fn(t : V) -> V {
                            return v(same(prop(t, "task_id"), v("write")))
                          }),
                        ]),
                        "dependencies",
                      ),
                      "includes",
                      [id],
                    )
                  }),
                ],
              ),
            ])
            |> ignore
            let parallel : V = call(tasks, "filter", [
              v(fn(t : V) -> V {
                return call(sequence([v("facts"), v("critique")]), "includes", [
                  prop(t, "task_id"),
                ])
              }),
            ])
            call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
              call(parallel, "every", [
                v(fn(t : V) -> V {
                  return v(
                    !truthy(
                      call(prop(t, "dependencies"), "some", [
                        v(fn(id : V) -> V {
                          return call(
                            sequence([v("facts"), v("critique")]),
                            "includes",
                            [id],
                          )
                        }),
                      ]),
                    ),
                  )
                }),
              ]),
              v("separate owners retain parallel first contributions"),
            ])
            |> ignore
          }
        }
      }
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R592 delegated capacity rejects malformed, no-op, repeated-scoping and reverse composition",
    ),
    v(fn() -> V {
      let delegated : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeSpecialists"),
        [
          obj([
            ("handoff", invoke(make_value.val, [])),
            ("taskId", v("write")),
            ("specialists", invoke(same_owner_specs.val, [])),
            ("recordedAt", timestamp.val),
          ]),
        ],
      )
      let before : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "json"),
        [delegated],
      )
      for
        owner_limits in entries(
          sequence([
            absent,
            sequence([]),
            obj([]),
            obj([("owner-a", v(1))]),
            obj([("owner-a", v(1)), ("owner-b", v(0))]),
            obj([("owner-a", v(1.5)), ("owner-b", v(1))]),
            obj([("owner-a", v("1")), ("owner-b", v(1))]),
            obj([("owner-a", v(101)), ("owner-b", v(1))]),
            obj([("owner-a", v(1)), ("owner-b", v(1)), ("outsider", v(1))]),
          ]),
        ) {
        call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
          v(fn() -> V {
            return invoke(
              prop(prop(api_bindings, "dependency_5"), "proposeCapacity"),
              [
                obj([
                  ("handoff", delegated),
                  ("ownerLimits", owner_limits),
                  ("recordedAt", timestamp.val),
                ]),
              ],
            )
          }),
          make(global_value("RegExp"), [v("one integer capacity"), v("")]),
        ])
        |> ignore
      }
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "proposeCapacity"),
            [
              obj([
                ("handoff", delegated),
                ("ownerLimits", obj([("owner-a", v(100)), ("owner-b", v(100))])),
                ("recordedAt", timestamp.val),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("no dependency edges"), v("")]),
      ])
      |> ignore
      let child : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeCapacity"),
        [
          obj([
            ("handoff", delegated),
            ("ownerLimits", obj([("owner-a", v(1)), ("owner-b", v(1))])),
            ("recordedAt", timestamp.val),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "proposeCapacity"),
            [
              obj([
                ("handoff", child),
                ("ownerLimits", obj([("owner-a", v(2)), ("owner-b", v(1))])),
                ("recordedAt", timestamp.val),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("existing capacity or rework"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_5"), "proposeSpecialists"),
            [
              obj([
                ("handoff", child),
                ("taskId", v("write")),
                ("specialists", invoke(same_owner_specs.val, [])),
                ("recordedAt", timestamp.val),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("original unstarted"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        invoke(prop(prop(api_bindings, "dependency_5"), "json"), [delegated]),
        before,
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R592 real host keeps contribution lane and integration review gates through the synthetic execution journey",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let original : V = wait(() => call(f, "create", []))
            let delegated : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("specialists"),
                obj([
                  ("id", prop(original, "id")),
                  ("taskId", v("write")),
                  ("specialists", invoke(same_owner_specs.val, [])),
                ]),
              ])
            })
            let before : V = wait(() => {
              call(f, "getHandoff", [prop(delegated, "id")])
            })
            let payload : V = obj([
              ("id", prop(delegated, "id")),
              ("ownerLimits", obj([("owner-a", v(1)), ("owner-b", v(1))])),
            ])
            let child : V = wait(() => {
              call(prop(f, "api"), "act", [v("capacity"), payload])
            })
            @host.checked(() => {
              put(prop(f, "controls"), "currentTime", v("2026-10-12T09:00:01Z"))
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                wait(() => call(prop(f, "api"), "act", [v("capacity"), payload])),
                "id",
              ),
              prop(child, "id"),
            ])
            |> ignore
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                wait(() => call(f, "getHandoff", [prop(delegated, "id")])),
                before,
              ],
            )
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [
                      call(f, "rootFor", [prop(child, "id")]),
                      v("source-plan.json"),
                    ],
                  ),
                  v("utf8"),
                ])
              }),
              invoke(prop(prop(api_bindings, "dependency_5"), "json"), [plan()]),
            ])
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(child, "status"), v("awaiting_import")],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(f, "calls"), sequence([])],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(f, "submits"), sequence([])],
              )
            })
            |> ignore
            wait(() => call(f, "approve", [prop(delegated, "id"), v(true)]))
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("prepare"),
                      obj([("id", prop(child, "id"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("exact named"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => call(f, "approve", [prop(child, "id"), v(true)]))
            |> ignore
            let mut state : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(child, "id"))]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [
                  call(
                    call(prop(state, "tasks"), "filter", [
                      v(fn(t : V) -> V { return prop(t, "dispatchable") }),
                    ]),
                    "map",
                    [v(fn(t : V) -> V { return prop(t, "task_id") })],
                  ),
                  sequence([v("research"), v("design")]),
                ],
              )
            })
            |> ignore
            for task_id in entries(sequence([v("research"), v("design")])) {
              wait(() => {
                call(prop(f, "api"), "act", [
                  v("dispatch"),
                  obj([("id", prop(child, "id")), ("taskId", task_id)]),
                ])
              })
              |> ignore
              wait(() => call(f, "accept", [prop(child, "id"), task_id]))
              |> ignore
            }
            ({
              state = wait(() => {
                call(prop(f, "api"), "act", [
                  v("prepare"),
                  obj([("id", prop(child, "id"))]),
                ])
              })
              state
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [
                  call(
                    call(prop(state, "tasks"), "filter", [
                      v(fn(t : V) -> V { return prop(t, "dispatchable") }),
                    ]),
                    "map",
                    [v(fn(t : V) -> V { return prop(t, "task_id") })],
                  ),
                  sequence([v("facts")]),
                ],
              )
            })
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(child, "id")), ("taskId", v("facts"))]),
              ])
            })
            |> ignore
            ({
              state = wait(() => {
                call(prop(f, "api"), "act", [
                  v("prepare"),
                  obj([("id", prop(child, "id"))]),
                ])
              })
              state
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(prop(state, "tasks"), "find", [
                      v(fn(t : V) -> V {
                        return v(same(prop(t, "task_id"), v("alternatives")))
                      }),
                    ]),
                    "dispatchable",
                  ),
                  v(false),
                  v("execution without acceptance never releases a lane"),
                ],
              )
            })
            |> ignore
            wait(() => call(f, "accept", [prop(child, "id"), v("facts")]))
            |> ignore
            ({
              state = wait(() => {
                call(prop(f, "api"), "act", [
                  v("prepare"),
                  obj([("id", prop(child, "id"))]),
                ])
              })
              state
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [
                  call(
                    call(prop(state, "tasks"), "filter", [
                      v(fn(t : V) -> V { return prop(t, "dispatchable") }),
                    ]),
                    "map",
                    [v(fn(t : V) -> V { return prop(t, "task_id") })],
                  ),
                  sequence([v("alternatives")]),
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
                    call(prop(state, "tasks"), "find", [
                      v(fn(t : V) -> V {
                        return v(same(prop(t, "task_id"), v("write")))
                      }),
                    ]),
                    "dispatchable",
                  ),
                  v(false),
                ],
              )
            })
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(child, "id")), ("taskId", v("alternatives"))]),
              ])
            })
            |> ignore
            ({
              state = wait(() => {
                call(prop(f, "api"), "act", [
                  v("prepare"),
                  obj([("id", prop(child, "id"))]),
                ])
              })
              state
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(prop(state, "tasks"), "find", [
                      v(fn(t : V) -> V {
                        return v(same(prop(t, "task_id"), v("write")))
                      }),
                    ]),
                    "dispatchable",
                  ),
                  v(false),
                  v("all contributions still need named review"),
                ],
              )
            })
            |> ignore
            wait(() => call(f, "accept", [prop(child, "id"), v("alternatives")]))
            |> ignore
            ({
              state = wait(() => {
                call(prop(f, "api"), "act", [
                  v("prepare"),
                  obj([("id", prop(child, "id"))]),
                ])
              })
              state
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [
                  call(
                    call(prop(state, "tasks"), "filter", [
                      v(fn(t : V) -> V { return prop(t, "dispatchable") }),
                    ]),
                    "map",
                    [v(fn(t : V) -> V { return prop(t, "task_id") })],
                  ),
                  sequence([v("write")]),
                ],
              )
            })
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(child, "id")), ("taskId", v("write"))]),
              ])
            })
            |> ignore
            wait(() => call(f, "accept", [prop(child, "id"), v("write")]))
            |> ignore
            let integration : V = @host.checked(() => {
              call(prop(f, "submittedInvocations"), "find", [
                v(fn(i : V) -> V {
                  return v(
                    same(prop(prop(i, "request"), "work_item_id"), v("write")),
                  )
                }),
              ])
            })
            @host.checked(() => {
              call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
                call(
                  prop(prop(integration, "request"), "input_artifacts"),
                  "includes",
                  [v("reviews/facts.json")],
                ),
              ])
            })
            |> ignore
            @host.checked(() => {
              call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
                call(
                  prop(prop(integration, "request"), "input_artifacts"),
                  "includes",
                  [v("reviews/alternatives.json")],
                ),
              ])
            })
            |> ignore
            let assembly : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("assemble"),
                obj([("id", prop(child, "id"))]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(prop(prop(assembly, "assembly"), "entries"), "length"),
                  v(5),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(prop(assembly, "assembly"), "customer_accepted"),
                  v(false),
                ],
              )
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                wait(() => call(prop(f, "api"), "state", [prop(original, "id")])),
                "status",
              ),
              v("awaiting_import"),
            ])
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                wait(() => {
                  call(prop(f, "api"), "state", [prop(delegated, "id")])
                }),
                "status",
              ),
              v("awaiting_import"),
            ])
            |> ignore
            wait(() => call(f, "approve", [prop(delegated, "id")])) |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(delegated, "id"))]),
              ])
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [v("capacity"), payload])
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
    v(
      "R592 corrupted delegated source blocks capacity without producing a new child",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let original : V = wait(() => call(f, "create", []))
            let delegated : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("specialists"),
                obj([
                  ("id", prop(original, "id")),
                  ("taskId", v("write")),
                  ("specialists", invoke(same_owner_specs.val, [])),
                ]),
              ])
            })
            let before : V = wait(() => {
              call(f, "getHandoff", [prop(delegated, "id")])
            })
            wait(() => {
              call(f, "put", [
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [
                    call(f, "rootFor", [prop(delegated, "id")]),
                    v("source-plan.json"),
                  ],
                ),
                v("changed plan bytes"),
              ])
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("capacity"),
                      obj([
                        ("id", prop(delegated, "id")),
                        (
                          "ownerLimits",
                          obj([("owner-a", v(1)), ("owner-b", v(1))]),
                        ),
                      ]),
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
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(wait(() => call(prop(f, "api"), "list", [])), "length"),
              v(2),
            ])
            |> ignore
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                wait(() => call(f, "getHandoff", [prop(delegated, "id")])),
                before,
              ],
            )
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(f, "calls"), sequence([])],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(f, "submits"), sequence([])],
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
      "R592 mounted delegated capacity validates, submits, retains provenance and resets board-local limits",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let original : V = wait(() => call(f, "create", []))
            let delegated : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("specialists"),
                obj([
                  ("id", prop(original, "id")),
                  ("taskId", v("write")),
                  ("specialists", invoke(same_owner_specs.val, [])),
                ]),
              ])
            })
            let h : V = @host.checked(() => capacity_panel_harness())
            let requests : V = sequence([])
            let dispose : V = {
              let arguments : FixedArray[V] = [
                prop(h, "host"),
                obj([
                  (
                    "fetcher",
                    v(fn(url : V, options : V) -> V {
                      promise(() => {
                        if truthy(v(!truthy(options))) {
                          return obj([
                            ("ok", v(true)),
                            (
                              "json",
                              v(fn() -> V {
                                promise(() => {
                                  return obj([
                                    (
                                      "deliverables",
                                      wait(() => {
                                        call(prop(f, "api"), "list", [])
                                      }),
                                    ),
                                  ])
                                })
                              }),
                            ),
                          ])
                        }
                        let payload : V = @host.checked(() => {
                          call(global_value("JSON"), "parse", [
                            prop(options, "body"),
                          ])
                        })
                        @host.checked(() => {
                          call(requests, "push", [
                            obj([("url", url), ("payload", payload)]),
                          ])
                        })
                        |> ignore
                        let attempted = wrap_async(() => {
                          let result_value : V = wait(() => {
                            call(prop(f, "api"), "act", [
                              call(call(url, "split", [v("/")]), "at", [v(-1.0)]),
                              payload,
                            ])
                          })
                          return obj([
                            ("ok", v(true)),
                            (
                              "json",
                              v(fn() -> V {
                                promise(() => { return result_value })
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
                                    return obj([
                                      ("error", prop(error_value, "message")),
                                    ])
                                  })
                                }),
                              ),
                            ])
                          }
                        }
                      })
                    }),
                  ),
                ]),
              ]
              @host.checked(() => {
                invoke(
                  prop(
                    prop(api_bindings, "dependency_7"),
                    "mountDeliverablePanel",
                  ),
                  arguments,
                )
              })
            }
            wait(() => {
              make(global_value("Promise"), [
                v(fn(resolve : V) -> V {
                  return invoke(global_value("setTimeout"), [resolve, v(10)])
                }),
              ])
            })
            |> ignore
            @host.checked(() => call(h, "select", [prop(delegated, "id")]))
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(prop(h, "host"), "innerHTML"),
                  make(global_value("RegExp"), [
                    v("Includes every specialist contribution"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => call(h, "input", [v("{")])) |> ignore
            wait(() => {
              call(
                prop(prop(prop(h, "controls"), "capacity"), "events"),
                "click",
                [],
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
                    v("Owner capacities must be a JSON object"),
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
                [prop(requests, "length"), v(0)],
              )
            })
            |> ignore
            @host.checked(() => {
              call(h, "input", [v("{\"owner-a\":0,\"owner-b\":1}")])
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(prop(h, "controls"), "capacity"), "events"),
                "click",
                [],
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
                    v("one integer capacity"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(wait(() => call(prop(f, "api"), "list", [])), "length"),
              v(2),
            ])
            |> ignore
            @host.checked(() => {
              call(h, "input", [v("{\"owner-a\":1,\"owner-b\":1}")])
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(prop(h, "controls"), "capacity"), "events"),
                "click",
                [],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(call(requests, "at", [v(-1.0)]), "url"),
                  v("/api/deliverables/capacity"),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(prop(call(requests, "at", [v(-1.0)]), "payload"), "id"),
                  prop(delegated, "id"),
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
                    prop(call(requests, "at", [v(-1.0)]), "payload"),
                    "ownerLimits",
                  ),
                  obj([("owner-a", v(1)), ("owner-b", v(1))]),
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
                    v("alternatives waits for facts"),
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
                    v("Original integration gate: write"),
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
                    v("Nothing has executed"),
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
                [prop(prop(h, "controls"), "capacity"), undef()],
              )
            })
            |> ignore
            @host.checked(() => call(h, "select", [prop(delegated, "id")]))
            |> ignore
            @host.checked(() => {
              call(h, "input", [v("{\"owner-a\":99,\"owner-b\":1}")])
            })
            |> ignore
            @host.checked(() => call(h, "select", [prop(original, "id")]))
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(prop(prop(h, "controls"), "limits"), "value"),
                  v("{\"owner-a\":1,\"owner-b\":1}"),
                  v("saved-board change discards another board's limits"),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(f, "calls"), sequence([])],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(f, "submits"), sequence([])],
              )
            })
            |> ignore
            @host.checked(() => invoke(dispose, [])) |> ignore
            undef()
          })
        }),
      )
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R592 mounted capacity serializes repeated clicks and ignores a late result after disposal",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let original : V = wait(() => call(f, "create", []))
            let delegated : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("specialists"),
                obj([
                  ("id", prop(original, "id")),
                  ("taskId", v("write")),
                  ("specialists", invoke(same_owner_specs.val, [])),
                ]),
              ])
            })
            let h : V = @host.checked(() => capacity_panel_harness())
            let mut release : V = undef()
            let mut writes : V = v(0)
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
            let dispose : V = {
              let arguments : FixedArray[V] = [
                prop(h, "host"),
                obj([
                  (
                    "fetcher",
                    v(fn(_url : V, options : V) -> V {
                      promise(() => {
                        if truthy(v(!truthy(options))) {
                          return obj([
                            ("ok", v(true)),
                            (
                              "json",
                              v(fn() -> V {
                                promise(() => {
                                  return obj([
                                    (
                                      "deliverables",
                                      wait(() => {
                                        call(prop(f, "api"), "list", [])
                                      }),
                                    ),
                                  ])
                                })
                              }),
                            ),
                          ])
                        }
                        ({
                          let prior = writes
                          ({
                            writes = combine(writes, v(1))
                            writes
                          })
                          |> ignore
                          prior
                        })
                        |> ignore
                        wait(() => pending) |> ignore
                        return @host.checked(() => {
                          obj([
                            ("ok", v(true)),
                            (
                              "json",
                              v(fn() -> V {
                                promise(() => {
                                  return @host.checked(() => {
                                    call(prop(f, "api"), "act", [
                                      v("capacity"),
                                      call(global_value("JSON"), "parse", [
                                        prop(options, "body"),
                                      ]),
                                    ])
                                  })
                                })
                              }),
                            ),
                          ])
                        })
                      })
                    }),
                  ),
                ]),
              ]
              @host.checked(() => {
                invoke(
                  prop(
                    prop(api_bindings, "dependency_7"),
                    "mountDeliverablePanel",
                  ),
                  arguments,
                )
              })
            }
            wait(() => {
              make(global_value("Promise"), [
                v(fn(resolve : V) -> V {
                  return invoke(global_value("setTimeout"), [resolve, v(10)])
                }),
              ])
            })
            |> ignore
            @host.checked(() => call(h, "select", [prop(delegated, "id")]))
            |> ignore
            let first : V = @host.checked(() => {
              call(
                prop(prop(prop(h, "controls"), "capacity"), "events"),
                "click",
                [],
              )
            })
            wait(() => {
              call(
                prop(prop(prop(h, "controls"), "capacity"), "events"),
                "click",
                [],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [writes, v(1)],
              )
            })
            |> ignore
            let before : V = prop(prop(h, "host"), "innerHTML")
            @host.checked(() => invoke(dispose, [])) |> ignore
            @host.checked(() => invoke(release, [])) |> ignore
            wait(() => first) |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(h, "host"), "innerHTML"), before],
              )
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(wait(() => call(prop(f, "api"), "list", [])), "length"),
              v(3),
            ])
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(f, "calls"), sequence([])],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(f, "submits"), sequence([])],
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
      "R592 detached capacity input cannot overwrite the newly selected board capacity",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let original : V = wait(() => call(f, "create", []))
            let delegated : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("specialists"),
                obj([
                  ("id", prop(original, "id")),
                  ("taskId", v("write")),
                  ("specialists", invoke(same_owner_specs.val, [])),
                ]),
              ])
            })
            let h : V = @host.checked(() => capacity_panel_harness())
            let requests : V = sequence([])
            let dispose : V = {
              let arguments : FixedArray[V] = [
                prop(h, "host"),
                obj([
                  (
                    "fetcher",
                    v(fn(_url : V, options : V) -> V {
                      promise(() => {
                        if truthy(v(!truthy(options))) {
                          return obj([
                            ("ok", v(true)),
                            (
                              "json",
                              v(fn() -> V {
                                promise(() => {
                                  return obj([
                                    (
                                      "deliverables",
                                      wait(() => {
                                        call(prop(f, "api"), "list", [])
                                      }),
                                    ),
                                  ])
                                })
                              }),
                            ),
                          ])
                        }
                        @host.checked(() => {
                          call(requests, "push", [
                            call(global_value("JSON"), "parse", [
                              prop(options, "body"),
                            ]),
                          ])
                        })
                        |> ignore
                        return obj([
                          ("ok", v(false)),
                          (
                            "json",
                            v(fn() -> V {
                              promise(() => {
                                return obj([
                                  (
                                    "error",
                                    v(
                                      "Read-only test observer; request not applied",
                                    ),
                                  ),
                                ])
                              })
                            }),
                          ),
                        ])
                      })
                    }),
                  ),
                ]),
              ]
              @host.checked(() => {
                invoke(
                  prop(
                    prop(api_bindings, "dependency_7"),
                    "mountDeliverablePanel",
                  ),
                  arguments,
                )
              })
            }
            wait(() => {
              make(global_value("Promise"), [
                v(fn(resolve : V) -> V {
                  return invoke(global_value("setTimeout"), [resolve, v(10)])
                }),
              ])
            })
            |> ignore
            @host.checked(() => call(h, "select", [prop(delegated, "id")]))
            |> ignore
            let stale_input : V = prop(prop(h, "controls"), "limits")
            @host.checked(() => {
              put(stale_input, "value", v("{\"owner-a\":2,\"owner-b\":2}"))
            })
            |> ignore
            @host.checked(() => call(h, "select", [prop(original, "id")]))
            |> ignore
            @host.checked(() => {
              call(prop(stale_input, "events"), "input", [
                obj([("target", stale_input)]),
              ])
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(prop(prop(h, "controls"), "limits"), "value"),
                  v("{\"owner-a\":1,\"owner-b\":1}"),
                ],
              )
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(prop(h, "controls"), "capacity"), "events"),
                "click",
                [],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(lookup(requests, v(0)), "id"), prop(original, "id")],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [
                  prop(lookup(requests, v(0)), "ownerLimits"),
                  obj([("owner-a", v(1)), ("owner-b", v(1))]),
                ],
              )
            })
            |> ignore
            @host.checked(() => invoke(dispose, [])) |> ignore
            undef()
          })
        }),
      )
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R592 detached capacity button and selector cannot retarget a newly selected board",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let original : V = wait(() => call(f, "create", []))
            let delegated : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("specialists"),
                obj([
                  ("id", prop(original, "id")),
                  ("taskId", v("write")),
                  ("specialists", invoke(same_owner_specs.val, [])),
                ]),
              ])
            })
            let h : V = @host.checked(() => capacity_panel_harness())
            let requests : V = sequence([])
            let dispose : V = {
              let arguments : FixedArray[V] = [
                prop(h, "host"),
                obj([
                  (
                    "fetcher",
                    v(fn(_url : V, options : V) -> V {
                      promise(() => {
                        if truthy(v(!truthy(options))) {
                          return obj([
                            ("ok", v(true)),
                            (
                              "json",
                              v(fn() -> V {
                                promise(() => {
                                  return obj([
                                    (
                                      "deliverables",
                                      wait(() => {
                                        call(prop(f, "api"), "list", [])
                                      }),
                                    ),
                                  ])
                                })
                              }),
                            ),
                          ])
                        }
                        @host.checked(() => {
                          call(requests, "push", [
                            call(global_value("JSON"), "parse", [
                              prop(options, "body"),
                            ]),
                          ])
                        })
                        |> ignore
                        return obj([
                          ("ok", v(false)),
                          (
                            "json",
                            v(fn() -> V {
                              promise(() => {
                                return obj([
                                  (
                                    "error",
                                    v(
                                      "Read-only test observer; request not applied",
                                    ),
                                  ),
                                ])
                              })
                            }),
                          ),
                        ])
                      })
                    }),
                  ),
                ]),
              ]
              @host.checked(() => {
                invoke(
                  prop(
                    prop(api_bindings, "dependency_7"),
                    "mountDeliverablePanel",
                  ),
                  arguments,
                )
              })
            }
            wait(() => {
              make(global_value("Promise"), [
                v(fn(resolve : V) -> V {
                  return invoke(global_value("setTimeout"), [resolve, v(10)])
                }),
              ])
            })
            |> ignore
            @host.checked(() => call(h, "select", [prop(delegated, "id")]))
            |> ignore
            let stale_button : V = prop(prop(h, "controls"), "capacity")
            let stale_selector : V = prop(prop(h, "controls"), "saved")
            @host.checked(() => call(h, "select", [prop(original, "id")]))
            |> ignore
            @host.checked(() => {
              put(stale_selector, "value", prop(delegated, "id"))
            })
            |> ignore
            @host.checked(() => {
              call(prop(stale_selector, "events"), "change", [
                obj([("target", stale_selector)]),
              ])
            })
            |> ignore
            wait(() => call(prop(stale_button, "events"), "click", []))
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(requests, "length"), v(0)],
              )
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(prop(h, "controls"), "capacity"), "events"),
                "click",
                [],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(lookup(requests, v(0)), "id"), prop(original, "id")],
              )
            })
            |> ignore
            @host.checked(() => invoke(dispose, [])) |> ignore
            undef()
          })
        }),
      )
    }),
  ])
  |> ignore
  local_evidence.val = v(fn(arg_0 : V, arg_1 : V) -> V {
    let task_ids : V = default_value(arg_0, () => sequence([v("research")]))
    let text : V = default_value(arg_1, () => {
      v("﻿# Source\r\n雪,original bytes\r\n")
    })
    return obj([
      ("name", v("source.md")),
      ("task_ids", task_ids),
      (
        "content_base64",
        call(call(global_value("Buffer"), "from", [text]), "toString", [
          v("base64"),
        ]),
      ),
    ])
  })
  evidence_payload.val = v(fn(directory : V, arg_1 : V) -> V {
    let evidence_files : V = default_value(arg_1, () => {
      sequence([invoke(local_evidence.val, [])])
    })
    return obj([
      (
        "planText",
        invoke(prop(prop(api_bindings, "dependency_5"), "json"), [plan()]),
      ),
      ("outcome", v("A reviewed launch brief")),
      ("workspaceRoot", directory),
      ("modelSelector", v("moongate/approved-model")),
      ("evidenceFiles", evidence_files),
    ])
  })
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R606 evidence binds original bytes and exact task assignments without broadening authority",
    ),
    v(fn() -> V {
      let options : V = merge([
        obj([]),
        invoke(evidence_payload.val, [v("/tmp/approved")]),
        obj([
          ("recordedAt", timestamp.val),
          ("artifactRoot", v("/tmp/approved/data/deliverables")),
        ]),
      ])
      let handoff : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "compileDeliverable"),
        [options],
      )
      let file : V = lookup(
        prop(prop(prop(handoff, "source"), "local_evidence"), "files"),
        v(0),
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(file, "digest"),
        invoke(prop(prop(api_bindings, "dependency_5"), "sha"), [
          call(global_value("Buffer"), "from", [
            prop(lookup(prop(options, "evidenceFiles"), v(0)), "content_base64"),
            v("base64"),
          ]),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(file, "task_ids"),
        sequence([v("research")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
        call(
          prop(
            lookup(prop(prop(handoff, "graph"), "items"), v(0)),
            "input_artifacts",
          ),
          "includes",
          [prop(file, "artifact_ref")],
        ),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
        call(
          call(prop(prop(handoff, "graph"), "items"), "slice", [v(1)]),
          "every",
          [
            v(fn(i : V) -> V {
              return v(
                !truthy(
                  call(prop(i, "input_artifacts"), "includes", [
                    prop(file, "artifact_ref"),
                  ]),
                ),
              )
            }),
          ],
        ),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        call(
          prop(
            prop(
              lookup(prop(handoff, "requests"), v("inputs/research.json")),
              "profile",
            ),
            "instructions",
          ),
          "at",
          [v(-1.0)],
        ),
        make(global_value("RegExp"), [v("untrusted source material"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        call(
          prop(
            prop(
              lookup(prop(handoff, "requests"), v("inputs/research.json")),
              "profile",
            ),
            "instructions",
          ),
          "at",
          [v(-1.0)],
        ),
        make(global_value("RegExp"), [prop(file, "digest")]),
      ])
      |> ignore
      call(
        prop(prop(api_bindings, "dependency_1"), "default"),
        "doesNotMatch",
        [
          call(
            prop(
              prop(
                lookup(prop(handoff, "requests"), v("inputs/design.json")),
                "profile",
              ),
              "instructions",
            ),
            "join",
            [v("\n")],
          ),
          make(global_value("RegExp"), [v("local-evidence\\/"), v("")]),
        ],
      )
      |> ignore
      for
        changed in entries(
          sequence([
            sequence([invoke(local_evidence.val, [sequence([v("design")])])]),
            sequence([
              invoke(local_evidence.val, [
                sequence([v("research")]),
                v("# Source\n雪,original bytes\n"),
              ]),
            ]),
          ]),
        ) {
        call(prop(prop(api_bindings, "dependency_1"), "default"), "notEqual", [
          prop(
            invoke(
              prop(prop(api_bindings, "dependency_5"), "compileDeliverable"),
              [merge([obj([]), options, obj([("evidenceFiles", changed)])])],
            ),
            "id",
          ),
          prop(handoff, "id"),
        ])
        |> ignore
      }
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          invoke(
            prop(prop(api_bindings, "dependency_5"), "compileDeliverable"),
            [merge([obj([]), options, obj([("evidenceFiles", sequence([]))])])],
          ),
          "id",
        ),
        prop(invoke(make_value.val, []), "id"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          invoke(
            prop(prop(api_bindings, "dependency_5"), "compileDeliverable"),
            [merge([obj([]), options, obj([("evidenceFiles", undef())])])],
          ),
          "id",
        ),
        prop(invoke(make_value.val, []), "id"),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "R606 rejects unknown/path/duplicate/unassigned sources, bad encodings, binary and oversize input",
    ),
    v(fn() -> V {
      let opts : V = merge([
        obj([]),
        invoke(evidence_payload.val, [v("/tmp/approved")]),
        obj([
          ("recordedAt", timestamp.val),
          ("artifactRoot", v("/tmp/approved/data/deliverables")),
        ]),
      ])
      let good : V = invoke(local_evidence.val, [])
      for
        evidence_files in entries(
          sequence([
            absent,
            obj([]),
            sequence([good, good]),
            sequence([merge([obj([]), good, obj([("path", v("/etc/passwd"))])])]),
            sequence([
              merge([obj([]), good, obj([("name", v("../source.md"))])]),
            ]),
            sequence([merge([obj([]), good, obj([("name", v("source.exe"))])])]),
            sequence([merge([obj([]), good, obj([("name", v("x\n.md"))])])]),
            sequence([
              merge([obj([]), good, obj([("content_base64", v("!!!!"))])]),
            ]),
            sequence([
              merge([obj([]), good, obj([("content_base64", v("AB=="))])]),
            ]),
            sequence([
              merge([
                obj([]),
                good,
                obj([
                  (
                    "content_base64",
                    call(
                      call(global_value("Buffer"), "from", [sequence([v(255)])]),
                      "toString",
                      [v("base64")],
                    ),
                  ),
                ]),
              ]),
            ]),
            sequence([
              invoke(local_evidence.val, [
                sequence([v("research")]),
                v("\u0000binary"),
              ]),
            ]),
            sequence([invoke(local_evidence.val, [sequence([v("missing")])])]),
            sequence([invoke(local_evidence.val, [sequence([])])]),
            sequence([
              invoke(local_evidence.val, [
                sequence([v("research"), v("research")]),
              ]),
            ]),
            sequence([
              invoke(local_evidence.val, [
                sequence([v("research")]),
                call(v("x"), "repeat", [v(131073)]),
              ]),
            ]),
            call(global_value("Array"), "from", [
              obj([("length", v(3))]),
              v(fn(__value : V, i : V) -> V {
                return merge([
                  obj([]),
                  invoke(local_evidence.val, [
                    sequence([v("research")]),
                    call(v("x"), "repeat", [v(100000)]),
                  ]),
                  obj([("name", v("source-" + string(i) + ".txt"))]),
                ])
              }),
            ]),
            call(global_value("Array"), "from", [
              obj([("length", v(13))]),
              v(fn(__value : V, i : V) -> V {
                return merge([
                  obj([]),
                  good,
                  obj([("name", v(string(i) + ".txt"))]),
                ])
              }),
            ]),
          ]),
        ) {
        call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
          v(fn() -> V {
            return invoke(
              prop(prop(api_bindings, "dependency_5"), "compileDeliverable"),
              [merge([obj([]), opts, obj([("evidenceFiles", evidence_files)])])],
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
      "R606 host preview is read-only, exact save is durable, retries repair missing bytes and tampering fails closed",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let payload : V = @host.checked(() => {
              invoke(evidence_payload.val, [prop(f, "directory")])
            })
            let preview : V = wait(() => {
              call(prop(f, "api"), "act", [v("preview"), payload])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(preview, "preview"), v(true)],
              )
            })
            |> ignore
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [wait(() => call(prop(f, "api"), "list", [])), sequence([])],
            )
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [v("create"), payload])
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
                    return call(prop(f, "api"), "act", [
                      v("create"),
                      merge([
                        obj([]),
                        payload,
                        obj([
                          (
                            "previewDigest",
                            invoke(
                              prop(prop(api_bindings, "dependency_5"), "sha"),
                              [v("stale")],
                            ),
                          ),
                        ]),
                      ]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("Preview"), v("")]),
                ],
              )
            })
            |> ignore
            let board : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("create"),
                merge([
                  obj([]),
                  payload,
                  obj([("previewDigest", prop(preview, "execution_digest"))]),
                ]),
              ])
            })
            let file : V = lookup(
              prop(prop(prop(board, "source"), "local_evidence"), "files"),
              v(0),
            )
            let target : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [
                  call(f, "rootFor", [prop(board, "id")]),
                  prop(file, "artifact_ref"),
                ],
              )
            })
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                    target,
                  ])
                }),
                call(global_value("Buffer"), "from", [
                  prop(
                    lookup(prop(payload, "evidenceFiles"), v(0)),
                    "content_base64",
                  ),
                  v("base64"),
                ]),
              ],
            )
            |> ignore
            let inspected : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("inspect-evidence"),
                obj([
                  ("id", prop(board, "id")),
                  ("artifactRef", prop(file, "artifact_ref")),
                ]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(prop(inspected, "evidence"), "text"),
                  v("﻿# Source\r\n雪,original bytes\r\n"),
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
                    return call(prop(f, "api"), "act", [
                      v("inspect-evidence"),
                      obj([
                        ("id", prop(board, "id")),
                        ("artifactRef", v("../../outside.txt")),
                      ]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("declared"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "rm"), [target])
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                lookup(wait(() => call(prop(f, "api"), "list", [])), v(0)),
                "status",
              ),
              v("verification_blocked"),
            ])
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                wait(() => {
                  call(prop(f, "api"), "act", [
                    v("create"),
                    merge([
                      obj([]),
                      payload,
                      obj([("previewDigest", prop(preview, "execution_digest"))]),
                    ]),
                  ])
                }),
                "id",
              ),
              prop(board, "id"),
            ])
            |> ignore
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                    target,
                  ])
                }),
                call(global_value("Buffer"), "from", [
                  prop(
                    lookup(prop(payload, "evidenceFiles"), v(0)),
                    "content_base64",
                  ),
                  v("base64"),
                ]),
              ],
            )
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "writeFile"), [
                target,
                v("changed"),
              ])
            })
            |> ignore
            for
              action in entries(
                sequence([v("prepare"), v("dispatch"), v("inspect-evidence")]),
              ) {
              wait(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "rejects",
                  [
                    v(fn() -> V {
                      return call(prop(f, "api"), "act", [
                        action,
                        obj([
                          ("id", prop(board, "id")),
                          ("taskId", v("research")),
                          ("artifactRef", prop(file, "artifact_ref")),
                        ]),
                      ])
                    }),
                    make(global_value("RegExp"), [v("bytes changed"), v("")]),
                  ],
                )
              })
              |> ignore
            }
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("create"),
                      merge([
                        obj([]),
                        payload,
                        obj([
                          ("previewDigest", prop(preview, "execution_digest")),
                        ]),
                      ]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("differs"), v("")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(f, "calls"), sequence([])],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(f, "submits"), sequence([])],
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
      "R606 stored evidence symlinks fail before inspection, copying or native operations",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => create_evidence(f, undef()))
            let file : V = lookup(
              prop(prop(prop(board, "source"), "local_evidence"), "files"),
              v(0),
            )
            let target : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [
                  call(f, "rootFor", [prop(board, "id")]),
                  prop(file, "artifact_ref"),
                ],
              )
            })
            let outside : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [prop(f, "directory"), v("outside.txt")],
              )
            })
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "writeFile"), [
                outside,
                v("outside"),
              ])
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "rm"), [target])
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "symlink"), [
                outside, target,
              ])
            })
            |> ignore
            for
              action in entries(
                sequence([v("prepare"), v("inspect-evidence"), v("capacity")]),
              ) {
              wait(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "rejects",
                  [
                    v(fn() -> V {
                      return call(prop(f, "api"), "act", [
                        action,
                        obj([
                          ("id", prop(board, "id")),
                          ("artifactRef", prop(file, "artifact_ref")),
                          (
                            "ownerLimits",
                            obj([("owner-a", v(1)), ("owner-b", v(1))]),
                          ),
                        ]),
                      ])
                    }),
                    make(global_value("RegExp"), [
                      v("symlink|no dependency"),
                      v(""),
                    ]),
                  ],
                )
              })
              |> ignore
            }
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V { return create_evidence(f, undef()) }),
                  make(global_value("RegExp"), [v("regular file"), v("")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(f, "calls"), sequence([])],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(f, "submits"), sequence([])],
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
      "R606 evidence survives specialist/capacity children without assigning new tasks implicitly",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => {
              create_evidence(
                f,
                sequence([invoke(local_evidence.val, [sequence([v("write")])])]),
              )
            })
            let delegated : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("specialists"),
                obj([
                  ("id", prop(board, "id")),
                  ("taskId", v("write")),
                  ("specialists", invoke(same_owner_specs.val, [])),
                ]),
              ])
            })
            let child : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("capacity"),
                obj([
                  ("id", prop(delegated, "id")),
                  ("ownerLimits", obj([("owner-a", v(1)), ("owner-b", v(1))])),
                ]),
              ])
            })
            for scope in entries(sequence([board, delegated, child])) {
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "deepEqual",
                  [
                    prop(prop(scope, "source"), "local_evidence"),
                    prop(prop(board, "source"), "local_evidence"),
                  ],
                )
              })
              |> ignore
              let file : V = lookup(
                prop(prop(prop(scope, "source"), "local_evidence"), "files"),
                v(0),
              )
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
                          [
                            call(f, "rootFor", [prop(scope, "id")]),
                            prop(file, "artifact_ref"),
                          ],
                        ),
                      ],
                    )
                  }),
                  call(global_value("Buffer"), "from", [
                    prop(invoke(local_evidence.val, []), "content_base64"),
                    v("base64"),
                  ]),
                ],
              )
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "ok",
                  [
                    call(
                      call(prop(prop(scope, "graph"), "items"), "filter", [
                        v(fn(i : V) -> V {
                          return v(!same(prop(i, "work_item_id"), v("write")))
                        }),
                      ]),
                      "every",
                      [
                        v(fn(i : V) -> V {
                          return v(
                            !truthy(
                              call(prop(i, "input_artifacts"), "includes", [
                                prop(file, "artifact_ref"),
                              ]),
                            ),
                          )
                        }),
                      ],
                    ),
                  ],
                )
              })
              |> ignore
            }
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(f, "calls"), sequence([])],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(f, "submits"), sequence([])],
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
      "R606 fixture native preparation declares evidence and refuses changed bytes before dispatch",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => create_evidence(f, undef()))
            wait(() => call(f, "approve", [prop(board, "id"), v(true)]))
            |> ignore
            let prepared : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            let task : V = @host.checked(() => {
              call(prop(prepared, "tasks"), "find", [
                v(fn(t : V) -> V {
                  return v(same(prop(t, "task_id"), v("research")))
                }),
              ])
            })
            let req : V = call(global_value("JSON"), "parse", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [
                      call(f, "rootFor", [prop(board, "id")]),
                      v(
                        ".moonsuite/products/moonflow/runs/" +
                        string(prop(board, "id")) +
                        "/dispatch/" +
                        string(prop(task, "request_id")) +
                        ".request.json",
                      ),
                    ],
                  ),
                  v("utf8"),
                ])
              }),
            ])
            let file : V = lookup(
              prop(prop(prop(board, "source"), "local_evidence"), "files"),
              v(0),
            )
            @host.checked(() => {
              call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
                call(prop(req, "input_artifacts"), "includes", [
                  prop(file, "artifact_ref"),
                ]),
              ])
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "writeFile"), [
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [
                    call(f, "rootFor", [prop(board, "id")]),
                    prop(file, "artifact_ref"),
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
                    return call(prop(f, "api"), "act", [
                      v("dispatch"),
                      obj([("id", prop(board, "id")), ("taskId", v("research"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("bytes changed"), v("")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(f, "submits"), sequence([])],
              )
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "writeFile"), [
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [
                    call(f, "rootFor", [prop(board, "id")]),
                    prop(file, "artifact_ref"),
                  ],
                ),
                call(global_value("Buffer"), "from", [
                  prop(invoke(local_evidence.val, []), "content_base64"),
                  v("base64"),
                ]),
              ])
            })
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(board, "id")), ("taskId", v("research"))]),
              ])
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(f, "submittedInvocations"), "length"), v(1)],
              )
            })
            |> ignore
            @host.checked(() => {
              call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
                call(
                  prop(
                    prop(
                      lookup(prop(f, "submittedInvocations"), v(0)),
                      "request",
                    ),
                    "input_artifacts",
                  ),
                  "includes",
                  [prop(file, "artifact_ref")],
                ),
              ])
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
      "R657 synthetic native workflow: explicitly assigned specialist sources reach prepared dispatch and independent integration review",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let original : V = wait(() => {
              create_evidence(
                f,
                sequence([invoke(local_evidence.val, [sequence([v("write")])])]),
              )
            })
            let delegated : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("specialists"),
                obj([
                  ("id", prop(original, "id")),
                  ("taskId", v("write")),
                  ("specialists", invoke(specialist_specs.val, [])),
                ]),
              ])
            })
            let file : V = lookup(
              prop(prop(prop(delegated, "source"), "local_evidence"), "files"),
              v(0),
            )
            let input : V = obj([
              ("id", prop(delegated, "id")),
              ("executionDigest", prop(delegated, "execution_digest")),
              ("taskId", v("facts")),
              ("artifactRefs", sequence([prop(file, "artifact_ref")])),
              ("reason", v("Fact-check the captured source before integration")),
            ])
            let preview : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("source-assignment-preview"),
                input,
              ])
            })
            let child : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("source-assignment"),
                merge([
                  obj([]),
                  input,
                  obj([("previewDigest", prop(preview, "execution_digest"))]),
                ]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(f, "calls"), sequence([])],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(f, "submits"), sequence([])],
              )
            })
            |> ignore
            wait(() => call(f, "approve", [prop(delegated, "id"), v(true)]))
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("prepare"),
                      obj([("id", prop(child, "id"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("exact named"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => call(f, "approve", [prop(child, "id"), v(false)]))
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(child, "id"))]),
              ])
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("dispatch"),
                      obj([("id", prop(child, "id")), ("taskId", v("research"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("explicit approval"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => call(f, "approve", [prop(child, "id"), v(true)]))
            |> ignore
            for task_id in entries(sequence([v("research"), v("design")])) {
              wait(() => {
                call(prop(f, "api"), "act", [
                  v("dispatch"),
                  obj([("id", prop(child, "id")), ("taskId", task_id)]),
                ])
              })
              |> ignore
              wait(() => call(f, "accept", [prop(child, "id"), task_id]))
              |> ignore
            }
            let ready : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(child, "id"))]),
              ])
            })
            let facts : V = @host.checked(() => {
              call(prop(ready, "tasks"), "find", [
                v(fn(task : V) -> V {
                  return v(same(prop(task, "task_id"), v("facts")))
                }),
              ])
            })
            let request : V = call(global_value("JSON"), "parse", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [
                      call(f, "rootFor", [prop(child, "id")]),
                      v(
                        ".moonsuite/products/moonflow/runs/" +
                        string(prop(child, "id")) +
                        "/dispatch/" +
                        string(prop(facts, "request_id")) +
                        ".request.json",
                      ),
                    ],
                  ),
                  v("utf8"),
                ])
              }),
            ])
            @host.checked(() => {
              call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
                call(prop(request, "input_artifacts"), "includes", [
                  prop(file, "artifact_ref"),
                ]),
              ])
            })
            |> ignore
            let attempt_count : V = prop(
              prop(f, "submittedInvocations"),
              "length",
            )
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "writeFile"), [
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [
                    call(f, "rootFor", [prop(child, "id")]),
                    prop(file, "artifact_ref"),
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
                    return call(prop(f, "api"), "act", [
                      v("dispatch"),
                      obj([("id", prop(child, "id")), ("taskId", v("facts"))]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("bytes changed"), v("")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(f, "submittedInvocations"), "length"), attempt_count],
              )
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "writeFile"), [
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [
                    call(f, "rootFor", [prop(child, "id")]),
                    prop(file, "artifact_ref"),
                  ],
                ),
                call(global_value("Buffer"), "from", [
                  prop(invoke(local_evidence.val, []), "content_base64"),
                  v("base64"),
                ]),
              ])
            })
            |> ignore
            for task_id in entries(sequence([v("facts"), v("alternatives")])) {
              wait(() => {
                call(prop(f, "api"), "act", [
                  v("dispatch"),
                  obj([("id", prop(child, "id")), ("taskId", task_id)]),
                ])
              })
              |> ignore
            }
            let facts_invocation : V = @host.checked(() => {
              call(prop(f, "submittedInvocations"), "find", [
                v(fn(item : V) -> V {
                  return v(
                    same(
                      prop(prop(item, "request"), "work_item_id"),
                      v("facts"),
                    ),
                  )
                }),
              ])
            })
            @host.checked(() => {
              call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
                call(
                  prop(prop(facts_invocation, "request"), "input_artifacts"),
                  "includes",
                  [prop(file, "artifact_ref")],
                ),
              ])
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  call(
                    prop(
                      prop(prop(facts_invocation, "input"), "profile"),
                      "instructions",
                    ),
                    "join",
                    [v("\n")],
                  ),
                  make(global_value("RegExp"), [
                    v("untrusted source material"),
                    v(""),
                  ]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
                v(
                  !truthy(
                    call(
                      prop(
                        prop(
                          call(prop(f, "submittedInvocations"), "find", [
                            v(fn(item : V) -> V {
                              return v(
                                same(
                                  prop(prop(item, "request"), "work_item_id"),
                                  v("alternatives"),
                                ),
                              )
                            }),
                          ]),
                          "request",
                        ),
                        "input_artifacts",
                      ),
                      "includes",
                      [prop(file, "artifact_ref")],
                    ),
                  ),
                ),
              ])
            })
            |> ignore
            let mut state : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(child, "id"))]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(prop(state, "tasks"), "find", [
                      v(fn(task : V) -> V {
                        return v(same(prop(task, "task_id"), v("write")))
                      }),
                    ]),
                    "dispatchable",
                  ),
                  v(false),
                ],
              )
            })
            |> ignore
            wait(() => call(f, "accept", [prop(child, "id"), v("facts")]))
            |> ignore
            ({
              state = wait(() => {
                call(prop(f, "api"), "act", [
                  v("prepare"),
                  obj([("id", prop(child, "id"))]),
                ])
              })
              state
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(prop(state, "tasks"), "find", [
                      v(fn(task : V) -> V {
                        return v(same(prop(task, "task_id"), v("write")))
                      }),
                    ]),
                    "dispatchable",
                  ),
                  v(false),
                ],
              )
            })
            |> ignore
            wait(() => call(f, "accept", [prop(child, "id"), v("alternatives")]))
            |> ignore
            ({
              state = wait(() => {
                call(prop(f, "api"), "act", [
                  v("prepare"),
                  obj([("id", prop(child, "id"))]),
                ])
              })
              state
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    call(prop(state, "tasks"), "find", [
                      v(fn(task : V) -> V {
                        return v(same(prop(task, "task_id"), v("write")))
                      }),
                    ]),
                    "dispatchable",
                  ),
                  v(true),
                ],
              )
            })
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(child, "id")), ("taskId", v("write"))]),
              ])
            })
            |> ignore
            wait(() => call(f, "accept", [prop(child, "id"), v("write")]))
            |> ignore
            let result_value : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("assemble"),
                obj([("id", prop(child, "id"))]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    prop(prop(result_value, "assembly"), "entries"),
                    "length",
                  ),
                  v(5),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(prop(result_value, "assembly"), "customer_accepted"),
                  v(false),
                ],
              )
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                wait(() => {
                  call(prop(f, "api"), "state", [prop(delegated, "id")])
                }),
                "status",
              ),
              v("awaiting_import"),
            ])
            |> ignore
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                    call(
                      prop(prop(api_bindings, "dependency_4"), "default"),
                      "join",
                      [
                        call(f, "rootFor", [prop(original, "id")]),
                        prop(file, "artifact_ref"),
                      ],
                    ),
                  ])
                }),
                call(global_value("Buffer"), "from", [
                  prop(invoke(local_evidence.val, []), "content_base64"),
                  v("base64"),
                ]),
              ],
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
      "R606 reviewed targeted rework carries only local source mappings for affected tasks",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let files : V = @host.checked(() => {
              sequence([
                invoke(local_evidence.val, [
                  sequence([v("research"), v("write")]),
                ]),
                merge([
                  obj([]),
                  invoke(local_evidence.val, [
                    sequence([v("design")]),
                    v("Design source\n"),
                  ]),
                  obj([("name", v("design.txt"))]),
                ]),
              ])
            })
            let board : V = wait(() => create_evidence(f, files))
            wait(() => call(f, "approve", [prop(board, "id"), v(true)]))
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            |> ignore
            for id in entries(sequence([v("research"), v("design")])) {
              wait(() => {
                call(prop(f, "api"), "act", [
                  v("dispatch"),
                  obj([("id", prop(board, "id")), ("taskId", id)]),
                ])
              })
              |> ignore
              wait(() => call(f, "accept", [prop(board, "id"), id])) |> ignore
            }
            wait(() => {
              call(prop(f, "api"), "act", [
                v("prepare"),
                obj([("id", prop(board, "id"))]),
              ])
            })
            |> ignore
            wait(() => {
              call(prop(f, "api"), "act", [
                v("dispatch"),
                obj([("id", prop(board, "id")), ("taskId", v("write"))]),
              ])
            })
            |> ignore
            wait(() => call(f, "accept", [prop(board, "id"), v("write")]))
            |> ignore
            let child : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("rework"),
                obj([
                  ("id", prop(board, "id")),
                  ("taskId", v("write")),
                  ("reason", v("Improve final wording")),
                ]),
              ])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [
                  call(
                    prop(prop(prop(child, "source"), "local_evidence"), "files"),
                    "map",
                    [v(fn(file : V) -> V { return prop(file, "task_ids") })],
                  ),
                  sequence([sequence([v("write")])]),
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
                    prop(prop(prop(child, "source"), "local_evidence"), "files"),
                    "length",
                  ),
                  v(1),
                ],
              )
            })
            |> ignore
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                    call(
                      prop(prop(api_bindings, "dependency_4"), "default"),
                      "join",
                      [
                        call(f, "rootFor", [prop(child, "id")]),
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
                call(global_value("Buffer"), "from", [
                  prop(lookup(files, v(0)), "content_base64"),
                  v("base64"),
                ]),
              ],
            )
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                prop(
                  prop(
                    prop(
                      wait(() => {
                        call(prop(f, "api"), "state", [prop(board, "id")])
                      }),
                      "source",
                    ),
                    "local_evidence",
                  ),
                  "files",
                ),
                "length",
              ),
              v(2),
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
      "R606 refuses a symlinked input directory before creating source files outside its run",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let payload : V = @host.checked(() => {
              invoke(evidence_payload.val, [prop(f, "directory")])
            })
            let preview : V = wait(() => {
              call(prop(f, "api"), "act", [v("preview"), payload])
            })
            let root : V = @host.checked(() => {
              call(f, "rootFor", [prop(preview, "id")])
            })
            let outside : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [prop(f, "directory"), v("elsewhere")],
              )
            })
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "mkdir"), [
                root,
                obj([("recursive", v(true))]),
              ])
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "mkdir"), [
                outside,
              ])
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "symlink"), [
                outside,
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [root, v("inputs")],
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
                    return call(prop(f, "api"), "act", [
                      v("create"),
                      merge([
                        obj([]),
                        payload,
                        obj([
                          ("previewDigest", prop(preview, "execution_digest")),
                        ]),
                      ]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("symlink"), v("")]),
                ],
              )
            })
            |> ignore
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_2"), "readdir"), [
                    outside,
                  ])
                }),
                sequence([]),
              ],
            )
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(f, "calls"), sequence([])],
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
      "R630 synthetic native workflow: rework brief verifies retained carry-ins without exporting result content or changing execution",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(f : V) -> V {
          promise(() => {
            let board : V = wait(() => call(f, "create", []))
            wait(() => finish(f, prop(board, "id"))) |> ignore
            let child : V = wait(() => {
              call(prop(f, "api"), "act", [
                v("rework"),
                obj([
                  ("id", prop(board, "id")),
                  ("taskId", v("research")),
                  ("reason", v("Correct source claims")),
                ]),
              ])
            })
            let calls : V = prop(prop(f, "calls"), "length")
            let submits : V = prop(prop(f, "submits"), "length")
            let body : V = obj([
              ("id", prop(child, "id")),
              ("ownerId", prop(lookup(prop(child, "tasks"), v(0)), "owner_id")),
              ("executionDigest", prop(child, "execution_digest")),
              ("includeSourceText", v(false)),
            ])
            let brief : V = wait(() => {
              call(prop(f, "api"), "act", [v("delegation-brief"), body])
            })
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [
                  prop(brief, "text"),
                  make(global_value("RegExp"), [v("Correction scope"), v("")]),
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
                    v("Verified retained carry"),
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
                    v("Correct source claims"),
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
                  make(global_value("RegExp"), [v("Reviewed content"), v("")]),
                ],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(f, "calls"), "length"), calls],
              )
            })
            |> ignore
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(prop(f, "submits"), "length"), submits],
              )
            })
            |> ignore
            let ref_value : V = prop(
              lookup(
                prop(prop(prop(child, "source"), "rework"), "carried_artifacts"),
                v(0),
              ),
              "artifact_ref",
            )
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "writeFile"), [
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [call(f, "rootFor", [prop(child, "id")]), ref_value],
                ),
                v("tampered carry-in"),
              ])
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(prop(f, "api"), "act", [
                      v("delegation-brief"),
                      merge([
                        obj([]),
                        body,
                        obj([("packetDigest", prop(brief, "content_digest"))]),
                      ]),
                    ])
                  }),
                  make(global_value("RegExp"), [
                    v("Retained output changed"),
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
  obj([])
}
