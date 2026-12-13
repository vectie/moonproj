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
  obj,
  merge,
  sequence,
  spread,
  fallback,
  then_value,
  type_name,
  wait,
  promise,
  scalar,
  throw_value,
  wrap_async,
  fallthrough,
  absent,
}

///|
let nonblank : Ref[V] = Ref(undef())

///|
let identifier : Ref[V] = Ref(undef())

///|
let unique : Ref[V] = Ref(undef())

///|
fn inspect_acceptance_plan(plan_text : V) -> V {
  let plan : V = call(global_value("JSON"), "parse", [plan_text])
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
                          v(
                            !same(
                              prop(plan, "contract_id"),
                              v("moonproj.project-plan-artifact.v1"),
                            ),
                          ),
                          () => {
                            v(
                              !same(
                                opt(prop(plan, "workflow"), "status"),
                                v("pending_review"),
                              ),
                            )
                          },
                        ),
                        () => {
                          v(
                            !same(
                              prop(prop(plan, "workflow"), "accepted"),
                              v(false),
                            ),
                          )
                        },
                      ),
                      () => {
                        v(
                          !truthy(
                            invoke(nonblank.val, [
                              opt(prop(plan, "project"), "project_id"),
                            ]),
                          ),
                        )
                      },
                    ),
                    () => {
                      v(
                        !truthy(
                          call(global_value("Array"), "isArray", [
                            prop(plan, "tasks"),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => v(!truthy(prop(prop(plan, "tasks"), "length"))),
                ),
                () => v(scalar(prop(plan, "tasks"), "length") > 100.0),
              ),
              () => {
                v(
                  !truthy(
                    call(global_value("Array"), "isArray", [
                      prop(plan, "owners"),
                    ]),
                  ),
                )
              },
            ),
            () => {
              v(
                !truthy(
                  call(global_value("Array"), "isArray", [
                    prop(plan, "acceptance_gates"),
                  ]),
                ),
              )
            },
          ),
          () => v(!truthy(prop(plan, "authority_effects"))),
        ),
        () => {
          call(
            sequence([
              v("spend_authorized"),
              v("accounting_posted"),
              v("payment_released"),
              v("contract_signed"),
              v("work_executed"),
            ]),
            "some",
            [
              v(fn(key : V) -> V {
                return v(
                  !same(lookup(prop(plan, "authority_effects"), key), v(false)),
                )
              }),
            ],
          )
        },
      ),
    ) {
    return throw_value(
      invoke(global_value("Error"), [
        v("A native review-pending plan and an explicit outcome are required"),
      ]),
    )
  }
  if truthy(
      fallback(
        fallback(
          v(
            !truthy(
              invoke(unique.val, [
                call(prop(plan, "tasks"), "map", [
                  v(fn(t : V) -> V { return prop(t, "task_id") }),
                ]),
              ]),
            ),
          ),
          () => {
            v(
              !truthy(
                invoke(unique.val, [
                  call(prop(plan, "owners"), "map", [
                    v(fn(o : V) -> V { return prop(o, "owner_id") }),
                  ]),
                ]),
              ),
            )
          },
        ),
        () => {
          v(
            !truthy(
              invoke(unique.val, [
                call(prop(plan, "acceptance_gates"), "map", [
                  v(fn(g : V) -> V { return prop(g, "gate_id") }),
                ]),
              ]),
            ),
          )
        },
      ),
    ) {
    return throw_value(
      invoke(global_value("Error"), [v("Duplicate plan task, owner or gate")]),
    )
  }
  let tasks : V = call(prop(plan, "tasks"), "map", [
    v(fn(task : V) -> V {
      let owner : V = call(prop(plan, "owners"), "find", [
        v(fn(o : V) -> V {
          return v(same(prop(o, "owner_id"), prop(task, "owner_id")))
        }),
      ])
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
                            v(
                              !truthy(
                                invoke(identifier.val, [prop(task, "task_id")]),
                              ),
                            ),
                            () => {
                              v(scalar(prop(task, "task_id"), "length") > 80.0)
                            },
                          ),
                          () => {
                            v(
                              !truthy(
                                invoke(nonblank.val, [prop(task, "name")]),
                              ),
                            )
                          },
                        ),
                        () => v(!truthy(owner)),
                      ),
                      () => {
                        v(
                          !truthy(
                            invoke(nonblank.val, [prop(owner, "display_name")]),
                          ),
                        )
                      },
                    ),
                    () => {
                      v(
                        !truthy(
                          call(global_value("Array"), "isArray", [
                            prop(task, "dependencies"),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    v(!truthy(invoke(unique.val, [prop(task, "dependencies")])))
                  },
                ),
                () => {
                  call(prop(task, "dependencies"), "some", [
                    v(fn(id : V) -> V {
                      return fallback(v(same(id, prop(task, "task_id"))), () => {
                        v(
                          !truthy(
                            call(prop(plan, "tasks"), "some", [
                              v(fn(t : V) -> V {
                                return v(same(prop(t, "task_id"), id))
                              }),
                            ]),
                          ),
                        )
                      })
                    }),
                  ])
                },
              ),
              () => {
                v(
                  !truthy(
                    call(global_value("Array"), "isArray", [
                      prop(task, "acceptance_gate_ids"),
                    ]),
                  ),
                )
              },
            ),
            () => v(!truthy(prop(prop(task, "acceptance_gate_ids"), "length"))),
          ),
        ) {
        return throw_value(
          invoke(global_value("Error"), [
            v(
              "Invalid owner or dependencies for " +
              string(prop(task, "task_id")),
            ),
          ]),
        )
      }
      let gates : V = call(prop(task, "acceptance_gate_ids"), "map", [
        v(fn(id : V) -> V {
          return call(prop(plan, "acceptance_gates"), "find", [
            v(fn(g : V) -> V { return v(same(prop(g, "gate_id"), id)) }),
          ])
        }),
      ])
      if truthy(
          call(gates, "some", [
            v(fn(g : V) -> V {
              return fallback(
                fallback(
                  fallback(
                    fallback(
                      fallback(
                        fallback(
                          fallback(v(!truthy(g)), () => {
                            v(
                              !truthy(
                                call(global_value("Array"), "isArray", [
                                  prop(g, "criteria"),
                                ]),
                              ),
                            )
                          }),
                          () => v(!truthy(prop(prop(g, "criteria"), "length"))),
                        ),
                        () => {
                          v(
                            !truthy(
                              call(prop(g, "criteria"), "every", [nonblank.val]),
                            ),
                          )
                        },
                      ),
                      () => {
                        v(
                          !truthy(
                            call(global_value("Array"), "isArray", [
                              prop(g, "required_evidence"),
                            ]),
                          ),
                        )
                      },
                    ),
                    () => {
                      v(!truthy(prop(prop(g, "required_evidence"), "length")))
                    },
                  ),
                  () => {
                    v(
                      !truthy(
                        call(prop(g, "required_evidence"), "every", [
                          nonblank.val,
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  v(
                    !truthy(
                      fallback(
                        fallback(
                          then_value(
                            v(same(prop(g, "scope_type"), v("task"))),
                            () => {
                              v(
                                same(prop(g, "scope_id"), prop(task, "task_id")),
                              )
                            },
                          ),
                          () => {
                            then_value(
                              v(same(prop(g, "scope_type"), v("milestone"))),
                              () => {
                                v(
                                  same(
                                    prop(g, "scope_id"),
                                    prop(task, "milestone_id"),
                                  ),
                                )
                              },
                            )
                          },
                        ),
                        () => {
                          then_value(
                            v(same(prop(g, "scope_type"), v("project"))),
                            () => {
                              v(
                                same(
                                  prop(g, "scope_id"),
                                  prop(prop(plan, "project"), "project_id"),
                                ),
                              )
                            },
                          )
                        },
                      ),
                    ),
                  )
                },
              )
            }),
          ]),
        ) {
        return throw_value(
          invoke(global_value("Error"), [
            v("Unresolved acceptance for " + string(prop(task, "task_id"))),
          ]),
        )
      }
      return merge([
        obj([]),
        task,
        obj([("owner_name", prop(owner, "display_name")), ("gates", gates)]),
      ])
    }),
  ])
  let visiting : V = make(global_value("Set"), [])
  let visited : V = make(global_value("Set"), [])
  fn visit(id : V) -> V {
    if truthy(call(visiting, "has", [id])) {
      return throw_value(
        invoke(global_value("Error"), [v("Plan dependency cycle")]),
      )
    }
    if truthy(call(visited, "has", [id])) {
      return undef()
    }
    call(visiting, "add", [id]) |> ignore
    call(
      prop(
        call(tasks, "find", [
          v(fn(t : V) -> V { return v(same(prop(t, "task_id"), id)) }),
        ]),
        "dependencies",
      ),
      "forEach",
      [v(visit)],
    )
    |> ignore
    call(visiting, "delete", [id]) |> ignore
    call(visited, "add", [id]) |> ignore
    undef()
  }
  call(tasks, "forEach", [
    v(fn(t : V) -> V { return visit(prop(t, "task_id")) }),
  ])
  |> ignore
  return obj([("plan", plan), ("tasks", tasks)])
}

