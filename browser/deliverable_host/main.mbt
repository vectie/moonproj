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
  fallback,
  then_value,
  default_value,
  optional_method,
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
fn immutable(file : V, value : V) -> V {
  promise(() => {
    wait(() => {
      invoke(prop(prop(api_bindings, "dependency_2"), "mkdir"), [
        call(prop(prop(api_bindings, "dependency_0"), "default"), "dirname", [
          file,
        ]),
        obj([("recursive", v(true)), ("mode", v(448))]),
      ])
    })
    |> ignore
    let bytes : V = @host.checked(() => {
      if truthy(
          fallback(v(same(v(type_name(value)), v("string"))), () => {
            call(global_value("Buffer"), "isBuffer", [value])
          }),
        ) {
        value
      } else {
        invoke(prop(prop(api_bindings, "dependency_3"), "json"), [value])
      }
    })
    let attempted = wrap_async(() => {
      wait(() => {
        invoke(prop(prop(api_bindings, "dependency_2"), "writeFile"), [
          file,
          bytes,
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
        if truthy(
            {
              let condition = v(!same(prop(error_value, "code"), v("EEXIST")))
              if truthy(condition) {
                condition
              } else {
                v(
                  !truthy(
                    call(
                      call(global_value("Buffer"), "from", [
                        wait(() => {
                          invoke(
                            prop(prop(api_bindings, "dependency_2"), "readFile"),
                            [file],
                          )
                        }),
                      ]),
                      "equals",
                      [call(global_value("Buffer"), "from", [bytes])],
                    ),
                  ),
                )
              }
            },
          ) {
          return @host.reject(
            invoke(global_value("Error"), [
              v(
                "Existing deliverable file differs: " +
                string(
                  call(
                    prop(prop(api_bindings, "dependency_0"), "default"),
                    "basename",
                    [file],
                  ),
                ),
              ),
            ]),
          )
        }
      }
    }
    undef()
  })
}

///|
fn atomic_json(file : V, value : V) -> V {
  promise(() => {
    wait(() => {
      invoke(prop(prop(api_bindings, "dependency_2"), "mkdir"), [
        call(prop(prop(api_bindings, "dependency_0"), "default"), "dirname", [
          file,
        ]),
        obj([("recursive", v(true)), ("mode", v(448))]),
      ])
    })
    |> ignore
    let temporary : V = v(
      string(file) + "." + string(prop(global_value("process"), "pid")) + ".tmp",
    )
    wait(() => {
      invoke(prop(prop(api_bindings, "dependency_2"), "writeFile"), [
        temporary,
        invoke(prop(prop(api_bindings, "dependency_3"), "json"), [value]),
        obj([("mode", v(384))]),
      ])
    })
    |> ignore
    wait(() => {
      invoke(prop(prop(api_bindings, "dependency_2"), "rename"), [
        temporary, file,
      ])
    })
    |> ignore
    undef()
  })
}

///|
fn read_json(file : V, arg_1 : V) -> V {
  promise(() => {
    let optional : V = default_value(arg_1, () => v(false))
    let attempted = wrap_async(() => {
      return call(global_value("JSON"), "parse", [
        wait(() => {
          invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [
            file,
            v("utf8"),
          ])
        }),
      ])
    })
    match attempted {
      Ok(value) => return value
      Err(thrown) => {
        let error_value = thrown
        if truthy(
            then_value(optional, () => {
              v(same(prop(error_value, "code"), v("ENOENT")))
            }),
          ) {
          return absent
        }
        return @host.reject(error_value)
      }
    }
  })
}

///|
fn bytes_at(root : V, ref_value : V) -> V {
  promise(() => {
    if truthy(
        @host.checked(() => {
          v(
            !truthy(
              invoke(prop(prop(api_bindings, "dependency_3"), "artifactRef"), [
                ref_value,
              ]),
            ),
          )
        }),
      ) {
      return @host.reject(
        invoke(global_value("Error"), [
          v("Unsafe deliverable artifact reference"),
        ]),
      )
    }
    let file : V = @host.checked(() => {
      call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
        root, ref_value,
      ])
    })
    let canonical_root : V = wait(() => {
      invoke(prop(prop(api_bindings, "dependency_2"), "realpath"), [root])
    })
    if truthy(
        v(
          !same(
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "realpath"), [
                file,
              ])
            }),
            call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
              canonical_root, ref_value,
            ]),
          ),
        ),
      ) {
      return @host.reject(
        invoke(global_value("Error"), [
          v("Deliverable artifact symlink is not allowed"),
        ]),
      )
    }
    let stat : V = wait(() => {
      invoke(prop(prop(api_bindings, "dependency_2"), "lstat"), [file])
    })
    if truthy(
        @host.checked(() => {
          fallback(v(!truthy(call(stat, "isFile", []))), () => {
            v(number(prop(stat, "size")) > 2000000.0)
          })
        }),
      ) {
      return @host.reject(
        invoke(global_value("Error"), [
          v("Artifact missing, nonregular or above the 2 MB assembly limit"),
        ]),
      )
    }
    return @host.checked(() => {
      invoke(prop(prop(api_bindings, "dependency_2"), "readFile"), [file])
    })
  })
}

///|
let projection_ref : Ref[V] = Ref(undef())

///|
fn has_native_state(root : V, id : V) -> V {
  promise(() => {
    for
      ref_value in entries(
        sequence([
          invoke(projection_ref.val, [id]),
          v("runtime/prepare-intent.json"),
        ]),
      ) {
      let attempted = wrap_async(() => {
        wait(() => {
          invoke(prop(prop(api_bindings, "dependency_2"), "lstat"), [
            call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
              root, ref_value,
            ]),
          ])
        })
        |> ignore
        return v(true)
      })
      match attempted {
        Ok(value) => return value
        Err(thrown) => {
          let error_value = thrown
          if truthy(v(!same(prop(error_value, "code"), v("ENOENT")))) {
            return @host.reject(error_value)
          }
        }
      }
    }
    return v(false)
  })
}

