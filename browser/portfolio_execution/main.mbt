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
  lookup,
  truthy,
  string,
  same,
  obj,
  merge,
  sequence,
  fallback,
  then_value,
  default_value,
  optional_method,
  optional_lookup,
  type_name,
  scalar,
  throw_value,
}

///|
let api_bindings : V = obj([])

///|
let k_operation : Ref[V] = Ref(undef())

///|
let k_input : Ref[V] = Ref(undef())

///|
let k_output : Ref[V] = Ref(undef())

///|
let digest : Ref[V] = Ref(undef())

///|
let identifier : Ref[V] = Ref(undef())

///|
fn execution_identity(job : V) -> V {
  if truthy(
      fallback(
        fallback(v(!truthy(invoke(identifier.val, [prop(job, "runId")]))), () => {
          v(!truthy(invoke(identifier.val, [prop(job, "productId")])))
        }),
        () => v(!truthy(invoke(identifier.val, [prop(job, "requirementId")]))),
      ),
    ) {
    return throw_value(
      invoke(global_value("Error"), [v("Invalid portfolio execution identity")]),
    )
  }
  return obj([
    ("runId", v("execution-" + string(prop(job, "runId")))),
    (
      "workItemId",
      v("code-" + string(call(prop(job, "requirementId"), "toLowerCase", []))),
    ),
    ("declarationId", v("approved-plan-" + string(prop(job, "runId")))),
    ("sessionId", v("portfolio-" + string(prop(job, "runId")))),
    ("goalId", v("goal-" + string(prop(job, "runId")))),
  ])
}

