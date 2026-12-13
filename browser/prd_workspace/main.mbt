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
  optional_lookup,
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
let k_storage_key : Ref[V] = Ref(undef())

///|
let k_headers : Ref[V] = Ref(undef())

///|
let k_products : Ref[V] = Ref(undef())

///|
let k_scopes : Ref[V] = Ref(undef())

///|
let k_assessments : Ref[V] = Ref(undef())

///|
fn parse_csv(text : V) -> V {
  let mut text = text
  if truthy(
      fallback(v(!same(v(type_name(text)), v("string"))), () => {
        v(scalar(text, "length") > 3000000.0)
      }),
    ) {
    return throw_value(
      make(global_value("Error"), [v("CSV is empty or exceeds the 3 MB limit")]),
    )
  }
  ({
    text = call(text, "replace", [
      make(global_value("RegExp"), [v("^\\uFEFF"), v("")]),
      v(""),
    ])
    text
  })
  |> ignore
  let records : V = sequence([])
  let row : V = sequence([])
  let mut value : V = v("")
  let mut quoted : V = v(false)
  let mut closed : V = v(false)
  let mut i = v(0)
  while number(i) < scalar(text, "length") {
    let c : V = lookup(text, i)
    if truthy(quoted) {
      if truthy(
          then_value(v(same(c, v("\""))), () => {
            v(same(lookup(text, combine(i, v(1))), v("\"")))
          }),
        ) {
        ({
          value = combine(value, v("\""))
          value
        })
        |> ignore
        ({
          let prior = i
          ({
            i = combine(i, v(1))
            i
          })
          |> ignore
          prior
        })
        |> ignore
      } else if truthy(v(same(c, v("\"")))) {
        ({
          quoted = v(false)
          quoted
        })
        |> ignore
        ({
          closed = v(true)
          closed
        })
        |> ignore
      } else {
        ({
          value = combine(value, c)
          value
        })
        |> ignore
      }
    } else if truthy(v(same(c, v("\"")))) {
      if truthy(fallback(v(!same(value, v(""))), () => closed)) {
        return throw_value(
          make(global_value("Error"), [
            v("Unexpected quote near character " + string(i)),
          ]),
        )
      }
      ({
        quoted = v(true)
        quoted
      })
      |> ignore
    } else if truthy(
        fallback(fallback(v(same(c, v(","))), () => v(same(c, v("\n")))), () => {
          v(same(c, v("\r")))
        }),
      ) {
      call(row, "push", [value]) |> ignore
      ({
        value = v("")
        value
      })
      |> ignore
      ({
        closed = v(false)
        closed
      })
      |> ignore
      if truthy(v(!same(c, v(",")))) {
        if truthy(
            call(row, "some", [v(fn(x : V) -> V { return v(!same(x, v(""))) })]),
          ) {
          call(records, "push", [
            sequence(
              spread([v(call(global_value("Array"), "from", [row]))]).cast(),
            ),
          ])
          |> ignore
        }
        put(row, "length", v(0)) |> ignore
        if truthy(
            then_value(v(same(c, v("\r"))), () => {
              v(same(lookup(text, combine(i, v(1))), v("\n")))
            }),
          ) {
          ({
            let prior = i
            ({
              i = combine(i, v(1))
              i
            })
            |> ignore
            prior
          })
          |> ignore
        }
      }
    } else {
      if truthy(closed) {
        return throw_value(
          make(global_value("Error"), [
            v("Unexpected text after quote near character " + string(i)),
          ]),
        )
      }
      ({
        value = combine(value, c)
        value
      })
      |> ignore
    }
    i = v(number(i) + 1.0)
  }
  if truthy(quoted) {
    return throw_value(make(global_value("Error"), [v("Unclosed CSV quote")]))
  }
  if truthy(fallback(v(!same(value, v(""))), () => prop(row, "length"))) {
    call(row, "push", [value]) |> ignore
    call(records, "push", [row]) |> ignore
  }
  if truthy(v(!truthy(prop(records, "length")))) {
    return throw_value(make(global_value("Error"), [v("CSV is empty")]))
  }
  let headers : V = call(records, "shift", [])
  if truthy(
      fallback(
        v(!same(prop(headers, "length"), prop(k_headers.val, "length"))),
        () => {
          call(headers, "some", [
            v(fn(h : V, i : V) -> V {
              return v(!same(h, lookup(k_headers.val, i)))
            }),
          ])
        },
      ),
    ) {
    return throw_value(
      make(global_value("Error"), [
        v(
          "Unexpected PRD columns; expected the 11-column OPC_OS_Requirements.csv schema",
        ),
      ]),
    )
  }
  if truthy(
      fallback(v(!truthy(prop(records, "length"))), () => {
        v(scalar(records, "length") > 2000.0)
      }),
    ) {
    return throw_value(
      make(global_value("Error"), [
        v("CSV must contain 1–2000 requirement rows"),
      ]),
    )
  }
  let ids : V = make(global_value("Set"), [])
  return call(records, "map", [
    v(fn(values : V, i : V) -> V {
      if truthy(v(!same(prop(values, "length"), prop(k_headers.val, "length")))) {
        return throw_value(
          make(global_value("Error"), [
            v(
              "Row " +
              string(combine(i, v(2))) +
              " has " +
              string(prop(values, "length")) +
              " fields; expected " +
              string(prop(k_headers.val, "length")),
            ),
          ]),
        )
      }
      let row : V = call(global_value("Object"), "fromEntries", [
        call(k_headers.val, "map", [
          v(fn(h : V, j : V) -> V {
            return sequence([h, call(lookup(values, j), "trim", [])])
          }),
        ]),
      ])
      let product : V = prop(row, "Product")
      let id : V = lookup(row, v("Requirement ID"))
      let scope : V = prop(row, "Scope")
      if truthy(v(!truthy(call(k_products.val, "includes", [product])))) {
        return throw_value(
          make(global_value("Error"), [
            v(
              "Row " +
              string(combine(i, v(2))) +
              ": unknown product " +
              string(product),
            ),
          ]),
        )
      }
      if truthy(
          v(
            !truthy(
              call(
                make(global_value("RegExp"), [
                  v(
                    "^" +
                    string(call(product, "toUpperCase", [])) +
                    "-[BRN][0-9]{2,}$",
                  ),
                ]),
                "test",
                [id],
              ),
            ),
          ),
        ) {
        return throw_value(
          make(global_value("Error"), [
            v(
              "Row " +
              string(combine(i, v(2))) +
              ": requirement ID does not match product",
            ),
          ]),
        )
      }
      if truthy(call(ids, "has", [id])) {
        return throw_value(
          make(global_value("Error"), [
            v("Duplicate requirement ID: " + string(id)),
          ]),
        )
      }
      call(ids, "add", [id]) |> ignore
      if truthy(
          fallback(
            fallback(v(!truthy(call(k_scopes.val, "has", [scope]))), () => {
              v(
                !same(
                  v(same(product, v("MoonStat"))),
                  v(same(scope, v("retirement"))),
                ),
              )
            }),
            () => {
              then_value(v(!same(scope, v("retirement"))), () => {
                v(
                  !same(
                    lookup(lookup(call(id, "split", [v("-")]), v(1)), v(0)),
                    lookup(
                      obj([
                        ("baseline", v("B")),
                        ("roadmap", v("R")),
                        ("quality", v("N")),
                      ]),
                      scope,
                    ),
                  ),
                )
              })
            },
          ),
        ) {
        return throw_value(
          make(global_value("Error"), [
            v(
              "Row " +
              string(combine(i, v(2))) +
              ": invalid scope for " +
              string(product),
            ),
          ]),
        )
      }
      if truthy(
          v(
            !truthy(
              call(sequence([v(""), v("P0"), v("P1"), v("P2")]), "includes", [
                prop(row, "Priority"),
              ]),
            ),
          ),
        ) {
        return throw_value(
          make(global_value("Error"), [
            v("Row " + string(combine(i, v(2))) + ": invalid priority"),
          ]),
        )
      }
      if truthy(
          fallback(
            v(
              !truthy(
                call(k_assessments.val, "has", [
                  lookup(row, v("Evidence assessment")),
                ]),
              ),
            ),
            () => {
              v(
                !truthy(
                  call(k_assessments.val, "has", [
                    lookup(row, v("Current assessment")),
                  ]),
                ),
              )
            },
          ),
        ) {
        return throw_value(
          make(global_value("Error"), [
            v(
              "Row " +
              string(combine(i, v(2))) +
              ": invalid imported assessment",
            ),
          ]),
        )
      }
      for
        key in entries(
          sequence([
            v("Requirement title"),
            v("Requirement statement"),
            v("Acceptance criteria"),
          ]),
        ) {
        if truthy(v(!truthy(lookup(row, key)))) {
          return throw_value(
            make(global_value("Error"), [
              v("Row " + string(combine(i, v(2))) + ": missing " + string(key)),
            ]),
          )
        }
      }
      return row
    }),
  ])
}

///|
fn empty_workspace() -> V {
  return obj([
    ("schema", v("moonproj.prd-workspace.v1")),
    ("versions", sequence([])),
    ("activeDigest", v("")),
    ("plans", obj([])),
  ])
}

///|
let k_digest : Ref[V] = Ref(undef())

///|
let k_version_label : Ref[V] = Ref(undef())

///|
let k_task_id : Ref[V] = Ref(undef())

///|
let k_plan_fields : Ref[V] = Ref(undef())

///|
let plain_object : Ref[V] = Ref(undef())

///|
let exact_keys : Ref[V] = Ref(undef())

///|
let same_rows : Ref[V] = Ref(undef())

///|
let same_plan : Ref[V] = Ref(undef())

