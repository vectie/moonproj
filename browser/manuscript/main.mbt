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
  number,
  same,
  combine,
  obj,
  merge,
  sequence,
  fallback,
  then_value,
  optional_method,
  optional_lookup,
  wait,
  promise,
  scalar,
  throw_value,
}

///|
let api_bindings : V = obj([])

///|
fn digest(bytes : V) -> V {
  promise(() => {
    return call(
      call(global_value("Array"), "from", [
        make(global_value("Uint8Array"), [
          wait(() => {
            call(prop(global_value("crypto"), "subtle"), "digest", [
              v("SHA-256"),
              bytes,
            ])
          }),
        ]),
        v(fn(n : V) -> V {
          return call(call(n, "toString", [v(16)]), "padStart", [v(2), v("0")])
        }),
      ]),
      "join",
      [v("")],
    )
  })
}

///|
fn verified(data : V, expected : V) -> V {
  promise(() => {
    let bytes : V = @host.checked(() => {
      call(global_value("Uint8Array"), "from", [
        invoke(global_value("atob"), [data]),
        v(fn(c : V) -> V { return call(c, "charCodeAt", [v(0)]) }),
      ])
    })
    if truthy(v(!same(wait(() => digest(bytes)), expected))) {
      return @host.reject(
        invoke(global_value("Error"), [
          v("内容与版本不匹配，请重新读取。"),
        ]),
      )
    }
    return bytes
  })
}

///|
fn parse(xml : V) -> V {
  let doc : V = call(make(global_value("DOMParser"), []), "parseFromString", [
    xml,
    v("application/xml"),
  ])
  if truthy(call(doc, "querySelector", [v("parsererror")])) {
    return throw_value(
      invoke(global_value("Error"), [
        v("无法解析文件，请在 MoonDesk 打开。"),
      ]),
    )
  }
  return doc
}

///|
fn word_rows(doc : V) -> V {
  let w : V = prop(prop(doc, "documentElement"), "namespaceURI")
  if truthy(
      fallback(v(!truthy(w)), () => {
        v(!same(prop(prop(doc, "documentElement"), "localName"), v("document")))
      }),
    ) {
    return throw_value(
      invoke(global_value("Error"), [v("无法识别 Word 正文。")]),
    )
  }
  return call(global_value("Array"), "from", [
    call(doc, "getElementsByTagNameNS", [w, v("p")]),
    v(fn(p : V) -> V {
      let tags : V = v(fn(tag : V) -> V {
        return call(p, "getElementsByTagNameNS", [w, tag])
      })
      let nodes : V = call(global_value("Array"), "from", [
        invoke(tags, [v("t")]),
      ])
      let text : V = call(
        call(nodes, "map", [v(fn(n : V) -> V { return prop(n, "textContent") })]),
        "join",
        [v("")],
      )
      let style : V = fallback(
        optional_method(
          lookup(invoke(tags, [v("pStyle")]), v(0)),
          "getAttributeNS",
          [w, v("val")],
        ),
        () => v(""),
      )
      let depth : V = optional_lookup(
        call(
          make(global_value("RegExp"), [
            v("^(?:heading|标题)\\s*([1-6])$"),
            v("i"),
          ]),
          "exec",
          [style],
        ),
        v(1),
      )
      let editable : V = then_value(
        v(!truthy(v(!truthy(prop(nodes, "length"))))),
        () => {
          v(
            !truthy(
              call(
                sequence([
                  v("br"),
                  v("tab"),
                  v("fldChar"),
                  v("fldSimple"),
                  v("del"),
                  v("ins"),
                  v("p"),
                  v("drawing"),
                  v("instrText"),
                  v("cr"),
                  v("object"),
                  v("pict"),
                ]),
                "some",
                [
                  v(fn(tag : V) -> V {
                    return prop(invoke(tags, [tag]), "length")
                  }),
                ],
              ),
            ),
          )
        },
      )
      return obj([
        ("text", text),
        ("nodes", nodes),
        ("depth", fallback(invoke(global_value("Number"), [depth]), () => v(0))),
        ("editable", editable),
      ])
    }),
  ])
}

