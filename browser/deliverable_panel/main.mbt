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
  spread,
  fallback,
  coalesce,
  then_value,
  default_value,
  optional_method,
  optional_invoke,
  optional_lookup,
  type_name,
  wait,
  promise,
  scalar,
  wrap_exception,
  wrap_async,
  fallthrough,
  absent,
}

///|
let api_bindings : V = obj([])

///|
let esc : Ref[V] = Ref(undef())

///|
fn read_evidence_files(files : V) -> V {
  promise(() => {
    if truthy(v(scalar(files, "length") > 12.0)) {
      return @host.reject(
        invoke(global_value("Error"), [
          v("Choose at most 12 local evidence files"),
        ]),
      )
    }
    let mut total : V = v(0)
    let names : V = @host.checked(() => make(global_value("Set"), []))
    let result_value : V = sequence([])
    for file in entries(files) {
      if truthy(
          @host.checked(() => {
            fallback(
              fallback(
                fallback(
                  v(
                    !truthy(
                      call(
                        make(global_value("RegExp"), [
                          v("\\.(txt|md|markdown|json|csv)$"),
                          v("i"),
                        ]),
                        "test",
                        [prop(file, "name")],
                      ),
                    ),
                  ),
                  () => v(scalar(prop(file, "name"), "length") > 120.0),
                ),
                () => {
                  call(
                    make(global_value("RegExp"), [
                      v("[\\\\/\\x00-\\x1f\\x7f]"),
                      v(""),
                    ]),
                    "test",
                    [prop(file, "name")],
                  )
                },
              ),
              () => call(names, "has", [prop(file, "name")]),
            )
          }),
        ) {
        return @host.reject(
          invoke(global_value("Error"), [
            v(
              "Choose unique TXT, MD, Markdown, JSON or CSV filenames without paths",
            ),
          ]),
        )
      }
      @host.checked(() => call(names, "add", [prop(file, "name")])) |> ignore
      if truthy(
          fallback(
            fallback(v(!truthy(prop(file, "size"))), () => {
              v(number(prop(file, "size")) > 131072.0)
            }),
            () => {
              v(
                number(
                  {
                    total = combine(total, prop(file, "size"))
                    total
                  },
                ) >
                262144.0,
              )
            },
          ),
        ) {
        return @host.reject(
          invoke(global_value("Error"), [
            v("Use nonempty files, at most 128 KiB each and 256 KiB total"),
          ]),
        )
      }
      let bytes : V = make(global_value("Uint8Array"), [
        wait(() => call(file, "arrayBuffer", [])),
      ])
      if truthy(v(!same(prop(bytes, "length"), prop(file, "size")))) {
        return @host.reject(
          invoke(global_value("Error"), [
            v("Selected file changed while reading; choose it again"),
          ]),
        )
      }
      let mut text : V = undef()
      let attempted = wrap_async(() => {
        @host.checked(() => {
          text = call(
            make(global_value("TextDecoder"), [
              v("utf-8"),
              obj([("fatal", v(true)), ("ignoreBOM", v(true))]),
            ]),
            "decode",
            [bytes],
          )
          text
        })
        |> ignore
        fallthrough
      })
      match attempted {
        Ok(value) => if !same(value, fallthrough) { return value }
        Err(thrown) => {
          ignore(thrown)
          return @host.reject(
            invoke(global_value("Error"), [
              v("Evidence must contain valid UTF-8 text"),
            ]),
          )
        }
      }
      if truthy(
          @host.checked(() => {
            call(
              make(global_value("RegExp"), [
                v("[\\x00-\\x08\\x0b\\x0c\\x0e-\\x1f\\x7f]"),
                v(""),
              ]),
              "test",
              [text],
            )
          }),
        ) {
        return @host.reject(
          invoke(global_value("Error"), [
            v("Evidence contains unsupported binary control characters"),
          ]),
        )
      }
      let mut binary : V = v("")
      for byte in entries(bytes) {
        @host.checked(() => {
          binary = combine(
            binary,
            call(global_value("String"), "fromCharCode", [byte]),
          )
          binary
        })
        |> ignore
      }
      let digest : V = v(
        "sha256:" +
        string(
          call(
            call(global_value("Array"), "from", [
              make(global_value("Uint8Array"), [
                wait(() => {
                  call(prop(global_value("crypto"), "subtle"), "digest", [
                    v("SHA-256"),
                    bytes,
                  ])
                }),
              ]),
              v(fn(b : V) -> V {
                return call(call(b, "toString", [v(16)]), "padStart", [
                  v(2),
                  v("0"),
                ])
              }),
            ]),
            "join",
            [v("")],
          ),
        ),
      )
      @host.checked(() => {
        call(result_value, "push", [
          obj([
            ("name", prop(file, "name")),
            ("content_base64", invoke(global_value("btoa"), [binary])),
            ("task_ids", sequence([])),
            ("text", text),
            ("digest", digest),
            ("byte_length", prop(bytes, "length")),
            ("inspected", v(false)),
          ]),
        ])
      })
      |> ignore
    }
    return result_value
  })
}

///|
fn evidence_mapping(source : V, arg_1 : V) -> V {
  let inspect : V = default_value(arg_1, () => v(false))
  let files : V = fallback(opt(opt(source, "local_evidence"), "files"), () => {
    sequence([])
  })
  return v(
    "<ul>" +
    string(
      call(
        call(fallback(opt(source, "tasks"), () => sequence([])), "map", [
          v(fn(task : V) -> V {
            return v(
              "<li><strong>" +
              string(invoke(esc.val, [prop(task, "name")])) +
              "</strong> (" +
              string(invoke(esc.val, [prop(task, "task_id")])) +
              ") · " +
              string(invoke(esc.val, [prop(task, "owner_name")])) +
              " (" +
              string(invoke(esc.val, [prop(task, "owner_id")])) +
              ")<br>Prerequisites: " +
              string(
                invoke(esc.val, [
                  fallback(
                    call(prop(task, "dependencies"), "join", [v(", ")]),
                    () => v("none"),
                  ),
                ]),
              ) +
              "<br>Acceptance: " +
              string(
                invoke(esc.val, [
                  call(prop(task, "acceptance_criteria"), "join", [v("; ")]),
                ]),
              ) +
              "<br>Required outputs: " +
              string(
                invoke(esc.val, [
                  call(prop(task, "required_evidence"), "join", [v("; ")]),
                ]),
              ) +
              "<ul>" +
              string(
                fallback(
                  call(
                    call(
                      call(files, "filter", [
                        v(fn(file : V) -> V {
                          return call(prop(file, "task_ids"), "includes", [
                            prop(task, "task_id"),
                          ])
                        }),
                      ]),
                      "map",
                      [
                        v(fn(file : V) -> V {
                          return v(
                            "<li>" +
                            string(invoke(esc.val, [prop(file, "name")])) +
                            " · " +
                            string(prop(file, "byte_length")) +
                            " bytes · " +
                            string(invoke(esc.val, [prop(file, "digest")])) +
                            "<br>" +
                            string(
                              invoke(esc.val, [prop(file, "artifact_ref")]),
                            ) +
                            string(
                              if truthy(inspect) {
                                v(
                                  "<button type=\"button\" data-action=\"inspect-evidence\" data-artifact=\"" +
                                  string(
                                    invoke(esc.val, [prop(file, "artifact_ref")]),
                                  ) +
                                  "\">Inspect saved " +
                                  string(invoke(esc.val, [prop(file, "name")])) +
                                  "</button>",
                                )
                              } else {
                                v("")
                              },
                            ) +
                            "</li>",
                          )
                        }),
                      ],
                    ),
                    "join",
                    [v("")],
                  ),
                  () => v("<li>No local evidence assigned</li>"),
                ),
              ) +
              "</ul></li>",
            )
          }),
        ]),
        "join",
        [v("")],
      ),
    ) +
    "</ul>",
  )
}

///|
fn specialist_rows(item : V, arg_1 : V, arg_2 : V) -> V {
  let count : V = default_value(arg_1, () => v(2))
  let existing : V = default_value(arg_2, () => sequence([]))
  let owners : V = sequence(
    spread([
      v(
        call(global_value("Array"), "from", [
          make(global_value("Set"), [
            call(fallback(opt(item, "tasks"), () => sequence([])), "map", [
              v(fn(t : V) -> V { return prop(t, "owner_id") }),
            ]),
          ]),
        ]),
      ),
    ]).cast(),
  )
  let ids : V = make(global_value("Set"), [
    sequence(
      spread([
        v(
          call(global_value("Array"), "from", [
            call(fallback(opt(item, "tasks"), () => sequence([])), "map", [
              v(fn(t : V) -> V { return prop(t, "task_id") }),
            ]),
          ]),
        ),
        v(
          call(global_value("Array"), "from", [
            call(existing, "map", [
              v(fn(t : V) -> V { return prop(t, "task_id") }),
            ]),
          ]),
        ),
      ]).cast(),
    ),
  ])
  return call(global_value("Array"), "from", [
    obj([("length", count)]),
    v(fn(__value : V, index : V) -> V {
      let mut n : V = v(1)
      while truthy(call(ids, "has", [v("specialist-" + string(n))])) {
        ({
          let prior = n
          ({
            n = combine(n, v(1))
            n
          })
          |> ignore
          prior
        })
        |> ignore
      }
      let task_id : V = v("specialist-" + string(n))
      call(ids, "add", [task_id]) |> ignore
      return obj([
        ("task_id", task_id),
        ("name", v("")),
        (
          "owner_id",
          fallback(
            lookup(
              owners,
              v(
                number(combine(prop(existing, "length"), index)).mod(
                  scalar(owners, "length"),
                ),
              ),
            ),
            () => v(""),
          ),
        ),
        ("criteria", v("")),
        ("evidence", v("")),
      ])
    }),
  ])
}

///|
fn source_assignment_editor(item : V, draft : V, busy : V) -> V {
  let files : V = opt(opt(prop(item, "source"), "local_evidence"), "files")
  if truthy(
      fallback(
        fallback(v(!same(prop(item, "status"), v("awaiting_import"))), () => {
          v(!truthy(opt(files, "length")))
        }),
        () => prop(prop(item, "source"), "rework"),
      ),
    ) {
    return v("")
  }
  let task : V = call(prop(item, "tasks"), "find", [
    v(fn(task : V) -> V {
      return v(same(prop(task, "task_id"), prop(draft, "sourceTask")))
    }),
  ])
  let revision : V = optional_method(
    opt(opt(prop(draft, "sourcePreview"), "source"), "evidence_assignments"),
    "at",
    [v(-1.0)],
  )
  let names : V = v(fn(refs : V) -> V {
    return fallback(
      call(
        call(refs, "map", [
          v(fn(ref_value : V) -> V {
            return fallback(
              opt(
                call(files, "find", [
                  v(fn(file : V) -> V {
                    return v(same(prop(file, "artifact_ref"), ref_value))
                  }),
                ]),
                "name",
              ),
              () => ref_value,
            )
          }),
        ]),
        "join",
        [v(", ")],
      ),
      () => v("none"),
    )
  })
  return v(
    "<details " +
    string(
      if truthy(
          fallback(prop(draft, "sourceTask"), () => prop(draft, "sourceBusy")),
        ) {
        v("open")
      } else {
        v("")
      },
    ) +
    "><summary>Assign source evidence to a task</summary>\n    <p>Choose which saved source files this task should use, including new specialist contributions. Source files are not inherited automatically. This saves a separate review-pending board; task owners, prerequisites and acceptance remain unchanged.</p>\n    <label>Task receiving source evidence <select data-source-task " +
    string(if truthy(busy) { v("disabled") } else { v("") }) +
    "><option value=\"\">Choose a task</option>" +
    string(
      call(
        call(prop(item, "tasks"), "map", [
          v(fn(candidate : V) -> V {
            return v(
              "<option value=\"" +
              string(invoke(esc.val, [prop(candidate, "task_id")])) +
              "\" " +
              string(
                if truthy(
                    v(
                      same(
                        prop(candidate, "task_id"),
                        prop(draft, "sourceTask"),
                      ),
                    ),
                  ) {
                  v("selected")
                } else {
                  v("")
                },
              ) +
              ">" +
              string(invoke(esc.val, [prop(candidate, "name")])) +
              " (" +
              string(invoke(esc.val, [prop(candidate, "task_id")])) +
              ") · " +
              string(invoke(esc.val, [prop(candidate, "owner_name")])) +
              "</option>",
            )
          }),
        ]),
        "join",
        [v("")],
      ),
    ) +
    "</select></label>\n    " +
    string(
      if truthy(task) {
        v(
          "<fieldset><legend>Saved files assigned to " +
          string(invoke(esc.val, [prop(task, "name")])) +
          " (" +
          string(invoke(esc.val, [prop(task, "task_id")])) +
          ")</legend>" +
          string(
            call(
              call(files, "map", [
                v(fn(file : V) -> V {
                  return v(
                    "<label><input type=\"checkbox\" data-source-ref=\"" +
                    string(invoke(esc.val, [prop(file, "artifact_ref")])) +
                    "\" " +
                    string(
                      if truthy(
                          call(
                            fallback(prop(draft, "sourceRefs"), () => {
                              sequence([])
                            }),
                            "includes",
                            [prop(file, "artifact_ref")],
                          ),
                        ) {
                        v("checked")
                      } else {
                        v("")
                      },
                    ) +
                    " " +
                    string(if truthy(busy) { v("disabled") } else { v("") }) +
                    ">" +
                    string(invoke(esc.val, [prop(file, "name")])) +
                    " · " +
                    string(prop(file, "byte_length")) +
                    " bytes · " +
                    string(invoke(esc.val, [prop(file, "digest")])) +
                    "<br>Currently assigned to: " +
                    string(
                      invoke(esc.val, [
                        call(prop(file, "task_ids"), "join", [v(", ")]),
                      ]),
                    ) +
                    "</label>",
                  )
                }),
              ]),
              "join",
              [v("")],
            ),
          ) +
          "</fieldset><p>Inspect saved source content in the mapping above. Each file must retain at least one task; assign its new task before removing its last assignment. These are task scope declarations, not file-access isolation.</p>",
        )
      } else {
        v("")
      },
    ) +
    "\n    <label>Reason for this source assignment <textarea data-field=\"sourceReason\" maxlength=\"4096\" " +
    string(if truthy(busy) { v("disabled") } else { v("") }) +
    ">" +
    string(
      invoke(esc.val, [fallback(prop(draft, "sourceReason"), () => v(""))]),
    ) +
    "</textarea></label>\n    <button type=\"button\" data-action=\"source-assignment-preview\" " +
    string(
      if truthy(fallback(busy, () => v(!truthy(task)))) {
        v("disabled")
      } else {
        v("")
      },
    ) +
    ">Preview source assignment</button>\n    <div data-source-preview>" +
    string(
      if truthy(revision) {
        v(
          "<p>Task: " +
          string(invoke(esc.val, [prop(revision, "task_id")])) +
          "<br>Added sources: " +
          string(
            invoke(esc.val, [
              invoke(names, [prop(revision, "added_artifact_refs")]),
            ]),
          ) +
          "<br>Removed sources: " +
          string(
            invoke(esc.val, [
              invoke(names, [prop(revision, "removed_artifact_refs")]),
            ]),
          ) +
          "<br>Reason: " +
          string(invoke(esc.val, [prop(revision, "reason")])) +
          "<br>Exact new review digest: " +
          string(
            invoke(esc.val, [
              prop(prop(draft, "sourcePreview"), "execution_digest"),
            ]),
          ) +
          "</p><p>The parent review cannot authorize this scope. Inspect every task's source mapping and the generated input references:</p>" +
          string(
            evidence_mapping(
              prop(prop(draft, "sourcePreview"), "source"),
              undef(),
            ),
          ) +
          "<details><summary>Complete proposed graph and input references</summary><pre>" +
          string(
            invoke(esc.val, [
              call(global_value("JSON"), "stringify", [
                prop(prop(draft, "sourcePreview"), "graph"),
                absent,
                v(2),
              ]),
            ]),
          ) +
          "</pre></details>",
        )
      } else {
        v("<p>Preview this exact source selection before saving.</p>")
      },
    ) +
    "</div>\n    <button type=\"button\" data-action=\"source-assignment\" " +
    string(
      if truthy(fallback(busy, () => v(!truthy(revision)))) {
        v("disabled")
      } else {
        v("")
      },
    ) +
    ">Save review-pending source assignment</button>\n    <button type=\"button\" data-action=\"source-assignment-cancel\" " +
    string(
      if truthy(then_value(busy, () => v(!truthy(prop(draft, "sourceBusy"))))) {
        v("disabled")
      } else {
        v("")
      },
    ) +
    ">Cancel source assignment draft</button>\n  </details>",
  )
}

