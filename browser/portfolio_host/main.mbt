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
  fallback,
  then_value,
  default_value,
  optional_method,
  type_name,
  wait,
  promise,
  scalar,
  throw_value,
  wrap_exception,
  wrap_async,
  fallthrough,
  absent,
}

///|
let api_bindings : V = obj([])

///|
let repo : Ref[V] = Ref(undef())

///|
let dist : Ref[V] = Ref(undef())

///|
let data : Ref[V] = Ref(undef())

///|
let port : Ref[V] = Ref(undef())

///|
let catalog : Ref[V] = Ref(undef())

///|
let state_path : Ref[V] = Ref(undef())

///|
let state : Ref[V] = Ref(undef())

///|
let save_chain : Ref[V] = Ref(undef())

///|
fn save() -> V {
  let snapshot : V = combine(
    call(global_value("JSON"), "stringify", [state.val, absent, v(2)]),
    v("\n"),
  )
  ({
    save_chain.val = call(save_chain.val, "then", [
      v(fn() -> V {
        promise(() => {
          let temp : V = v(
            string(state_path.val) +
            "." +
            string(prop(global_value("process"), "pid")) +
            ".tmp",
          )
          wait(() => {
            invoke(prop(prop(api_bindings, "dependency_1"), "writeFile"), [
              temp,
              snapshot,
              obj([("mode", v(384))]),
            ])
          })
          |> ignore
          wait(() => {
            invoke(prop(prop(api_bindings, "dependency_1"), "rename"), [
              temp,
              state_path.val,
            ])
          })
          |> ignore
          undef()
        })
      }),
    ])
    save_chain.val
  })
  |> ignore
  return save_chain.val
}

///|
let active : Ref[V] = Ref(undef())

///|
let exec_file_async : Ref[V] = Ref(undef())

///|
let execution_config_path : Ref[V] = Ref(undef())

///|
let sha : Ref[V] = Ref(undef())

///|
let clean_time : Ref[V] = Ref(undef())

///|
let send : Ref[V] = Ref(undef())

///|
let key_for : Ref[V] = Ref(undef())

///|
fn read_operator_json(file : V) -> V {
  promise(() => {
    if truthy(
        {
          let condition = v(
            !truthy(
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "isAbsolute",
                [file],
              ),
            ),
          )
          if truthy(condition) {
            condition
          } else {
            v(
              !same(
                wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_1"), "realpath"), [
                    file,
                  ])
                }),
                file,
              ),
            )
          }
        },
      ) {
      return @host.reject(
        invoke(global_value("Error"), [
          v("Operator file must have a canonical absolute path"),
        ]),
      )
    }
    let stat : V = wait(() => {
      invoke(prop(prop(api_bindings, "dependency_1"), "lstat"), [file])
    })
    if truthy(
        @host.checked(() => {
          fallback(
            fallback(v(!truthy(call(stat, "isFile", []))), () => {
              v(
                !same(
                  prop(stat, "uid"),
                  call(global_value("process"), "getuid", []),
                ),
              )
            }),
            () => {
              v(
                !same(
                  v(
                    number(prop(stat, "mode")).to_int() & number(v(63)).to_int(),
                  ),
                  v(0),
                ),
              )
            },
          )
        }),
      ) {
      return @host.reject(
        invoke(global_value("Error"), [
          v("Operator file must be owner-only and regular"),
        ]),
      )
    }
    return call(global_value("JSON"), "parse", [
      wait(() => {
        invoke(prop(prop(api_bindings, "dependency_1"), "readFile"), [
          file,
          v("utf8"),
        ])
      }),
    ])
  })
}

///|
fn execution_config() -> V {
  promise(() => {
    if truthy(v(!truthy(execution_config_path.val))) {
      return absent
    }
    let config : V = wait(() => read_operator_json(execution_config_path.val))
    if truthy(
        @host.checked(() => {
          fallback(
            fallback(
              fallback(
                v(
                  !same(
                    prop(config, "contract_id"),
                    v("moonproj.portfolio-execution-config.v1"),
                  ),
                ),
                () => {
                  v(
                    !truthy(
                      call(
                        prop(prop(api_bindings, "dependency_4"), "default"),
                        "isAbsolute",
                        [fallback(prop(config, "workspace_root"), () => v(""))],
                      ),
                    ),
                  )
                },
              ),
              () => {
                v(
                  !truthy(
                    call(
                      prop(prop(api_bindings, "dependency_4"), "default"),
                      "isAbsolute",
                      [fallback(prop(config, "review_file"), () => v(""))],
                    ),
                  ),
                )
              },
            ),
            () => {
              v(
                !same(v(type_name(prop(config, "model_selector"))), v("string")),
              )
            },
          )
        }),
      ) {
      return @host.reject(
        invoke(global_value("Error"), [
          v("Invalid portfolio execution configuration"),
        ]),
      )
    }
    return config
  })
}

///|
fn run_moonflow(binary : V, args : V) -> V {
  promise(() => {
    if truthy(
        {
          let condition = v(
            !truthy(
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "isAbsolute",
                [binary],
              ),
            ),
          )
          if truthy(condition) {
            condition
          } else {
            v(
              !same(
                wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_1"), "realpath"), [
                    binary,
                  ])
                }),
                binary,
              ),
            )
          }
        },
      ) {
      return @host.reject(
        invoke(global_value("Error"), [
          v("MoonFlow binary must be a canonical absolute path"),
        ]),
      )
    }
    let stat : V = wait(() => {
      invoke(prop(prop(api_bindings, "dependency_1"), "lstat"), [binary])
    })
    if truthy(
        @host.checked(() => {
          fallback(v(!truthy(call(stat, "isFile", []))), () => {
            v(
              same(
                v(number(prop(stat, "mode")).to_int() & number(v(73)).to_int()),
                v(0),
              ),
            )
          })
        }),
      ) {
      return @host.reject(
        invoke(global_value("Error"), [
          v("Configured MoonFlow binary is not executable"),
        ]),
      )
    }
    let group_4528 : V = wait(() => {
      invoke(exec_file_async.val, [
        binary,
        args,
        obj([
          ("cwd", repo.val),
          ("timeout", v(30000)),
          ("maxBuffer", v(1000000)),
        ]),
      ])
    })
    let stdout : V = prop(group_4528, "stdout")
    return @host.checked(() => call(global_value("JSON"), "parse", [stdout]))
  })
}

///|
fn handoff_for(job : V) -> V {
  promise(() => {
    let config : V = wait(() => execution_config())
    if truthy(v(!truthy(config))) {
      return @host.reject(
        invoke(global_value("Error"), [
          v("Implementation handoff is not configured"),
        ]),
      )
    }
    let group_4815 : V = @host.checked(() => {
      selected(prop(job, "productId"), prop(job, "requirementId"))
    })
    let row : V = prop(group_4815, "row")
    let run_root : V = @host.checked(() => {
      call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
        data.val,
        v("runs"),
        prop(job, "runId"),
      ])
    })
    let plan_text : V = wait(() => {
      invoke(prop(prop(api_bindings, "dependency_1"), "readFile"), [
        call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
          run_root,
          prop(job, "artifactRef"),
        ]),
        v("utf8"),
      ])
    })
    let handoff : V = @host.checked(() => {
      invoke(
        prop(prop(api_bindings, "dependency_8"), "createExecutionHandoff"),
        [
          obj([
            ("job", job),
            ("planText", plan_text),
            ("requirement", row),
            ("workspaceRoot", prop(config, "workspace_root")),
            ("modelSelector", prop(config, "model_selector")),
            ("recordedAt", prop(job, "updatedAt")),
          ]),
        ],
      )
    })
    let review : V = wait(() => read_operator_json(prop(config, "review_file")))
    let approval : V = @host.checked(() => {
      invoke(prop(prop(api_bindings, "dependency_8"), "verifyPlanReview"), [
        obj([("review", review), ("handoff", handoff), ("job", job)]),
      ])
    })
    return obj([
      ("handoff", handoff),
      ("approval", approval),
      ("runRoot", run_root),
    ])
  })
}