///|
fn acceptance_rows(plan_text : V) -> V {
  return call(prop(inspect_acceptance_plan(plan_text), "tasks"), "map", [
    v(fn(task : V) -> V {
      let inherited : V = call(prop(task, "gates"), "some", [
        v(fn(gate : V) -> V {
          return v(!same(prop(gate, "scope_type"), v("task")))
        }),
      ])
      return merge([
        obj([]),
        task,
        obj([
          ("inherited", inherited),
          (
            "criteria",
            if truthy(inherited) {
              v("")
            } else {
              call(
                sequence(
                  spread([
                    v(
                      call(global_value("Array"), "from", [
                        make(global_value("Set"), [
                          call(prop(task, "gates"), "flatMap", [
                            v(fn(gate : V) -> V {
                              return prop(gate, "criteria")
                            }),
                          ]),
                        ]),
                      ]),
                    ),
                  ]).cast(),
                ),
                "join",
                [v("\n")],
              )
            },
          ),
          (
            "evidence",
            if truthy(inherited) {
              v("")
            } else {
              call(
                sequence(
                  spread([
                    v(
                      call(global_value("Array"), "from", [
                        make(global_value("Set"), [
                          call(prop(task, "gates"), "flatMap", [
                            v(fn(gate : V) -> V {
                              return prop(gate, "required_evidence")
                            }),
                          ]),
                        ]),
                      ]),
                    ),
                  ]).cast(),
                ),
                "join",
                [v("\n")],
              )
            },
          ),
        ]),
      ])
    }),
  ])
}