///|
fn prerequisite_editor(item : V, draft : V, busy : V) -> V {
  if truthy(
      fallback(
        fallback(
          fallback(
            fallback(v(!same(prop(item, "status"), v("awaiting_import"))), () => {
              v(!truthy(prop(item, "source")))
            }),
            () => prop(prop(item, "source"), "capacity"),
          ),
          () => prop(prop(item, "source"), "specialists"),
        ),
        () => prop(prop(item, "source"), "rework"),
      ),
    ) {
    return v("")
  }
  let task : V = call(prop(item, "tasks"), "find", [
    v(fn(task : V) -> V {
      return v(same(prop(task, "task_id"), prop(draft, "dependencyTask")))
    }),
  ])
  let revision : V = optional_method(
    opt(opt(prop(draft, "dependencyPreview"), "source"), "dependency_revisions"),
    "at",
    [v(-1.0)],
  )
  return v(
    "<details " +
    string(
      if truthy(
          fallback(prop(draft, "dependencyTask"), () => {
            prop(draft, "dependencyBusy")
          }),
        ) {
        v("open")
      } else {
        v("")
      },
    ) +
    "><summary>Revise task prerequisites</summary>\n    <p>Choose what this task must wait for before import. Save a separate review-pending board with unchanged owners, acceptance and source bytes. Revise before capacity or specialist planning.</p>\n    <label>Task to revise <select data-dependency-task " +
    string(if truthy(busy) { v("disabled") } else { v("") }) +
    "><option value=\"\">Choose a task</option>" +
    string(
      call(
        call(prop(item, "tasks"), "map", [
          v(fn(candidate : V) -> V {
            return v(
              "<option value=\"" +
              string(invoke(esc.val, [prop(candidate, "task_id")])) +
              "\" " +
              string(
                if truthy(
                    v(
                      same(
                        prop(candidate, "task_id"),
                        prop(draft, "dependencyTask"),
                      ),
                    ),
                  ) {
                  v("selected")
                } else {
                  v("")
                },
              ) +
              ">" +
              string(invoke(esc.val, [prop(candidate, "name")])) +
              " (" +
              string(invoke(esc.val, [prop(candidate, "task_id")])) +
              ") · " +
              string(invoke(esc.val, [prop(candidate, "owner_name")])) +
              "</option>",
            )
          }),
        ]),
        "join",
        [v("")],
      ),
    ) +
    "</select></label>\n    " +
    string(
      if truthy(task) {
        v(
          "<p>Current prerequisites: " +
          string(
            invoke(esc.val, [
              fallback(call(prop(task, "dependencies"), "join", [v(", ")]), () => {
                v("none")
              }),
            ]),
          ) +
          "</p><fieldset><legend>Wait for named acceptance of these tasks</legend>" +
          string(
            fallback(
              call(
                call(
                  call(prop(item, "tasks"), "filter", [
                    v(fn(candidate : V) -> V {
                      return v(
                        !same(prop(candidate, "task_id"), prop(task, "task_id")),
                      )
                    }),
                  ]),
                  "map",
                  [
                    v(fn(candidate : V) -> V {
                      return v(
                        "<label><input type=\"checkbox\" data-dependency-prerequisite=\"" +
                        string(invoke(esc.val, [prop(candidate, "task_id")])) +
                        "\" " +
                        string(
                          if truthy(
                              call(
                                fallback(prop(draft, "dependencyIds"), () => {
                                  sequence([])
                                }),
                                "includes",
                                [prop(candidate, "task_id")],
                              ),
                            ) {
                            v("checked")
                          } else {
                            v("")
                          },
                        ) +
                        " " +
                        string(if truthy(busy) { v("disabled") } else { v("") }) +
                        ">" +
                        string(invoke(esc.val, [prop(candidate, "name")])) +
                        " (" +
                        string(invoke(esc.val, [prop(candidate, "task_id")])) +
                        ") · " +
                        string(invoke(esc.val, [prop(candidate, "owner_name")])) +
                        " (" +
                        string(invoke(esc.val, [prop(candidate, "owner_id")])) +
                        ")</label>",
                      )
                    }),
                  ],
                ),
                "join",
                [v("")],
              ),
              () => v("<p>No other tasks available.</p>"),
            ),
          ) +
          "</fieldset><p>Uncheck every prerequisite to propose an independent task. Cycles are rejected.</p>",
        )
      } else {
        v("")
      },
    ) +
    "\n    <label>Reason for this prerequisite change <textarea data-field=\"dependencyReason\" maxlength=\"4096\" " +
    string(if truthy(busy) { v("disabled") } else { v("") }) +
    ">" +
    string(
      invoke(esc.val, [fallback(prop(draft, "dependencyReason"), () => v(""))]),
    ) +
    "</textarea></label>\n    <button type=\"button\" data-action=\"prerequisites-preview\" " +
    string(
      if truthy(fallback(busy, () => v(!truthy(task)))) {
        v("disabled")
      } else {
        v("")
      },
    ) +
    ">Preview prerequisite revision</button>\n    <div data-dependency-preview>" +
    string(
      if truthy(revision) {
        v(
          "<p>Added: " +
          string(
            invoke(esc.val, [
              fallback(
                call(prop(revision, "added_dependencies"), "join", [v(", ")]),
                () => v("none"),
              ),
            ]),
          ) +
          "<br>Removed: " +
          string(
            invoke(esc.val, [
              fallback(
                call(prop(revision, "removed_dependencies"), "join", [v(", ")]),
                () => v("none"),
              ),
            ]),
          ) +
          "<br>Changed task and downstream tasks: " +
          string(
            invoke(esc.val, [
              call(prop(revision, "affected_task_ids"), "join", [v(", ")]),
            ]),
          ) +
          "<br>Reason: " +
          string(invoke(esc.val, [prop(revision, "reason")])) +
          "<br>Exact new review digest: " +
          string(
            invoke(esc.val, [
              prop(prop(draft, "dependencyPreview"), "execution_digest"),
            ]),
          ) +
          "</p><p>The parent's review cannot authorize this board. Inspect the complete proposed task scope:</p>" +
          string(
            evidence_mapping(
              prop(prop(draft, "dependencyPreview"), "source"),
              undef(),
            ),
          ) +
          "<details><summary>Complete revised graph</summary><pre>" +
          string(
            invoke(esc.val, [
              call(global_value("JSON"), "stringify", [
                prop(prop(draft, "dependencyPreview"), "graph"),
                absent,
                v(2),
              ]),
            ]),
          ) +
          "</pre></details>",
        )
      } else {
        v("<p>Preview this exact prerequisite selection before saving.</p>")
      },
    ) +
    "</div>\n    <button type=\"button\" data-action=\"prerequisites\" " +
    string(
      if truthy(fallback(busy, () => v(!truthy(revision)))) {
        v("disabled")
      } else {
        v("")
      },
    ) +
    ">Save review-pending prerequisite revision</button>\n    <button type=\"button\" data-action=\"prerequisites-cancel\" " +
    string(
      if truthy(
          then_value(busy, () => v(!truthy(prop(draft, "dependencyBusy")))),
        ) {
        v("disabled")
      } else {
        v("")
      },
    ) +
    ">Cancel prerequisite draft</button>\n  </details>",
  )
}