///|
fn execution_for(job : V) -> V {
  promise(() => {
    if truthy(v(!same(prop(job, "status"), v("produced")))) {
      return absent
    }
    let run_root : V = @host.checked(() => {
      call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
        data.val,
        v("runs"),
        prop(job, "runId"),
      ])
    })
    let manifest_path : V = @host.checked(() => {
      call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
        run_root,
        v("runtime"),
        v("execution-handoff.json"),
      ])
    })
    let exists_value : V = wait(() => {
      call(
        invoke(prop(prop(api_bindings, "dependency_1"), "access"), [
          manifest_path,
        ]),
        "then",
        [
          v(fn() -> V { return v(true) }),
          v(fn(error_value : V) -> V {
            if truthy(v(same(prop(error_value, "code"), v("ENOENT")))) {
              return v(false)
            }
            return throw_value(error_value)
          }),
        ],
      )
    })
    if truthy(v(!truthy(exists_value))) {
      return obj([
        ("status", v("awaiting_approved_handoff")),
        ("accepted", v(false)),
      ])
    }
    let manifest : V = call(global_value("JSON"), "parse", [
      wait(() => {
        invoke(prop(prop(api_bindings, "dependency_1"), "readFile"), [
          manifest_path,
          v("utf8"),
        ])
      }),
    ])
    let group_5856 : V = wait(() => handoff_for(job))
    let handoff : V = prop(group_5856, "handoff")
    if truthy(
        fallback(
          fallback(
            v(
              !same(
                prop(manifest, "contract_id"),
                v("moonproj.portfolio-execution-handoff.v1"),
              ),
            ),
            () => {
              v(
                !same(
                  prop(manifest, "plan_digest"),
                  prop(handoff, "planDigest"),
                ),
              )
            },
          ),
          () => {
            v(
              !same(
                prop(manifest, "run_id"),
                prop(prop(handoff, "identity"), "runId"),
              ),
            )
          },
        ),
      ) {
      return @host.reject(
        invoke(global_value("Error"), [
          v("Stored handoff no longer matches the approved plan"),
        ]),
      )
    }
    let projection_path : V = @host.checked(() => {
      call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
        run_root,
        v(".moonsuite"),
        v("products"),
        v("moonflow"),
        v("runs"),
        prop(prop(handoff, "identity"), "runId"),
        v("projection.json"),
      ])
    })
    let projection_exists : V = wait(() => {
      call(
        invoke(prop(prop(api_bindings, "dependency_1"), "access"), [
          projection_path,
        ]),
        "then",
        [
          v(fn() -> V { return v(true) }),
          v(fn(error_value : V) -> V {
            if truthy(v(same(prop(error_value, "code"), v("ENOENT")))) {
              return v(false)
            }
            return throw_value(error_value)
          }),
        ],
      )
    })
    if truthy(v(!truthy(projection_exists))) {
      return obj([
        ("status", v("ready_for_moonflow")),
        ("runId", prop(prop(handoff, "identity"), "runId")),
        ("sessionId", prop(prop(handoff, "identity"), "sessionId")),
        ("goalId", prop(prop(handoff, "identity"), "goalId")),
        ("accepted", v(false)),
      ])
    }
    let execution : V = {
      let arguments : FixedArray[V] = [
        handoff,
        call(global_value("JSON"), "parse", [
          wait(() => {
            invoke(prop(prop(api_bindings, "dependency_1"), "readFile"), [
              projection_path,
              v("utf8"),
            ])
          }),
        ]),
      ]
      @host.checked(() => {
        invoke(
          prop(prop(api_bindings, "dependency_8"), "projectExecution"),
          arguments,
        )
      })
    }
    let invocation_path : V = @host.checked(() => {
      call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
        run_root,
        v("runtime"),
        v("capability-invocation.json"),
      ])
    })
    let invocation_exists : V = wait(() => {
      call(
        invoke(prop(prop(api_bindings, "dependency_1"), "access"), [
          invocation_path,
        ]),
        "then",
        [
          v(fn() -> V { return v(true) }),
          v(fn(error_value : V) -> V {
            if truthy(v(same(prop(error_value, "code"), v("ENOENT")))) {
              return v(false)
            }
            return throw_value(error_value)
          }),
        ],
      )
    })
    if truthy(invocation_exists) {
      let invocation : V = call(global_value("JSON"), "parse", [
        wait(() => {
          invoke(prop(prop(api_bindings, "dependency_1"), "readFile"), [
            invocation_path,
            v("utf8"),
          ])
        }),
      ])
      if truthy(
          v(
            !same(
              opt(prop(invocation, "request"), "request_id"),
              prop(execution, "requestId"),
            ),
          ),
        ) {
        return @host.reject(
          invoke(global_value("Error"), [
            v("Stored invocation does not match the MoonFlow attempt"),
          ]),
        )
      }
      @host.checked(() => put(execution, "invocationPrepared", v(true)))
      |> ignore
      @host.checked(() => {
        put(
          execution,
          "providerCallsForbidden",
          v(
            !same(
              opt(prop(invocation, "config"), "provider_calls_forbidden"),
              v(false),
            ),
          ),
        )
      })
      |> ignore
    }
    return execution
  })
}

///|
fn portfolio_state() -> V {
  promise(() => {
    let jobs : V = sequence([])
    for
      job in entries(
        call(
          call(global_value("Object"), "values", [prop(state.val, "jobs")]),
          "sort",
          [
            v(fn(a : V, b : V) -> V {
              return call(prop(b, "updatedAt"), "localeCompare", [
                prop(a, "updatedAt"),
              ])
            }),
          ],
        ),
      ) {
      let mut implementation : V = undef()
      let attempted = wrap_async(() => {
        ({
          implementation = wait(() => execution_for(job))
          implementation
        })
        |> ignore
        fallthrough
      })
      match attempted {
        Ok(value) => if !same(value, fallthrough) { return value }
        Err(thrown) => {
          let error_value = thrown
          @host.checked(() => {
            implementation = obj([
              ("status", v("verification_blocked")),
              ("accepted", v(false)),
              ("blocker", prop(error_value, "message")),
            ])
            implementation
          })
          |> ignore
        }
      }
      @host.checked(() => {
        call(jobs, "push", [
          merge([obj([]), job, obj([("implementation", implementation)])]),
        ])
      })
      |> ignore
    }
    return @host.checked(() => {
      obj([
        ("schema", prop(state.val, "schema")),
        ("jobs", jobs),
        (
          "executionConfigured",
          invoke(global_value("Boolean"), [execution_config_path.val]),
        ),
        (
          "execution",
          if truthy(execution_config_path.val) {
            v(
              "MoonFlow work handoff requires an exact named plan review; MoonClaw and MoonGate calls remain separately gated",
            )
          } else {
            v(
              "MoonClaw/MoonFlow handoff disconnected; MoonProj local plan adapter available by explicit click",
            )
          },
        ),
      ])
    })
  })
}

///|
fn selected(product_id : V, requirement_id : V) -> V {
  let product : V = call(prop(catalog.val, "products"), "find", [
    v(fn(item : V) -> V {
      return then_value(v(same(prop(item, "id"), product_id)), () => {
        v(same(prop(item, "lifecycle"), v("active")))
      })
    }),
  ])
  let row : V = optional_method(opt(product, "requirements"), "find", [
    v(fn(item : V) -> V {
      return v(same(lookup(item, v("Requirement ID")), requirement_id))
    }),
  ])
  if truthy(fallback(v(!truthy(product)), () => v(!truthy(row)))) {
    return throw_value(
      invoke(global_value("Error"), [v("Unknown active product or requirement")]),
    )
  }
  return obj([("product", product), ("row", row)])
}

///|
fn make_inputs(product : V, row : V, job : V) -> V {
  let id : V = lookup(row, v("Requirement ID"))
  let now : V = invoke(clean_time.val, [])
  let evidence : V = v(
    "Source assessment from the bundled OPC OS PRD. This is not fresh runtime verification.\nProduct: " +
    string(prop(product, "name")) +
    "\nRequirement: " +
    string(id) +
    " " +
    string(lookup(row, v("Requirement title"))) +
    "\nStatement: " +
    string(lookup(row, v("Requirement statement"))) +
    "\nAcceptance: " +
    string(lookup(row, v("Acceptance criteria"))) +
    "\nEvidence and sources: " +
    string(lookup(row, v("Evidence and sources"))) +
    "\n",
  )
  let evidence_ref : V = v("inputs/requirement.txt")
  let request_ref : V = v("inputs/project-plan-request.json")
  let acceptance : V = call(lookup(row, v("Acceptance criteria")), "trim", [])
  let request : V = obj([
    ("contract_id", v("moonproj.project-plan-request.v1")),
    ("operation_ref", v("moonproj/project.plan.prepare@0.1.0")),
    ("plan_request_id", v("plan-" + string(call(id, "toLowerCase", [])))),
    (
      "project",
      obj([
        ("project_id", v("portfolio-" + string(prop(product, "id")))),
        ("principal_id", v("local-founder-review")),
        ("code", call(prop(product, "id"), "toUpperCase", [])),
        ("name", v(string(prop(product, "name")) + " improvement")),
      ]),
    ),
    ("prepared_by", v("founder-review")),
    ("prepared_at", now),
    (
      "owners",
      sequence([
        obj([
          ("owner_id", v("founder-review")),
          ("display_name", v("Accountable founder")),
          ("role", v("plan-owner-and-reviewer")),
        ]),
      ]),
    ),
    (
      "budget_envelope",
      obj([
        ("currency", v("USD")),
        ("limit_minor", v("0")),
        ("contingency_minor", v("0")),
      ]),
    ),
    (
      "tasks",
      sequence([
        obj([
          ("task_id", v("work-" + string(call(id, "toLowerCase", [])))),
          ("name", lookup(row, v("Requirement title"))),
          ("owner_id", v("founder-review")),
          ("milestone_id", v("milestone-review")),
          ("planned_cost_minor", v("0")),
          ("dependencies", sequence([])),
          ("acceptance_gate_ids", sequence([v("gate-founder-review")])),
          ("source_evidence_refs", sequence([evidence_ref])),
        ]),
      ]),
    ),
    (
      "milestones",
      sequence([
        obj([
          ("milestone_id", v("milestone-review")),
          ("name", v("Review produced work against requirement")),
          ("owner_id", v("founder-review")),
          ("target_date", call(now, "slice", [v(0), v(10)])),
          (
            "task_ids",
            sequence([v("work-" + string(call(id, "toLowerCase", [])))]),
          ),
          ("acceptance_gate_ids", sequence([v("gate-founder-review")])),
        ]),
      ]),
    ),
    (
      "risks",
      sequence([
        obj([
          ("risk_id", v("risk-source-status")),
          (
            "summary",
            v(
              "Imported source assessment is not fresh independent verification",
            ),
          ),
          ("severity", v("medium")),
          ("owner_id", v("founder-review")),
          (
            "mitigation",
            v("Review actual output and source freshness before acceptance"),
          ),
          (
            "related_task_ids",
            sequence([v("work-" + string(call(id, "toLowerCase", [])))]),
          ),
          ("source_evidence_refs", sequence([evidence_ref])),
        ]),
      ]),
    ),
    (
      "acceptance_gates",
      sequence([
        obj([
          ("gate_id", v("gate-founder-review")),
          ("name", v("Founder accepts result")),
          ("owner_id", v("founder-review")),
          ("scope_type", v("milestone")),
          ("scope_id", v("milestone-review")),
          ("criteria", sequence([acceptance])),
          (
            "required_evidence",
            sequence([v("Produced artifact and named founder review")]),
          ),
        ]),
      ]),
    ),
    (
      "source_evidence",
      sequence([
        obj([
          ("artifact_ref", evidence_ref),
          ("digest", invoke(sha.val, [evidence])),
          ("observed_at", now),
          ("kind", v("prd-source-assessment-unverified")),
        ]),
      ]),
    ),
  ])
  let request_text : V = combine(
    call(global_value("JSON"), "stringify", [request, absent, v(2)]),
    v("\n"),
  )
  let artifacts : V = sequence([request_ref, evidence_ref])
  let digest : V = invoke(sha.val, [
    call(
      call(artifacts, "map", [
        v(fn(ref_value : V) -> V {
          return v(
            string(ref_value) +
            "|" +
            string(
              invoke(sha.val, [
                if truthy(v(same(ref_value, request_ref))) {
                  request_text
                } else {
                  evidence
                },
              ]),
            ),
          )
        }),
      ]),
      "join",
      [v("\n")],
    ),
  ])
  let attempt : V = v(
    "portfolio-" +
    string(prop(product, "id")) +
    "-" +
    string(call(id, "toLowerCase", [])),
  )
  let flow : V = obj([
    ("request_id", v("request-" + string(attempt))),
    ("run_id", v("portfolio-" + string(prop(product, "id")))),
    ("book_id", v("moonproj-portfolio")),
    ("work_item_id", v("work-" + string(call(id, "toLowerCase", [])))),
    ("declaration_id", v("plan-" + string(call(id, "toLowerCase", [])))),
    ("attempt_id", attempt),
    (
      "idempotency_key",
      v(
        string(prop(product, "id")) +
        "/" +
        string(id) +
        "/" +
        string(prop(job, "sourceDigest")),
      ),
    ),
    ("product_id", v("moonproj")),
    ("operation", v("moonproj/project.plan.prepare@0.1.0")),
    ("requested_authority", v("workspace-mutation")),
    ("acceptance_criteria", sequence([acceptance])),
    ("input_contracts", sequence([v("moonproj/project-plan-request@1.0.0")])),
    ("output_contracts", sequence([v("moonproj/project-plan-artifact@1.0.0")])),
    ("required_claim", v("digital-artifact")),
    ("input_digest", digest),
    ("input_artifacts", artifacts),
    ("timeout_ms", v(120000)),
    ("created_at", now),
  ])
  return obj([
    ("evidence", evidence),
    ("requestText", request_text),
    ("flow", flow),
  ])
}