///|
fn create_execution_handoff(arg_0 : V) -> V {
  let group_899 : V = arg_0
  let job : V = prop(group_899, "job")
  let plan_text : V = prop(group_899, "planText")
  let requirement : V = prop(group_899, "requirement")
  let workspace_root : V = prop(group_899, "workspaceRoot")
  let model_selector : V = prop(group_899, "modelSelector")
  let recorded_at : V = prop(group_899, "recordedAt")
  if truthy(
      fallback(v(!same(prop(job, "status"), v("produced"))), () => {
        v(!truthy(prop(job, "artifactRef")))
      }),
    ) {
    return throw_value(
      invoke(global_value("Error"), [v("A produced plan is required")]),
    )
  }
  if truthy(
      v(
        !same(
          prop(job, "sourceDigest"),
          invoke(digest.val, [
            call(global_value("JSON"), "stringify", [requirement]),
          ]),
        ),
      ),
    ) {
    return throw_value(
      invoke(global_value("Error"), [
        v("Selected requirement source changed since the plan attempt"),
      ]),
    )
  }
  if truthy(
      fallback(
        fallback(
          v(
            !truthy(
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "isAbsolute",
                [workspace_root],
              ),
            ),
          ),
          () => v(!truthy(recorded_at)),
        ),
        () => {
          call(global_value("Number"), "isNaN", [
            call(global_value("Date"), "parse", [recorded_at]),
          ])
        },
      ),
    ) {
    return throw_value(
      invoke(global_value("Error"), [
        v("A configured absolute work root and time are required"),
      ]),
    )
  }
  if truthy(
      fallback(
        fallback(v(!same(v(type_name(model_selector)), v("string"))), () => {
          v(
            !truthy(
              call(
                make(global_value("RegExp"), [
                  v("^moongate\\/[a-z0-9][a-z0-9._/-]*$"),
                  v("i"),
                ]),
                "test",
                [model_selector],
              ),
            ),
          )
        }),
        () => v(scalar(model_selector, "length") > 256.0),
      ),
    ) {
    return throw_value(
      invoke(global_value("Error"), [
        v("An explicit MoonGate model is required"),
      ]),
    )
  }
  let plan : V = call(global_value("JSON"), "parse", [plan_text])
  if truthy(
      fallback(
        v(
          !same(
            prop(plan, "contract_id"),
            v("moonproj.project-plan-artifact.v1"),
          ),
        ),
        () => {
          v(!same(opt(prop(plan, "workflow"), "status"), v("pending_review")))
        },
      ),
    ) {
    return throw_value(
      invoke(global_value("Error"), [v("Unexpected plan artifact")]),
    )
  }
  let acceptance : V = call(
    invoke(global_value("String"), [
      fallback(lookup(requirement, v("Acceptance criteria")), () => v("")),
    ]),
    "trim",
    [],
  )
  if truthy(
      fallback(v(!truthy(acceptance)), () => {
        v(
          !truthy(
            optional_method(prop(plan, "tasks"), "some", [
              v(fn(task : V) -> V {
                return v(
                  same(
                    prop(task, "task_id"),
                    v(
                      "work-" +
                      string(
                        call(prop(job, "requirementId"), "toLowerCase", []),
                      ),
                    ),
                  ),
                )
              }),
            ]),
          ),
        )
      }),
    ) {
    return throw_value(
      invoke(global_value("Error"), [
        v("Plan does not bind the selected requirement"),
      ]),
    )
  }
  let id : V = execution_identity(job)
  let plan_digest : V = invoke(digest.val, [plan_text])
  let request : V = obj([
    ("contract_id", v("moonclaw.agent-goal-execution-request.v1")),
    ("session_id", prop(id, "sessionId")),
    ("goal_id", prop(id, "goalId")),
    ("workspace_root", workspace_root),
    (
      "objective",
      v(
        "Implement " +
        string(lookup(requirement, v("Requirement ID"))) +
        ": " +
        string(lookup(requirement, v("Requirement statement"))) +
        ". Preserve the repository's existing work. Cite the approved MoonProj plan digest " +
        string(plan_digest) +
        " in the result.",
      ),
    ),
    (
      "criteria",
      sequence([
        obj([("id", v("requirement")), ("criterion", acceptance)]),
        obj([
          ("id", v("verification")),
          (
            "criterion",
            v(
              "Provide exact changed paths and command or test receipts for the implementation.",
            ),
          ),
        ]),
      ]),
    ),
    ("role", v("mooncode")),
    (
      "profile",
      obj([
        ("model", model_selector),
        (
          "instructions",
          sequence([
            v(
              "Work only inside the approved sandbox workspace. MoonDesk human edits may interleave in this same session and workspace: re-read the current file before editing, stop on a revision conflict, and resume from the durable checkpoint. Do not promote changes without named review.",
            ),
          ]),
        ),
        ("web_search", v(false)),
      ]),
    ),
    ("config", obj([("planner_max_steps", v(8)), ("max_turns", v(1))])),
  ])
  let graph : V = obj([
    ("contract_id", v("moonsuite.work-model.v1")),
    ("graph_id", prop(id, "runId")),
    ("book_id", v("moonproj-portfolio")),
    ("declaration_revision", v("plan-" + string(prop(job, "runId")))),
    ("source_digest", plan_digest),
    (
      "items",
      sequence([
        obj([
          ("work_item_id", prop(id, "workItemId")),
          ("declaration_id", prop(id, "declarationId")),
          ("product_id", v("moonclaw")),
          ("requested_authority", v("workspace-mutation")),
          ("acceptance_criteria", sequence([acceptance])),
          ("operation", k_operation.val),
          ("input_contracts", sequence([k_input.val])),
          ("output_contracts", sequence([k_output.val])),
          ("required_claim", v("digital-artifact")),
          (
            "input_artifacts",
            sequence([v("inputs/agent-goal-execution-request.json")]),
          ),
          ("timeout_ms", v(120000)),
          ("depends_on", sequence([])),
        ]),
      ]),
    ),
    ("recorded_at", recorded_at),
  ])
  return obj([
    ("identity", id),
    ("planDigest", plan_digest),
    ("request", request),
    ("graph", graph),
  ])
}