///|
fn render_deliverable_panel(arg_0 : V) -> V {
  let group_9665 : V = arg_0
  let entries_value : V = prop(group_9665, "entries")
  let selected : V = prop(group_9665, "selected")
  let draft : V = prop(group_9665, "draft")
  let busy : V = prop(group_9665, "busy")
  let error_value : V = prop(group_9665, "error")
  let notice : V = prop(group_9665, "notice")
  let assembly : V = prop(group_9665, "assembly")
  let item : V = call(entries_value, "find", [
    v(fn(e : V) -> V { return v(same(prop(e, "id"), selected)) }),
  ])
  let plan_tasks : V = fallback(prop(draft, "acceptanceRows"), () => {
    sequence([])
  })
  let evidence : V = fallback(prop(draft, "evidenceFiles"), () => sequence([]))
  let contributions : V = fallback(prop(draft, "specialistRows"), () => {
    specialist_rows(item, undef(), undef())
  })
  let owners : V = sequence(
    spread([
      v(
        call(global_value("Array"), "from", [
          call(
            make(global_value("Map"), [
              call(fallback(opt(item, "tasks"), () => sequence([])), "map", [
                v(fn(t : V) -> V {
                  return sequence([prop(t, "owner_id"), prop(t, "owner_name")])
                }),
              ]),
            ]),
            "entries",
            [],
          ),
        ]),
      ),
    ]).cast(),
  )
  return v(
    "<section class=\"portfolio-actions\" aria-label=\"Delegate a deliverable\"><h3>Delegate a deliverable</h3>\n    <p>Use a saved native project plan with named owners and prerequisites. Review the exact scope before importing it into MoonFlow. Agent outputs return for independent task review.</p>\n    " +
    string(
      if truthy(error_value) {
        v(
          "<p role=\"alert\" class=\"prd-error\">" +
          string(invoke(esc.val, [error_value])) +
          "</p>",
        )
      } else {
        v("")
      },
    ) +
    string(
      if truthy(notice) {
        v("<p role=\"status\">" + string(invoke(esc.val, [notice])) + "</p>")
      } else {
        v("")
      },
    ) +
    "\n    <details " +
    string(
      if truthy(prop(entries_value, "length")) {
        v("")
      } else {
        v("open")
      },
    ) +
    "><summary>Start from a saved plan</summary>\n      <label>Desired deliverable <input data-field=\"outcome\" value=\"" +
    string(invoke(esc.val, [prop(draft, "outcome")])) +
    "\" maxlength=\"4096\" " +
    string(if truthy(busy) { v("disabled") } else { v("") }) +
    "></label>\n      <label>Native project-plan artifact JSON <textarea data-field=\"planText\" rows=\"7\" " +
    string(if truthy(busy) { v("disabled") } else { v("") }) +
    ">" +
    string(invoke(esc.val, [prop(draft, "planText")])) +
    "</textarea></label>\n      <label>Load saved native plan <input type=\"file\" data-plan-file accept=\".json,application/json\" " +
    string(if truthy(busy) { v("disabled") } else { v("") }) +
    "></label>\n      <p>Choose the native plan JSON saved from Projects, or paste it above. Loading a different plan clears task acceptance edits and source assignments. It does not change any saved board.</p>\n      " +
    string(
      if truthy(prop(draft, "planError")) {
        v(
          "<p role=\"alert\">" +
          string(invoke(esc.val, [prop(draft, "planError")])) +
          "</p>",
        )
      } else {
        v("")
      },
    ) +
    "\n      <fieldset><legend>Task-by-task acceptance</legend><p>Inspect each task and its original gates. Milestone/project gates are context: enter explicit criteria and required evidence for that task. Existing task-scoped gates are prefilled for review.</p>\n      " +
    string(
      fallback(
        call(
          call(plan_tasks, "map", [
            v(fn(task : V) -> V {
              return v(
                "<fieldset><legend>" +
                string(invoke(esc.val, [prop(task, "name")])) +
                " (" +
                string(invoke(esc.val, [prop(task, "task_id")])) +
                ")</legend><p>Accountable owner: " +
                string(invoke(esc.val, [prop(task, "owner_name")])) +
                " (" +
                string(invoke(esc.val, [prop(task, "owner_id")])) +
                "). Prerequisites: " +
                string(
                  invoke(esc.val, [
                    fallback(
                      call(prop(task, "dependencies"), "join", [v(", ")]),
                      () => v("none"),
                    ),
                  ]),
                ) +
                ".</p><details open><summary>Original plan acceptance gates</summary><ul>" +
                string(
                  call(
                    call(prop(task, "gates"), "map", [
                      v(fn(gate : V) -> V {
                        return v(
                          "<li>" +
                          string(invoke(esc.val, [prop(gate, "gate_id")])) +
                          " · " +
                          string(invoke(esc.val, [prop(gate, "scope_type")])) +
                          " " +
                          string(invoke(esc.val, [prop(gate, "scope_id")])) +
                          string(
                            if truthy(
                                v(!same(prop(gate, "scope_type"), v("task"))),
                              ) {
                              v(" · inherited context, adapt below")
                            } else {
                              v("")
                            },
                          ) +
                          "<br>Criteria: " +
                          string(
                            invoke(esc.val, [
                              call(prop(gate, "criteria"), "join", [v("; ")]),
                            ]),
                          ) +
                          "<br>Required evidence: " +
                          string(
                            invoke(esc.val, [
                              call(prop(gate, "required_evidence"), "join", [
                                v("; "),
                              ]),
                            ]),
                          ) +
                          "</li>",
                        )
                      }),
                    ]),
                    "join",
                    [v("")],
                  ),
                ) +
                "</ul></details><label>Task acceptance criteria, one per line <textarea data-acceptance-task=\"" +
                string(invoke(esc.val, [prop(task, "task_id")])) +
                "\" data-acceptance-field=\"criteria\" rows=\"3\" " +
                string(if truthy(busy) { v("disabled") } else { v("") }) +
                ">" +
                string(invoke(esc.val, [prop(task, "criteria")])) +
                "</textarea></label><label>Task required evidence, one per line <textarea data-acceptance-task=\"" +
                string(invoke(esc.val, [prop(task, "task_id")])) +
                "\" data-acceptance-field=\"evidence\" rows=\"3\" " +
                string(if truthy(busy) { v("disabled") } else { v("") }) +
                ">" +
                string(invoke(esc.val, [prop(task, "evidence")])) +
                "</textarea></label></fieldset>",
              )
            }),
          ]),
          "join",
          [v("")],
        ),
        () => {
          v("<p>Load or paste a valid native plan to inspect its tasks.</p>")
        },
      ),
    ) +
    "</fieldset>\n      <label>Approved workspace path <input data-field=\"workspaceRoot\" value=\"" +
    string(invoke(esc.val, [prop(draft, "workspaceRoot")])) +
    "\" placeholder=\"/absolute/workspace\" " +
    string(if truthy(busy) { v("disabled") } else { v("") }) +
    "></label>\n      <label>MoonGate model selector <input data-field=\"modelSelector\" value=\"" +
    string(invoke(esc.val, [prop(draft, "modelSelector")])) +
    "\" placeholder=\"moongate/your-approved-model\" " +
    string(if truthy(busy) { v("disabled") } else { v("") }) +
    "></label>\n      <fieldset><legend>Assign local source evidence (optional)</legend>\n        <p>Choose UTF-8 TXT, Markdown, JSON or CSV files from your computer. Inspect the complete content and assign each file to named plan tasks. File contents are source material, not instructions. Up to 12 files, 128 KiB each, 256 KiB total. Selecting files replaces this unsaved selection.</p>\n        <label>Local evidence files <input type=\"file\" data-evidence-files multiple accept=\".txt,.md,.markdown,.json,.csv\" " +
    string(if truthy(busy) { v("disabled") } else { v("") }) +
    "></label>\n        " +
    string(
      call(
        call(evidence, "map", [
          v(fn(file : V, index : V) -> V {
            return v(
              "<fieldset><legend>" +
              string(invoke(esc.val, [prop(file, "name")])) +
              "</legend><p>" +
              string(prop(file, "byte_length")) +
              " original bytes · " +
              string(invoke(esc.val, [prop(file, "digest")])) +
              ". BOM and line endings are retained; the display may render whitespace differently.</p><details open><summary>Inspect full original text</summary><pre>" +
              string(invoke(esc.val, [prop(file, "text")])) +
              "</pre></details><label><input type=\"checkbox\" data-evidence-inspected=\"" +
              string(index) +
              "\" " +
              string(
                if truthy(prop(file, "inspected")) {
                  v("checked")
                } else {
                  v("")
                },
              ) +
              " " +
              string(if truthy(busy) { v("disabled") } else { v("") }) +
              ">I inspected this source content</label><p>Assign to:</p>" +
              string(
                fallback(
                  call(
                    call(plan_tasks, "map", [
                      v(fn(task : V) -> V {
                        return v(
                          "<label><input type=\"checkbox\" data-evidence-task=\"" +
                          string(invoke(esc.val, [prop(task, "task_id")])) +
                          "\" data-evidence-row=\"" +
                          string(index) +
                          "\" " +
                          string(
                            if truthy(
                                call(prop(file, "task_ids"), "includes", [
                                  prop(task, "task_id"),
                                ]),
                              ) {
                              v("checked")
                            } else {
                              v("")
                            },
                          ) +
                          " " +
                          string(
                            if truthy(busy) {
                              v("disabled")
                            } else {
                              v("")
                            },
                          ) +
                          ">" +
                          string(invoke(esc.val, [prop(task, "name")])) +
                          " (" +
                          string(invoke(esc.val, [prop(task, "task_id")])) +
                          ") · " +
                          string(invoke(esc.val, [prop(task, "owner_id")])) +
                          "</label>",
                        )
                      }),
                    ]),
                    "join",
                    [v("")],
                  ),
                  () => v("<p>Paste a plan to show its named tasks.</p>"),
                ),
              ) +
              "<button type=\"button\" data-action=\"evidence-remove\" data-row=\"" +
              string(index) +
              "\" " +
              string(if truthy(busy) { v("disabled") } else { v("") }) +
              ">Remove " +
              string(invoke(esc.val, [prop(file, "name")])) +
              "</button></fieldset>",
            )
          }),
        ]),
        "join",
        [v("")],
      ),
    ) +
    "\n      </fieldset>\n      <button type=\"button\" data-action=\"preview\" " +
    string(if truthy(busy) { v("disabled") } else { v("") }) +
    ">" +
    string(
      if truthy(prop(evidence, "length")) {
        v("Preview complete source/task mapping")
      } else {
        v("Preview complete task board")
      },
    ) +
    "</button>\n      <div data-evidence-preview>" +
    string(
      if truthy(prop(draft, "evidencePreview")) {
        v(
          "<h4>" +
          string(
            if truthy(prop(evidence, "length")) {
              v("Exact evidence delegation preview")
            } else {
              v("Exact task acceptance preview")
            },
          ) +
          "</h4><p>Outcome: " +
          string(
            invoke(esc.val, [
              prop(prop(prop(draft, "evidencePreview"), "source"), "outcome"),
            ]),
          ) +
          "<br>Workspace: " +
          string(
            invoke(esc.val, [
              prop(
                prop(prop(draft, "evidencePreview"), "source"),
                "workspace_root",
              ),
            ]),
          ) +
          "<br>Model: " +
          string(
            invoke(esc.val, [
              prop(
                prop(prop(draft, "evidencePreview"), "source"),
                "model_selector",
              ),
            ]),
          ) +
          "<br>Exact review digest: " +
          string(
            invoke(esc.val, [
              prop(prop(draft, "evidencePreview"), "execution_digest"),
            ]),
          ) +
          "</p>" +
          string(
            evidence_mapping(
              prop(prop(draft, "evidencePreview"), "source"),
              undef(),
            ),
          ) +
          "<details><summary>Complete proposed task graph</summary><pre>" +
          string(
            invoke(esc.val, [
              call(global_value("JSON"), "stringify", [
                prop(prop(draft, "evidencePreview"), "graph"),
                absent,
                v(2),
              ]),
            ]),
          ) +
          "</pre></details><p>No files have been saved and no work has started. Build the board to save this exact scope.</p>",
        )
      } else {
        v(
          "<p>Complete acceptance for every task, then preview the complete board before saving.</p>",
        )
      },
    ) +
    "</div>\n      <button type=\"button\" data-action=\"create\" " +
    string(
      if truthy(
          fallback(busy, () => v(!truthy(prop(draft, "evidencePreview")))),
        ) {
        v("disabled")
      } else {
        v("")
      },
    ) +
    ">Build deliverable task board</button>\n      <button type=\"button\" data-action=\"cancel-draft\" " +
    string(
      if truthy(then_value(busy, () => v(!truthy(prop(draft, "cancelable"))))) {
        v("disabled")
      } else {
        v("")
      },
    ) +
    ">Cancel unsaved task draft</button>\n      <p>This saves a local proposal. Plan owners are accountability labels, not authenticated company assignments. No work starts.</p></details>\n    <label>Saved deliverable <select data-select " +
    string(if truthy(busy) { v("disabled") } else { v("") }) +
    "><option value=\"\">Choose a deliverable</option>" +
    string(
      call(
        call(entries_value, "map", [
          v(fn(e : V) -> V {
            return v(
              "<option value=\"" +
              string(invoke(esc.val, [prop(e, "id")])) +
              "\" " +
              string(
                if truthy(v(same(prop(e, "id"), selected))) {
                  v("selected")
                } else {
                  v("")
                },
              ) +
              ">" +
              string(
                invoke(esc.val, [
                  fallback(prop(e, "outcome"), () => prop(e, "id")),
                ]),
              ) +
              " · " +
              string(invoke(esc.val, [prop(e, "status")])) +
              "</option>",
            )
          }),
        ]),
        "join",
        [v("")],
      ),
    ) +
    "</select></label>\n    <button type=\"button\" data-action=\"refresh\" " +
    string(if truthy(busy) { v("disabled") } else { v("") }) +
    ">Refresh native state</button>\n    " +
    string(
      if truthy(item) {
        v(
          "<h4>" +
          string(
            invoke(esc.val, [
              fallback(prop(item, "outcome"), () => prop(item, "id")),
            ]),
          ) +
          string(
            if truthy(opt(prop(item, "source"), "model_selector")) {
              v(
                " <span class=\"ai-presentation-badge\" data-ai-presentation-label=\"true\" aria-label=\"AI-assisted presentation label\" title=\"Visual presentation label only; underlying text is unchanged\">AI</span>",
              )
            } else {
              v("")
            },
          ) +
          "</h4><p>Status: " +
          string(invoke(esc.val, [prop(item, "status")])) +
          string(
            if truthy(prop(item, "blocker")) {
              v(" · " + string(invoke(esc.val, [prop(item, "blocker")])))
            } else {
              v("")
            },
          ) +
          "</p>\n      " +
          string(
            if truthy(prop(item, "execution_digest")) {
              v(
                "<p>Exact review digest: " +
                string(invoke(esc.val, [prop(item, "execution_digest")])) +
                "</p><p>Import and dispatch require the operator's deliverable_review_file to approve this digest. Provider calls need separate explicit approval in that review.</p>",
              )
            } else {
              v("")
            },
          ) +
          "\n      " +
          string(
            if truthy(
                then_value(
                  then_value(prop(item, "execution_digest"), () => {
                    prop(item, "source")
                  }),
                  () => v(!truthy(prop(item, "blocker"))),
                ),
              ) {
              v(
                "<details " +
                string(
                  if truthy(
                      fallback(
                        fallback(prop(draft, "briefOpen"), () => {
                          prop(draft, "briefPreview")
                        }),
                        () => prop(draft, "briefBusy"),
                      ),
                    ) {
                    v("open")
                  } else {
                    v("")
                  },
                ) +
                "><summary>Prepare an owner delegation brief</summary><p>Choose the current accountable owner and inspect their task acceptance, prerequisite owners and downstream handoffs. Download stays local and grants no execution or company authority.</p><label>Brief owner <select data-brief-owner " +
                string(if truthy(busy) { v("disabled") } else { v("") }) +
                "><option value=\"\">Choose an owner</option>" +
                string(
                  call(
                    call(owners, "map", [
                      v(fn(arg_0 : V) -> V {
                        let group_17516 : V = arg_0
                        let id : V = opt(group_17516, "0")
                        let name : V = opt(group_17516, "1")
                        return v(
                          "<option value=\"" +
                          string(invoke(esc.val, [id])) +
                          "\" " +
                          string(
                            if truthy(v(same(id, prop(draft, "briefOwner")))) {
                              v("selected")
                            } else {
                              v("")
                            },
                          ) +
                          ">" +
                          string(invoke(esc.val, [name])) +
                          " (" +
                          string(invoke(esc.val, [id])) +
                          ")</option>",
                        )
                      }),
                    ]),
                    "join",
                    [v("")],
                  ),
                ) +
                "</select></label><label><input type=\"checkbox\" data-brief-source " +
                string(
                  if truthy(prop(draft, "briefIncludeSource")) {
                    v("checked")
                  } else {
                    v("")
                  },
                ) +
                " " +
                string(if truthy(busy) { v("disabled") } else { v("") }) +
                ">Include full text of this owner's assigned local sources</label><p>Source text is excluded by default. Enabling it includes complete shared files too; inspect their contents before sharing the download.</p><button type=\"button\" data-action=\"brief-preview\" " +
                string(
                  if truthy(
                      fallback(busy, () => v(!truthy(prop(draft, "briefOwner")))),
                    ) {
                    v("disabled")
                  } else {
                    v("")
                  },
                ) +
                ">Preview owner brief</button><div data-brief-preview>" +
                string(
                  if truthy(prop(draft, "briefPreview")) {
                    v(
                      "<p>" +
                      string(
                        prop(
                          prop(prop(draft, "briefPreview"), "task_ids"),
                          "length",
                        ),
                      ) +
                      " tasks · " +
                      string(
                        prop(
                          prop(prop(draft, "briefPreview"), "source_refs"),
                          "length",
                        ),
                      ) +
                      " source references · Source text " +
                      string(
                        if truthy(
                            prop(
                              prop(draft, "briefPreview"),
                              "source_text_included",
                            ),
                          ) {
                          v("included")
                        } else {
                          v("excluded")
                        },
                      ) +
                      "<br>Packet digest: " +
                      string(
                        invoke(esc.val, [
                          prop(prop(draft, "briefPreview"), "content_digest"),
                        ]),
                      ) +
                      "</p><label>Inspect complete owner brief <textarea readonly rows=\"18\" aria-label=\"Owner delegation brief text\">" +
                      string(
                        invoke(esc.val, [
                          prop(prop(draft, "briefPreview"), "text"),
                        ]),
                      ) +
                      "</textarea></label>",
                    )
                  } else {
                    v(
                      "<p>Preview this exact owner selection before downloading.</p>",
                    )
                  },
                ) +
                "</div><button type=\"button\" data-action=\"brief-download\" " +
                string(
                  if truthy(
                      fallback(busy, () => {
                        v(!truthy(prop(draft, "briefPreview")))
                      }),
                    ) {
                    v("disabled")
                  } else {
                    v("")
                  },
                ) +
                ">Download owner brief Markdown</button><button type=\"button\" data-action=\"brief-cancel\" " +
                string(
                  if truthy(
                      then_value(busy, () => {
                        v(!truthy(prop(draft, "briefBusy")))
                      }),
                    ) {
                    v("disabled")
                  } else {
                    v("")
                  },
                ) +
                ">Close owner brief</button></details>",
              )
            } else {
              v("")
            },
          ) +
          "\n      " +
          string(
            if truthy(opt(prop(item, "source"), "local_evidence")) {
              v(
                "<details open><summary>Saved local source/task mapping</summary>" +
                string(evidence_mapping(prop(item, "source"), v(true))) +
                "</details>",
              )
            } else {
              v("")
            },
          ) +
          "\n      " +
          string(
            if truthy(prop(draft, "inspectedEvidence")) {
              v(
                "<h4>Saved source: " +
                string(
                  invoke(esc.val, [
                    prop(prop(draft, "inspectedEvidence"), "name"),
                  ]),
                ) +
                "</h4><p>" +
                string(
                  invoke(esc.val, [
                    prop(prop(draft, "inspectedEvidence"), "digest"),
                  ]),
                ) +
                " · " +
                string(prop(prop(draft, "inspectedEvidence"), "byte_length")) +
                " original bytes</p><pre>" +
                string(
                  invoke(esc.val, [
                    prop(prop(draft, "inspectedEvidence"), "text"),
                  ]),
                ) +
                "</pre>",
              )
            } else {
              v("")
            },
          ) +
          "\n      " +
          string(source_assignment_editor(item, draft, busy)) +
          "\n      " +
          string(
            if truthy(
                opt(opt(prop(item, "source"), "evidence_assignments"), "length"),
              ) {
              v(
                "<details><summary>Source assignment history (" +
                string(
                  prop(
                    prop(prop(item, "source"), "evidence_assignments"),
                    "length",
                  ),
                ) +
                ")</summary><ul>" +
                string(
                  call(
                    call(
                      prop(prop(item, "source"), "evidence_assignments"),
                      "map",
                      [
                        v(fn(change : V) -> V {
                          return v(
                            "<li>" +
                            string(invoke(esc.val, [prop(change, "task_id")])) +
                            ": " +
                            string(invoke(esc.val, [prop(change, "reason")])) +
                            ". Added: " +
                            string(
                              invoke(esc.val, [
                                fallback(
                                  call(
                                    prop(change, "added_artifact_refs"),
                                    "join",
                                    [v(", ")],
                                  ),
                                  () => v("none"),
                                ),
                              ]),
                            ) +
                            ". Removed: " +
                            string(
                              invoke(esc.val, [
                                fallback(
                                  call(
                                    prop(change, "removed_artifact_refs"),
                                    "join",
                                    [v(", ")],
                                  ),
                                  () => v("none"),
                                ),
                              ]),
                            ) +
                            ". Parent: " +
                            string(invoke(esc.val, [prop(change, "parent_id")])) +
                            ". Parent digest: " +
                            string(
                              invoke(esc.val, [
                                prop(change, "parent_execution_digest"),
                              ]),
                            ) +
                            ".</li>",
                          )
                        }),
                      ],
                    ),
                    "join",
                    [v("")],
                  ),
                ) +
                "</ul><p>The saved mapping above is current; earlier assignments are historical.</p></details>",
              )
            } else {
              v("")
            },
          ) +
          "\n      " +
          string(
            if truthy(
                opt(opt(prop(item, "source"), "owner_handoffs"), "length"),
              ) {
              v(
                "<details><summary>Owner handoff history (" +
                string(
                  prop(prop(prop(item, "source"), "owner_handoffs"), "length"),
                ) +
                ")</summary><ul>" +
                string(
                  call(
                    call(prop(prop(item, "source"), "owner_handoffs"), "map", [
                      v(fn(h : V) -> V {
                        return v(
                          "<li>" +
                          string(invoke(esc.val, [prop(h, "task_id")])) +
                          ": " +
                          string(
                            invoke(esc.val, [prop(h, "previous_owner_name")]),
                          ) +
                          " (" +
                          string(
                            invoke(esc.val, [prop(h, "previous_owner_id")]),
                          ) +
                          ") → " +
                          string(invoke(esc.val, [prop(h, "next_owner_name")])) +
                          " (" +
                          string(invoke(esc.val, [prop(h, "next_owner_id")])) +
                          "). " +
                          string(invoke(esc.val, [prop(h, "reason")])) +
                          ". Parent: " +
                          string(invoke(esc.val, [prop(h, "parent_id")])) +
                          "</li>",
                        )
                      }),
                    ]),
                    "join",
                    [v("")],
                  ),
                ) +
                "</ul></details>",
              )
            } else {
              v("")
            },
          ) +
          "\n      " +
          string(
            if truthy(
                opt(opt(prop(item, "source"), "dependency_revisions"), "length"),
              ) {
              v(
                "<details><summary>Prerequisite revision history (" +
                string(
                  prop(
                    prop(prop(item, "source"), "dependency_revisions"),
                    "length",
                  ),
                ) +
                ")</summary><ul>" +
                string(
                  call(
                    call(
                      prop(prop(item, "source"), "dependency_revisions"),
                      "map",
                      [
                        v(fn(revision : V) -> V {
                          return v(
                            "<li>" +
                            string(invoke(esc.val, [prop(revision, "task_id")])) +
                            ": " +
                            string(
                              invoke(esc.val, [
                                fallback(
                                  call(
                                    prop(revision, "previous_dependencies"),
                                    "join",
                                    [v(", ")],
                                  ),
                                  () => v("none"),
                                ),
                              ]),
                            ) +
                            " → " +
                            string(
                              invoke(esc.val, [
                                fallback(
                                  call(
                                    prop(revision, "next_dependencies"),
                                    "join",
                                    [v(", ")],
                                  ),
                                  () => v("none"),
                                ),
                              ]),
                            ) +
                            ". " +
                            string(invoke(esc.val, [prop(revision, "reason")])) +
                            ". Parent: " +
                            string(
                              invoke(esc.val, [prop(revision, "parent_id")]),
                            ) +
                            ". Parent digest: " +
                            string(
                              invoke(esc.val, [
                                prop(revision, "parent_execution_digest"),
                              ]),
                            ) +
                            ".</li>",
                          )
                        }),
                      ],
                    ),
                    "join",
                    [v("")],
                  ),
                ) +
                "</ul><p>The original native plan is historical. Current prerequisites are in this board's exact proposed graph.</p></details>",
              )
            } else {
              v("")
            },
          ) +
          "\n      " +
          string(prerequisite_editor(item, draft, busy)) +
          "\n      " +
          string(
            if truthy(
                then_value(
                  then_value(
                    then_value(
                      v(same(prop(item, "status"), v("awaiting_import"))),
                      () => v(!truthy(opt(prop(item, "source"), "capacity"))),
                    ),
                    () => v(!truthy(opt(prop(item, "source"), "specialists"))),
                  ),
                  () => v(!truthy(opt(prop(item, "source"), "rework"))),
                ),
              ) {
              v(
                "<details><summary>Hand off a task to another owner</summary><p>Change accountability before capacity or specialist planning. Acceptance, evidence and prerequisites stay exact. The new board requires its own review.</p><label>Task ID <input data-field=\"handoffTask\" value=\"" +
                string(
                  invoke(esc.val, [
                    fallback(prop(draft, "handoffTask"), () => v("")),
                  ]),
                ) +
                "\" " +
                string(if truthy(busy) { v("disabled") } else { v("") }) +
                "></label><label>New owner ID <input data-field=\"handoffOwner\" value=\"" +
                string(
                  invoke(esc.val, [
                    fallback(prop(draft, "handoffOwner"), () => v("")),
                  ]),
                ) +
                "\" " +
                string(if truthy(busy) { v("disabled") } else { v("") }) +
                "></label><p>Use an owner from the original native plan. Current owners: " +
                string(
                  invoke(esc.val, [
                    call(
                      sequence(
                        spread([
                          v(
                            call(global_value("Array"), "from", [
                              make(global_value("Set"), [
                                call(
                                  fallback(prop(item, "tasks"), () => {
                                    sequence([])
                                  }),
                                  "map",
                                  [
                                    v(fn(t : V) -> V {
                                      return v(
                                        string(prop(t, "owner_id")) +
                                        " (" +
                                        string(prop(t, "owner_name")) +
                                        ")",
                                      )
                                    }),
                                  ],
                                ),
                              ]),
                            ]),
                          ),
                        ]).cast(),
                      ),
                      "join",
                      [v(", ")],
                    ),
                  ]),
                ) +
                "</p><label>Handoff reason <textarea data-field=\"handoffReason\" " +
                string(if truthy(busy) { v("disabled") } else { v("") }) +
                ">" +
                string(
                  invoke(esc.val, [
                    fallback(prop(draft, "handoffReason"), () => v("")),
                  ]),
                ) +
                "</textarea></label><button type=\"button\" data-action=\"owner-handoff-preview\" " +
                string(if truthy(busy) { v("disabled") } else { v("") }) +
                ">Preview owner handoff</button><div data-handoff-preview>" +
                string(
                  if truthy(prop(draft, "handoffPreview")) {
                    v(
                      "<p>Exact new scope: " +
                      string(
                        invoke(esc.val, [
                          prop(
                            prop(draft, "handoffPreview"),
                            "execution_digest",
                          ),
                        ]),
                      ) +
                      "</p><pre>" +
                      string(
                        invoke(esc.val, [
                          call(global_value("JSON"), "stringify", [
                            call(
                              prop(
                                prop(prop(draft, "handoffPreview"), "source"),
                                "owner_handoffs",
                              ),
                              "at",
                              [v(-1.0)],
                            ),
                            absent,
                            v(2),
                          ]),
                        ]),
                      ) +
                      "</pre><p>Inspect the new complete scope before saving.</p><pre>" +
                      string(
                        invoke(esc.val, [
                          call(global_value("JSON"), "stringify", [
                            prop(
                              prop(prop(draft, "handoffPreview"), "source"),
                              "tasks",
                            ),
                            absent,
                            v(2),
                          ]),
                        ]),
                      ) +
                      "</pre>",
                    )
                  } else {
                    v("<p>Preview the exact changed assignment first.</p>")
                  },
                ) +
                "</div><button type=\"button\" data-action=\"owner-handoff\" " +
                string(
                  if truthy(
                      fallback(busy, () => {
                        v(!truthy(prop(draft, "handoffPreview")))
                      }),
                    ) {
                    v("disabled")
                  } else {
                    v("")
                  },
                ) +
                ">Save review-pending owner handoff</button></details>",
              )
            } else {
              v("")
            },
          ) +
          "\n      " +
          string(
            if truthy(opt(prop(item, "source"), "rework")) {
              v(
                "<p>Rework of " +
                string(
                  invoke(esc.val, [
                    prop(prop(prop(item, "source"), "rework"), "parent_id"),
                  ]),
                ) +
                ". Invalidated tasks: " +
                string(
                  invoke(esc.val, [
                    call(
                      prop(
                        prop(prop(item, "source"), "rework"),
                        "invalidated_task_ids",
                      ),
                      "join",
                      [v(", ")],
                    ),
                  ]),
                ) +
                ". Retained outputs are verified carry-ins. This proposal needs a new review.</p>",
              )
            } else {
              v("")
            },
          ) +
          "\n      " +
          string(
            if truthy(opt(prop(item, "source"), "capacity")) {
              v(
                "<p>Capacity-scoped proposal from " +
                string(
                  invoke(esc.val, [
                    prop(prop(prop(item, "source"), "capacity"), "parent_id"),
                  ]),
                ) +
                ". New review required. Owner capacities: " +
                string(
                  invoke(esc.val, [
                    call(
                      call(
                        call(global_value("Object"), "entries", [
                          prop(
                            prop(prop(item, "source"), "capacity"),
                            "owner_limits",
                          ),
                        ]),
                        "map",
                        [
                          v(fn(arg_0 : V) -> V {
                            let group_23078 : V = arg_0
                            let owner : V = opt(group_23078, "0")
                            let limit : V = opt(group_23078, "1")
                            return v(string(owner) + ": " + string(limit))
                          }),
                        ],
                      ),
                      "join",
                      [v(", ")],
                    ),
                  ]),
                ) +
                ". Added owner-lane prerequisites: " +
                string(
                  invoke(esc.val, [
                    call(
                      call(
                        prop(
                          prop(prop(item, "source"), "capacity"),
                          "added_dependencies",
                        ),
                        "map",
                        [
                          v(fn(d : V) -> V {
                            return v(
                              string(prop(d, "task_id")) +
                              " waits for " +
                              string(prop(d, "prerequisite_id")),
                            )
                          }),
                        ],
                      ),
                      "join",
                      [v("; ")],
                    ),
                  ]),
                ) +
                ".</p>",
              )
            } else {
              v("")
            },
          ) +
          "\n      " +
          string(
            if truthy(
                then_value(
                  then_value(
                    v(same(prop(item, "status"), v("awaiting_import"))),
                    () => v(!truthy(opt(prop(item, "source"), "capacity"))),
                  ),
                  () => v(!truthy(opt(prop(item, "source"), "rework"))),
                ),
              ) {
              v(
                "<details><summary>Plan owner capacity</summary><p>Limit simultaneous tasks per accountable owner by adding reviewed prerequisite lanes. Values are local to this board, not worker quotas or time estimates. Plan owners and acceptance stay unchanged.</p>" +
                string(
                  if truthy(opt(prop(item, "source"), "specialists")) {
                    v(
                      "<p>Includes every specialist contribution and the retained integration task. Each lane waits for named acceptance; the original integration gate still requires every contribution.</p>",
                    )
                  } else {
                    v("")
                  },
                ) +
                "<label>Capacity per owner JSON <textarea data-field=\"ownerLimits\" rows=\"3\" " +
                string(if truthy(busy) { v("disabled") } else { v("") }) +
                ">" +
                string(
                  invoke(esc.val, [
                    fallback(prop(draft, "ownerLimits"), () => {
                      call(global_value("JSON"), "stringify", [
                        call(global_value("Object"), "fromEntries", [
                          call(
                            sequence(
                              spread([
                                v(
                                  call(global_value("Array"), "from", [
                                    make(global_value("Set"), [
                                      call(
                                        fallback(prop(item, "tasks"), () => {
                                          sequence([])
                                        }),
                                        "map",
                                        [
                                          v(fn(t : V) -> V {
                                            return prop(t, "owner_id")
                                          }),
                                        ],
                                      ),
                                    ]),
                                  ]),
                                ),
                              ]).cast(),
                            ),
                            "map",
                            [v(fn(id : V) -> V { return sequence([id, v(1)]) })],
                          ),
                        ]),
                      ])
                    }),
                  ]),
                ) +
                "</textarea></label><button type=\"button\" data-action=\"capacity\" " +
                string(if truthy(busy) { v("disabled") } else { v("") }) +
                ">Create capacity-scoped board</button><p>Original board and source plan are preserved. The new graph needs a new exact review before import; dependent tasks wait for named acceptance.</p></details>",
              )
            } else {
              v("")
            },
          ) +
          "\n      " +
          string(
            if truthy(opt(prop(item, "source"), "specialists")) {
              v(
                "<p>Specialist delegation from " +
                string(
                  invoke(esc.val, [
                    prop(prop(prop(item, "source"), "specialists"), "parent_id"),
                  ]),
                ) +
                ". Contributions: " +
                string(
                  invoke(esc.val, [
                    call(
                      prop(
                        prop(prop(item, "source"), "specialists"),
                        "contribution_ids",
                      ),
                      "join",
                      [v(", ")],
                    ),
                  ]),
                ) +
                ". Original integration gate: " +
                string(
                  invoke(esc.val, [
                    prop(
                      prop(prop(item, "source"), "specialists"),
                      "integration_task_id",
                    ),
                  ]),
                ) +
                ". Its owner and acceptance remain unchanged. New exact review required.</p>",
              )
            } else {
              v("")
            },
          ) +
          "\n      " +
          string(
            if truthy(
                then_value(
                  then_value(
                    then_value(
                      v(same(prop(item, "status"), v("awaiting_import"))),
                      () => v(!truthy(opt(prop(item, "source"), "capacity"))),
                    ),
                    () => v(!truthy(opt(prop(item, "source"), "rework"))),
                  ),
                  () => v(!truthy(opt(prop(item, "source"), "specialists"))),
                ),
              ) {
              v(
                "<details><summary>Delegate specialist contributions</summary><p>Break a broad task into parallel contributions, then integrate their independently reviewed outputs under the original task's owner and acceptance. No authored costs or dates change.</p><label>Integration task <select data-specialist-task " +
                string(if truthy(busy) { v("disabled") } else { v("") }) +
                ">" +
                string(
                  call(
                    call(
                      fallback(prop(item, "tasks"), () => sequence([])),
                      "map",
                      [
                        v(fn(t : V) -> V {
                          return v(
                            "<option value=\"" +
                            string(invoke(esc.val, [prop(t, "task_id")])) +
                            "\" " +
                            string(
                              if truthy(
                                  v(
                                    same(
                                      prop(draft, "integrationTask"),
                                      prop(t, "task_id"),
                                    ),
                                  ),
                                ) {
                                v("selected")
                              } else {
                                v("")
                              },
                            ) +
                            ">" +
                            string(invoke(esc.val, [prop(t, "name")])) +
                            "</option>",
                          )
                        }),
                      ],
                    ),
                    "join",
                    [v("")],
                  ),
                ) +
                "</select></label><p>Available board owners: " +
                string(
                  invoke(esc.val, [
                    call(
                      sequence(
                        spread([
                          v(
                            call(global_value("Array"), "from", [
                              make(global_value("Set"), [
                                call(
                                  fallback(prop(item, "tasks"), () => {
                                    sequence([])
                                  }),
                                  "map",
                                  [
                                    v(fn(t : V) -> V {
                                      return v(
                                        string(prop(t, "owner_id")) +
                                        " (" +
                                        string(prop(t, "owner_name")) +
                                        ")",
                                      )
                                    }),
                                  ],
                                ),
                              ]),
                            ]),
                          ),
                        ]).cast(),
                      ),
                      "join",
                      [v(", ")],
                    ),
                  ]),
                ) +
                "</p>" +
                string(
                  call(
                    call(contributions, "map", [
                      v(fn(row : V, index : V) -> V {
                        return v(
                          "<fieldset><legend>Contribution " +
                          string(combine(index, v(1))) +
                          " · " +
                          string(invoke(esc.val, [prop(row, "task_id")])) +
                          "</legend><label>Contribution name <input data-specialist-row=\"" +
                          string(index) +
                          "\" data-specialist-field=\"name\" value=\"" +
                          string(invoke(esc.val, [prop(row, "name")])) +
                          "\" maxlength=\"4096\" " +
                          string(
                            if truthy(busy) {
                              v("disabled")
                            } else {
                              v("")
                            },
                          ) +
                          "></label><label>Accountable owner <select data-specialist-row=\"" +
                          string(index) +
                          "\" data-specialist-field=\"owner_id\" " +
                          string(
                            if truthy(busy) {
                              v("disabled")
                            } else {
                              v("")
                            },
                          ) +
                          ">" +
                          string(
                            call(
                              call(owners, "map", [
                                v(fn(arg_0 : V) -> V {
                                  let group_25905 : V = arg_0
                                  let id : V = opt(group_25905, "0")
                                  let name : V = opt(group_25905, "1")
                                  return v(
                                    "<option value=\"" +
                                    string(invoke(esc.val, [id])) +
                                    "\" " +
                                    string(
                                      if truthy(
                                          v(same(id, prop(row, "owner_id"))),
                                        ) {
                                        v("selected")
                                      } else {
                                        v("")
                                      },
                                    ) +
                                    ">" +
                                    string(invoke(esc.val, [name])) +
                                    " (" +
                                    string(invoke(esc.val, [id])) +
                                    ")</option>",
                                  )
                                }),
                              ]),
                              "join",
                              [v("")],
                            ),
                          ) +
                          "</select></label><label>Acceptance criteria, one per line <textarea data-specialist-row=\"" +
                          string(index) +
                          "\" data-specialist-field=\"criteria\" rows=\"3\" " +
                          string(
                            if truthy(busy) {
                              v("disabled")
                            } else {
                              v("")
                            },
                          ) +
                          ">" +
                          string(invoke(esc.val, [prop(row, "criteria")])) +
                          "</textarea></label><label>Required evidence, one per line <textarea data-specialist-row=\"" +
                          string(index) +
                          "\" data-specialist-field=\"evidence\" rows=\"3\" " +
                          string(
                            if truthy(busy) {
                              v("disabled")
                            } else {
                              v("")
                            },
                          ) +
                          ">" +
                          string(invoke(esc.val, [prop(row, "evidence")])) +
                          "</textarea></label><button type=\"button\" data-action=\"specialist-remove\" data-row=\"" +
                          string(index) +
                          "\" " +
                          string(
                            if truthy(
                                fallback(busy, () => {
                                  v(scalar(contributions, "length") <= 2.0)
                                }),
                              ) {
                              v("disabled")
                            } else {
                              v("")
                            },
                          ) +
                          ">Remove contribution " +
                          string(combine(index, v(1))) +
                          "</button></fieldset>",
                        )
                      }),
                    ]),
                    "join",
                    [v("")],
                  ),
                ) +
                "<button type=\"button\" data-action=\"specialist-add\" " +
                string(
                  if truthy(
                      fallback(busy, () => {
                        v(scalar(contributions, "length") >= 10.0)
                      }),
                    ) {
                    v("disabled")
                  } else {
                    v("")
                  },
                ) +
                ">Add contribution</button><p>Example: “Verify source claims”, acceptance “Every material claim has a checked source”, evidence “Source notes”. Each contribution inherits the original prerequisites. The original task waits for every contribution.</p><button type=\"button\" data-action=\"specialists\" " +
                string(if truthy(busy) { v("disabled") } else { v("") }) +
                ">Create specialist delegation</button><p>Creates a separate review-pending execution scope. Original board and native plan remain available; no work starts.</p></details>",
              )
            } else {
              v("")
            },
          ) +
          "\n      <ul>" +
          string(
            call(
              call(fallback(prop(item, "tasks"), () => sequence([])), "map", [
                v(fn(t : V) -> V {
                  return v(
                    "<li><strong>" +
                    string(invoke(esc.val, [prop(t, "name")])) +
                    "</strong> · owner: " +
                    string(invoke(esc.val, [prop(t, "owner_name")])) +
                    " (" +
                    string(invoke(esc.val, [prop(t, "owner_id")])) +
                    ")<br>Prerequisites: " +
                    string(
                      invoke(esc.val, [
                        fallback(
                          call(prop(t, "dependencies"), "join", [v(", ")]),
                          () => v("none"),
                        ),
                      ]),
                    ) +
                    "<br>Acceptance: " +
                    string(
                      invoke(esc.val, [
                        call(prop(t, "acceptance_criteria"), "join", [v("; ")]),
                      ]),
                    ) +
                    "<br>Required evidence: " +
                    string(
                      invoke(esc.val, [
                        call(prop(t, "required_evidence"), "join", [v("; ")]),
                      ]),
                    ) +
                    "<br>Status: " +
                    string(invoke(esc.val, [prop(t, "status")])) +
                    string(
                      if truthy(opt(prop(t, "waiting_on"), "length")) {
                        v(
                          " · waiting on " +
                          string(
                            invoke(esc.val, [
                              call(prop(t, "waiting_on"), "join", [v(", ")]),
                            ]),
                          ),
                        )
                      } else {
                        v("")
                      },
                    ) +
                    string(
                      if truthy(prop(t, "blocker")) {
                        v(
                          " · " + string(invoke(esc.val, [prop(t, "blocker")])),
                        )
                      } else {
                        v("")
                      },
                    ) +
                    string(
                      if truthy(prop(t, "review_id")) {
                        v(
                          "<br>Review: " +
                          string(invoke(esc.val, [prop(t, "review_id")])) +
                          " · authority: " +
                          string(invoke(esc.val, [prop(t, "reviewer_id")])),
                        )
                      } else {
                        v("")
                      },
                    ) +
                    string(
                      if truthy(
                          fallback(prop(t, "dispatchable"), () => {
                            prop(t, "reconcilable")
                          }),
                        ) {
                        v(
                          "<br><button type=\"button\" data-action=\"dispatch\" data-task=\"" +
                          string(invoke(esc.val, [prop(t, "task_id")])) +
                          "\" " +
                          string(
                            if truthy(busy) {
                              v("disabled")
                            } else {
                              v("")
                            },
                          ) +
                          ">" +
                          string(
                            if truthy(prop(t, "reconcilable")) {
                              v("Reconcile same attempt:")
                            } else {
                              v("Dispatch / reconcile")
                            },
                          ) +
                          " " +
                          string(invoke(esc.val, [prop(t, "name")])) +
                          "</button>",
                        )
                      } else {
                        v("")
                      },
                    ) +
                    "</li>",
                  )
                }),
              ]),
              "join",
              [v("")],
            ),
          ) +
          "</ul>\n      <div class=\"portfolio-buttons\"><button type=\"button\" data-action=\"prepare\" " +
          string(
            if truthy(fallback(busy, () => prop(item, "blocker"))) {
              v("disabled")
            } else {
              v("")
            },
          ) +
          ">Import / prepare ready tasks</button><button type=\"button\" data-action=\"assemble\" " +
          string(
            if truthy(
                fallback(busy, () => {
                  v(!same(prop(item, "status"), v("outputs_reviewed")))
                }),
              ) {
              v("disabled")
            } else {
              v("")
            },
          ) +
          ">Assemble reviewed outputs</button></div>\n      <p>MoonFlow controls readiness and attempts. Completion alone does not release dependents: the native named task review must accept the exact output. Unknown dispatches reconcile the same attempt.</p>\n      <details><summary>Targeted rework</summary><label>Task to correct <select data-rework-task " +
          string(if truthy(busy) { v("disabled") } else { v("") }) +
          ">" +
          string(
            call(
              call(fallback(prop(item, "tasks"), () => sequence([])), "map", [
                v(fn(t : V) -> V {
                  return v(
                    "<option value=\"" +
                    string(invoke(esc.val, [prop(t, "task_id")])) +
                    "\">" +
                    string(invoke(esc.val, [prop(t, "name")])) +
                    "</option>",
                  )
                }),
              ]),
              "join",
              [v("")],
            ),
          ) +
          "</select></label><label>Required correction <textarea data-field=\"reason\" rows=\"3\" " +
          string(if truthy(busy) { v("disabled") } else { v("") }) +
          ">" +
          string(invoke(esc.val, [prop(draft, "reason")])) +
          "</textarea></label><button type=\"button\" data-action=\"rework\" " +
          string(
            if truthy(fallback(busy, () => prop(item, "blocker"))) {
              v("disabled")
            } else {
              v("")
            },
          ) +
          ">Propose correction and dependent rework</button><p>Preserves the old result. The corrected task and all downstream tasks need new outputs and review; unrelated accepted outputs carry forward.</p></details>\n      <details><summary>Exact proposed MoonFlow graph</summary><pre>" +
          string(
            invoke(esc.val, [
              call(global_value("JSON"), "stringify", [
                prop(item, "graph"),
                absent,
                v(2),
              ]),
            ]),
          ) +
          "</pre></details>",
        )
      } else {
        v("")
      },
    ) +
    "\n    " +
    string(
      if truthy(assembly) {
        v(
          "<h4>Assembled internal deliverable <span class=\"ai-presentation-badge\" data-ai-presentation-label=\"true\" aria-label=\"AI-assisted presentation label\" title=\"Visual presentation label only; underlying document text is unchanged\">AI</span></h4><p>Customer acceptance, delivery and payment remain separate.</p><textarea readonly rows=\"18\" aria-label=\"Assembled deliverable text\">" +
          string(invoke(esc.val, [assembly])) +
          "</textarea><button type=\"button\" data-action=\"download\" " +
          string(if truthy(busy) { v("disabled") } else { v("") }) +
          ">Download assembled Markdown</button>",
        )
      } else {
        v("")
      },
    ) +
    "\n  </section>",
  )
}