///|
fn start(job : V, arg_1 : V) -> V {
  promise(() => {
    let retry_value : V = default_value(arg_1, () => v(false))
    let group_11929 : V = @host.checked(() => {
      selected(prop(job, "productId"), prop(job, "requirementId"))
    })
    let product : V = prop(group_11929, "product")
    let row : V = prop(group_11929, "row")
    let work : V = @host.checked(() => {
      call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
        data.val,
        v("runs"),
        prop(job, "runId"),
      ])
    })
    wait(() => {
      invoke(prop(prop(api_bindings, "dependency_1"), "mkdir"), [
        call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
          work,
          v("inputs"),
        ]),
        obj([("recursive", v(true)), ("mode", v(448))]),
      ])
    })
    |> ignore
    wait(() => {
      invoke(prop(prop(api_bindings, "dependency_1"), "mkdir"), [
        call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
          work,
          v("runtime"),
        ]),
        obj([("recursive", v(true)), ("mode", v(448))]),
      ])
    })
    |> ignore
    let group_12204 : V = @host.checked(() => make_inputs(product, row, job))
    let evidence : V = prop(group_12204, "evidence")
    let request_text : V = prop(group_12204, "requestText")
    let flow : V = prop(group_12204, "flow")
    if truthy(v(!truthy(retry_value))) {
      wait(() => {
        invoke(prop(prop(api_bindings, "dependency_1"), "writeFile"), [
          call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
            work,
            v("inputs/requirement.txt"),
          ]),
          evidence,
          obj([("flag", v("wx")), ("mode", v(384))]),
        ])
      })
      |> ignore
      wait(() => {
        invoke(prop(prop(api_bindings, "dependency_1"), "writeFile"), [
          call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
            work,
            v("inputs/project-plan-request.json"),
          ]),
          request_text,
          obj([("flag", v("wx")), ("mode", v(384))]),
        ])
      })
      |> ignore
      wait(() => {
        invoke(prop(prop(api_bindings, "dependency_1"), "writeFile"), [
          call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
            work,
            v("runtime/request.json"),
          ]),
          combine(
            call(global_value("JSON"), "stringify", [flow, absent, v(2)]),
            v("\n"),
          ),
          obj([("flag", v("wx")), ("mode", v(384))]),
        ])
      })
      |> ignore
    }
    @host.checked(() => put(job, "status", v("running"))) |> ignore
    @host.checked(() => {
      put(job, "message", v("MoonProj project.plan.prepare is running locally"))
    })
    |> ignore
    @host.checked(() => put(job, "updatedAt", invoke(clean_time.val, [])))
    |> ignore
    wait(() => save()) |> ignore
    let intent : V = @host.checked(() => {
      call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
        work,
        v(".moonsuite"),
        v("products"),
        v("moonproj"),
        v("adapter-attempts"),
        prop(flow, "attempt_id"),
        v("intent.json"),
      ])
    })
    let has_intent : V = {
      let condition = retry_value
      if truthy(condition) {
        wait(() => {
          call(
            invoke(prop(prop(api_bindings, "dependency_1"), "access"), [intent]),
            "then",
            [
              v(fn() -> V { return v(true) }),
              v(fn(error_value : V) -> V {
                if truthy(v(same(prop(error_value, "code"), v("ENOENT")))) {
                  return v(false)
                }
                return throw_value(error_value)
              }),
            ],
          )
        })
      } else {
        condition
      }
    }
    let args : V = sequence([
      v("run"),
      v("--strip"),
      v("--target"),
      v("native"),
      v("-j"),
      v("2"),
      v("cmd/moonflow_project_plan_adapter"),
      if truthy(has_intent) {
        v("reconcile")
      } else {
        v("execute")
      },
      v("--workspace"),
      work,
      v("--request"),
      v("runtime/request.json"),
      v("--result"),
      v("runtime/result.json"),
    ])
    let child : V = @host.checked(() => {
      invoke(prop(prop(api_bindings, "dependency_3"), "spawn"), [
        v("moon"),
        args,
        obj([
          ("cwd", repo.val),
          ("stdio", sequence([v("ignore"), v("pipe"), v("pipe")])),
          ("detached", v(true)),
        ]),
      ])
    })
    @host.checked(() => call(active.val, "set", [prop(job, "id"), child]))
    |> ignore
    let mut output : V = v("")
    for
      stream in entries(
        sequence([prop(child, "stdout"), prop(child, "stderr")]),
      ) {
      @host.checked(() => {
        call(stream, "on", [
          v("data"),
          v(fn(chunk : V) -> V {
            ({
              output = call(
                combine(output, call(chunk, "toString", [])),
                "slice",
                [v(-12000.0)],
              )
              output
            })
            |> ignore
            undef()
          }),
        ])
      })
      |> ignore
    }
    call(child, "on", [
      v("error"),
      v(fn(error_value : V) -> V {
        promise(() => {
          @host.checked(() => call(active.val, "delete", [prop(job, "id")]))
          |> ignore
          @host.checked(() => put(job, "status", v("failed"))) |> ignore
          @host.checked(() => put(job, "message", prop(error_value, "message")))
          |> ignore
          @host.checked(() => put(job, "updatedAt", invoke(clean_time.val, [])))
          |> ignore
          wait(() => save()) |> ignore
          undef()
        })
      }),
    ])
    |> ignore
    call(child, "on", [
      v("close"),
      v(fn(code : V) -> V {
        promise(() => {
          @host.checked(() => call(active.val, "delete", [prop(job, "id")]))
          |> ignore
          if truthy(
              fallback(v(same(prop(job, "status"), v("cancelled"))), () => {
                v(same(prop(job, "status"), v("interrupted")))
              }),
            ) {
            return undef()
          }
          let attempted = wrap_async(() => {
            if truthy(v(!same(code, v(0)))) {
              return @host.reject(
                invoke(global_value("Error"), [
                  v(
                    "Adapter exit " +
                    string(code) +
                    ": " +
                    string(call(output, "slice", [v(-500.0)])),
                  ),
                ]),
              )
            }
            let result_value : V = call(global_value("JSON"), "parse", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_1"), "readFile"), [
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [work, v("runtime/result.json")],
                  ),
                  v("utf8"),
                ])
              }),
            ])
            if truthy(
                @host.checked(() => {
                  fallback(
                    fallback(
                      v(!same(prop(result_value, "status"), v("succeeded"))),
                      () => {
                        v(
                          !truthy(
                            call(global_value("Array"), "isArray", [
                              prop(result_value, "output_artifacts"),
                            ]),
                          ),
                        )
                      },
                    ),
                    () => {
                      v(
                        !same(
                          prop(prop(result_value, "output_artifacts"), "length"),
                          v(1),
                        ),
                      )
                    },
                  )
                }),
              ) {
              return @host.reject(
                invoke(global_value("Error"), [
                  v("Adapter returned no successful artifact receipt"),
                ]),
              )
            }
            let rel : V = lookup(prop(result_value, "output_artifacts"), v(0))
            if truthy(
                @host.checked(() => {
                  fallback(
                    v(
                      !truthy(
                        call(
                          make(global_value("RegExp"), [
                            v(
                              "^\\.moonsuite\\/products\\/moonproj\\/adapter-attempts\\/[a-zA-Z0-9_.-]+\\/[a-zA-Z0-9_./-]+\\.json$",
                            ),
                            v(""),
                          ]),
                          "test",
                          [rel],
                        ),
                      ),
                    ),
                    () => call(rel, "includes", [v("..")]),
                  )
                }),
              ) {
              return @host.reject(
                invoke(global_value("Error"), [v("Unsafe artifact reference")]),
              )
            }
            let artifact : V = call(global_value("JSON"), "parse", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_1"), "readFile"), [
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [work, rel],
                  ),
                  v("utf8"),
                ])
              }),
            ])
            if truthy(
                fallback(
                  v(
                    !same(
                      prop(artifact, "contract_id"),
                      v("moonproj.project-plan-artifact.v1"),
                    ),
                  ),
                  () => {
                    v(
                      !same(
                        opt(prop(artifact, "workflow"), "status"),
                        v("pending_review"),
                      ),
                    )
                  },
                ),
              ) {
              return @host.reject(
                invoke(global_value("Error"), [v("Unexpected plan artifact")]),
              )
            }
            @host.checked(() => put(job, "status", v("produced"))) |> ignore
            @host.checked(() => put(job, "artifactRef", rel)) |> ignore
            @host.checked(() => {
              put(
                job,
                "message",
                v(
                  "Review-pending project plan artifact produced by MoonProj adapter; implementation work is still pending.",
                ),
              )
            })
            |> ignore
            fallthrough
          })
          match attempted {
            Ok(value) => if !same(value, fallthrough) { return value }
            Err(thrown) => {
              let error_value = thrown
              @host.checked(() => put(job, "status", v("failed"))) |> ignore
              @host.checked(() => {
                put(job, "message", prop(error_value, "message"))
              })
              |> ignore
            }
          }
          @host.checked(() => put(job, "updatedAt", invoke(clean_time.val, [])))
          |> ignore
          wait(() => save()) |> ignore
          undef()
        })
      }),
    ])
    |> ignore
    undef()
  })
}