///|
fn reviewed_outputs(root : V, handoff : V, projection : V, arg_3 : V) -> V {
  promise(() => {
    let task_ids : V = default_value(arg_3, () => {
      call(prop(prop(handoff, "source"), "tasks"), "map", [
        v(fn(t : V) -> V { return prop(t, "task_id") }),
      ])
    })
    let state : V = @host.checked(() => {
      invoke(prop(prop(api_bindings, "dependency_3"), "projectDeliverable"), [
        handoff, projection,
      ])
    })
    let results : V = sequence([])
    let mut total_bytes : V = v(0)
    for task_id in entries(task_ids) {
      let task : V = @host.checked(() => {
        call(prop(state, "tasks"), "find", [
          v(fn(t : V) -> V { return v(same(prop(t, "task_id"), task_id)) }),
        ])
      })
      if truthy(v(!truthy(opt(task, "accepted")))) {
        return @host.reject(
          invoke(global_value("Error"), [
            v("Task output has not passed named review: " + string(task_id)),
          ]),
        )
      }
      let invocation : V = wait(() => {
        read_json(
          call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
            root,
            v("runtime"),
            task_id,
            v("invocation.json"),
          ]),
          undef(),
        )
      })
      let receipt : V = {
        let arguments : FixedArray[V] = [
          invocation,
          wait(() => {
            read_json(
              call(
                prop(prop(api_bindings, "dependency_0"), "default"),
                "join",
                [root, v("runtime"), task_id, v("receipt.json")],
              ),
              undef(),
            )
          }),
        ]
        @host.checked(() => {
          invoke(
            prop(prop(api_bindings, "dependency_4"), "assertCapabilityReceipt"),
            arguments,
          )
        })
      }
      if truthy(
          @host.checked(() => {
            fallback(
              fallback(
                fallback(
                  fallback(
                    fallback(
                      fallback(
                        fallback(
                          fallback(
                            v(!same(prop(receipt, "status"), v("succeeded"))),
                            () => {
                              v(
                                !same(
                                  prop(receipt, "request_id"),
                                  prop(task, "request_id"),
                                ),
                              )
                            },
                          ),
                          () => {
                            v(
                              !same(
                                prop(receipt, "attempt_id"),
                                prop(task, "attempt_id"),
                              ),
                            )
                          },
                        ),
                        () => {
                          v(
                            !same(
                              prop(receipt, "result_id"),
                              prop(task, "result_id"),
                            ),
                          )
                        },
                      ),
                      () => {
                        v(
                          !same(
                            prop(receipt, "output_digest"),
                            prop(task, "output_digest"),
                          ),
                        )
                      },
                    ),
                    () => {
                      v(
                        !truthy(
                          call(global_value("Array"), "isArray", [
                            prop(receipt, "output_artifacts"),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    v(
                      !truthy(prop(prop(receipt, "output_artifacts"), "length")),
                    )
                  },
                ),
                () => {
                  v(
                    !same(
                      prop(
                        make(global_value("Set"), [
                          prop(receipt, "output_artifacts"),
                        ]),
                        "size",
                      ),
                      prop(prop(receipt, "output_artifacts"), "length"),
                    ),
                  )
                },
              ),
              () => {
                call(prop(receipt, "output_artifacts"), "some", [
                  v(fn(ref_value : V) -> V {
                    return v(
                      !truthy(
                        call(prop(task, "artifacts"), "includes", [ref_value]),
                      ),
                    )
                  }),
                ])
              },
            )
          }),
        ) {
        return @host.reject(
          invoke(global_value("Error"), [
            v("Output receipt does not match the reviewed task"),
          ]),
        )
      }
      let artifacts : V = sequence([])
      for ref_value in entries(prop(receipt, "output_artifacts")) {
        let bytes : V = wait(() => bytes_at(root, ref_value))
        @host.checked(() => {
          total_bytes = combine(total_bytes, prop(bytes, "length"))
          total_bytes
        })
        |> ignore
        if truthy(v(number(total_bytes) > 8000000.0)) {
          return @host.reject(
            invoke(global_value("Error"), [
              v("Reviewed outputs exceed the 8 MB assembly limit"),
            ]),
          )
        }
        @host.checked(() => {
          call(artifacts, "push", [
            obj([
              ("ref", ref_value),
              (
                "digest",
                invoke(prop(prop(api_bindings, "dependency_3"), "sha"), [bytes]),
              ),
              ("bytes", bytes),
            ]),
          ])
        })
        |> ignore
      }
      if truthy(
          @host.checked(() => {
            v(
              !same(
                invoke(prop(prop(api_bindings, "dependency_3"), "sha"), [
                  call(
                    call(artifacts, "map", [
                      v(fn(a : V) -> V {
                        return v(
                          string(prop(a, "ref")) +
                          "|" +
                          string(prop(a, "digest")),
                        )
                      }),
                    ]),
                    "join",
                    [v("\n")],
                  ),
                ]),
                prop(task, "output_digest"),
              ),
            )
          }),
        ) {
        return @host.reject(
          invoke(global_value("Error"), [
            v("Reviewed output bytes changed: " + string(task_id)),
          ]),
        )
      }
      let review : V = call(global_value("JSON"), "parse", [
        call(
          wait(() => bytes_at(root, prop(task, "review_artifact"))),
          "toString",
          [v("utf8")],
        ),
      ])
      let declared : V = @host.checked(() => {
        call(prop(prop(handoff, "graph"), "items"), "find", [
          v(fn(i : V) -> V { return v(same(prop(i, "work_item_id"), task_id)) }),
        ])
      })
      if truthy(
          @host.checked(() => {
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
                                    fallback(
                                      fallback(
                                        fallback(
                                          v(
                                            !same(
                                              prop(review, "contract_id"),
                                              v("moonflow.acceptance-review.v1"),
                                            ),
                                          ),
                                          () => {
                                            v(
                                              !same(
                                                prop(review, "decision"),
                                                v("accepted"),
                                              ),
                                            )
                                          },
                                        ),
                                        () => {
                                          v(
                                            !same(
                                              prop(review, "run_id"),
                                              prop(handoff, "id"),
                                            ),
                                          )
                                        },
                                      ),
                                      () => {
                                        v(
                                          !same(
                                            prop(review, "work_item_id"),
                                            task_id,
                                          ),
                                        )
                                      },
                                    ),
                                    () => {
                                      v(
                                        !same(
                                          prop(review, "declaration_id"),
                                          prop(declared, "declaration_id"),
                                        ),
                                      )
                                    },
                                  ),
                                  () => {
                                    v(
                                      !same(
                                        prop(review, "review_id"),
                                        prop(task, "review_id"),
                                      ),
                                    )
                                  },
                                ),
                                () => {
                                  v(
                                    !same(
                                      v(type_name(prop(review, "reviewer_id"))),
                                      v("string"),
                                    ),
                                  )
                                },
                              ),
                              () => {
                                v(
                                  !truthy(
                                    call(prop(review, "reviewer_id"), "trim", []),
                                  ),
                                )
                              },
                            ),
                            () => {
                              v(
                                !same(
                                  prop(review, "review_authority_id"),
                                  prop(task, "reviewer_id"),
                                ),
                              )
                            },
                          ),
                          () => {
                            v(
                              !same(
                                prop(review, "receipt_artifact"),
                                prop(task, "review_artifact"),
                              ),
                            )
                          },
                        ),
                        () => {
                          v(
                            !same(
                              prop(review, "result_id"),
                              prop(task, "result_id"),
                            ),
                          )
                        },
                      ),
                      () => {
                        v(
                          !same(
                            prop(review, "attempt_id"),
                            prop(task, "attempt_id"),
                          ),
                        )
                      },
                    ),
                    () => {
                      v(
                        !same(
                          prop(review, "output_digest"),
                          prop(task, "output_digest"),
                        ),
                      )
                    },
                  ),
                  () => {
                    v(
                      !truthy(
                        call(global_value("Array"), "isArray", [
                          prop(review, "criteria"),
                        ]),
                      ),
                    )
                  },
                ),
                () => {
                  v(
                    !same(
                      prop(prop(review, "criteria"), "length"),
                      prop(prop(task, "acceptance_criteria"), "length"),
                    ),
                  )
                },
              ),
              () => {
                call(prop(review, "criteria"), "some", [
                  v(fn(criterion : V, i : V) -> V {
                    return fallback(
                      fallback(
                        fallback(
                          fallback(
                            v(
                              !same(
                                prop(criterion, "criterion"),
                                lookup(prop(task, "acceptance_criteria"), i),
                              ),
                            ),
                            () => {
                              v(!same(prop(criterion, "satisfied"), v(true)))
                            },
                          ),
                          () => {
                            v(
                              !truthy(
                                call(global_value("Array"), "isArray", [
                                  prop(criterion, "evidence_refs"),
                                ]),
                              ),
                            )
                          },
                        ),
                        () => {
                          v(
                            !truthy(
                              prop(prop(criterion, "evidence_refs"), "length"),
                            ),
                          )
                        },
                      ),
                      () => {
                        call(prop(criterion, "evidence_refs"), "some", [
                          v(fn(ref_value : V) -> V {
                            return v(
                              !truthy(
                                call(
                                  prop(receipt, "output_artifacts"),
                                  "includes",
                                  [ref_value],
                                ),
                              ),
                            )
                          }),
                        ])
                      },
                    )
                  }),
                ])
              },
            )
          }),
        ) {
        return @host.reject(
          invoke(global_value("Error"), [
            v("Named review does not match the exact output and criteria"),
          ]),
        )
      }
      let content : V = sequence([])
      for envelope in entries(artifacts) {
        if truthy(
            @host.checked(() => {
              v(!truthy(call(prop(envelope, "ref"), "endsWith", [v(".json")])))
            }),
          ) {
          continue
        }
        let mut goal : V = undef()
        let attempted = wrap_async(() => {
          @host.checked(() => {
            goal = call(global_value("JSON"), "parse", [
              call(prop(envelope, "bytes"), "toString", [v("utf8")]),
            ])
            goal
          })
          |> ignore
          fallthrough
        })
        match attempted {
          Ok(value) => if !same(value, fallthrough) { return value }
          Err(thrown) => {
            ignore(thrown)
            continue
          }
        }
        if truthy(
            v(
              !same(
                prop(goal, "contract_id"),
                v("moonclaw.agent-goal-execution-receipt.v1"),
              ),
            ),
          ) {
          continue
        }
        let request : V = lookup(
          prop(handoff, "requests"),
          v("inputs/" + string(task_id) + ".json"),
        )
        if truthy(
            @host.checked(() => {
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
                                    prop(goal, "operation_ref"),
                                    v("moonclaw/agent.goal.execute@0.1.5"),
                                  ),
                                ),
                                () => {
                                  v(
                                    !same(
                                      prop(goal, "execution_status"),
                                      v("succeeded"),
                                    ),
                                  )
                                },
                              ),
                              () => {
                                v(
                                  !same(
                                    prop(goal, "goal_outcome"),
                                    v("achieved"),
                                  ),
                                )
                              },
                            ),
                            () => {
                              v(
                                !same(
                                  prop(goal, "acceptance_status"),
                                  v("review-required"),
                                ),
                              )
                            },
                          ),
                          () => {
                            v(
                              !same(
                                prop(goal, "session_id"),
                                prop(request, "session_id"),
                              ),
                            )
                          },
                        ),
                        () => {
                          v(
                            !same(
                              prop(goal, "goal_id"),
                              prop(request, "goal_id"),
                            ),
                          )
                        },
                      ),
                      () => {
                        v(
                          !same(
                            prop(goal, "receipt_ref"),
                            prop(envelope, "ref"),
                          ),
                        )
                      },
                    ),
                    () => {
                      v(
                        !truthy(
                          call(global_value("Array"), "isArray", [
                            prop(goal, "artifact_evidence"),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    v(!truthy(prop(prop(goal, "artifact_evidence"), "length")))
                  },
                ),
                () => {
                  v(
                    !same(
                      prop(
                        make(global_value("Set"), [
                          call(prop(goal, "artifact_evidence"), "map", [
                            v(fn(a : V) -> V { return prop(a, "ref") }),
                          ]),
                        ]),
                        "size",
                      ),
                      prop(prop(goal, "artifact_evidence"), "length"),
                    ),
                  )
                },
              )
            }),
          ) {
          return @host.reject(
            invoke(global_value("Error"), [
              v("Agent goal receipt does not match the reviewed task"),
            ]),
          )
        }
        for evidence in entries(prop(goal, "artifact_evidence")) {
          if truthy(
              @host.checked(() => {
                v(
                  !truthy(
                    call(
                      make(global_value("RegExp"), [
                        v("^sha256:[a-f0-9]{64}$"),
                        v(""),
                      ]),
                      "test",
                      [prop(evidence, "digest")],
                    ),
                  ),
                )
              }),
            ) {
            return @host.reject(
              invoke(global_value("Error"), [
                v("Agent evidence lacks a content digest"),
              ]),
            )
          }
          let bytes : V = wait(() => bytes_at(root, prop(evidence, "ref")))
          if truthy(
              @host.checked(() => {
                v(
                  !same(
                    invoke(prop(prop(api_bindings, "dependency_3"), "sha"), [
                      bytes,
                    ]),
                    prop(evidence, "digest"),
                  ),
                )
              }),
            ) {
            return @host.reject(
              invoke(global_value("Error"), [
                v("Reviewed output bytes changed: " + string(task_id)),
              ]),
            )
          }
          @host.checked(() => {
            total_bytes = combine(total_bytes, prop(bytes, "length"))
            total_bytes
          })
          |> ignore
          if truthy(v(number(total_bytes) > 8000000.0)) {
            return @host.reject(
              invoke(global_value("Error"), [
                v("Reviewed outputs exceed the 8 MB assembly limit"),
              ]),
            )
          }
          if truthy(
              then_value(
                v(!same(prop(evidence, "ref"), prop(goal, "journal_ref"))),
                () => v(!same(prop(evidence, "ref"), prop(goal, "receipt_ref"))),
              ),
            ) {
            @host.checked(() => {
              call(content, "push", [
                obj([
                  ("ref", prop(evidence, "ref")),
                  ("digest", prop(evidence, "digest")),
                  ("bytes", bytes),
                  ("receipt_ref", prop(envelope, "ref")),
                ]),
              ])
            })
            |> ignore
          }
        }
      }
      if truthy(v(!truthy(prop(content, "length")))) {
        return @host.reject(
          invoke(global_value("Error"), [
            v(
              "Reviewed goal has no content-digested deliverable artifacts: " +
              string(task_id),
            ),
          ]),
        )
      }
      @host.checked(() => {
        call(results, "push", [
          obj([
            (
              "task",
              merge([
                obj([]),
                task,
                obj([
                  ("reviewer_id", prop(review, "reviewer_id")),
                  ("review_authority_id", prop(review, "review_authority_id")),
                ]),
              ]),
            ),
            ("artifacts", content),
            ("review", review),
          ]),
        ])
      })
      |> ignore
    }
    return results
  })
}