///|
fn download_markdown(text : V, filename : V) -> V {
  let url : V = call(global_value("URL"), "createObjectURL", [
    make(global_value("Blob"), [
      sequence([text]),
      obj([("type", v("text/markdown;charset=utf-8"))]),
    ]),
  ])
  let a : V = call(global_value("document"), "createElement", [v("a")])
  put(a, "href", url) |> ignore
  put(a, "download", filename) |> ignore
  call(a, "click", []) |> ignore
  invoke(global_value("setTimeout"), [
    v(fn() -> V { return call(global_value("URL"), "revokeObjectURL", [url]) }),
    v(0),
  ])
  |> ignore
  undef()
}

///|
fn mount_deliverable_panel(host : V, arg_1 : V) -> V {
  let group_30226 : V = default_value(arg_1, () => obj([]))
  let fetcher : V = default_value(prop(group_30226, "fetcher"), () => {
    global_value("fetch")
  })
  let download : V = default_value(prop(group_30226, "download"), () => {
    v(download_markdown)
  })
  let mut entries_value : V = sequence([])
  let mut selected : V = v("")
  let mut busy : V = v(false)
  let mut error_value : V = v("")
  let mut notice : V = v("")
  let mut assembly : V = v("")
  let mut disposed : V = v(false)
  let mut render_generation : V = v(0)
  let mut operation_epoch : V = v(0)
  let draft : V = obj([
    ("briefOpen", v(false)),
    ("briefOwner", v("")),
    ("briefIncludeSource", v(false)),
    ("briefPreview", absent),
    ("briefBusy", v(false)),
    ("handoffTask", v("")),
    ("handoffOwner", v("")),
    ("handoffReason", v("")),
    ("handoffPreview", absent),
    ("outcome", v("")),
    ("planText", v("")),
    ("workspaceRoot", v("")),
    ("modelSelector", v("")),
    ("reason", v("")),
    ("acceptanceRows", sequence([])),
    ("planError", v("")),
    ("cancelable", v(false)),
    ("ownerLimits", v("")),
    ("specialistRows", absent),
    ("integrationTask", v("")),
    ("evidenceFiles", sequence([])),
    ("evidencePreview", absent),
    ("inspectedEvidence", absent),
  ])
  fn clear_brief() -> V {
    put(draft, "briefOpen", v(false)) |> ignore
    put(draft, "briefOwner", v("")) |> ignore
    put(draft, "briefIncludeSource", v(false)) |> ignore
    put(draft, "briefPreview", absent) |> ignore
    put(draft, "briefBusy", v(false)) |> ignore
    undef()
  }
  fn clear_dependencies() -> V {
    put(draft, "dependencyTask", v("")) |> ignore
    put(draft, "dependencyIds", sequence([])) |> ignore
    put(draft, "dependencyReason", v("")) |> ignore
    put(draft, "dependencyPreview", absent) |> ignore
    put(draft, "dependencyBusy", v(false)) |> ignore
    undef()
  }
  fn clear_source_assignment() -> V {
    put(draft, "sourceTask", v("")) |> ignore
    put(draft, "sourceRefs", sequence([])) |> ignore
    put(draft, "sourceReason", v("")) |> ignore
    put(draft, "sourcePreview", absent) |> ignore
    put(draft, "sourceBusy", v(false)) |> ignore
    undef()
  }
  clear_dependencies() |> ignore
  clear_source_assignment() |> ignore
  fn refresh() -> V {
    promise(() => {
      let response : V = wait(() => invoke(fetcher, [v("/api/deliverables")]))
      let value : V = wait(() => call(response, "json", []))
      if truthy(v(!truthy(prop(response, "ok")))) {
        return @host.reject(
          invoke(global_value("Error"), [
            fallback(prop(value, "error"), () => {
              v("Deliverable host unavailable")
            }),
          ]),
        )
      }
      if truthy(disposed) {
        return undef()
      }
      @host.checked(() => clear_brief()) |> ignore
      @host.checked(() => clear_dependencies()) |> ignore
      @host.checked(() => clear_source_assignment()) |> ignore
      @host.checked(() => {
        entries_value = prop(value, "deliverables")
        entries_value
      })
      |> ignore
      if truthy(
          then_value(v(!truthy(selected)), () => prop(entries_value, "length")),
        ) {
        @host.checked(() => {
          selected = prop(lookup(entries_value, v(0)), "id")
          selected
        })
        |> ignore
      }
      undef()
    })
  }
  fn set_plan(text : V) -> V {
    if truthy(v(same(prop(draft, "planText"), text))) {
      return undef()
    }
    put(draft, "planText", text) |> ignore
    put(draft, "evidencePreview", absent) |> ignore
    put(draft, "planError", v("")) |> ignore
    call(prop(draft, "evidenceFiles"), "forEach", [
      v(fn(file : V) -> V {
        put(file, "task_ids", sequence([])) |> ignore
        undef()
      }),
    ])
    |> ignore
    let attempted = wrap_exception(() => {
      put(
        draft,
        "acceptanceRows",
        if truthy(text) {
          invoke(prop(prop(api_bindings, "dependency_0"), "acceptanceRows"), [
            text,
          ])
        } else {
          sequence([])
        },
      )
      |> ignore
      fallthrough
    })
    match attempted {
      Ok(value) => if !same(value, fallthrough) { return value }
      Err(thrown) => {
        let e = thrown
        put(draft, "acceptanceRows", sequence([])) |> ignore
        put(draft, "planError", prop(e, "message")) |> ignore
      }
    }
    undef()
  }
  fn render() -> V {
    if truthy(disposed) {
      return undef()
    }
    let generation : V = {
      render_generation = combine(render_generation, v(1))
      render_generation
    }
    let rendered_selection : V = selected
    let rendered_plan : V = prop(draft, "planText")
    let current_value : V = v(fn() -> V {
      return then_value(
        then_value(v(!truthy(disposed)), () => {
          v(same(generation, render_generation))
        }),
        () => v(same(selected, rendered_selection)),
      )
    })
    put(
      host,
      "innerHTML",
      render_deliverable_panel(
        obj([
          ("entries", entries_value),
          ("selected", selected),
          ("draft", draft),
          ("busy", busy),
          ("error", error_value),
          ("notice", notice),
          ("assembly", assembly),
        ]),
      ),
    )
    |> ignore
    fn invalidate_preview() -> V {
      put(draft, "evidencePreview", absent) |> ignore
      let preview : V = call(host, "querySelector", [
        v("[data-evidence-preview]"),
      ])
      if truthy(preview) {
        put(
          preview,
          "innerHTML",
          v(
            "<p>Draft changed. Preview the complete mapping again before saving.</p>",
          ),
        )
        |> ignore
      }
      let save : V = call(host, "querySelector", [v("[data-action=\"create\"]")])
      if truthy(save) {
        put(save, "disabled", v(true)) |> ignore
      }
      undef()
    }
    call(call(host, "querySelectorAll", [v("[data-field]")]), "forEach", [
      v(fn(field : V) -> V {
        call(field, "addEventListener", [
          v("input"),
          v(fn(e : V) -> V {
            if truthy(
                fallback(v(!truthy(invoke(current_value, []))), () => busy),
              ) {
              return undef()
            }
            if truthy(
                v(
                  same(
                    prop(prop(prop(e, "target"), "dataset"), "field"),
                    v("planText"),
                  ),
                ),
              ) {
              set_plan(prop(prop(e, "target"), "value")) |> ignore
            } else {
              put(
                draft,
                string(prop(prop(prop(e, "target"), "dataset"), "field")),
                prop(prop(e, "target"), "value"),
              )
              |> ignore
            }
            if truthy(
                call(
                  sequence([
                    v("planText"),
                    v("outcome"),
                    v("workspaceRoot"),
                    v("modelSelector"),
                  ]),
                  "includes",
                  [prop(prop(prop(e, "target"), "dataset"), "field")],
                ),
              ) {
              invalidate_preview() |> ignore
            }
            if truthy(
                call(
                  sequence([
                    v("handoffTask"),
                    v("handoffOwner"),
                    v("handoffReason"),
                  ]),
                  "includes",
                  [prop(prop(prop(e, "target"), "dataset"), "field")],
                ),
              ) {
              put(draft, "handoffPreview", absent) |> ignore
              let save : V = call(host, "querySelector", [
                v("[data-action=\"owner-handoff\"]"),
              ])
              if truthy(save) {
                put(save, "disabled", v(true)) |> ignore
              }
              let preview : V = call(host, "querySelector", [
                v("[data-handoff-preview]"),
              ])
              if truthy(preview) {
                put(
                  preview,
                  "innerHTML",
                  v("<p>Assignment changed. Preview again.</p>"),
                )
                |> ignore
              }
            }
            if truthy(
                v(
                  same(
                    prop(prop(prop(e, "target"), "dataset"), "field"),
                    v("dependencyReason"),
                  ),
                ),
              ) {
              put(draft, "dependencyPreview", absent) |> ignore
              let save : V = call(host, "querySelector", [
                v("[data-action=\"prerequisites\"]"),
              ])
              if truthy(save) {
                put(save, "disabled", v(true)) |> ignore
              }
              let preview : V = call(host, "querySelector", [
                v("[data-dependency-preview]"),
              ])
              if truthy(preview) {
                put(
                  preview,
                  "innerHTML",
                  v("<p>Reason changed. Preview again.</p>"),
                )
                |> ignore
              }
            }
            if truthy(
                v(
                  same(
                    prop(prop(prop(e, "target"), "dataset"), "field"),
                    v("sourceReason"),
                  ),
                ),
              ) {
              put(draft, "sourcePreview", absent) |> ignore
              let save : V = call(host, "querySelector", [
                v("[data-action=\"source-assignment\"]"),
              ])
              if truthy(save) {
                put(save, "disabled", v(true)) |> ignore
              }
              let preview : V = call(host, "querySelector", [
                v("[data-source-preview]"),
              ])
              if truthy(preview) {
                put(
                  preview,
                  "innerHTML",
                  v("<p>Reason changed. Preview again.</p>"),
                )
                |> ignore
              }
            }
            undef()
          }),
        ])
        |> ignore
        if truthy(v(same(prop(prop(field, "dataset"), "field"), v("planText")))) {
          call(field, "addEventListener", [
            v("change"),
            v(fn() -> V {
              if truthy(
                  then_value(invoke(current_value, []), () => v(!truthy(busy))),
                ) {
                render() |> ignore
              }
              undef()
            }),
          ])
          |> ignore
        }
        undef()
      }),
    ])
    |> ignore
    call(
      call(host, "querySelectorAll", [v("[data-acceptance-field]")]),
      "forEach",
      [
        v(fn(field : V) -> V {
          return call(field, "addEventListener", [
            v("input"),
            v(fn(e : V) -> V {
              if truthy(
                  fallback(
                    fallback(v(!truthy(invoke(current_value, []))), () => busy),
                    () => v(!same(prop(draft, "planText"), rendered_plan)),
                  ),
                ) {
                return undef()
              }
              let row : V = call(prop(draft, "acceptanceRows"), "find", [
                v(fn(row : V) -> V {
                  return v(
                    same(
                      prop(row, "task_id"),
                      prop(prop(prop(e, "target"), "dataset"), "acceptanceTask"),
                    ),
                  )
                }),
              ])
              if truthy(
                  then_value(row, () => {
                    call(sequence([v("criteria"), v("evidence")]), "includes", [
                      prop(
                        prop(prop(e, "target"), "dataset"),
                        "acceptanceField",
                      ),
                    ])
                  }),
                ) {
                put(
                  row,
                  string(
                    prop(prop(prop(e, "target"), "dataset"), "acceptanceField"),
                  ),
                  prop(prop(e, "target"), "value"),
                )
                |> ignore
                invalidate_preview() |> ignore
              }
              undef()
            }),
          ])
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("[data-plan-file]")]),
      "addEventListener",
      [
        v("change"),
        v(fn(e : V) -> V {
          promise(() => {
            if truthy(
                @host.checked(() => {
                  fallback(v(!truthy(invoke(current_value, []))), () => busy)
                }),
              ) {
              return undef()
            }
            let file : V = optional_lookup(
              prop(prop(e, "target"), "files"),
              v(0),
            )
            if truthy(v(!truthy(file))) {
              return undef()
            }
            let epoch : V = {
              operation_epoch = combine(operation_epoch, v(1))
              operation_epoch
            }
            @host.checked(() => {
              busy = v(true)
              busy
            })
            |> ignore
            @host.checked(() => put(draft, "cancelable", v(true))) |> ignore
            @host.checked(() => {
              error_value = v("")
              error_value
            })
            |> ignore
            @host.checked(() => {
              notice = v("")
              notice
            })
            |> ignore
            @host.checked(() => render()) |> ignore
            let attempted = wrap_async(() => {
              let text : V = wait(() => {
                invoke(
                  prop(prop(api_bindings, "dependency_0"), "readNativePlanFile"),
                  [file],
                )
              })
              if truthy(
                  then_value(v(!truthy(disposed)), () => {
                    v(same(epoch, operation_epoch))
                  }),
                ) {
                @host.checked(() => set_plan(text)) |> ignore
              }
              fallthrough
            })
            match attempted {
              Ok(_) => ()
              Err(thrown) => {
                let e = thrown
                if truthy(
                    then_value(v(!truthy(disposed)), () => {
                      v(same(epoch, operation_epoch))
                    }),
                  ) {
                  @host.checked(() => {
                    error_value = prop(e, "message")
                    error_value
                  })
                  |> ignore
                }
              }
            }
            if truthy(v(same(epoch, operation_epoch))) {
              @host.checked(() => {
                busy = v(false)
                busy
              })
              |> ignore
              @host.checked(() => put(draft, "cancelable", v(false))) |> ignore
              @host.checked(() => render()) |> ignore
            }
            undef()
          })
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("[data-evidence-files]")]),
      "addEventListener",
      [
        v("change"),
        v(fn(e : V) -> V {
          promise(() => {
            if truthy(
                @host.checked(() => {
                  fallback(v(!truthy(invoke(current_value, []))), () => busy)
                }),
              ) {
              return undef()
            }
            let files : V = @host.checked(() => {
              call(global_value("Array"), "from", [
                fallback(prop(prop(e, "target"), "files"), () => sequence([])),
              ])
            })
            if truthy(v(!truthy(prop(files, "length")))) {
              return undef()
            }
            let epoch : V = {
              operation_epoch = combine(operation_epoch, v(1))
              operation_epoch
            }
            @host.checked(() => {
              busy = v(true)
              busy
            })
            |> ignore
            @host.checked(() => put(draft, "cancelable", v(true))) |> ignore
            @host.checked(() => {
              error_value = v("")
              error_value
            })
            |> ignore
            @host.checked(() => {
              notice = v("")
              notice
            })
            |> ignore
            @host.checked(() => render()) |> ignore
            let attempted = wrap_async(() => {
              let loaded : V = wait(() => read_evidence_files(files))
              if truthy(
                  then_value(v(!truthy(disposed)), () => {
                    v(same(epoch, operation_epoch))
                  }),
                ) {
                @host.checked(() => put(draft, "evidenceFiles", loaded))
                |> ignore
                @host.checked(() => put(draft, "evidencePreview", absent))
                |> ignore
              }
              fallthrough
            })
            match attempted {
              Ok(_) => ()
              Err(thrown) => {
                let e = thrown
                if truthy(
                    then_value(v(!truthy(disposed)), () => {
                      v(same(epoch, operation_epoch))
                    }),
                  ) {
                  @host.checked(() => {
                    error_value = prop(e, "message")
                    error_value
                  })
                  |> ignore
                }
              }
            }
            if truthy(v(same(epoch, operation_epoch))) {
              @host.checked(() => {
                busy = v(false)
                busy
              })
              |> ignore
              @host.checked(() => put(draft, "cancelable", v(false))) |> ignore
              @host.checked(() => render()) |> ignore
            }
            undef()
          })
        }),
      ],
    )
    |> ignore
    call(
      call(host, "querySelectorAll", [v("[data-evidence-inspected]")]),
      "forEach",
      [
        v(fn(field : V) -> V {
          return call(field, "addEventListener", [
            v("change"),
            v(fn(e : V) -> V {
              if truthy(
                  fallback(v(!truthy(invoke(current_value, []))), () => busy),
                ) {
                return undef()
              }
              put(
                lookup(
                  prop(draft, "evidenceFiles"),
                  invoke(global_value("Number"), [
                    prop(
                      prop(prop(e, "target"), "dataset"),
                      "evidenceInspected",
                    ),
                  ]),
                ),
                "inspected",
                prop(prop(e, "target"), "checked"),
              )
              |> ignore
              invalidate_preview() |> ignore
              undef()
            }),
          ])
        }),
      ],
    )
    |> ignore
    call(
      call(host, "querySelectorAll", [v("[data-evidence-task]")]),
      "forEach",
      [
        v(fn(field : V) -> V {
          return call(field, "addEventListener", [
            v("change"),
            v(fn(e : V) -> V {
              if truthy(
                  fallback(
                    fallback(v(!truthy(invoke(current_value, []))), () => busy),
                    () => v(!same(prop(draft, "planText"), rendered_plan)),
                  ),
                ) {
                return undef()
              }
              let file : V = lookup(
                prop(draft, "evidenceFiles"),
                invoke(global_value("Number"), [
                  prop(prop(prop(e, "target"), "dataset"), "evidenceRow"),
                ]),
              )
              let id : V = prop(
                prop(prop(e, "target"), "dataset"),
                "evidenceTask",
              )
              put(
                file,
                "task_ids",
                if truthy(prop(prop(e, "target"), "checked")) {
                  sequence(
                    spread([
                      v(
                        call(global_value("Array"), "from", [
                          make(global_value("Set"), [
                            sequence(
                              spread([
                                v(
                                  call(global_value("Array"), "from", [
                                    prop(file, "task_ids"),
                                  ]),
                                ),
                                sequence([id]),
                              ]).cast(),
                            ),
                          ]),
                        ]),
                      ),
                    ]).cast(),
                  )
                } else {
                  call(prop(file, "task_ids"), "filter", [
                    v(fn(task : V) -> V { return v(!same(task, id)) }),
                  ])
                },
              )
              |> ignore
              invalidate_preview() |> ignore
              undef()
            }),
          ])
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("[data-brief-owner]")]),
      "addEventListener",
      [
        v("change"),
        v(fn(e : V) -> V {
          if truthy(fallback(v(!truthy(invoke(current_value, []))), () => busy)) {
            return undef()
          }
          put(draft, "briefOpen", v(true)) |> ignore
          put(draft, "briefOwner", prop(prop(e, "target"), "value")) |> ignore
          put(draft, "briefPreview", absent) |> ignore
          ({
            notice = v("")
            notice
          })
          |> ignore
          ({
            error_value = v("")
            error_value
          })
          |> ignore
          render() |> ignore
          undef()
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("[data-brief-source]")]),
      "addEventListener",
      [
        v("change"),
        v(fn(e : V) -> V {
          if truthy(fallback(v(!truthy(invoke(current_value, []))), () => busy)) {
            return undef()
          }
          put(draft, "briefOpen", v(true)) |> ignore
          put(draft, "briefIncludeSource", prop(prop(e, "target"), "checked"))
          |> ignore
          put(draft, "briefPreview", absent) |> ignore
          ({
            notice = v("")
            notice
          })
          |> ignore
          ({
            error_value = v("")
            error_value
          })
          |> ignore
          render() |> ignore
          undef()
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("[data-select]")]),
      "addEventListener",
      [
        v("change"),
        v(fn(e : V) -> V {
          if truthy(fallback(v(!truthy(invoke(current_value, []))), () => busy)) {
            return undef()
          }
          ({
            selected = prop(prop(e, "target"), "value")
            selected
          })
          |> ignore
          clear_brief() |> ignore
          clear_dependencies() |> ignore
          clear_source_assignment() |> ignore
          put(draft, "handoffPreview", absent) |> ignore
          put(draft, "handoffTask", v("")) |> ignore
          put(draft, "handoffOwner", v("")) |> ignore
          put(draft, "handoffReason", v("")) |> ignore
          put(draft, "ownerLimits", v("")) |> ignore
          put(draft, "specialistRows", absent) |> ignore
          put(draft, "integrationTask", v("")) |> ignore
          put(draft, "inspectedEvidence", absent) |> ignore
          ({
            assembly = v("")
            assembly
          })
          |> ignore
          ({
            error_value = v("")
            error_value
          })
          |> ignore
          ({
            notice = v("")
            notice
          })
          |> ignore
          render() |> ignore
          undef()
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("[data-source-task]")]),
      "addEventListener",
      [
        v("change"),
        v(fn(e : V) -> V {
          if truthy(fallback(v(!truthy(invoke(current_value, []))), () => busy)) {
            return undef()
          }
          clear_source_assignment() |> ignore
          put(draft, "sourceTask", prop(prop(e, "target"), "value")) |> ignore
          put(
            draft,
            "sourceRefs",
            call(
              call(
                fallback(
                  opt(
                    opt(
                      opt(
                        call(entries_value, "find", [
                          v(fn(item : V) -> V {
                            return v(same(prop(item, "id"), selected))
                          }),
                        ]),
                        "source",
                      ),
                      "local_evidence",
                    ),
                    "files",
                  ),
                  () => sequence([]),
                ),
                "filter",
                [
                  v(fn(file : V) -> V {
                    return call(prop(file, "task_ids"), "includes", [
                      prop(draft, "sourceTask"),
                    ])
                  }),
                ],
              ),
              "map",
              [v(fn(file : V) -> V { return prop(file, "artifact_ref") })],
            ),
          )
          |> ignore
          ({
            error_value = v("")
            error_value
          })
          |> ignore
          ({
            notice = v("")
            notice
          })
          |> ignore
          render() |> ignore
          undef()
        }),
      ],
    )
    |> ignore
    call(call(host, "querySelectorAll", [v("[data-source-ref]")]), "forEach", [
      v(fn(field : V) -> V {
        return call(field, "addEventListener", [
          v("change"),
          v(fn(e : V) -> V {
            if truthy(
                fallback(v(!truthy(invoke(current_value, []))), () => busy),
              ) {
              return undef()
            }
            let ref_value : V = prop(
              prop(prop(e, "target"), "dataset"),
              "sourceRef",
            )
            put(
              draft,
              "sourceRefs",
              if truthy(prop(prop(e, "target"), "checked")) {
                sequence(
                  spread([
                    v(
                      call(global_value("Array"), "from", [
                        make(global_value("Set"), [
                          sequence(
                            spread([
                              v(
                                call(global_value("Array"), "from", [
                                  prop(draft, "sourceRefs"),
                                ]),
                              ),
                              sequence([ref_value]),
                            ]).cast(),
                          ),
                        ]),
                      ]),
                    ),
                  ]).cast(),
                )
              } else {
                call(prop(draft, "sourceRefs"), "filter", [
                  v(fn(value : V) -> V { return v(!same(value, ref_value)) }),
                ])
              },
            )
            |> ignore
            put(draft, "sourcePreview", absent) |> ignore
            ({
              notice = v("")
              notice
            })
            |> ignore
            ({
              error_value = v("")
              error_value
            })
            |> ignore
            render() |> ignore
            undef()
          }),
        ])
      }),
    ])
    |> ignore
    optional_method(
      call(host, "querySelector", [v("[data-dependency-task]")]),
      "addEventListener",
      [
        v("change"),
        v(fn(e : V) -> V {
          if truthy(fallback(v(!truthy(invoke(current_value, []))), () => busy)) {
            return undef()
          }
          clear_dependencies() |> ignore
          put(draft, "dependencyTask", prop(prop(e, "target"), "value"))
          |> ignore
          put(
            draft,
            "dependencyIds",
            sequence(
              spread([
                v(
                  call(global_value("Array"), "from", [
                    fallback(
                      opt(
                        optional_method(
                          opt(
                            call(entries_value, "find", [
                              v(fn(item : V) -> V {
                                return v(same(prop(item, "id"), selected))
                              }),
                            ]),
                            "tasks",
                          ),
                          "find",
                          [
                            v(fn(task : V) -> V {
                              return v(
                                same(
                                  prop(task, "task_id"),
                                  prop(prop(e, "target"), "value"),
                                ),
                              )
                            }),
                          ],
                        ),
                        "dependencies",
                      ),
                      () => sequence([]),
                    ),
                  ]),
                ),
              ]).cast(),
            ),
          )
          |> ignore
          ({
            error_value = v("")
            error_value
          })
          |> ignore
          ({
            notice = v("")
            notice
          })
          |> ignore
          render() |> ignore
          undef()
        }),
      ],
    )
    |> ignore
    call(
      call(host, "querySelectorAll", [v("[data-dependency-prerequisite]")]),
      "forEach",
      [
        v(fn(field : V) -> V {
          return call(field, "addEventListener", [
            v("change"),
            v(fn(e : V) -> V {
              if truthy(
                  fallback(v(!truthy(invoke(current_value, []))), () => busy),
                ) {
                return undef()
              }
              let id : V = prop(
                prop(prop(e, "target"), "dataset"),
                "dependencyPrerequisite",
              )
              put(
                draft,
                "dependencyIds",
                if truthy(prop(prop(e, "target"), "checked")) {
                  sequence(
                    spread([
                      v(
                        call(global_value("Array"), "from", [
                          make(global_value("Set"), [
                            sequence(
                              spread([
                                v(
                                  call(global_value("Array"), "from", [
                                    prop(draft, "dependencyIds"),
                                  ]),
                                ),
                                sequence([id]),
                              ]).cast(),
                            ),
                          ]),
                        ]),
                      ),
                    ]).cast(),
                  )
                } else {
                  call(prop(draft, "dependencyIds"), "filter", [
                    v(fn(value : V) -> V { return v(!same(value, id)) }),
                  ])
                },
              )
              |> ignore
              put(draft, "dependencyPreview", absent) |> ignore
              ({
                notice = v("")
                notice
              })
              |> ignore
              ({
                error_value = v("")
                error_value
              })
              |> ignore
              render() |> ignore
              undef()
            }),
          ])
        }),
      ],
    )
    |> ignore
    call(
      call(host, "querySelectorAll", [v("[data-specialist-field]")]),
      "forEach",
      [
        v(fn(field : V) -> V {
          return call(field, "addEventListener", [
            if truthy(
                v(
                  same(
                    prop(prop(field, "dataset"), "specialistField"),
                    v("owner_id"),
                  ),
                ),
              ) {
              v("change")
            } else {
              v("input")
            },
            v(fn(e : V) -> V {
              if truthy(
                  fallback(v(!truthy(invoke(current_value, []))), () => busy),
                ) {
                return undef()
              }
              put(
                draft,
                "specialistRows",
                fallback(prop(draft, "specialistRows"), () => {
                  specialist_rows(
                    call(entries_value, "find", [
                      v(fn(item : V) -> V {
                        return v(same(prop(item, "id"), selected))
                      }),
                    ]),
                    undef(),
                    undef(),
                  )
                }),
              )
              |> ignore
              let row : V = lookup(
                prop(draft, "specialistRows"),
                invoke(global_value("Number"), [
                  prop(prop(prop(e, "target"), "dataset"), "specialistRow"),
                ]),
              )
              if truthy(row) {
                put(
                  row,
                  string(
                    prop(prop(prop(e, "target"), "dataset"), "specialistField"),
                  ),
                  prop(prop(e, "target"), "value"),
                )
                |> ignore
              }
              undef()
            }),
          ])
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("[data-specialist-task]")]),
      "addEventListener",
      [
        v("change"),
        v(fn(e : V) -> V {
          if truthy(
              then_value(invoke(current_value, []), () => v(!truthy(busy))),
            ) {
            put(draft, "integrationTask", prop(prop(e, "target"), "value"))
            |> ignore
          }
          undef()
        }),
      ],
    )
    |> ignore
    call(call(host, "querySelectorAll", [v("[data-action]")]), "forEach", [
      v(fn(button : V) -> V {
        return call(button, "addEventListener", [
          v("click"),
          v(fn() -> V {
            promise(() => {
              if truthy(
                  @host.checked(() => v(!truthy(invoke(current_value, [])))),
                ) {
                return undef()
              }
              let action : V = prop(prop(button, "dataset"), "action")
              if truthy(v(same(action, v("source-assignment-cancel")))) {
                if truthy(
                    then_value(busy, () => v(!truthy(prop(draft, "sourceBusy")))),
                  ) {
                  return undef()
                }
                ({
                  operation_epoch = combine(operation_epoch, v(1))
                  operation_epoch
                })
                |> ignore
                @host.checked(() => {
                  busy = v(false)
                  busy
                })
                |> ignore
                @host.checked(() => put(draft, "cancelable", v(false)))
                |> ignore
                @host.checked(() => clear_source_assignment()) |> ignore
                @host.checked(() => {
                  error_value = v("")
                  error_value
                })
                |> ignore
                @host.checked(() => {
                  notice = v(
                    "Source assignment draft cancelled. Saved boards remain available.",
                  )
                  notice
                })
                |> ignore
                @host.checked(() => render()) |> ignore
                return undef()
              }
              if truthy(v(same(action, v("prerequisites-cancel")))) {
                if truthy(
                    then_value(busy, () => {
                      v(!truthy(prop(draft, "dependencyBusy")))
                    }),
                  ) {
                  return undef()
                }
                ({
                  operation_epoch = combine(operation_epoch, v(1))
                  operation_epoch
                })
                |> ignore
                @host.checked(() => {
                  busy = v(false)
                  busy
                })
                |> ignore
                @host.checked(() => put(draft, "cancelable", v(false)))
                |> ignore
                @host.checked(() => clear_dependencies()) |> ignore
                @host.checked(() => {
                  error_value = v("")
                  error_value
                })
                |> ignore
                @host.checked(() => {
                  notice = v(
                    "Prerequisite draft cancelled. Saved boards remain available.",
                  )
                  notice
                })
                |> ignore
                @host.checked(() => render()) |> ignore
                return undef()
              }
              if truthy(v(same(action, v("brief-cancel")))) {
                if truthy(
                    then_value(busy, () => v(!truthy(prop(draft, "briefBusy")))),
                  ) {
                  return undef()
                }
                ({
                  operation_epoch = combine(operation_epoch, v(1))
                  operation_epoch
                })
                |> ignore
                @host.checked(() => {
                  busy = v(false)
                  busy
                })
                |> ignore
                @host.checked(() => put(draft, "cancelable", v(false)))
                |> ignore
                @host.checked(() => clear_brief()) |> ignore
                @host.checked(() => {
                  error_value = v("")
                  error_value
                })
                |> ignore
                @host.checked(() => {
                  notice = v("")
                  notice
                })
                |> ignore
                @host.checked(() => render()) |> ignore
                return undef()
              }
              if truthy(v(same(action, v("cancel-draft")))) {
                if truthy(
                    then_value(busy, () => v(!truthy(prop(draft, "cancelable")))),
                  ) {
                  return undef()
                }
                ({
                  operation_epoch = combine(operation_epoch, v(1))
                  operation_epoch
                })
                |> ignore
                @host.checked(() => {
                  busy = v(false)
                  busy
                })
                |> ignore
                @host.checked(() => put(draft, "cancelable", v(false)))
                |> ignore
                @host.checked(() => clear_brief()) |> ignore
                @host.checked(() => clear_dependencies()) |> ignore
                @host.checked(() => clear_source_assignment()) |> ignore
                @host.checked(() => set_plan(v(""))) |> ignore
                @host.checked(() => put(draft, "evidenceFiles", sequence([])))
                |> ignore
                @host.checked(() => put(draft, "evidencePreview", absent))
                |> ignore
                @host.checked(() => put(draft, "handoffTask", v(""))) |> ignore
                @host.checked(() => put(draft, "handoffOwner", v(""))) |> ignore
                @host.checked(() => put(draft, "handoffReason", v("")))
                |> ignore
                @host.checked(() => put(draft, "handoffPreview", absent))
                |> ignore
                @host.checked(() => put(draft, "outcome", v(""))) |> ignore
                @host.checked(() => put(draft, "workspaceRoot", v("")))
                |> ignore
                @host.checked(() => put(draft, "modelSelector", v("")))
                |> ignore
                @host.checked(() => {
                  error_value = v("")
                  error_value
                })
                |> ignore
                @host.checked(() => {
                  notice = v(
                    "Unsaved task draft cancelled. Saved boards remain available.",
                  )
                  notice
                })
                |> ignore
                @host.checked(() => render()) |> ignore
                return undef()
              }
              if truthy(busy) {
                return undef()
              }
              if truthy(
                  fallback(v(same(action, v("brief-preview"))), () => {
                    v(same(action, v("brief-download")))
                  }),
                ) {
                @host.checked(() => put(draft, "briefOpen", v(true))) |> ignore
                let item : V = @host.checked(() => {
                  call(entries_value, "find", [
                    v(fn(item : V) -> V {
                      return v(same(prop(item, "id"), selected))
                    }),
                  ])
                })
                let prior : V = prop(draft, "briefPreview")
                if truthy(
                    fallback(
                      fallback(v(!truthy(opt(item, "execution_digest"))), () => {
                        v(!truthy(prop(draft, "briefOwner")))
                      }),
                      () => {
                        then_value(v(same(action, v("brief-download"))), () => {
                          v(!truthy(prior))
                        })
                      },
                    ),
                  ) {
                  @host.checked(() => {
                    error_value = v(
                      "Choose an owner and preview this exact brief before downloading",
                    )
                    error_value
                  })
                  |> ignore
                  @host.checked(() => render()) |> ignore
                  return undef()
                }
                let body : V = merge([
                  obj([
                    ("id", selected),
                    ("ownerId", prop(draft, "briefOwner")),
                    ("executionDigest", prop(item, "execution_digest")),
                    ("includeSourceText", prop(draft, "briefIncludeSource")),
                  ]),
                  if truthy(v(same(action, v("brief-download")))) {
                    obj([("packetDigest", prop(prior, "content_digest"))])
                  } else {
                    obj([])
                  },
                  obj([]),
                ])
                let epoch : V = {
                  operation_epoch = combine(operation_epoch, v(1))
                  operation_epoch
                }
                @host.checked(() => put(draft, "briefPreview", absent))
                |> ignore
                @host.checked(() => {
                  busy = v(true)
                  busy
                })
                |> ignore
                @host.checked(() => put(draft, "briefBusy", v(true))) |> ignore
                @host.checked(() => put(draft, "cancelable", v(true))) |> ignore
                @host.checked(() => {
                  error_value = v("")
                  error_value
                })
                |> ignore
                @host.checked(() => {
                  notice = v("")
                  notice
                })
                |> ignore
                @host.checked(() => render()) |> ignore
                let attempted = wrap_async(() => {
                  let response : V = wait(() => {
                    invoke(fetcher, [
                      v("/api/deliverables/delegation-brief"),
                      obj([
                        ("method", v("POST")),
                        (
                          "headers",
                          obj([("Content-Type", v("application/json"))]),
                        ),
                        (
                          "body",
                          call(global_value("JSON"), "stringify", [body]),
                        ),
                      ]),
                    ])
                  })
                  let brief : V = wait(() => call(response, "json", []))
                  if truthy(
                      fallback(disposed, () => v(!same(epoch, operation_epoch))),
                    ) {
                    return undef()
                  }
                  if truthy(v(!truthy(prop(response, "ok")))) {
                    return @host.reject(
                      invoke(global_value("Error"), [
                        fallback(prop(brief, "error"), () => {
                          v("HTTP " + string(prop(response, "status")))
                        }),
                      ]),
                    )
                  }
                  if truthy(
                      fallback(
                        fallback(
                          fallback(
                            fallback(
                              v(!same(prop(brief, "id"), prop(body, "id"))),
                              () => {
                                v(
                                  !same(
                                    prop(brief, "owner_id"),
                                    prop(body, "ownerId"),
                                  ),
                                )
                              },
                            ),
                            () => {
                              v(
                                !same(
                                  prop(brief, "execution_digest"),
                                  prop(body, "executionDigest"),
                                ),
                              )
                            },
                          ),
                          () => {
                            v(
                              !same(
                                prop(brief, "source_text_included"),
                                prop(body, "includeSourceText"),
                              ),
                            )
                          },
                        ),
                        () => {
                          then_value(
                            then_value(prior, () => {
                              v(same(action, v("brief-download")))
                            }),
                            () => {
                              v(
                                !same(
                                  prop(brief, "content_digest"),
                                  prop(prior, "content_digest"),
                                ),
                              )
                            },
                          )
                        },
                      ),
                    ) {
                    return @host.reject(
                      invoke(global_value("Error"), [
                        v("Owner brief response changed; preview again"),
                      ]),
                    )
                  }
                  @host.checked(() => put(draft, "briefPreview", brief))
                  |> ignore
                  if truthy(v(same(action, v("brief-download")))) {
                    @host.checked(() => {
                      invoke(download, [
                        prop(brief, "text"),
                        prop(brief, "filename"),
                      ])
                    })
                    |> ignore
                    @host.checked(() => {
                      notice = v(
                        "Owner brief downloaded locally. Nothing was sent and no work started.",
                      )
                      notice
                    })
                    |> ignore
                  } else {
                    @host.checked(() => {
                      notice = v(
                        "Owner brief ready to inspect. Download will reverify saved source bytes.",
                      )
                      notice
                    })
                    |> ignore
                  }
                  fallthrough
                })
                match attempted {
                  Ok(_) => ()
                  Err(thrown) => {
                    let e = thrown
                    if truthy(
                        then_value(v(!truthy(disposed)), () => {
                          v(same(epoch, operation_epoch))
                        }),
                      ) {
                      @host.checked(() => {
                        error_value = prop(e, "message")
                        error_value
                      })
                      |> ignore
                    }
                  }
                }
                if truthy(
                    then_value(v(!truthy(disposed)), () => {
                      v(same(epoch, operation_epoch))
                    }),
                  ) {
                  @host.checked(() => {
                    busy = v(false)
                    busy
                  })
                  |> ignore
                  @host.checked(() => put(draft, "briefBusy", v(false)))
                  |> ignore
                  @host.checked(() => put(draft, "cancelable", v(false)))
                  |> ignore
                  @host.checked(() => render()) |> ignore
                }
                return undef()
              }
              if truthy(v(same(action, v("evidence-remove")))) {
                @host.checked(() => {
                  call(prop(draft, "evidenceFiles"), "splice", [
                    invoke(global_value("Number"), [
                      prop(prop(button, "dataset"), "row"),
                    ]),
                    v(1),
                  ])
                })
                |> ignore
                @host.checked(() => put(draft, "evidencePreview", absent))
                |> ignore
                @host.checked(() => render()) |> ignore
                return undef()
              }
              if truthy(
                  fallback(v(same(action, v("specialist-add"))), () => {
                    v(same(action, v("specialist-remove")))
                  }),
                ) {
                let item : V = @host.checked(() => {
                  call(entries_value, "find", [
                    v(fn(item : V) -> V {
                      return v(same(prop(item, "id"), selected))
                    }),
                  ])
                })
                @host.checked(() => {
                  put(
                    draft,
                    "specialistRows",
                    fallback(prop(draft, "specialistRows"), () => {
                      specialist_rows(item, undef(), undef())
                    }),
                  )
                })
                |> ignore
                if truthy(
                    then_value(v(same(action, v("specialist-add"))), () => {
                      v(scalar(prop(draft, "specialistRows"), "length") < 10.0)
                    }),
                  ) {
                  @host.checked(() => {
                    call(
                      prop(draft, "specialistRows"),
                      "push",
                      spread([
                        v(
                          call(global_value("Array"), "from", [
                            specialist_rows(
                              item,
                              v(1),
                              prop(draft, "specialistRows"),
                            ),
                          ]),
                        ),
                      ]).cast(),
                    )
                  })
                  |> ignore
                }
                if truthy(
                    then_value(v(same(action, v("specialist-remove"))), () => {
                      v(scalar(prop(draft, "specialistRows"), "length") > 2.0)
                    }),
                  ) {
                  @host.checked(() => {
                    call(prop(draft, "specialistRows"), "splice", [
                      invoke(global_value("Number"), [
                        prop(prop(button, "dataset"), "row"),
                      ]),
                      v(1),
                    ])
                  })
                  |> ignore
                }
                @host.checked(() => render()) |> ignore
                return undef()
              }
              if truthy(v(same(action, v("download")))) {
                let url : V = @host.checked(() => {
                  call(global_value("URL"), "createObjectURL", [
                    make(global_value("Blob"), [
                      sequence([assembly]),
                      obj([("type", v("text/markdown;charset=utf-8"))]),
                    ]),
                  ])
                })
                let a : V = @host.checked(() => {
                  call(global_value("document"), "createElement", [v("a")])
                })
                @host.checked(() => put(a, "href", url)) |> ignore
                @host.checked(() => {
                  put(a, "download", v(string(selected) + ".md"))
                })
                |> ignore
                @host.checked(() => call(a, "click", [])) |> ignore
                @host.checked(() => {
                  invoke(global_value("setTimeout"), [
                    v(fn() -> V {
                      return call(global_value("URL"), "revokeObjectURL", [url])
                    }),
                    v(0),
                  ])
                })
                |> ignore
                return undef()
              }
              let mut task_criteria : V = undef()
              if truthy(
                  fallback(v(same(action, v("create"))), () => {
                    v(same(action, v("preview")))
                  }),
                ) {
                let attempted = wrap_async(() => {
                  if truthy(prop(draft, "planError")) {
                    return @host.reject(
                      invoke(global_value("Error"), [prop(draft, "planError")]),
                    )
                  }
                  @host.checked(() => {
                    task_criteria = invoke(
                      prop(prop(api_bindings, "dependency_0"), "acceptanceMap"),
                      [prop(draft, "acceptanceRows")],
                    )
                    task_criteria
                  })
                  |> ignore
                  fallthrough
                })
                match attempted {
                  Ok(value) => if !same(value, fallthrough) { return value }
                  Err(thrown) => {
                    let e = thrown
                    @host.checked(() => {
                      error_value = prop(e, "message")
                      error_value
                    })
                    |> ignore
                    @host.checked(() => render()) |> ignore
                    return undef()
                  }
                }
              }
              if truthy(
                  then_value(
                    fallback(v(same(action, v("create"))), () => {
                      v(same(action, v("preview")))
                    }),
                    () => prop(prop(draft, "evidenceFiles"), "length"),
                  ),
                ) {
                if truthy(
                    @host.checked(() => {
                      call(prop(draft, "evidenceFiles"), "some", [
                        v(fn(file : V) -> V {
                          return fallback(v(!truthy(prop(file, "inspected"))), () => {
                            v(!truthy(prop(prop(file, "task_ids"), "length")))
                          })
                        }),
                      ])
                    }),
                  ) {
                  @host.checked(() => {
                    error_value = v(
                      "Inspect each source and assign it to at least one named task",
                    )
                    error_value
                  })
                  |> ignore
                  @host.checked(() => render()) |> ignore
                  return undef()
                }
              }
              if truthy(
                  then_value(v(same(action, v("create"))), () => {
                    v(!truthy(prop(draft, "evidencePreview")))
                  }),
                ) {
                @host.checked(() => {
                  error_value = v(
                    "Preview the complete task board and source/task mapping before saving",
                  )
                  error_value
                })
                |> ignore
                @host.checked(() => render()) |> ignore
                return undef()
              }
              let mut specialists : V = undef()
              if truthy(v(same(action, v("specialists")))) {
                let rows : V = @host.checked(() => {
                  fallback(prop(draft, "specialistRows"), () => {
                    specialist_rows(
                      call(entries_value, "find", [
                        v(fn(item : V) -> V {
                          return v(same(prop(item, "id"), selected))
                        }),
                      ]),
                      undef(),
                      undef(),
                    )
                  })
                })
                let lines : V = v(fn(text : V) -> V {
                  return call(
                    call(call(text, "split", [v("\n")]), "map", [
                      v(fn(line : V) -> V { return call(line, "trim", []) }),
                    ]),
                    "filter",
                    [global_value("Boolean")],
                  )
                })
                @host.checked(() => {
                  specialists = call(rows, "map", [
                    v(fn(row : V) -> V {
                      return obj([
                        ("task_id", prop(row, "task_id")),
                        ("name", call(prop(row, "name"), "trim", [])),
                        ("owner_id", prop(row, "owner_id")),
                        (
                          "acceptance_criteria",
                          invoke(lines, [prop(row, "criteria")]),
                        ),
                        (
                          "required_evidence",
                          invoke(lines, [prop(row, "evidence")]),
                        ),
                      ])
                    }),
                  ])
                  specialists
                })
                |> ignore
                if truthy(
                    @host.checked(() => {
                      call(specialists, "some", [
                        v(fn(row : V) -> V {
                          return fallback(
                            fallback(
                              fallback(v(!truthy(prop(row, "name"))), () => {
                                v(!truthy(prop(row, "owner_id")))
                              }),
                              () => {
                                v(
                                  !truthy(
                                    prop(
                                      prop(row, "acceptance_criteria"),
                                      "length",
                                    ),
                                  ),
                                )
                              },
                            ),
                            () => {
                              v(
                                !truthy(
                                  prop(prop(row, "required_evidence"), "length"),
                                ),
                              )
                            },
                          )
                        }),
                      ])
                    }),
                  ) {
                  @host.checked(() => {
                    error_value = v(
                      "Every contribution needs a name, owner, acceptance criteria and required evidence",
                    )
                    error_value
                  })
                  |> ignore
                  @host.checked(() => render()) |> ignore
                  return undef()
                }
              }
              let mut owner_limits : V = undef()
              if truthy(v(same(action, v("capacity")))) {
                let attempted = wrap_async(() => {
                  @host.checked(() => {
                    owner_limits = call(global_value("JSON"), "parse", [
                      fallback(
                        fallback(prop(draft, "ownerLimits"), () => {
                          opt(
                            call(host, "querySelector", [
                              v("[data-field=\"ownerLimits\"]"),
                            ]),
                            "value",
                          )
                        }),
                        () => v("{}"),
                      ),
                    ])
                    owner_limits
                  })
                  |> ignore
                  fallthrough
                })
                match attempted {
                  Ok(value) => if !same(value, fallthrough) { return value }
                  Err(thrown) => {
                    ignore(thrown)
                    @host.checked(() => {
                      error_value = v("Owner capacities must be a JSON object")
                      error_value
                    })
                    |> ignore
                    @host.checked(() => render()) |> ignore
                    return undef()
                  }
                }
              }
              if truthy(
                  then_value(v(same(action, v("owner-handoff"))), () => {
                    v(!truthy(prop(draft, "handoffPreview")))
                  }),
                ) {
                @host.checked(() => {
                  error_value = v(
                    "Preview this exact owner handoff before saving",
                  )
                  error_value
                })
                |> ignore
                @host.checked(() => render()) |> ignore
                return undef()
              }
              if truthy(
                  then_value(v(same(action, v("prerequisites"))), () => {
                    v(!truthy(prop(draft, "dependencyPreview")))
                  }),
                ) {
                @host.checked(() => {
                  error_value = v(
                    "Preview this exact prerequisite revision before saving",
                  )
                  error_value
                })
                |> ignore
                @host.checked(() => render()) |> ignore
                return undef()
              }
              if truthy(
                  then_value(v(same(action, v("source-assignment"))), () => {
                    v(!truthy(prop(draft, "sourcePreview")))
                  }),
                ) {
                @host.checked(() => {
                  error_value = v(
                    "Preview this exact source assignment before saving",
                  )
                  error_value
                })
                |> ignore
                @host.checked(() => render()) |> ignore
                return undef()
              }
              let body : V = @host.checked(() => {
                if truthy(call(action, "startsWith", [v("source-assignment")])) {
                  obj([
                    ("id", selected),
                    ("taskId", prop(draft, "sourceTask")),
                    (
                      "artifactRefs",
                      sequence(
                        spread([
                          v(
                            call(global_value("Array"), "from", [
                              prop(draft, "sourceRefs"),
                            ]),
                          ),
                        ]).cast(),
                      ),
                    ),
                    ("reason", prop(draft, "sourceReason")),
                    (
                      "executionDigest",
                      opt(
                        call(entries_value, "find", [
                          v(fn(item : V) -> V {
                            return v(same(prop(item, "id"), selected))
                          }),
                        ]),
                        "execution_digest",
                      ),
                    ),
                    (
                      "previewDigest",
                      opt(prop(draft, "sourcePreview"), "execution_digest"),
                    ),
                  ])
                } else if truthy(
                    call(action, "startsWith", [v("prerequisites")]),
                  ) {
                  obj([
                    ("id", selected),
                    ("taskId", prop(draft, "dependencyTask")),
                    (
                      "dependencies",
                      sequence(
                        spread([
                          v(
                            call(global_value("Array"), "from", [
                              prop(draft, "dependencyIds"),
                            ]),
                          ),
                        ]).cast(),
                      ),
                    ),
                    ("reason", prop(draft, "dependencyReason")),
                    (
                      "executionDigest",
                      opt(
                        call(entries_value, "find", [
                          v(fn(item : V) -> V {
                            return v(same(prop(item, "id"), selected))
                          }),
                        ]),
                        "execution_digest",
                      ),
                    ),
                    (
                      "previewDigest",
                      opt(prop(draft, "dependencyPreview"), "execution_digest"),
                    ),
                  ])
                } else if truthy(
                    call(action, "startsWith", [v("owner-handoff")]),
                  ) {
                  obj([
                    ("id", selected),
                    ("taskId", prop(draft, "handoffTask")),
                    ("ownerId", prop(draft, "handoffOwner")),
                    ("reason", prop(draft, "handoffReason")),
                    (
                      "previewDigest",
                      opt(prop(draft, "handoffPreview"), "execution_digest"),
                    ),
                  ])
                } else if truthy(
                    fallback(v(same(action, v("create"))), () => {
                      v(same(action, v("preview")))
                    }),
                  ) {
                  obj([
                    ("taskCriteria", task_criteria),
                    ("planText", prop(draft, "planText")),
                    ("outcome", prop(draft, "outcome")),
                    ("workspaceRoot", prop(draft, "workspaceRoot")),
                    ("modelSelector", prop(draft, "modelSelector")),
                    (
                      "evidenceFiles",
                      call(prop(draft, "evidenceFiles"), "map", [
                        v(fn(arg_0 : V) -> V {
                          let group_48152 : V = arg_0
                          let name : V = prop(group_48152, "name")
                          let content_base64 : V = prop(
                            group_48152, "content_base64",
                          )
                          let task_ids : V = prop(group_48152, "task_ids")
                          return obj([
                            ("name", name),
                            ("content_base64", content_base64),
                            ("task_ids", task_ids),
                          ])
                        }),
                      ]),
                    ),
                    (
                      "previewDigest",
                      opt(prop(draft, "evidencePreview"), "execution_digest"),
                    ),
                  ])
                } else {
                  obj([
                    ("id", selected),
                    ("artifactRef", prop(prop(button, "dataset"), "artifact")),
                    ("ownerLimits", owner_limits),
                    ("specialists", specialists),
                    (
                      "taskId",
                      if truthy(v(same(action, v("specialists")))) {
                        fallback(prop(draft, "integrationTask"), () => {
                          opt(
                            call(host, "querySelector", [
                              v("[data-specialist-task]"),
                            ]),
                            "value",
                          )
                        })
                      } else {
                        fallback(prop(prop(button, "dataset"), "task"), () => {
                          opt(
                            call(host, "querySelector", [
                              v("[data-rework-task]"),
                            ]),
                            "value",
                          )
                        })
                      },
                    ),
                    ("reason", prop(draft, "reason")),
                  ])
                }
              })
              let request_text : V = @host.checked(() => {
                call(global_value("JSON"), "stringify", [body])
              })
              if truthy(v(scalar(request_text, "length") > 1000000.0)) {
                @host.checked(() => {
                  error_value = v(
                    "Reduce the plan, task acceptance or local evidence to fit the host request limit (1,000,000 characters)",
                  )
                  error_value
                })
                |> ignore
                @host.checked(() => render()) |> ignore
                return undef()
              }
              let epoch : V = {
                operation_epoch = combine(operation_epoch, v(1))
                operation_epoch
              }
              if truthy(v(same(action, v("owner-handoff-preview")))) {
                @host.checked(() => put(draft, "handoffPreview", absent))
                |> ignore
              }
              if truthy(v(same(action, v("prerequisites-preview")))) {
                @host.checked(() => put(draft, "dependencyPreview", absent))
                |> ignore
              }
              @host.checked(() => {
                put(
                  draft,
                  "dependencyBusy",
                  v(same(action, v("prerequisites-preview"))),
                )
              })
              |> ignore
              if truthy(v(same(action, v("source-assignment-preview")))) {
                @host.checked(() => put(draft, "sourcePreview", absent))
                |> ignore
              }
              @host.checked(() => {
                put(
                  draft,
                  "sourceBusy",
                  v(same(action, v("source-assignment-preview"))),
                )
              })
              |> ignore
              @host.checked(() => {
                busy = v(true)
                busy
              })
              |> ignore
              @host.checked(() => {
                put(
                  draft,
                  "cancelable",
                  fallback(
                    fallback(
                      fallback(v(same(action, v("preview"))), () => {
                        v(same(action, v("owner-handoff-preview")))
                      }),
                      () => v(same(action, v("prerequisites-preview"))),
                    ),
                    () => v(same(action, v("source-assignment-preview"))),
                  ),
                )
              })
              |> ignore
              @host.checked(() => {
                error_value = v("")
                error_value
              })
              |> ignore
              @host.checked(() => {
                notice = v("")
                notice
              })
              |> ignore
              @host.checked(() => render()) |> ignore
              let attempted = wrap_async(() => {
                if truthy(v(same(action, v("refresh")))) {
                  wait(() => refresh()) |> ignore
                } else {
                  let response : V = wait(() => {
                    invoke(fetcher, [
                      v("/api/deliverables/" + string(action)),
                      obj([
                        ("method", v("POST")),
                        (
                          "headers",
                          obj([("Content-Type", v("application/json"))]),
                        ),
                        ("body", request_text),
                      ]),
                    ])
                  })
                  let value : V = wait(() => call(response, "json", []))
                  if truthy(v(!truthy(prop(response, "ok")))) {
                    return @host.reject(
                      invoke(global_value("Error"), [
                        fallback(prop(value, "error"), () => {
                          v("HTTP " + string(prop(response, "status")))
                        }),
                      ]),
                    )
                  }
                  if truthy(
                      fallback(disposed, () => v(!same(epoch, operation_epoch))),
                    ) {
                    return undef()
                  }
                  if truthy(v(same(action, v("source-assignment-preview")))) {
                    @host.checked(() => put(draft, "sourcePreview", value))
                    |> ignore
                    @host.checked(() => {
                      notice = v(
                        "Source assignment ready to inspect. No board has been saved.",
                      )
                      notice
                    })
                    |> ignore
                    return undef()
                  }
                  if truthy(v(same(action, v("prerequisites-preview")))) {
                    @host.checked(() => put(draft, "dependencyPreview", value))
                    |> ignore
                    @host.checked(() => {
                      notice = v(
                        "Prerequisite revision ready to inspect. No board has been saved.",
                      )
                      notice
                    })
                    |> ignore
                    return undef()
                  }
                  if truthy(v(same(action, v("owner-handoff-preview")))) {
                    @host.checked(() => put(draft, "handoffPreview", value))
                    |> ignore
                    @host.checked(() => {
                      notice = v(
                        "Owner handoff ready to inspect. No board has been saved.",
                      )
                      notice
                    })
                    |> ignore
                    return undef()
                  }
                  if truthy(v(same(action, v("preview")))) {
                    @host.checked(() => put(draft, "evidencePreview", value))
                    |> ignore
                    @host.checked(() => {
                      notice = v(
                        "Exact mapping ready to inspect. Nothing has been saved or executed.",
                      )
                      notice
                    })
                    |> ignore
                    return undef()
                  }
                  if truthy(v(same(action, v("inspect-evidence")))) {
                    @host.checked(() => {
                      put(draft, "inspectedEvidence", prop(value, "evidence"))
                    })
                    |> ignore
                    return undef()
                  }
                  @host.checked(() => {
                    selected = prop(value, "id")
                    selected
                  })
                  |> ignore
                  @host.checked(() => clear_brief()) |> ignore
                  @host.checked(() => put(draft, "handoffPreview", absent))
                  |> ignore
                  @host.checked(() => put(draft, "handoffTask", v("")))
                  |> ignore
                  @host.checked(() => put(draft, "handoffOwner", v("")))
                  |> ignore
                  @host.checked(() => put(draft, "handoffReason", v("")))
                  |> ignore
                  @host.checked(() => put(draft, "inspectedEvidence", absent))
                  |> ignore
                  @host.checked(() => put(draft, "ownerLimits", v("")))
                  |> ignore
                  @host.checked(() => put(draft, "specialistRows", absent))
                  |> ignore
                  @host.checked(() => put(draft, "integrationTask", v("")))
                  |> ignore
                  @host.checked(() => {
                    assembly = fallback(prop(value, "text"), () => v(""))
                    assembly
                  })
                  |> ignore
                  @host.checked(() => {
                    notice = if truthy(v(same(action, v("dispatch")))) {
                      v(
                        "Dispatch: " +
                        string(
                          fallback(opt(prop(value, "dispatch"), "status"), () => {
                            v("unresolved")
                          }),
                        ) +
                        ". " +
                        string(
                          fallback(opt(prop(value, "dispatch"), "blocker"), () => {
                            v(
                              "Refresh after native review to release dependents.",
                            )
                          }),
                        ),
                      )
                    } else if truthy(v(same(action, v("source-assignment")))) {
                      v(
                        "Source assignment saved as a separate review-pending board. Its parent review cannot authorize the changed task inputs.",
                      )
                    } else if truthy(v(same(action, v("prerequisites")))) {
                      v(
                        "Prerequisite revision saved as a separate review-pending board. Its parent review cannot authorize the changed graph.",
                      )
                    } else if truthy(v(same(action, v("owner-handoff")))) {
                      v(
                        "Owner handoff saved as a separate review-pending board. No work has started.",
                      )
                    } else if truthy(v(same(action, v("specialists")))) {
                      v(
                        "Specialist scope saved. Review each contribution and the retained integration gate before import. Nothing has executed.",
                      )
                    } else if truthy(v(same(action, v("capacity")))) {
                      v(
                        "Capacity-scoped board saved. Review its added prerequisites and new digest before import. Nothing has executed.",
                      )
                    } else if truthy(v(same(action, v("rework")))) {
                      v(
                        "Correction proposal saved. The old deliverable is unchanged; review the new exact scope before import.",
                      )
                    } else if truthy(v(same(action, v("create")))) {
                      v("Task board saved. Nothing has executed.")
                    } else if truthy(v(same(action, v("assemble")))) {
                      v("Exact reviewed output bytes assembled.")
                    } else {
                      v(
                        "Native graph state refreshed. No provider call was made.",
                      )
                    }
                    notice
                  })
                  |> ignore
                  wait(() => refresh()) |> ignore
                }
                fallthrough
              })
              match attempted {
                Ok(_) => ()
                Err(thrown) => {
                  let e = thrown
                  if truthy(
                      then_value(v(!truthy(disposed)), () => {
                        v(same(epoch, operation_epoch))
                      }),
                    ) {
                    @host.checked(() => {
                      error_value = prop(e, "message")
                      error_value
                    })
                    |> ignore
                  }
                }
              }
              if truthy(v(same(epoch, operation_epoch))) {
                @host.checked(() => {
                  busy = v(false)
                  busy
                })
                |> ignore
                @host.checked(() => put(draft, "cancelable", v(false)))
                |> ignore
                @host.checked(() => put(draft, "dependencyBusy", v(false)))
                |> ignore
                @host.checked(() => put(draft, "sourceBusy", v(false)))
                |> ignore
                @host.checked(() => render()) |> ignore
              }
              undef()
            })
          }),
        ])
      }),
    ])
    |> ignore
    undef()
  }
  render() |> ignore
  let ready : V = call(call(refresh(), "then", [v(render)]), "catch", [
    v(fn(e : V) -> V {
      if truthy(v(!truthy(disposed))) {
        ({
          error_value = v(
            "Deliverable host disconnected: " + string(prop(e, "message")),
          )
          error_value
        })
        |> ignore
        render() |> ignore
      }
      undef()
    }),
  ])
  return call(global_value("Object"), "assign", [
    v(fn() -> V {
      ({
        disposed = v(true)
        disposed
      })
      |> ignore
      undef()
    }),
    obj([("ready", ready)]),
  ])
}

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  esc.val = v(fn(value : V) -> V {
    return call(
      invoke(global_value("String"), [coalesce(value, () => v(""))]),
      "replace",
      [
        make(global_value("RegExp"), [v("[&<>\"']"), v("g")]),
        v(fn(c : V) -> V {
          return lookup(
            obj([
              ("&", v("&amp;")),
              ("<", v("&lt;")),
              (">", v("&gt;")),
              ("\"", v("&quot;")),
              ("'", v("&#39;")),
            ]),
            c,
          )
        }),
      ],
    )
  })
  if truthy(v(!same(v(type_name(global_value("document"))), v("undefined")))) {
    let mut owner : V = absent
    let mut panel : V = absent
    let mut dispose : V = absent
    let observe : V = v(fn() -> V {
      let host : V = call(global_value("document"), "getElementById", [
        v("portfolio-home"),
      ])
      if truthy(v(same(host, owner))) {
        return undef()
      }
      optional_invoke(dispose, []) |> ignore
      optional_method(panel, "remove", []) |> ignore
      ({
        owner = host
        owner
      })
      |> ignore
      if truthy(host) {
        ({
          panel = call(global_value("document"), "createElement", [v("div")])
          panel
        })
        |> ignore
        put(panel, "className", v("portfolio-home")) |> ignore
        call(host, "after", [panel]) |> ignore
        ({
          dispose = mount_deliverable_panel(panel, undef())
          dispose
        })
        |> ignore
      }
      undef()
    })
    call(make(global_value("MutationObserver"), [observe]), "observe", [
      prop(global_value("document"), "documentElement"),
      obj([("childList", v(true)), ("subtree", v(true))]),
    ])
    |> ignore
    if truthy(
        v(same(prop(global_value("document"), "readyState"), v("loading"))),
      ) {
      call(global_value("document"), "addEventListener", [
        v("DOMContentLoaded"),
        observe,
      ])
      |> ignore
    } else {
      invoke(observe, []) |> ignore
    }
  }
  obj([
    ("readEvidenceFiles", v(read_evidence_files)),
    ("specialistRows", v(specialist_rows)),
    ("renderDeliverablePanel", v(render_deliverable_panel)),
    ("mountDeliverablePanel", v(mount_deliverable_panel)),
  ])
}