///|
fn manuscript(name : V, bytes : V) -> V {
  promise(() => {
    if truthy(
        @host.checked(() => {
          call(make(global_value("RegExp"), [v("\\.docx$"), v("i")]), "test", [
            name,
          ])
        }),
      ) {
      let mut rows : V = undef()
      wait(() => {
        invoke(prop(prop(api_bindings, "dependency_0"), "wordBody"), [
          bytes,
          v(fn(xml : V) -> V {
            ({
              rows = call(word_rows(parse(xml)), "map", [
                v(fn(arg_0 : V) -> V {
                  let group_1690 : V = arg_0
                  let text : V = prop(group_1690, "text")
                  let depth : V = prop(group_1690, "depth")
                  let editable : V = prop(group_1690, "editable")
                  return obj([
                    ("text", text),
                    ("depth", depth),
                    ("editable", editable),
                  ])
                }),
              ])
              rows
            })
            |> ignore
            undef()
          }),
        ])
      })
      |> ignore
      return obj([("rows", rows), ("type", v("word"))])
    }
    if truthy(
        @host.checked(() => {
          call(make(global_value("RegExp"), [v("\\.pptx$"), v("i")]), "test", [
            name,
          ])
        }),
      ) {
      let rows : V = sequence([])
      wait(() => {
        invoke(prop(prop(api_bindings, "dependency_0"), "wordBody"), [
          bytes,
          v(fn(xml : V) -> V {
            let doc : V = parse(xml)
            let text : V = call(
              call(global_value("Array"), "from", [
                call(doc, "getElementsByTagNameNS", [v("*"), v("t")]),
                v(fn(n : V) -> V { return prop(n, "textContent") }),
              ]),
              "join",
              [v("\n")],
            )
            call(rows, "push", [
              obj([("depth", v(1)), ("text", text), ("editable", v(false))]),
            ])
            |> ignore
            undef()
          }),
          v(true),
        ])
      })
      |> ignore
      return obj([("rows", rows), ("type", v("slides"))])
    }
    if truthy(
        @host.checked(() => {
          v(
            !truthy(
              call(
                make(global_value("RegExp"), [
                  v("\\.(md|markdown|tsv|csv|txt)$"),
                  v("i"),
                ]),
                "test",
                [name],
              ),
            ),
          )
        }),
      ) {
      return @host.reject(
        invoke(global_value("Error"), [
          v("请从下方下载原件或在 MoonDesk 打开。"),
        ]),
      )
    }
    let text : V = @host.checked(() => {
      call(
        make(global_value("TextDecoder"), [
          v("utf-8"),
          obj([("fatal", v(true)), ("ignoreBOM", v(true))]),
        ]),
        "decode",
        [bytes],
      )
    })
    return @host.checked(() => {
      obj([
        ("type", v("text")),
        (
          "rows",
          call(
            call(text, "split", [
              make(global_value("RegExp"), [v("\\r\\n?|\\n"), v("")]),
            ]),
            "map",
            [
              v(fn(text : V) -> V {
                return obj([
                  ("text", text),
                  ("editable", v(true)),
                  (
                    "depth",
                    fallback(
                      opt(
                        optional_lookup(
                          call(
                            make(global_value("RegExp"), [
                              v("^#{1,6}(?=\\s)"),
                              v(""),
                            ]),
                            "exec",
                            [text],
                          ),
                          v(0),
                        ),
                        "length",
                      ),
                      () => v(0),
                    ),
                  ),
                ])
              }),
            ],
          ),
        ),
        (
          "breaks",
          fallback(
            call(text, "match", [
              make(global_value("RegExp"), [v("\\r\\n?|\\n"), v("g")]),
            ]),
            () => sequence([]),
          ),
        ),
      ])
    })
  })
}

