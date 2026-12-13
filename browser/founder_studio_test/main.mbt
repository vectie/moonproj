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
  obj,
  merge,
  sequence,
  entries,
  wait,
  promise,
  absent,
}

///|
let api_bindings : V = obj([])

///|
let draft : Ref[V] = Ref(undef())

///|
let proposal : Ref[V] = Ref(undef())

///|
let item : Ref[V] = Ref(undef())

///|
let spec : Ref[V] = Ref(undef())

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  draft.val = obj([
    ("kind", v("source")),
    ("name", v("稿.docx")),
    ("path", v("/v1")),
    ("sha256", v("v1")),
    ("primary", v(true)),
  ])
  proposal.val = obj([
    ("kind", v("source")),
    ("name", v("计划.docx")),
    ("path", v("/v2")),
    ("sha256", v("v2")),
  ])
  item.val = obj([
    ("name", v("稿.docx")),
    ("report", v("DELIVERY-c")),
    ("sha256", v("result")),
    ("original", v("原文")),
    ("replacement", v("修改")),
  ])
  spec.val = obj([
    ("execution", v("c")),
    ("sources", sequence([draft.val, proposal.val])),
    (
      "reports",
      sequence([
        obj([
          ("team", v(true)),
          ("id", prop(item.val, "report")),
          ("files", sequence([item.val])),
        ]),
      ]),
    ),
  ])
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "opening a job prefers the last saved source, never a newer team delivery",
    ),
    v(fn() -> V {
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        invoke(prop(prop(api_bindings, "dependency_2"), "chooseSource"), [
          spec.val,
          v("/v2/计划.docx"),
        ]),
        proposal.val,
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        invoke(prop(prop(api_bindings, "dependency_2"), "chooseSource"), [
          spec.val,
          v("/older/计划.docx"),
        ]),
        draft.val,
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        invoke(prop(prop(api_bindings, "dependency_2"), "chooseSource"), [
          spec.val,
          v("result"),
        ]),
        draft.val,
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "a proposal is applicable only to the right source and one unambiguous passage",
    ),
    v(fn() -> V {
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(prop(prop(api_bindings, "dependency_2"), "locateChange"), [
          spec.val,
          draft.val,
          item.val,
          sequence([v("前"), v("原文后")]),
        ]),
        obj([("index", v(1)), ("at", v(0))]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_2"), "locateChange"),
            [
              spec.val,
              draft.val,
              item.val,
              sequence([v("原文"), v("原文")]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("多处"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_2"), "locateChange"),
            [spec.val, draft.val, item.val, sequence([v("已经修改")])],
          )
        }),
        make(global_value("RegExp"), [v("未找到"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_2"), "locateChange"),
            [spec.val, proposal.val, item.val, sequence([v("原文")])],
          )
        }),
        make(global_value("RegExp"), [v("绑定"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_2"), "locateChange"),
            [
              merge([obj([]), spec.val, obj([("execution", v("other"))])]),
              draft.val,
              item.val,
              sequence([v("原文")]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("绑定"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_2"), "locateChange"),
            [
              spec.val,
              draft.val,
              merge([obj([]), item.val, obj([("base", v("other"))])]),
              sequence([v("原文")]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("绑定"), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "throws", [
        v(fn() -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_2"), "locateChange"),
            [
              spec.val,
              draft.val,
              merge([obj([]), item.val, obj([("report", v("other"))])]),
              sequence([v("原文")]),
            ],
          )
        }),
        make(global_value("RegExp"), [v("绑定"), v("")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v("plain working documents retain line endings, empty lines and the BOM"),
    v(fn() -> V {
      promise(() => {
        let text : V = v("﻿稿\r\n# Heading\n\n版本")
        let bytes : V = @host.checked(() => {
          call(make(global_value("TextEncoder"), []), "encode", [text])
        })
        let doc : V = wait(() => {
          invoke(prop(prop(api_bindings, "dependency_3"), "manuscript"), [
            v("work.md"),
            bytes,
          ])
        })
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(lookup(prop(doc, "rows"), v(1)), "depth"),
            v(1),
          ])
        })
        |> ignore
        call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
          wait(() => {
            invoke(prop(prop(api_bindings, "dependency_3"), "serialize"), [
              doc,
              bytes,
              call(prop(doc, "rows"), "map", [
                v(fn(row : V) -> V { return prop(row, "text") }),
              ]),
            ])
          }),
          bytes,
        ])
        |> ignore
        let encoded : V = @host.checked(() => {
          call(call(global_value("Buffer"), "from", [bytes]), "toString", [
            v("base64"),
          ])
        })
        wait(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "rejects", [
            invoke(prop(prop(api_bindings, "dependency_3"), "verified"), [
              encoded,
              v("different"),
            ]),
            make(global_value("RegExp"), [v("不匹配"), v("")]),
          ])
        })
        |> ignore
        call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
          {
            let pending_item = invoke(
              prop(prop(api_bindings, "dependency_3"), "verified"),
              [
                encoded,
                wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_3"), "digest"), [
                    bytes,
                  ])
                }),
              ],
            )
            wait(() => pending_item)
          },
          bytes,
        ])
        |> ignore
        undef()
      })
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v("an insertion, deletion or rewrite retains unaffected styled Word runs"),
    v(fn() -> V {
      for
        after in entries(
          sequence([
            v("前中后"),
            v("新前中后"),
            v("前新中后"),
            v("前中后新"),
            v("前后"),
            v("前长词后"),
            v(""),
          ]),
        ) {
        let runs : V = call(global_value("Array"), "from", [
          v("前中后"),
          v(fn(text_content : V) -> V {
            return obj([
              ("textContent", text_content),
              ("setAttributeNS", v(fn() -> V { undef() })),
            ])
          }),
        ])
        invoke(prop(prop(api_bindings, "dependency_3"), "changeRuns"), [
          runs,
          v("前中后"),
          after,
        ])
        |> ignore
        call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
          call(
            call(runs, "map", [
              v(fn(r : V) -> V { return prop(r, "textContent") }),
            ]),
            "join",
            [v("")],
          ),
          after,
        ])
        |> ignore
      }
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v("one request for a decision produces one transition, not a polling pulse"),
    v(fn() -> V {
      let job : V = obj([
        ("command", v("c")),
        ("decision", v("confirm")),
        ("members", make(global_value("Map"), [])),
      ])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(prop(prop(api_bindings, "dependency_4"), "workTransitions"), [
          absent, job,
        ]),
        sequence([]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(prop(prop(api_bindings, "dependency_4"), "workTransitions"), [
          merge([obj([]), job, obj([("decision", v(""))])]),
          job,
        ]),
        sequence([sequence([v("decision"), v("c")])]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(prop(prop(api_bindings, "dependency_4"), "workTransitions"), [
          job, job,
        ]),
        sequence([]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  obj([])
}