///|
fn validate_rows(rows : V, context : V) -> V {
  if truthy(
      fallback(
        fallback(v(!truthy(call(global_value("Array"), "isArray", [rows]))), () => {
          v(scalar(rows, "length") < 1.0)
        }),
        () => v(scalar(rows, "length") > 2000.0),
      ),
    ) {
    return throw_value(
      make(global_value("Error"), [
        v(string(context) + ": expected 1–2000 requirement rows"),
      ]),
    )
  }
  let seen : V = make(global_value("Set"), [])
  for row in entries(rows) {
    if truthy(
        fallback(
          fallback(v(!truthy(invoke(plain_object.val, [row]))), () => {
            v(!truthy(invoke(exact_keys.val, [row, k_headers.val])))
          }),
          () => {
            v(
              !truthy(
                call(k_headers.val, "every", [
                  v(fn(key : V) -> V {
                    return then_value(
                      v(same(v(type_name(lookup(row, key))), v("string"))),
                      () => v(scalar(lookup(row, key), "length") <= 50000.0),
                    )
                  }),
                ]),
              ),
            )
          },
        ),
      ) {
      return throw_value(
        make(global_value("Error"), [
          v(string(context) + ": invalid requirement fields"),
        ]),
      )
    }
    let product : V = prop(row, "Product")
    let id : V = lookup(row, v("Requirement ID"))
    let scope : V = prop(row, "Scope")
    if truthy(
        fallback(
          fallback(v(!truthy(call(k_products.val, "includes", [product]))), () => {
            v(
              !truthy(
                call(
                  make(global_value("RegExp"), [
                    v(
                      "^" +
                      string(call(product, "toUpperCase", [])) +
                      "-[BRN][0-9]{2,}$",
                    ),
                  ]),
                  "test",
                  [id],
                ),
              ),
            )
          }),
          () => call(seen, "has", [id]),
        ),
      ) {
      return throw_value(
        make(global_value("Error"), [
          v(
            string(context) +
            ": invalid or duplicate requirement ID " +
            string(id),
          ),
        ]),
      )
    }
    call(seen, "add", [id]) |> ignore
    if truthy(
        fallback(
          fallback(v(!truthy(call(k_scopes.val, "has", [scope]))), () => {
            v(
              !same(
                v(same(product, v("MoonStat"))),
                v(same(scope, v("retirement"))),
              ),
            )
          }),
          () => {
            then_value(v(!same(scope, v("retirement"))), () => {
              v(
                !same(
                  lookup(lookup(call(id, "split", [v("-")]), v(1)), v(0)),
                  lookup(
                    obj([
                      ("baseline", v("B")),
                      ("roadmap", v("R")),
                      ("quality", v("N")),
                    ]),
                    scope,
                  ),
                ),
              )
            })
          },
        ),
      ) {
      return throw_value(
        make(global_value("Error"), [
          v(string(context) + ": invalid requirement scope " + string(id)),
        ]),
      )
    }
    if truthy(
        fallback(
          fallback(
            v(
              !truthy(
                call(sequence([v(""), v("P0"), v("P1"), v("P2")]), "includes", [
                  prop(row, "Priority"),
                ]),
              ),
            ),
            () => {
              v(
                !truthy(
                  call(k_assessments.val, "has", [
                    lookup(row, v("Evidence assessment")),
                  ]),
                ),
              )
            },
          ),
          () => {
            v(
              !truthy(
                call(k_assessments.val, "has", [
                  lookup(row, v("Current assessment")),
                ]),
              ),
            )
          },
        ),
      ) {
      return throw_value(
        make(global_value("Error"), [
          v(string(context) + ": invalid source assessment " + string(id)),
        ]),
      )
    }
    for
      key in entries(
        sequence([
          v("Requirement title"),
          v("Requirement statement"),
          v("Acceptance criteria"),
        ]),
      ) {
      if truthy(v(!truthy(call(lookup(row, key), "trim", [])))) {
        return throw_value(
          make(global_value("Error"), [
            v(
              string(context) +
              ": missing " +
              string(key) +
              " for " +
              string(id),
            ),
          ]),
        )
      }
    }
  }
  undef()
}

///|
fn validate_workspace(store : V) -> V {
  if truthy(
      fallback(
        fallback(v(!truthy(invoke(plain_object.val, [store]))), () => {
          v(
            !truthy(
              invoke(exact_keys.val, [
                store,
                sequence([
                  v("schema"),
                  v("versions"),
                  v("activeDigest"),
                  v("plans"),
                ]),
              ]),
            ),
          )
        }),
        () => v(!same(prop(store, "schema"), v("moonproj.prd-workspace.v1"))),
      ),
    ) {
    return throw_value(
      make(global_value("Error"), [
        v("Unknown PRD workspace schema or extra root fields"),
      ]),
    )
  }
  if truthy(
      fallback(
        fallback(
          fallback(
            v(
              !truthy(
                call(global_value("Array"), "isArray", [prop(store, "versions")]),
              ),
            ),
            () => v(scalar(prop(store, "versions"), "length") > 100.0),
          ),
          () => v(!same(v(type_name(prop(store, "activeDigest"))), v("string"))),
        ),
        () => v(!truthy(invoke(plain_object.val, [prop(store, "plans")]))),
      ),
    ) {
    return throw_value(
      make(global_value("Error"), [v("Malformed PRD version history or plans")]),
    )
  }
  let digests : V = make(global_value("Set"), [])
  let labels : V = make(global_value("Set"), [])
  let mut prior : V = sequence([])
  for element_6515 in entries(call(prop(store, "versions"), "entries", [])) {
    let group_6515 : V = element_6515
    let index : V = opt(group_6515, "0")
    let version : V = opt(group_6515, "1")
    if truthy(
        fallback(
          fallback(
            fallback(v(!truthy(invoke(plain_object.val, [version]))), () => {
              v(
                !truthy(
                  call(sequence([v(5), v(6)]), "includes", [
                    prop(
                      call(global_value("Object"), "keys", [version]),
                      "length",
                    ),
                  ]),
                ),
              )
            }),
            () => {
              v(
                !truthy(
                  call(
                    sequence([
                      v("digest"),
                      v("label"),
                      v("importedAt"),
                      v("touched"),
                      v("rows"),
                    ]),
                    "every",
                    [
                      v(fn(key : V) -> V {
                        return call(global_value("Object"), "hasOwn", [
                          version, key,
                        ])
                      }),
                    ],
                  ),
                ),
              )
            },
          ),
          () => {
            then_value(
              v(
                same(
                  prop(
                    call(global_value("Object"), "keys", [version]),
                    "length",
                  ),
                  v(6),
                ),
              ),
              () => {
                v(
                  !truthy(
                    call(global_value("Object"), "hasOwn", [
                      version,
                      v("sourceName"),
                    ]),
                  ),
                )
              },
            )
          },
        ),
      ) {
      return throw_value(
        make(global_value("Error"), [
          v(
            "Version " +
            string(combine(index, v(1))) +
            ": malformed provenance fields",
          ),
        ]),
      )
    }
    if truthy(
        fallback(
          fallback(
            fallback(
              v(!truthy(call(k_digest.val, "test", [prop(version, "digest")]))),
              () => call(digests, "has", [prop(version, "digest")]),
            ),
            () => {
              v(
                !truthy(
                  call(k_version_label.val, "test", [prop(version, "label")]),
                ),
              )
            },
          ),
          () => call(labels, "has", [prop(version, "label")]),
        ),
      ) {
      return throw_value(
        make(global_value("Error"), [
          v(
            "Version " +
            string(combine(index, v(1))) +
            ": duplicate or invalid digest/label",
          ),
        ]),
      )
    }
    if truthy(
        fallback(
          fallback(
            v(!same(v(type_name(prop(version, "importedAt"))), v("string"))),
            () => {
              v(
                !truthy(
                  call(
                    make(global_value("RegExp"), [
                      v(
                        "^\\d{4}-\\d\\d-\\d\\dT\\d\\d:\\d\\d:\\d\\d(?:\\.\\d+)?Z$",
                      ),
                      v(""),
                    ]),
                    "test",
                    [prop(version, "importedAt")],
                  ),
                ),
              )
            },
          ),
          () => {
            v(
              !truthy(
                call(global_value("Number"), "isFinite", [
                  call(global_value("Date"), "parse", [
                    prop(version, "importedAt"),
                  ]),
                ]),
              ),
            )
          },
        ),
      ) {
      return throw_value(
        make(global_value("Error"), [
          v("Version " + string(combine(index, v(1))) + ": invalid import time"),
        ]),
      )
    }
    if truthy(
        then_value(v(!same(prop(version, "sourceName"), undef())), () => {
          fallback(
            v(!same(v(type_name(prop(version, "sourceName"))), v("string"))),
            () => v(scalar(prop(version, "sourceName"), "length") > 200.0),
          )
        }),
      ) {
      return throw_value(
        make(global_value("Error"), [
          v(
            "Version " +
            string(combine(index, v(1))) +
            ": invalid source filename",
          ),
        ]),
      )
    }
    if truthy(
        fallback(
          fallback(
            fallback(
              v(
                !truthy(
                  call(global_value("Array"), "isArray", [
                    prop(version, "touched"),
                  ]),
                ),
              ),
              () => v(!truthy(prop(prop(version, "touched"), "length"))),
            ),
            () => {
              v(
                !same(
                  prop(
                    make(global_value("Set"), [prop(version, "touched")]),
                    "size",
                  ),
                  prop(prop(version, "touched"), "length"),
                ),
              )
            },
          ),
          () => {
            v(
              !truthy(
                call(prop(version, "touched"), "every", [
                  v(fn(product : V) -> V {
                    return call(k_products.val, "includes", [product])
                  }),
                ]),
              ),
            )
          },
        ),
      ) {
      return throw_value(
        make(global_value("Error"), [
          v(
            "Version " +
            string(combine(index, v(1))) +
            ": invalid touched products",
          ),
        ]),
      )
    }
    validate_rows(
      prop(version, "rows"),
      v("Version " + string(combine(index, v(1)))),
    )
    |> ignore
    let touched : V = make(global_value("Set"), [prop(version, "touched")])
    let current_value : V = make(global_value("Map"), [
      call(prop(version, "rows"), "map", [
        v(fn(row : V) -> V {
          return sequence([lookup(row, v("Requirement ID")), row])
        }),
      ]),
    ])
    for row in entries(prior) {
      let next : V = call(current_value, "get", [
        lookup(row, v("Requirement ID")),
      ])
      if truthy(
          fallback(
            fallback(v(!truthy(next)), () => {
              v(!same(prop(next, "Product"), prop(row, "Product")))
            }),
            () => {
              then_value(
                v(!truthy(call(touched, "has", [prop(row, "Product")]))),
                () => v(!same(row_fingerprint(next), row_fingerprint(row))),
              )
            },
          ),
        ) {
        return throw_value(
          make(global_value("Error"), [
            v(
              "Version " +
              string(combine(index, v(1))) +
              ": removed or changed an untouched requirement " +
              string(lookup(row, v("Requirement ID"))),
            ),
          ]),
        )
      }
    }
    for row in entries(prop(version, "rows")) {
      if truthy(
          then_value(
            v(
              !truthy(
                call(prior, "some", [
                  v(fn(old : V) -> V {
                    return v(
                      same(
                        lookup(old, v("Requirement ID")),
                        lookup(row, v("Requirement ID")),
                      ),
                    )
                  }),
                ]),
              ),
            ),
            () => v(!truthy(call(touched, "has", [prop(row, "Product")]))),
          ),
        ) {
        return throw_value(
          make(global_value("Error"), [
            v(
              "Version " +
              string(combine(index, v(1))) +
              ": new row without touched product " +
              string(lookup(row, v("Requirement ID"))),
            ),
          ]),
        )
      }
    }
    ({
      prior = prop(version, "rows")
      prior
    })
    |> ignore
    call(digests, "add", [prop(version, "digest")]) |> ignore
    call(labels, "add", [prop(version, "label")]) |> ignore
  }
  if truthy(
      fallback(
        then_value(v(same(prop(prop(store, "versions"), "length"), v(0))), () => {
          v(!same(prop(store, "activeDigest"), v("")))
        }),
        () => {
          then_value(v(scalar(prop(store, "versions"), "length") > 0.0), () => {
            v(!truthy(call(digests, "has", [prop(store, "activeDigest")])))
          })
        },
      ),
    ) {
    return throw_value(
      make(global_value("Error"), [
        v("Active PRD version is absent from history"),
      ]),
    )
  }
  let latest_ids : V = make(global_value("Set"), [
    call(prior, "map", [
      v(fn(row : V) -> V { return lookup(row, v("Requirement ID")) }),
    ]),
  ])
  for
    element_8900 in entries(
      call(global_value("Object"), "entries", [prop(store, "plans")]),
    ) {
    let group_8900 : V = element_8900
    let id : V = opt(group_8900, "0")
    let plan : V = opt(group_8900, "1")
    if truthy(
        fallback(
          fallback(v(!truthy(call(latest_ids, "has", [id]))), () => {
            v(!truthy(invoke(plain_object.val, [plan])))
          }),
          () => v(!truthy(invoke(exact_keys.val, [plan, k_plan_fields.val]))),
        ),
      ) {
      return throw_value(
        make(global_value("Error"), [v("Invalid plan for " + string(id))]),
      )
    }
    for key in entries(k_plan_fields.val) {
      if truthy(v(!same(v(type_name(lookup(plan, key))), v("string")))) {
        return throw_value(
          make(global_value("Error"), [
            v("Invalid " + string(key) + " for " + string(id)),
          ]),
        )
      }
    }
    if truthy(
        fallback(
          fallback(
            fallback(
              fallback(v(scalar(prop(plan, "owner"), "length") > 120.0), () => {
                v(scalar(prop(plan, "plannedWork"), "length") > 2000.0)
              }),
              () => v(scalar(prop(plan, "proposedEvidence"), "length") > 2000.0),
            ),
            () => {
              v(
                !truthy(
                  call(
                    sequence([v(""), v("P0"), v("P1"), v("P2")]),
                    "includes",
                    [prop(plan, "priority")],
                  ),
                ),
              )
            },
          ),
          () => {
            then_value(prop(plan, "taskRef"), () => {
              v(!truthy(call(k_task_id.val, "test", [prop(plan, "taskRef")])))
            })
          },
        ),
      ) {
      return throw_value(
        make(global_value("Error"), [
          v("Invalid plan content for " + string(id)),
        ]),
      )
    }
    if truthy(
        v(
          !truthy(
            call(prop(store, "versions"), "some", [
              v(fn(version : V) -> V {
                return call(prop(version, "rows"), "some", [
                  v(fn(row : V) -> V {
                    return then_value(
                      v(same(lookup(row, v("Requirement ID")), id)),
                      () => {
                        v(
                          same(
                            row_fingerprint(row),
                            prop(plan, "sourceFingerprint"),
                          ),
                        )
                      },
                    )
                  }),
                ])
              }),
            ]),
          ),
        ),
      ) {
      return throw_value(
        make(global_value("Error"), [
          v("Plan " + string(id) + " has no matching source requirement"),
        ]),
      )
    }
  }
  return store
}