///|
let deliverables : Ref[V] = Ref(undef())

///|
fn read_body(req : V, arg_1 : V) -> V {
  let limit : V = default_value(arg_1, () => v(10000))
  return make(global_value("Promise"), [
    v(fn(resolve : V, reject : V) -> V {
      let mut raw_value : V = v("")
      call(req, "on", [
        v("data"),
        v(fn(chunk : V) -> V {
          ({
            raw_value = combine(raw_value, chunk)
            raw_value
          })
          |> ignore
          if truthy(v(scalar(raw_value, "length") > number(limit))) {
            invoke(reject, [
              invoke(global_value("Error"), [v("Body too large")]),
            ])
            |> ignore
            call(req, "destroy", []) |> ignore
          }
          undef()
        }),
      ])
      |> ignore
      call(req, "on", [
        v("end"),
        v(fn() -> V {
          let attempted = wrap_exception(() => {
            invoke(resolve, [call(global_value("JSON"), "parse", [raw_value])])
            |> ignore
            fallthrough
          })
          match attempted {
            Ok(value) => if !same(value, fallthrough) { return value }
            Err(thrown) => {
              ignore(thrown)
              invoke(reject, [
                invoke(global_value("Error"), [v("Invalid JSON")]),
              ])
              |> ignore
            }
          }
          undef()
        }),
      ])
      |> ignore
      call(req, "on", [v("error"), reject]) |> ignore
      undef()
    }),
  ])
}

///|
let server : Ref[V] = Ref(undef())