///|
fn acceptance_map(rows : V) -> V {
  if truthy(
      fallback(
        fallback(v(!truthy(call(global_value("Array"), "isArray", [rows]))), () => {
          v(!truthy(prop(rows, "length")))
        }),
        () => {
          v(
            !truthy(
              invoke(unique.val, [
                call(rows, "map", [
                  v(fn(row : V) -> V { return prop(row, "task_id") }),
                ]),
              ]),
            ),
          )
        },
      ),
    ) {
    return throw_value(
      invoke(global_value("Error"), [
        v("Load a native plan before entering task acceptance"),
      ]),
    )
  }
  let lines : V = v(fn(value : V) -> V {
    return if truthy(v(same(v(type_name(value)), v("string")))) {
      call(
        call(call(value, "split", [v("\n")]), "map", [
          v(fn(line : V) -> V { return call(line, "trim", []) }),
        ]),
        "filter",
        [global_value("Boolean")],
      )
    } else {
      sequence([])
    }
  })
  return call(global_value("Object"), "fromEntries", [
    call(rows, "map", [
      v(fn(row : V) -> V {
        let native : V = if truthy(prop(row, "inherited")) {
          absent
        } else {
          obj([
            (
              "criteria",
              sequence(
                spread([
                  v(
                    call(global_value("Array"), "from", [
                      make(global_value("Set"), [
                        call(prop(row, "gates"), "flatMap", [
                          v(fn(gate : V) -> V { return prop(gate, "criteria") }),
                        ]),
                      ]),
                    ]),
                  ),
                ]).cast(),
              ),
            ),
            (
              "evidence",
              sequence(
                spread([
                  v(
                    call(global_value("Array"), "from", [
                      make(global_value("Set"), [
                        call(prop(row, "gates"), "flatMap", [
                          v(fn(gate : V) -> V {
                            return prop(gate, "required_evidence")
                          }),
                        ]),
                      ]),
                    ]),
                  ),
                ]).cast(),
              ),
            ),
          ])
        }
        let criteria : V = if truthy(
            then_value(native, () => {
              v(
                same(
                  prop(row, "criteria"),
                  call(prop(native, "criteria"), "join", [v("\n")]),
                ),
              )
            }),
          ) {
          prop(native, "criteria")
        } else {
          invoke(lines, [prop(row, "criteria")])
        }
        let required_evidence : V = if truthy(
            then_value(native, () => {
              v(
                same(
                  prop(row, "evidence"),
                  call(prop(native, "evidence"), "join", [v("\n")]),
                ),
              )
            }),
          ) {
          prop(native, "evidence")
        } else {
          invoke(lines, [prop(row, "evidence")])
        }
        if truthy(
            fallback(
              fallback(
                fallback(v(!truthy(prop(criteria, "length"))), () => {
                  v(!truthy(prop(required_evidence, "length")))
                }),
                () => v(!truthy(call(criteria, "every", [nonblank.val]))),
              ),
              () => v(!truthy(call(required_evidence, "every", [nonblank.val]))),
            ),
          ) {
          return throw_value(
            invoke(global_value("Error"), [
              v(
                "Task " +
                string(prop(row, "task_id")) +
                " needs explicit acceptance criteria and required evidence, one per line (up to 4096 characters per line)",
              ),
            ]),
          )
        }
        return sequence([
          prop(row, "task_id"),
          obj([("criteria", criteria), ("required_evidence", required_evidence)]),
        ])
      }),
    ]),
  ])
}

