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
  same,
  obj,
  merge,
  sequence,
  spread,
  default_value,
  wait,
  promise,
  throw_value,
  absent,
}

///|
let api_bindings : V = obj([])

///|
let digest : Ref[V] = Ref(undef())

///|
let time : Ref[V] = Ref(undef())

///|
let row : Ref[V] = Ref(undef())

///|
let csv : Ref[V] = Ref(undef())

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  @host.set_thrower(prop(bindings, "throwValue"))
  digest.val = v(fn(digit : V) -> V { return call(digit, "repeat", [v(64)]) })
  time.val = v("2026-10-01T00:00:00.000Z")
  row.val = v(fn(arg_0 : V, arg_1 : V) -> V {
    let id : V = default_value(arg_0, () => v("MOONPROJ-B01"))
    let extra : V = default_value(arg_1, () => obj([]))
    return merge([
      obj([
        ("Product", v("MoonProj")),
        ("Requirement ID", id),
        ("Scope", v("baseline")),
        ("Priority", v("P0")),
        ("Requirement title", v("A \"quoted\" title")),
        ("Evidence assessment", v("Verified local")),
        ("Current assessment", v("Verified local")),
        (
          "Requirement statement",
          v("A founder can plan; no self-verification."),
        ),
        ("Acceptance criteria", v("Check once,\nthen again.")),
        ("Evidence and sources", v("source.md#anchor")),
        ("Dependencies", v("")),
      ]),
      extra,
      obj([]),
    ])
  })
  csv.val = v(fn(rows : V) -> V {
    return call(
      sequence(
        spread([
          sequence([
            call(prop(prop(api_bindings, "dependency_2"), "HEADERS"), "join", [
              v(","),
            ]),
          ]),
          v(
            call(global_value("Array"), "from", [
              call(rows, "map", [
                v(fn(r : V) -> V {
                  return call(
                    call(
                      prop(prop(api_bindings, "dependency_2"), "HEADERS"),
                      "map",
                      [
                        v(fn(h : V) -> V {
                          return v(
                            "\"" +
                            string(
                              call(
                                invoke(global_value("String"), [lookup(r, h)]),
                                "replaceAll",
                                [v("\""), v("\"\"")],
                              ),
                            ) +
                            "\"",
                          )
                        }),
                      ],
                    ),
                    "join",
                    [v(",")],
                  )
                }),
              ]),
            ]),
          ),
        ]).cast(),
      ),
      "join",
      [v("\r\n")],
    )
  })
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "RFC4180 quoted commas, quotes, newlines and evidence assessment round trip",
    ),
    v(fn() -> V {
      let parsed : V = invoke(
        prop(prop(api_bindings, "dependency_2"), "parseCsv"),
        [invoke(csv.val, [sequence([invoke(row.val, [])])])],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        parsed,
        sequence([invoke(row.val, [])]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        lookup(lookup(parsed, v(0)), v("Evidence assessment")),
        v("Verified local"),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v("malformed files, duplicate IDs and unsupported scope are rejected"),
    v(fn() -> V {
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(prop(prop(api_bindings, "dependency_2"), "parseCsv"), [
            v("nonsense\nvalue"),
          ])
        }),
        make(global_value("RegExp"), [v("columns"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(prop(prop(api_bindings, "dependency_2"), "parseCsv"), [
            invoke(csv.val, [
              sequence([invoke(row.val, []), invoke(row.val, [])]),
            ]),
          ])
        }),
        make(global_value("RegExp"), [v("Duplicate"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(prop(prop(api_bindings, "dependency_2"), "parseCsv"), [
            invoke(csv.val, [
              sequence([
                invoke(row.val, [
                  v("MOONPROJ-B02"),
                  obj([("Scope", v("retirement"))]),
                ]),
              ]),
            ]),
          ])
        }),
        make(global_value("RegExp"), [v("invalid scope"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(prop(prop(api_bindings, "dependency_2"), "parseCsv"), [
            call(invoke(csv.val, [sequence([invoke(row.val, [])])]), "slice", [
              v(0),
              v(-1.0),
            ]),
          ])
        }),
        make(global_value("RegExp"), [v("Unclosed CSV quote"), v("")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v("MoonProj first, collection addition, repeated import and label conflict"),
    v(fn() -> V {
      let first : V = invoke(
        prop(prop(api_bindings, "dependency_2"), "parseCsv"),
        [invoke(csv.val, [sequence([invoke(row.val, [])])])],
      )
      let p1 : V = invoke(
        prop(prop(api_bindings, "dependency_2"), "previewImport"),
        [
          invoke(prop(prop(api_bindings, "dependency_2"), "emptyWorkspace"), []),
          first,
          invoke(digest.val, [v("1")]),
          v("moonproj-v1"),
        ],
      )
      let mut store : V = invoke(
        prop(prop(api_bindings, "dependency_2"), "commitImport"),
        [
          invoke(prop(prop(api_bindings, "dependency_2"), "emptyWorkspace"), []),
          p1,
          time.val,
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          invoke(prop(prop(api_bindings, "dependency_2"), "previewImport"), [
            store,
            first,
            invoke(digest.val, [v("1")]),
            v("moonproj-v1"),
          ]),
          "duplicate",
        ),
        v(true),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          invoke(prop(prop(api_bindings, "dependency_2"), "previewImport"), [
            store,
            first,
            invoke(digest.val, [v("2")]),
            v("moonproj-v1"),
          ]),
          "duplicate",
        ),
        v(true),
      ])
      |> ignore
      let collection : V = invoke(
        prop(prop(api_bindings, "dependency_2"), "parseCsv"),
        [
          invoke(csv.val, [
            sequence([
              invoke(row.val, []),
              invoke(row.val, [
                v("MOONPROJ-N01"),
                obj([("Scope", v("quality"))]),
              ]),
            ]),
          ]),
        ],
      )
      let p2 : V = invoke(
        prop(prop(api_bindings, "dependency_2"), "previewImport"),
        [store, collection, invoke(digest.val, [v("2")]), v("portfolio-v1")],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        sequence([prop(p2, "added"), prop(p2, "changed")]),
        sequence([v(1), v(0)]),
      ])
      |> ignore
      ({
        store = invoke(
          prop(prop(api_bindings, "dependency_2"), "commitImport"),
          [store, p2, v("2026-10-01T01:00:00.000Z")],
        )
        store
      })
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(prop(prop(api_bindings, "dependency_2"), "totals"), [
          prop(call(prop(store, "versions"), "at", [v(-1.0)]), "rows"),
        ]),
        obj([
          ("rows", v(2)),
          ("products", v(1)),
          ("baseline", v(1)),
          ("roadmap", v(0)),
          ("quality", v(1)),
          ("retirement", v(0)),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(prop(store, "versions"), "length"),
        v(2),
      ])
      |> ignore
      let changed_collection : V = sequence([
        lookup(collection, v(0)),
        merge([
          obj([]),
          lookup(collection, v(1)),
          obj([("Requirement title", v("Revised quality check"))]),
        ]),
      ])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_2"), "previewImport"),
            [
              store,
              changed_collection,
              invoke(digest.val, [v("3")]),
              v("portfolio-v1"),
            ],
          )
        }),
        make(global_value("RegExp"), [v("label"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_2"), "previewImport"),
            [
              store,
              sequence([lookup(collection, v(1))]),
              invoke(digest.val, [v("4")]),
              v("portfolio-v2"),
            ],
          )
        }),
        make(global_value("RegExp"), [v("would disappear"), v("")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "plans are separate from source evidence, survive version updates and become stale when source changes",
    ),
    v(fn() -> V {
      let mut store : V = invoke(
        prop(prop(api_bindings, "dependency_2"), "commitImport"),
        [
          invoke(prop(prop(api_bindings, "dependency_2"), "emptyWorkspace"), []),
          invoke(prop(prop(api_bindings, "dependency_2"), "previewImport"), [
            invoke(prop(prop(api_bindings, "dependency_2"), "emptyWorkspace"), []),
            sequence([invoke(row.val, [])]),
            invoke(digest.val, [v("1")]),
            v("v1"),
          ]),
          time.val,
        ],
      )
      ({
        store = invoke(prop(prop(api_bindings, "dependency_2"), "savePlan"), [
          store,
          v("MOONPROJ-B01"),
          obj([
            ("owner", v("Founder")),
            ("priority", v("P1")),
            ("plannedWork", v("Improve import")),
            ("taskRef", v("OPC-TASK-123")),
            ("proposedEvidence", v("Proposed browser regression")),
          ]),
        ])
        store
      })
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        lookup(
          lookup(prop(lookup(prop(store, "versions"), v(0)), "rows"), v(0)),
          v("Evidence assessment"),
        ),
        v("Verified local"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          lookup(prop(store, "plans"), v("MOONPROJ-B01")),
          "proposedEvidence",
        ),
        v("Proposed browser regression"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(prop(prop(api_bindings, "dependency_2"), "savePlan"), [
            store,
            v("MOONPROJ-B01"),
            obj([("taskRef", v("https://host/?token=secret"))]),
          ])
        }),
        make(global_value("RegExp"), [v("task reference"), v("")]),
      ])
      |> ignore
      let changed : V = invoke(row.val, [
        v("MOONPROJ-B01"),
        obj([("Acceptance criteria", v("New acceptance"))]),
      ])
      ({
        store = invoke(
          prop(prop(api_bindings, "dependency_2"), "commitImport"),
          [
            store,
            invoke(prop(prop(api_bindings, "dependency_2"), "previewImport"), [
              store,
              sequence([changed]),
              invoke(digest.val, [v("2")]),
              v("v2"),
            ]),
            v("2026-10-01T01:00:00.000Z"),
          ],
        )
        store
      })
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(lookup(prop(store, "plans"), v("MOONPROJ-B01")), "owner"),
        v("Founder"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "notEqual", [
        prop(
          lookup(prop(store, "plans"), v("MOONPROJ-B01")),
          "sourceFingerprint",
        ),
        invoke(prop(prop(api_bindings, "dependency_2"), "rowFingerprint"), [
          changed,
        ]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "Projects page renders imported source and truthful release boundary after reload",
    ),
    v(fn() -> V {
      let mut store : V = invoke(
        prop(prop(api_bindings, "dependency_2"), "emptyWorkspace"),
        [],
      )
      ({
        store = invoke(
          prop(prop(api_bindings, "dependency_2"), "commitImport"),
          [
            store,
            invoke(prop(prop(api_bindings, "dependency_2"), "previewImport"), [
              store,
              sequence([invoke(row.val, [])]),
              invoke(digest.val, [v("1")]),
              v("moonproj-v1"),
            ]),
            time.val,
          ],
        )
        store
      })
      |> ignore
      ({
        store = invoke(prop(prop(api_bindings, "dependency_2"), "savePlan"), [
          store,
          v("MOONPROJ-B01"),
          obj([
            ("owner", v("Founder")),
            ("plannedWork", v("Synthetic plan")),
            ("proposedEvidence", v("Proposed only")),
          ]),
        ])
        store
      })
      |> ignore
      let storage : V = obj([
        (
          "getItem",
          v(fn() -> V {
            return call(global_value("JSON"), "stringify", [store])
          }),
        ),
        (
          "setItem",
          v(fn() -> V {
            return throw_value(
              make(global_value("Error"), [v("render should not write")]),
            )
          }),
        ),
      ])
      let host : V = obj([
        ("isConnected", v(true)),
        ("innerHTML", v("")),
        ("querySelector", v(fn() -> V { return absent })),
        ("querySelectorAll", v(fn() -> V { return sequence([]) })),
      ])
      invoke(prop(prop(api_bindings, "dependency_2"), "mountWorkspace"), [
        host, storage,
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        prop(host, "innerHTML"),
        make(global_value("RegExp"), [v("MOONPROJ-B01"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        prop(host, "innerHTML"),
        make(global_value("RegExp"), [
          v("来源评估（未重新验证）"),
          v(""),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        prop(host, "innerHTML"),
        make(global_value("RegExp"), [
          v("发布就绪：未独立验证"),
          v(""),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        prop(host, "innerHTML"),
        make(global_value("RegExp"), [v("Synthetic plan"), v("")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v("unreadable local state still allows PRD product navigation for recovery"),
    v(fn() -> V {
      let mut open_product : V = undef()
      let host : V = obj([
        ("isConnected", v(true)),
        ("innerHTML", v("")),
        ("querySelector", v(fn() -> V { return absent })),
        ("querySelectorAll", v(fn() -> V { return sequence([]) })),
        (
          "addEventListener",
          v(fn(name : V, handler : V) -> V {
            if truthy(v(same(name, v("moonproj:open-prd")))) {
              ({
                open_product = handler
                open_product
              })
              |> ignore
            }
            undef()
          }),
        ),
      ])
      invoke(prop(prop(api_bindings, "dependency_2"), "mountWorkspace"), [
        host,
        obj([
          ("getItem", v(fn() -> V { return v("{corrupt") })),
          (
            "setItem",
            v(fn() -> V {
              return throw_value(
                make(global_value("Error"), [v("should not write")]),
              )
            }),
          ),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        prop(host, "innerHTML"),
        make(global_value("RegExp"), [v("Cannot open stored workspace"), v("")]),
      ])
      |> ignore
      call(
        prop(prop(api_bindings, "dependency_1"), "default"),
        "doesNotThrow",
        [
          v(fn() -> V {
            return invoke(open_product, [
              obj([("detail", obj([("product", v("MoonProj"))]))]),
            ])
          }),
        ],
      )
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        prop(host, "innerHTML"),
        make(global_value("RegExp"), [v("先导出原始损坏记录"), v("")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "JSON backup roundtrips full version history, plans and source provenance",
    ),
    v(fn() -> V {
      promise(() => {
        let mut store : V = @host.checked(() => {
          invoke(prop(prop(api_bindings, "dependency_2"), "emptyWorkspace"), [])
        })
        @host.checked(() => {
          store = invoke(
            prop(prop(api_bindings, "dependency_2"), "commitImport"),
            [
              store,
              invoke(
                prop(prop(api_bindings, "dependency_2"), "previewImport"),
                [
                  store,
                  sequence([invoke(row.val, [])]),
                  invoke(digest.val, [v("1")]),
                  v("moonproj-v1"),
                  v("MoonProj.csv"),
                ],
              ),
              time.val,
            ],
          )
          store
        })
        |> ignore
        @host.checked(() => {
          store = invoke(prop(prop(api_bindings, "dependency_2"), "savePlan"), [
            store,
            v("MOONPROJ-B01"),
            obj([
              ("owner", v("Founder")),
              ("plannedWork", v("Synthetic review")),
              ("proposedEvidence", v("Proposed only")),
            ]),
          ])
          store
        })
        |> ignore
        let file : V = wait(() => {
          invoke(prop(prop(api_bindings, "dependency_2"), "createBackup"), [
            store,
            time.val,
          ])
        })
        let restored : V = wait(() => {
          invoke(prop(prop(api_bindings, "dependency_2"), "parseBackup"), [file])
        })
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(restored, "integrity"),
            v("checksum-matched"),
          ])
        })
        |> ignore
        @host.checked(() => {
          call(
            prop(prop(api_bindings, "dependency_1"), "default"),
            "deepEqual",
            [prop(restored, "workspace"), store],
          )
        })
        |> ignore
        let preview : V = @host.checked(() => {
          invoke(prop(prop(api_bindings, "dependency_2"), "previewRestore"), [
            invoke(prop(prop(api_bindings, "dependency_2"), "emptyWorkspace"), []),
            prop(restored, "workspace"),
          ])
        })
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(preview, "addedVersions"),
            v(1),
          ])
        })
        |> ignore
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(preview, "addedPlans"),
            v(1),
          ])
        })
        |> ignore
        @host.checked(() => {
          call(
            prop(prop(api_bindings, "dependency_1"), "default"),
            "deepEqual",
            [
              call(global_value("JSON"), "parse", [
                call(global_value("JSON"), "stringify", [
                  invoke(
                    prop(prop(api_bindings, "dependency_2"), "commitRestore"),
                    [preview],
                  ),
                ]),
              ]),
              store,
            ],
          )
        })
        |> ignore
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(
              invoke(
                prop(prop(api_bindings, "dependency_2"), "previewRestore"),
                [store, prop(restored, "workspace")],
              ),
              "noop",
            ),
            v(true),
          ])
        })
        |> ignore
        let tampered : V = @host.checked(() => {
          call(global_value("JSON"), "parse", [file])
        })
        @host.checked(() => {
          put(
            lookup(
              prop(
                lookup(prop(prop(tampered, "workspace"), "versions"), v(0)),
                "rows",
              ),
              v(0),
            ),
            string(v("Evidence assessment")),
            v("Blocked"),
          )
        })
        |> ignore
        wait(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "rejects", [
            invoke(prop(prop(api_bindings, "dependency_2"), "parseBackup"), [
              call(global_value("JSON"), "stringify", [tampered]),
            ]),
            make(global_value("RegExp"), [v("checksum mismatch"), v("")]),
          ])
        })
        |> ignore
        call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
          prop(
            wait(() => {
              invoke(prop(prop(api_bindings, "dependency_2"), "parseBackup"), [
                call(global_value("JSON"), "stringify", [store]),
              ])
            }),
            "integrity",
          ),
          v("legacy-unchecked"),
        ])
        |> ignore
        undef()
      })
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "restore rejects malformed, injected, removed-ID and divergent histories without changing local data",
    ),
    v(fn() -> V {
      promise(() => {
        let mut original : V = @host.checked(() => {
          invoke(prop(prop(api_bindings, "dependency_2"), "emptyWorkspace"), [])
        })
        @host.checked(() => {
          original = invoke(
            prop(prop(api_bindings, "dependency_2"), "commitImport"),
            [
              original,
              invoke(
                prop(prop(api_bindings, "dependency_2"), "previewImport"),
                [
                  original,
                  sequence([invoke(row.val, [])]),
                  invoke(digest.val, [v("1")]),
                  v("v1"),
                ],
              ),
              time.val,
            ],
          )
          original
        })
        |> ignore
        @host.checked(() => {
          original = invoke(
            prop(prop(api_bindings, "dependency_2"), "savePlan"),
            [
              original,
              v("MOONPROJ-B01"),
              obj([
                ("owner", v("Current founder")),
                ("plannedWork", v("Current plan")),
              ]),
            ],
          )
          original
        })
        |> ignore
        let before : V = @host.checked(() => {
          call(global_value("JSON"), "stringify", [original])
        })
        let poisoned : V = @host.checked(() => {
          invoke(global_value("structuredClone"), [original])
        })
        @host.checked(() => {
          put(
            lookup(prop(poisoned, "plans"), v("MOONPROJ-B01")),
            "verified",
            v(true),
          )
        })
        |> ignore
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
            v(fn() -> V {
              return invoke(
                prop(prop(api_bindings, "dependency_2"), "validateWorkspace"),
                [poisoned],
              )
            }),
            make(global_value("RegExp"), [v("Invalid plan"), v("")]),
          ])
        })
        |> ignore
        let removed : V = @host.checked(() => {
          invoke(global_value("structuredClone"), [original])
        })
        @host.checked(() => {
          call(prop(removed, "versions"), "push", [
            merge([
              obj([]),
              lookup(prop(removed, "versions"), v(0)),
              obj([
                ("digest", invoke(digest.val, [v("2")])),
                ("label", v("v2")),
                ("importedAt", v("2026-10-01T01:00:00.000Z")),
                ("rows", sequence([invoke(row.val, [v("MOONPROJ-B02")])])),
              ]),
            ]),
          ])
        })
        |> ignore
        @host.checked(() => {
          put(removed, "activeDigest", invoke(digest.val, [v("2")]))
        })
        |> ignore
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
            v(fn() -> V {
              return invoke(
                prop(prop(api_bindings, "dependency_2"), "validateWorkspace"),
                [removed],
              )
            }),
            make(global_value("RegExp"), [v("removed"), v("")]),
          ])
        })
        |> ignore
        let incoming : V = @host.checked(() => {
          invoke(prop(prop(api_bindings, "dependency_2"), "commitImport"), [
            invoke(prop(prop(api_bindings, "dependency_2"), "emptyWorkspace"), []),
            invoke(prop(prop(api_bindings, "dependency_2"), "previewImport"), [
              invoke(
                prop(prop(api_bindings, "dependency_2"), "emptyWorkspace"),
                [],
              ),
              sequence([invoke(row.val, [v("MOONPROJ-B02")])]),
              invoke(digest.val, [v("2")]),
              v("other"),
            ]),
            time.val,
          ])
        })
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
            v(fn() -> V {
              return invoke(
                prop(prop(api_bindings, "dependency_2"), "previewRestore"),
                [original, incoming],
              )
            }),
            make(global_value("RegExp"), [v("diverges"), v("")]),
          ])
        })
        |> ignore
        wait(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "rejects", [
            invoke(prop(prop(api_bindings, "dependency_2"), "parseBackup"), [
              v("{broken json"),
            ]),
            make(global_value("RegExp"), [v("cannot be parsed"), v("")]),
          ])
        })
        |> ignore
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            call(global_value("JSON"), "stringify", [original]),
            before,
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
      "compatible restore keeps local conflicting plans only with explicit confirmation",
    ),
    v(fn() -> V {
      let mut local_value : V = invoke(
        prop(prop(api_bindings, "dependency_2"), "commitImport"),
        [
          invoke(prop(prop(api_bindings, "dependency_2"), "emptyWorkspace"), []),
          invoke(prop(prop(api_bindings, "dependency_2"), "previewImport"), [
            invoke(prop(prop(api_bindings, "dependency_2"), "emptyWorkspace"), []),
            sequence([invoke(row.val, [])]),
            invoke(digest.val, [v("1")]),
            v("v1"),
          ]),
          time.val,
        ],
      )
      ({
        local_value = invoke(
          prop(prop(api_bindings, "dependency_2"), "savePlan"),
          [
            local_value,
            v("MOONPROJ-B01"),
            obj([("owner", v("Local")), ("plannedWork", v("Current plan"))]),
          ],
        )
        local_value
      })
      |> ignore
      let mut incoming : V = invoke(
        prop(prop(api_bindings, "dependency_2"), "commitImport"),
        [
          local_value,
          invoke(prop(prop(api_bindings, "dependency_2"), "previewImport"), [
            local_value,
            sequence([
              invoke(row.val, []),
              invoke(row.val, [
                v("MOONPROJ-N01"),
                obj([("Scope", v("quality"))]),
              ]),
            ]),
            invoke(digest.val, [v("2")]),
            v("v2"),
          ]),
          v("2026-10-01T01:00:00.000Z"),
        ],
      )
      ({
        incoming = invoke(
          prop(prop(api_bindings, "dependency_2"), "savePlan"),
          [
            incoming,
            v("MOONPROJ-B01"),
            obj([("owner", v("Backup")), ("plannedWork", v("Other plan"))]),
          ],
        )
        incoming
      })
      |> ignore
      ({
        incoming = invoke(
          prop(prop(api_bindings, "dependency_2"), "savePlan"),
          [
            incoming,
            v("MOONPROJ-N01"),
            obj([("owner", v("Backup")), ("plannedWork", v("New plan"))]),
          ],
        )
        incoming
      })
      |> ignore
      let preview : V = invoke(
        prop(prop(api_bindings, "dependency_2"), "previewRestore"),
        [local_value, incoming],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        sequence([
          prop(preview, "addedVersions"),
          prop(preview, "addedPlans"),
          prop(preview, "conflicts"),
        ]),
        sequence([v(1), v(1), sequence([v("MOONPROJ-B01")])]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_2"), "commitRestore"),
            [preview],
          )
        }),
        make(global_value("RegExp"), [v("Choose explicitly"), v("")]),
      ])
      |> ignore
      let merged : V = invoke(
        prop(prop(api_bindings, "dependency_2"), "commitRestore"),
        [preview, v(true)],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(lookup(prop(merged, "plans"), v("MOONPROJ-B01")), "owner"),
        v("Local"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(lookup(prop(merged, "plans"), v("MOONPROJ-N01")), "owner"),
        v("Backup"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(prop(merged, "versions"), "length"),
        v(2),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(
          invoke(prop(prop(api_bindings, "dependency_2"), "previewRestore"), [
            merged, incoming,
          ]),
          "addedVersions",
        ),
        v(0),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "storage failure and escaped imported markup do not overwrite or execute data",
    ),
    v(fn() -> V {
      let mut store : V = invoke(
        prop(prop(api_bindings, "dependency_2"), "commitImport"),
        [
          invoke(prop(prop(api_bindings, "dependency_2"), "emptyWorkspace"), []),
          invoke(prop(prop(api_bindings, "dependency_2"), "previewImport"), [
            invoke(prop(prop(api_bindings, "dependency_2"), "emptyWorkspace"), []),
            sequence([invoke(row.val, [])]),
            invoke(digest.val, [v("1")]),
            v("v1"),
          ]),
          time.val,
        ],
      )
      let old : V = call(global_value("JSON"), "stringify", [store])
      let storage : V = obj([
        ("data", old),
        (
          "setItem",
          v(fn() -> V {
            return throw_value(make(global_value("Error"), [v("quota")]))
          }),
        ),
        (
          "getItem",
          @host.wrap_method(fn(receiver : V, _args_list : V) -> V {
            return prop(receiver, "data")
          }),
        ),
      ])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_2"), "persistWorkspace"),
            [
              storage,
              invoke(prop(prop(api_bindings, "dependency_2"), "savePlan"), [
                store,
                v("MOONPROJ-B01"),
                obj([("owner", v("New"))]),
              ]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("quota"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(storage, "data"),
        old,
      ])
      |> ignore
      let injected : V = invoke(row.val, [
        v("MOONPROJ-B01"),
        obj([("Requirement title", v("<img src=x onerror=alert(1)>"))]),
      ])
      ({
        store = invoke(
          prop(prop(api_bindings, "dependency_2"), "commitImport"),
          [
            invoke(prop(prop(api_bindings, "dependency_2"), "emptyWorkspace"), []),
            invoke(prop(prop(api_bindings, "dependency_2"), "previewImport"), [
              invoke(
                prop(prop(api_bindings, "dependency_2"), "emptyWorkspace"),
                [],
              ),
              sequence([injected]),
              invoke(digest.val, [v("3")]),
              v("v1"),
            ]),
            time.val,
          ],
        )
        store
      })
      |> ignore
      let host : V = obj([
        ("isConnected", v(true)),
        ("innerHTML", v("")),
        ("querySelector", v(fn() -> V { return absent })),
        ("querySelectorAll", v(fn() -> V { return sequence([]) })),
      ])
      invoke(prop(prop(api_bindings, "dependency_2"), "mountWorkspace"), [
        host,
        obj([
          (
            "getItem",
            v(fn() -> V {
              return call(global_value("JSON"), "stringify", [store])
            }),
          ),
          ("setItem", v(fn() -> V { undef() })),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        prop(host, "innerHTML"),
        make(global_value("RegExp"), [
          v("&lt;img src=x onerror=alert\\(1\\)&gt;"),
          v(""),
        ]),
      ])
      |> ignore
      call(
        prop(prop(api_bindings, "dependency_1"), "default"),
        "doesNotMatch",
        [
          prop(host, "innerHTML"),
          make(global_value("RegExp"), [v("<img src=x"), v("")]),
        ],
      )
      |> ignore
      undef()
    }),
  ])
  |> ignore
  obj([])
}
