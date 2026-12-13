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
  same,
  obj,
  sequence,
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
  throw_value,
  wrap_async,
  fallthrough,
  absent,
}

///|
let esc : Ref[V] = Ref(undef())

///|
let catalog_promise : Ref[V] = Ref(undef())

///|
let catalog : Ref[V] = Ref(undef())

///|
fn mount_portfolio(host : V, arg_1 : V) -> V {
  let deps : V = default_value(arg_1, () => obj([]))
  let mut render : V = undef()
  let get_catalog : V = fallback(prop(deps, "catalog"), () => catalog.val)
  let get_state : V = fallback(prop(deps, "getState"), () => {
    v(fn() -> V {
      return call(
        invoke(global_value("fetch"), [v("/api/portfolio/state")]),
        "then",
        [
          v(fn(response : V) -> V {
            if truthy(v(!truthy(prop(response, "ok")))) {
              return throw_value(
                invoke(global_value("Error"), [
                  v(
                    "Local portfolio host returned " +
                    string(prop(response, "status")),
                  ),
                ]),
              )
            }
            return call(response, "json", [])
          }),
        ],
      )
    })
  })
  let post : V = {
    let condition = prop(deps, "post")
    if truthy(condition) {
      condition
    } else {
      v(fn(route : V, body : V) -> V {
        promise(() => {
          let response : V = wait(() => {
            invoke(global_value("fetch"), [
              v("/api/portfolio/" + string(route)),
              obj([
                ("method", v("POST")),
                ("headers", obj([("Content-Type", v("application/json"))])),
                ("body", call(global_value("JSON"), "stringify", [body])),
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
          return value
        })
      })
    }
  }
  let mut products : V = sequence([])
  let mut selected : V = v("moonproj")
  let mut query : V = v("")
  let mut group_value : V = v("")
  let mut chosen_requirement : V = v("")
  let mut jobs : V = sequence([])
  let mut execution_configured : V = v(false)
  let mut host_error : V = v("")
  let mut error_value : V = v("")
  let mut notice : V = v("")
  let mut output : V = absent
  let mut disposed : V = v(false)
  let product : V = v(fn() -> V {
    return call(products, "find", [
      v(fn(item : V) -> V { return v(same(prop(item, "id"), selected)) }),
    ])
  })
  fn refresh() -> V {
    promise(() => {
      let attempted = wrap_async(() => {
        let value : V = wait(() => invoke(get_state, []))
        if truthy(disposed) {
          return undef()
        }
        @host.checked(() => {
          jobs = fallback(prop(value, "jobs"), () => sequence([]))
          jobs
        })
        |> ignore
        @host.checked(() => {
          execution_configured = v(
            same(prop(value, "executionConfigured"), v(true)),
          )
          execution_configured
        })
        |> ignore
        @host.checked(() => {
          host_error = v("")
          host_error
        })
        |> ignore
        @host.checked(() => invoke(render, [])) |> ignore
        fallthrough
      })
      match attempted {
        Ok(value) => if !same(value, fallthrough) { return value }
        Err(thrown) => {
          let e = thrown
          if truthy(disposed) {
            return undef()
          }
          @host.checked(() => {
            host_error = prop(e, "message")
            host_error
          })
          |> ignore
          @host.checked(() => invoke(render, [])) |> ignore
        }
      }
      undef()
    })
  }
  render = v(fn() -> V {
    if truthy(fallback(disposed, () => v(!truthy(prop(host, "isConnected"))))) {
      return undef()
    }
    let item : V = invoke(product, [])
    let filtered : V = call(products, "filter", [
      v(fn(p : V) -> V {
        return then_value(
          fallback(v(!truthy(group_value)), () => {
            v(same(prop(p, "group"), group_value))
          }),
          () => {
            fallback(v(!truthy(query)), () => {
              call(
                call(
                  v(
                    string(prop(p, "name")) +
                    " " +
                    string(prop(p, "job")) +
                    " " +
                    string(
                      fallback(opt(prop(p, "role_intent"), "role"), () => v("")),
                    ),
                  ),
                  "toLowerCase",
                  [],
                ),
                "includes",
                [call(query, "toLowerCase", [])],
              )
            })
          },
        )
      }),
    ])
    let reqs : V = fallback(opt(item, "requirements"), () => sequence([]))
    if truthy(
        then_value(item, () => {
          v(
            !truthy(
              call(reqs, "some", [
                v(fn(r : V) -> V {
                  return v(
                    same(lookup(r, v("Requirement ID")), chosen_requirement),
                  )
                }),
              ]),
            ),
          )
        }),
      ) {
      ({
        chosen_requirement = fallback(
          fallback(
            optional_lookup(
              call(reqs, "find", [
                v(fn(r : V) -> V {
                  return then_value(v(same(prop(r, "Scope"), v("baseline"))), () => {
                    v(same(prop(r, "Priority"), v("P0")))
                  })
                }),
              ]),
              v("Requirement ID"),
            ),
            () => optional_lookup(lookup(reqs, v(0)), v("Requirement ID")),
          ),
          () => v(""),
        )
        chosen_requirement
      })
      |> ignore
    }
    let selected_row : V = call(reqs, "find", [
      v(fn(r : V) -> V {
        return v(same(lookup(r, v("Requirement ID")), chosen_requirement))
      }),
    ])
    let recent : V = call(
      call(jobs, "filter", [
        v(fn(j : V) -> V { return v(same(prop(j, "productId"), selected)) }),
      ]),
      "sort",
      [
        v(fn(a : V, b : V) -> V {
          return call(prop(b, "updatedAt"), "localeCompare", [
            prop(a, "updatedAt"),
          ])
        }),
      ],
    )
    let current_value : V = call(recent, "find", [
      v(fn(j : V) -> V {
        return v(same(prop(j, "requirementId"), chosen_requirement))
      }),
    ])
    let busy : V = v(same(opt(current_value, "status"), v("running")))
    let implementation : V = opt(current_value, "implementation")
    put(
      host,
      "innerHTML",
      v(
        "<div class=\"portfolio-home\">\n      <header class=\"portfolio-hero\"><div><p class=\"portfolio-eyebrow\">MoonProj · company portfolio</p><h2>Products → chosen work → a reviewable plan</h2><p>25 active products and MoonStat retirement. The accountable founder chooses what matters; MoonProj can prepare a real plan artifact locally. Producing a code or customer result needs a connected MoonClaw/MoonFlow execution path.</p></div><strong>25 active · 1 retired</strong></header>\n      " +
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
            v(
              "<p role=\"status\">" + string(invoke(esc.val, [notice])) + "</p>",
            )
          } else {
            v("")
          },
        ) +
        "\n      " +
        string(
          if truthy(host_error) {
            v(
              "<p role=\"status\" class=\"prd-warning\">Local execution host disconnected: " +
              string(invoke(esc.val, [host_error])) +
              ". Product information still works. Run scripts/run_portfolio_workspace.sh to enable durable work and artifacts.</p>",
            )
          } else {
            v("")
          },
        ) +
        "\n      <div class=\"portfolio-layout\"><aside class=\"portfolio-list\"><label>Find a product <input id=\"portfolio-query\" value=\"" +
        string(invoke(esc.val, [query])) +
        "\" placeholder=\"name or purpose\"></label><label>Group <select id=\"portfolio-group\"><option value=\"\">All groups</option>" +
        string(
          call(
            call(
              sequence(
                spread([
                  v(
                    call(global_value("Array"), "from", [
                      make(global_value("Set"), [
                        call(products, "map", [
                          v(fn(p : V) -> V { return prop(p, "group") }),
                        ]),
                      ]),
                    ]),
                  ),
                ]).cast(),
              ),
              "map",
              [
                v(fn(g : V) -> V {
                  return v(
                    "<option value=\"" +
                    string(invoke(esc.val, [g])) +
                    "\" " +
                    string(
                      if truthy(v(same(group_value, g))) {
                        v("selected")
                      } else {
                        v("")
                      },
                    ) +
                    ">" +
                    string(invoke(esc.val, [g])) +
                    "</option>",
                  )
                }),
              ],
            ),
            "join",
            [v("")],
          ),
        ) +
        "</select></label><strong>" +
        string(prop(filtered, "length")) +
        " products</strong>" +
        string(
          call(
            call(filtered, "map", [
              v(fn(p : V) -> V {
                return v(
                  "<button type=\"button\" data-product=\"" +
                  string(invoke(esc.val, [prop(p, "id")])) +
                  "\" class=\"portfolio-product " +
                  string(
                    if truthy(v(same(selected, prop(p, "id")))) {
                      v("active")
                    } else {
                      v("")
                    },
                  ) +
                  "\"><b>" +
                  string(invoke(esc.val, [prop(p, "name")])) +
                  "</b><small>" +
                  string(
                    if truthy(v(same(prop(p, "lifecycle"), v("retired")))) {
                      v("retired · ")
                    } else {
                      v("")
                    },
                  ) +
                  string(invoke(esc.val, [prop(p, "group")])) +
                  "</small></button>",
                )
              }),
            ]),
            "join",
            [v("")],
          ),
        ) +
        "</aside>\n      <main class=\"portfolio-detail\">" +
        string(
          if truthy(item) {
            v(
              "<p class=\"portfolio-eyebrow\">" +
              string(invoke(esc.val, [prop(item, "lifecycle")])) +
              " · " +
              string(invoke(esc.val, [prop(item, "group")])) +
              " · " +
              string(invoke(esc.val, [prop(item, "class")])) +
              "</p><h2>" +
              string(invoke(esc.val, [prop(item, "name")])) +
              "</h2><p><b>For:</b> " +
              string(
                invoke(esc.val, [call(prop(item, "users"), "join", [v(", ")])]),
              ) +
              "</p><p><b>Job:</b> " +
              string(invoke(esc.val, [prop(item, "job")])) +
              "</p><section class=\"portfolio-philosophy\"><h3>Its place in the OPC system</h3><p>" +
              string(
                invoke(esc.val, [
                  fallback(opt(prop(item, "role_intent"), "role"), () => {
                    prop(item, "philosophy_recommendation")
                  }),
                ]),
              ) +
              "</p><p>" +
              string(
                invoke(esc.val, [
                  fallback(opt(prop(item, "role_intent"), "handoff"), () => {
                    v("")
                  }),
                ]),
              ) +
              "</p><small>" +
              string(
                invoke(esc.val, [
                  fallback(opt(prop(item, "role_intent"), "status"), () => {
                    v("Source analysis; founder review needed")
                  }),
                ]),
              ) +
              "</small></section><details><summary>Boundaries and known gaps</summary><ul>" +
              string(
                call(
                  call(prop(item, "boundaries"), "map", [
                    v(fn(s : V) -> V {
                      return v("<li>" + string(invoke(esc.val, [s])) + "</li>")
                    }),
                  ]),
                  "join",
                  [v("")],
                ),
              ) +
              string(
                call(
                  call(prop(item, "known_gaps"), "map", [
                    v(fn(s : V) -> V {
                      return v("<li>" + string(invoke(esc.val, [s])) + "</li>")
                    }),
                  ]),
                  "join",
                  [v("")],
                ),
              ) +
              "</ul></details>\n      <section class=\"portfolio-actions\"><h3>Produce a bounded result</h3><p>Choose an existing requirement. The local MoonProj adapter creates a dependency and acceptance plan artifact. It does not execute code, verify the PRD, approve spending, or create company facts.</p><label>Requirement <select id=\"portfolio-requirement\" " +
              string(
                if truthy(v(!same(prop(item, "lifecycle"), v("active")))) {
                  v("disabled")
                } else {
                  v("")
                },
              ) +
              ">" +
              string(
                call(
                  call(reqs, "map", [
                    v(fn(r : V) -> V {
                      return v(
                        "<option value=\"" +
                        string(
                          invoke(esc.val, [lookup(r, v("Requirement ID"))]),
                        ) +
                        "\" " +
                        string(
                          if truthy(
                              v(
                                same(
                                  chosen_requirement,
                                  lookup(r, v("Requirement ID")),
                                ),
                              ),
                            ) {
                            v("selected")
                          } else {
                            v("")
                          },
                        ) +
                        ">" +
                        string(
                          invoke(esc.val, [lookup(r, v("Requirement ID"))]),
                        ) +
                        " · " +
                        string(
                          invoke(esc.val, [lookup(r, v("Requirement title"))]),
                        ) +
                        "</option>",
                      )
                    }),
                  ]),
                  "join",
                  [v("")],
                ),
              ) +
              "</select></label>" +
              string(
                if truthy(selected_row) {
                  v(
                    "<p><b>" +
                    string(invoke(esc.val, [prop(selected_row, "Scope")])) +
                    " · " +
                    string(
                      invoke(esc.val, [
                        fallback(prop(selected_row, "Priority"), () => {
                          v("unprioritized")
                        }),
                      ]),
                    ) +
                    "</b> — " +
                    string(
                      invoke(esc.val, [
                        lookup(selected_row, v("Requirement statement")),
                      ]),
                    ) +
                    "</p><p>Acceptance: " +
                    string(
                      invoke(esc.val, [
                        lookup(selected_row, v("Acceptance criteria")),
                      ]),
                    ) +
                    "</p><small>Imported assessment: " +
                    string(
                      invoke(esc.val, [
                        lookup(selected_row, v("Current assessment")),
                      ]),
                    ) +
                    ". This is source provenance, not independent verification.</small>",
                  )
                } else {
                  v("")
                },
              ) +
              "<div class=\"portfolio-buttons\"><button id=\"portfolio-plan\" " +
              string(
                if truthy(
                    fallback(
                      fallback(
                        fallback(v(!truthy(selected_row)), () => {
                          v(!same(prop(item, "lifecycle"), v("active")))
                        }),
                        () => v(!truthy(v(!truthy(host_error)))),
                      ),
                      () => busy,
                    ),
                  ) {
                  v("disabled")
                } else {
                  v("")
                },
              ) +
              ">" +
              string(
                if truthy(v(same(opt(current_value, "status"), v("produced")))) {
                  v("Open existing result")
                } else if truthy(
                    fallback(
                      fallback(
                        v(same(opt(current_value, "status"), v("failed"))),
                        () => {
                          v(same(opt(current_value, "status"), v("cancelled")))
                        },
                      ),
                      () => {
                        v(same(opt(current_value, "status"), v("interrupted")))
                      },
                    ),
                  ) {
                  v("Retry same plan")
                } else {
                  v("Generate review-pending plan")
                },
              ) +
              "</button>" +
              string(
                if truthy(busy) {
                  v("<button id=\"portfolio-cancel\">Cancel local run</button>")
                } else {
                  v("")
                },
              ) +
              "<button id=\"portfolio-prd\">Open detailed PRD</button></div>" +
              string(
                if truthy(current_value) {
                  v(
                    "<p class=\"portfolio-run\"><b>" +
                    string(invoke(esc.val, [prop(current_value, "status")])) +
                    "</b> · " +
                    string(invoke(esc.val, [prop(current_value, "message")])) +
                    " · " +
                    string(invoke(esc.val, [prop(current_value, "updatedAt")])) +
                    "</p>",
                  )
                } else {
                  v("")
                },
              ) +
              string(
                if truthy(output) {
                  v(
                    "<div class=\"portfolio-output\"><h4>Produced plan</h4><p>" +
                    string(
                      invoke(esc.val, [opt(prop(output, "project"), "name")]),
                    ) +
                    " · " +
                    string(
                      invoke(esc.val, [opt(prop(output, "workflow"), "status")]),
                    ) +
                    "</p><ul>" +
                    string(
                      call(
                        call(
                          fallback(prop(output, "tasks"), () => sequence([])),
                          "map",
                          [
                            v(fn(t : V) -> V {
                              return v(
                                "<li>" +
                                string(invoke(esc.val, [prop(t, "task_id")])) +
                                " — " +
                                string(invoke(esc.val, [prop(t, "name")])) +
                                " · owner: " +
                                string(invoke(esc.val, [prop(t, "owner_id")])) +
                                "</li>",
                              )
                            }),
                          ],
                        ),
                        "join",
                        [v("")],
                      ),
                    ) +
                    "</ul><p>Next: " +
                    string(
                      invoke(esc.val, [
                        call(
                          fallback(
                            opt(prop(output, "workflow"), "next_actions"),
                            () => sequence([]),
                          ),
                          "join",
                          [v(" / ")],
                        ),
                      ]),
                    ) +
                    "</p><a target=\"_blank\" rel=\"noopener\" href=\"/api/portfolio/artifact/" +
                    string(
                      invoke(global_value("encodeURIComponent"), [
                        fallback(opt(current_value, "id"), () => v("")),
                      ]),
                    ) +
                    "\">Open exact JSON artifact</a></div>",
                  )
                } else {
                  v("")
                },
              ) +
              "<div class=\"portfolio-output\"><h4>Implementation work</h4><p>" +
              string(
                if truthy(implementation) {
                  v(
                    string(invoke(esc.val, [prop(implementation, "status")])) +
                    string(
                      if truthy(prop(implementation, "blocker")) {
                        v(
                          " · " +
                          string(
                            invoke(esc.val, [prop(implementation, "blocker")]),
                          ),
                        )
                      } else {
                        v("")
                      },
                    ),
                  )
                } else {
                  v("Choose a requirement and produce its plan first.")
                },
              ) +
              "</p>" +
              string(
                if truthy(
                    then_value(
                      then_value(execution_configured, () => {
                        v(same(opt(current_value, "status"), v("produced")))
                      }),
                      () => {
                        v(
                          same(
                            opt(implementation, "status"),
                            v("awaiting_approved_handoff"),
                          ),
                        )
                      },
                    ),
                  ) {
                  v(
                    "<button id=\"portfolio-handoff\">Prepare approved MoonFlow work</button>",
                  )
                } else {
                  v("")
                },
              ) +
              string(
                if truthy(opt(implementation, "runId")) {
                  v(
                    "<p>MoonFlow run: " +
                    string(invoke(esc.val, [prop(implementation, "runId")])) +
                    " · MoonClaw session: " +
                    string(
                      invoke(esc.val, [
                        fallback(prop(implementation, "sessionId"), () => v("")),
                      ]),
                    ) +
                    " · goal: " +
                    string(
                      invoke(esc.val, [
                        fallback(prop(implementation, "goalId"), () => v("")),
                      ]),
                    ) +
                    "</p><a target=\"_blank\" rel=\"noopener\" href=\"/api/portfolio/handoff/" +
                    string(
                      invoke(global_value("encodeURIComponent"), [
                        prop(current_value, "id"),
                      ]),
                    ) +
                    "\">Open exact handoff</a>",
                  )
                } else {
                  v("")
                },
              ) +
              string(
                if truthy(opt(implementation, "resultId")) {
                  v(
                    "<p>Result: " +
                    string(invoke(esc.val, [prop(implementation, "resultId")])) +
                    " · attempt: " +
                    string(invoke(esc.val, [prop(implementation, "attemptId")])) +
                    " · digest: " +
                    string(
                      invoke(esc.val, [prop(implementation, "outputDigest")]),
                    ) +
                    "</p><ul>" +
                    string(
                      call(
                        call(
                          fallback(prop(implementation, "artifacts"), () => {
                            sequence([])
                          }),
                          "map",
                          [
                            v(fn(ref_value : V) -> V {
                              return v(
                                "<li>" +
                                string(invoke(esc.val, [ref_value])) +
                                "</li>",
                              )
                            }),
                          ],
                        ),
                        "join",
                        [v("")],
                      ),
                    ) +
                    "</ul>",
                  )
                } else {
                  v("")
                },
              ) +
              string(
                if truthy(opt(implementation, "accepted")) {
                  v(
                    "<p>Accepted by " +
                    string(
                      invoke(esc.val, [prop(implementation, "reviewerId")]),
                    ) +
                    " in review " +
                    string(invoke(esc.val, [prop(implementation, "reviewId")])) +
                    ".</p>",
                  )
                } else {
                  v("")
                },
              ) +
              "</div></section>\n      <section class=\"portfolio-activity\"><h3>Local work history</h3>" +
              string(
                if truthy(prop(recent, "length")) {
                  call(
                    call(recent, "map", [
                      v(fn(j : V) -> V {
                        return v(
                          "<p><b>" +
                          string(invoke(esc.val, [prop(j, "requirementId")])) +
                          "</b> · " +
                          string(invoke(esc.val, [prop(j, "status")])) +
                          " · " +
                          string(invoke(esc.val, [prop(j, "message")])) +
                          "</p>",
                        )
                      }),
                    ]),
                    "join",
                    [v("")],
                  )
                } else {
                  v("<p>No local work has run for this product.</p>")
                },
              ) +
              "<p>MoonClaw agent work and signed company operations are disconnected in this local host. The adapter result remains a proposal until a named review.</p></section>",
            )
          } else {
            v("<p>Product catalog unavailable.</p>")
          },
        ) +
        "</main></div></div>",
      ),
    )
    |> ignore
    let activity_note : V = call(host, "querySelector", [
      v(".portfolio-activity > p:last-child"),
    ])
    if truthy(activity_note) {
      put(
        activity_note,
        "textContent",
        v(
          "MoonClaw work requires separately approved provider and sandbox routes. Only MoonFlow receipts bound to the exact plan appear as implementation results.",
        ),
      )
      |> ignore
    }
    let implementation_panel : V = call(host, "querySelector", [
      v(".portfolio-actions > .portfolio-output:last-child"),
    ])
    if truthy(
        then_value(
          then_value(implementation_panel, () => execution_configured),
          () => v(same(opt(implementation, "status"), v("ready_for_moonflow"))),
        ),
      ) {
      let button : V = call(global_value("document"), "createElement", [
        v("button"),
      ])
      put(button, "textContent", v("Import approved work into MoonFlow"))
      |> ignore
      call(button, "addEventListener", [
        v("click"),
        v(fn() -> V {
          promise(() => {
            let attempted = wrap_async(() => {
              wait(() => {
                invoke(post, [
                  v("flow"),
                  obj([("id", prop(current_value, "id"))]),
                ])
              })
              |> ignore
              @host.checked(() => {
                notice = v(
                  "MoonFlow imported the exact work graph and prepared its attempt. No model call was made.",
                )
                notice
              })
              |> ignore
              wait(() => refresh()) |> ignore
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
                @host.checked(() => invoke(render, [])) |> ignore
              }
            }
            undef()
          })
        }),
      ])
      |> ignore
      call(implementation_panel, "append", [button]) |> ignore
    }
    if truthy(
        then_value(
          then_value(implementation_panel, () => {
            opt(implementation, "requestId")
          }),
          () => v(!truthy(prop(implementation, "invocationPrepared"))),
        ),
      ) {
      let button : V = call(global_value("document"), "createElement", [
        v("button"),
      ])
      put(button, "textContent", v("Prepare MoonClaw dispatch packet"))
      |> ignore
      call(button, "addEventListener", [
        v("click"),
        v(fn() -> V {
          promise(() => {
            let attempted = wrap_async(() => {
              wait(() => {
                invoke(post, [
                  v("invocation"),
                  obj([("id", prop(current_value, "id"))]),
                ])
              })
              |> ignore
              @host.checked(() => {
                notice = v(
                  "Exact MoonFlow attempt bound to a MoonClaw dispatch packet. No model call was made.",
                )
                notice
              })
              |> ignore
              wait(() => refresh()) |> ignore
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
                @host.checked(() => invoke(render, [])) |> ignore
              }
            }
            undef()
          })
        }),
      ])
      |> ignore
      call(implementation_panel, "append", [button]) |> ignore
    }
    if truthy(
        then_value(implementation_panel, () => {
          opt(implementation, "invocationPrepared")
        }),
      ) {
      let detail : V = call(global_value("document"), "createElement", [v("p")])
      put(
        detail,
        "textContent",
        if truthy(prop(implementation, "providerCallsForbidden")) {
          v("Dispatch packet prepared; provider calls are forbidden.")
        } else {
          v(
            "Dispatch packet prepared; provider use still requires operator submission.",
          )
        },
      )
      |> ignore
      let link : V = call(global_value("document"), "createElement", [v("a")])
      put(
        link,
        "href",
        v(
          "/api/portfolio/invocation/" +
          string(
            invoke(global_value("encodeURIComponent"), [
              prop(current_value, "id"),
            ]),
          ),
        ),
      )
      |> ignore
      put(link, "target", v("_blank")) |> ignore
      put(link, "rel", v("noopener")) |> ignore
      put(link, "textContent", v("Open exact dispatch packet")) |> ignore
      call(implementation_panel, "append", [detail, link]) |> ignore
    }
    optional_method(
      call(host, "querySelector", [v("#portfolio-query")]),
      "addEventListener",
      [
        v("change"),
        v(fn(e : V) -> V {
          ({
            query = prop(prop(e, "target"), "value")
            query
          })
          |> ignore
          invoke(render, []) |> ignore
          undef()
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("#portfolio-group")]),
      "addEventListener",
      [
        v("change"),
        v(fn(e : V) -> V {
          ({
            group_value = prop(prop(e, "target"), "value")
            group_value
          })
          |> ignore
          invoke(render, []) |> ignore
          undef()
        }),
      ],
    )
    |> ignore
    call(call(host, "querySelectorAll", [v("[data-product]")]), "forEach", [
      v(fn(button : V) -> V {
        return call(button, "addEventListener", [
          v("click"),
          v(fn() -> V {
            ({
              selected = prop(prop(button, "dataset"), "product")
              selected
            })
            |> ignore
            ({
              chosen_requirement = v("")
              chosen_requirement
            })
            |> ignore
            ({
              output = absent
              output
            })
            |> ignore
            invoke(render, []) |> ignore
            undef()
          }),
        ])
      }),
    ])
    |> ignore
    optional_method(
      call(host, "querySelector", [v("#portfolio-requirement")]),
      "addEventListener",
      [
        v("change"),
        v(fn(e : V) -> V {
          ({
            chosen_requirement = prop(prop(e, "target"), "value")
            chosen_requirement
          })
          |> ignore
          ({
            output = absent
            output
          })
          |> ignore
          invoke(render, []) |> ignore
          undef()
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("#portfolio-prd")]),
      "addEventListener",
      [
        v("click"),
        v(fn() -> V {
          let detail : V = call(global_value("document"), "querySelector", [
            v("#portfolio-prd-detail"),
          ])
          if truthy(detail) {
            put(detail, "open", v(true)) |> ignore
          }
          optional_method(
            call(global_value("document"), "getElementById", [
              v("prd-workspace"),
            ]),
            "dispatchEvent",
            [
              make(global_value("CustomEvent"), [
                v("moonproj:open-prd"),
                obj([("detail", obj([("product", prop(item, "name"))]))]),
              ]),
            ],
          )
          |> ignore
          optional_method(detail, "scrollIntoView", [
            obj([("behavior", v("smooth"))]),
          ])
          |> ignore
          undef()
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("#portfolio-plan")]),
      "addEventListener",
      [
        v("click"),
        v(fn() -> V {
          promise(() => {
            let attempted = wrap_async(() => {
              @host.checked(() => {
                error_value = v("")
                error_value
              })
              |> ignore
              @host.checked(() => {
                output = absent
                output
              })
              |> ignore
              if truthy(v(same(opt(current_value, "status"), v("produced")))) {
                ({
                  output = wait(() => {
                    call(
                      invoke(global_value("fetch"), [
                        v(
                          "/api/portfolio/artifact/" +
                          string(
                            invoke(global_value("encodeURIComponent"), [
                              prop(current_value, "id"),
                            ]),
                          ),
                        ),
                      ]),
                      "then",
                      [
                        v(fn(r : V) -> V {
                          if truthy(v(!truthy(prop(r, "ok")))) {
                            return throw_value(
                              invoke(global_value("Error"), [
                                v(
                                  "Artifact unavailable: " +
                                  string(prop(r, "status")),
                                ),
                              ]),
                            )
                          }
                          return call(r, "json", [])
                        }),
                      ],
                    )
                  })
                  output
                })
                |> ignore
              } else {
                let result_value : V = wait(() => {
                  invoke(post, [
                    v("plan"),
                    obj([
                      ("productId", selected),
                      ("requirementId", chosen_requirement),
                    ]),
                  ])
                })
                @host.checked(() => {
                  notice = if truthy(prop(result_value, "duplicate")) {
                    v("Existing attempt retained; no duplicate was created.")
                  } else {
                    v(
                      "Local MoonProj adapter started. Its produced result will appear here.",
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
              Ok(value) => if !same(value, fallthrough) { return value }
              Err(thrown) => {
                let e = thrown
                @host.checked(() => {
                  error_value = prop(e, "message")
                  error_value
                })
                |> ignore
              }
            }
            @host.checked(() => invoke(render, [])) |> ignore
            undef()
          })
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("#portfolio-cancel")]),
      "addEventListener",
      [
        v("click"),
        v(fn() -> V {
          promise(() => {
            let attempted = wrap_async(() => {
              wait(() => {
                invoke(post, [
                  v("cancel"),
                  obj([("id", prop(current_value, "id"))]),
                ])
              })
              |> ignore
              wait(() => refresh()) |> ignore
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
                @host.checked(() => invoke(render, [])) |> ignore
              }
            }
            undef()
          })
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("#portfolio-handoff")]),
      "addEventListener",
      [
        v("click"),
        v(fn() -> V {
          promise(() => {
            let attempted = wrap_async(() => {
              wait(() => {
                invoke(post, [
                  v("handoff"),
                  obj([("id", prop(current_value, "id"))]),
                ])
              })
              |> ignore
              @host.checked(() => {
                notice = v(
                  "Exact approved plan bound to a MoonFlow work graph. Provider calls and code promotion remain separate gates.",
                )
                notice
              })
              |> ignore
              wait(() => refresh()) |> ignore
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
                @host.checked(() => invoke(render, [])) |> ignore
              }
            }
            undef()
          })
        }),
      ],
    )
    |> ignore
    undef()
  })
  call(
    call(invoke(get_catalog, []), "then", [
      v(fn(value : V) -> V {
        if truthy(disposed) {
          return undef()
        }
        ({
          products = prop(value, "products")
          products
        })
        |> ignore
        invoke(render, []) |> ignore
        refresh() |> ignore
        undef()
      }),
    ]),
    "catch",
    [
      v(fn(e : V) -> V {
        ({
          error_value = prop(e, "message")
          error_value
        })
        |> ignore
        invoke(render, []) |> ignore
        undef()
      }),
    ],
  )
  |> ignore
  let mut timer : V = undef()
  timer = invoke(global_value("setInterval"), [
    v(fn() -> V {
      if truthy(v(!truthy(prop(host, "isConnected")))) {
        invoke(global_value("clearInterval"), [timer]) |> ignore
        ({
          disposed = v(true)
          disposed
        })
        |> ignore
        return undef()
      }
      if truthy(
          call(jobs, "some", [
            v(fn(j : V) -> V { return v(same(prop(j, "status"), v("running"))) }),
          ]),
        ) {
        refresh() |> ignore
      }
      undef()
    }),
    v(1800),
  ])
  return v(fn() -> V {
    ({
      disposed = v(true)
      disposed
    })
    |> ignore
    invoke(global_value("clearInterval"), [timer]) |> ignore
    undef()
  })
}

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  @host.set_thrower(prop(bindings, "throwValue"))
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
  catalog.val = v(fn() -> V {
    return {
      catalog_promise.val = fallback(catalog_promise.val, () => {
        call(
          invoke(global_value("fetch"), [v("./portfolio_catalog.json")]),
          "then",
          [
            v(fn(response : V) -> V {
              if truthy(v(!truthy(prop(response, "ok")))) {
                return throw_value(
                  invoke(global_value("Error"), [
                    v("Bundled product catalog unavailable"),
                  ]),
                )
              }
              return call(response, "json", [])
            }),
          ],
        )
      })
      catalog_promise.val
    }
  })
  if truthy(v(!same(v(type_name(global_value("document"))), v("undefined")))) {
    let mut mounted : V = absent
    let mut dispose : V = absent
    let observe : V = v(fn() -> V {
      let host : V = call(global_value("document"), "getElementById", [
        v("portfolio-home"),
      ])
      if truthy(then_value(host, () => v(!same(host, mounted)))) {
        optional_invoke(dispose, []) |> ignore
        ({
          mounted = host
          mounted
        })
        |> ignore
        ({
          dispose = mount_portfolio(host, undef())
          dispose
        })
        |> ignore
      }
      if truthy(then_value(v(!truthy(host)), () => mounted)) {
        optional_invoke(dispose, []) |> ignore
        ({
          mounted = absent
          mounted
        })
        |> ignore
        ({
          dispose = absent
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
  obj([("mountPortfolio", v(mount_portfolio))])
}