///|
fn read_native_plan_file(file : V) -> V {
  promise(() => {
    if truthy(
        @host.checked(() => {
          fallback(
            fallback(
              fallback(v(!truthy(file)), () => {
                v(
                  !truthy(
                    call(
                      make(global_value("RegExp"), [v("\\.json$"), v("i")]),
                      "test",
                      [prop(file, "name")],
                    ),
                  ),
                )
              }),
              () => v(!truthy(prop(file, "size"))),
            ),
            () => v(number(prop(file, "size")) > 1048576.0),
          )
        }),
      ) {
      return @host.reject(
        invoke(global_value("Error"), [
          v("Choose one nonempty native plan JSON file up to 1 MiB"),
        ]),
      )
    }
    let bytes : V = make(global_value("Uint8Array"), [
      wait(() => call(file, "arrayBuffer", [])),
    ])
    if truthy(v(!same(prop(bytes, "length"), prop(file, "size")))) {
      return @host.reject(
        invoke(global_value("Error"), [
          v("Selected plan changed while reading; choose it again"),
        ]),
      )
    }
    let mut text : V = undef()
    let attempted = wrap_async(() => {
      @host.checked(() => {
        text = call(
          make(global_value("TextDecoder"), [
            v("utf-8"),
            obj([("fatal", v(true))]),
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
            v("Native plan must contain valid UTF-8 JSON"),
          ]),
        )
      }
    }
    if truthy(
        then_value(
          then_value(v(same(lookup(bytes, v(0)), v(239))), () => {
            v(same(lookup(bytes, v(1)), v(187)))
          }),
          () => v(same(lookup(bytes, v(2)), v(191))),
        ),
      ) {
      return @host.reject(
        invoke(global_value("Error"), [
          v("Save the native plan as UTF-8 JSON without a byte-order mark"),
        ]),
      )
    }
    @host.checked(() => acceptance_rows(text)) |> ignore
    return text
  })
}

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  @host.set_thrower(prop(bindings, "throwValue"))
  nonblank.val = v(fn(value : V) -> V {
    return then_value(
      then_value(v(same(v(type_name(value)), v("string"))), () => {
        call(value, "trim", [])
      }),
      () => v(scalar(value, "length") <= 4096.0),
    )
  })
  identifier.val = v(fn(value : V) -> V {
    return then_value(
      then_value(
        then_value(v(same(v(type_name(value)), v("string"))), () => {
          call(
            make(global_value("RegExp"), [v("^[A-Za-z0-9._-]{1,80}$"), v("")]),
            "test",
            [value],
          )
        }),
        () => v(!truthy(call(value, "includes", [v("..")]))),
      ),
      () => v(!same(value, v("."))),
    )
  })
  unique.val = v(fn(values : V) -> V {
    return v(
      same(
        prop(make(global_value("Set"), [values]), "size"),
        prop(values, "length"),
      ),
    )
  })
  obj([
    ("inspectAcceptancePlan", v(inspect_acceptance_plan)),
    ("acceptanceRows", v(acceptance_rows)),
    ("acceptanceMap", v(acceptance_map)),
    ("readNativePlanFile", v(read_native_plan_file)),
  ])
}
