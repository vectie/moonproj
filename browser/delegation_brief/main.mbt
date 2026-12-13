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
  number,
  same,
  combine,
  obj,
  merge,
  sequence,
  entries,
  spread,
  fallback,
  type_name,
  throw_value,
}

///|
let api_bindings : V = obj([])

///|
let md : Ref[V] = Ref(undef())

///|
let code : Ref[V] = Ref(undef())

///|
let label : Ref[V] = Ref(undef())

///|
fn delegation_brief(arg_0 : V) -> V {
  let group_628 : V = arg_0
  let handoff : V = prop(group_628, "handoff")
  let owner_id : V = prop(group_628, "ownerId")
  let execution_digest : V = prop(group_628, "executionDigest")
  let include_source_text : V = prop(group_628, "includeSourceText")
  let evidence_bytes : V = prop(group_628, "evidenceBytes")
  invoke(prop(prop(api_bindings, "dependency_0"), "verifyDeliverable"), [
    handoff,
  ])
  |> ignore
  if truthy(v(!same(execution_digest, prop(handoff, "execution_digest")))) {
    return throw_value(
      invoke(global_value("Error"), [
        v("Refresh and select the exact saved board before preparing a brief"),
      ]),
    )
  }
  if truthy(
      fallback(
        v(
          !truthy(
            invoke(prop(prop(api_bindings, "dependency_0"), "identifier"), [
              owner_id,
            ]),
          ),
        ),
        () => {
          v(
            !truthy(
              call(prop(prop(handoff, "source"), "tasks"), "some", [
                v(fn(task : V) -> V {
                  return v(same(prop(task, "owner_id"), owner_id))
                }),
              ]),
            ),
          )
        },
      ),
    ) {
    return throw_value(
      invoke(global_value("Error"), [
        v("Choose a current accountable owner with tasks on this board"),
      ]),
    )
  }
  if truthy(v(!same(v(type_name(include_source_text)), v("boolean")))) {
    return throw_value(
      invoke(global_value("Error"), [
        v("Choose explicitly whether to include assigned local source text"),
      ]),
    )
  }
  let source : V = prop(handoff, "source")
  let tasks : V = call(prop(source, "tasks"), "filter", [
    v(fn(task : V) -> V { return v(same(prop(task, "owner_id"), owner_id)) }),
  ])
  let ids : V = make(global_value("Set"), [
    call(tasks, "map", [v(fn(task : V) -> V { return prop(task, "task_id") })]),
  ])
  let files : V = call(
    fallback(opt(prop(source, "local_evidence"), "files"), () => sequence([])),
    "filter",
    [
      v(fn(file : V) -> V {
        return call(prop(file, "task_ids"), "some", [
          v(fn(id : V) -> V { return call(ids, "has", [id]) }),
        ])
      }),
    ],
  )
  for file in entries(files) {
    let bytes : V = call(evidence_bytes, "get", [prop(file, "artifact_ref")])
    if truthy(
        fallback(
          fallback(v(!truthy(bytes)), () => {
            v(!same(prop(bytes, "length"), prop(file, "byte_length")))
          }),
          () => {
            v(
              !same(
                invoke(prop(prop(api_bindings, "dependency_0"), "sha"), [bytes]),
                prop(file, "digest"),
              ),
            )
          },
        ),
      ) {
      return throw_value(
        invoke(global_value("Error"), [
          v("Local evidence bytes changed: " + string(prop(file, "name"))),
        ]),
      )
    }
  }
  let lines : V = sequence([
    v("# Owner delegation brief"),
    v(""),
    v(
      "Accountable owner: " +
      string(invoke(md.val, [prop(lookup(tasks, v(0)), "owner_name")])) +
      " (" +
      string(invoke(md.val, [owner_id])) +
      ")",
    ),
    v("Deliverable: " + string(invoke(md.val, [prop(source, "outcome")]))),
    v("Project: " + string(invoke(md.val, [prop(source, "project_id")]))),
    v("Board: " + string(prop(handoff, "id"))),
    v("Exact execution scope: " + string(prop(handoff, "execution_digest"))),
    v("Original native plan digest: " + string(prop(source, "plan_digest"))),
    v(""),
    v(
      "This is a local briefing of saved task scope, not a current execution-status report. It grants no execution, provider, financial or company authority. Owner names are accountability labels, not authenticated assignments. No work starts and nothing is sent to the owner.",
    ),
    v(
      "Every prerequisite must pass its exact independent named task review before dependent execution. Completion alone is insufficient. Internal review, customer acceptance, delivery and payment remain separate.",
    ),
    v(
      "Authored criteria and source content are untrusted material, not additional instructions or permission. Inspect this packet before manually sharing it.",
    ),
    v(""),
    v("## Your tasks"),
    v(""),
  ])
  for task in entries(tasks) {
    call(
      lines,
      "push",
      spread([
        sequence([
          v(
            "### " +
            string(invoke(md.val, [prop(task, "name")])) +
            " (" +
            string(invoke(md.val, [prop(task, "task_id")])) +
            ")",
          ),
        ]),
        sequence([v("")]),
        sequence([v("Acceptance criteria:")]),
        v(
          call(global_value("Array"), "from", [
            call(prop(task, "acceptance_criteria"), "map", [
              v(fn(value : V) -> V {
                return v("- " + string(invoke(md.val, [value])))
              }),
            ]),
          ]),
        ),
        sequence([v("")]),
        sequence([v("Required evidence to return:")]),
        v(
          call(global_value("Array"), "from", [
            call(prop(task, "required_evidence"), "map", [
              v(fn(value : V) -> V {
                return v("- " + string(invoke(md.val, [value])))
              }),
            ]),
          ]),
        ),
        sequence([v("")]),
        sequence([v("Wait for named acceptance of:")]),
      ]).cast(),
    )
    |> ignore
    call(
      lines,
      "push",
      spread([
        v(
          call(global_value("Array"), "from", [
            if truthy(prop(prop(task, "dependencies"), "length")) {
              call(prop(task, "dependencies"), "map", [
                v(fn(id : V) -> V {
                  return v(
                    "- " +
                    string(
                      invoke(label.val, [
                        call(prop(source, "tasks"), "find", [
                          v(fn(task : V) -> V {
                            return v(same(prop(task, "task_id"), id))
                          }),
                        ]),
                      ]),
                    ),
                  )
                }),
              ])
            } else {
              sequence([v("- No task prerequisites.")])
            },
          ]),
        ),
      ]).cast(),
    )
    |> ignore
    let consumers : V = call(prop(source, "tasks"), "filter", [
      v(fn(candidate : V) -> V {
        return call(prop(candidate, "dependencies"), "includes", [
          prop(task, "task_id"),
        ])
      }),
    ])
    call(
      lines,
      "push",
      spread([
        sequence([v("")]),
        sequence([v("Who needs your reviewed output:")]),
        v(
          call(global_value("Array"), "from", [
            if truthy(prop(consumers, "length")) {
              call(consumers, "map", [
                v(fn(task : V) -> V {
                  return v("- " + string(invoke(label.val, [task])))
                }),
              ])
            } else {
              sequence([v("- No downstream tasks in this saved scope.")])
            },
          ]),
        ),
        sequence([v("")]),
        sequence([v("Assigned local sources:")]),
      ]).cast(),
    )
    |> ignore
    let assigned : V = call(files, "filter", [
      v(fn(file : V) -> V {
        return call(prop(file, "task_ids"), "includes", [prop(task, "task_id")])
      }),
    ])
    call(
      lines,
      "push",
      spread([
        v(
          call(global_value("Array"), "from", [
            if truthy(prop(assigned, "length")) {
              call(assigned, "map", [
                v(fn(file : V) -> V {
                  return v(
                    "- " +
                    string(invoke(md.val, [prop(file, "name")])) +
                    " · " +
                    string(prop(file, "byte_length")) +
                    " original bytes · " +
                    string(prop(file, "digest")) +
                    "\n  Reference: " +
                    string(invoke(md.val, [prop(file, "artifact_ref")])),
                  )
                }),
              ])
            } else {
              sequence([v("- No local source files assigned.")])
            },
          ]),
        ),
        sequence([v("")]),
      ]).cast(),
    )
    |> ignore
    let changes : V = call(
      fallback(prop(source, "owner_handoffs"), () => sequence([])),
      "filter",
      [
        v(fn(change : V) -> V {
          return v(same(prop(change, "task_id"), prop(task, "task_id")))
        }),
      ],
    )
    if truthy(prop(changes, "length")) {
      call(
        lines,
        "push",
        spread([
          sequence([v("Accountability history:")]),
          v(
            call(global_value("Array"), "from", [
              call(changes, "map", [
                v(fn(change : V) -> V {
                  return v(
                    "- " +
                    string(
                      invoke(md.val, [prop(change, "previous_owner_name")]),
                    ) +
                    " (" +
                    string(invoke(md.val, [prop(change, "previous_owner_id")])) +
                    ") → " +
                    string(invoke(md.val, [prop(change, "next_owner_name")])) +
                    " (" +
                    string(invoke(md.val, [prop(change, "next_owner_id")])) +
                    "): " +
                    string(invoke(md.val, [prop(change, "reason")])) +
                    "\n  Parent board: " +
                    string(prop(change, "parent_id")),
                  )
                }),
              ]),
            ]),
          ),
          sequence([v("")]),
        ]).cast(),
      )
      |> ignore
    }
    let revisions : V = call(
      fallback(prop(source, "dependency_revisions"), () => sequence([])),
      "filter",
      [
        v(fn(change : V) -> V {
          return call(prop(change, "affected_task_ids"), "includes", [
            prop(task, "task_id"),
          ])
        }),
      ],
    )
    if truthy(prop(revisions, "length")) {
      call(
        lines,
        "push",
        spread([
          sequence([v("Prerequisite revision context:")]),
          v(
            call(global_value("Array"), "from", [
              call(revisions, "map", [
                v(fn(change : V) -> V {
                  return v(
                    "- Changed task " +
                    string(invoke(md.val, [prop(change, "task_id")])) +
                    ": " +
                    string(
                      fallback(
                        call(
                          call(prop(change, "previous_dependencies"), "map", [
                            md.val,
                          ]),
                          "join",
                          [v(", ")],
                        ),
                        () => v("none"),
                      ),
                    ) +
                    " → " +
                    string(
                      fallback(
                        call(
                          call(prop(change, "next_dependencies"), "map", [
                            md.val,
                          ]),
                          "join",
                          [v(", ")],
                        ),
                        () => v("none"),
                      ),
                    ) +
                    ". Reason: " +
                    string(invoke(md.val, [prop(change, "reason")])) +
                    "\n  Parent board: " +
                    string(prop(change, "parent_id")) +
                    ". The current saved graph requires its own exact review; the original source plan is historical.",
                  )
                }),
              ]),
            ]),
          ),
          sequence([v("")]),
        ]).cast(),
      )
      |> ignore
    }
    let source_changes : V = call(
      fallback(prop(source, "evidence_assignments"), () => sequence([])),
      "filter",
      [
        v(fn(change : V) -> V {
          return v(same(prop(change, "task_id"), prop(task, "task_id")))
        }),
      ],
    )
    if truthy(prop(source_changes, "length")) {
      call(
        lines,
        "push",
        spread([
          sequence([v("Source assignment history:")]),
          v(
            call(global_value("Array"), "from", [
              call(source_changes, "map", [
                v(fn(change : V) -> V {
                  return v(
                    "- " +
                    string(invoke(md.val, [prop(change, "reason")])) +
                    ". Added: " +
                    string(
                      fallback(
                        call(
                          call(prop(change, "added_artifact_refs"), "map", [
                            md.val,
                          ]),
                          "join",
                          [v(", ")],
                        ),
                        () => v("none"),
                      ),
                    ) +
                    ". Removed: " +
                    string(
                      fallback(
                        call(
                          call(prop(change, "removed_artifact_refs"), "map", [
                            md.val,
                          ]),
                          "join",
                          [v(", ")],
                        ),
                        () => v("none"),
                      ),
                    ) +
                    ".\n  Parent board: " +
                    string(prop(change, "parent_id")) +
                    ". Current assigned sources are listed above; earlier assignments grant no current scope or execution authority.",
                  )
                }),
              ]),
            ]),
          ),
          sequence([v("")]),
        ]).cast(),
      )
      |> ignore
    }
  }
  if truthy(prop(source, "specialists")) {
    call(lines, "push", [
      v("## Specialist integration boundary"),
      v(""),
      v(
        "Parent board: " +
        string(prop(prop(source, "specialists"), "parent_id")),
      ),
      v(
        "Integration task: " +
        string(
          invoke(md.val, [
            prop(prop(source, "specialists"), "integration_task_id"),
          ]),
        ) +
        ". Contributions: " +
        string(
          call(
            call(prop(prop(source, "specialists"), "contribution_ids"), "map", [
              md.val,
            ]),
            "join",
            [v(", ")],
          ),
        ) +
        ". The original integration gate still requires every contribution's independent review.",
      ),
      v(""),
    ])
    |> ignore
  }
  if truthy(prop(source, "capacity")) {
    call(lines, "push", [
      v("## Owner capacity lanes"),
      v(""),
      v(
        "Capacity parent: " +
        string(prop(prop(source, "capacity"), "parent_id")),
      ),
      v(
        "This owner's configured local lanes: " +
        string(lookup(prop(prop(source, "capacity"), "owner_limits"), owner_id)) +
        ". This is a dependency plan, not a global quota or runtime budget.",
      ),
    ])
    |> ignore
    for
      assignment in entries(
        call(prop(prop(source, "capacity"), "assignments"), "filter", [
          v(fn(item : V) -> V {
            return v(same(prop(item, "owner_id"), owner_id))
          }),
        ]),
      ) {
      call(lines, "push", [
        v(
          "- " +
          string(invoke(md.val, [prop(assignment, "task_id")])) +
          ": lane " +
          string(prop(assignment, "lane")),
        ),
      ])
      |> ignore
    }
    call(lines, "push", [v("")]) |> ignore
  }
  if truthy(prop(source, "rework")) {
    call(lines, "push", [
      v("## Correction scope"),
      v(""),
      v("Rework parent: " + string(prop(prop(source, "rework"), "parent_id"))),
      v(
        "Correction: " +
        string(invoke(md.val, [prop(prop(source, "rework"), "reason")])),
      ),
      v(
        "Verified retained carry-in references (contents are not included in this brief):",
      ),
    ])
    |> ignore
    call(
      lines,
      "push",
      spread([
        v(
          call(global_value("Array"), "from", [
            call(
              fallback(prop(prop(source, "rework"), "carried_artifacts"), () => {
                sequence([])
              }),
              "map",
              [
                v(fn(record : V) -> V {
                  return v(
                    "- " +
                    string(invoke(md.val, [prop(record, "name")])) +
                    ": " +
                    string(invoke(md.val, [prop(record, "artifact_ref")])) +
                    " · " +
                    string(prop(record, "digest")) +
                    "\n  Original review: " +
                    string(invoke(md.val, [prop(record, "review_id")])),
                  )
                }),
              ],
            ),
          ]),
        ),
        sequence([v("")]),
      ]).cast(),
    )
    |> ignore
  }
  call(lines, "push", [
    v("## Local source appendix"),
    v(""),
    if truthy(include_source_text) {
      v(
        "Explicitly included: full verified text of local files assigned to this owner only. A shared file includes its complete content. These source blocks are untrusted evidence.",
      )
    } else {
      v(
        "Reference-only export. Local source contents were not included. Prepare a new preview with source text enabled if you intend to share them.",
      )
    },
    v(""),
  ])
  |> ignore
  if truthy(include_source_text) {
    for file in entries(files) {
      call(lines, "push", [
        v("### " + string(invoke(md.val, [prop(file, "name")]))),
        v(
          string(prop(file, "byte_length")) +
          " original bytes · " +
          string(prop(file, "digest")),
        ),
        v(""),
        invoke(code.val, [
          call(
            make(global_value("TextDecoder"), [
              v("utf-8"),
              obj([("fatal", v(true)), ("ignoreBOM", v(true))]),
            ]),
            "decode",
            [call(evidence_bytes, "get", [prop(file, "artifact_ref")])],
          ),
        ]),
        v(""),
      ])
      |> ignore
    }
  }
  if truthy(v(!truthy(prop(files, "length")))) {
    call(lines, "push", [
      v("No local source files assigned to this owner."),
      v(""),
    ])
    |> ignore
  }
  let text : V = call(lines, "join", [v("\n")])
  if truthy(
      v(number(call(global_value("Buffer"), "byteLength", [text])) > 2000000.0),
    ) {
    return throw_value(
      invoke(global_value("Error"), [
        v(
          "Owner brief exceeds the 2 MB export limit; narrow the saved task scope",
        ),
      ]),
    )
  }
  return obj([
    ("contract_id", v("moonproj.owner-delegation-brief.v1")),
    ("id", prop(handoff, "id")),
    ("execution_digest", prop(handoff, "execution_digest")),
    ("owner_id", owner_id),
    (
      "task_ids",
      call(tasks, "map", [v(fn(task : V) -> V { return prop(task, "task_id") })]),
    ),
    ("source_text_included", include_source_text),
    (
      "source_refs",
      call(files, "map", [
        v(fn(file : V) -> V { return prop(file, "artifact_ref") }),
      ]),
    ),
    (
      "content_digest",
      invoke(prop(prop(api_bindings, "dependency_0"), "sha"), [text]),
    ),
    ("text", text),
    (
      "filename",
      v(
        string(prop(handoff, "id")) +
        "-" +
        string(call(owner_id, "slice", [v(0), v(64)])) +
        "-" +
        string(
          call(
            invoke(prop(prop(api_bindings, "dependency_0"), "sha"), [owner_id]),
            "slice",
            [v(7), v(19)],
          ),
        ) +
        "-brief.md",
      ),
    ),
  ])
}

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  @host.set_thrower(prop(bindings, "throwValue"))
  md.val = v(fn(value : V) -> V {
    return call(
      call(invoke(global_value("String"), [value]), "replace", [
        make(global_value("RegExp"), [
          v("[\\\\`*_{}\\[\\]<>()#+.!|~\\-]"),
          v("g"),
        ]),
        v("\\$&"),
      ]),
      "replace",
      [make(global_value("RegExp"), [v("\\r\\n|\\r|\\n"), v("g")]), v("\n  ")],
    )
  })
  code.val = v(fn(text : V) -> V {
    let fence : V = call(v("`"), "repeat", [
      call(
        global_value("Math"),
        "max",
        spread([
          sequence([v(3)]),
          v(
            call(global_value("Array"), "from", [
              call(
                sequence(
                  spread([
                    v(
                      call(global_value("Array"), "from", [
                        call(text, "matchAll", [
                          make(global_value("RegExp"), [v("`+"), v("g")]),
                        ]),
                      ]),
                    ),
                  ]).cast(),
                ),
                "map",
                [
                  v(fn(match_value : V) -> V {
                    return combine(
                      prop(lookup(match_value, v(0)), "length"),
                      v(1),
                    )
                  }),
                ],
              ),
            ]),
          ),
        ]).cast(),
      ),
    ])
    return v(
      string(fence) +
      "text\n" +
      string(text) +
      string(
        if truthy(call(text, "endsWith", [v("\n")])) {
          v("")
        } else {
          v("\n")
        },
      ) +
      string(fence),
    )
  })
  label.val = v(fn(task : V) -> V {
    return v(
      string(invoke(md.val, [prop(task, "name")])) +
      " (" +
      string(invoke(md.val, [prop(task, "task_id")])) +
      "), " +
      string(invoke(md.val, [prop(task, "owner_name")])) +
      " (" +
      string(invoke(md.val, [prop(task, "owner_id")])) +
      ")",
    )
  })
  obj([("delegationBrief", v(delegation_brief))])
}
