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
  truthy,
  same,
  obj,
  merge,
  sequence,
  entries,
  default_value,
  wait,
  promise,
}

///|
let api_bindings : V = obj([])

///|
fn file(name : V, text : V, arg_2 : V, arg_3 : V) -> V {
  let before : V = default_value(arg_2, () => v(""))
  let after : V = default_value(arg_3, () => v(""))
  return obj([
    ("name", name),
    (
      "data",
      call(call(global_value("Buffer"), "from", [text]), "toString", [
        v("base64"),
      ]),
    ),
    (
      "sha256",
      call(
        call(
          invoke(prop(prop(api_bindings, "dependency_4"), "createHash"), [
            v("sha256"),
          ]),
          "update",
          [text],
        ),
        "digest",
        [v("hex")],
      ),
    ),
    ("edit", obj([("before", before), ("after", after)])),
    ("worker_id", v("internal")),
  ])
}

///|
let decode : Ref[V] = Ref(undef())

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  decode.val = v(fn(f : V) -> V {
    return call(
      call(global_value("Buffer"), "from", [prop(f, "data"), v("base64")]),
      "toString",
      [],
    )
  })
  invoke(prop(prop(api_bindings, "dependency_0"), "test"), [
    v(
      "customer objection becomes two changed outputs and one reply, notes stay intact",
    ),
    v(fn() -> V {
      promise(() => {
        let files : V = sequence([
          file(
            v("简报.md"),
            v("﻿结论：A。\r\n"),
            v("A。"),
            v("A，因 B 超期。"),
          ),
          file(v("对照.tsv"), v("B\t未知\n"), v("未知"), v("超期")),
          file(v("内部.txt"), v("勿对外"), undef(), undef()),
          file(v("回复.txt"), v("旧答复"), undef(), undef()),
        ])
        let revised : V = wait(() => {
          invoke(prop(prop(api_bindings, "dependency_2"), "revisePacket"), [
            obj([
              ("files", files),
              ("report", v("v2")),
              ("reply", v("B 不满足期限。")),
            ]),
          ])
        })
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            invoke(decode.val, [lookup(revised, v(0))]),
            v("﻿结论：A，因 B 超期。\r\n"),
          ])
        })
        |> ignore
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            invoke(decode.val, [lookup(revised, v(1))]),
            v("B\t超期\n"),
          ])
        })
        |> ignore
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(lookup(revised, v(2)), "data"),
            prop(lookup(files, v(2)), "data"),
          ])
        })
        |> ignore
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(lookup(revised, v(4)), "name"),
            v("回复-2.txt"),
          ])
        })
        |> ignore
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            invoke(decode.val, [lookup(revised, v(4))]),
            v("B 不满足期限。"),
          ])
        })
        |> ignore
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "ok", [
            call(revised, "every", [
              v(fn(f : V) -> V { return v(!truthy(prop(f, "worker_id"))) }),
            ]),
          ])
        })
        |> ignore
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(lookup(revised, v(0)), "base_report"),
            v("v2"),
          ])
        })
        |> ignore
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            prop(lookup(revised, v(0)), "base_sha256"),
            prop(lookup(files, v(0)), "sha256"),
          ])
        })
        |> ignore
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
            invoke(decode.val, [lookup(files, v(0))]),
            v("﻿结论：A。\r\n"),
          ])
        })
        |> ignore
        undef()
      })
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "test"), [
    v("one unmatched or ambiguous excerpt prevents a partial revision"),
    v(fn() -> V {
      promise(() => {
        for body in entries(sequence([v("none"), v("aaa")])) {
          wait(() => {
            call(
              prop(prop(api_bindings, "dependency_1"), "default"),
              "rejects",
              [
                invoke(
                  prop(prop(api_bindings, "dependency_2"), "revisePacket"),
                  [
                    obj([
                      (
                        "files",
                        sequence([
                          file(v("a.md"), v("abc"), v("a"), v("b")),
                          file(v("b.txt"), body, v("aa"), v("c")),
                        ]),
                      ),
                      ("reply", v("reply")),
                    ]),
                  ],
                ),
                make(global_value("RegExp"), [v("b.txt"), v("")]),
              ],
            )
          })
          |> ignore
        }
        undef()
      })
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "test"), [
    v("cross-run edits preserve the surrounding text and run boundaries"),
    v(fn() -> V {
      let nodes : V = call(
        sequence([v("第 3 章：计划"), v("30"), v("人，已复核。")]),
        "map",
        [
          v(fn(text_content : V) -> V {
            return obj([
              ("textContent", text_content),
              ("setAttributeNS", v(fn() -> V { undef() })),
            ])
          }),
        ],
      )
      invoke(prop(prop(api_bindings, "dependency_2"), "replaceRuns"), [
        nodes,
        v(6),
        v(5),
        v("实际24人"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        call(nodes, "map", [v(fn(n : V) -> V { return prop(n, "textContent") })]),
        sequence([v("第 3 章：实际24人"), v(""), v("，已复核。")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "test"), [
    v("reopen real compressed Word package after replacing only document.xml"),
    obj([
      ("skip", v(!same(prop(global_value("process"), "platform"), v("darwin")))),
    ]),
    v(fn() -> V {
      promise(() => {
        let convert : V = v(fn(input : V, from_value : V, to : V) -> V {
          return invoke(
            prop(prop(api_bindings, "dependency_3"), "execFileSync"),
            [
              v("/usr/bin/textutil"),
              sequence([
                v("-convert"),
                to,
                v("-format"),
                from_value,
                v("-stdin"),
                v("-stdout"),
              ]),
              obj([("input", input)]),
            ],
          )
        })
        let original : V = @host.checked(() => {
          invoke(convert, [
            v("Intro\n30 interviews\nAppendix"),
            v("txt"),
            v("docx"),
          ])
        })
        let revised : V = wait(() => {
          invoke(prop(prop(api_bindings, "dependency_2"), "wordBody"), [
            original,
            v(fn(xml : V) -> V {
              return call(xml, "replace", [
                v("30 interviews"),
                v("24 interviews"),
              ])
            }),
          ])
        })
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
            call(invoke(convert, [revised, v("docx"), v("txt")]), "toString", []),
            make(global_value("RegExp"), [
              v("Intro\\s+24 interviews\\s+Appendix"),
              v(""),
            ]),
          ])
        })
        |> ignore
        @host.checked(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
            call(invoke(convert, [original, v("docx"), v("txt")]), "toString", []),
            make(global_value("RegExp"), [v("30 interviews"), v("")]),
          ])
        })
        |> ignore
        wait(() => {
          invoke(prop(prop(api_bindings, "dependency_2"), "wordBody"), [
            revised,
            v(fn(xml : V) -> V {
              call(
                prop(prop(api_bindings, "dependency_1"), "default"),
                "match",
                [xml, make(global_value("RegExp"), [v("24 interviews"), v("")])],
              )
              |> ignore
              undef()
            }),
          ])
        })
        |> ignore
        undef()
      })
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "test"), [
    v(
      "passage lookup identifies exactly one quotation in the immutable version",
    ),
    v(fn() -> V {
      promise(() => {
        let group_2785 : V = @host.checked(() => {
          file(
            v("论文.md"),
            v("正文\n依据：原始记录。\n正文"),
            undef(),
            undef(),
          )
        })
        let name : V = prop(group_2785, "name")
        let data : V = prop(group_2785, "data")
        let sha256 : V = prop(group_2785, "sha256")
        call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
          wait(() => {
            invoke(prop(prop(api_bindings, "dependency_2"), "locatePassage"), [
              name,
              data,
              sha256,
              v("原始记录"),
            ])
          }),
          obj([
            ("number", v(2)),
            ("before", v("依据：")),
            ("quote", v("原始记录")),
            ("after", v("。")),
          ]),
        ])
        |> ignore
        wait(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "rejects", [
            invoke(prop(prop(api_bindings, "dependency_2"), "locatePassage"), [
              name,
              data,
              sha256,
              v("正文"),
            ]),
            make(global_value("RegExp"), [v("多处"), v("")]),
          ])
        })
        |> ignore
        wait(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "rejects", [
            invoke(prop(prop(api_bindings, "dependency_2"), "locatePassage"), [
              name,
              data,
              sha256,
              v("缺失"),
            ]),
            make(global_value("RegExp"), [v("未找到"), v("")]),
          ])
        })
        |> ignore
        wait(() => {
          call(prop(prop(api_bindings, "dependency_1"), "default"), "rejects", [
            invoke(prop(prop(api_bindings, "dependency_2"), "locatePassage"), [
              name,
              data,
              v("old"),
              v("正文"),
            ]),
            make(global_value("RegExp"), [v("版本"), v("")]),
          ])
        })
        |> ignore
        undef()
      })
    }),
  ])
  |> ignore
  obj([])
}