///|
fn valid_workspace(store : V) -> V {
  let attempted = wrap_exception(() => {
    validate_workspace(store) |> ignore
    return v(true)
  })
  match attempted {
    Ok(value) => return value
    Err(thrown) => {
      ignore(thrown)
      return v(false)
    }
  }
}

///|
fn active_version(store : V) -> V {
  return fallback(
    fallback(
      call(prop(store, "versions"), "find", [
        v(fn(v_value : V) -> V {
          return v(same(prop(v_value, "digest"), prop(store, "activeDigest")))
        }),
      ]),
      () => call(prop(store, "versions"), "at", [v(-1.0)]),
    ),
    () => absent,
  )
}

///|
fn latest_version(store : V) -> V {
  return fallback(call(prop(store, "versions"), "at", [v(-1.0)]), () => absent)
}

///|
fn row_fingerprint(row : V) -> V {
  return call(global_value("JSON"), "stringify", [
    call(k_headers.val, "map", [v(fn(h : V) -> V { return lookup(row, h) })]),
  ])
}

///|
fn preview_import(store : V, rows : V, digest : V, label : V, arg_4 : V) -> V {
  let mut label = label
  let source_name : V = default_value(arg_4, () => v(""))
  if truthy(v(!truthy(valid_workspace(store)))) {
    return throw_value(
      make(global_value("Error"), [
        v(
          "Stored workspace schema is invalid; export/recover it before importing",
        ),
      ]),
    )
  }
  ({
    label = call(label, "trim", [])
    label
  })
  |> ignore
  if truthy(v(!truthy(call(k_version_label.val, "test", [label])))) {
    return throw_value(
      make(global_value("Error"), [
        v(
          "Enter a version label (1–80 letters, digits, spaces, dots, hyphens or underscores)",
        ),
      ]),
    )
  }
  if truthy(
      call(prop(store, "versions"), "some", [
        v(fn(v_value : V) -> V {
          return v(same(prop(v_value, "digest"), digest))
        }),
      ]),
    ) {
    return obj([
      ("duplicate", v(true)),
      ("digest", digest),
      ("label", label),
      ("sourceName", source_name),
      ("rows", rows),
      ("added", v(0)),
      ("changed", v(0)),
      ("touched", sequence([])),
    ])
  }
  let old : V = fallback(opt(latest_version(store), "rows"), () => sequence([]))
  let old_by_id : V = make(global_value("Map"), [
    call(old, "map", [
      v(fn(r : V) -> V { return sequence([lookup(r, v("Requirement ID")), r]) }),
    ]),
  ])
  let touched : V = call(
    sequence(
      spread([
        v(
          call(global_value("Array"), "from", [
            make(global_value("Set"), [
              call(rows, "map", [
                v(fn(r : V) -> V { return prop(r, "Product") }),
              ]),
            ]),
          ]),
        ),
      ]).cast(),
    ),
    "sort",
    [],
  )
  let new_by_id : V = make(global_value("Map"), [
    call(rows, "map", [
      v(fn(r : V) -> V { return sequence([lookup(r, v("Requirement ID")), r]) }),
    ]),
  ])
  for prior in entries(old) {
    if truthy(
        then_value(call(touched, "includes", [prop(prior, "Product")]), () => {
          v(
            !truthy(
              call(new_by_id, "has", [lookup(prior, v("Requirement ID"))]),
            ),
          )
        }),
      ) {
      return throw_value(
        make(global_value("Error"), [
          v(
            "Version conflict: " +
            string(lookup(prior, v("Requirement ID"))) +
            " would disappear. Import an additive update or reconcile IDs explicitly.",
          ),
        ]),
      )
    }
  }
  let added : V = prop(
    call(rows, "filter", [
      v(fn(r : V) -> V {
        return v(
          !truthy(call(old_by_id, "has", [lookup(r, v("Requirement ID"))])),
        )
      }),
    ]),
    "length",
  )
  let changed : V = prop(
    call(rows, "filter", [
      v(fn(r : V) -> V {
        return then_value(
          call(old_by_id, "has", [lookup(r, v("Requirement ID"))]),
          () => {
            v(
              !same(
                row_fingerprint(
                  call(old_by_id, "get", [lookup(r, v("Requirement ID"))]),
                ),
                row_fingerprint(r),
              ),
            )
          },
        )
      }),
    ]),
    "length",
  )
  if truthy(
      then_value(then_value(prop(old, "length"), () => v(same(added, v(0)))), () => {
        v(same(changed, v(0)))
      }),
    ) {
    return obj([
      ("duplicate", v(true)),
      ("digest", digest),
      ("label", label),
      ("sourceName", source_name),
      ("rows", rows),
      ("added", added),
      ("changed", changed),
      ("touched", touched),
    ])
  }
  if truthy(
      call(prop(store, "versions"), "some", [
        v(fn(v_value : V) -> V { return v(same(prop(v_value, "label"), label)) }),
      ]),
    ) {
    return throw_value(
      make(global_value("Error"), [
        v(
          "Version label “" +
          string(label) +
          "” already exists with different content",
        ),
      ]),
    )
  }
  let merged : V = call(
    sequence(
      spread([
        v(
          call(global_value("Array"), "from", [
            call(old, "filter", [
              v(fn(r : V) -> V {
                return v(
                  !truthy(call(touched, "includes", [prop(r, "Product")])),
                )
              }),
            ]),
          ]),
        ),
        v(call(global_value("Array"), "from", [rows])),
      ]).cast(),
    ),
    "sort",
    [
      v(fn(a : V, b : V) -> V {
        return fallback(
          call(prop(a, "Product"), "localeCompare", [prop(b, "Product")]),
          () => {
            call(lookup(a, v("Requirement ID")), "localeCompare", [
              lookup(b, v("Requirement ID")),
            ])
          },
        )
      }),
    ],
  )
  return obj([
    ("duplicate", v(false)),
    ("digest", digest),
    ("label", label),
    ("sourceName", call(source_name, "slice", [v(0), v(200)])),
    ("rows", merged),
    ("added", added),
    ("changed", changed),
    ("touched", touched),
  ])
}

///|
fn commit_import(store : V, preview : V, imported_at : V) -> V {
  if truthy(prop(preview, "duplicate")) {
    return store
  }
  return merge([
    obj([]),
    store,
    obj([
      (
        "versions",
        sequence(
          spread([
            v(call(global_value("Array"), "from", [prop(store, "versions")])),
            sequence([
              obj([
                ("digest", prop(preview, "digest")),
                ("label", prop(preview, "label")),
                ("importedAt", imported_at),
                ("sourceName", prop(preview, "sourceName")),
                ("touched", prop(preview, "touched")),
                ("rows", prop(preview, "rows")),
              ]),
            ]),
          ]).cast(),
        ),
      ),
      ("activeDigest", prop(preview, "digest")),
    ]),
  ])
}