///|
fn create_capability_invocation(arg_0 : V) -> V {
  let group_3871 : V = arg_0
  let handoff : V = prop(group_3871, "handoff")
  let prepared_request : V = prop(group_3871, "preparedRequest")
  let adapter_id : V = prop(group_3871, "adapterId")
  let recorded_at : V = prop(group_3871, "recordedAt")
  let allow_provider_calls : V = default_value(
    prop(group_3871, "allowProviderCalls"),
    () => v(false),
  )
  let group_3962 : V = handoff
  let identity : V = prop(group_3962, "identity")
  let graph : V = prop(group_3962, "graph")
  let request : V = prop(group_3962, "request")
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
                            v(!truthy(invoke(identifier.val, [adapter_id]))),
                            () => v(!truthy(prepared_request)),
                          ),
                          () => {
                            v(
                              !same(
                                prop(prepared_request, "run_id"),
                                prop(identity, "runId"),
                              ),
                            )
                          },
                        ),
                        () => {
                          v(
                            !same(
                              prop(prepared_request, "work_item_id"),
                              prop(identity, "workItemId"),
                            ),
                          )
                        },
                      ),
                      () => {
                        v(
                          !same(
                            prop(prepared_request, "declaration_id"),
                            prop(identity, "declarationId"),
                          ),
                        )
                      },
                    ),
                    () => {
                      v(
                        !same(
                          prop(prepared_request, "operation"),
                          k_operation.val,
                        ),
                      )
                    },
                  ),
                  () => {
                    v(
                      !same(prop(prepared_request, "product_id"), v("moonclaw")),
                    )
                  },
                ),
                () => {
                  v(
                    !same(
                      optional_lookup(
                        prop(prepared_request, "input_contracts"),
                        v(0),
                      ),
                      k_input.val,
                    ),
                  )
                },
              ),
              () => {
                v(
                  !same(
                    optional_lookup(
                      prop(prepared_request, "output_contracts"),
                      v(0),
                    ),
                    k_output.val,
                  ),
                )
              },
            ),
            () => v(!truthy(prop(prepared_request, "attempt_id"))),
          ),
          () => v(!truthy(prop(prepared_request, "idempotency_key"))),
        ),
        () => {
          v(
            !truthy(
              call(
                make(global_value("RegExp"), [v("^sha256:[0-9a-f]{64}$"), v("")]),
                "test",
                [prop(prepared_request, "input_digest")],
              ),
            ),
          )
        },
      ),
    ) {
    return throw_value(
      invoke(global_value("Error"), [
        v("MoonFlow prepared request does not match the approved plan handoff"),
      ]),
    )
  }
  if truthy(v(!same(prop(graph, "source_digest"), prop(handoff, "planDigest")))) {
    return throw_value(
      invoke(global_value("Error"), [v("Plan digest changed")]),
    )
  }
  return obj([
    ("contract_id", v("moonclaw.capability-invocation.v1")),
    ("adapter_id", adapter_id),
    ("evaluated_at", recorded_at),
    ("recorded_at", recorded_at),
    ("attempt", v(1)),
    ("request", prepared_request),
    (
      "config",
      obj([
        ("adapter_mode", v("installed-pack")),
        ("provider_calls_forbidden", v(!truthy(allow_provider_calls))),
      ]),
    ),
    ("input", request),
  ])
}

///|
fn verify_plan_review(arg_0 : V) -> V {
  let group_5044 : V = arg_0
  let review : V = prop(group_5044, "review")
  let handoff : V = prop(group_5044, "handoff")
  let job : V = prop(group_5044, "job")
  if truthy(
      fallback(
        fallback(
          fallback(
            fallback(
              fallback(
                fallback(
                  fallback(
                    v(
                      !same(
                        opt(review, "contract_id"),
                        v("moonproj.portfolio-plan-review.v1"),
                      ),
                    ),
                    () => v(!same(prop(review, "decision"), v("approved"))),
                  ),
                  () => v(!same(prop(review, "run_id"), prop(job, "runId"))),
                ),
                () => {
                  v(
                    !same(
                      prop(review, "plan_digest"),
                      prop(handoff, "planDigest"),
                    ),
                  )
                },
              ),
              () => {
                v(
                  !same(
                    prop(review, "source_digest"),
                    prop(job, "sourceDigest"),
                  ),
                )
              },
            ),
            () => {
              v(!truthy(invoke(identifier.val, [prop(review, "reviewer_id")])))
            },
          ),
          () => v(!truthy(prop(review, "reviewed_at"))),
        ),
        () => {
          call(global_value("Number"), "isNaN", [
            call(global_value("Date"), "parse", [prop(review, "reviewed_at")]),
          ])
        },
      ),
    ) {
    return throw_value(
      invoke(global_value("Error"), [
        v("A named review of this exact plan and source is required"),
      ]),
    )
  }
  return obj([
    ("reviewerId", prop(review, "reviewer_id")),
    ("reviewedAt", prop(review, "reviewed_at")),
    ("planDigest", prop(handoff, "planDigest")),
  ])
}