///|
fn change_runs(nodes : V, before : V, after : V) -> V {
  let mut left : V = v(0)
  let mut right : V = v(0)
  while truthy(
          then_value(v(number(left) < scalar(before, "length")), () => {
            v(same(lookup(before, left), lookup(after, left)))
          }),
        ) {
    ({
      let prior = left
      ({
        left = combine(left, v(1))
        left
      })
      |> ignore
      prior
    })
    |> ignore
  }
  while truthy(
          then_value(
            v(
              number(right) <
              number(
                call(global_value("Math"), "min", [
                  prop(before, "length"),
                  prop(after, "length"),
                ]),
              ) -
              number(left),
            ),
            () => {
              v(
                same(
                  call(before, "at", [v(-1.0 - number(right))]),
                  call(after, "at", [v(-1.0 - number(right))]),
                ),
              )
            },
          ),
        ) {
    ({
      let prior = right
      ({
        right = combine(right, v(1))
        right
      })
      |> ignore
      prior
    })
    |> ignore
  }
  if truthy(
      then_value(v(same(left, v(scalar(before, "length") - number(right)))), () => {
        prop(before, "length")
      }),
    ) {
    if truthy(v(number(left) > 0.0)) {
      ({
        let prior = left
        ({
          left = v(number(left) - number(v(1)))
          left
        })
        |> ignore
        prior
      })
      |> ignore
    } else {
      ({
        let prior = right
        ({
          right = v(number(right) - number(v(1)))
          right
        })
        |> ignore
        prior
      })
      |> ignore
    }
  }
  if truthy(v(!truthy(prop(before, "length")))) {
    put(lookup(nodes, v(0)), "textContent", after) |> ignore
    call(lookup(nodes, v(0)), "setAttributeNS", [
      v("http://www.w3.org/XML/1998/namespace"),
      v("xml:space"),
      v("preserve"),
    ])
    |> ignore
  } else {
    invoke(prop(prop(api_bindings, "dependency_0"), "replaceRuns"), [
      nodes,
      left,
      v(scalar(before, "length") - number(left) - number(right)),
      call(after, "slice", [left, v(scalar(after, "length") - number(right))]),
    ])
    |> ignore
  }
  undef()
}

///|
fn serialize(doc : V, bytes : V, lines : V) -> V {
  promise(() => {
    if truthy(v(same(prop(doc, "type"), v("text")))) {
      return @host.checked(() => {
        call(make(global_value("TextEncoder"), []), "encode", [
          call(
            call(lines, "map", [
              v(fn(line : V, i : V) -> V {
                return combine(
                  line,
                  fallback(lookup(prop(doc, "breaks"), i), () => v("")),
                )
              }),
            ]),
            "join",
            [v("")],
          ),
        ])
      })
    }
    if truthy(v(!same(prop(doc, "type"), v("word")))) {
      return @host.reject(
        invoke(global_value("Error"), [v("请在 MoonDesk 编辑此格式。")]),
      )
    }
    return @host.checked(() => {
      invoke(prop(prop(api_bindings, "dependency_0"), "wordBody"), [
        bytes,
        v(fn(xml : V) -> V {
          let tree : V = parse(xml)
          let rows : V = word_rows(tree)
          if truthy(v(!same(prop(lines, "length"), prop(rows, "length")))) {
            return throw_value(
              invoke(global_value("Error"), [
                v("文档结构已变，请重新读取。"),
              ]),
            )
          }
          call(rows, "forEach", [
            v(fn(arg_0 : V, i : V) -> V {
              let group_3561 : V = arg_0
              let text : V = prop(group_3561, "text")
              let nodes : V = prop(group_3561, "nodes")
              let editable : V = prop(group_3561, "editable")
              if truthy(v(same(lookup(lines, i), text))) {
                return undef()
              }
              if truthy(
                  fallback(v(!truthy(editable)), () => {
                    call(
                      make(global_value("RegExp"), [
                        v("[\\u0000-\\u001f]"),
                        v(""),
                      ]),
                      "test",
                      [lookup(lines, i)],
                    )
                  }),
                ) {
                return throw_value(
                  invoke(global_value("Error"), [
                    v(
                      "含复杂格式或换行的段落请在 MoonDesk 编辑。",
                    ),
                  ]),
                )
              }
              change_runs(nodes, text, lookup(lines, i)) |> ignore
              undef()
            }),
          ])
          |> ignore
          return call(
            make(global_value("XMLSerializer"), []),
            "serializeToString",
            [tree],
          )
        }),
      ])
    })
  })
}

///|
fn candidate(file : V, bytes : V, sha256 : V) -> V {
  return obj([
    ("name", prop(file, "name")),
    ("data", invoke(prop(prop(api_bindings, "dependency_0"), "b64"), [bytes])),
    ("sha256", sha256),
  ])
}

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  @host.set_thrower(prop(bindings, "throwValue"))
  obj([
    ("digest", v(digest)),
    ("verified", v(verified)),
    ("manuscript", v(manuscript)),
    ("changeRuns", v(change_runs)),
    ("serialize", v(serialize)),
    ("candidate", v(candidate)),
  ])
}