///|
fn save_plan(store : V, id : V, plan : V) -> V {
  let row : V = optional_method(opt(latest_version(store), "rows"), "find", [
    v(fn(r : V) -> V { return v(same(lookup(r, v("Requirement ID")), id)) }),
  ])
  if truthy(v(!truthy(row))) {
    return throw_value(
      make(global_value("Error"), [
        v("Requirement is absent from the latest PRD version"),
      ]),
    )
  }
  let next : V = obj([
    (
      "owner",
      call(
        call(
          invoke(global_value("String"), [
            fallback(prop(plan, "owner"), () => v("")),
          ]),
          "trim",
          [],
        ),
        "slice",
        [v(0), v(120)],
      ),
    ),
    (
      "priority",
      call(
        invoke(global_value("String"), [
          fallback(prop(plan, "priority"), () => v("")),
        ]),
        "trim",
        [],
      ),
    ),
    (
      "plannedWork",
      call(
        call(
          invoke(global_value("String"), [
            fallback(prop(plan, "plannedWork"), () => v("")),
          ]),
          "trim",
          [],
        ),
        "slice",
        [v(0), v(2000)],
      ),
    ),
    (
      "taskRef",
      call(
        call(
          invoke(global_value("String"), [
            fallback(prop(plan, "taskRef"), () => v("")),
          ]),
          "trim",
          [],
        ),
        "slice",
        [v(0), v(160)],
      ),
    ),
    (
      "proposedEvidence",
      call(
        call(
          invoke(global_value("String"), [
            fallback(prop(plan, "proposedEvidence"), () => v("")),
          ]),
          "trim",
          [],
        ),
        "slice",
        [v(0), v(2000)],
      ),
    ),
    ("sourceFingerprint", row_fingerprint(row)),
  ])
  if truthy(
      v(
        !truthy(
          call(sequence([v(""), v("P0"), v("P1"), v("P2")]), "includes", [
            prop(next, "priority"),
          ]),
        ),
      ),
    ) {
    return throw_value(
      make(global_value("Error"), [v("Invalid priority override")]),
    )
  }
  if truthy(
      then_value(prop(next, "taskRef"), () => {
        v(!truthy(call(k_task_id.val, "test", [prop(next, "taskRef")])))
      }),
    ) {
    return throw_value(
      make(global_value("Error"), [
        v(
          "Formal task reference must be an OPC-TASK identifier, never a URL or credential",
        ),
      ]),
    )
  }
  return merge([
    obj([]),
    store,
    obj([
      (
        "plans",
        merge([obj([]), prop(store, "plans"), obj([(string(id), next)])]),
      ),
    ]),
  ])
}

///|
fn totals(rows : V) -> V {
  return obj([
    ("rows", prop(rows, "length")),
    (
      "products",
      prop(
        make(global_value("Set"), [
          call(rows, "map", [v(fn(r : V) -> V { return prop(r, "Product") })]),
        ]),
        "size",
      ),
    ),
    (
      "baseline",
      prop(
        call(rows, "filter", [
          v(fn(r : V) -> V { return v(same(prop(r, "Scope"), v("baseline"))) }),
        ]),
        "length",
      ),
    ),
    (
      "roadmap",
      prop(
        call(rows, "filter", [
          v(fn(r : V) -> V { return v(same(prop(r, "Scope"), v("roadmap"))) }),
        ]),
        "length",
      ),
    ),
    (
      "quality",
      prop(
        call(rows, "filter", [
          v(fn(r : V) -> V { return v(same(prop(r, "Scope"), v("quality"))) }),
        ]),
        "length",
      ),
    ),
    (
      "retirement",
      prop(
        call(rows, "filter", [
          v(fn(r : V) -> V { return v(same(prop(r, "Scope"), v("retirement"))) }),
        ]),
        "length",
      ),
    ),
  ])
}

///|
let escape_html : Ref[V] = Ref(undef())

///|
let selector : Ref[V] = Ref(undef())

///|
fn sha256(text : V) -> V {
  promise(() => {
    let bytes : V = @host.checked(() => {
      call(make(global_value("TextEncoder"), []), "encode", [text])
    })
    let hash : V = wait(() => {
      call(prop(global_value("crypto"), "subtle"), "digest", [
        v("SHA-256"),
        bytes,
      ])
    })
    return @host.checked(() => {
      call(
        call(
          sequence(
            spread([
              v(
                call(global_value("Array"), "from", [
                  make(global_value("Uint8Array"), [hash]),
                ]),
              ),
            ]).cast(),
          ),
          "map",
          [
            v(fn(x : V) -> V {
              return call(call(x, "toString", [v(16)]), "padStart", [
                v(2),
                v("0"),
              ])
            }),
          ],
        ),
        "join",
        [v("")],
      )
    })
  })
}

///|
fn create_backup(store : V, arg_1 : V) -> V {
  promise(() => {
    let exported_at : V = default_value(arg_1, () => {
      call(make(global_value("Date"), []), "toISOString", [])
    })
    @host.checked(() => validate_workspace(store)) |> ignore
    let digest : V = wait(() => {
      sha256(call(global_value("JSON"), "stringify", [store]))
    })
    return @host.checked(() => {
      call(global_value("JSON"), "stringify", [
        obj([
          ("schema", v("moonproj.prd-backup.v1")),
          ("exportedAt", exported_at),
          ("digest", digest),
          ("workspace", store),
        ]),
        absent,
        v(2),
      ])
    })
  })
}

///|
fn parse_backup(text : V) -> V {
  promise(() => {
    if truthy(
        fallback(v(!same(v(type_name(text)), v("string"))), () => {
          v(scalar(text, "length") > 12000000.0)
        }),
      ) {
      return @host.reject(
        make(global_value("Error"), [v("JSON backup exceeds the 12 MB limit")]),
      )
    }
    let mut payload : V = undef()
    let attempted = wrap_async(() => {
      @host.checked(() => {
        payload = call(global_value("JSON"), "parse", [text])
        payload
      })
      |> ignore
      fallthrough
    })
    match attempted {
      Ok(value) => if !same(value, fallthrough) { return value }
      Err(thrown) => {
        ignore(thrown)
        return @host.reject(
          make(global_value("Error"), [v("JSON backup cannot be parsed")]),
        )
      }
    }
    if truthy(
        @host.checked(() => {
          then_value(invoke(plain_object.val, [payload]), () => {
            v(same(prop(payload, "schema"), v("moonproj.prd-workspace.v1")))
          })
        }),
      ) {
      return obj([
        ("workspace", validate_workspace(payload)),
        ("integrity", v("legacy-unchecked")),
      ])
    }
    if truthy(
        @host.checked(() => {
          fallback(
            fallback(
              fallback(
                fallback(v(!truthy(invoke(plain_object.val, [payload]))), () => {
                  v(
                    !truthy(
                      invoke(exact_keys.val, [
                        payload,
                        sequence([
                          v("schema"),
                          v("exportedAt"),
                          v("digest"),
                          v("workspace"),
                        ]),
                      ]),
                    ),
                  )
                }),
                () => {
                  v(!same(prop(payload, "schema"), v("moonproj.prd-backup.v1")))
                },
              ),
              () => {
                v(
                  !truthy(call(k_digest.val, "test", [prop(payload, "digest")])),
                )
              },
            ),
            () => {
              v(!same(v(type_name(prop(payload, "exportedAt"))), v("string")))
            },
          )
        }),
      ) {
      return @host.reject(
        make(global_value("Error"), [
          v("Unknown or malformed PRD backup envelope"),
        ]),
      )
    }
    if truthy(
        v(
          !same(
            wait(() => {
              sha256(
                call(global_value("JSON"), "stringify", [
                  prop(payload, "workspace"),
                ]),
              )
            }),
            prop(payload, "digest"),
          ),
        ),
      ) {
      return @host.reject(
        make(global_value("Error"), [
          v("Backup checksum mismatch; no local data changed"),
        ]),
      )
    }
    return obj([
      ("workspace", validate_workspace(prop(payload, "workspace"))),
      ("integrity", v("checksum-matched")),
    ])
  })
}

///|
fn same_version(a : V, b : V) -> V {
  return then_value(
    then_value(
      then_value(
        then_value(
          then_value(v(same(prop(a, "digest"), prop(b, "digest"))), () => {
            v(same(prop(a, "label"), prop(b, "label")))
          }),
          () => v(same(prop(a, "importedAt"), prop(b, "importedAt"))),
        ),
        () => {
          v(
            same(
              fallback(prop(a, "sourceName"), () => v("")),
              fallback(prop(b, "sourceName"), () => v("")),
            ),
          )
        },
      ),
      () => {
        v(
          same(
            call(global_value("JSON"), "stringify", [prop(a, "touched")]),
            call(global_value("JSON"), "stringify", [prop(b, "touched")]),
          ),
        )
      },
    ),
    () => invoke(same_rows.val, [prop(a, "rows"), prop(b, "rows")]),
  )
}

///|
fn preview_restore(local_value : V, incoming : V) -> V {
  validate_workspace(local_value) |> ignore
  validate_workspace(incoming) |> ignore
  let shared : V = call(global_value("Math"), "min", [
    prop(prop(local_value, "versions"), "length"),
    prop(prop(incoming, "versions"), "length"),
  ])
  for i = v(0); truthy(v(number(i) < number(shared))); i = v(number(i) + 1.0) {
    if truthy(
        v(
          !truthy(
            same_version(
              lookup(prop(local_value, "versions"), i),
              lookup(prop(incoming, "versions"), i),
            ),
          ),
        ),
      ) {
      return throw_value(
        make(global_value("Error"), [
          v(
            "Version history diverges at " +
            string(combine(i, v(1))) +
            "; neither history was overwritten",
          ),
        ]),
      )
    }
  }
  let versions : V = if truthy(
      v(
        scalar(prop(local_value, "versions"), "length") <
        scalar(prop(incoming, "versions"), "length"),
      ),
    ) {
    prop(incoming, "versions")
  } else {
    prop(local_value, "versions")
  }
  let plans : V = merge([
    obj([]),
    prop(incoming, "plans"),
    obj([]),
    prop(local_value, "plans"),
    obj([]),
  ])
  let conflicts : V = call(
    call(global_value("Object"), "keys", [prop(incoming, "plans")]),
    "filter",
    [
      v(fn(id : V) -> V {
        return then_value(lookup(prop(local_value, "plans"), id), () => {
          v(
            !truthy(
              invoke(same_plan.val, [
                lookup(prop(local_value, "plans"), id),
                lookup(prop(incoming, "plans"), id),
              ]),
            ),
          )
        })
      }),
    ],
  )
  let added_plans : V = prop(
    call(
      call(global_value("Object"), "keys", [prop(incoming, "plans")]),
      "filter",
      [
        v(fn(id : V) -> V {
          return v(!truthy(lookup(prop(local_value, "plans"), id)))
        }),
      ],
    ),
    "length",
  )
  let added_versions : V = call(global_value("Math"), "max", [
    v(0),
    v(
      scalar(prop(incoming, "versions"), "length") -
      scalar(prop(local_value, "versions"), "length"),
    ),
  ])
  let candidate : V = obj([
    ("schema", prop(local_value, "schema")),
    ("versions", versions),
    (
      "activeDigest",
      if truthy(prop(prop(local_value, "versions"), "length")) {
        if truthy(added_versions) {
          prop(call(versions, "at", [v(-1.0)]), "digest")
        } else {
          prop(local_value, "activeDigest")
        }
      } else {
        prop(incoming, "activeDigest")
      },
    ),
    ("plans", plans),
  ])
  validate_workspace(candidate) |> ignore
  return obj([
    ("candidate", candidate),
    ("addedVersions", added_versions),
    ("addedPlans", added_plans),
    ("conflicts", conflicts),
    (
      "noop",
      then_value(
        then_value(v(!truthy(added_versions)), () => v(!truthy(added_plans))),
        () => v(!truthy(prop(conflicts, "length"))),
      ),
    ),
  ])
}