///|
fn project_execution(handoff : V, projection : V) -> V {
  let id : V = prop(handoff, "identity")
  if truthy(
      fallback(
        fallback(
          fallback(
            v(
              !same(
                prop(projection, "protocol"),
                v("moonflow.run-projection.v3"),
              ),
            ),
            () => v(!same(prop(projection, "run_id"), prop(id, "runId"))),
          ),
          () => v(!same(prop(projection, "book_id"), v("moonproj-portfolio"))),
        ),
        () => {
          v(
            !same(
              prop(projection, "source_digest"),
              prop(handoff, "planDigest"),
            ),
          )
        },
      ),
    ) {
    return throw_value(
      invoke(global_value("Error"), [
        v("MoonFlow projection is not bound to this exact plan"),
      ]),
    )
  }
  let item : V = optional_method(prop(projection, "items"), "find", [
    v(fn(value : V) -> V {
      return v(same(prop(value, "work_item_id"), prop(id, "workItemId")))
    }),
  ])
  if truthy(
      fallback(
        fallback(
          fallback(
            fallback(v(!truthy(item)), () => {
              v(!same(prop(item, "declaration_id"), prop(id, "declarationId")))
            }),
            () => v(!same(prop(item, "product_id"), v("moonclaw"))),
          ),
          () => v(!same(prop(item, "operation"), k_operation.val)),
        ),
        () => {
          v(
            !same(
              optional_lookup(prop(item, "acceptance_criteria"), v(0)),
              lookup(
                prop(
                  lookup(prop(prop(handoff, "graph"), "items"), v(0)),
                  "acceptance_criteria",
                ),
                v(0),
              ),
            ),
          )
        },
      ),
    ) {
    return throw_value(
      invoke(global_value("Error"), [v("MoonFlow work item identity changed")]),
    )
  }
  if truthy(
      then_value(prop(item, "result_id"), () => {
        fallback(
          fallback(
            fallback(v(!truthy(prop(item, "active_attempt_id"))), () => {
              v(!truthy(prop(item, "request_id")))
            }),
            () => {
              v(
                !truthy(
                  call(
                    make(global_value("RegExp"), [
                      v("^sha256:[0-9a-f]{64}$"),
                      v(""),
                    ]),
                    "test",
                    [prop(item, "output_digest")],
                  ),
                ),
              )
            },
          ),
          () => {
            v(
              !truthy(
                call(global_value("Array"), "isArray", [prop(item, "artifacts")]),
              ),
            )
          },
        )
      }),
    ) {
    return throw_value(
      invoke(global_value("Error"), [
        v("MoonFlow result evidence is incomplete"),
      ]),
    )
  }
  if truthy(
      then_value(v(same(prop(item, "status"), v("accepted"))), () => {
        fallback(
          fallback(
            fallback(
              fallback(v(!truthy(prop(item, "result_id"))), () => {
                v(!same(prop(item, "attempt_status"), v("succeeded")))
              }),
              () => v(!truthy(prop(item, "acceptance_review_id"))),
            ),
            () => v(!truthy(prop(item, "acceptance_review_artifact"))),
          ),
          () => v(!truthy(prop(item, "acceptance_reviewer_id"))),
        )
      }),
    ) {
    return throw_value(
      invoke(global_value("Error"), [
        v("MoonFlow acceptance lacks result or named review evidence"),
      ]),
    )
  }
  return obj([
    ("runId", prop(id, "runId")),
    ("workItemId", prop(id, "workItemId")),
    ("sessionId", prop(id, "sessionId")),
    ("goalId", prop(id, "goalId")),
    ("status", prop(item, "status")),
    ("attemptStatus", prop(item, "attempt_status")),
    ("attemptId", fallback(prop(item, "active_attempt_id"), () => v(""))),
    ("requestId", fallback(prop(item, "request_id"), () => v(""))),
    ("resultId", fallback(prop(item, "result_id"), () => v(""))),
    ("outputDigest", fallback(prop(item, "output_digest"), () => v(""))),
    ("artifacts", fallback(prop(item, "artifacts"), () => sequence([]))),
    ("reviewId", fallback(prop(item, "acceptance_review_id"), () => v(""))),
    ("reviewerId", fallback(prop(item, "acceptance_reviewer_id"), () => v(""))),
    (
      "accepted",
      then_value(
        then_value(v(same(prop(item, "status"), v("accepted"))), () => {
          v(same(prop(item, "attempt_status"), v("succeeded")))
        }),
        () => {
          invoke(global_value("Boolean"), [
            then_value(prop(item, "acceptance_review_id"), () => {
              prop(item, "acceptance_reviewer_id")
            }),
          ])
        },
      ),
    ),
    (
      "blocked",
      fallback(
        fallback(prop(item, "blocker"), () => prop(item, "error_kind")),
        () => v(""),
      ),
    ),
  ])
}

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  @host.set_thrower(prop(bindings, "throwValue"))
  k_operation.val = v("moonclaw/agent.goal.execute@0.1.5")
  k_input.val = v("moonclaw/agent-goal-execution-request@1.0.0")
  k_output.val = v("moonclaw/agent-goal-execution-receipt@1.0.0")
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
  identifier.val = v(fn(value : V) -> V {
    return then_value(v(same(v(type_name(value)), v("string"))), () => {
      call(
        make(global_value("RegExp"), [v("^[A-Za-z0-9._-]{1,128}$"), v("")]),
        "test",
        [value],
      )
    })
  })
  obj([
    ("executionIdentity", v(execution_identity)),
    ("createExecutionHandoff", v(create_execution_handoff)),
    ("createCapabilityInvocation", v(create_capability_invocation)),
    ("verifyPlanReview", v(verify_plan_review)),
    ("projectExecution", v(project_execution)),
  ])
}
