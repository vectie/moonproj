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
  without,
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
let now : Ref[V] = Ref(undef())

///|
let ids : Ref[V] = Ref(undef())

///|
let plan : Ref[V] = Ref(undef())

///|
let source_bytes : Ref[V] = Ref(undef())

///|
let options : Ref[V] = Ref(undef())

///|
let input : Ref[V] = Ref(undef())

///|
let propose : Ref[V] = Ref(undef())

///|
let body : Ref[V] = Ref(undef())

///|
fn fixture(run : V) -> V {
  promise(() => {
    let root : V = wait(() => {
      invoke(prop(prop(api_bindings, "dependency_2"), "mkdtemp"), [
        call(prop(prop(api_bindings, "dependency_4"), "default"), "join", [
          call(prop(prop(api_bindings, "dependency_3"), "default"), "tmpdir", []),
          v("moonproj-prerequisites-"),
        ]),
      ])
    })
    let mut time : V = now.val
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
                invoke(global_value("Error"), [v("No operator review")]),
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
        ("now", v(fn() -> V { return time })),
      ])
    })
    let api : V = @host.checked(() => {
      invoke(
        prop(prop(api_bindings, "dependency_7"), "createDeliverableHost"),
        [config],
      )
    })
    let attempted = wrap_async(() => {
      let value : V = merge([
        obj([]),
        options.val,
        obj([("workspaceRoot", root)]),
      ])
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
            ("config", config),
            (
              "tick",
              v(fn() -> V {
                ({
                  time = v("2026-10-14T00:00:00Z")
                  time
                })
                |> ignore
                undef()
              }),
            ),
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
let turn : Ref[V] = Ref(undef())

///|
let select_value : Ref[V] = Ref(undef())

///|
let fill : Ref[V] = Ref(undef())

///|
let local_fetch : Ref[V] = Ref(undef())

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  now.val = v("2026-10-13T00:00:00Z")
  ids.val = sequence([v("research"), v("draft"), v("review"), v("facts")])
  plan.val = obj([
    ("contract_id", v("moonproj.project-plan-artifact.v1")),
    ("project", obj([("project_id", v("prerequisite-revision"))])),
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
        obj([("owner_id", v("a")), ("display_name", v("Ari"))]),
        obj([("owner_id", v("b")), ("display_name", v("Bo"))]),
      ]),
    ),
    (
      "tasks",
      call(ids.val, "map", [
        v(fn(task_id : V, index : V) -> V {
          return obj([
            ("task_id", task_id),
            (
              "name",
              if truthy(v(number(index) < 2.0)) {
                v("Same display name")
              } else {
                task_id
              },
            ),
            (
              "owner_id",
              if truthy(v(number(index).mod(2.0))) {
                v("b")
              } else {
                v("a")
              },
            ),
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
            ("acceptance_gate_ids", sequence([task_id])),
          ])
        }),
      ]),
    ),
    (
      "acceptance_gates",
      call(ids.val, "map", [
        v(fn(id : V) -> V {
          return obj([
            ("gate_id", id),
            ("scope_type", v("task")),
            ("scope_id", id),
            ("criteria", sequence([combine(v("Verify "), id)])),
            ("required_evidence", sequence([combine(v("Result "), id)])),
          ])
        }),
      ]),
    ),
  ])
  source_bytes.val = call(global_value("Buffer"), "from", [
    v("﻿Original source\r\nExact bytes.\r\n"),
  ])
  options.val = obj([
    (
      "planText",
      invoke(prop(prop(api_bindings, "dependency_5"), "json"), [plan.val]),
    ),
    ("outcome", v("Source-backed delegated brief")),
    ("workspaceRoot", v("/tmp/fixture")),
    ("modelSelector", v("moongate/model")),
    ("artifactRoot", v("/tmp/fixture/data/deliverables")),
    ("recordedAt", now.val),
    (
      "evidenceFiles",
      sequence([
        obj([
          ("name", v("facts.md")),
          ("content_base64", call(source_bytes.val, "toString", [v("base64")])),
          ("task_ids", sequence([v("facts"), v("draft")])),
        ]),
      ]),
    ),
  ])
  input.val = v(fn(handoff : V) -> V {
    return obj([
      ("handoff", handoff),
      ("executionDigest", prop(handoff, "execution_digest")),
      ("taskId", v("draft")),
      ("dependencies", sequence([v("facts")])),
      ("reason", v("Use the independently checked facts")),
      ("recordedAt", now.val),
    ])
  })
  propose.val = v(fn(handoff : V, arg_1 : V) -> V {
    let changes : V = default_value(arg_1, () => obj([]))
    return invoke(
      prop(prop(api_bindings, "dependency_5"), "proposeDependencyRevision"),
      [
        merge([obj([]), invoke(input.val, [handoff]), obj([]), changes, obj([])]),
      ],
    )
  })
  body.val = v(fn(board : V) -> V {
    return obj([
      ("id", prop(board, "id")),
      ("executionDigest", prop(board, "execution_digest")),
      ("taskId", v("draft")),
      ("dependencies", sequence([v("facts")])),
      ("reason", v("Use the independently checked facts")),
    ])
  })
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "prerequisite revision changes real Flow edges and Claw scope, preserves original/gates/sources and invalidates review",
    ),
    v(fn() -> V {
      let original : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "compileDeliverable"),
        [options.val],
      )
      let before : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "json"),
        [original],
      )
      let child : V = invoke(propose.val, [original])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        invoke(prop(prop(api_bindings, "dependency_5"), "json"), [original]),
        before,
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "notEqual", [
        prop(child, "id"),
        prop(original, "id"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "notEqual", [
        prop(child, "execution_digest"),
        prop(original, "execution_digest"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        call(prop(prop(child, "graph"), "items"), "map", [
          v(fn(item : V) -> V { return prop(item, "depends_on") }),
        ]),
        sequence([
          sequence([]),
          sequence([v("facts")]),
          sequence([v("draft")]),
          sequence([]),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        call(prop(prop(child, "source"), "tasks"), "map", [
          v(fn(arg_0 : V) -> V {
            let group_2988 : V = arg_0
            let _dependencies : V = prop(group_2988, "dependencies")
            let task : V = without(group_2988, ["dependencies"])
            return task
          }),
        ]),
        call(prop(prop(original, "source"), "tasks"), "map", [
          v(fn(arg_0 : V) -> V {
            let group_3052 : V = arg_0
            let _dependencies : V = prop(group_3052, "dependencies")
            let task : V = without(group_3052, ["dependencies"])
            return task
          }),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(prop(child, "source"), "local_evidence"),
        prop(prop(original, "source"), "local_evidence"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(prop(child, "source"), "plan_digest"),
        prop(prop(original, "source"), "plan_digest"),
      ])
      |> ignore
      let change : V = lookup(
        prop(prop(child, "source"), "dependency_revisions"),
        v(0),
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(change, "previous_dependencies"),
        sequence([v("research")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(change, "next_dependencies"),
        sequence([v("facts")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(change, "added_dependencies"),
        sequence([v("facts")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(change, "removed_dependencies"),
        sequence([v("research")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(change, "affected_task_ids"),
        sequence([v("draft"), v("review")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(change, "parent_execution_digest"),
        prop(original, "execution_digest"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(change, "parent_id"),
        prop(original, "id"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        call(
          prop(
            prop(
              lookup(prop(child, "requests"), v("inputs/draft.json")),
              "profile",
            ),
            "instructions",
          ),
          "join",
          [v("\n")],
        ),
        make(global_value("RegExp"), [v("Current task prerequisites"), v("")]),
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
                ("execution_digest", prop(original, "execution_digest")),
                ("reviewer_id", v("operator")),
                ("reviewed_at", now.val),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("exact named"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          invoke(propose.val, [
            original,
            obj([("recordedAt", v("2026-10-14T00:00:00Z"))]),
          ]),
          "id",
        ),
        prop(child, "id"),
      ])
      |> ignore
      let brief : V = invoke(
        prop(prop(api_bindings, "dependency_6"), "delegationBrief"),
        [
          obj([
            ("handoff", child),
            ("ownerId", v("b")),
            ("executionDigest", prop(child, "execution_digest")),
            ("includeSourceText", v(false)),
            (
              "evidenceBytes",
              make(global_value("Map"), [
                sequence([
                  sequence([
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
                    source_bytes.val,
                  ]),
                ]),
              ]),
            ),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        prop(brief, "text"),
        make(global_value("RegExp"), [v("Prerequisite revision context"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        prop(brief, "text"),
        make(global_value("RegExp"), [
          v("Use the independently checked facts"),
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
      "add/remove/canonical order, retained history and owner/capacity/specialist composition",
    ),
    v(fn() -> V {
      let parent : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "compileDeliverable"),
        [options.val],
      )
      let child : V = invoke(propose.val, [
        parent,
        obj([("dependencies", sequence([v("facts"), v("research")]))]),
      ])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(lookup(prop(prop(child, "source"), "tasks"), v(1)), "dependencies"),
        sequence([v("research"), v("facts")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          invoke(propose.val, [
            parent,
            obj([("dependencies", sequence([v("research"), v("facts")]))]),
          ]),
          "id",
        ),
        prop(child, "id"),
      ])
      |> ignore
      let independent : V = invoke(propose.val, [
        child,
        obj([
          ("dependencies", sequence([])),
          ("reason", v("The draft uses only its assigned source file")),
        ]),
      ])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(
          lookup(prop(prop(independent, "source"), "tasks"), v(1)),
          "dependencies",
        ),
        sequence([]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          prop(prop(independent, "source"), "dependency_revisions"),
          "length",
        ),
        v(2),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          lookup(
            prop(prop(independent, "source"), "dependency_revisions"),
            v(1),
          ),
          "parent_id",
        ),
        prop(child, "id"),
      ])
      |> ignore
      let owner : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeOwnerHandoff"),
        [
          obj([
            ("handoff", child),
            ("taskId", v("draft")),
            ("ownerId", v("a")),
            ("reason", v("Owner available")),
            ("planText", prop(options.val, "planText")),
            ("recordedAt", now.val),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(prop(owner, "source"), "dependency_revisions"),
        prop(prop(child, "source"), "dependency_revisions"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          lookup(
            prop(
              prop(
                invoke(propose.val, [
                  owner,
                  obj([("dependencies", sequence([]))]),
                ]),
                "source",
              ),
              "tasks",
            ),
            v(1),
          ),
          "owner_id",
        ),
        v("a"),
      ])
      |> ignore
      let capacity : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeCapacity"),
        [
          obj([
            ("handoff", child),
            ("ownerLimits", obj([("a", v(1)), ("b", v(1))])),
            ("recordedAt", now.val),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(prop(capacity, "source"), "dependency_revisions"),
        prop(prop(child, "source"), "dependency_revisions"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
        call(
          prop(
            lookup(prop(prop(capacity, "source"), "tasks"), v(1)),
            "dependencies",
          ),
          "includes",
          [v("facts")],
        ),
      ])
      |> ignore
      let specialists : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeSpecialists"),
        [
          obj([
            ("handoff", child),
            ("taskId", v("draft")),
            (
              "specialists",
              call(sequence([v("one"), v("two")]), "map", [
                v(fn(task_id : V) -> V {
                  return obj([
                    ("task_id", task_id),
                    ("name", task_id),
                    ("owner_id", v("a")),
                    ("acceptance_criteria", sequence([v("Check it")])),
                    ("required_evidence", sequence([v("Notes")])),
                  ])
                }),
              ]),
            ),
            ("recordedAt", now.val),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(prop(specialists, "source"), "dependency_revisions"),
        prop(prop(child, "source"), "dependency_revisions"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
        call(
          prop(
            call(prop(prop(specialists, "source"), "tasks"), "find", [
              v(fn(task : V) -> V {
                return v(same(prop(task, "task_id"), v("one")))
              }),
            ]),
            "dependencies",
          ),
          "includes",
          [v("facts")],
        ),
      ])
      |> ignore
      for scoped in entries(sequence([capacity, specialists])) {
        call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
          v(fn() -> V { return invoke(propose.val, [scoped]) }),
          make(global_value("RegExp"), [v("before capacity"), v("")]),
        ])
        |> ignore
      }
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "cycles/self/missing/duplicate/no-op/malformed/stale scope/reason reject without mutating parent",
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
      for
        change in entries(
          sequence([
            obj([("dependencies", sequence([v("review")]))]),
            obj([("dependencies", sequence([v("draft")]))]),
            obj([("dependencies", sequence([v("missing")]))]),
            obj([("dependencies", sequence([v("facts"), v("facts")]))]),
            obj([("dependencies", sequence([v("research")]))]),
            obj([("dependencies", absent)]),
            obj([("dependencies", v("facts"))]),
            obj([("dependencies", sequence([absent]))]),
            obj([("dependencies", sequence([v("__proto__")]))]),
            obj([("taskId", v("missing"))]),
            obj([("reason", v(""))]),
            obj([("reason", v(" "))]),
            obj([("reason", call(v("x"), "repeat", [v(4097)]))]),
            obj([("executionDigest", undef())]),
            obj([("executionDigest", v("sha256:stale"))]),
          ]),
        ) {
        call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
          v(fn() -> V { return invoke(propose.val, [parent, change]) }),
        ])
        |> ignore
        call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
          invoke(prop(prop(api_bindings, "dependency_5"), "json"), [parent]),
          before,
        ])
        |> ignore
      }
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(propose.val, [
            parent,
            obj([
              ("taskId", v("research")),
              ("dependencies", sequence([v("review")])),
            ]),
          ])
        }),
        make(global_value("RegExp"), [v("cycle"), v("")]),
      ])
      |> ignore
      let mut revision : V = parent
      for i = v(0); truthy(v(number(i) < 32.0)); i = v(number(i) + 1.0) {
        ({
          revision = invoke(propose.val, [
            revision,
            obj([
              (
                "dependencies",
                if truthy(v(number(i).mod(2.0))) {
                  sequence([v("research")])
                } else {
                  sequence([v("facts")])
                },
              ),
            ]),
          ])
          revision
        })
        |> ignore
      }
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V { return invoke(propose.val, [revision]) }),
        make(global_value("RegExp"), [v("32 revisions"), v("")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "durable no-write preview/save/restart/exact retry repairs interruption and keeps original bytes",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_8332 : V = arg_0
            let root : V = prop(group_8332, "root")
            let api : V = prop(group_8332, "api")
            let board : V = prop(group_8332, "board")
            let config : V = prop(group_8332, "config")
            let tick : V = prop(group_8332, "tick")
            let preview : V = wait(() => {
              call(api, "act", [
                v("prerequisites-preview"),
                invoke(body.val, [board]),
              ])
            })
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(wait(() => call(api, "list", [])), "length"),
              v(1),
            ])
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_2"), "readdir"), [
                    call(
                      prop(prop(api_bindings, "dependency_4"), "default"),
                      "join",
                      [root, v("data/deliverables")],
                    ),
                  ])
                }),
                "length",
              ),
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
                      v("prerequisites"),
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
                      v("prerequisites"),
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
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(wait(() => call(api, "list", [])), "length"),
              v(1),
            ])
            |> ignore
            let saved : V = wait(() => {
              call(api, "act", [
                v("prerequisites"),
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
            @host.checked(() => invoke(tick, [])) |> ignore
            let restarted : V = @host.checked(() => {
              invoke(
                prop(
                  prop(api_bindings, "dependency_7"),
                  "createDeliverableHost",
                ),
                [config],
              )
            })
            call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
              prop(
                wait(() => {
                  call(restarted, "act", [
                    v("prerequisites"),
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
            let original : V = call(
              wait(() => call(restarted, "list", [])),
              "find",
              [
                v(fn(value : V) -> V {
                  return v(same(prop(value, "id"), prop(board, "id")))
                }),
              ],
            )
            @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "deepEqual",
                [prop(original, "graph"), prop(board, "graph")],
              )
            })
            |> ignore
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
            let child_file : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [base, prop(saved, "id"), v("inputs/draft.json")],
              )
            })
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "rm"), [
                child_file,
              ])
            })
            |> ignore
            wait(() => {
              call(restarted, "act", [
                v("prerequisites"),
                merge([
                  obj([]),
                  invoke(body.val, [board]),
                  obj([("previewDigest", prop(preview, "execution_digest"))]),
                ]),
              ])
            })
            |> ignore
            call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                  child_file,
                  v("utf8"),
                ])
              }),
              make(global_value("RegExp"), [
                v("Current task prerequisites"),
                v(""),
              ]),
            ])
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "writeFile"), [
                child_file,
                v("different bytes"),
              ])
            })
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(restarted, "act", [
                      v("prerequisites"),
                      merge([
                        obj([]),
                        invoke(body.val, [board]),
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
            undef()
          })
        }),
      )
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v("invalid proposals have no saved child and no native calls"),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_10428 : V = arg_0
            let api : V = prop(group_10428, "api")
            let board : V = prop(group_10428, "board")
            for
              dependencies in entries(
                sequence([
                  sequence([v("review")]),
                  sequence([v("draft")]),
                  sequence([v("missing")]),
                  sequence([v("facts"), v("facts")]),
                  sequence([v("research")]),
                  absent,
                ]),
              ) {
              wait(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "rejects",
                  [
                    v(fn() -> V {
                      return call(api, "act", [
                        v("prerequisites-preview"),
                        merge([
                          obj([]),
                          invoke(body.val, [board]),
                          obj([("dependencies", dependencies)]),
                        ]),
                      ])
                    }),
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
                        v("prerequisites"),
                        merge([
                          obj([]),
                          invoke(body.val, [board]),
                          obj([
                            ("dependencies", dependencies),
                            ("previewDigest", prop(board, "execution_digest")),
                          ]),
                        ]),
                      ])
                    }),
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
            }
            undef()
          })
        }),
      )
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v("imported or interrupted-preparation parent rejects preview and save"),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_10944 : V = arg_0
            let root : V = prop(group_10944, "root")
            let api : V = prop(group_10944, "api")
            let board : V = prop(group_10944, "board")
            let request : V = @host.checked(() => invoke(body.val, [board]))
            let preview : V = wait(() => {
              call(api, "act", [v("prerequisites-preview"), request])
            })
            let run : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [root, v("data/deliverables"), prop(board, "id")],
              )
            })
            let projection : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [
                  run,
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
                      v("prerequisites-preview"),
                      request,
                    ])
                  }),
                  make(global_value("RegExp"), [v("unimported board"), v("")]),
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
                      v("prerequisites"),
                      merge([
                        obj([]),
                        request,
                        obj([
                          ("previewDigest", prop(preview, "execution_digest")),
                        ]),
                      ]),
                    ])
                  }),
                  make(global_value("RegExp"), [v("unimported board"), v("")]),
                ],
              )
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "rm"), [
                projection,
              ])
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "mkdir"), [
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [run, v("runtime")],
                ),
              ])
            })
            |> ignore
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "writeFile"), [
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [run, v("runtime/prepare-intent.json")],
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
                    return call(api, "act", [
                      v("prerequisites-preview"),
                      request,
                    ])
                  }),
                  make(global_value("RegExp"), [
                    v("pending native preparation"),
                    v(""),
                  ]),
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
                      v("prerequisites"),
                      merge([
                        obj([]),
                        request,
                        obj([
                          ("previewDigest", prop(preview, "execution_digest")),
                        ]),
                      ]),
                    ])
                  }),
                  make(global_value("RegExp"), [
                    v("pending native preparation"),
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
  for ref_value in entries(sequence([v("source-plan.json"), v("evidence")])) {
    for fault in entries(sequence([v("changed"), v("missing"), v("symlink")])) {
      invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
        v(
          string(fault) +
          " " +
          string(ref_value) +
          " prevents preview/save and leaves parent only",
        ),
        v(fn() -> V {
          return fixture(
            v(fn(arg_0 : V) -> V {
              promise(() => {
                let group_12136 : V = arg_0
                let root : V = prop(group_12136, "root")
                let api : V = prop(group_12136, "api")
                let board : V = prop(group_12136, "board")
                let preview : V = wait(() => {
                  call(api, "act", [
                    v("prerequisites-preview"),
                    invoke(body.val, [board]),
                  ])
                })
                let relative : V = if truthy(v(same(ref_value, v("evidence")))) {
                  prop(
                    lookup(
                      prop(
                        prop(prop(board, "source"), "local_evidence"),
                        "files",
                      ),
                      v(0),
                    ),
                    "artifact_ref",
                  )
                } else {
                  ref_value
                }
                let file : V = @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [root, v("data/deliverables"), prop(board, "id"), relative],
                  )
                })
                if truthy(v(same(fault, v("changed")))) {
                  wait(() => {
                    invoke(
                      prop(prop(api_bindings, "dependency_2"), "writeFile"),
                      [file, v("Changed bytes")],
                    )
                  })
                  |> ignore
                } else {
                  let bytes : V = wait(() => {
                    invoke(
                      prop(prop(api_bindings, "dependency_2"), "readFile"),
                      [file],
                    )
                  })
                  wait(() => {
                    invoke(prop(prop(api_bindings, "dependency_2"), "rm"), [
                      file,
                    ])
                  })
                  |> ignore
                  if truthy(v(same(fault, v("symlink")))) {
                    let other : V = @host.checked(() => {
                      call(
                        prop(prop(api_bindings, "dependency_4"), "default"),
                        "join",
                        [root, v("replacement")],
                      )
                    })
                    wait(() => {
                      invoke(
                        prop(prop(api_bindings, "dependency_2"), "writeFile"),
                        [other, bytes],
                      )
                    })
                    |> ignore
                    wait(() => {
                      invoke(
                        prop(prop(api_bindings, "dependency_2"), "symlink"),
                        [other, file],
                      )
                    })
                    |> ignore
                  }
                }
                wait(() => {
                  call(
                    prop(prop(api_bindings, "dependency_1"), "default"),
                    "rejects",
                    [
                      v(fn() -> V {
                        return call(api, "act", [
                          v("prerequisites-preview"),
                          invoke(body.val, [board]),
                        ])
                      }),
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
                          v("prerequisites"),
                          merge([
                            obj([]),
                            invoke(body.val, [board]),
                            obj([
                              (
                                "previewDigest",
                                prop(preview, "execution_digest"),
                              ),
                            ]),
                          ]),
                        ])
                      }),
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
                        invoke(
                          prop(prop(api_bindings, "dependency_2"), "readdir"),
                          [
                            call(
                              prop(
                                prop(api_bindings, "dependency_4"),
                                "default",
                              ),
                              "join",
                              [root, v("data/deliverables")],
                            ),
                          ],
                        )
                      }),
                      "length",
                    ),
                    v(1),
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
    }
  }
  turn.val = v(fn() -> V {
    return make(global_value("Promise"), [
      v(fn(resolve : V) -> V {
        return invoke(global_value("setTimeout"), [resolve, v(0)])
      }),
    ])
  })
  select_value.val = v(fn(h : V, selector : V, value : V) -> V {
    let field : V = call(h, "get", [selector])
    put(field, "value", value) |> ignore
    call(prop(field, "events"), "change", [obj([("target", field)])]) |> ignore
    undef()
  })
  fill.val = v(fn(h : V) -> V {
    invoke(select_value.val, [h, v("[data-dependency-task]"), v("draft")])
    |> ignore
    call(h, "check", [
      v("[data-dependency-prerequisite=\"research\"]"),
      v(false),
    ])
    |> ignore
    call(h, "check", [v("[data-dependency-prerequisite=\"facts\"]")]) |> ignore
    call(h, "input", [v("dependencyReason"), v("Use checked facts")]) |> ignore
    undef()
  })
  local_fetch.val = v(fn(api : V) -> V {
    return v(fn(url : V, opts : V) -> V {
      promise(() => {
        let attempted = wrap_async(() => {
          return obj([
            ("ok", v(true)),
            (
              "json",
              v(fn() -> V {
                promise(() => {
                  return if truthy(opts) {
                    wait(() => {
                      call(api, "act", [
                        call(call(url, "split", [v("/")]), "at", [v(-1.0)]),
                        call(global_value("JSON"), "parse", [prop(opts, "body")]),
                      ])
                    })
                  } else {
                    obj([("deliverables", wait(() => call(api, "list", [])))])
                  }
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
  })
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "mounted editor selects stable IDs, invalidates on reason/checkbox/task and saves a complete inspectable child",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_13837 : V = arg_0
            let api : V = prop(group_13837, "api")
            let h : V = @host.checked(() => {
              invoke(prop(prop(api_bindings, "dependency_9"), "harness"), [])
            })
            let dispose : V = @host.checked(() => {
              invoke(
                prop(
                  prop(api_bindings, "dependency_8"),
                  "mountDeliverablePanel",
                ),
                [
                  prop(h, "host"),
                  obj([("fetcher", invoke(local_fetch.val, [api]))]),
                ],
              )
            })
            let attempted = wrap_async(() => {
              wait(() => {
                make(global_value("Promise"), [
                  v(fn(resolve : V) -> V {
                    return invoke(global_value("setTimeout"), [resolve, v(20)])
                  }),
                ])
              })
              |> ignore
              @host.checked(() => invoke(fill.val, [h])) |> ignore
              wait(() => call(h, "click", [v("prerequisites-preview")]))
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(h, "get", [v("[data-action=\"prerequisites\"]")]),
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
                    make(global_value("RegExp"), [v("Added: facts"), v("")]),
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
                    make(global_value("RegExp"), [v("Removed: research"), v("")]),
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
                    make(global_value("RegExp"), [v("draft, review"), v("")]),
                  ],
                )
              })
              |> ignore
              let stale_save : V = @host.checked(() => {
                call(h, "get", [v("[data-action=\"prerequisites\"]")])
              })
              @host.checked(() => {
                call(h, "input", [
                  v("dependencyReason"),
                  v("<script>changed</script>"),
                ])
              })
              |> ignore
              wait(() => call(prop(stale_save, "events"), "click", []))
              |> ignore
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(wait(() => call(api, "list", [])), "length"), v(1)],
              )
              |> ignore
              wait(() => call(h, "click", [v("prerequisites-preview")]))
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "match",
                  [
                    prop(prop(h, "host"), "innerHTML"),
                    make(global_value("RegExp"), [
                      v("&lt;script&gt;changed&lt;\\/script&gt;"),
                      v(""),
                    ]),
                  ],
                )
              })
              |> ignore
              @host.checked(() => {
                call(h, "check", [
                  v("[data-dependency-prerequisite=\"research\"]"),
                ])
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(h, "get", [v("[data-action=\"prerequisites\"]")]),
                      "disabled",
                    ),
                    v(true),
                  ],
                )
              })
              |> ignore
              wait(() => call(h, "click", [v("prerequisites-preview")]))
              |> ignore
              @host.checked(() => {
                invoke(select_value.val, [
                  h,
                  v("[data-dependency-task]"),
                  v("review"),
                ])
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(h, "get", [v("[data-action=\"prerequisites\"]")]),
                      "disabled",
                    ),
                    v(true),
                  ],
                )
              })
              |> ignore
              @host.checked(() => invoke(fill.val, [h])) |> ignore
              wait(() => call(h, "click", [v("prerequisites-preview")]))
              |> ignore
              wait(() => call(h, "click", [v("prerequisites")])) |> ignore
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
                      v("Prerequisite revision history"),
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
                      v("parent review cannot authorize"),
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
      "selecting another saved board clears preview and detached controls cannot mutate it",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_15302 : V = arg_0
            let api : V = prop(group_15302, "api")
            let board : V = prop(group_15302, "board")
            let preview : V = wait(() => {
              call(api, "act", [
                v("prerequisites-preview"),
                invoke(body.val, [board]),
              ])
            })
            let child : V = wait(() => {
              call(api, "act", [
                v("prerequisites"),
                merge([
                  obj([]),
                  invoke(body.val, [board]),
                  obj([("previewDigest", prop(preview, "execution_digest"))]),
                ]),
              ])
            })
            let h : V = @host.checked(() => {
              invoke(prop(prop(api_bindings, "dependency_9"), "harness"), [])
            })
            let dispose : V = @host.checked(() => {
              invoke(
                prop(
                  prop(api_bindings, "dependency_8"),
                  "mountDeliverablePanel",
                ),
                [
                  prop(h, "host"),
                  obj([("fetcher", invoke(local_fetch.val, [api]))]),
                ],
              )
            })
            let attempted = wrap_async(() => {
              wait(() => {
                make(global_value("Promise"), [
                  v(fn(resolve : V) -> V {
                    return invoke(global_value("setTimeout"), [resolve, v(20)])
                  }),
                ])
              })
              |> ignore
              @host.checked(() => {
                invoke(select_value.val, [
                  h,
                  v("[data-select]"),
                  prop(board, "id"),
                ])
              })
              |> ignore
              @host.checked(() => invoke(fill.val, [h])) |> ignore
              wait(() => call(h, "click", [v("prerequisites-preview")]))
              |> ignore
              let old_save : V = @host.checked(() => {
                call(h, "get", [v("[data-action=\"prerequisites\"]")])
              })
              let old_field : V = @host.checked(() => {
                call(h, "get", [v("[data-dependency-prerequisite=\"facts\"]")])
              })
              @host.checked(() => {
                invoke(select_value.val, [
                  h,
                  v("[data-select]"),
                  prop(child, "id"),
                ])
              })
              |> ignore
              wait(() => call(prop(old_save, "events"), "click", [])) |> ignore
              @host.checked(() => put(old_field, "checked", v(false))) |> ignore
              @host.checked(() => {
                call(prop(old_field, "events"), "change", [
                  obj([("target", old_field)]),
                ])
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(h, "get", [v("[data-action=\"prerequisites\"]")]),
                      "disabled",
                    ),
                    v(true),
                  ],
                )
              })
              |> ignore
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(wait(() => call(api, "list", [])), "length"), v(2)],
              )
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
  for
    cancel in entries(
      sequence([v("prerequisites-cancel"), v("cancel-draft"), v("dispose")]),
    ) {
    invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
      v(string(cancel) + " prevents a late preview restoring discarded scope"),
      v(fn() -> V {
        return fixture(
          v(fn(arg_0 : V) -> V {
            promise(() => {
              let group_16330 : V = arg_0
              let api : V = prop(group_16330, "api")
              let h : V = @host.checked(() => {
                invoke(prop(prop(api_bindings, "dependency_9"), "harness"), [])
              })
              let mut release : V = undef()
              let hold : V = @host.checked(() => {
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
              let base : V = @host.checked(() => invoke(local_fetch.val, [api]))
              let fetcher : V = v(fn(url : V, opts : V) -> V {
                promise(() => {
                  let response : V = wait(() => invoke(base, [url, opts]))
                  if truthy(
                      @host.checked(() => {
                        call(url, "endsWith", [v("/prerequisites-preview")])
                      }),
                    ) {
                    wait(() => hold) |> ignore
                  }
                  return response
                })
              })
              let dispose : V = @host.checked(() => {
                invoke(
                  prop(
                    prop(api_bindings, "dependency_8"),
                    "mountDeliverablePanel",
                  ),
                  [prop(h, "host"), obj([("fetcher", fetcher)])],
                )
              })
              let attempted = wrap_async(() => {
                wait(() => {
                  make(global_value("Promise"), [
                    v(fn(resolve : V) -> V {
                      return invoke(global_value("setTimeout"), [resolve, v(20)])
                    }),
                  ])
                })
                |> ignore
                @host.checked(() => invoke(fill.val, [h])) |> ignore
                let pending : V = @host.checked(() => {
                  call(h, "click", [v("prerequisites-preview")])
                })
                wait(() => invoke(turn.val, [])) |> ignore
                if truthy(v(same(cancel, v("dispose")))) {
                  @host.checked(() => invoke(dispose, [])) |> ignore
                } else {
                  wait(() => call(h, "click", [cancel])) |> ignore
                  @host.checked(() => invoke(fill.val, [h])) |> ignore
                  @host.checked(() => {
                    call(h, "input", [v("dependencyReason"), v("Newer draft")])
                  })
                  |> ignore
                }
                let after : V = prop(prop(h, "host"), "innerHTML")
                @host.checked(() => invoke(release, [])) |> ignore
                wait(() => pending) |> ignore
                if truthy(v(same(cancel, v("dispose")))) {
                  @host.checked(() => {
                    call(
                      prop(prop(api_bindings, "dependency_1"), "default"),
                      "equal",
                      [prop(prop(h, "host"), "innerHTML"), after],
                    )
                  })
                  |> ignore
                } else {
                  @host.checked(() => {
                    call(
                      prop(prop(api_bindings, "dependency_1"), "default"),
                      "equal",
                      [
                        prop(
                          call(h, "get", [v("[data-action=\"prerequisites\"]")]),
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
                          call(h, "get", [
                            v("[data-field=\"dependencyReason\"]"),
                          ]),
                          "value",
                        ),
                        v("Newer draft"),
                      ],
                    )
                  })
                  |> ignore
                }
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
  }
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "repeat preview/save serialized; save cannot be cancelled as if no board was created",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_17477 : V = arg_0
            let api : V = prop(group_17477, "api")
            let h : V = @host.checked(() => {
              invoke(prop(prop(api_bindings, "dependency_9"), "harness"), [])
            })
            let mut release : V = undef()
            let hold : V = @host.checked(() => {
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
            let mut saves : V = v(0)
            let base : V = @host.checked(() => invoke(local_fetch.val, [api]))
            let fetcher : V = v(fn(url : V, opts : V) -> V {
              promise(() => {
                if truthy(
                    @host.checked(() => {
                      call(url, "endsWith", [v("/prerequisites")])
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
                  wait(() => hold) |> ignore
                }
                return @host.checked(() => invoke(base, [url, opts]))
              })
            })
            let dispose : V = @host.checked(() => {
              invoke(
                prop(
                  prop(api_bindings, "dependency_8"),
                  "mountDeliverablePanel",
                ),
                [prop(h, "host"), obj([("fetcher", fetcher)])],
              )
            })
            let attempted = wrap_async(() => {
              wait(() => {
                make(global_value("Promise"), [
                  v(fn(resolve : V) -> V {
                    return invoke(global_value("setTimeout"), [resolve, v(20)])
                  }),
                ])
              })
              |> ignore
              @host.checked(() => invoke(fill.val, [h])) |> ignore
              wait(() => call(h, "click", [v("prerequisites-preview")]))
              |> ignore
              let old : V = @host.checked(() => {
                call(h, "get", [v("[data-action=\"prerequisites\"]")])
              })
              let pending : V = @host.checked(() => {
                call(prop(old, "events"), "click", [])
              })
              wait(() => call(prop(old, "events"), "click", [])) |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(h, "get", [
                        v("[data-action=\"prerequisites-cancel\"]"),
                      ]),
                      "disabled",
                    ),
                    v(true),
                  ],
                )
              })
              |> ignore
              wait(() => call(h, "click", [v("prerequisites-cancel")]))
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [saves, v(1)],
                )
              })
              |> ignore
              @host.checked(() => invoke(release, [])) |> ignore
              wait(() => pending) |> ignore
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(wait(() => call(api, "list", [])), "length"), v(2)],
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