///|
fn create_deliverable_host(arg_0 : V) -> V {
  let group_7711 : V = arg_0
  let data : V = prop(group_7711, "data")
  let config : V = prop(group_7711, "config")
  let read_operator_json : V = prop(group_7711, "readOperatorJson")
  let run_moonflow : V = prop(group_7711, "runMoonflow")
  let now : V = default_value(prop(group_7711, "now"), () => {
    v(fn() -> V {
      return call(
        call(make(global_value("Date"), []), "toISOString", []),
        "replace",
        [make(global_value("RegExp"), [v("\\.\\d{3}Z$"), v("")]), v("Z")],
      )
    })
  })
  let gateway_factory : V = default_value(prop(group_7711, "gatewayFactory"), () => {
    prop(prop(api_bindings, "dependency_4"), "capabilityGateway")
  })
  let base : V = call(
    prop(prop(api_bindings, "dependency_0"), "default"),
    "join",
    [data, v("deliverables")],
  )
  let busy : V = make(global_value("Set"), [])
  let root_for : V = v(fn(id : V) -> V {
    if truthy(
        v(
          !truthy(
            call(
              make(global_value("RegExp"), [
                v("^deliverable-[a-f0-9]{24}$"),
                v(""),
              ]),
              "test",
              [id],
            ),
          ),
        ),
      ) {
      return throw_value(
        invoke(global_value("Error"), [v("Invalid deliverable id")]),
      )
    }
    return call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
      base, id,
    ])
  })
  fn load(id : V) -> V {
    promise(() => {
      return {
        let arguments : FixedArray[V] = [
          wait(() => {
            read_json(
              call(
                prop(prop(api_bindings, "dependency_0"), "default"),
                "join",
                [invoke(root_for, [id]), v("handoff.json")],
              ),
              undef(),
            )
          }),
        ]
        @host.checked(() => {
          invoke(
            prop(prop(api_bindings, "dependency_3"), "verifyDeliverable"),
            arguments,
          )
        })
      }
    })
  }
  fn projection(id : V) -> V {
    promise(() => {
      return @host.checked(() => {
        read_json(
          call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
            invoke(root_for, [id]),
            invoke(projection_ref.val, [id]),
          ]),
          v(true),
        )
      })
    })
  }
  fn persist(handoff : V) -> V {
    promise(() => {
      let root : V = @host.checked(() => invoke(root_for, [prop(handoff, "id")]))
      wait(() => {
        immutable(
          call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
            root,
            v("handoff.json"),
          ]),
          handoff,
        )
      })
      |> ignore
      wait(() => {
        immutable(
          call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
            root,
            v("inputs/deliverable-scope.json"),
          ]),
          prop(handoff, "source"),
        )
      })
      |> ignore
      for
        element_8521 in entries(
          call(global_value("Object"), "entries", [prop(handoff, "requests")]),
        ) {
        let group_8521 : V = element_8521
        let ref_value : V = opt(group_8521, "0")
        let value : V = opt(group_8521, "1")
        wait(() => {
          immutable(
            call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
              root, ref_value,
            ]),
            value,
          )
        })
        |> ignore
      }
      wait(() => {
        immutable(
          call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
            root,
            v("flow/work-graph.json"),
          ]),
          prop(handoff, "graph"),
        )
      })
      |> ignore
      return handoff
    })
  }
  fn evidence_bytes(root : V, handoff : V) -> V {
    promise(() => {
      let bytes : V = @host.checked(() => make(global_value("Map"), []))
      for
        file in entries(
          fallback(
            opt(prop(prop(handoff, "source"), "local_evidence"), "files"),
            () => sequence([]),
          ),
        ) {
        let content : V = wait(() => bytes_at(root, prop(file, "artifact_ref")))
        if truthy(
            @host.checked(() => {
              fallback(
                v(!same(prop(content, "length"), prop(file, "byte_length"))),
                () => {
                  v(
                    !same(
                      invoke(prop(prop(api_bindings, "dependency_3"), "sha"), [
                        content,
                      ]),
                      prop(file, "digest"),
                    ),
                  )
                },
              )
            }),
          ) {
          return @host.reject(
            invoke(global_value("Error"), [
              v("Local evidence bytes changed: " + string(prop(file, "name"))),
            ]),
          )
        }
        @host.checked(() => {
          call(bytes, "set", [prop(file, "artifact_ref"), content])
        })
        |> ignore
      }
      return bytes
    })
  }
  fn persist_evidence(root : V, handoff : V, bytes : V) -> V {
    promise(() => {
      if truthy(v(!truthy(prop(prop(handoff, "source"), "local_evidence")))) {
        return undef()
      }
      wait(() => {
        invoke(prop(prop(api_bindings, "dependency_2"), "mkdir"), [
          root,
          obj([("recursive", v(true)), ("mode", v(448))]),
        ])
      })
      |> ignore
      if truthy(
          v(
            !truthy(
              call(
                wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_2"), "lstat"), [
                    root,
                  ])
                }),
                "isDirectory",
                [],
              ),
            ),
          ),
        ) {
        return @host.reject(
          invoke(global_value("Error"), [
            v("Evidence run directory must not be a symlink"),
          ]),
        )
      }
      let canonical_root : V = wait(() => {
        invoke(prop(prop(api_bindings, "dependency_2"), "realpath"), [root])
      })
      for
        ref_value in entries(
          sequence([v("inputs"), v("inputs/local-evidence")]),
        ) {
        let directory : V = @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
            root, ref_value,
          ])
        })
        let attempted = wrap_async(() => {
          wait(() => {
            invoke(prop(prop(api_bindings, "dependency_2"), "mkdir"), [
              directory,
              obj([("mode", v(448))]),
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
          }
        }
        if truthy(
            {
              let condition = v(
                !truthy(
                  call(
                    wait(() => {
                      invoke(
                        prop(prop(api_bindings, "dependency_2"), "lstat"),
                        [directory],
                      )
                    }),
                    "isDirectory",
                    [],
                  ),
                ),
              )
              if truthy(condition) {
                condition
              } else {
                v(
                  !same(
                    wait(() => {
                      invoke(
                        prop(prop(api_bindings, "dependency_2"), "realpath"),
                        [directory],
                      )
                    }),
                    call(
                      prop(prop(api_bindings, "dependency_0"), "default"),
                      "join",
                      [canonical_root, ref_value],
                    ),
                  ),
                )
              }
            },
          ) {
          return @host.reject(
            invoke(global_value("Error"), [
              v("Evidence directory symlinks are not allowed"),
            ]),
          )
        }
      }
      for
        file in entries(
          prop(prop(prop(handoff, "source"), "local_evidence"), "files"),
        ) {
        let content : V = @host.checked(() => {
          call(bytes, "get", [prop(file, "artifact_ref")])
        })
        if truthy(
            @host.checked(() => {
              fallback(
                fallback(v(!truthy(content)), () => {
                  v(!same(prop(content, "length"), prop(file, "byte_length")))
                }),
                () => {
                  v(
                    !same(
                      invoke(prop(prop(api_bindings, "dependency_3"), "sha"), [
                        content,
                      ]),
                      prop(file, "digest"),
                    ),
                  )
                },
              )
            }),
          ) {
          return @host.reject(
            invoke(global_value("Error"), [
              v("Evidence bytes do not match the exact scope"),
            ]),
          )
        }
        let destination : V = @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
            root,
            prop(file, "artifact_ref"),
          ])
        })
        let attempted = wrap_async(() => {
          if truthy(
              v(
                !truthy(
                  call(
                    wait(() => {
                      invoke(
                        prop(prop(api_bindings, "dependency_2"), "lstat"),
                        [destination],
                      )
                    }),
                    "isFile",
                    [],
                  ),
                ),
              ),
            ) {
            return @host.reject(
              invoke(global_value("Error"), [
                v("Evidence destination must be a regular file"),
              ]),
            )
          }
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
        wait(() => immutable(destination, content)) |> ignore
      }
      undef()
    })
  }
  fn approval(handoff : V, arg_1 : V) -> V {
    promise(() => {
      let provider : V = default_value(arg_1, () => v(false))
      let settings : V = wait(() => invoke(config, []))
      if truthy(
          @host.checked(() => {
            fallback(v(!truthy(opt(settings, "deliverable_review_file"))), () => {
              v(
                !truthy(
                  call(
                    prop(prop(api_bindings, "dependency_0"), "default"),
                    "isAbsolute",
                    [prop(settings, "deliverable_review_file")],
                  ),
                ),
              )
            })
          }),
        ) {
        return @host.reject(
          invoke(global_value("Error"), [
            v(
              "Configure an exact deliverable_review_file before native execution",
            ),
          ]),
        )
      }
      if truthy(
          fallback(
            v(
              !same(
                prop(settings, "workspace_root"),
                prop(prop(handoff, "source"), "workspace_root"),
              ),
            ),
            () => {
              v(
                !same(
                  prop(settings, "model_selector"),
                  prop(prop(handoff, "source"), "model_selector"),
                ),
              )
            },
          ),
        ) {
        return @host.reject(
          invoke(global_value("Error"), [
            v("Configured workspace or model differs from this reviewed scope"),
          ]),
        )
      }
      let relative : V = @host.checked(() => {
        call(prop(prop(api_bindings, "dependency_0"), "default"), "relative", [
          prop(settings, "workspace_root"),
          invoke(root_for, [prop(handoff, "id")]),
        ])
      })
      if truthy(
          @host.checked(() => {
            fallback(
              fallback(v(!truthy(relative)), () => {
                call(relative, "startsWith", [v("..")])
              }),
              () => {
                call(
                  prop(prop(api_bindings, "dependency_0"), "default"),
                  "isAbsolute",
                  [relative],
                )
              },
            )
          }),
        ) {
        return @host.reject(
          invoke(global_value("Error"), [
            v(
              "Deliverable data must be beneath the approved workspace so agents can read prerequisite outputs",
            ),
          ]),
        )
      }
      let review : V = {
        let arguments : FixedArray[V] = [
          handoff,
          wait(() => {
            invoke(read_operator_json, [
              prop(settings, "deliverable_review_file"),
            ])
          }),
          provider,
        ]
        @host.checked(() => {
          invoke(
            prop(prop(api_bindings, "dependency_3"), "verifyApproval"),
            arguments,
          )
        })
      }
      return obj([("settings", settings), ("review", review)])
    })
  }
  fn catalog_snapshot(
    root : V,
    handoff : V,
    settings : V,
    evaluated_at : V,
  ) -> V {
    promise(() => {
      if truthy(
          @host.checked(() => {
            fallback(
              v(
                !truthy(
                  call(
                    prop(prop(api_bindings, "dependency_0"), "default"),
                    "isAbsolute",
                    [fallback(prop(settings, "moonflow_binary"), () => v(""))],
                  ),
                ),
              ),
              () => {
                v(
                  !truthy(
                    call(
                      prop(prop(api_bindings, "dependency_0"), "default"),
                      "isAbsolute",
                      [fallback(prop(settings, "catalog_file"), () => v(""))],
                    ),
                  ),
                )
              },
            )
          }),
        ) {
        return @host.reject(
          invoke(global_value("Error"), [
            v("Configured MoonFlow binary and capability catalog are required"),
          ]),
        )
      }
      let catalog : V = wait(() => {
        invoke(read_operator_json, [prop(settings, "catalog_file")])
      })
      let digest : V = @host.checked(() => {
        invoke(prop(prop(api_bindings, "dependency_3"), "sha"), [
          invoke(prop(prop(api_bindings, "dependency_3"), "json"), [catalog]),
        ])
      })
      let ref_value : V = @host.checked(() => {
        v("flow/catalogs/" + string(call(digest, "slice", [v(7)])) + ".json")
      })
      wait(() => {
        immutable(
          call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
            root, ref_value,
          ]),
          catalog,
        )
      })
      |> ignore
      let report : V = wait(() => {
        invoke(run_moonflow, [
          prop(settings, "moonflow_binary"),
          sequence([
            v("validate-work-graph-capabilities"),
            call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
              root,
              v("flow/work-graph.json"),
            ]),
            call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
              root, ref_value,
            ]),
            evaluated_at,
          ]),
        ])
      })
      let expected : V = @host.checked(() => {
        call(prop(prop(handoff, "graph"), "items"), "map", [
          v(fn(item : V) -> V {
            return obj([
              ("work_item_id", prop(item, "work_item_id")),
              ("operation_ref", prop(item, "operation")),
              ("adapter_id", v("moonclaw-agent-goal-v1")),
              ("input_schema_ref", lookup(prop(item, "input_contracts"), v(0))),
              (
                "output_schema_ref",
                lookup(prop(item, "output_contracts"), v(0)),
              ),
              ("authority", prop(item, "requested_authority")),
              ("claim_ceiling", prop(item, "required_claim")),
              ("review_required", v(true)),
            ])
          }),
        ])
      })
      if truthy(
          @host.checked(() => {
            fallback(
              fallback(
                fallback(
                  fallback(
                    fallback(
                      fallback(
                        fallback(
                          v(
                            !same(
                              prop(report, "contract_id"),
                              v("moonflow.graph-capability-report.v1"),
                            ),
                          ),
                          () => {
                            v(
                              !same(
                                prop(report, "graph_id"),
                                prop(handoff, "id"),
                              ),
                            )
                          },
                        ),
                        () => {
                          v(
                            !same(
                              prop(report, "catalog_id"),
                              prop(catalog, "catalog_id"),
                            ),
                          )
                        },
                      ),
                      () => v(!same(prop(report, "accepted"), v(true))),
                    ),
                    () => {
                      v(
                        !truthy(
                          call(global_value("Array"), "isArray", [
                            prop(report, "bindings"),
                          ]),
                        ),
                      )
                    },
                  ),
                  () => {
                    v(
                      !same(
                        prop(prop(report, "bindings"), "length"),
                        prop(expected, "length"),
                      ),
                    )
                  },
                ),
                () => {
                  v(
                    !same(
                      prop(
                        make(global_value("Set"), [
                          call(prop(report, "bindings"), "map", [
                            v(fn(binding : V) -> V {
                              return prop(binding, "work_item_id")
                            }),
                          ]),
                        ]),
                        "size",
                      ),
                      prop(expected, "length"),
                    ),
                  )
                },
              ),
              () => {
                call(expected, "some", [
                  v(fn(binding : V) -> V {
                    let actual : V = call(prop(report, "bindings"), "find", [
                      v(fn(b : V) -> V {
                        return v(
                          same(
                            prop(b, "work_item_id"),
                            prop(binding, "work_item_id"),
                          ),
                        )
                      }),
                    ])
                    return fallback(v(!truthy(actual)), () => {
                      call(
                        call(global_value("Object"), "keys", [binding]),
                        "some",
                        [
                          v(fn(key : V) -> V {
                            return v(
                              !same(lookup(actual, key), lookup(binding, key)),
                            )
                          }),
                        ],
                      )
                    })
                  }),
                ])
              },
            )
          }),
        ) {
        return @host.reject(
          invoke(global_value("Error"), [
            v(
              "Current capability catalog does not validate the exact reviewed graph and authority",
            ),
          ]),
        )
      }
      return obj([
        ("catalog", catalog),
        ("ref", ref_value),
        ("digest", digest),
        ("evaluated_at", evaluated_at),
      ])
    })
  }
  fn finish_preparation(root : V, handoff : V) -> V {
    promise(() => {
      let intent : V = wait(() => {
        read_json(
          call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
            root,
            v("runtime/prepare-intent.json"),
          ]),
          v(true),
        )
      })
      if truthy(v(!truthy(intent))) {
        return undef()
      }
      if truthy(
          @host.checked(() => {
            fallback(
              fallback(v(!same(prop(intent, "run_id"), prop(handoff, "id"))), () => {
                v(
                  !truthy(
                    invoke(
                      prop(prop(api_bindings, "dependency_3"), "artifactRef"),
                      [prop(intent, "catalog_ref")],
                    ),
                  ),
                )
              }),
              () => {
                v(
                  !truthy(
                    call(global_value("Array"), "isArray", [
                      prop(intent, "before_request_ids"),
                    ]),
                  ),
                )
              },
            )
          }),
        ) {
        return @host.reject(
          invoke(global_value("Error"), [
            v("Preparation catalog identity changed"),
          ]),
        )
      }
      let catalog : V = wait(() => {
        read_json(
          call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
            root,
            prop(intent, "catalog_ref"),
          ]),
          undef(),
        )
      })
      if truthy(
          @host.checked(() => {
            v(
              !same(
                invoke(prop(prop(api_bindings, "dependency_3"), "sha"), [
                  invoke(prop(prop(api_bindings, "dependency_3"), "json"), [
                    catalog,
                  ]),
                ]),
                prop(intent, "catalog_digest"),
              ),
            )
          }),
        ) {
        return @host.reject(
          invoke(global_value("Error"), [v("Preparation catalog bytes changed")]),
        )
      }
      let current_value : V = wait(() => projection(prop(handoff, "id")))
      if truthy(v(!truthy(current_value))) {
        return undef()
      }
      for
        task in entries(
          prop(
            invoke(
              prop(prop(api_bindings, "dependency_3"), "projectDeliverable"),
              [handoff, current_value],
            ),
            "tasks",
          ),
        ) {
        if truthy(
            @host.checked(() => {
              then_value(prop(task, "request_id"), () => {
                v(
                  !truthy(
                    call(prop(intent, "before_request_ids"), "includes", [
                      prop(task, "request_id"),
                    ]),
                  ),
                )
              })
            }),
          ) {
          let request : V = wait(() => {
            read_json(
              call(
                prop(prop(api_bindings, "dependency_0"), "default"),
                "join",
                [
                  root,
                  v(
                    ".moonsuite/products/moonflow/runs/" +
                    string(prop(handoff, "id")) +
                    "/dispatch/" +
                    string(prop(task, "request_id")) +
                    ".request.json",
                  ),
                ],
              ),
              undef(),
            )
          })
          if truthy(
              v(
                !same(prop(request, "created_at"), prop(intent, "evaluated_at")),
              ),
            ) {
            return @host.reject(
              invoke(global_value("Error"), [
                v("Prepared request does not match its catalog evaluation"),
              ]),
            )
          }
          wait(() => {
            immutable(
              call(
                prop(prop(api_bindings, "dependency_0"), "default"),
                "join",
                [
                  root,
                  v("runtime/catalogs"),
                  v(string(prop(task, "request_id")) + ".json"),
                ],
              ),
              obj([
                ("request_id", prop(task, "request_id")),
                ("catalog_ref", prop(intent, "catalog_ref")),
                ("catalog_digest", prop(intent, "catalog_digest")),
                ("evaluated_at", prop(intent, "evaluated_at")),
              ]),
            )
          })
          |> ignore
        }
      }
      undef()
    })
  }
  fn state(id : V) -> V {
    promise(() => {
      let handoff : V = wait(() => load(id))
      let result_value : V = {
        let arguments : FixedArray[V] = [handoff, wait(() => projection(id))]
        @host.checked(() => {
          invoke(
            prop(prop(api_bindings, "dependency_3"), "projectDeliverable"),
            arguments,
          )
        })
      }
      wait(() => evidence_bytes(invoke(root_for, [id]), handoff)) |> ignore
      return merge([
        obj([]),
        result_value,
        obj([
          ("execution_digest", prop(handoff, "execution_digest")),
          ("source", prop(handoff, "source")),
          ("graph", prop(handoff, "graph")),
          (
            "assembled",
            {
              let arguments : FixedArray[V] = [
                wait(() => {
                  read_json(
                    call(
                      prop(prop(api_bindings, "dependency_0"), "default"),
                      "join",
                      [invoke(root_for, [id]), v("assembly.json")],
                    ),
                    v(true),
                  )
                }),
              ]
              @host.checked(() => invoke(global_value("Boolean"), arguments))
            },
          ),
        ]),
      ])
    })
  }
  fn list() -> V {
    promise(() => {
      wait(() => {
        invoke(prop(prop(api_bindings, "dependency_2"), "mkdir"), [
          base,
          obj([("recursive", v(true)), ("mode", v(448))]),
        ])
      })
      |> ignore
      let result_value : V = sequence([])
      for
        entry in entries(
          wait(() => {
            invoke(prop(prop(api_bindings, "dependency_2"), "readdir"), [
              base,
              obj([("withFileTypes", v(true))]),
            ])
          }),
        ) {
        if truthy(
            @host.checked(() => {
              then_value(call(entry, "isDirectory", []), () => {
                call(
                  make(global_value("RegExp"), [
                    v("^deliverable-[a-f0-9]{24}$"),
                    v(""),
                  ]),
                  "test",
                  [prop(entry, "name")],
                )
              })
            }),
          ) {
          let attempted = wrap_async(() => {
            call(result_value, "push", [wait(() => state(prop(entry, "name")))])
            |> ignore
            fallthrough
          })
          match attempted {
            Ok(value) => if !same(value, fallthrough) { return value }
            Err(thrown) => {
              let error_value = thrown
              @host.checked(() => {
                call(result_value, "push", [
                  obj([
                    ("id", prop(entry, "name")),
                    ("status", v("verification_blocked")),
                    ("blocker", prop(error_value, "message")),
                  ]),
                ])
              })
              |> ignore
            }
          }
        }
      }
      return result_value
    })
  }
  fn act(action : V, body : V) -> V {
    promise(() => {
      if truthy(
          fallback(v(same(action, v("create"))), () => {
            v(same(action, v("preview")))
          }),
        ) {
        let handoff : V = @host.checked(() => {
          invoke(
            prop(prop(api_bindings, "dependency_3"), "compileDeliverable"),
            [
              obj([
                ("planText", prop(body, "planText")),
                ("outcome", prop(body, "outcome")),
                ("workspaceRoot", prop(body, "workspaceRoot")),
                ("modelSelector", prop(body, "modelSelector")),
                ("recordedAt", invoke(now, [])),
                ("artifactRoot", base),
                (
                  "taskCriteria",
                  fallback(prop(body, "taskCriteria"), () => obj([])),
                ),
                (
                  "evidenceFiles",
                  if truthy(v(same(prop(body, "evidenceFiles"), undef()))) {
                    sequence([])
                  } else {
                    prop(body, "evidenceFiles")
                  },
                ),
              ]),
            ],
          )
        })
        if truthy(v(same(action, v("preview")))) {
          return @host.checked(() => {
            merge([
              obj([]),
              invoke(
                prop(prop(api_bindings, "dependency_3"), "projectDeliverable"),
                [handoff, absent],
              ),
              obj([
                ("source", prop(handoff, "source")),
                ("graph", prop(handoff, "graph")),
                ("execution_digest", prop(handoff, "execution_digest")),
                ("preview", v(true)),
              ]),
            ])
          })
        }
        if truthy(
            then_value(
              fallback(prop(prop(handoff, "source"), "local_evidence"), () => {
                v(!same(prop(body, "previewDigest"), undef()))
              }),
              () => {
                v(
                  !same(
                    prop(body, "previewDigest"),
                    prop(handoff, "execution_digest"),
                  ),
                )
              },
            ),
          ) {
          return @host.reject(
            invoke(global_value("Error"), [
              v(
                "Preview this exact task board and source/task mapping before saving",
              ),
            ]),
          )
        }
        let root : V = @host.checked(() => {
          invoke(root_for, [prop(handoff, "id")])
        })
        let existing : V = wait(() => {
          read_json(
            call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
              root,
              v("handoff.json"),
            ]),
            v(true),
          )
        })
        if truthy(existing) {
          @host.checked(() => {
            invoke(
              prop(prop(api_bindings, "dependency_3"), "verifyDeliverable"),
              [existing],
            )
          })
          |> ignore
        }
        let evidence : V = @host.checked(() => {
          invoke(
            prop(prop(api_bindings, "dependency_3"), "normalizeLocalEvidence"),
            [
              fallback(prop(body, "evidenceFiles"), () => sequence([])),
              prop(prop(handoff, "source"), "tasks"),
            ],
          )
        })
        wait(() => persist_evidence(root, handoff, prop(evidence, "bytes")))
        |> ignore
        wait(() => {
          immutable(
            call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
              root,
              v("source-plan.json"),
            ]),
            prop(body, "planText"),
          )
        })
        |> ignore
        wait(() => persist(fallback(existing, () => handoff))) |> ignore
        return @host.checked(() => state(prop(handoff, "id")))
      }
      let id : V = prop(body, "id")
      let root : V = @host.checked(() => invoke(root_for, [id]))
      if truthy(@host.checked(() => call(busy, "has", [id]))) {
        return @host.reject(
          invoke(global_value("Error"), [
            v(
              "This deliverable already has an operation in progress; refresh before retrying",
            ),
          ]),
        )
      }
      @host.checked(() => call(busy, "add", [id])) |> ignore
      let attempted = wrap_async(() => {
        let handoff : V = wait(() => load(id))
        if truthy(v(same(action, v("delegation-brief")))) {
          if truthy(
              v(
                !same(
                  invoke(prop(prop(api_bindings, "dependency_3"), "sha"), [
                    wait(() => bytes_at(root, v("source-plan.json"))),
                  ]),
                  prop(prop(handoff, "source"), "plan_digest"),
                ),
              ),
            ) {
            return @host.reject(
              invoke(global_value("Error"), [v("Source plan bytes changed")]),
            )
          }
          let mut carried_bytes : V = v(0)
          for
            record in entries(
              fallback(
                opt(
                  prop(prop(handoff, "source"), "rework"),
                  "carried_artifacts",
                ),
                () => sequence([]),
              ),
            ) {
            let bytes : V = wait(() => {
              bytes_at(root, prop(record, "artifact_ref"))
            })
            if truthy(
                @host.checked(() => {
                  v(
                    !same(
                      invoke(prop(prop(api_bindings, "dependency_3"), "sha"), [
                        bytes,
                      ]),
                      prop(record, "digest"),
                    ),
                  )
                }),
              ) {
              return @host.reject(
                invoke(global_value("Error"), [v("Retained output changed")]),
              )
            }
            if truthy(
                v(
                  number(
                    {
                      carried_bytes = combine(
                        carried_bytes,
                        prop(bytes, "length"),
                      )
                      carried_bytes
                    },
                  ) >
                  8000000.0,
                ),
              ) {
              return @host.reject(
                invoke(global_value("Error"), [
                  v("Retained evidence exceeds the 8 MB verification limit"),
                ]),
              )
            }
          }
          let brief : V = {
            let arguments : FixedArray[V] = [
              obj([
                ("handoff", handoff),
                ("ownerId", prop(body, "ownerId")),
                ("executionDigest", prop(body, "executionDigest")),
                ("includeSourceText", prop(body, "includeSourceText")),
                ("evidenceBytes", wait(() => evidence_bytes(root, handoff))),
              ]),
            ]
            @host.checked(() => {
              invoke(
                prop(prop(api_bindings, "dependency_1"), "delegationBrief"),
                arguments,
              )
            })
          }
          if truthy(
              then_value(v(!same(prop(body, "packetDigest"), undef())), () => {
                v(
                  !same(
                    prop(body, "packetDigest"),
                    prop(brief, "content_digest"),
                  ),
                )
              }),
            ) {
            return @host.reject(
              invoke(global_value("Error"), [
                v("Preview this exact owner brief again before downloading"),
              ]),
            )
          }
          return brief
        }
        if truthy(v(same(action, v("inspect-evidence")))) {
          let file : V = optional_method(
            opt(prop(prop(handoff, "source"), "local_evidence"), "files"),
            "find",
            [
              v(fn(file : V) -> V {
                return v(
                  same(prop(file, "artifact_ref"), prop(body, "artifactRef")),
                )
              }),
            ],
          )
          if truthy(v(!truthy(file))) {
            return @host.reject(
              invoke(global_value("Error"), [
                v("Choose a declared local evidence file"),
              ]),
            )
          }
          let bytes : V = call(
            wait(() => evidence_bytes(root, handoff)),
            "get",
            [prop(file, "artifact_ref")],
          )
          return @host.checked(() => {
            obj([
              ("id", id),
              (
                "evidence",
                merge([
                  obj([]),
                  file,
                  obj([
                    (
                      "text",
                      call(
                        make(global_value("TextDecoder"), [
                          v("utf-8"),
                          obj([("fatal", v(true)), ("ignoreBOM", v(true))]),
                        ]),
                        "decode",
                        [bytes],
                      ),
                    ),
                  ]),
                ]),
              ),
            ])
          })
        }
        if truthy(
            fallback(v(same(action, v("prepare"))), () => {
              v(same(action, v("dispatch")))
            }),
          ) {
          wait(() => evidence_bytes(root, handoff)) |> ignore
          if truthy(
              v(
                !same(
                  invoke(prop(prop(api_bindings, "dependency_3"), "sha"), [
                    wait(() => bytes_at(root, v("source-plan.json"))),
                  ]),
                  prop(prop(handoff, "source"), "plan_digest"),
                ),
              ),
            ) {
            return @host.reject(
              invoke(global_value("Error"), [v("Source plan bytes changed")]),
            )
          }
          let control : V = wait(() => {
            read_json(
              call(
                prop(prop(api_bindings, "dependency_0"), "default"),
                "join",
                [
                  root,
                  v(
                    ".moonsuite/products/moonflow/runs/" +
                    string(id) +
                    "/control.json",
                  ),
                ],
              ),
              v(true),
            )
          })
          if truthy(
              @host.checked(() => {
                then_value(control, () => {
                  fallback(
                    fallback(
                      fallback(
                        v(
                          !same(
                            prop(control, "contract_id"),
                            v("moonflow.run-control.v1"),
                          ),
                        ),
                        () => v(!same(prop(control, "run_id"), id)),
                      ),
                      () => v(!same(prop(control, "state"), v("running"))),
                    ),
                    () => {
                      v(
                        !truthy(
                          call(
                            sequence([
                              v(""),
                              v("workspace-mutation"),
                              v("external-effect"),
                              v("physical-effect"),
                            ]),
                            "includes",
                            [prop(control, "authority_ceiling")],
                          ),
                        ),
                      )
                    },
                  )
                })
              }),
            ) {
            return @host.reject(
              invoke(global_value("Error"), [
                v("MoonFlow run control blocks this operation"),
              ]),
            )
          }
        }
        if truthy(v(same(action, v("prepare")))) {
          let group_18765 : V = wait(() => approval(handoff, undef()))
          let settings : V = prop(group_18765, "settings")
          wait(() => finish_preparation(root, handoff)) |> ignore
          let selected : V = wait(() => {
            catalog_snapshot(root, handoff, settings, invoke(now, []))
          })
          if truthy(v(!truthy(wait(() => projection(id))))) {
            wait(() => {
              invoke(run_moonflow, [
                prop(settings, "moonflow_binary"),
                sequence([
                  v("import-conformant-graph"),
                  root,
                  call(
                    prop(prop(api_bindings, "dependency_0"), "default"),
                    "join",
                    [root, v("flow/work-graph.json")],
                  ),
                  call(
                    prop(prop(api_bindings, "dependency_0"), "default"),
                    "join",
                    [root, prop(selected, "ref")],
                  ),
                  prop(selected, "evaluated_at"),
                ]),
              ])
            })
            |> ignore
          }
          let before : V = wait(() => projection(id))
          let accepted : V = @host.checked(() => {
            call(
              call(
                prop(
                  invoke(
                    prop(
                      prop(api_bindings, "dependency_3"),
                      "projectDeliverable",
                    ),
                    [handoff, before],
                  ),
                  "tasks",
                ),
                "filter",
                [v(fn(t : V) -> V { return prop(t, "accepted") })],
              ),
              "map",
              [v(fn(t : V) -> V { return prop(t, "task_id") })],
            )
          })
          wait(() => reviewed_outputs(root, handoff, before, accepted))
          |> ignore
          wait(() => {
            atomic_json(
              call(
                prop(prop(api_bindings, "dependency_0"), "default"),
                "join",
                [root, v("runtime/prepare-intent.json")],
              ),
              obj([
                ("run_id", id),
                ("catalog_ref", prop(selected, "ref")),
                ("catalog_digest", prop(selected, "digest")),
                ("evaluated_at", prop(selected, "evaluated_at")),
                (
                  "before_request_ids",
                  call(
                    call(prop(before, "items"), "map", [
                      v(fn(i : V) -> V { return prop(i, "request_id") }),
                    ]),
                    "filter",
                    [global_value("Boolean")],
                  ),
                ),
              ]),
            )
          })
          |> ignore
          wait(() => {
            invoke(run_moonflow, [
              prop(settings, "moonflow_binary"),
              sequence([
                v("prepare-next"),
                root,
                id,
                prop(selected, "ref"),
                prop(selected, "evaluated_at"),
              ]),
            ])
          })
          |> ignore
          wait(() => finish_preparation(root, handoff)) |> ignore
          wait(() => {
            atomic_json(
              call(
                prop(prop(api_bindings, "dependency_0"), "default"),
                "join",
                [root, v("flow/capability-catalog.json")],
              ),
              prop(selected, "catalog"),
            )
          })
          |> ignore
          return @host.checked(() => state(id))
        }
        if truthy(v(same(action, v("dispatch")))) {
          let group_19976 : V = wait(() => approval(handoff, v(true)))
          let settings : V = prop(group_19976, "settings")
          let review : V = prop(group_19976, "review")
          if truthy(v(!same(prop(settings, "moonclaw_workspace_root"), root))) {
            return @host.reject(
              invoke(global_value("Error"), [
                v(
                  "MoonClaw gateway must be configured to serve this exact deliverable root",
                ),
              ]),
            )
          }
          let current_value : V = wait(() => projection(id))
          let task : V = @host.checked(() => {
            call(
              prop(
                invoke(
                  prop(prop(api_bindings, "dependency_3"), "projectDeliverable"),
                  [handoff, current_value],
                ),
                "tasks",
              ),
              "find",
              [
                v(fn(t : V) -> V {
                  return v(same(prop(t, "task_id"), prop(body, "taskId")))
                }),
              ],
            )
          })
          if truthy(
              then_value(v(!truthy(opt(task, "dispatchable"))), () => {
                v(!truthy(opt(task, "reconcilable")))
              }),
            ) {
            return @host.reject(
              invoke(global_value("Error"), [
                v(
                  "Choose an active MoonFlow-prepared task or a blocked unknown attempt to reconcile",
                ),
              ]),
            )
          }
          wait(() => {
            reviewed_outputs(
              root,
              handoff,
              current_value,
              prop(task, "dependencies"),
            )
          })
          |> ignore
          let prepared_request : V = wait(() => {
            read_json(
              call(
                prop(prop(api_bindings, "dependency_0"), "default"),
                "join",
                [
                  root,
                  v(
                    ".moonsuite/products/moonflow/runs/" +
                    string(id) +
                    "/dispatch/" +
                    string(prop(task, "request_id")) +
                    ".request.json",
                  ),
                ],
              ),
              undef(),
            )
          })
          let candidate : V = @host.checked(() => {
            invoke(
              prop(prop(api_bindings, "dependency_3"), "prepareInvocation"),
              [
                obj([
                  ("handoff", handoff),
                  ("projection", current_value),
                  ("taskId", prop(task, "task_id")),
                  ("preparedRequest", prepared_request),
                  ("approval", review),
                  ("recordedAt", invoke(now, [])),
                ]),
              ],
            )
          })
          let input_parts : V = sequence([])
          for ref_value in entries(prop(prepared_request, "input_artifacts")) {
            call(input_parts, "push", [
              v(
                string(ref_value) +
                "|" +
                string(
                  invoke(prop(prop(api_bindings, "dependency_3"), "sha"), [
                    wait(() => bytes_at(root, ref_value)),
                  ]),
                ),
              ),
            ])
            |> ignore
          }
          if truthy(
              @host.checked(() => {
                v(
                  !same(
                    invoke(prop(prop(api_bindings, "dependency_3"), "sha"), [
                      call(input_parts, "join", [v("\n")]),
                    ]),
                    prop(prepared_request, "input_digest"),
                  ),
                )
              }),
            ) {
            return @host.reject(
              invoke(global_value("Error"), [
                v("Prepared input bytes changed; do not dispatch this attempt"),
              ]),
            )
          }
          let invocation_file : V = @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
              root,
              v("runtime"),
              prop(task, "task_id"),
              v("invocation.json"),
            ])
          })
          let prior : V = wait(() => read_json(invocation_file, v(true)))
          if truthy(
              @host.checked(() => {
                then_value(prior, () => {
                  fallback(
                    fallback(
                      v(
                        !same(
                          invoke(
                            prop(prop(api_bindings, "dependency_3"), "json"),
                            [prop(prior, "request")],
                          ),
                          invoke(
                            prop(prop(api_bindings, "dependency_3"), "json"),
                            [prop(candidate, "request")],
                          ),
                        ),
                      ),
                      () => {
                        v(
                          !same(
                            invoke(
                              prop(prop(api_bindings, "dependency_3"), "json"),
                              [prop(prior, "input")],
                            ),
                            invoke(
                              prop(prop(api_bindings, "dependency_3"), "json"),
                              [prop(candidate, "input")],
                            ),
                          ),
                        )
                      },
                    ),
                    () => {
                      v(
                        !same(
                          invoke(
                            prop(prop(api_bindings, "dependency_3"), "json"),
                            [prop(prior, "config")],
                          ),
                          invoke(
                            prop(prop(api_bindings, "dependency_3"), "json"),
                            [prop(candidate, "config")],
                          ),
                        ),
                      )
                    },
                  )
                })
              }),
            ) {
            return @host.reject(
              invoke(global_value("Error"), [
                v("Prior invocation changed; reconcile the original attempt"),
              ]),
            )
          }
          let mut invocation : V = fallback(prior, () => candidate)
          let invocation_catalog_file : V = @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
              root,
              v("runtime"),
              prop(task, "task_id"),
              v("invocation-catalog.json"),
            ])
          })
          let invocation_snapshots : V = @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
              root,
              v("runtime"),
              prop(task, "task_id"),
              v("invocations"),
            ])
          })
          let catalog_snapshots : V = @host.checked(() => {
            call(prop(prop(api_bindings, "dependency_0"), "default"), "join", [
              root,
              v("runtime"),
              prop(task, "task_id"),
              v("invocation-catalogs"),
            ])
          })
          let previous_catalog : V = {
            let condition = {
              let condition = prior
              if truthy(condition) {
                wait(() => {
                  read_json(
                    call(
                      prop(prop(api_bindings, "dependency_0"), "default"),
                      "join",
                      [
                        catalog_snapshots,
                        v(
                          string(
                            call(
                              invoke(
                                prop(prop(api_bindings, "dependency_3"), "sha"),
                                [
                                  invoke(
                                    prop(
                                      prop(api_bindings, "dependency_3"),
                                      "json",
                                    ),
                                    [prior],
                                  ),
                                ],
                              ),
                              "slice",
                              [v(7)],
                            ),
                          ) +
                          ".json",
                        ),
                      ],
                    ),
                    v(true),
                  )
                })
              } else {
                condition
              }
            }
            if truthy(condition) {
              condition
            } else {
              wait(() => read_json(invocation_catalog_file, v(true)))
            }
          }
          let mut selected : V = undef()
          if truthy(previous_catalog) {
            if truthy(
                then_value(prior, () => {
                  v(
                    !same(
                      prop(previous_catalog, "evaluated_at"),
                      prop(prior, "evaluated_at"),
                    ),
                  )
                }),
              ) {
              return @host.reject(
                invoke(global_value("Error"), [
                  v("Invocation evaluation time changed"),
                ]),
              )
            }
            if truthy(v(!truthy(prior))) {
              @host.checked(() => {
                invocation = merge([
                  obj([]),
                  candidate,
                  obj([
                    ("evaluated_at", prop(previous_catalog, "evaluated_at")),
                    ("recorded_at", prop(previous_catalog, "evaluated_at")),
                  ]),
                ])
                invocation
              })
              |> ignore
            }
            if truthy(
                @host.checked(() => {
                  v(
                    !truthy(
                      invoke(
                        prop(prop(api_bindings, "dependency_3"), "artifactRef"),
                        [prop(previous_catalog, "catalog_ref")],
                      ),
                    ),
                  )
                }),
              ) {
              return @host.reject(
                invoke(global_value("Error"), [
                  v("Unsafe invocation catalog reference"),
                ]),
              )
            }
            let catalog : V = wait(() => {
              read_json(
                call(
                  prop(prop(api_bindings, "dependency_0"), "default"),
                  "join",
                  [root, prop(previous_catalog, "catalog_ref")],
                ),
                undef(),
              )
            })
            if truthy(
                @host.checked(() => {
                  fallback(
                    v(
                      !same(
                        invoke(
                          prop(prop(api_bindings, "dependency_3"), "sha"),
                          [
                            invoke(
                              prop(prop(api_bindings, "dependency_3"), "json"),
                              [catalog],
                            ),
                          ],
                        ),
                        prop(previous_catalog, "catalog_digest"),
                      ),
                    ),
                    () => {
                      v(
                        !same(
                          prop(previous_catalog, "request_id"),
                          prop(task, "request_id"),
                        ),
                      )
                    },
                  )
                }),
              ) {
              return @host.reject(
                invoke(global_value("Error"), [
                  v("Invocation catalog identity changed"),
                ]),
              )
            }
            @host.checked(() => {
              selected = obj([
                ("catalog", catalog),
                ("ref", prop(previous_catalog, "catalog_ref")),
                ("digest", prop(previous_catalog, "catalog_digest")),
              ])
              selected
            })
            |> ignore
          } else {
            ({
              selected = wait(() => {
                catalog_snapshot(
                  root,
                  handoff,
                  settings,
                  prop(invocation, "evaluated_at"),
                )
              })
              selected
            })
            |> ignore
            wait(() => {
              immutable(
                invocation_catalog_file,
                obj([
                  ("request_id", prop(task, "request_id")),
                  ("catalog_ref", prop(selected, "ref")),
                  ("catalog_digest", prop(selected, "digest")),
                  ("evaluated_at", prop(invocation, "evaluated_at")),
                ]),
              )
            })
            |> ignore
          }
          let original_catalog_record : V = obj([
            ("request_id", prop(task, "request_id")),
            ("catalog_ref", prop(selected, "ref")),
            ("catalog_digest", prop(selected, "digest")),
            ("evaluated_at", prop(invocation, "evaluated_at")),
          ])
          wait(() => {
            immutable(
              call(
                prop(prop(api_bindings, "dependency_0"), "default"),
                "join",
                [
                  invocation_snapshots,
                  v(
                    string(
                      call(
                        invoke(
                          prop(prop(api_bindings, "dependency_3"), "sha"),
                          [
                            invoke(
                              prop(prop(api_bindings, "dependency_3"), "json"),
                              [invocation],
                            ),
                          ],
                        ),
                        "slice",
                        [v(7)],
                      ),
                    ) +
                    ".json",
                  ),
                ],
              ),
              invocation,
            )
          })
          |> ignore
          wait(() => {
            immutable(
              call(
                prop(prop(api_bindings, "dependency_0"), "default"),
                "join",
                [
                  catalog_snapshots,
                  v(
                    string(
                      call(
                        invoke(
                          prop(prop(api_bindings, "dependency_3"), "sha"),
                          [
                            invoke(
                              prop(prop(api_bindings, "dependency_3"), "json"),
                              [invocation],
                            ),
                          ],
                        ),
                        "slice",
                        [v(7)],
                      ),
                    ) +
                    ".json",
                  ),
                ],
              ),
              original_catalog_record,
            )
          })
          |> ignore
          wait(() => immutable(invocation_file, invocation)) |> ignore
          wait(() => {
            atomic_json(
              call(
                prop(prop(api_bindings, "dependency_0"), "default"),
                "join",
                [root, v("flow/capability-catalog.json")],
              ),
              prop(selected, "catalog"),
            )
          })
          |> ignore
          let result_value : V = {
            let pending_item = invoke(
              prop(prop(api_bindings, "dependency_4"), "dispatchCapability"),
              [
                obj([
                  ("invocation", invocation),
                  ("reconcileOnly", prop(task, "reconcilable")),
                  (
                    "journalPath",
                    @host.checked(() => {
                      call(
                        prop(prop(api_bindings, "dependency_0"), "default"),
                        "join",
                        [
                          root,
                          v("runtime"),
                          prop(task, "task_id"),
                          v("journal.json"),
                        ],
                      )
                    }),
                  ),
                  (
                    "receiptPath",
                    @host.checked(() => {
                      call(
                        prop(prop(api_bindings, "dependency_0"), "default"),
                        "join",
                        [
                          root,
                          v("runtime"),
                          prop(task, "task_id"),
                          v("receipt.json"),
                        ],
                      )
                    }),
                  ),
                  (
                    "gateway",
                    @host.checked(() => {
                      invoke(gateway_factory, [
                        prop(settings, "moonclaw_gateway"),
                      ])
                    }),
                  ),
                  (
                    "beforeSubmit",
                    v(fn(unsent : V) -> V {
                      promise(() => {
                        let fresh : V = wait(() => {
                          catalog_snapshot(
                            root,
                            handoff,
                            settings,
                            invoke(now, []),
                          )
                        })
                        let refreshed : V = merge([
                          obj([]),
                          unsent,
                          obj([
                            ("evaluated_at", prop(fresh, "evaluated_at")),
                            ("recorded_at", prop(fresh, "evaluated_at")),
                          ]),
                        ])
                        let key : V = @host.checked(() => {
                          call(
                            invoke(
                              prop(prop(api_bindings, "dependency_3"), "sha"),
                              [
                                invoke(
                                  prop(
                                    prop(api_bindings, "dependency_3"),
                                    "json",
                                  ),
                                  [refreshed],
                                ),
                              ],
                            ),
                            "slice",
                            [v(7)],
                          )
                        })
                        let record : V = obj([
                          ("request_id", prop(task, "request_id")),
                          ("catalog_ref", prop(fresh, "ref")),
                          ("catalog_digest", prop(fresh, "digest")),
                          ("evaluated_at", prop(fresh, "evaluated_at")),
                        ])
                        wait(() => {
                          immutable(
                            call(
                              prop(
                                prop(api_bindings, "dependency_0"),
                                "default",
                              ),
                              "join",
                              [invocation_snapshots, v(string(key) + ".json")],
                            ),
                            refreshed,
                          )
                        })
                        |> ignore
                        wait(() => {
                          immutable(
                            call(
                              prop(
                                prop(api_bindings, "dependency_0"),
                                "default",
                              ),
                              "join",
                              [catalog_snapshots, v(string(key) + ".json")],
                            ),
                            record,
                          )
                        })
                        |> ignore
                        wait(() => atomic_json(invocation_file, refreshed))
                        |> ignore
                        wait(() => atomic_json(invocation_catalog_file, record))
                        |> ignore
                        wait(() => {
                          atomic_json(
                            call(
                              prop(
                                prop(api_bindings, "dependency_0"),
                                "default",
                              ),
                              "join",
                              [root, v("flow/capability-catalog.json")],
                            ),
                            prop(fresh, "catalog"),
                          )
                        })
                        |> ignore
                        return refreshed
                      })
                    }),
                  ),
                  (
                    "reconcileFlow",
                    v(fn(receipt_path : V) -> V {
                      return invoke(run_moonflow, [
                        prop(settings, "moonflow_binary"),
                        sequence([
                          v("reconcile-attempt"),
                          root,
                          id,
                          receipt_path,
                        ]),
                      ])
                    }),
                  ),
                ]),
              ],
            )
            wait(() => pending_item)
          }
          return merge([
            obj([]),
            wait(() => state(id)),
            obj([("dispatch", result_value)]),
          ])
        }
        if truthy(v(same(action, v("assemble")))) {
          let current_value : V = wait(() => projection(id))
          let outputs : V = wait(() => {
            reviewed_outputs(root, handoff, current_value, undef())
          })
          let sections : V = sequence([
            v("# " + string(prop(prop(handoff, "source"), "outcome"))),
            v(""),
            v("Scope: " + string(prop(handoff, "execution_digest"))),
            v(
              "Internal reviewed task outputs. Customer acceptance, delivery and payment remain separate.",
            ),
            v(""),
          ])
          let entries_value : V = sequence([])
          for element_26102 in entries(outputs) {
            let group_26102 : V = element_26102
            let task : V = prop(group_26102, "task")
            let artifacts : V = prop(group_26102, "artifacts")
            @host.checked(() => {
              call(sections, "push", [
                v("## " + string(prop(task, "name"))),
                v(
                  "Owner: " +
                  string(prop(task, "owner_name")) +
                  " (" +
                  string(prop(task, "owner_id")) +
                  ")",
                ),
                v(
                  "Review: " +
                  string(prop(task, "review_id")) +
                  " by " +
                  string(prop(task, "reviewer_id")),
                ),
                v(""),
              ])
            })
            |> ignore
            for artifact in entries(artifacts) {
              @host.checked(() => {
                call(sections, "push", [
                  v("Artifact: " + string(prop(artifact, "ref"))),
                  v("SHA-256: " + string(prop(artifact, "digest"))),
                  v(""),
                ])
              })
              |> ignore
              if truthy(
                  @host.checked(() => {
                    call(
                      make(global_value("RegExp"), [
                        v("\\.(md|txt|json|csv)$"),
                        v("i"),
                      ]),
                      "test",
                      [prop(artifact, "ref")],
                    )
                  }),
                ) {
                @host.checked(() => {
                  call(sections, "push", [
                    call(prop(artifact, "bytes"), "toString", [v("utf8")]),
                    v(""),
                  ])
                })
                |> ignore
              } else {
                @host.checked(() => {
                  call(sections, "push", [
                    v("Binary artifact retained at its original reference."),
                    v(""),
                  ])
                })
                |> ignore
              }
              @host.checked(() => {
                call(entries_value, "push", [
                  obj([
                    ("task_id", prop(task, "task_id")),
                    ("artifact_ref", prop(artifact, "ref")),
                    ("digest", prop(artifact, "digest")),
                    ("result_id", prop(task, "result_id")),
                    ("review_id", prop(task, "review_id")),
                    ("output_digest", prop(task, "output_digest")),
                    ("receipt_ref", prop(artifact, "receipt_ref")),
                  ]),
                ])
              })
              |> ignore
            }
          }
          for
            record in entries(
              fallback(
                opt(
                  prop(prop(handoff, "source"), "rework"),
                  "carried_artifacts",
                ),
                () => sequence([]),
              ),
            ) {
            let bytes : V = wait(() => {
              bytes_at(root, prop(record, "artifact_ref"))
            })
            if truthy(
                @host.checked(() => {
                  v(
                    !same(
                      invoke(prop(prop(api_bindings, "dependency_3"), "sha"), [
                        bytes,
                      ]),
                      prop(record, "digest"),
                    ),
                  )
                }),
              ) {
              return @host.reject(
                invoke(global_value("Error"), [v("Retained output changed")]),
              )
            }
            @host.checked(() => {
              call(sections, "push", [
                v("## Retained: " + string(prop(record, "name"))),
                v("Owner: " + string(prop(record, "owner_name"))),
                v("Original review: " + string(prop(record, "review_id"))),
                v("Artifact: " + string(prop(record, "artifact_ref"))),
                v(""),
              ])
            })
            |> ignore
            if truthy(
                @host.checked(() => {
                  call(
                    make(global_value("RegExp"), [
                      v("\\.(md|txt|json|csv)$"),
                      v("i"),
                    ]),
                    "test",
                    [prop(record, "artifact_ref")],
                  )
                }),
              ) {
              @host.checked(() => {
                call(sections, "push", [
                  call(bytes, "toString", [v("utf8")]),
                  v(""),
                ])
              })
              |> ignore
            }
            @host.checked(() => call(entries_value, "push", [record])) |> ignore
          }
          let content : V = @host.checked(() => {
            call(sections, "join", [v("\n")])
          })
          let assembly : V = @host.checked(() => {
            obj([
              ("contract_id", v("moonproj.deliverable-assembly.v1")),
              ("execution_digest", prop(handoff, "execution_digest")),
              (
                "content_digest",
                invoke(prop(prop(api_bindings, "dependency_3"), "sha"), [
                  content,
                ]),
              ),
              ("entries", entries_value),
              ("customer_accepted", v(false)),
            ])
          })
          wait(() => {
            immutable(
              call(
                prop(prop(api_bindings, "dependency_0"), "default"),
                "join",
                [root, v("assembled.md")],
              ),
              content,
            )
          })
          |> ignore
          wait(() => {
            immutable(
              call(
                prop(prop(api_bindings, "dependency_0"), "default"),
                "join",
                [root, v("assembly.json")],
              ),
              assembly,
            )
          })
          |> ignore
          return merge([
            obj([]),
            wait(() => state(id)),
            obj([("assembly", assembly), ("text", content)]),
          ])
        }
        if truthy(
            @host.checked(() => {
              call(
                sequence([
                  v("capacity"),
                  v("specialists"),
                  v("owner-handoff-preview"),
                  v("owner-handoff"),
                  v("prerequisites-preview"),
                  v("prerequisites"),
                  v("source-assignment-preview"),
                  v("source-assignment"),
                ]),
                "includes",
                [action],
              )
            }),
          ) {
          if truthy(
              {
                let condition = call(action, "startsWith", [
                  v("source-assignment"),
                ])
                if truthy(condition) {
                  wait(() => has_native_state(root, id))
                } else {
                  condition
                }
              },
            ) {
            return @host.reject(
              invoke(global_value("Error"), [
                v(
                  "Source assignment requires an unimported board with no pending native preparation; preserve and reconcile existing work",
                ),
              ]),
            )
          }
          if truthy(wait(() => projection(id))) {
            return @host.reject(
              invoke(global_value("Error"), [
                v(
                  "Delegation planning requires an unimported board; preserve and reconcile existing work",
                ),
              ]),
            )
          }
          if truthy(
              {
                let condition = call(action, "startsWith", [v("prerequisites")])
                if truthy(condition) {
                  let condition = v(!same(wait(() => projection(id)), absent))
                  if truthy(condition) {
                    condition
                  } else {
                    v(
                      !same(
                        wait(() => {
                          read_json(
                            call(
                              prop(
                                prop(api_bindings, "dependency_0"),
                                "default",
                              ),
                              "join",
                              [root, v("runtime/prepare-intent.json")],
                            ),
                            v(true),
                          )
                        }),
                        absent,
                      ),
                    )
                  }
                } else {
                  condition
                }
              },
            ) {
            return @host.reject(
              invoke(global_value("Error"), [
                v(
                  "Prerequisite revision requires an unimported board with no pending native preparation; preserve and reconcile existing work",
                ),
              ]),
            )
          }
          let source_plan : V = wait(() => bytes_at(root, v("source-plan.json")))
          let child : V = @host.checked(() => {
            if truthy(call(action, "startsWith", [v("source-assignment")])) {
              invoke(
                prop(
                  prop(api_bindings, "dependency_3"),
                  "proposeEvidenceAssignment",
                ),
                [
                  obj([
                    ("handoff", handoff),
                    ("taskId", prop(body, "taskId")),
                    ("artifactRefs", prop(body, "artifactRefs")),
                    ("reason", prop(body, "reason")),
                    ("executionDigest", prop(body, "executionDigest")),
                    ("recordedAt", invoke(now, [])),
                  ]),
                ],
              )
            } else if truthy(call(action, "startsWith", [v("prerequisites")])) {
              invoke(
                prop(
                  prop(api_bindings, "dependency_3"),
                  "proposeDependencyRevision",
                ),
                [
                  obj([
                    ("handoff", handoff),
                    ("taskId", prop(body, "taskId")),
                    ("dependencies", prop(body, "dependencies")),
                    ("reason", prop(body, "reason")),
                    ("executionDigest", prop(body, "executionDigest")),
                    ("recordedAt", invoke(now, [])),
                  ]),
                ],
              )
            } else if truthy(call(action, "startsWith", [v("owner-handoff")])) {
              invoke(
                prop(prop(api_bindings, "dependency_3"), "proposeOwnerHandoff"),
                [
                  obj([
                    ("handoff", handoff),
                    ("taskId", prop(body, "taskId")),
                    ("ownerId", prop(body, "ownerId")),
                    ("reason", prop(body, "reason")),
                    ("planText", call(source_plan, "toString", [v("utf8")])),
                    ("recordedAt", invoke(now, [])),
                  ]),
                ],
              )
            } else if truthy(v(same(action, v("capacity")))) {
              invoke(
                prop(prop(api_bindings, "dependency_3"), "proposeCapacity"),
                [
                  obj([
                    ("handoff", handoff),
                    ("ownerLimits", prop(body, "ownerLimits")),
                    ("recordedAt", invoke(now, [])),
                  ]),
                ],
              )
            } else {
              invoke(
                prop(prop(api_bindings, "dependency_3"), "proposeSpecialists"),
                [
                  obj([
                    ("handoff", handoff),
                    ("taskId", prop(body, "taskId")),
                    ("specialists", prop(body, "specialists")),
                    ("recordedAt", invoke(now, [])),
                  ]),
                ],
              )
            }
          })
          if truthy(
              @host.checked(() => {
                v(
                  !same(
                    invoke(prop(prop(api_bindings, "dependency_3"), "sha"), [
                      source_plan,
                    ]),
                    prop(prop(handoff, "source"), "plan_digest"),
                  ),
                )
              }),
            ) {
            return @host.reject(
              invoke(global_value("Error"), [v("Source plan bytes changed")]),
            )
          }
          if truthy(
              @host.checked(() => {
                call(action, "startsWith", [v("source-assignment")])
              }),
            ) {
            wait(() => evidence_bytes(root, handoff)) |> ignore
            if truthy(v(same(action, v("source-assignment-preview")))) {
              return @host.checked(() => {
                merge([
                  obj([]),
                  invoke(
                    prop(
                      prop(api_bindings, "dependency_3"),
                      "projectDeliverable",
                    ),
                    [child, absent],
                  ),
                  obj([
                    ("source", prop(child, "source")),
                    ("graph", prop(child, "graph")),
                    ("execution_digest", prop(child, "execution_digest")),
                    ("preview", v(true)),
                  ]),
                ])
              })
            }
            if truthy(
                v(
                  !same(
                    prop(body, "previewDigest"),
                    prop(child, "execution_digest"),
                  ),
                ),
              ) {
              return @host.reject(
                invoke(global_value("Error"), [
                  v("Preview this exact source assignment before saving"),
                ]),
              )
            }
          }
          if truthy(
              @host.checked(() => {
                call(action, "startsWith", [v("prerequisites")])
              }),
            ) {
            wait(() => evidence_bytes(root, handoff)) |> ignore
            if truthy(v(same(action, v("prerequisites-preview")))) {
              return @host.checked(() => {
                merge([
                  obj([]),
                  invoke(
                    prop(
                      prop(api_bindings, "dependency_3"),
                      "projectDeliverable",
                    ),
                    [child, absent],
                  ),
                  obj([
                    ("source", prop(child, "source")),
                    ("graph", prop(child, "graph")),
                    ("execution_digest", prop(child, "execution_digest")),
                    ("preview", v(true)),
                  ]),
                ])
              })
            }
            if truthy(
                v(
                  !same(
                    prop(body, "previewDigest"),
                    prop(child, "execution_digest"),
                  ),
                ),
              ) {
              return @host.reject(
                invoke(global_value("Error"), [
                  v("Preview this exact prerequisite revision before saving"),
                ]),
              )
            }
          }
          if truthy(v(same(action, v("owner-handoff-preview")))) {
            return @host.checked(() => {
              merge([
                obj([]),
                invoke(
                  prop(prop(api_bindings, "dependency_3"), "projectDeliverable"),
                  [child, absent],
                ),
                obj([
                  ("source", prop(child, "source")),
                  ("graph", prop(child, "graph")),
                  ("execution_digest", prop(child, "execution_digest")),
                  ("preview", v(true)),
                ]),
              ])
            })
          }
          if truthy(
              then_value(v(same(action, v("owner-handoff"))), () => {
                v(
                  !same(
                    prop(body, "previewDigest"),
                    prop(child, "execution_digest"),
                  ),
                )
              }),
            ) {
            return @host.reject(
              invoke(global_value("Error"), [
                v("Preview this exact owner handoff before saving"),
              ]),
            )
          }
          let child_root : V = @host.checked(() => {
            invoke(root_for, [prop(child, "id")])
          })
          ({
            let pending_item = persist_evidence(
              child_root,
              child,
              wait(() => evidence_bytes(root, handoff)),
            )
            wait(() => pending_item)
          })
          |> ignore
          wait(() => {
            immutable(
              call(
                prop(prop(api_bindings, "dependency_0"), "default"),
                "join",
                [child_root, v("source-plan.json")],
              ),
              source_plan,
            )
          })
          |> ignore
          let existing : V = wait(() => {
            read_json(
              call(
                prop(prop(api_bindings, "dependency_0"), "default"),
                "join",
                [child_root, v("handoff.json")],
              ),
              v(true),
            )
          })
          if truthy(existing) {
            @host.checked(() => {
              invoke(
                prop(prop(api_bindings, "dependency_3"), "verifyDeliverable"),
                [existing],
              )
            })
            |> ignore
          }
          wait(() => persist(fallback(existing, () => child))) |> ignore
          return @host.checked(() => state(prop(child, "id")))
        }
        if truthy(v(same(action, v("rework")))) {
          let current_value : V = wait(() => projection(id))
          let child : V = @host.checked(() => {
            invoke(prop(prop(api_bindings, "dependency_3"), "proposeRework"), [
              obj([
                ("handoff", handoff),
                ("projection", current_value),
                ("taskId", prop(body, "taskId")),
                ("reason", prop(body, "reason")),
                ("recordedAt", invoke(now, [])),
              ]),
            ])
          })
          let retained : V = wait(() => {
            reviewed_outputs(
              root,
              handoff,
              current_value,
              call(
                call(
                  prop(prop(prop(child, "source"), "rework"), "retained"),
                  "map",
                  [v(fn(t : V) -> V { return prop(t, "task_id") })],
                ),
                "filter",
                [
                  v(fn(id : V) -> V {
                    return call(
                      prop(prop(handoff, "source"), "tasks"),
                      "some",
                      [
                        v(fn(t : V) -> V {
                          return v(same(prop(t, "task_id"), id))
                        }),
                      ],
                    )
                  }),
                ],
              ),
            )
          })
          let records : V = sequence([])
          let carried_bytes : V = @host.checked(() => {
            make(global_value("Map"), [])
          })
          for
            record in entries(
              fallback(
                opt(
                  prop(prop(handoff, "source"), "rework"),
                  "carried_artifacts",
                ),
                () => sequence([]),
              ),
            ) {
            let bytes : V = wait(() => {
              bytes_at(root, prop(record, "artifact_ref"))
            })
            if truthy(
                @host.checked(() => {
                  v(
                    !same(
                      invoke(prop(prop(api_bindings, "dependency_3"), "sha"), [
                        bytes,
                      ]),
                      prop(record, "digest"),
                    ),
                  )
                }),
              ) {
              return @host.reject(
                invoke(global_value("Error"), [v("Retained output changed")]),
              )
            }
            @host.checked(() => call(records, "push", [record])) |> ignore
            @host.checked(() => {
              call(carried_bytes, "set", [prop(record, "artifact_ref"), bytes])
            })
            |> ignore
          }
          for output in entries(retained) {
            for
              element_32360 in entries(
                call(prop(output, "artifacts"), "entries", []),
              ) {
              let group_32360 : V = element_32360
              let index : V = opt(group_32360, "0")
              let artifact : V = opt(group_32360, "1")
              let ref_value : V = @host.checked(() => {
                v(
                  "retained/" +
                  string(prop(prop(output, "task"), "task_id")) +
                  "/" +
                  string(index) +
                  "-" +
                  string(
                    call(
                      prop(prop(api_bindings, "dependency_0"), "default"),
                      "basename",
                      [prop(artifact, "ref")],
                    ),
                  ),
                )
              })
              @host.checked(() => {
                call(carried_bytes, "set", [ref_value, prop(artifact, "bytes")])
              })
              |> ignore
              @host.checked(() => {
                call(records, "push", [
                  obj([
                    ("task_id", prop(prop(output, "task"), "task_id")),
                    ("name", prop(prop(output, "task"), "name")),
                    ("owner_name", prop(prop(output, "task"), "owner_name")),
                    ("original_ref", prop(artifact, "ref")),
                    ("artifact_ref", ref_value),
                    ("digest", prop(artifact, "digest")),
                    ("result_id", prop(prop(output, "task"), "result_id")),
                    ("review_id", prop(prop(output, "task"), "review_id")),
                  ]),
                ])
              })
              |> ignore
            }
          }
          let final_handoff : V = @host.checked(() => {
            invoke(
              prop(prop(api_bindings, "dependency_3"), "withCarriedArtifacts"),
              [child, records],
            )
          })
          let final_root : V = @host.checked(() => {
            invoke(root_for, [prop(final_handoff, "id")])
          })
          let source_plan : V = wait(() => bytes_at(root, v("source-plan.json")))
          if truthy(
              @host.checked(() => {
                v(
                  !same(
                    invoke(prop(prop(api_bindings, "dependency_3"), "sha"), [
                      source_plan,
                    ]),
                    prop(prop(handoff, "source"), "plan_digest"),
                  ),
                )
              }),
            ) {
            return @host.reject(
              invoke(global_value("Error"), [v("Source plan bytes changed")]),
            )
          }
          ({
            let pending_item = persist_evidence(
              final_root,
              final_handoff,
              wait(() => evidence_bytes(root, handoff)),
            )
            wait(() => pending_item)
          })
          |> ignore
          wait(() => {
            immutable(
              call(
                prop(prop(api_bindings, "dependency_0"), "default"),
                "join",
                [final_root, v("source-plan.json")],
              ),
              source_plan,
            )
          })
          |> ignore
          for record in entries(records) {
            wait(() => {
              immutable(
                call(
                  prop(prop(api_bindings, "dependency_0"), "default"),
                  "join",
                  [final_root, prop(record, "artifact_ref")],
                ),
                call(carried_bytes, "get", [prop(record, "artifact_ref")]),
              )
            })
            |> ignore
          }
          wait(() => {
            immutable(
              call(
                prop(prop(api_bindings, "dependency_0"), "default"),
                "join",
                [final_root, v("inputs/retained-outputs.json")],
              ),
              prop(prop(final_handoff, "source"), "rework"),
            )
          })
          |> ignore
          let existing : V = wait(() => {
            read_json(
              call(
                prop(prop(api_bindings, "dependency_0"), "default"),
                "join",
                [final_root, v("handoff.json")],
              ),
              v(true),
            )
          })
          if truthy(existing) {
            @host.checked(() => {
              invoke(
                prop(prop(api_bindings, "dependency_3"), "verifyDeliverable"),
                [existing],
              )
            })
            |> ignore
          }
          wait(() => persist(fallback(existing, () => final_handoff))) |> ignore
          return @host.checked(() => state(prop(final_handoff, "id")))
        }
        return @host.reject(
          invoke(global_value("Error"), [v("Unsupported deliverable action")]),
        )
      })
      @host.checked(() => call(busy, "delete", [id])) |> ignore
      match attempted {
        Ok(value) => return value
        Err(thrown) => return @host.reject(thrown)
      }
    })
  }
  return obj([("list", v(list)), ("state", v(state)), ("act", v(act))])
}

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  @host.set_thrower(prop(bindings, "throwValue"))
  projection_ref.val = v(fn(id : V) -> V {
    return v(
      ".moonsuite/products/moonflow/runs/" + string(id) + "/projection.json",
    )
  })
  obj([
    ("reviewedOutputs", v(reviewed_outputs)),
    ("createDeliverableHost", v(create_deliverable_host)),
  ])
}