///|
fn shutdown() -> V {
  promise(() => {
    for element_28089 in entries(active.val) {
      let group_28089 : V = element_28089
      let id : V = opt(group_28089, "0")
      let child : V = opt(group_28089, "1")
      let job : V = lookup(prop(state.val, "jobs"), id)
      @host.checked(() => put(job, "status", v("interrupted"))) |> ignore
      @host.checked(() => {
        put(
          job,
          "message",
          v(
            "Local host stopped before completion; retry resumes the same adapter attempt.",
          ),
        )
      })
      |> ignore
      @host.checked(() => put(job, "updatedAt", invoke(clean_time.val, [])))
      |> ignore
      let attempted = wrap_async(() => {
        @host.checked(() => {
          call(global_value("process"), "kill", [
            v(-number(prop(child, "pid"))),
            v("SIGTERM"),
          ])
        })
        |> ignore
        fallthrough
      })
      match attempted {
        Ok(value) => if !same(value, fallthrough) { return value }
        Err(thrown) => {
          ignore(thrown)
          @host.checked(() => call(child, "kill", [v("SIGTERM")])) |> ignore
        }
      }
    }
    wait(() => save()) |> ignore
    @host.checked(() => call(server.val, "close", [])) |> ignore
    undef()
  })
}

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  @host.set_thrower(prop(bindings, "throwValue"))
  promise(() => {
    repo.val = @host.checked(() => {
      call(prop(prop(api_bindings, "dependency_4"), "default"), "resolve", [
        prop(prop(api_bindings, "meta"), "dirname"),
        v(".."),
      ])
    })
    dist.val = @host.checked(() => {
      call(prop(prop(api_bindings, "dependency_4"), "default"), "resolve", [
        fallback(prop(prop(global_value("process"), "env"), "MOONPROJ_DIST"), () => {
          call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
            repo.val,
            v("dist/opc"),
          ])
        }),
      ])
    })
    data.val = @host.checked(() => {
      call(prop(prop(api_bindings, "dependency_4"), "default"), "resolve", [
        fallback(
          prop(prop(global_value("process"), "env"), "MOONPROJ_PORTFOLIO_DATA"),
          () => {
            call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
              call(
                prop(prop(api_bindings, "dependency_5"), "default"),
                "homedir",
                [],
              ),
              v("Library/Application Support/MoonProj/portfolio-workspace"),
            ])
          },
        ),
      ])
    })
    port.val = @host.checked(() => {
      invoke(global_value("Number"), [
        fallback(prop(prop(global_value("process"), "env"), "MOONPROJ_PORT"), () => {
          v(4310)
        }),
      ])
    })
    catalog.val = call(global_value("JSON"), "parse", [
      wait(() => {
        invoke(prop(prop(api_bindings, "dependency_1"), "readFile"), [
          call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
            repo.val,
            v("frontend/opc_public/portfolio_catalog.json"),
          ]),
          v("utf8"),
        ])
      }),
    ])
    if truthy(
        fallback(
          v(
            !same(
              prop(catalog.val, "schema"),
              v("moonproj.portfolio.catalog.v1"),
            ),
          ),
          () => v(!same(prop(prop(catalog.val, "products"), "length"), v(26))),
        ),
      ) {
      return @host.reject(
        invoke(global_value("Error"), [v("Invalid bundled portfolio catalog")]),
      )
    }
    wait(() => {
      invoke(prop(prop(api_bindings, "dependency_1"), "mkdir"), [
        data.val,
        obj([("recursive", v(true)), ("mode", v(448))]),
      ])
    })
    |> ignore
    state_path.val = @host.checked(() => {
      call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
        data.val,
        v("state.json"),
      ])
    })
    let attempted = wrap_async(() => {
      ({
        state.val = call(global_value("JSON"), "parse", [
          wait(() => {
            invoke(prop(prop(api_bindings, "dependency_1"), "readFile"), [
              state_path.val,
              v("utf8"),
            ])
          }),
        ])
        state.val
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
          state.val = obj([
            ("schema", v("moonproj.portfolio.runs.v1")),
            ("jobs", obj([])),
          ])
          state.val
        })
        |> ignore
      }
    }
    if truthy(
        fallback(
          fallback(
            v(!same(prop(state.val, "schema"), v("moonproj.portfolio.runs.v1"))),
            () => v(!truthy(prop(state.val, "jobs"))),
          ),
          () => v(!same(v(type_name(prop(state.val, "jobs"))), v("object"))),
        ),
      ) {
      return @host.reject(
        invoke(global_value("Error"), [
          v("Invalid durable portfolio state; preserve and inspect the file"),
        ]),
      )
    }
    for
      element_1601 in entries(
        call(global_value("Object"), "entries", [prop(state.val, "jobs")]),
      ) {
      let group_1601 : V = element_1601
      let key : V = opt(group_1601, "0")
      let job : V = opt(group_1601, "1")
      if truthy(
          @host.checked(() => {
            fallback(
              fallback(
                fallback(
                  fallback(
                    fallback(
                      fallback(
                        fallback(v(!truthy(job)), () => {
                          v(!same(v(type_name(job)), v("object")))
                        }),
                        () => v(!same(key, prop(job, "id"))),
                      ),
                      () => {
                        v(
                          !same(
                            key,
                            v(
                              string(prop(job, "productId")) +
                              ":" +
                              string(prop(job, "requirementId")),
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      v(
                        !truthy(
                          call(
                            make(global_value("RegExp"), [
                              v("^[a-f0-9]{20}$"),
                              v(""),
                            ]),
                            "test",
                            [prop(job, "runId")],
                          ),
                        ),
                      )
                    },
                  ),
                  () => {
                    v(
                      !truthy(
                        call(
                          make(global_value("RegExp"), [
                            v("^sha256:[a-f0-9]{64}$"),
                            v(""),
                          ]),
                          "test",
                          [prop(job, "sourceDigest")],
                        ),
                      ),
                    )
                  },
                ),
                () => {
                  v(
                    !truthy(
                      call(
                        sequence([
                          v("queued"),
                          v("running"),
                          v("interrupted"),
                          v("failed"),
                          v("cancelled"),
                          v("produced"),
                        ]),
                        "includes",
                        [prop(job, "status")],
                      ),
                    ),
                  )
                },
              ),
              () => {
                then_value(prop(job, "artifactRef"), () => {
                  fallback(
                    v(
                      !truthy(
                        call(
                          make(global_value("RegExp"), [
                            v(
                              "^\\.moonsuite\\/products\\/moonproj\\/adapter-attempts\\/[a-zA-Z0-9_.-]+\\/[a-zA-Z0-9_./-]+\\.json$",
                            ),
                            v(""),
                          ]),
                          "test",
                          [prop(job, "artifactRef")],
                        ),
                      ),
                    ),
                    () => call(prop(job, "artifactRef"), "includes", [v("..")]),
                  )
                })
              },
            )
          }),
        ) {
        return @host.reject(
          invoke(global_value("Error"), [
            v(
              "Invalid durable job " +
              string(key) +
              "; preserve and inspect the file",
            ),
          ]),
        )
      }
    }
    for
      job in entries(
        call(global_value("Object"), "values", [prop(state.val, "jobs")]),
      ) {
      if truthy(v(same(prop(job, "status"), v("running")))) {
        @host.checked(() => put(job, "status", v("interrupted"))) |> ignore
        @host.checked(() => {
          put(
            job,
            "message",
            v(
              "Host restarted before an execution result was recorded; retry the same request to reconcile.",
            ),
          )
        })
        |> ignore
      }
    }
    save_chain.val = @host.checked(() => {
      call(global_value("Promise"), "resolve", [])
    })
    wait(() => save()) |> ignore
    active.val = @host.checked(() => make(global_value("Map"), []))
    exec_file_async.val = @host.checked(() => {
      invoke(prop(prop(api_bindings, "dependency_6"), "promisify"), [
        prop(prop(api_bindings, "dependency_3"), "execFile"),
      ])
    })
    execution_config_path.val = fallback(
      prop(prop(global_value("process"), "env"), "MOONPROJ_EXECUTION_CONFIG"),
      () => v(""),
    )
    sha.val = v(fn(text : V) -> V {
      return v(
        "sha256:" +
        string(
          call(
            call(
              invoke(prop(prop(api_bindings, "dependency_2"), "createHash"), [
                v("sha256"),
              ]),
              "update",
              [text],
            ),
            "digest",
            [v("hex")],
          ),
        ),
      )
    })
    clean_time.val = v(fn() -> V {
      return call(
        call(make(global_value("Date"), []), "toISOString", []),
        "replace",
        [make(global_value("RegExp"), [v("\\.\\d{3}Z$"), v("")]), v("Z")],
      )
    })
    send.val = v(fn(res : V, status : V, body : V, arg_3 : V) -> V {
      let type_value : V = default_value(arg_3, () => {
        v("application/json; charset=utf-8")
      })
      let text : V = if truthy(v(same(v(type_name(body)), v("string")))) {
        body
      } else {
        call(global_value("JSON"), "stringify", [body])
      }
      call(res, "writeHead", [
        status,
        obj([
          ("Content-Type", type_value),
          ("Cache-Control", v("no-store")),
          ("X-Content-Type-Options", v("nosniff")),
        ]),
      ])
      |> ignore
      call(res, "end", [text]) |> ignore
      undef()
    })
    key_for.val = v(fn(product : V, req : V) -> V {
      return v(string(product) + ":" + string(req))
    })
    deliverables.val = @host.checked(() => {
      invoke(
        prop(prop(api_bindings, "dependency_7"), "createDeliverableHost"),
        [
          obj([
            ("data", data.val),
            ("config", v(execution_config)),
            ("readOperatorJson", v(read_operator_json)),
            ("runMoonflow", v(run_moonflow)),
          ]),
        ],
      )
    })
    server.val = call(
      prop(prop(api_bindings, "dependency_0"), "default"),
      "createServer",
      [
        v(fn(req : V, res : V) -> V {
          promise(() => {
            let attempted = wrap_async(() => {
              let host : V = fallback(prop(prop(req, "headers"), "host"), () => {
                v("")
              })
              if truthy(
                  @host.checked(() => {
                    v(
                      !truthy(
                        call(
                          sequence([
                            v("127.0.0.1:" + string(port.val)),
                            v("localhost:" + string(port.val)),
                          ]),
                          "includes",
                          [host],
                        ),
                      ),
                    )
                  }),
                ) {
                return @host.checked(() => {
                  invoke(send.val, [
                    res,
                    v(403),
                    obj([("error", v("Loopback host required"))]),
                  ])
                })
              }
              if truthy(
                  @host.checked(() => {
                    then_value(
                      then_value(v(!same(prop(req, "method"), v("GET"))), () => {
                        prop(prop(req, "headers"), "origin")
                      }),
                      () => {
                        v(
                          !truthy(
                            call(
                              sequence([
                                v("http://127.0.0.1:" + string(port.val)),
                                v("http://localhost:" + string(port.val)),
                              ]),
                              "includes",
                              [prop(prop(req, "headers"), "origin")],
                            ),
                          ),
                        )
                      },
                    )
                  }),
                ) {
                return @host.checked(() => {
                  invoke(send.val, [
                    res,
                    v(403),
                    obj([("error", v("Cross-origin write denied"))]),
                  ])
                })
              }
              let url : V = @host.checked(() => {
                make(global_value("URL"), [
                  prop(req, "url"),
                  v("http://" + string(host)),
                ])
              })
              if truthy(
                  then_value(
                    v(same(prop(url, "pathname"), v("/api/deliverables"))),
                    () => v(same(prop(req, "method"), v("GET"))),
                  ),
                ) {
                return {
                  let arguments : FixedArray[V] = [
                    res,
                    v(200),
                    obj([
                      (
                        "deliverables",
                        wait(() => call(deliverables.val, "list", [])),
                      ),
                    ]),
                  ]
                  @host.checked(() => invoke(send.val, arguments))
                }
              }
              if truthy(
                  @host.checked(() => {
                    then_value(
                      call(
                        make(global_value("RegExp"), [
                          v(
                            "^\\/api\\/deliverables\\/(create|preview|inspect-evidence|delegation-brief|prepare|dispatch|assemble|rework|capacity|specialists|owner-handoff-preview|owner-handoff|prerequisites-preview|prerequisites|source-assignment-preview|source-assignment)$",
                          ),
                          v(""),
                        ]),
                        "test",
                        [prop(url, "pathname")],
                      ),
                      () => v(same(prop(req, "method"), v("POST"))),
                    )
                  }),
                ) {
                let body : V = wait(() => read_body(req, v(1000000)))
                return {
                  let arguments : FixedArray[V] = [
                    res,
                    v(200),
                    wait(() => {
                      call(deliverables.val, "act", [
                        call(
                          call(prop(url, "pathname"), "split", [v("/")]),
                          "at",
                          [v(-1.0)],
                        ),
                        body,
                      ])
                    }),
                  ]
                  @host.checked(() => invoke(send.val, arguments))
                }
              }
              if truthy(
                  then_value(
                    v(same(prop(url, "pathname"), v("/api/portfolio/state"))),
                    () => v(same(prop(req, "method"), v("GET"))),
                  ),
                ) {
                return {
                  let arguments : FixedArray[V] = [
                    res,
                    v(200),
                    wait(() => portfolio_state()),
                  ]
                  @host.checked(() => invoke(send.val, arguments))
                }
              }
              if truthy(
                  then_value(
                    v(same(prop(url, "pathname"), v("/api/portfolio/handoff"))),
                    () => v(same(prop(req, "method"), v("POST"))),
                  ),
                ) {
                let body : V = wait(() => read_body(req, undef()))
                if truthy(
                    @host.checked(() => {
                      fallback(
                        v(
                          !same(
                            call(
                              call(global_value("Object"), "keys", [body]),
                              "join",
                              [v(",")],
                            ),
                            v("id"),
                          ),
                        ),
                        () => {
                          v(!same(v(type_name(prop(body, "id"))), v("string")))
                        },
                      )
                    }),
                  ) {
                  return @host.checked(() => {
                    invoke(send.val, [
                      res,
                      v(400),
                      obj([("error", v("Expected an exact job id"))]),
                    ])
                  })
                }
                let job : V = lookup(prop(state.val, "jobs"), prop(body, "id"))
                if truthy(
                    fallback(v(!truthy(job)), () => {
                      v(!same(prop(job, "status"), v("produced")))
                    }),
                  ) {
                  return @host.checked(() => {
                    invoke(send.val, [
                      res,
                      v(409),
                      obj([("error", v("A produced plan is required"))]),
                    ])
                  })
                }
                let group_17179 : V = wait(() => handoff_for(job))
                let handoff : V = prop(group_17179, "handoff")
                let approval : V = prop(group_17179, "approval")
                let run_root : V = prop(group_17179, "runRoot")
                let files : V = sequence([
                  sequence([
                    v("inputs/agent-goal-execution-request.json"),
                    prop(handoff, "request"),
                  ]),
                  sequence([v("flow/work-graph.json"), prop(handoff, "graph")]),
                  sequence([
                    v("runtime/execution-handoff.json"),
                    obj([
                      (
                        "contract_id",
                        v("moonproj.portfolio-execution-handoff.v1"),
                      ),
                      ("run_id", prop(prop(handoff, "identity"), "runId")),
                      ("plan_digest", prop(handoff, "planDigest")),
                      ("source_digest", prop(job, "sourceDigest")),
                      ("approval", approval),
                      (
                        "session_id",
                        prop(prop(handoff, "identity"), "sessionId"),
                      ),
                      ("goal_id", prop(prop(handoff, "identity"), "goalId")),
                      ("status", v("ready_for_moonflow")),
                    ]),
                  ]),
                ])
                for element_17719 in entries(files) {
                  let group_17719 : V = element_17719
                  let ref_value : V = opt(group_17719, "0")
                  let value : V = opt(group_17719, "1")
                  let target : V = @host.checked(() => {
                    call(
                      prop(prop(api_bindings, "dependency_4"), "default"),
                      "join",
                      [run_root, ref_value],
                    )
                  })
                  wait(() => {
                    invoke(prop(prop(api_bindings, "dependency_1"), "mkdir"), [
                      call(
                        prop(prop(api_bindings, "dependency_4"), "default"),
                        "dirname",
                        [target],
                      ),
                      obj([("recursive", v(true)), ("mode", v(448))]),
                    ])
                  })
                  |> ignore
                  let text : V = @host.checked(() => {
                    combine(
                      call(global_value("JSON"), "stringify", [
                        value,
                        absent,
                        v(2),
                      ]),
                      v("\n"),
                    )
                  })
                  let attempted = wrap_async(() => {
                    wait(() => {
                      invoke(
                        prop(prop(api_bindings, "dependency_1"), "writeFile"),
                        [
                          target,
                          text,
                          obj([("flag", v("wx")), ("mode", v(384))]),
                        ],
                      )
                    })
                    |> ignore
                    fallthrough
                  })
                  match attempted {
                    Ok(value) => if !same(value, fallthrough) { return value }
                    Err(thrown) => {
                      let error_value = thrown
                      if truthy(
                          {
                            let condition = v(
                              !same(prop(error_value, "code"), v("EEXIST")),
                            )
                            if truthy(condition) {
                              condition
                            } else {
                              v(
                                !same(
                                  wait(() => {
                                    invoke(
                                      prop(
                                        prop(api_bindings, "dependency_1"),
                                        "readFile",
                                      ),
                                      [target, v("utf8")],
                                    )
                                  }),
                                  text,
                                ),
                              )
                            }
                          },
                        ) {
                        return @host.reject(
                          invoke(global_value("Error"), [
                            v(
                              "Existing handoff differs; reconcile exact plan before retry",
                            ),
                          ]),
                        )
                      }
                    }
                  }
                }
                return @host.checked(() => {
                  invoke(send.val, [
                    res,
                    v(200),
                    obj([
                      ("status", v("ready_for_moonflow")),
                      ("runId", prop(prop(handoff, "identity"), "runId")),
                      (
                        "sessionId",
                        prop(prop(handoff, "identity"), "sessionId"),
                      ),
                      ("goalId", prop(prop(handoff, "identity"), "goalId")),
                      ("graphRef", v("flow/work-graph.json")),
                      (
                        "requestRef",
                        v("inputs/agent-goal-execution-request.json"),
                      ),
                      (
                        "providerCalls",
                        v("forbidden until separately approved"),
                      ),
                    ]),
                  ])
                })
              }
              if truthy(
                  @host.checked(() => {
                    then_value(
                      call(prop(url, "pathname"), "startsWith", [
                        v("/api/portfolio/handoff/"),
                      ]),
                      () => v(same(prop(req, "method"), v("GET"))),
                    )
                  }),
                ) {
                let id : V = @host.checked(() => {
                  invoke(global_value("decodeURIComponent"), [
                    call(prop(url, "pathname"), "slice", [
                      prop(v("/api/portfolio/handoff/"), "length"),
                    ]),
                  ])
                })
                let job : V = lookup(prop(state.val, "jobs"), id)
                if truthy(
                    fallback(v(!truthy(job)), () => {
                      v(!same(prop(job, "status"), v("produced")))
                    }),
                  ) {
                  return @host.checked(() => {
                    invoke(send.val, [
                      res,
                      v(404),
                      obj([("error", v("No produced plan"))]),
                    ])
                  })
                }
                let manifest : V = @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [
                      data.val,
                      v("runs"),
                      prop(job, "runId"),
                      v("runtime"),
                      v("execution-handoff.json"),
                    ],
                  )
                })
                return {
                  let arguments : FixedArray[V] = [
                    res,
                    v(200),
                    wait(() => {
                      invoke(
                        prop(prop(api_bindings, "dependency_1"), "readFile"),
                        [manifest, v("utf8")],
                      )
                    }),
                    v("application/json; charset=utf-8"),
                  ]
                  @host.checked(() => invoke(send.val, arguments))
                }
              }
              if truthy(
                  then_value(
                    v(same(prop(url, "pathname"), v("/api/portfolio/flow"))),
                    () => v(same(prop(req, "method"), v("POST"))),
                  ),
                ) {
                let body : V = wait(() => read_body(req, undef()))
                if truthy(
                    @host.checked(() => {
                      fallback(
                        v(
                          !same(
                            call(
                              call(global_value("Object"), "keys", [body]),
                              "join",
                              [v(",")],
                            ),
                            v("id"),
                          ),
                        ),
                        () => {
                          v(!same(v(type_name(prop(body, "id"))), v("string")))
                        },
                      )
                    }),
                  ) {
                  return @host.checked(() => {
                    invoke(send.val, [
                      res,
                      v(400),
                      obj([("error", v("Expected an exact job id"))]),
                    ])
                  })
                }
                let job : V = lookup(prop(state.val, "jobs"), prop(body, "id"))
                if truthy(
                    fallback(v(!truthy(job)), () => {
                      v(!same(prop(job, "status"), v("produced")))
                    }),
                  ) {
                  return @host.checked(() => {
                    invoke(send.val, [
                      res,
                      v(409),
                      obj([("error", v("A produced plan is required"))]),
                    ])
                  })
                }
                let group_19430 : V = wait(() => handoff_for(job))
                let handoff : V = prop(group_19430, "handoff")
                let run_root : V = prop(group_19430, "runRoot")
                let manifest : V = call(global_value("JSON"), "parse", [
                  wait(() => {
                    invoke(
                      prop(prop(api_bindings, "dependency_1"), "readFile"),
                      [
                        call(
                          prop(prop(api_bindings, "dependency_4"), "default"),
                          "join",
                          [run_root, v("runtime"), v("execution-handoff.json")],
                        ),
                        v("utf8"),
                      ],
                    )
                  }),
                ])
                if truthy(
                    fallback(
                      v(
                        !same(
                          prop(manifest, "plan_digest"),
                          prop(handoff, "planDigest"),
                        ),
                      ),
                      () => {
                        v(
                          !same(
                            prop(manifest, "run_id"),
                            prop(prop(handoff, "identity"), "runId"),
                          ),
                        )
                      },
                    ),
                  ) {
                  return @host.reject(
                    invoke(global_value("Error"), [
                      v("Approved handoff changed"),
                    ]),
                  )
                }
                let config : V = wait(() => execution_config())
                if truthy(
                    @host.checked(() => {
                      fallback(
                        v(
                          !truthy(
                            call(
                              prop(
                                prop(api_bindings, "dependency_4"),
                                "default",
                              ),
                              "isAbsolute",
                              [
                                fallback(prop(config, "moonflow_binary"), () => {
                                  v("")
                                }),
                              ],
                            ),
                          ),
                        ),
                        () => {
                          v(
                            !truthy(
                              call(
                                prop(
                                  prop(api_bindings, "dependency_4"),
                                  "default",
                                ),
                                "isAbsolute",
                                [
                                  fallback(prop(config, "catalog_file"), () => {
                                    v("")
                                  }),
                                ],
                              ),
                            ),
                          )
                        },
                      )
                    }),
                  ) {
                  return @host.reject(
                    invoke(global_value("Error"), [
                      v("MoonFlow binary and catalog are not configured"),
                    ]),
                  )
                }
                if truthy(
                    v(
                      !same(
                        wait(() => {
                          invoke(
                            prop(prop(api_bindings, "dependency_1"), "realpath"),
                            [prop(config, "catalog_file")],
                          )
                        }),
                        prop(config, "catalog_file"),
                      ),
                    ),
                  ) {
                  return @host.reject(
                    invoke(global_value("Error"), [
                      v("MoonFlow catalog path must be canonical"),
                    ]),
                  )
                }
                let catalog_stat : V = wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_1"), "lstat"), [
                    prop(config, "catalog_file"),
                  ])
                })
                if truthy(
                    @host.checked(() => {
                      fallback(v(!truthy(call(catalog_stat, "isFile", []))), () => {
                        v(number(prop(catalog_stat, "size")) > 1000000.0)
                      })
                    }),
                  ) {
                  return @host.reject(
                    invoke(global_value("Error"), [
                      v("MoonFlow catalog is unavailable or too large"),
                    ]),
                  )
                }
                let catalog_text : V = wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_1"), "readFile"), [
                    prop(config, "catalog_file"),
                    v("utf8"),
                  ])
                })
                let catalog_target : V = @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [run_root, v("flow"), v("capability-catalog.json")],
                  )
                })
                let attempted = wrap_async(() => {
                  wait(() => {
                    invoke(
                      prop(prop(api_bindings, "dependency_1"), "writeFile"),
                      [
                        catalog_target,
                        catalog_text,
                        obj([("flag", v("wx")), ("mode", v(384))]),
                      ],
                    )
                  })
                  |> ignore
                  fallthrough
                })
                match attempted {
                  Ok(value) => if !same(value, fallthrough) { return value }
                  Err(thrown) => {
                    let error_value = thrown
                    if truthy(
                        {
                          let condition = v(
                            !same(prop(error_value, "code"), v("EEXIST")),
                          )
                          if truthy(condition) {
                            condition
                          } else {
                            v(
                              !same(
                                wait(() => {
                                  invoke(
                                    prop(
                                      prop(api_bindings, "dependency_1"),
                                      "readFile",
                                    ),
                                    [catalog_target, v("utf8")],
                                  )
                                }),
                                catalog_text,
                              ),
                            )
                          }
                        },
                      ) {
                      return @host.reject(
                        invoke(global_value("Error"), [
                          v("Capability catalog changed during this run"),
                        ]),
                      )
                    }
                  }
                }
                let projection_path : V = @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [
                      run_root,
                      v(".moonsuite"),
                      v("products"),
                      v("moonflow"),
                      v("runs"),
                      prop(prop(handoff, "identity"), "runId"),
                      v("projection.json"),
                    ],
                  )
                })
                let imported : V = wait(() => {
                  call(
                    invoke(prop(prop(api_bindings, "dependency_1"), "access"), [
                      projection_path,
                    ]),
                    "then",
                    [
                      v(fn() -> V { return v(true) }),
                      v(fn(error_value : V) -> V {
                        if truthy(
                            v(same(prop(error_value, "code"), v("ENOENT"))),
                          ) {
                          return v(false)
                        }
                        return throw_value(error_value)
                      }),
                    ],
                  )
                })
                if truthy(v(!truthy(imported))) {
                  wait(() => {
                    run_moonflow(
                      prop(config, "moonflow_binary"),
                      sequence([
                        v("import-conformant-graph"),
                        run_root,
                        call(
                          prop(prop(api_bindings, "dependency_4"), "default"),
                          "join",
                          [run_root, v("flow"), v("work-graph.json")],
                        ),
                        catalog_target,
                        invoke(clean_time.val, []),
                      ]),
                    )
                  })
                  |> ignore
                }
                let before : V = {
                  let arguments : FixedArray[V] = [
                    handoff,
                    call(global_value("JSON"), "parse", [
                      wait(() => {
                        invoke(
                          prop(prop(api_bindings, "dependency_1"), "readFile"),
                          [projection_path, v("utf8")],
                        )
                      }),
                    ]),
                  ]
                  @host.checked(() => {
                    invoke(
                      prop(
                        prop(api_bindings, "dependency_8"),
                        "projectExecution",
                      ),
                      arguments,
                    )
                  })
                }
                if truthy(v(!truthy(prop(before, "requestId")))) {
                  wait(() => {
                    run_moonflow(
                      prop(config, "moonflow_binary"),
                      sequence([
                        v("prepare-next"),
                        run_root,
                        prop(prop(handoff, "identity"), "runId"),
                        v("flow/capability-catalog.json"),
                        invoke(clean_time.val, []),
                      ]),
                    )
                  })
                  |> ignore
                }
                let execution : V = {
                  let arguments : FixedArray[V] = [
                    handoff,
                    call(global_value("JSON"), "parse", [
                      wait(() => {
                        invoke(
                          prop(prop(api_bindings, "dependency_1"), "readFile"),
                          [projection_path, v("utf8")],
                        )
                      }),
                    ]),
                  ]
                  @host.checked(() => {
                    invoke(
                      prop(
                        prop(api_bindings, "dependency_8"),
                        "projectExecution",
                      ),
                      arguments,
                    )
                  })
                }
                return @host.checked(() => {
                  invoke(send.val, [
                    res,
                    v(200),
                    obj([
                      ("status", prop(execution, "status")),
                      ("runId", prop(execution, "runId")),
                      ("requestId", prop(execution, "requestId")),
                      ("attemptId", prop(execution, "attemptId")),
                      ("providerCalls", v("not invoked")),
                    ]),
                  ])
                })
              }
              if truthy(
                  then_value(
                    v(
                      same(
                        prop(url, "pathname"),
                        v("/api/portfolio/invocation"),
                      ),
                    ),
                    () => v(same(prop(req, "method"), v("POST"))),
                  ),
                ) {
                let body : V = wait(() => read_body(req, undef()))
                if truthy(
                    @host.checked(() => {
                      fallback(
                        v(
                          !same(
                            call(
                              call(global_value("Object"), "keys", [body]),
                              "join",
                              [v(",")],
                            ),
                            v("id"),
                          ),
                        ),
                        () => {
                          v(!same(v(type_name(prop(body, "id"))), v("string")))
                        },
                      )
                    }),
                  ) {
                  return @host.checked(() => {
                    invoke(send.val, [
                      res,
                      v(400),
                      obj([("error", v("Expected an exact job id"))]),
                    ])
                  })
                }
                let job : V = lookup(prop(state.val, "jobs"), prop(body, "id"))
                if truthy(
                    fallback(v(!truthy(job)), () => {
                      v(!same(prop(job, "status"), v("produced")))
                    }),
                  ) {
                  return @host.checked(() => {
                    invoke(send.val, [
                      res,
                      v(409),
                      obj([("error", v("A produced plan is required"))]),
                    ])
                  })
                }
                let group_22104 : V = wait(() => handoff_for(job))
                let handoff : V = prop(group_22104, "handoff")
                let run_root : V = prop(group_22104, "runRoot")
                let projection : V = call(global_value("JSON"), "parse", [
                  wait(() => {
                    invoke(
                      prop(prop(api_bindings, "dependency_1"), "readFile"),
                      [
                        call(
                          prop(prop(api_bindings, "dependency_4"), "default"),
                          "join",
                          [
                            run_root,
                            v(".moonsuite"),
                            v("products"),
                            v("moonflow"),
                            v("runs"),
                            prop(prop(handoff, "identity"), "runId"),
                            v("projection.json"),
                          ],
                        ),
                        v("utf8"),
                      ],
                    )
                  }),
                ])
                let correlated : V = @host.checked(() => {
                  invoke(
                    prop(prop(api_bindings, "dependency_8"), "projectExecution"),
                    [handoff, projection],
                  )
                })
                if truthy(
                    @host.checked(() => {
                      fallback(v(!truthy(prop(correlated, "requestId"))), () => {
                        v(
                          !truthy(
                            call(
                              make(global_value("RegExp"), [
                                v("^[A-Za-z0-9._-]{1,128}$"),
                                v(""),
                              ]),
                              "test",
                              [prop(correlated, "requestId")],
                            ),
                          ),
                        )
                      })
                    }),
                  ) {
                  return @host.checked(() => {
                    invoke(send.val, [
                      res,
                      v(409),
                      obj([
                        (
                          "error",
                          v("MoonFlow has not prepared an exact attempt"),
                        ),
                      ]),
                    ])
                  })
                }
                let prepared_request : V = call(global_value("JSON"), "parse", [
                  wait(() => {
                    invoke(
                      prop(prop(api_bindings, "dependency_1"), "readFile"),
                      [
                        call(
                          prop(prop(api_bindings, "dependency_4"), "default"),
                          "join",
                          [
                            run_root,
                            v(".moonsuite"),
                            v("products"),
                            v("moonflow"),
                            v("runs"),
                            prop(prop(handoff, "identity"), "runId"),
                            v("dispatch"),
                            v(
                              string(prop(correlated, "requestId")) +
                              ".request.json",
                            ),
                          ],
                        ),
                        v("utf8"),
                      ],
                    )
                  }),
                ])
                let config : V = wait(() => execution_config())
                let target : V = @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [run_root, v("runtime"), v("capability-invocation.json")],
                  )
                })
                let existing : V = wait(() => {
                  call(
                    invoke(prop(prop(api_bindings, "dependency_1"), "access"), [
                      target,
                    ]),
                    "then",
                    [
                      v(fn() -> V { return v(true) }),
                      v(fn(error_value : V) -> V {
                        if truthy(
                            v(same(prop(error_value, "code"), v("ENOENT"))),
                          ) {
                          return v(false)
                        }
                        return throw_value(error_value)
                      }),
                    ],
                  )
                })
                if truthy(existing) {
                  let invocation : V = call(global_value("JSON"), "parse", [
                    wait(() => {
                      invoke(
                        prop(prop(api_bindings, "dependency_1"), "readFile"),
                        [target, v("utf8")],
                      )
                    }),
                  ])
                  if truthy(
                      fallback(
                        v(
                          !same(
                            opt(prop(invocation, "request"), "request_id"),
                            prop(correlated, "requestId"),
                          ),
                        ),
                        () => {
                          v(
                            !same(
                              opt(
                                prop(invocation, "request"),
                                "idempotency_key",
                              ),
                              prop(prepared_request, "idempotency_key"),
                            ),
                          )
                        },
                      ),
                    ) {
                    return @host.reject(
                      invoke(global_value("Error"), [
                        v("Existing invocation belongs to another attempt"),
                      ]),
                    )
                  }
                  return @host.checked(() => {
                    invoke(send.val, [
                      res,
                      v(200),
                      obj([
                        ("status", v("prepared")),
                        (
                          "invocationRef",
                          v("runtime/capability-invocation.json"),
                        ),
                        (
                          "providerCallsForbidden",
                          v(
                            !same(
                              opt(
                                prop(invocation, "config"),
                                "provider_calls_forbidden",
                              ),
                              v(false),
                            ),
                          ),
                        ),
                        ("duplicate", v(true)),
                      ]),
                    ])
                  })
                }
                let invocation : V = @host.checked(() => {
                  invoke(
                    prop(
                      prop(api_bindings, "dependency_8"),
                      "createCapabilityInvocation",
                    ),
                    [
                      obj([
                        ("handoff", handoff),
                        ("preparedRequest", prepared_request),
                        ("adapterId", v("moonclaw-agent-goal-v1")),
                        ("recordedAt", invoke(clean_time.val, [])),
                        (
                          "allowProviderCalls",
                          v(
                            same(
                              prop(config, "provider_calls_approved"),
                              v(true),
                            ),
                          ),
                        ),
                      ]),
                    ],
                  )
                })
                wait(() => {
                  invoke(
                    prop(prop(api_bindings, "dependency_1"), "writeFile"),
                    [
                      target,
                      combine(
                        call(global_value("JSON"), "stringify", [
                          invocation,
                          absent,
                          v(2),
                        ]),
                        v("\n"),
                      ),
                      obj([("flag", v("wx")), ("mode", v(384))]),
                    ],
                  )
                })
                |> ignore
                return @host.checked(() => {
                  invoke(send.val, [
                    res,
                    v(200),
                    obj([
                      ("status", v("prepared")),
                      ("invocationRef", v("runtime/capability-invocation.json")),
                      (
                        "providerCallsForbidden",
                        prop(
                          prop(invocation, "config"),
                          "provider_calls_forbidden",
                        ),
                      ),
                      ("duplicate", v(false)),
                    ]),
                  ])
                })
              }
              if truthy(
                  @host.checked(() => {
                    then_value(
                      call(prop(url, "pathname"), "startsWith", [
                        v("/api/portfolio/invocation/"),
                      ]),
                      () => v(same(prop(req, "method"), v("GET"))),
                    )
                  }),
                ) {
                let id : V = @host.checked(() => {
                  invoke(global_value("decodeURIComponent"), [
                    call(prop(url, "pathname"), "slice", [
                      prop(v("/api/portfolio/invocation/"), "length"),
                    ]),
                  ])
                })
                let job : V = lookup(prop(state.val, "jobs"), id)
                if truthy(
                    fallback(v(!truthy(job)), () => {
                      v(!same(prop(job, "status"), v("produced")))
                    }),
                  ) {
                  return @host.checked(() => {
                    invoke(send.val, [
                      res,
                      v(404),
                      obj([("error", v("No produced plan"))]),
                    ])
                  })
                }
                return {
                  let arguments : FixedArray[V] = [
                    res,
                    v(200),
                    wait(() => {
                      invoke(
                        prop(prop(api_bindings, "dependency_1"), "readFile"),
                        [
                          call(
                            prop(prop(api_bindings, "dependency_4"), "default"),
                            "join",
                            [
                              data.val,
                              v("runs"),
                              prop(job, "runId"),
                              v("runtime"),
                              v("capability-invocation.json"),
                            ],
                          ),
                          v("utf8"),
                        ],
                      )
                    }),
                    v("application/json; charset=utf-8"),
                  ]
                  @host.checked(() => invoke(send.val, arguments))
                }
              }
              if truthy(
                  then_value(
                    v(same(prop(url, "pathname"), v("/api/portfolio/plan"))),
                    () => v(same(prop(req, "method"), v("POST"))),
                  ),
                ) {
                let body : V = wait(() => read_body(req, undef()))
                if truthy(
                    @host.checked(() => {
                      v(
                        !same(
                          call(
                            call(
                              call(global_value("Object"), "keys", [body]),
                              "sort",
                              [],
                            ),
                            "join",
                            [v(",")],
                          ),
                          v("productId,requirementId"),
                        ),
                      )
                    }),
                  ) {
                  return @host.checked(() => {
                    invoke(send.val, [
                      res,
                      v(400),
                      obj([
                        (
                          "error",
                          v("Expected productId and requirementId only"),
                        ),
                      ]),
                    ])
                  })
                }
                let group_24811 : V = @host.checked(() => {
                  selected(prop(body, "productId"), prop(body, "requirementId"))
                })
                let product : V = prop(group_24811, "product")
                let row : V = prop(group_24811, "row")
                let source_digest : V = @host.checked(() => {
                  invoke(sha.val, [
                    call(global_value("JSON"), "stringify", [row]),
                  ])
                })
                let key : V = @host.checked(() => {
                  invoke(key_for.val, [
                    prop(product, "id"),
                    lookup(row, v("Requirement ID")),
                  ])
                })
                let mut job : V = lookup(prop(state.val, "jobs"), key)
                if truthy(
                    then_value(job, () => {
                      v(!same(prop(job, "sourceDigest"), source_digest))
                    }),
                  ) {
                  return @host.checked(() => {
                    invoke(send.val, [
                      res,
                      v(409),
                      obj([
                        (
                          "error",
                          v(
                            "Requirement changed; existing run is retained. Explicit version reconciliation is needed.",
                          ),
                        ),
                      ]),
                    ])
                  })
                }
                if truthy(
                    @host.checked(() => {
                      then_value(job, () => {
                        v(
                          !truthy(
                            call(
                              sequence([
                                v("queued"),
                                v("failed"),
                                v("cancelled"),
                                v("interrupted"),
                              ]),
                              "includes",
                              [prop(job, "status")],
                            ),
                          ),
                        )
                      })
                    }),
                  ) {
                  return @host.checked(() => {
                    invoke(send.val, [
                      res,
                      v(200),
                      obj([("job", job), ("duplicate", v(true))]),
                    ])
                  })
                }
                if truthy(prop(active.val, "size")) {
                  return @host.checked(() => {
                    invoke(send.val, [
                      res,
                      v(409),
                      obj([
                        (
                          "error",
                          v(
                            "Another local adapter run is active; wait or cancel it before starting a second build.",
                          ),
                        ),
                      ]),
                    ])
                  })
                }
                let retry_value : V = @host.checked(() => {
                  invoke(global_value("Boolean"), [job])
                })
                if truthy(v(!truthy(job))) {
                  let run_id : V = @host.checked(() => {
                    call(
                      call(
                        call(
                          invoke(
                            prop(
                              prop(api_bindings, "dependency_2"),
                              "createHash",
                            ),
                            [v("sha256")],
                          ),
                          "update",
                          [combine(key, source_digest)],
                        ),
                        "digest",
                        [v("hex")],
                      ),
                      "slice",
                      [v(0), v(20)],
                    )
                  })
                  @host.checked(() => {
                    job = obj([
                      ("id", key),
                      ("productId", prop(product, "id")),
                      ("requirementId", lookup(row, v("Requirement ID"))),
                      ("sourceDigest", source_digest),
                      ("runId", run_id),
                      ("status", v("queued")),
                      ("artifactRef", v("")),
                      ("message", v("")),
                      ("updatedAt", invoke(clean_time.val, [])),
                    ])
                    job
                  })
                  |> ignore
                  @host.checked(() => {
                    put(prop(state.val, "jobs"), string(key), job)
                  })
                  |> ignore
                  wait(() => save()) |> ignore
                }
                if truthy(
                    @host.checked(() => {
                      call(active.val, "has", [prop(job, "id")])
                    }),
                  ) {
                  return @host.checked(() => {
                    invoke(send.val, [
                      res,
                      v(200),
                      obj([("job", job), ("duplicate", v(true))]),
                    ])
                  })
                }
                wait(() => start(job, retry_value)) |> ignore
                return @host.checked(() => {
                  invoke(send.val, [
                    res,
                    v(202),
                    obj([("job", job), ("duplicate", v(false))]),
                  ])
                })
              }
              if truthy(
                  then_value(
                    v(same(prop(url, "pathname"), v("/api/portfolio/cancel"))),
                    () => v(same(prop(req, "method"), v("POST"))),
                  ),
                ) {
                let body : V = wait(() => read_body(req, undef()))
                let job : V = lookup(prop(state.val, "jobs"), prop(body, "id"))
                let child : V = @host.checked(() => {
                  call(active.val, "get", [prop(body, "id")])
                })
                if truthy(fallback(v(!truthy(job)), () => v(!truthy(child)))) {
                  return @host.checked(() => {
                    invoke(send.val, [
                      res,
                      v(409),
                      obj([("error", v("No running job with this ID"))]),
                    ])
                  })
                }
                @host.checked(() => put(job, "status", v("cancelled")))
                |> ignore
                @host.checked(() => {
                  put(
                    job,
                    "message",
                    v(
                      "Local adapter process cancelled. Retry resumes the same attempt, reconciling durable intent when present.",
                    ),
                  )
                })
                |> ignore
                @host.checked(() => {
                  put(job, "updatedAt", invoke(clean_time.val, []))
                })
                |> ignore
                wait(() => save()) |> ignore
                let attempted = wrap_async(() => {
                  @host.checked(() => {
                    call(global_value("process"), "kill", [
                      v(-number(prop(child, "pid"))),
                      v("SIGTERM"),
                    ])
                  })
                  |> ignore
                  fallthrough
                })
                match attempted {
                  Ok(value) => if !same(value, fallthrough) { return value }
                  Err(thrown) => {
                    ignore(thrown)
                    @host.checked(() => call(child, "kill", [v("SIGTERM")]))
                    |> ignore
                  }
                }
                return @host.checked(() => {
                  invoke(send.val, [res, v(200), obj([("job", job)])])
                })
              }
              if truthy(
                  @host.checked(() => {
                    then_value(
                      call(prop(url, "pathname"), "startsWith", [
                        v("/api/portfolio/artifact/"),
                      ]),
                      () => v(same(prop(req, "method"), v("GET"))),
                    )
                  }),
                ) {
                let id : V = @host.checked(() => {
                  invoke(global_value("decodeURIComponent"), [
                    call(prop(url, "pathname"), "slice", [
                      prop(v("/api/portfolio/artifact/"), "length"),
                    ]),
                  ])
                })
                let job : V = lookup(prop(state.val, "jobs"), id)
                if truthy(
                    fallback(
                      fallback(v(!truthy(job)), () => {
                        v(!same(prop(job, "status"), v("produced")))
                      }),
                      () => v(!truthy(prop(job, "artifactRef"))),
                    ),
                  ) {
                  return @host.checked(() => {
                    invoke(send.val, [
                      res,
                      v(404),
                      obj([("error", v("No produced artifact"))]),
                    ])
                  })
                }
                let target : V = @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [
                      data.val,
                      v("runs"),
                      prop(job, "runId"),
                      prop(job, "artifactRef"),
                    ],
                  )
                })
                return {
                  let arguments : FixedArray[V] = [
                    res,
                    v(200),
                    wait(() => {
                      invoke(
                        prop(prop(api_bindings, "dependency_1"), "readFile"),
                        [target, v("utf8")],
                      )
                    }),
                    v("application/json; charset=utf-8"),
                  ]
                  @host.checked(() => invoke(send.val, arguments))
                }
              }
              if truthy(v(!same(prop(req, "method"), v("GET")))) {
                return @host.checked(() => {
                  invoke(send.val, [
                    res,
                    v(405),
                    obj([("error", v("Unsupported method"))]),
                  ])
                })
              }
              let mut pathname : V = @host.checked(() => {
                invoke(global_value("decodeURIComponent"), [
                  prop(url, "pathname"),
                ])
              })
              if truthy(v(same(pathname, v("/")))) {
                @host.checked(() => {
                  pathname = v("/index.html")
                  pathname
                })
                |> ignore
              }
              if truthy(
                  @host.checked(() => {
                    fallback(
                      v(
                        !truthy(
                          call(
                            make(global_value("RegExp"), [
                              v("^\\/[A-Za-z0-9_./-]+$"),
                              v(""),
                            ]),
                            "test",
                            [pathname],
                          ),
                        ),
                      ),
                      () => call(pathname, "includes", [v("..")]),
                    )
                  }),
                ) {
                return @host.checked(() => {
                  invoke(send.val, [
                    res,
                    v(400),
                    obj([("error", v("Invalid static path"))]),
                  ])
                })
              }
              let target : V = @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [dist.val, pathname],
                )
              })
              let type_value : V = @host.checked(() => {
                if truthy(call(pathname, "endsWith", [v(".js")])) {
                  v("text/javascript; charset=utf-8")
                } else if truthy(call(pathname, "endsWith", [v(".css")])) {
                  v("text/css; charset=utf-8")
                } else if truthy(call(pathname, "endsWith", [v(".json")])) {
                  v("application/json; charset=utf-8")
                } else if truthy(call(pathname, "endsWith", [v(".svg")])) {
                  v("image/svg+xml")
                } else {
                  v("text/html; charset=utf-8")
                }
              })
              return {
                let arguments : FixedArray[V] = [
                  res,
                  v(200),
                  wait(() => {
                    invoke(
                      prop(prop(api_bindings, "dependency_1"), "readFile"),
                      [target, v("utf8")],
                    )
                  }),
                  type_value,
                ]
                @host.checked(() => invoke(send.val, arguments))
              }
            })
            match attempted {
              Ok(value) => return value
              Err(thrown) => {
                let error_value = thrown
                return @host.checked(() => {
                  invoke(send.val, [
                    res,
                    if truthy(v(same(prop(error_value, "code"), v("ENOENT")))) {
                      v(404)
                    } else {
                      v(400)
                    },
                    obj([("error", prop(error_value, "message"))]),
                  ])
                })
              }
            }
          })
        }),
      ],
    )
    @host.checked(() => {
      call(server.val, "listen", [
        port.val,
        v("127.0.0.1"),
        v(fn() -> V {
          return call(global_value("console"), "log", [
            v(
              "MoonProj portfolio: http://127.0.0.1:" +
              string(port.val) +
              "/ (data: " +
              string(data.val) +
              ")",
            ),
          ])
        }),
      ])
    })
    |> ignore
    @host.checked(() => {
      call(global_value("process"), "once", [v("SIGINT"), v(shutdown)])
    })
    |> ignore
    @host.checked(() => {
      call(global_value("process"), "once", [v("SIGTERM"), v(shutdown)])
    })
    |> ignore
    obj([])
  })
}
