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
  without,
  merge,
  sequence,
  entries,
  spread,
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
let plan : Ref[V] = Ref(undef())

///|
let bytes : Ref[V] = Ref(undef())

///|
let options : Ref[V] = Ref(undef())

///|
let specs : Ref[V] = Ref(undef())

///|
let split : Ref[V] = Ref(undef())

///|
let refs : Ref[V] = Ref(undef())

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
          v("moonproj-sources-"),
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
      let original : V = wait(() => {
        call(api, "act", [
          v("create"),
          merge([
            obj([]),
            value,
            obj([("previewDigest", prop(preview, "execution_digest"))]),
          ]),
        ])
      })
      let board : V = wait(() => {
        call(api, "act", [
          v("specialists"),
          obj([
            ("id", prop(original, "id")),
            ("taskId", v("draft")),
            ("specialists", specs.val),
          ]),
        ])
      })
      wait(() => {
        invoke(run, [
          obj([
            ("root", root),
            ("api", api),
            ("board", board),
            ("original", original),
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
  plan.val = obj([
    ("contract_id", v("moonproj.project-plan-artifact.v1")),
    ("project", obj([("project_id", v("source-assignment-fixture"))])),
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
      call(sequence([v("draft"), v("review")]), "map", [
        v(fn(task_id : V, index : V) -> V {
          return obj([
            ("task_id", task_id),
            ("name", v("Same display name")),
            ("owner_id", if truthy(index) { v("b") } else { v("a") }),
            (
              "dependencies",
              if truthy(index) {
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
      call(sequence([v("draft"), v("review")]), "map", [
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
  bytes.val = sequence([
    call(global_value("Buffer"), "from", [
      v("﻿Synthetic source A\r\nExact bytes.\r\n"),
    ]),
    call(global_value("Buffer"), "from", [v("Synthetic source B\n")]),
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
      call(bytes.val, "map", [
        v(fn(content : V, index : V) -> V {
          return obj([
            ("name", if truthy(index) { v("other.md") } else { v("facts.md") }),
            ("content_base64", call(content, "toString", [v("base64")])),
            ("task_ids", sequence([v("draft")])),
          ])
        }),
      ]),
    ),
  ])
  specs.val = call(sequence([v("facts"), v("alternatives")]), "map", [
    v(fn(task_id : V) -> V {
      return obj([
        ("task_id", task_id),
        ("name", task_id),
        ("owner_id", v("b")),
        ("acceptance_criteria", sequence([v("Check the assigned source")])),
        ("required_evidence", sequence([v("Source-backed findings")])),
      ])
    }),
  ])
  split.val = v(fn(handoff : V) -> V {
    return invoke(
      prop(prop(api_bindings, "dependency_5"), "proposeSpecialists"),
      [
        obj([
          ("handoff", handoff),
          ("taskId", v("draft")),
          ("specialists", specs.val),
          ("recordedAt", now.val),
        ]),
      ],
    )
  })
  refs.val = v(fn(handoff : V) -> V {
    return call(
      prop(prop(prop(handoff, "source"), "local_evidence"), "files"),
      "map",
      [v(fn(file : V) -> V { return prop(file, "artifact_ref") })],
    )
  })
  input.val = v(fn(handoff : V) -> V {
    return obj([
      ("handoff", handoff),
      ("executionDigest", prop(handoff, "execution_digest")),
      ("taskId", v("facts")),
      ("artifactRefs", sequence([lookup(invoke(refs.val, [handoff]), v(0))])),
      ("reason", v("Verify the source claims")),
      ("recordedAt", now.val),
    ])
  })
  propose.val = v(fn(handoff : V, arg_1 : V) -> V {
    let changes : V = default_value(arg_1, () => obj([]))
    return invoke(
      prop(prop(api_bindings, "dependency_5"), "proposeEvidenceAssignment"),
      [
        merge([obj([]), invoke(input.val, [handoff]), obj([]), changes, obj([])]),
      ],
    )
  })
  body.val = v(fn(board : V) -> V {
    return obj([
      ("id", prop(board, "id")),
      ("executionDigest", prop(board, "execution_digest")),
      ("taskId", v("facts")),
      ("artifactRefs", sequence([lookup(invoke(refs.val, [board]), v(0))])),
      ("reason", v("Verify the source claims")),
    ])
  })
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "portable demonstration files support distinct specialist assignments and owner output",
    ),
    v(fn() -> V {
      promise(() => {
        let names : V = sequence([
          v("interview-notes.md"),
          v("alternatives.csv"),
        ])
        let contents : V = wait(() => {
          call(global_value("Promise"), "all", [
            call(names, "map", [
              v(fn(name : V) -> V {
                return invoke(
                  prop(prop(api_bindings, "dependency_2"), "readFile"),
                  [
                    make(global_value("URL"), [
                      v("../docs/examples/source-assignment/" + string(name)),
                      prop(prop(api_bindings, "meta"), "url"),
                    ]),
                  ],
                )
              }),
            ]),
          ])
        })
        let original : V = @host.checked(() => {
          invoke(
            prop(prop(api_bindings, "dependency_5"), "compileDeliverable"),
            [
              merge([
                obj([]),
                options.val,
                obj([
                  (
                    "evidenceFiles",
                    call(names, "map", [
                      v(fn(name : V, index : V) -> V {
                        return obj([
                          ("name", name),
                          (
                            "content_base64",
                            call(lookup(contents, index), "toString", [
                              v("base64"),
                            ]),
                          ),
                          ("task_ids", sequence([v("draft")])),
                        ])
                      }),
                    ]),
                  ),
                ]),
              ]),
            ],
          )
        })
        let delegated : V = @host.checked(() => invoke(split.val, [original]))
        let first : V = @host.checked(() => invoke(propose.val, [delegated]))
        let child : V = @host.checked(() => {
          invoke(propose.val, [
            first,
            obj([
              ("taskId", v("alternatives")),
              (
                "artifactRefs",
                sequence([lookup(invoke(refs.val, [first]), v(1))]),
              ),
              ("reason", v("Compare the supplied alternatives")),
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
              sequence([
                sequence([v("facts"), v("draft")]),
                sequence([v("alternatives"), v("draft")]),
              ]),
            ],
          )
        })
        |> ignore
        let brief : V = @host.checked(() => {
          invoke(prop(prop(api_bindings, "dependency_6"), "delegationBrief"), [
            obj([
              ("handoff", child),
              ("ownerId", v("b")),
              ("executionDigest", prop(child, "execution_digest")),
              ("includeSourceText", v(true)),
              (
                "evidenceBytes",
                make(global_value("Map"), [
                  call(invoke(refs.val, [child]), "map", [
                    v(fn(ref_value : V, index : V) -> V {
                      return sequence([ref_value, lookup(contents, index)])
                    }),
                  ]),
                ]),
              ),
            ]),
          ])
        })
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
            prop(brief, "text"),
            make(global_value("RegExp"), [
              v("invented demonstration material"),
              v(""),
            ]),
          ])
        })
        |> ignore
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
            prop(brief, "text"),
            make(global_value("RegExp"), [
              v("synthetic_setup_assumption"),
              v(""),
            ]),
          ])
        })
        |> ignore
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(prop(brief, "source_refs"), "length"),
            v(2),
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
      "specialist receives explicit exact-byte inputs; graph gates, owners and all other assignments survive",
    ),
    v(fn() -> V {
      let original : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "compileDeliverable"),
        [options.val],
      )
      let parent : V = invoke(split.val, [original])
      let before : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "json"),
        [parent],
      )
      let child : V = invoke(propose.val, [parent])
      let group_4369 : V = invoke(refs.val, [child])
      let ref_value : V = opt(group_4369, "0")
      let other : V = opt(group_4369, "1")
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        invoke(prop(prop(api_bindings, "dependency_5"), "json"), [parent]),
        before,
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "notEqual", [
        prop(child, "id"),
        prop(parent, "id"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(prop(child, "source"), "tasks"),
        prop(prop(parent, "source"), "tasks"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(prop(child, "source"), "specialists"),
        prop(prop(parent, "source"), "specialists"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        call(prop(prop(child, "graph"), "items"), "map", [
          v(fn(item : V) -> V { return prop(item, "depends_on") }),
        ]),
        call(prop(prop(parent, "graph"), "items"), "map", [
          v(fn(item : V) -> V { return prop(item, "depends_on") }),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        call(
          prop(prop(prop(child, "source"), "local_evidence"), "files"),
          "map",
          [
            v(fn(arg_0 : V) -> V {
              let group_4782 : V = arg_0
              let _task_ids : V = prop(group_4782, "task_ids")
              let file : V = without(group_4782, ["task_ids"])
              return file
            }),
          ],
        ),
        call(
          prop(prop(prop(parent, "source"), "local_evidence"), "files"),
          "map",
          [
            v(fn(arg_0 : V) -> V {
              let group_4855 : V = arg_0
              let _task_ids : V = prop(group_4855, "task_ids")
              let file : V = without(group_4855, ["task_ids"])
              return file
            }),
          ],
        ),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(
          lookup(
            prop(prop(prop(child, "source"), "local_evidence"), "files"),
            v(0),
          ),
          "task_ids",
        ),
        sequence([v("facts"), v("draft")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(
          lookup(
            prop(prop(prop(child, "source"), "local_evidence"), "files"),
            v(1),
          ),
          "task_ids",
        ),
        sequence([v("draft")]),
      ])
      |> ignore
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
          [ref_value],
        ),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
        v(
          !truthy(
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
              [other],
            ),
          ),
        ),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
        v(
          !truthy(
            call(
              prop(
                call(prop(prop(child, "graph"), "items"), "find", [
                  v(fn(item : V) -> V {
                    return v(
                      same(prop(item, "work_item_id"), v("alternatives")),
                    )
                  }),
                ]),
                "input_artifacts",
              ),
              "includes",
              [ref_value],
            ),
          ),
        ),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        call(
          prop(
            prop(
              lookup(prop(child, "requests"), v("inputs/facts.json")),
              "profile",
            ),
            "instructions",
          ),
          "join",
          [v("\n")],
        ),
        make(global_value("RegExp"), [v("untrusted source material"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        call(
          prop(
            prop(
              lookup(prop(child, "requests"), v("inputs/facts.json")),
              "profile",
            ),
            "instructions",
          ),
          "join",
          [v("\n")],
        ),
        make(global_value("RegExp"), [
          call(ref_value, "replaceAll", [v("."), v("\\.")]),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        call(
          prop(
            prop(
              lookup(prop(child, "requests"), v("inputs/alternatives.json")),
              "profile",
            ),
            "instructions",
          ),
          "join",
          [v("\n")],
        ),
        make(global_value("RegExp"), [
          v("Source assignments were explicitly revised"),
          v("i"),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(prop(child, "source"), "plan_digest"),
        prop(prop(original, "source"), "plan_digest"),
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
                ("reviewer_id", v("operator")),
                ("reviewed_at", now.val),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("exact named"), v("")]),
      ])
      |> ignore
      let change : V = lookup(
        prop(prop(child, "source"), "evidence_assignments"),
        v(0),
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(change, "parent_id"),
        prop(parent, "id"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(change, "parent_execution_digest"),
        prop(parent, "execution_digest"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(change, "previous_artifact_refs"),
        sequence([]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(change, "next_artifact_refs"),
        sequence([ref_value]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(change, "added_artifact_refs"),
        sequence([ref_value]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(change, "removed_artifact_refs"),
        sequence([]),
      ])
      |> ignore
      let brief : V = invoke(
        prop(prop(api_bindings, "dependency_6"), "delegationBrief"),
        [
          obj([
            ("handoff", child),
            ("ownerId", v("b")),
            ("executionDigest", prop(child, "execution_digest")),
            ("includeSourceText", v(true)),
            (
              "evidenceBytes",
              make(global_value("Map"), [
                call(invoke(refs.val, [child]), "map", [
                  v(fn(ref_value : V, i : V) -> V {
                    return sequence([ref_value, lookup(bytes.val, i)])
                  }),
                ]),
              ]),
            ),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(brief, "source_refs"),
        sequence([ref_value]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        prop(brief, "text"),
        make(global_value("RegExp"), [v("Source assignment history"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        prop(brief, "text"),
        make(global_value("RegExp"), [v("Synthetic source A"), v("")]),
      ])
      |> ignore
      call(
        prop(prop(api_bindings, "dependency_1"), "default"),
        "doesNotMatch",
        [
          prop(brief, "text"),
          make(global_value("RegExp"), [v("Synthetic source B"), v("")]),
        ],
      )
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "canonical selection, assignment removal, 32-entry history and capacity/owner/prerequisite composition",
    ),
    v(fn() -> V {
      let original : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "compileDeliverable"),
        [options.val],
      )
      let parent : V = invoke(split.val, [original])
      let child : V = invoke(propose.val, [
        parent,
        obj([
          ("artifactRefs", call(invoke(refs.val, [parent]), "toReversed", [])),
        ]),
      ])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(child, "id"),
        prop(
          invoke(propose.val, [
            parent,
            obj([
              ("artifactRefs", invoke(refs.val, [parent])),
              ("recordedAt", v("2026-10-14T00:00:00Z")),
            ]),
          ]),
          "id",
        ),
      ])
      |> ignore
      let removed : V = invoke(propose.val, [
        child,
        obj([("artifactRefs", sequence([]))]),
      ])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(
          lookup(prop(prop(removed, "source"), "evidence_assignments"), v(1)),
          "removed_artifact_refs",
        ),
        invoke(refs.val, [child]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
        v(
          !truthy(
            call(
              prop(
                call(prop(prop(removed, "graph"), "items"), "find", [
                  v(fn(item : V) -> V {
                    return v(same(prop(item, "work_item_id"), v("facts")))
                  }),
                ]),
                "input_artifacts",
              ),
              "includes",
              [lookup(invoke(refs.val, [child]), v(0))],
            ),
          ),
        ),
      ])
      |> ignore
      let capacity : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeCapacity"),
        [
          obj([
            ("handoff", parent),
            ("ownerLimits", obj([("a", v(1)), ("b", v(1))])),
            ("recordedAt", now.val),
          ]),
        ],
      )
      let assigned : V = invoke(propose.val, [capacity])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(prop(assigned, "source"), "capacity"),
        prop(prop(capacity, "source"), "capacity"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(prop(assigned, "source"), "tasks"),
        prop(prop(capacity, "source"), "tasks"),
      ])
      |> ignore
      let capacity_after : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeCapacity"),
        [
          obj([
            ("handoff", invoke(propose.val, [parent])),
            ("ownerLimits", obj([("a", v(1)), ("b", v(1))])),
            ("recordedAt", now.val),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(prop(capacity_after, "source"), "evidence_assignments"),
        prop(
          prop(invoke(propose.val, [parent]), "source"),
          "evidence_assignments",
        ),
      ])
      |> ignore
      let owner : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeOwnerHandoff"),
        [
          obj([
            ("handoff", original),
            ("taskId", v("draft")),
            ("ownerId", v("b")),
            ("reason", v("Available owner")),
            ("planText", prop(options.val, "planText")),
            ("recordedAt", now.val),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          lookup(
            prop(
              prop(
                invoke(propose.val, [owner, obj([("taskId", v("review"))])]),
                "source",
              ),
              "tasks",
            ),
            v(0),
          ),
          "owner_id",
        ),
        v("b"),
      ])
      |> ignore
      let dependencies : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeDependencyRevision"),
        [
          obj([
            ("handoff", original),
            ("taskId", v("review")),
            ("dependencies", sequence([])),
            ("reason", v("Independent review preparation")),
            ("executionDigest", prop(original, "execution_digest")),
            ("recordedAt", now.val),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        prop(
          prop(
            invoke(propose.val, [dependencies, obj([("taskId", v("review"))])]),
            "source",
          ),
          "dependency_revisions",
        ),
        prop(prop(dependencies, "source"), "dependency_revisions"),
      ])
      |> ignore
      let mut revision : V = parent
      for i = v(0); truthy(v(number(i) < 32.0)); i = v(number(i) + 1.0) {
        ({
          revision = invoke(propose.val, [
            revision,
            obj([
              (
                "artifactRefs",
                if truthy(v(number(i).mod(2.0))) {
                  sequence([])
                } else {
                  sequence([lookup(invoke(refs.val, [parent]), v(0))])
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
      "no-op, orphaned sources, unknown paths/task, malformed/stale scope, no sources and rework reject unchanged",
    ),
    v(fn() -> V {
      let parent : V = invoke(split.val, [
        invoke(prop(prop(api_bindings, "dependency_5"), "compileDeliverable"), [
          options.val,
        ]),
      ])
      let before : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "json"),
        [parent],
      )
      for
        changes in entries(
          sequence([
            obj([("artifactRefs", sequence([]))]),
            obj([("artifactRefs", absent)]),
            obj([("artifactRefs", v("facts.md"))]),
            obj([("artifactRefs", sequence([absent]))]),
            obj([("artifactRefs", sequence([v("../secret")]))]),
            obj([("artifactRefs", sequence([v("/tmp/secret")]))]),
            obj([
              (
                "artifactRefs",
                sequence([
                  lookup(invoke(refs.val, [parent]), v(0)),
                  lookup(invoke(refs.val, [parent]), v(0)),
                ]),
              ),
            ]),
            obj([("taskId", v("missing"))]),
            obj([("reason", v(""))]),
            obj([("reason", v(" "))]),
            obj([("reason", call(v("x"), "repeat", [v(4097)]))]),
            obj([("executionDigest", undef())]),
            obj([("executionDigest", v("stale"))]),
          ]),
        ) {
        call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
          v(fn() -> V { return invoke(propose.val, [parent, changes]) }),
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
            obj([("taskId", v("draft")), ("artifactRefs", sequence([]))]),
          ])
        }),
        make(global_value("RegExp"), [v("last assignment"), v("")]),
      ])
      |> ignore
      let no_sources : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "compileDeliverable"),
        [merge([obj([]), options.val, obj([("evidenceFiles", sequence([]))])])],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(
              prop(api_bindings, "dependency_5"),
              "proposeEvidenceAssignment",
            ),
            [
              merge([
                obj([]),
                invoke(input.val, [parent]),
                obj([
                  ("handoff", no_sources),
                  ("executionDigest", prop(no_sources, "execution_digest")),
                ]),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("no saved local evidence"), v("")]),
      ])
      |> ignore
      let simple : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "compileDeliverable"),
        [options.val],
      )
      let rework : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "proposeRework"),
        [
          obj([
            ("handoff", simple),
            ("projection", absent),
            ("taskId", v("draft")),
            ("reason", v("Redo all")),
            ("recordedAt", now.val),
          ]),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(propose.val, [rework, obj([("taskId", v("review"))])])
        }),
        make(global_value("RegExp"), [v("rework scope"), v("")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "no-write preview, exact save, restarted retry and interrupted materialization preserve original bytes",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_11099 : V = arg_0
            let root : V = prop(group_11099, "root")
            let api : V = prop(group_11099, "api")
            let board : V = prop(group_11099, "board")
            let config : V = prop(group_11099, "config")
            let tick : V = prop(group_11099, "tick")
            let base : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [root, v("data/deliverables")],
              )
            })
            let before : V = call(
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "readdir"), [
                  base,
                  obj([("recursive", v(true))]),
                ])
              }),
              "sort",
              [],
            )
            let preview : V = wait(() => {
              call(api, "act", [
                v("source-assignment-preview"),
                invoke(body.val, [board]),
              ])
            })
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                call(
                  wait(() => {
                    invoke(
                      prop(prop(api_bindings, "dependency_2"), "readdir"),
                      [base, obj([("recursive", v(true))])],
                    )
                  }),
                  "sort",
                  [],
                ),
                before,
              ],
            )
            |> ignore
            wait(() => {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "rejects",
                [
                  v(fn() -> V {
                    return call(api, "act", [
                      v("source-assignment"),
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
                      v("source-assignment"),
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
                v("source-assignment"),
                merge([
                  obj([]),
                  invoke(body.val, [board]),
                  obj([("previewDigest", prop(preview, "execution_digest"))]),
                ]),
              ])
            })
            @host.checked(() => invoke(tick, [])) |> ignore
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
                    v("source-assignment"),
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
              v(3),
            ])
            |> ignore
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "deepEqual",
              [
                prop(
                  wait(() => call(restarted, "state", [prop(board, "id")])),
                  "source",
                ),
                prop(board, "source"),
              ],
            )
            |> ignore
            for
              ref_value in entries(
                sequence(
                  spread([
                    sequence([v("source-plan.json")]),
                    v(
                      call(global_value("Array"), "from", [
                        invoke(refs.val, [board]),
                      ]),
                    ),
                  ]).cast(),
                ),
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
            let child_file : V = @host.checked(() => {
              call(
                prop(prop(api_bindings, "dependency_4"), "default"),
                "join",
                [base, prop(saved, "id"), v("inputs/facts.json")],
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
                v("source-assignment"),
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
                v("Local source assignments"),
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
                      v("source-assignment"),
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
            undef()
          })
        }),
      )
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "imported and pending-preparation parents reject both preview and save without native calls",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_12980 : V = arg_0
            let root : V = prop(group_12980, "root")
            let api : V = prop(group_12980, "api")
            let board : V = prop(group_12980, "board")
            let request : V = @host.checked(() => invoke(body.val, [board]))
            let preview : V = wait(() => {
              call(api, "act", [v("source-assignment-preview"), request])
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
            for
              action in entries(
                sequence([
                  v("source-assignment-preview"),
                  v("source-assignment"),
                ]),
              ) {
              wait(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "rejects",
                  [
                    v(fn() -> V {
                      return call(api, "act", [
                        action,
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
            }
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
            for
              action in entries(
                sequence([
                  v("source-assignment-preview"),
                  v("source-assignment"),
                ]),
              ) {
              wait(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "rejects",
                  [
                    v(fn() -> V {
                      return call(api, "act", [
                        action,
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
            }
            undef()
          })
        }),
      )
    }),
  ])
  |> ignore
  for marker in entries(sequence([v("projection"), v("prepare-intent")])) {
    invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
      v(
        "present corrupt " +
        string(marker) +
        " never masquerades as absent native state after preview",
      ),
      v(fn() -> V {
        return fixture(
          v(fn(arg_0 : V) -> V {
            promise(() => {
              let group_14068 : V = arg_0
              let root : V = prop(group_14068, "root")
              let api : V = prop(group_14068, "api")
              let board : V = prop(group_14068, "board")
              let request : V = @host.checked(() => invoke(body.val, [board]))
              let preview : V = wait(() => {
                call(api, "act", [v("source-assignment-preview"), request])
              })
              let base : V = @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [root, v("data/deliverables")],
                )
              })
              let run : V = @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [base, prop(board, "id")],
                )
              })
              let ref_value : V = if truthy(v(same(marker, v("projection")))) {
                v(
                  ".moonsuite/products/moonflow/runs/" +
                  string(prop(board, "id")) +
                  "/projection.json",
                )
              } else {
                v("runtime/prepare-intent.json")
              }
              let file : V = @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_4"), "default"),
                  "join",
                  [run, ref_value],
                )
              })
              let original : V = wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [run, v("handoff.json")],
                  ),
                ])
              })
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
              for
                content in entries(
                  sequence([
                    v("null\n"),
                    v("false\n"),
                    v("0\n"),
                    v("\"\"\n"),
                    v(""),
                    v("{broken"),
                  ]),
                ) {
                wait(() => {
                  invoke(
                    prop(prop(api_bindings, "dependency_2"), "writeFile"),
                    [file, content],
                  )
                })
                |> ignore
                for
                  action in entries(
                    sequence([
                      v("source-assignment-preview"),
                      v("source-assignment"),
                    ]),
                  ) {
                  wait(() => {
                    call(
                      prop(prop(api_bindings, "dependency_1"), "default"),
                      "rejects",
                      [
                        v(fn() -> V {
                          return call(api, "act", [
                            action,
                            merge([
                              obj([]),
                              request,
                              obj([
                                (
                                  "previewDigest",
                                  prop(preview, "execution_digest"),
                                ),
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
                }
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      wait(() => {
                        invoke(
                          prop(prop(api_bindings, "dependency_2"), "readdir"),
                          [base],
                        )
                      }),
                      "length",
                    ),
                    v(2),
                  ],
                )
                |> ignore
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
                            [run, v("handoff.json")],
                          ),
                        ],
                      )
                    }),
                    original,
                  ],
                )
                |> ignore
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    wait(() => {
                      invoke(
                        prop(prop(api_bindings, "dependency_2"), "readFile"),
                        [file, v("utf8")],
                      )
                    }),
                    content,
                  ],
                )
                |> ignore
              }
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "rm"), [file])
              })
              |> ignore
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "mkdir"), [file])
              })
              |> ignore
              for
                action in entries(
                  sequence([
                    v("source-assignment-preview"),
                    v("source-assignment"),
                  ]),
                ) {
                wait(() => {
                  call(
                    prop(prop(api_bindings, "dependency_1"), "default"),
                    "rejects",
                    [
                      v(fn() -> V {
                        return call(api, "act", [
                          action,
                          merge([
                            obj([]),
                            request,
                            obj([
                              (
                                "previewDigest",
                                prop(preview, "execution_digest"),
                              ),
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
              }
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "rm"), [
                  file,
                  obj([("recursive", v(true))]),
                ])
              })
              |> ignore
              wait(() => {
                invoke(prop(prop(api_bindings, "dependency_2"), "symlink"), [
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [root, v("missing-native-state")],
                  ),
                  file,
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
                wait(() => {
                  call(
                    prop(prop(api_bindings, "dependency_1"), "default"),
                    "rejects",
                    [
                      v(fn() -> V {
                        return call(api, "act", [
                          action,
                          merge([
                            obj([]),
                            request,
                            obj([
                              (
                                "previewDigest",
                                prop(preview, "execution_digest"),
                              ),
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
              }
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [
                  prop(
                    wait(() => {
                      invoke(
                        prop(prop(api_bindings, "dependency_2"), "readdir"),
                        [base],
                      )
                    }),
                    "length",
                  ),
                  v(2),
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
  for
    target in entries(
      sequence([
        v("source-plan.json"),
        v("selected-evidence"),
        v("unselected-evidence"),
      ]),
    ) {
    for fault in entries(sequence([v("changed"), v("missing"), v("symlink")])) {
      invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
        v(
          string(fault) +
          " " +
          string(target) +
          " blocks preview/save without a child",
        ),
        v(fn() -> V {
          return fixture(
            v(fn(arg_0 : V) -> V {
              promise(() => {
                let group_16128 : V = arg_0
                let root : V = prop(group_16128, "root")
                let api : V = prop(group_16128, "api")
                let board : V = prop(group_16128, "board")
                let preview : V = wait(() => {
                  call(api, "act", [
                    v("source-assignment-preview"),
                    invoke(body.val, [board]),
                  ])
                })
                let base : V = @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [root, v("data/deliverables")],
                  )
                })
                let ref_value : V = @host.checked(() => {
                  if truthy(v(same(target, v("source-plan.json")))) {
                    target
                  } else {
                    lookup(
                      invoke(refs.val, [board]),
                      if truthy(v(same(target, v("selected-evidence")))) {
                        v(0)
                      } else {
                        v(1)
                      },
                    )
                  }
                })
                let file : V = @host.checked(() => {
                  call(
                    prop(prop(api_bindings, "dependency_4"), "default"),
                    "join",
                    [base, prop(board, "id"), ref_value],
                  )
                })
                if truthy(v(same(fault, v("changed")))) {
                  wait(() => {
                    invoke(
                      prop(prop(api_bindings, "dependency_2"), "writeFile"),
                      [file, v("Changed")],
                    )
                  })
                  |> ignore
                } else {
                  let content : V = wait(() => {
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
                        [other, content],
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
                for
                  action in entries(
                    sequence([
                      v("source-assignment-preview"),
                      v("source-assignment"),
                    ]),
                  ) {
                  wait(() => {
                    call(
                      prop(prop(api_bindings, "dependency_1"), "default"),
                      "rejects",
                      [
                        v(fn() -> V {
                          return call(api, "act", [
                            action,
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
                }
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      wait(() => {
                        invoke(
                          prop(prop(api_bindings, "dependency_2"), "readdir"),
                          [base],
                        )
                      }),
                      "length",
                    ),
                    v(2),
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
  fill.val = v(fn(h : V, board : V) -> V {
    invoke(select_value.val, [h, v("[data-source-task]"), v("facts")]) |> ignore
    call(h, "check", [
      v(
        "[data-source-ref=\"" +
        string(lookup(invoke(refs.val, [board]), v(0))) +
        "\"]",
      ),
    ])
    |> ignore
    call(h, "input", [v("sourceReason"), v("Verify selected facts")]) |> ignore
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
      "mounted source editor previews actual task mapping, invalidates changed reason/selection, and saves",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_17737 : V = arg_0
            let api : V = prop(group_17737, "api")
            let board : V = prop(group_17737, "board")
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
              @host.checked(() => invoke(fill.val, [h, board])) |> ignore
              wait(() => call(h, "click", [v("source-assignment-preview")]))
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(h, "get", [v("[data-action=\"source-assignment\"]")]),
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
                      v("Added sources: facts.md"),
                      v(""),
                    ]),
                  ],
                )
              })
              |> ignore
              let stale_save : V = @host.checked(() => {
                call(h, "get", [v("[data-action=\"source-assignment\"]")])
              })
              @host.checked(() => {
                call(h, "input", [
                  v("sourceReason"),
                  v("<script>new reason</script>"),
                ])
              })
              |> ignore
              wait(() => call(prop(stale_save, "events"), "click", []))
              |> ignore
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(wait(() => call(api, "list", [])), "length"), v(2)],
              )
              |> ignore
              wait(() => call(h, "click", [v("source-assignment-preview")]))
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "match",
                  [
                    prop(prop(h, "host"), "innerHTML"),
                    make(global_value("RegExp"), [
                      v("&lt;script&gt;new reason&lt;\\/script&gt;"),
                      v(""),
                    ]),
                  ],
                )
              })
              |> ignore
              @host.checked(() => {
                call(h, "check", [
                  v(
                    "[data-source-ref=\"" +
                    string(lookup(invoke(refs.val, [board]), v(1))) +
                    "\"]",
                  ),
                ])
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(h, "get", [v("[data-action=\"source-assignment\"]")]),
                      "disabled",
                    ),
                    v(true),
                  ],
                )
              })
              |> ignore
              wait(() => call(h, "click", [v("source-assignment-preview")]))
              |> ignore
              @host.checked(() => {
                invoke(select_value.val, [
                  h,
                  v("[data-source-task]"),
                  v("alternatives"),
                ])
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(h, "get", [v("[data-action=\"source-assignment\"]")]),
                      "disabled",
                    ),
                    v(true),
                  ],
                )
              })
              |> ignore
              @host.checked(() => invoke(fill.val, [h, board])) |> ignore
              wait(() => call(h, "click", [v("source-assignment-preview")]))
              |> ignore
              wait(() => call(h, "click", [v("source-assignment")])) |> ignore
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "equal",
                [prop(wait(() => call(api, "list", [])), "length"), v(3)],
              )
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "match",
                  [
                    prop(prop(h, "host"), "innerHTML"),
                    make(global_value("RegExp"), [
                      v("Source assignment history"),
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
    v("board switch and detached controls cannot apply previous task sources"),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_19180 : V = arg_0
            let api : V = prop(group_19180, "api")
            let board : V = prop(group_19180, "board")
            let original : V = prop(group_19180, "original")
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
              @host.checked(() => invoke(fill.val, [h, board])) |> ignore
              wait(() => call(h, "click", [v("source-assignment-preview")]))
              |> ignore
              let stale_save : V = @host.checked(() => {
                call(h, "get", [v("[data-action=\"source-assignment\"]")])
              })
              let stale_file : V = @host.checked(() => {
                call(h, "get", [
                  v(
                    "[data-source-ref=\"" +
                    string(lookup(invoke(refs.val, [board]), v(0))) +
                    "\"]",
                  ),
                ])
              })
              @host.checked(() => {
                invoke(select_value.val, [
                  h,
                  v("[data-select]"),
                  prop(original, "id"),
                ])
              })
              |> ignore
              wait(() => call(prop(stale_save, "events"), "click", []))
              |> ignore
              @host.checked(() => put(stale_file, "checked", v(false)))
              |> ignore
              @host.checked(() => {
                call(prop(stale_file, "events"), "change", [
                  obj([("target", stale_file)]),
                ])
              })
              |> ignore
              @host.checked(() => {
                call(
                  prop(prop(api_bindings, "dependency_1"), "default"),
                  "equal",
                  [
                    prop(
                      call(h, "get", [v("[data-action=\"source-assignment\"]")]),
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
      sequence([v("source-assignment-cancel"), v("cancel-draft"), v("dispose")]),
    ) {
    invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
      v(
        string(cancel) +
        " prevents a late source preview from restoring discarded state",
      ),
      v(fn() -> V {
        return fixture(
          v(fn(arg_0 : V) -> V {
            promise(() => {
              let group_20085 : V = arg_0
              let api : V = prop(group_20085, "api")
              let board : V = prop(group_20085, "board")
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
                        call(url, "endsWith", [v("/source-assignment-preview")])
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
                @host.checked(() => {
                  invoke(select_value.val, [
                    h,
                    v("[data-select]"),
                    prop(board, "id"),
                  ])
                })
                |> ignore
                @host.checked(() => invoke(fill.val, [h, board])) |> ignore
                let pending : V = @host.checked(() => {
                  call(h, "click", [v("source-assignment-preview")])
                })
                wait(() => invoke(turn.val, [])) |> ignore
                if truthy(v(same(cancel, v("dispose")))) {
                  @host.checked(() => invoke(dispose, [])) |> ignore
                } else {
                  wait(() => call(h, "click", [cancel])) |> ignore
                  @host.checked(() => invoke(fill.val, [h, board])) |> ignore
                  @host.checked(() => {
                    call(h, "input", [v("sourceReason"), v("Newer draft")])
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
                          call(h, "get", [
                            v("[data-action=\"source-assignment\"]"),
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
                      [
                        prop(
                          call(h, "get", [v("[data-field=\"sourceReason\"]")]),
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
  }
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "repeated saves serialize; save cannot be cancelled as if no child exists",
    ),
    v(fn() -> V {
      return fixture(
        v(fn(arg_0 : V) -> V {
          promise(() => {
            let group_21284 : V = arg_0
            let api : V = prop(group_21284, "api")
            let board : V = prop(group_21284, "board")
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
                      call(url, "endsWith", [v("/source-assignment")])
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
              @host.checked(() => {
                invoke(select_value.val, [
                  h,
                  v("[data-select]"),
                  prop(board, "id"),
                ])
              })
              |> ignore
              @host.checked(() => invoke(fill.val, [h, board])) |> ignore
              wait(() => call(h, "click", [v("source-assignment-preview")]))
              |> ignore
              let old : V = @host.checked(() => {
                call(h, "get", [v("[data-action=\"source-assignment\"]")])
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
                        v("[data-action=\"source-assignment-cancel\"]"),
                      ]),
                      "disabled",
                    ),
                    v(true),
                  ],
                )
              })
              |> ignore
              wait(() => call(h, "click", [v("source-assignment-cancel")]))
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
                [prop(wait(() => call(api, "list", [])), "length"), v(3)],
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
      "editor is absent on boards without sources, imported boards and rework scopes",
    ),
    v(fn() -> V {
      let original : V = invoke(
        prop(prop(api_bindings, "dependency_5"), "compileDeliverable"),
        [options.val],
      )
      let base : V = obj([
        ("entries", sequence([])),
        ("selected", prop(original, "id")),
        ("draft", obj([])),
        ("busy", v(false)),
      ])
      for
        item in entries(
          sequence([
            obj([
              ("id", prop(original, "id")),
              ("source", prop(original, "source")),
              ("tasks", prop(prop(original, "source"), "tasks")),
              ("status", v("in_progress")),
            ]),
            obj([
              ("id", prop(original, "id")),
              (
                "source",
                merge([
                  obj([]),
                  prop(original, "source"),
                  obj([("local_evidence", undef())]),
                ]),
              ),
              ("tasks", prop(prop(original, "source"), "tasks")),
              ("status", v("awaiting_import")),
            ]),
            obj([
              ("id", prop(original, "id")),
              (
                "source",
                merge([
                  obj([]),
                  prop(original, "source"),
                  obj([
                    (
                      "rework",
                      obj([
                        ("invalidated_task_ids", sequence([v("draft")])),
                        ("retained", sequence([])),
                      ]),
                    ),
                  ]),
                ]),
              ),
              ("tasks", prop(prop(original, "source"), "tasks")),
              ("status", v("awaiting_import")),
            ]),
          ]),
        ) {
        call(
          prop(prop(api_bindings, "dependency_1"), "default"),
          "doesNotMatch",
          [
            invoke(
              prop(prop(api_bindings, "dependency_8"), "renderDeliverablePanel"),
              [merge([obj([]), base, obj([("entries", sequence([item]))])])],
            ),
            make(global_value("RegExp"), [v("data-source-task"), v("")]),
          ],
        )
        |> ignore
      }
      undef()
    }),
  ])
  |> ignore
  obj([])
}
