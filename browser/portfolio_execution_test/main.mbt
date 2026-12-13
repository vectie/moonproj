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
  string,
  obj,
  merge,
  sequence,
}

///|
let api_bindings : V = obj([])

///|
let requirement : Ref[V] = Ref(undef())

///|
let job : Ref[V] = Ref(undef())

///|
let plan_text : Ref[V] = Ref(undef())

///|
let make_value : Ref[V] = Ref(undef())

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  requirement.val = obj([
    ("Requirement ID", v("MOONPROJ-N01")),
    ("Requirement statement", v("Deliver a working feature")),
    ("Acceptance criteria", v("A focused native test passes")),
  ])
  job.val = obj([
    ("runId", v("0123456789abcdef0123")),
    ("productId", v("moonproj")),
    ("requirementId", v("MOONPROJ-N01")),
    (
      "sourceDigest",
      v(
        "sha256:" +
        string(
          call(
            call(
              invoke(prop(prop(api_bindings, "dependency_2"), "createHash"), [
                v("sha256"),
              ]),
              "update",
              [call(global_value("JSON"), "stringify", [requirement.val])],
            ),
            "digest",
            [v("hex")],
          ),
        ),
      ),
    ),
    ("status", v("produced")),
    (
      "artifactRef",
      v(".moonsuite/products/moonproj/adapter-attempts/one/plan.json"),
    ),
  ])
  plan_text.val = call(global_value("JSON"), "stringify", [
    obj([
      ("contract_id", v("moonproj.project-plan-artifact.v1")),
      ("workflow", obj([("status", v("pending_review"))])),
      ("tasks", sequence([obj([("task_id", v("work-moonproj-n01"))])])),
    ]),
  ])
  make_value.val = v(fn() -> V {
    return invoke(
      prop(prop(api_bindings, "dependency_3"), "createExecutionHandoff"),
      [
        obj([
          ("job", job.val),
          ("planText", plan_text.val),
          ("requirement", requirement.val),
          ("workspaceRoot", v("/tmp/disposable-moonproj")),
          ("modelSelector", v("moongate/kimi-k3")),
          ("recordedAt", v("2026-10-01T00:00:00Z")),
        ]),
      ],
    )
  })
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "exact MoonClaw operation is bound into a MoonFlow work graph without default provider execution",
    ),
    v(fn() -> V {
      let handoff : V = invoke(make_value.val, [])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(prop(handoff, "graph"), "source_digest"),
        prop(handoff, "planDigest"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(lookup(prop(prop(handoff, "graph"), "items"), v(0)), "operation"),
        v("moonclaw/agent.goal.execute@0.1.5"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(prop(prop(handoff, "request"), "profile"), "model"),
        v("moongate/kimi-k3"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(
          lookup(prop(prop(handoff, "graph"), "items"), v(0)),
          "acceptance_criteria",
        ),
        sequence([v("A focused native test passes")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_3"), "createExecutionHandoff"),
            [
              obj([
                ("job", job.val),
                ("planText", plan_text.val),
                (
                  "requirement",
                  merge([
                    obj([]),
                    requirement.val,
                    obj([("Acceptance criteria", v("changed"))]),
                  ]),
                ),
                ("workspaceRoot", v("/tmp/copy")),
                ("modelSelector", v("moongate/kimi-k3")),
                ("recordedAt", v("2026-10-01T00:00:00Z")),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("source changed"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_3"), "createExecutionHandoff"),
            [
              obj([
                ("job", job.val),
                ("planText", plan_text.val),
                ("requirement", requirement.val),
                ("workspaceRoot", v("/tmp/copy")),
                ("modelSelector", v("codex/gpt-5.6-sol")),
                ("recordedAt", v("2026-10-01T00:00:00Z")),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("MoonGate model"), v("")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v("named plan review binds the exact artifact and source before handoff"),
    v(fn() -> V {
      let handoff : V = invoke(make_value.val, [])
      let review : V = obj([
        ("contract_id", v("moonproj.portfolio-plan-review.v1")),
        ("decision", v("approved")),
        ("run_id", prop(job.val, "runId")),
        ("plan_digest", prop(handoff, "planDigest")),
        ("source_digest", prop(job.val, "sourceDigest")),
        ("reviewer_id", v("founder")),
        ("reviewed_at", v("2026-10-01T00:01:00Z")),
      ])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          invoke(prop(prop(api_bindings, "dependency_3"), "verifyPlanReview"), [
            obj([("review", review), ("handoff", handoff), ("job", job.val)]),
          ]),
          "reviewerId",
        ),
        v("founder"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_3"), "verifyPlanReview"),
            [
              obj([
                (
                  "review",
                  merge([
                    obj([]),
                    review,
                    obj([
                      (
                        "plan_digest",
                        v("sha256:" + string(call(v("0"), "repeat", [v(64)]))),
                      ),
                    ]),
                  ]),
                ),
                ("handoff", handoff),
                ("job", job.val),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("exact plan"), v("")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "prepared attempt identity is required and provider calls remain forbidden by default",
    ),
    v(fn() -> V {
      let handoff : V = invoke(make_value.val, [])
      let prepared_request : V = obj([
        ("run_id", prop(prop(handoff, "identity"), "runId")),
        ("work_item_id", prop(prop(handoff, "identity"), "workItemId")),
        ("declaration_id", prop(prop(handoff, "identity"), "declarationId")),
        (
          "operation",
          prop(lookup(prop(prop(handoff, "graph"), "items"), v(0)), "operation"),
        ),
        ("product_id", v("moonclaw")),
        (
          "input_contracts",
          prop(
            lookup(prop(prop(handoff, "graph"), "items"), v(0)),
            "input_contracts",
          ),
        ),
        (
          "output_contracts",
          prop(
            lookup(prop(prop(handoff, "graph"), "items"), v(0)),
            "output_contracts",
          ),
        ),
        ("attempt_id", v("attempt-1")),
        ("idempotency_key", v("key-1")),
        ("input_digest", v("sha256:" + string(call(v("0"), "repeat", [v(64)])))),
      ])
      let invocation : V = invoke(
        prop(prop(api_bindings, "dependency_3"), "createCapabilityInvocation"),
        [
          obj([
            ("handoff", handoff),
            ("preparedRequest", prepared_request),
            ("adapterId", v("moonclaw-agent-goal-v1")),
            ("recordedAt", v("2026-10-01T00:02:00Z")),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(prop(invocation, "config"), "provider_calls_forbidden"),
        v(true),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(prop(invocation, "request"), "idempotency_key"),
        v("key-1"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(
              prop(api_bindings, "dependency_3"),
              "createCapabilityInvocation",
            ),
            [
              obj([
                ("handoff", handoff),
                (
                  "preparedRequest",
                  merge([
                    obj([]),
                    prepared_request,
                    obj([("run_id", v("other"))]),
                  ]),
                ),
                ("adapterId", v("moonclaw-agent-goal-v1")),
                ("recordedAt", v("2026-10-01T00:02:00Z")),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("does not match"), v("")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "actual MoonFlow result and independent review correlate only to original plan",
    ),
    v(fn() -> V {
      let handoff : V = invoke(make_value.val, [])
      let item : V = merge([
        obj([]),
        lookup(prop(prop(handoff, "graph"), "items"), v(0)),
        obj([
          ("status", v("accepted")),
          ("attempt_status", v("succeeded")),
          ("active_attempt_id", v("attempt-1")),
          ("request_id", v("request-1")),
          ("result_id", v("result-1")),
          (
            "output_digest",
            v("sha256:" + string(call(v("2"), "repeat", [v(64)]))),
          ),
          ("artifacts", sequence([v("results/receipt.json")])),
          ("acceptance_review_id", v("review-1")),
          ("acceptance_review_artifact", v("reviews/result.json")),
          ("acceptance_reviewer_id", v("founder")),
        ]),
      ])
      let projection : V = obj([
        ("protocol", v("moonflow.run-projection.v3")),
        ("run_id", prop(prop(handoff, "identity"), "runId")),
        ("book_id", v("moonproj-portfolio")),
        ("source_digest", prop(handoff, "planDigest")),
        ("items", sequence([item])),
      ])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          invoke(prop(prop(api_bindings, "dependency_3"), "projectExecution"), [
            handoff, projection,
          ]),
          "accepted",
        ),
        v(true),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          invoke(prop(prop(api_bindings, "dependency_3"), "projectExecution"), [
            handoff,
            merge([
              obj([]),
              projection,
              obj([
                (
                  "items",
                  sequence([
                    merge([obj([]), item, obj([("status", v("review"))])]),
                  ]),
                ),
              ]),
            ]),
          ]),
          "accepted",
        ),
        v(false),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_3"), "projectExecution"),
            [
              handoff,
              merge([
                obj([]),
                projection,
                obj([
                  (
                    "source_digest",
                    v("sha256:" + string(call(v("3"), "repeat", [v(64)]))),
                  ),
                ]),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("exact plan"), v("")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  obj([])
}