///|
fn commit_restore(preview : V, arg_1 : V) -> V {
  let keep_local_conflicts : V = default_value(arg_1, () => v(false))
  if truthy(
      then_value(prop(prop(preview, "conflicts"), "length"), () => {
        v(!truthy(keep_local_conflicts))
      }),
    ) {
    return throw_value(
      make(global_value("Error"), [
        v("Choose explicitly to keep current local plans for every conflict"),
      ]),
    )
  }
  return prop(preview, "candidate")
}

///|
fn persist_workspace(storage : V, next : V) -> V {
  validate_workspace(next) |> ignore
  call(storage, "setItem", [
    k_storage_key.val,
    call(global_value("JSON"), "stringify", [next]),
  ])
  |> ignore
  return next
}

///|
fn download(text : V, filename : V) -> V {
  let url : V = call(global_value("URL"), "createObjectURL", [
    make(global_value("Blob"), [
      sequence([text]),
      obj([("type", v("application/json;charset=utf-8"))]),
    ]),
  ])
  let link : V = call(global_value("document"), "createElement", [v("a")])
  put(link, "href", url) |> ignore
  put(link, "download", filename) |> ignore
  call(prop(global_value("document"), "body"), "append", [link]) |> ignore
  call(link, "click", []) |> ignore
  call(link, "remove", []) |> ignore
  invoke(global_value("setTimeout"), [
    v(fn() -> V { return call(global_value("URL"), "revokeObjectURL", [url]) }),
    v(10000),
  ])
  |> ignore
  undef()
}

///|
let view_session : Ref[V] = Ref(undef())

///|
fn mount_workspace(host : V, arg_1 : V) -> V {
  let storage : V = default_value(arg_1, () => global_value("localStorage"))
  let mut store : V = undef()
  let mut error_value : V = v("")
  let mut notice : V = v("")
  let mut pending : V = absent
  let mut restore_pending : V = absent
  let mut recovery_acknowledged : V = v(false)
  let group_17821 : V = view_session.val
  let mut product : V = prop(group_17821, "product")
  let mut scope : V = prop(group_17821, "scope")
  let mut query : V = prop(group_17821, "query")
  let mut selected : V = prop(group_17821, "selected")
  let attempted = wrap_exception(() => {
    let raw_value : V = call(storage, "getItem", [k_storage_key.val])
    ({
      store = if truthy(raw_value) {
        validate_workspace(call(global_value("JSON"), "parse", [raw_value]))
      } else {
        empty_workspace()
      }
      store
    })
    |> ignore
    fallthrough
  })
  match attempted {
    Ok(value) => if !same(value, fallthrough) { return value }
    Err(thrown) => {
      let e = thrown
      ({
        store = absent
        store
      })
      |> ignore
      ({
        error_value = v(
          "Cannot open stored workspace: " + string(prop(e, "message")),
        )
        error_value
      })
      |> ignore
    }
  }
  fn save(next : V) -> V {
    ({
      store = persist_workspace(storage, next)
      store
    })
    |> ignore
    undef()
  }
  fn remember_view() -> V {
    call(global_value("Object"), "assign", [
      view_session.val,
      obj([
        ("product", product),
        ("scope", scope),
        ("query", query),
        ("selected", selected),
      ]),
    ])
    |> ignore
    undef()
  }
  fn plan_input() -> V {
    return obj([
      ("owner", prop(call(host, "querySelector", [v("#prd-owner")]), "value")),
      (
        "priority",
        prop(call(host, "querySelector", [v("#prd-priority")]), "value"),
      ),
      (
        "plannedWork",
        prop(call(host, "querySelector", [v("#prd-work")]), "value"),
      ),
      ("taskRef", prop(call(host, "querySelector", [v("#prd-task")]), "value")),
      (
        "proposedEvidence",
        prop(call(host, "querySelector", [v("#prd-evidence")]), "value"),
      ),
    ])
  }
  fn render() -> V {
    if truthy(v(!truthy(prop(host, "isConnected")))) {
      return undef()
    }
    let version : V = then_value(store, () => active_version(store))
    let latest : V = then_value(store, () => latest_version(store))
    let rows : V = fallback(opt(version, "rows"), () => sequence([]))
    let counts : V = totals(rows)
    let filtered : V = call(rows, "filter", [
      v(fn(r : V) -> V {
        return then_value(
          then_value(
            fallback(v(!truthy(product)), () => {
              v(same(prop(r, "Product"), product))
            }),
            () => {
              fallback(v(!truthy(scope)), () => v(same(prop(r, "Scope"), scope)))
            },
          ),
          () => {
            fallback(v(!truthy(query)), () => {
              call(
                call(
                  v(
                    string(lookup(r, v("Requirement ID"))) +
                    " " +
                    string(lookup(r, v("Requirement title"))) +
                    " " +
                    string(lookup(r, v("Requirement statement"))),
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
    let row : V = call(rows, "find", [
      v(fn(r : V) -> V {
        return v(same(lookup(r, v("Requirement ID")), selected))
      }),
    ])
    let draft : V = call(prop(view_session.val, "drafts"), "get", [selected])
    let stored_plan : V = fallback(
      optional_lookup(opt(store, "plans"), selected),
      () => obj([]),
    )
    let plan : V = fallback(draft, () => stored_plan)
    let stale : V = then_value(
      then_value(row, () => prop(stored_plan, "sourceFingerprint")),
      () => {
        v(!same(prop(stored_plan, "sourceFingerprint"), row_fingerprint(row)))
      },
    )
    let focus_rows : V = call(rows, "filter", [
      v(fn(r : V) -> V {
        return fallback(v(!truthy(product)), () => {
          v(same(prop(r, "Product"), product))
        })
      }),
    ])
    let p0_no_plan : V = prop(
      call(focus_rows, "filter", [
        v(fn(r : V) -> V {
          return then_value(v(same(prop(r, "Priority"), v("P0"))), () => {
            v(
              !truthy(
                opt(
                  optional_lookup(
                    opt(store, "plans"),
                    lookup(r, v("Requirement ID")),
                  ),
                  "plannedWork",
                ),
              ),
            )
          })
        }),
      ]),
      "length",
    )
    put(
      host,
      "innerHTML",
      v(
        "<div class=\"prd-workspace\">\n      <div class=\"prd-heading\"><h2>PRD 工作台</h2><span class=\"prd-warning\">本浏览器本地工作记录 · 非正式公司收据</span></div>\n      <p>把产品 PRD 变成可追踪的需求、责任人与计划。导入时的“Verified”只是来源评估；任务完成或在此填写验证建议不会放行版本。</p>\n      " +
        string(
          if truthy(error_value) {
            v(
              "<p role=\"alert\" class=\"prd-error\">" +
              string(invoke(escape_html.val, [error_value])) +
              "</p>",
            )
          } else {
            v("")
          },
        ) +
        string(
          if truthy(notice) {
            v(
              "<p role=\"status\">" +
              string(invoke(escape_html.val, [notice])) +
              "</p>",
            )
          } else {
            v("")
          },
        ) +
        "\n      <div class=\"prd-toolbar\"><label>版本标签 <input id=\"prd-version-label\" value=\"" +
        string(
          invoke(escape_html.val, [fallback(opt(pending, "label"), () => v(""))]),
        ) +
        "\" placeholder=\"例如 2026-10-01-portfolio\"></label>\n      <label>导入 OPC_OS_Requirements.csv <input id=\"prd-file\" type=\"file\" accept=\".csv,text/csv\" " +
        string(if truthy(store) { v("") } else { v("disabled") }) +
        "></label>\n      <button id=\"prd-export\" " +
        string(if truthy(store) { v("") } else { v("disabled") }) +
        ">导出完整 JSON 备份</button>\n      <label>恢复 JSON 备份 <input id=\"prd-restore-file\" type=\"file\" accept=\".json,application/json\"></label>\n      " +
        string(
          if truthy(store) {
            v("")
          } else {
            v(
              "<button id=\"prd-export-raw\">先导出原始损坏记录</button>",
            )
          },
        ) +
        "</div>\n      " +
        string(
          if truthy(pending) {
            v(
              "<div class=\"prd-preview\"><strong>待确认版本 " +
              string(invoke(escape_html.val, [prop(pending, "label")])) +
              "</strong> · " +
              string(prop(prop(pending, "touched"), "length")) +
              " 产品 · " +
              string(prop(pending, "added")) +
              " 新增 · " +
              string(prop(pending, "changed")) +
              " 改动 · 导入后 " +
              string(prop(prop(pending, "rows"), "length")) +
              " 行。旧版本保留；计划不会被删除。<div><button id=\"prd-confirm\">确认导入</button><button id=\"prd-cancel\">取消</button></div></div>",
            )
          } else {
            v("")
          },
        ) +
        "\n      " +
        string(
          if truthy(restore_pending) {
            v(
              "<div class=\"prd-preview\"><strong>待确认 JSON 恢复</strong> · " +
              string(prop(restore_pending, "addedVersions")) +
              " 个新版本 · " +
              string(prop(restore_pending, "addedPlans")) +
              " 项新增计划 · " +
              string(prop(prop(restore_pending, "conflicts"), "length")) +
              " 项计划冲突。" +
              string(
                if truthy(
                    v(
                      same(
                        prop(restore_pending, "integrity"),
                        v("legacy-unchecked"),
                      ),
                    ),
                  ) {
                  v("旧格式无校验和；仅通过结构校验。")
                } else {
                  v("文件校验和匹配；这不是独立来源认证。")
                },
              ) +
              string(
                if truthy(store) {
                  v(
                    "当前版本和计划不会被删除；冲突计划保留当前本地值。",
                  )
                } else {
                  v(
                    "本地记录不可读；只有在已导出原始记录后才可显式替换。",
                  )
                },
              ) +
              string(
                if truthy(prop(prop(restore_pending, "conflicts"), "length")) {
                  v(
                    "<p>冲突 ID：" +
                    string(
                      invoke(escape_html.val, [
                        call(
                          call(prop(restore_pending, "conflicts"), "slice", [
                            v(0),
                            v(25),
                          ]),
                          "join",
                          [v(", ")],
                        ),
                      ]),
                    ) +
                    string(
                      if truthy(
                          v(
                            scalar(prop(restore_pending, "conflicts"), "length") >
                            25.0,
                          ),
                        ) {
                        v(" …")
                      } else {
                        v("")
                      },
                    ) +
                    "</p>",
                  )
                } else {
                  v("")
                },
              ) +
              "<div><button id=\"prd-restore-confirm\">" +
              string(
                if truthy(store) {
                  v(
                    "合并；保留本地 " +
                    string(prop(prop(restore_pending, "conflicts"), "length")) +
                    " 项冲突计划",
                  )
                } else {
                  v("替换不可读记录并恢复")
                },
              ) +
              "</button><button id=\"prd-restore-cancel\">取消恢复</button></div></div>",
            )
          } else {
            v("")
          },
        ) +
        "\n      <p class=\"prd-summary\">" +
        string(prop(counts, "products")) +
        " 产品 · " +
        string(prop(counts, "rows")) +
        " 需求 · baseline " +
        string(prop(counts, "baseline")) +
        " · roadmap " +
        string(prop(counts, "roadmap")) +
        " · quality " +
        string(prop(counts, "quality")) +
        " · retirement " +
        string(prop(counts, "retirement")) +
        " · " +
        string(
          prop(
            call(global_value("Object"), "keys", [
              fallback(opt(store, "plans"), () => obj([])),
            ]),
            "length",
          ),
        ) +
        " 项本地计划</p>\n      <div class=\"prd-toolbar\"><label>查看版本 <select id=\"prd-history\">" +
        string(
          call(
            call(fallback(opt(store, "versions"), () => sequence([])), "map", [
              v(fn(v_value : V) -> V {
                return v(
                  "<option value=\"" +
                  string(invoke(escape_html.val, [prop(v_value, "digest")])) +
                  "\" " +
                  string(
                    if truthy(
                        v(same(prop(v_value, "digest"), opt(version, "digest"))),
                      ) {
                      v("selected")
                    } else {
                      v("")
                    },
                  ) +
                  ">" +
                  string(invoke(escape_html.val, [prop(v_value, "label")])) +
                  " · " +
                  string(
                    invoke(escape_html.val, [
                      call(prop(v_value, "digest"), "slice", [v(0), v(8)]),
                    ]),
                  ) +
                  "</option>",
                )
              }),
            ]),
            "join",
            [v("")],
          ),
        ) +
        "</select></label><span>" +
        string(
          if truthy(version) {
            v(
              string(invoke(escape_html.val, [prop(version, "label")])) +
              " · SHA-256 " +
              string(
                invoke(escape_html.val, [
                  call(prop(version, "digest"), "slice", [v(0), v(12)]),
                ]),
              ) +
              " · " +
              string(invoke(escape_html.val, [prop(version, "importedAt")])) +
              " · " +
              string(
                invoke(escape_html.val, [
                  fallback(prop(version, "sourceName"), () => v("CSV")),
                ]),
              ),
            )
          } else {
            v("尚未导入 PRD")
          },
        ) +
        "</span></div>\n      <p class=\"prd-warning\">发布就绪：未独立验证。当前筛选产品有 " +
        string(p0_no_plan) +
        " 项 P0 尚无计划工作；正式发布仍需受权 Gate 与独立证据。</p>\n      <div class=\"prd-toolbar\"><label>产品 <select id=\"prd-product\">" +
        string(
          invoke(selector.val, [
            sequence(
              spread([
                sequence([v("")]),
                v(call(global_value("Array"), "from", [k_products.val])),
              ]).cast(),
            ),
            product,
          ]),
        ) +
        "</select></label><label>范围 <select id=\"prd-scope\">" +
        string(
          invoke(selector.val, [
            sequence([
              v(""),
              v("baseline"),
              v("roadmap"),
              v("quality"),
              v("retirement"),
            ]),
            scope,
          ]),
        ) +
        "</select></label><label>搜索 <input id=\"prd-search\" value=\"" +
        string(invoke(escape_html.val, [query])) +
        "\" placeholder=\"ID / 标题 / 文字\"></label></div>\n      <div class=\"prd-layout\"><div class=\"prd-list\"><strong>" +
        string(prop(filtered, "length")) +
        " 条匹配</strong>" +
        string(
          call(
            call(call(filtered, "slice", [v(0), v(100)]), "map", [
              v(fn(r : V) -> V {
                return v(
                  "<button class=\"prd-row " +
                  string(
                    if truthy(v(same(lookup(r, v("Requirement ID")), selected))) {
                      v("active")
                    } else {
                      v("")
                    },
                  ) +
                  "\" data-prd-id=\"" +
                  string(
                    invoke(escape_html.val, [lookup(r, v("Requirement ID"))]),
                  ) +
                  "\"><b>" +
                  string(
                    invoke(escape_html.val, [lookup(r, v("Requirement ID"))]),
                  ) +
                  "</b> " +
                  string(
                    invoke(escape_html.val, [lookup(r, v("Requirement title"))]),
                  ) +
                  " <small>" +
                  string(invoke(escape_html.val, [prop(r, "Scope")])) +
                  " · " +
                  string(
                    invoke(escape_html.val, [
                      fallback(prop(r, "Priority"), () => v("未定优先级")),
                    ]),
                  ) +
                  " " +
                  string(
                    if truthy(
                        lookup(
                          prop(store, "plans"),
                          lookup(r, v("Requirement ID")),
                        ),
                      ) {
                      v("· 已计划")
                    } else {
                      v("")
                    },
                  ) +
                  "</small></button>",
                )
              }),
            ]),
            "join",
            [v("")],
          ),
        ) +
        string(
          if truthy(v(scalar(filtered, "length") > 100.0)) {
            v(
              "<p>仅显示前 100 条；用产品、范围或搜索缩小结果。</p>",
            )
          } else {
            v("")
          },
        ) +
        "</div>\n      <div class=\"prd-detail\">" +
        string(
          if truthy(row) {
            v(
              "<h3>" +
              string(
                invoke(escape_html.val, [lookup(row, v("Requirement ID"))]),
              ) +
              " · " +
              string(
                invoke(escape_html.val, [lookup(row, v("Requirement title"))]),
              ) +
              "</h3><p><b>" +
              string(invoke(escape_html.val, [prop(row, "Product")])) +
              "</b> · " +
              string(invoke(escape_html.val, [prop(row, "Scope")])) +
              " · 来源优先级 " +
              string(
                invoke(escape_html.val, [
                  fallback(prop(row, "Priority"), () => v("未定")),
                ]),
              ) +
              "</p>\n      <p><b>来源评估（未重新验证）：</b> " +
              string(
                invoke(escape_html.val, [lookup(row, v("Evidence assessment"))]),
              ) +
              " / " +
              string(
                invoke(escape_html.val, [lookup(row, v("Current assessment"))]),
              ) +
              "</p><p><b>需求：</b> " +
              string(
                invoke(escape_html.val, [
                  lookup(row, v("Requirement statement")),
                ]),
              ) +
              "</p><p><b>验收标准：</b> " +
              string(
                invoke(escape_html.val, [lookup(row, v("Acceptance criteria"))]),
              ) +
              "</p><p><b>原始依据：</b> " +
              string(
                invoke(escape_html.val, [lookup(row, v("Evidence and sources"))]),
              ) +
              "</p><p><b>依赖：</b> " +
              string(invoke(escape_html.val, [prop(row, "Dependencies")])) +
              "</p>\n      " +
              string(
                if truthy(stale) {
                  v(
                    "<p class=\"prd-error\">来源需求在更新版本中发生变化；请重新检查此计划与验证建议。</p>",
                  )
                } else {
                  v("")
                },
              ) +
              "\n      <div class=\"prd-plan\"><h3>本地管理计划</h3><p>所填证据是待复核建议，不能自行把需求变为已验证。任务引用只是链接，不会创建正式任务。</p>" +
              string(
                if truthy(draft) {
                  v(
                    "<p class=\"prd-warning\">此需求有未保存的表单草稿；离开页面后仍保留在此标签页内存，重新加载会丢失。<button id=\"prd-discard\">放弃草稿</button></p>",
                  )
                } else {
                  v("")
                },
              ) +
              "\n      <label>责任人 <input id=\"prd-owner\" value=\"" +
              string(
                invoke(escape_html.val, [
                  fallback(prop(plan, "owner"), () => v("")),
                ]),
              ) +
              "\" maxlength=\"120\"></label>\n      <label>优先级调整 <select id=\"prd-priority\">" +
              string(
                invoke(selector.val, [
                  sequence([v(""), v("P0"), v("P1"), v("P2")]),
                  fallback(prop(plan, "priority"), () => v("")),
                ]),
              ) +
              "</select></label>\n      <label>计划工作 <textarea id=\"prd-work\" maxlength=\"2000\">" +
              string(
                invoke(escape_html.val, [
                  fallback(prop(plan, "plannedWork"), () => v("")),
                ]),
              ) +
              "</textarea></label>\n      <label>正式任务 ID（可选） <input id=\"prd-task\" value=\"" +
              string(
                invoke(escape_html.val, [
                  fallback(prop(plan, "taskRef"), () => v("")),
                ]),
              ) +
              "\" maxlength=\"160\" placeholder=\"例如 OPC-TASK-123\"></label>" +
              string(
                if truthy(
                    call(
                      make(global_value("RegExp"), [
                        v("^OPC-TASK-[A-Za-z0-9-]{1,100}$"),
                        v(""),
                      ]),
                      "test",
                      [fallback(prop(plan, "taskRef"), () => v(""))],
                    ),
                  ) {
                  v(
                    "<a href=\"./index.html?opc_task=" +
                    string(invoke(escape_html.val, [prop(plan, "taskRef")])) +
                    "\">在任务编排中读取正式任务收据</a>",
                  )
                } else {
                  v("")
                },
              ) +
              "\n      <label>拟提交的验证依据 <textarea id=\"prd-evidence\" maxlength=\"2000\">" +
              string(
                invoke(escape_html.val, [
                  fallback(prop(plan, "proposedEvidence"), () => v("")),
                ]),
              ) +
              "</textarea></label>\n      <button id=\"prd-save\" " +
              string(
                if truthy(
                    v(same(opt(version, "digest"), opt(latest, "digest"))),
                  ) {
                  v("")
                } else {
                  v("disabled")
                },
              ) +
              ">保存本地计划</button></div>",
            )
          } else {
            v("选择需求查看详情。")
          },
        ) +
        "</div></div>\n      <p class=\"prd-warning\">仅保存在此浏览器 origin；换设备或清除站点数据会失去记录。定期导出 JSON 备份，并在恢复预览中检查版本和冲突。不要输入凭据、客户敏感内容或声称已收款的事实。</p></div>",
      ),
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("#prd-file")]),
      "addEventListener",
      [
        v("change"),
        v(fn(event : V) -> V {
          promise(() => {
            let attempted = wrap_async(() => {
              let file : V = optional_lookup(
                prop(prop(event, "target"), "files"),
                v(0),
              )
              if truthy(v(!truthy(file))) {
                return undef()
              }
              if truthy(v(number(prop(file, "size")) > 3000000.0)) {
                return @host.reject(
                  make(global_value("Error"), [v("CSV exceeds 3 MB")]),
                )
              }
              let label : V = @host.checked(() => {
                prop(
                  call(host, "querySelector", [v("#prd-version-label")]),
                  "value",
                )
              })
              let csv : V = call(
                make(global_value("TextDecoder"), [
                  v("utf-8"),
                  obj([("fatal", v(true))]),
                ]),
                "decode",
                [wait(() => call(file, "arrayBuffer", []))],
              )
              let parsed : V = @host.checked(() => parse_csv(csv))
              let candidate : V = preview_import(
                store,
                parsed,
                wait(() => sha256(csv)),
                label,
                prop(file, "name"),
              )
              @host.checked(() => {
                restore_pending = absent
                restore_pending
              })
              |> ignore
              if truthy(prop(candidate, "duplicate")) {
                @host.checked(() => {
                  notice = v(
                    "相同内容已导入；未产生重复版本或计划。",
                  )
                  notice
                })
                |> ignore
                @host.checked(() => {
                  pending = absent
                  pending
                })
                |> ignore
              } else {
                @host.checked(() => {
                  pending = candidate
                  pending
                })
                |> ignore
                @host.checked(() => {
                  notice = v(
                    "检查变化后确认导入；该步骤不会覆盖旧版本。",
                  )
                  notice
                })
                |> ignore
              }
              @host.checked(() => {
                error_value = v("")
                error_value
              })
              |> ignore
              fallthrough
            })
            match attempted {
              Ok(value) => if !same(value, fallthrough) { return value }
              Err(thrown) => {
                let e = thrown
                @host.checked(() => {
                  pending = absent
                  pending
                })
                |> ignore
                @host.checked(() => {
                  error_value = prop(e, "message")
                  error_value
                })
                |> ignore
                @host.checked(() => {
                  notice = v("")
                  notice
                })
                |> ignore
              }
            }
            @host.checked(() => render()) |> ignore
            undef()
          })
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("#prd-confirm")]),
      "addEventListener",
      [
        v("click"),
        v(fn() -> V {
          let attempted = wrap_exception(() => {
            save(
              commit_import(
                store,
                pending,
                call(make(global_value("Date"), []), "toISOString", []),
              ),
            )
            |> ignore
            ({
              selected = fallback(
                optional_lookup(
                  call(prop(pending, "rows"), "find", [
                    v(fn(r : V) -> V {
                      return v(same(prop(r, "Product"), v("MoonProj")))
                    }),
                  ]),
                  v("Requirement ID"),
                ),
                () => {
                  lookup(
                    lookup(prop(pending, "rows"), v(0)),
                    v("Requirement ID"),
                  )
                },
              )
              selected
            })
            |> ignore
            ({
              product = v("MoonProj")
              product
            })
            |> ignore
            remember_view() |> ignore
            ({
              notice = v(
                "导入 " +
                string(prop(pending, "label")) +
                " 已保存；来源评估未提升为新验证。",
              )
              notice
            })
            |> ignore
            ({
              pending = absent
              pending
            })
            |> ignore
            ({
              error_value = v("")
              error_value
            })
            |> ignore
            fallthrough
          })
          match attempted {
            Ok(value) => if !same(value, fallthrough) { return value }
            Err(thrown) => {
              let e = thrown
              ({
                error_value = v(
                  "保存失败：" +
                  string(prop(e, "message")) +
                  "。原数据未改动。",
                )
                error_value
              })
              |> ignore
            }
          }
          render() |> ignore
          undef()
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("#prd-cancel")]),
      "addEventListener",
      [
        v("click"),
        v(fn() -> V {
          ({
            pending = absent
            pending
          })
          |> ignore
          render() |> ignore
          undef()
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("#prd-export")]),
      "addEventListener",
      [
        v("click"),
        v(fn() -> V {
          promise(() => {
            let attempted = wrap_async(() => {
              download(
                wait(() => create_backup(store, undef())),
                v("moonproj-prd-workspace-backup.json"),
              )
              |> ignore
              @host.checked(() => {
                notice = v("已导出带校验和的完整 JSON 备份。")
                notice
              })
              |> ignore
              @host.checked(() => {
                error_value = v("")
                error_value
              })
              |> ignore
              fallthrough
            })
            match attempted {
              Ok(value) => if !same(value, fallthrough) { return value }
              Err(thrown) => {
                let e = thrown
                @host.checked(() => {
                  error_value = v(
                    "导出失败：" + string(prop(e, "message")),
                  )
                  error_value
                })
                |> ignore
              }
            }
            @host.checked(() => render()) |> ignore
            undef()
          })
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("#prd-export-raw")]),
      "addEventListener",
      [
        v("click"),
        v(fn() -> V {
          let attempted = wrap_exception(() => {
            download(
              fallback(call(storage, "getItem", [k_storage_key.val]), () => {
                v("")
              }),
              v("moonproj-prd-workspace-unreadable.json"),
            )
            |> ignore
            ({
              recovery_acknowledged = v(true)
              recovery_acknowledged
            })
            |> ignore
            ({
              notice = v(
                "原始损坏记录已导出；现在可以预览 JSON 恢复。",
              )
              notice
            })
            |> ignore
            ({
              error_value = v("")
              error_value
            })
            |> ignore
            fallthrough
          })
          match attempted {
            Ok(value) => if !same(value, fallthrough) { return value }
            Err(thrown) => {
              let e = thrown
              ({
                error_value = v(
                  "原始记录导出失败：" + string(prop(e, "message")),
                )
                error_value
              })
              |> ignore
            }
          }
          render() |> ignore
          undef()
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("#prd-restore-file")]),
      "addEventListener",
      [
        v("change"),
        v(fn(event : V) -> V {
          promise(() => {
            let attempted = wrap_async(() => {
              let file : V = optional_lookup(
                prop(prop(event, "target"), "files"),
                v(0),
              )
              if truthy(v(!truthy(file))) {
                return undef()
              }
              if truthy(
                  then_value(v(!truthy(store)), () => {
                    v(!truthy(recovery_acknowledged))
                  }),
                ) {
                return @host.reject(
                  make(global_value("Error"), [
                    v("先导出原始损坏记录，再恢复备份"),
                  ]),
                )
              }
              if truthy(v(number(prop(file, "size")) > 12000000.0)) {
                return @host.reject(
                  make(global_value("Error"), [
                    v("JSON backup exceeds the 12 MB limit"),
                  ]),
                )
              }
              let text : V = call(
                make(global_value("TextDecoder"), [
                  v("utf-8"),
                  obj([("fatal", v(true))]),
                ]),
                "decode",
                [wait(() => call(file, "arrayBuffer", []))],
              )
              let backup : V = wait(() => parse_backup(text))
              let preview : V = @host.checked(() => {
                preview_restore(
                  fallback(store, () => empty_workspace()),
                  prop(backup, "workspace"),
                )
              })
              @host.checked(() => {
                pending = absent
                pending
              })
              |> ignore
              if truthy(then_value(prop(preview, "noop"), () => store)) {
                @host.checked(() => {
                  notice = v(
                    "备份与当前记录相同；无需重复恢复。",
                  )
                  notice
                })
                |> ignore
                @host.checked(() => {
                  restore_pending = absent
                  restore_pending
                })
                |> ignore
              } else {
                @host.checked(() => {
                  restore_pending = merge([
                    obj([]),
                    preview,
                    obj([("integrity", prop(backup, "integrity"))]),
                  ])
                  restore_pending
                })
                |> ignore
                @host.checked(() => {
                  notice = v("检查版本与冲突，再显式确认恢复。")
                  notice
                })
                |> ignore
              }
              @host.checked(() => {
                error_value = v("")
                error_value
              })
              |> ignore
              fallthrough
            })
            match attempted {
              Ok(value) => if !same(value, fallthrough) { return value }
              Err(thrown) => {
                let e = thrown
                @host.checked(() => {
                  restore_pending = absent
                  restore_pending
                })
                |> ignore
                @host.checked(() => {
                  error_value = v(
                    "恢复预览失败：" + string(prop(e, "message")),
                  )
                  error_value
                })
                |> ignore
                @host.checked(() => {
                  notice = v("")
                  notice
                })
                |> ignore
              }
            }
            @host.checked(() => render()) |> ignore
            undef()
          })
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("#prd-restore-confirm")]),
      "addEventListener",
      [
        v("click"),
        v(fn() -> V {
          let attempted = wrap_exception(() => {
            let next : V = commit_restore(restore_pending, v(true))
            save(next) |> ignore
            ({
              selected = v("MOONPROJ-B01")
              selected
            })
            |> ignore
            ({
              product = v("MoonProj")
              product
            })
            |> ignore
            remember_view() |> ignore
            ({
              notice = v(
                "已恢复并合并；保留 " +
                string(prop(prop(restore_pending, "conflicts"), "length")) +
                " 项当前本地冲突计划。来源评估仍非新验证。",
              )
              notice
            })
            |> ignore
            ({
              restore_pending = absent
              restore_pending
            })
            |> ignore
            ({
              recovery_acknowledged = v(false)
              recovery_acknowledged
            })
            |> ignore
            ({
              error_value = v("")
              error_value
            })
            |> ignore
            fallthrough
          })
          match attempted {
            Ok(value) => if !same(value, fallthrough) { return value }
            Err(thrown) => {
              let e = thrown
              ({
                error_value = v(
                  "恢复保存失败：" +
                  string(prop(e, "message")) +
                  "。原数据未改动。",
                )
                error_value
              })
              |> ignore
            }
          }
          render() |> ignore
          undef()
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("#prd-restore-cancel")]),
      "addEventListener",
      [
        v("click"),
        v(fn() -> V {
          ({
            restore_pending = absent
            restore_pending
          })
          |> ignore
          render() |> ignore
          undef()
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("#prd-history")]),
      "addEventListener",
      [
        v("change"),
        v(fn(e : V) -> V {
          let attempted = wrap_exception(() => {
            save(
              merge([
                obj([]),
                store,
                obj([("activeDigest", prop(prop(e, "target"), "value"))]),
              ]),
            )
            |> ignore
            ({
              selected = v("")
              selected
            })
            |> ignore
            remember_view() |> ignore
            ({
              error_value = v("")
              error_value
            })
            |> ignore
            fallthrough
          })
          match attempted {
            Ok(value) => if !same(value, fallthrough) { return value }
            Err(thrown) => {
              let x = thrown
              ({
                error_value = prop(x, "message")
                error_value
              })
              |> ignore
            }
          }
          render() |> ignore
          undef()
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("#prd-product")]),
      "addEventListener",
      [
        v("change"),
        v(fn(e : V) -> V {
          ({
            product = prop(prop(e, "target"), "value")
            product
          })
          |> ignore
          ({
            selected = v("")
            selected
          })
          |> ignore
          remember_view() |> ignore
          render() |> ignore
          undef()
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("#prd-scope")]),
      "addEventListener",
      [
        v("change"),
        v(fn(e : V) -> V {
          ({
            scope = prop(prop(e, "target"), "value")
            scope
          })
          |> ignore
          ({
            selected = v("")
            selected
          })
          |> ignore
          remember_view() |> ignore
          render() |> ignore
          undef()
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("#prd-search")]),
      "addEventListener",
      [
        v("change"),
        v(fn(e : V) -> V {
          ({
            query = prop(prop(e, "target"), "value")
            query
          })
          |> ignore
          ({
            selected = v("")
            selected
          })
          |> ignore
          remember_view() |> ignore
          render() |> ignore
          undef()
        }),
      ],
    )
    |> ignore
    call(call(host, "querySelectorAll", [v("[data-prd-id]")]), "forEach", [
      v(fn(button : V) -> V {
        return call(button, "addEventListener", [
          v("click"),
          v(fn() -> V {
            ({
              selected = prop(prop(button, "dataset"), "prdId")
              selected
            })
            |> ignore
            remember_view() |> ignore
            render() |> ignore
            undef()
          }),
        ])
      }),
    ])
    |> ignore
    for
      id in entries(
        sequence([
          v("#prd-owner"),
          v("#prd-priority"),
          v("#prd-work"),
          v("#prd-task"),
          v("#prd-evidence"),
        ]),
      ) {
      optional_method(call(host, "querySelector", [id]), "addEventListener", [
        v("input"),
        v(fn() -> V {
          return call(prop(view_session.val, "drafts"), "set", [
            selected,
            plan_input(),
          ])
        }),
      ])
      |> ignore
      optional_method(call(host, "querySelector", [id]), "addEventListener", [
        v("change"),
        v(fn() -> V {
          return call(prop(view_session.val, "drafts"), "set", [
            selected,
            plan_input(),
          ])
        }),
      ])
      |> ignore
    }
    optional_method(
      call(host, "querySelector", [v("#prd-discard")]),
      "addEventListener",
      [
        v("click"),
        v(fn() -> V {
          call(prop(view_session.val, "drafts"), "delete", [selected]) |> ignore
          render() |> ignore
          undef()
        }),
      ],
    )
    |> ignore
    optional_method(
      call(host, "querySelector", [v("#prd-save")]),
      "addEventListener",
      [
        v("click"),
        v(fn() -> V {
          let attempted = wrap_exception(() => {
            save(save_plan(store, selected, plan_input())) |> ignore
            call(prop(view_session.val, "drafts"), "delete", [selected])
            |> ignore
            ({
              notice = v(
                string(selected) +
                " 的计划已保存；验证仍待独立复核。",
              )
              notice
            })
            |> ignore
            ({
              error_value = v("")
              error_value
            })
            |> ignore
            fallthrough
          })
          match attempted {
            Ok(value) => if !same(value, fallthrough) { return value }
            Err(thrown) => {
              let e = thrown
              ({
                error_value = v(
                  "保存失败：" +
                  string(prop(e, "message")) +
                  "。原数据未改动。",
                )
                error_value
              })
              |> ignore
            }
          }
          render() |> ignore
          undef()
        }),
      ],
    )
    |> ignore
    undef()
  }
  optional_method(host, "addEventListener", [
    v("moonproj:open-prd"),
    v(fn(event : V) -> V {
      let requested : V = opt(prop(event, "detail"), "product")
      if truthy(v(!truthy(call(k_products.val, "includes", [requested])))) {
        return undef()
      }
      ({
        product = requested
        product
      })
      |> ignore
      ({
        scope = v("")
        scope
      })
      |> ignore
      ({
        query = v("")
        query
      })
      |> ignore
      ({
        selected = if truthy(store) {
          fallback(
            optional_lookup(
              optional_method(opt(active_version(store), "rows"), "find", [
                v(fn(row : V) -> V {
                  return v(same(prop(row, "Product"), product))
                }),
              ]),
              v("Requirement ID"),
            ),
            () => v(""),
          )
        } else {
          v("")
        }
        selected
      })
      |> ignore
      remember_view() |> ignore
      render() |> ignore
      undef()
    }),
  ])
  |> ignore
  render() |> ignore
  undef()
}

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  @host.set_thrower(prop(bindings, "throwValue"))
  k_storage_key.val = v("moonproj.prd-workspace.v1")
  k_headers.val = sequence([
    v("Product"),
    v("Requirement ID"),
    v("Scope"),
    v("Priority"),
    v("Requirement title"),
    v("Evidence assessment"),
    v("Current assessment"),
    v("Requirement statement"),
    v("Acceptance criteria"),
    v("Evidence and sources"),
    v("Dependencies"),
  ])
  k_products.val = sequence([
    v("LunaChip"),
    v("LunaFlex"),
    v("LunaFlux"),
    v("LunaNexa"),
    v("LunaRein"),
    v("MoonBook"),
    v("MoonCast"),
    v("MoonChat"),
    v("MoonClaw"),
    v("MoonDesk"),
    v("MoonEdit"),
    v("MoonFind"),
    v("MoonFish"),
    v("MoonFlow"),
    v("MoonFort"),
    v("MoonGate"),
    v("MoonLeaf"),
    v("MoonLib"),
    v("MoonMold"),
    v("MoonMoon"),
    v("MoonPoly"),
    v("MoonProj"),
    v("MoonRobo"),
    v("MoonStat"),
    v("MoonTown"),
    v("MoonVis"),
  ])
  k_scopes.val = make(global_value("Set"), [
    sequence([v("baseline"), v("roadmap"), v("quality"), v("retirement")]),
  ])
  k_assessments.val = make(global_value("Set"), [
    sequence([
      v("Proposed"),
      v("Source documented"),
      v("Partial"),
      v("Verified contract"),
      v("Blocked"),
      v("Verified local"),
      v("Unknown"),
    ]),
  ])
  k_digest.val = make(global_value("RegExp"), [v("^[0-9a-f]{64}$"), v("")])
  k_version_label.val = make(global_value("RegExp"), [
    v("^[A-Za-z0-9][A-Za-z0-9_. -]{0,79}$"),
    v(""),
  ])
  k_task_id.val = make(global_value("RegExp"), [
    v("^OPC-TASK-[A-Za-z0-9-]{1,100}$"),
    v(""),
  ])
  k_plan_fields.val = sequence([
    v("owner"),
    v("priority"),
    v("plannedWork"),
    v("taskRef"),
    v("proposedEvidence"),
    v("sourceFingerprint"),
  ])
  plain_object.val = v(fn(value : V) -> V {
    return then_value(
      then_value(
        then_value(v(!same(value, absent)), () => {
          v(same(v(type_name(value)), v("object")))
        }),
        () => v(!truthy(call(global_value("Array"), "isArray", [value]))),
      ),
      () => {
        v(
          same(
            call(global_value("Object"), "getPrototypeOf", [value]),
            prop(global_value("Object"), "prototype"),
          ),
        )
      },
    )
  })
  exact_keys.val = v(fn(value : V, keys : V) -> V {
    return then_value(
      v(
        same(
          prop(call(global_value("Object"), "keys", [value]), "length"),
          prop(keys, "length"),
        ),
      ),
      () => {
        call(keys, "every", [
          v(fn(key : V) -> V {
            return call(global_value("Object"), "hasOwn", [value, key])
          }),
        ])
      },
    )
  })
  same_rows.val = v(fn(a : V, b : V) -> V {
    return then_value(v(same(prop(a, "length"), prop(b, "length"))), () => {
      call(a, "every", [
        v(fn(row : V, i : V) -> V {
          return v(same(row_fingerprint(row), row_fingerprint(lookup(b, i))))
        }),
      ])
    })
  })
  same_plan.val = v(fn(a : V, b : V) -> V {
    return call(k_plan_fields.val, "every", [
      v(fn(key : V) -> V { return v(same(lookup(a, key), lookup(b, key))) }),
    ])
  })
  escape_html.val = v(fn(x : V) -> V {
    return call(
      invoke(global_value("String"), [coalesce(x, () => v(""))]),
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
  selector.val = v(fn(options : V, current_value : V) -> V {
    return call(
      call(options, "map", [
        v(fn(x : V) -> V {
          return v(
            "<option value=\"" +
            string(invoke(escape_html.val, [x])) +
            "\" " +
            string(
              if truthy(v(same(x, current_value))) {
                v("selected")
              } else {
                v("")
              },
            ) +
            ">" +
            string(invoke(escape_html.val, [fallback(x, () => v("All"))])) +
            "</option>",
          )
        }),
      ]),
      "join",
      [v("")],
    )
  })
  view_session.val = obj([
    ("product", v("MoonProj")),
    ("scope", v("")),
    ("query", v("")),
    ("selected", v("MOONPROJ-B01")),
    ("drafts", make(global_value("Map"), [])),
  ])
  if truthy(v(!same(v(type_name(global_value("document"))), v("undefined")))) {
    let mut mounted : V = absent
    let observe : V = v(fn() -> V {
      let host : V = call(global_value("document"), "getElementById", [
        v("prd-workspace"),
      ])
      if truthy(then_value(host, () => v(!same(host, mounted)))) {
        ({
          mounted = host
          mounted
        })
        |> ignore
        mount_workspace(host, undef()) |> ignore
      }
      if truthy(v(!truthy(host))) {
        ({
          mounted = absent
          mounted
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
    ("HEADERS", k_headers.val),
    ("PRODUCTS", k_products.val),
    ("parseCsv", v(parse_csv)),
    ("emptyWorkspace", v(empty_workspace)),
    ("validateWorkspace", v(validate_workspace)),
    ("validWorkspace", v(valid_workspace)),
    ("activeVersion", v(active_version)),
    ("latestVersion", v(latest_version)),
    ("rowFingerprint", v(row_fingerprint)),
    ("previewImport", v(preview_import)),
    ("commitImport", v(commit_import)),
    ("savePlan", v(save_plan)),
    ("totals", v(totals)),
    ("createBackup", v(create_backup)),
    ("parseBackup", v(parse_backup)),
    ("previewRestore", v(preview_restore)),
    ("commitRestore", v(commit_restore)),
    ("persistWorkspace", v(persist_workspace)),
    ("mountWorkspace", v(mount_workspace)),
  ])
}
