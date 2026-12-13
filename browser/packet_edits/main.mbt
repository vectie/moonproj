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
  then_value,
  default_value,
  wait,
  promise,
  scalar,
  throw_value,
  wrap_async,
  fallthrough,
}

///|
let utf8 : Ref[V] = Ref(undef())

///|
let encode : Ref[V] = Ref(undef())

///|
let view : Ref[V] = Ref(undef())

///|
let u16 : Ref[V] = Ref(undef())

///|
let u32 : Ref[V] = Ref(undef())

///|
let set : Ref[V] = Ref(undef())

///|
let join : Ref[V] = Ref(undef())

///|
// ZIP uses unsigned CRC-32. Double::to_int clamps the high bit, corrupting
// the polynomial and rejecting otherwise valid compressed document parts.
let crc_table : FixedArray[UInt32] = FixedArray::makei(256, i => {
  let mut bits = i.reinterpret_as_uint()
  for _ in 0..<8 {
    bits = (bits >> 1) ^ (if (bits & 1U) == 1U { 0xedb88320U } else { 0U })
  }
  bits
})

///|
fn crc32(bytes : V) -> V {
  let octets : Bytes = bytes.cast()
  let mut crc = 0xffffffffU
  for byte in octets {
    let index = ((crc ^ byte.to_uint()) & 255U).reinterpret_as_int()
    crc = (crc >> 8) ^ crc_table[index]
  }
  v(crc.lnot().to_double())
}

///|
fn deflate(bytes : V, compress : V) -> V {
  promise(() => {
    let stream : V = if truthy(compress) {
      global_value("CompressionStream")
    } else {
      global_value("DecompressionStream")
    }
    let stream : V = @host.checked(() => {
      call(
        call(make(global_value("Blob"), [sequence([bytes])]), "stream", []),
        "pipeThrough",
        [make(stream, [v("deflate-raw")])],
      )
    })
    let chunks : V = sequence([])
    let mut size : V = v(0)
    let reader : V = @host.checked(() => call(stream, "getReader", []))
    while true {
      let group_1086 : V = wait(() => call(reader, "read", []))
      let done : V = prop(group_1086, "done")
      let value : V = prop(group_1086, "value")
      if truthy(done) {
        return @host.checked(() => invoke(join.val, [chunks]))
      }
      if truthy(
          v(
            number(
              {
                size = combine(size, prop(value, "length"))
                size
              },
            ) >
            32.0 * 1024.0 * 1024.0,
          ),
        ) {
        wait(() => call(reader, "cancel", [])) |> ignore
        return @host.reject(
          make(global_value("Error"), [
            v("正文过大，请使用 MoonDesk 编辑副本。"),
          ]),
        )
      }
      @host.checked(() => call(chunks, "push", [value])) |> ignore
    }
    undef()
  })
}

///|
fn check(ok : V) -> V {
  if truthy(v(!truthy(ok))) {
    return throw_value(
      make(global_value("Error"), [
        v("无法无损处理这份 Word，请在 MoonDesk 编辑副本。"),
      ]),
    )
  }
  undef()
}

///|
fn word_body(bytes : V, transform : V, arg_2 : V) -> V {
  promise(() => {
    let slides : V = default_value(arg_2, () => v(false))
    let end : V = v(scalar(bytes, "length") - 22.0)
    @host.checked(() => {
      check(
        then_value(v(number(end) > 0.0), () => {
          v(same(invoke(u32.val, [bytes, end]), v(101010256)))
        }),
      )
    })
    |> ignore
    let dir : V = @host.checked(() => {
      invoke(u32.val, [bytes, combine(end, v(16))])
    })
    let parts : V = sequence([])
    let mut pos : V = dir
    for n = invoke(u16.val, [bytes, combine(end, v(10))])
        truthy(n)
        n = v(number(n) - 1.0) {
      @host.checked(() => {
        check(
          then_value(v(same(invoke(u32.val, [bytes, pos]), v(33639248))), () => {
            v(
              !truthy(
                v(
                  number(invoke(u16.val, [bytes, combine(pos, v(8))])).to_int() &
                  number(v(1)).to_int(),
                ),
              ),
            )
          }),
        )
      })
      |> ignore
      let name_len : V = @host.checked(() => {
        invoke(u16.val, [bytes, combine(pos, v(28))])
      })
      let name : V = @host.checked(() => {
        call(utf8.val, "decode", [
          call(bytes, "subarray", [
            combine(pos, v(46)),
            combine(combine(pos, v(46)), name_len),
          ]),
        ])
      })
      @host.checked(() => {
        check(
          v(
            !truthy(
              call(
                make(global_value("RegExp"), [v("^_xmlsignatures\\/"), v("i")]),
                "test",
                [name],
              ),
            ),
          ),
        )
      })
      |> ignore
      @host.checked(() => {
        call(parts, "push", [
          obj([
            ("name", name),
            ("pos", pos),
            ("offset", invoke(u32.val, [bytes, combine(pos, v(42))])),
          ]),
        ])
      })
      |> ignore
      @host.checked(() => {
        pos = combine(
          pos,
          combine(
            combine(
              combine(v(46), name_len),
              invoke(u16.val, [bytes, combine(pos, v(30))]),
            ),
            invoke(u16.val, [bytes, combine(pos, v(32))]),
          ),
        )
        pos
      })
      |> ignore
    }
    @host.checked(() => check(v(same(pos, end)))) |> ignore
    if truthy(slides) {
      let pages : V = @host.checked(() => {
        call(
          call(parts, "filter", [
            v(fn(p : V) -> V {
              return call(
                make(global_value("RegExp"), [
                  v("^ppt\\/slides\\/slide\\d+\\.xml$"),
                  v(""),
                ]),
                "test",
                [prop(p, "name")],
              )
            }),
          ]),
          "sort",
          [
            v(fn(a : V, b : V) -> V {
              return call(prop(a, "name"), "localeCompare", [
                prop(b, "name"),
                v("en"),
                obj([("numeric", v(true))]),
              ])
            }),
          ],
        )
      })
      @host.checked(() => check(v(scalar(pages, "length") > 0.0))) |> ignore
      for page in entries(pages) {
        wait(() => office_part(bytes, dir, end, parts, page, transform))
        |> ignore
      }
      return bytes
    }
    let docs : V = @host.checked(() => {
      call(parts, "filter", [
        v(fn(p : V) -> V {
          return v(same(prop(p, "name"), v("word/document.xml")))
        }),
      ])
    })
    @host.checked(() => check(v(same(prop(docs, "length"), v(1))))) |> ignore
    return @host.checked(() => {
      office_part(bytes, dir, end, parts, lookup(docs, v(0)), transform)
    })
  })
}

///|
fn office_part(
  bytes : V,
  dir : V,
  end : V,
  parts : V,
  arg_4 : V,
  transform : V,
) -> V {
  promise(() => {
    let group_2605 : V = arg_4
    let offset : V = prop(group_2605, "offset")
    let central : V = prop(group_2605, "pos")
    @host.checked(() => {
      check(v(same(invoke(u32.val, [bytes, offset]), v(67324752))))
    })
    |> ignore
    let start : V = @host.checked(() => {
      combine(
        combine(
          combine(offset, v(30)),
          invoke(u16.val, [bytes, combine(offset, v(26))]),
        ),
        invoke(u16.val, [bytes, combine(offset, v(28))]),
      )
    })
    let finish : V = @host.checked(() => {
      combine(start, invoke(u32.val, [bytes, combine(central, v(20))]))
    })
    let next : V = @host.checked(() => {
      call(
        global_value("Math"),
        "min",
        spread([
          sequence([dir]),
          v(
            call(global_value("Array"), "from", [
              call(
                call(parts, "filter", [
                  v(fn(p : V) -> V {
                    return v(number(prop(p, "offset")) > number(offset))
                  }),
                ]),
                "map",
                [v(fn(p : V) -> V { return prop(p, "offset") })],
              ),
            ]),
          ),
        ]).cast(),
      )
    })
    let method_value : V = @host.checked(() => {
      invoke(u16.val, [bytes, combine(central, v(10))])
    })
    @host.checked(() => {
      check(
        then_value(call(sequence([v(0), v(8)]), "includes", [method_value]), () => {
          v(number(finish) <= number(next))
        }),
      )
    })
    |> ignore
    let src : V = @host.checked(() => call(bytes, "subarray", [start, finish]))
    let raw_value : V = if truthy(method_value) {
      wait(() => deflate(src, v(false)))
    } else {
      src
    }
    @host.checked(() => {
      check(
        v(
          same(
            crc32(raw_value),
            invoke(u32.val, [bytes, combine(central, v(16))]),
          ),
        ),
      )
    })
    |> ignore
    let xml : V = @host.checked(() => {
      invoke(transform, [call(utf8.val, "decode", [raw_value])])
    })
    if truthy(v(!@host.exists(xml))) {
      return bytes
    }
    let changed : V = @host.checked(() => invoke(encode.val, [xml]))
    let data : V = if truthy(method_value) {
      wait(() => deflate(changed, v(true)))
    } else {
      changed
    }
    let header : V = @host.checked(() => {
      make(global_value("Uint8Array"), [
        call(bytes, "subarray", [offset, start]),
      ])
    })
    let footer : V = @host.checked(() => {
      make(global_value("Uint8Array"), [call(bytes, "subarray", [dir])])
    })
    let diff : V = v(
      number(combine(start, prop(data, "length"))) - number(next),
    )
    let crc : V = @host.checked(() => crc32(changed))
    @host.checked(() => {
      put(
        header,
        string(v(6)),
        v(
          number(lookup(header, v(6))).to_int() &
          number(v(number(v(8)).to_int().lnot())).to_int(),
        ),
      )
    })
    |> ignore
    @host.checked(() => {
      put(
        footer,
        string(combine(v(number(central) - number(dir)), v(8))),
        v(
          number(
            lookup(footer, combine(v(number(central) - number(dir)), v(8))),
          ).to_int() &
          number(v(number(v(8)).to_int().lnot())).to_int(),
        ),
      )
    })
    |> ignore
    for
      element_3659 in entries(
        sequence([
          sequence([header, v(14)]),
          sequence([footer, combine(v(number(central) - number(dir)), v(16))]),
        ]),
      ) {
      let group_3659 : V = element_3659
      let block : V = opt(group_3659, "0")
      let i : V = opt(group_3659, "1")
      @host.checked(() => invoke(set.val, [block, i, crc])) |> ignore
      @host.checked(() => {
        invoke(set.val, [block, combine(i, v(4)), prop(data, "length")])
      })
      |> ignore
      @host.checked(() => {
        invoke(set.val, [block, combine(i, v(8)), prop(changed, "length")])
      })
      |> ignore
    }
    for p in entries(parts) {
      if truthy(v(number(prop(p, "offset")) > number(offset))) {
        @host.checked(() => {
          invoke(set.val, [
            footer,
            combine(v(number(prop(p, "pos")) - number(dir)), v(42)),
            combine(prop(p, "offset"), diff),
          ])
        })
        |> ignore
      }
    }
    @host.checked(() => {
      invoke(set.val, [
        footer,
        combine(v(number(end) - number(dir)), v(16)),
        combine(dir, diff),
      ])
    })
    |> ignore
    return @host.checked(() => {
      invoke(join.val, [
        sequence([
          call(bytes, "subarray", [v(0), offset]),
          header,
          data,
          call(bytes, "subarray", [next, dir]),
          footer,
        ]),
      ])
    })
  })
}

///|
fn unique(lines : V, quote : V) -> V {
  if truthy(v(!truthy(call(quote, "trim", [])))) {
    return throw_value(
      make(global_value("Error"), [v("请先填写要修改的原文。")]),
    )
  }
  let mut match_value : V = undef()
  for element_4187 in entries(call(lines, "entries", [])) {
    let group_4187 : V = element_4187
    let index : V = opt(group_4187, "0")
    let line : V = opt(group_4187, "1")
    let at : V = call(line, "indexOf", [quote])
    if truthy(v(number(at) < 0.0)) {
      continue
    }
    if truthy(
        fallback(match_value, () => {
          v(number(call(line, "indexOf", [quote, combine(at, v(1))])) >= 0.0)
        }),
      ) {
      return throw_value(
        make(global_value("Error"), [
          v("有多处相同原文，请多选几个字。"),
        ]),
      )
    }
    ({
      match_value = obj([("index", index), ("at", at)])
      match_value
    })
    |> ignore
  }
  if truthy(v(!truthy(match_value))) {
    return throw_value(
      make(global_value("Error"), [
        v("未找到这段原文，请核对文字和标点。"),
      ]),
    )
  }
  return match_value
}

///|
fn replace_runs(nodes : V, start : V, length : V, after : V) -> V {
  let mut pos : V = v(0)
  let end : V = combine(start, length)
  for node in entries(nodes) {
    let text : V = prop(node, "textContent")
    let next : V = combine(pos, prop(text, "length"))
    if truthy(
        then_value(v(number(pos) < number(end)), () => {
          v(number(next) > number(start))
        }),
      ) {
      put(
        node,
        "textContent",
        combine(
          if truthy(v(number(pos) <= number(start))) {
            combine(
              call(text, "slice", [v(0), v(number(start) - number(pos))]),
              after,
            )
          } else {
            v("")
          },
          if truthy(v(number(next) > number(end))) {
            call(text, "slice", [v(number(end) - number(pos))])
          } else {
            v("")
          },
        ),
      )
      |> ignore
      call(node, "setAttributeNS", [
        v("http://www.w3.org/XML/1998/namespace"),
        v("xml:space"),
        v("preserve"),
      ])
      |> ignore
    }
    ({
      pos = next
      pos
    })
    |> ignore
  }
  undef()
}

///|
fn revise_xml(xml : V, before : V, after : V) -> V {
  let doc : V = call(make(global_value("DOMParser"), []), "parseFromString", [
    xml,
    v("application/xml"),
  ])
  let w : V = prop(prop(doc, "documentElement"), "namespaceURI")
  check(
    then_value(
      then_value(
        v(same(prop(prop(doc, "documentElement"), "localName"), v("document"))),
        () => w,
      ),
      () => {
        v(
          !truthy(
            call(
              make(global_value("RegExp"), [v("[\\r\\n\\t]"), v("")]),
              "test",
              [after],
            ),
          ),
        )
      },
    ),
  )
  |> ignore
  let paragraphs : V = call(global_value("Array"), "from", [
    call(doc, "getElementsByTagNameNS", [w, v("p")]),
  ])
  let nodes : V = call(paragraphs, "map", [
    v(fn(p : V) -> V {
      return call(global_value("Array"), "from", [
        call(p, "getElementsByTagNameNS", [w, v("t")]),
      ])
    }),
  ])
  let group_5391 : V = unique(
    call(nodes, "map", [
      v(fn(row : V) -> V {
        return call(
          call(row, "map", [v(fn(n : V) -> V { return prop(n, "textContent") })]),
          "join",
          [v("")],
        )
      }),
    ]),
    before,
  )
  let index : V = prop(group_5391, "index")
  let at : V = prop(group_5391, "at")
  let complex : V = sequence([
    v("br"),
    v("tab"),
    v("fldChar"),
    v("del"),
    v("ins"),
    v("p"),
    v("drawing"),
    v("instrText"),
    v("cr"),
  ])
  check(
    v(
      !truthy(
        call(complex, "some", [
          v(fn(tag : V) -> V {
            return prop(
              call(lookup(paragraphs, index), "getElementsByTagNameNS", [w, tag]),
              "length",
            )
          }),
        ]),
      ),
    ),
  )
  |> ignore
  replace_runs(lookup(nodes, index), at, prop(before, "length"), after)
  |> ignore
  return call(make(global_value("XMLSerializer"), []), "serializeToString", [
    doc,
  ])
}

///|
fn b64(bytes : V) -> V {
  let mut text : V = v("")
  for i = v(0)
      truthy(v(number(i) < scalar(bytes, "length")))
      i = combine(i, v(16384)) {
    ({
      text = combine(
        text,
        call(
          global_value("String"),
          "fromCharCode",
          spread([
            v(
              call(global_value("Array"), "from", [
                call(bytes, "subarray", [i, combine(i, v(16384))]),
              ]),
            ),
          ]).cast(),
        ),
      )
      text
    })
    |> ignore
  }
  return invoke(global_value("btoa"), [text])
}

///|
fn revise(name : V, bytes : V, before : V, after : V) -> V {
  promise(() => {
    if truthy(@host.checked(() => v(!truthy(call(after, "trim", []))))) {
      return @host.reject(
        make(global_value("Error"), [v("请填写改后文字。")]),
      )
    }
    if truthy(
        @host.checked(() => {
          call(make(global_value("RegExp"), [v("\\.docx$"), v("i")]), "test", [
            name,
          ])
        }),
      ) {
      return @host.checked(() => {
        word_body(
          bytes,
          v(fn(xml : V) -> V { return revise_xml(xml, before, after) }),
          undef(),
        )
      })
    }
    if truthy(
        @host.checked(() => {
          v(
            !truthy(
              call(
                make(global_value("RegExp"), [
                  v("\\.(md|txt|csv|tsv|markdown)$"),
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
        make(global_value("Error"), [
          v("此格式请在 MoonDesk 编辑副本。"),
        ]),
      )
    }
    let text : V = @host.checked(() => call(utf8.val, "decode", [bytes]))
    let group_6309 : V = @host.checked(() => unique(sequence([text]), before))
    let at : V = prop(group_6309, "at")
    return @host.checked(() => {
      invoke(encode.val, [
        combine(
          combine(call(text, "slice", [v(0), at]), after),
          call(text, "slice", [combine(at, prop(before, "length"))]),
        ),
      ])
    })
  })
}

///|
fn revise_packet(arg_0 : V) -> V {
  promise(() => {
    let group_6619 : V = arg_0
    let files : V = prop(group_6619, "files")
    let report : V = prop(group_6619, "report")
    let reply : V = prop(group_6619, "reply")
    let result_value : V = sequence([])
    let mut total : V = v(0)
    let append : V = v(fn(file : V, bytes : V) -> V {
      promise(() => {
        @host.checked(() => {
          total = combine(total, prop(bytes, "length"))
          total
        })
        |> ignore
        if truthy(
            fallback(v(number(total) > 10.0 * 1024.0 * 1024.0), () => {
              v(scalar(result_value, "length") >= 12.0)
            }),
          ) {
          return @host.reject(
            make(global_value("Error"), [
              v("整套成果限 12 份、10 MiB。请缩小文件后重试。"),
            ]),
          )
        }
        let hash : V = make(global_value("Uint8Array"), [
          wait(() => {
            call(prop(global_value("crypto"), "subtle"), "digest", [
              v("SHA-256"),
              bytes,
            ])
          }),
        ])
        @host.checked(() => {
          call(result_value, "push", [
            merge([
              obj([]),
              file,
              obj([
                ("data", b64(bytes)),
                (
                  "sha256",
                  call(
                    call(global_value("Array"), "from", [
                      hash,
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
              ]),
            ]),
          ])
        })
        |> ignore
        undef()
      })
    })
    let mut changed : V = v(false)
    for element_7120 in entries(files) {
      let group_7120 : V = element_7120
      let name : V = prop(group_7120, "name")
      let data : V = prop(group_7120, "data")
      let fulfills : V = prop(group_7120, "fulfills")
      let sha256 : V = prop(group_7120, "sha256")
      let edit : V = prop(group_7120, "edit")
      let mut bytes : V = @host.checked(() => {
        call(global_value("Uint8Array"), "from", [
          invoke(global_value("atob"), [data]),
          v(fn(ch : V) -> V { return call(ch, "charCodeAt", [v(0)]) }),
        ])
      })
      if truthy(
          then_value(edit, () => {
            v(!same(prop(edit, "before"), prop(edit, "after")))
          }),
        ) {
        let attempted = wrap_async(() => {
          ({
            bytes = wait(() => {
              revise(name, bytes, prop(edit, "before"), prop(edit, "after"))
            })
            bytes
          })
          |> ignore
          @host.checked(() => {
            changed = v(true)
            changed
          })
          |> ignore
          fallthrough
        })
        match attempted {
          Ok(value) => if !same(value, fallthrough) { return value }
          Err(thrown) => {
            let e = thrown
            return @host.reject(
              make(global_value("Error"), [
                combine(
                  combine(name, v("：")),
                  if truthy(v(same(prop(e, "name"), v("Error")))) {
                    prop(e, "message")
                  } else {
                    v("无法读取，请使用 MoonDesk 编辑副本。")
                  },
                ),
              ]),
            )
          }
        }
      }
      wait(() => {
        invoke(append, [
          obj([
            ("name", name),
            ("fulfills", fulfills),
            ("base_report", report),
            ("base_sha256", sha256),
          ]),
          bytes,
        ])
      })
      |> ignore
    }
    if truthy(@host.checked(() => call(reply, "trim", []))) {
      let mut name : V = v("回复.txt")
      for n = v(2)
          truthy(
           call(files, "some", [
             v(fn(f : V) -> V { return v(same(prop(f, "name"), name)) }),
           ]),
         )
          n = v(number(n) + 1.0) {
        @host.checked(() => {
          name = combine(combine(v("回复-"), n), v(".txt"))
          name
        })
        |> ignore
      }
      wait(() => {
        invoke(append, [obj([("name", name)]), invoke(encode.val, [reply])])
      })
      |> ignore
    } else if truthy(v(!truthy(changed))) {
      return @host.reject(
        make(global_value("Error"), [
          v(
            "文件没有变化。请改写一处或补充回复，也可以直接验收当前版本。",
          ),
        ]),
      )
    }
    return result_value
  })
}

///|
fn archive_lines(name : V, data : V, digest : V) -> V {
  promise(() => {
    let bytes : V = @host.checked(() => {
      call(global_value("Uint8Array"), "from", [
        invoke(global_value("atob"), [data]),
        v(fn(ch : V) -> V { return call(ch, "charCodeAt", [v(0)]) }),
      ])
    })
    let hash : V = make(global_value("Uint8Array"), [
      wait(() => {
        call(prop(global_value("crypto"), "subtle"), "digest", [
          v("SHA-256"),
          bytes,
        ])
      }),
    ])
    if truthy(
        @host.checked(() => {
          v(
            !same(
              call(
                call(global_value("Array"), "from", [
                  hash,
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
              digest,
            ),
          )
        }),
      ) {
      return @host.reject(
        make(global_value("Error"), [v("无法核对该版本，请重试。")]),
      )
    }
    let mut lines : V = undef()
    if truthy(
        @host.checked(() => {
          call(make(global_value("RegExp"), [v("\\.docx$"), v("i")]), "test", [
            name,
          ])
        }),
      ) {
      wait(() => {
        word_body(
          bytes,
          v(fn(xml : V) -> V {
            let doc : V = call(
              make(global_value("DOMParser"), []),
              "parseFromString",
              [xml, v("application/xml")],
            )
            let w : V = prop(prop(doc, "documentElement"), "namespaceURI")
            check(
              then_value(
                v(
                  same(
                    prop(prop(doc, "documentElement"), "localName"),
                    v("document"),
                  ),
                ),
                () => w,
              ),
            )
            |> ignore
            ({
              lines = call(global_value("Array"), "from", [
                call(doc, "getElementsByTagNameNS", [w, v("p")]),
                v(fn(p : V) -> V {
                  return call(
                    call(global_value("Array"), "from", [
                      call(p, "getElementsByTagNameNS", [w, v("t")]),
                      v(fn(n : V) -> V { return prop(n, "textContent") }),
                    ]),
                    "join",
                    [v("")],
                  )
                }),
              ])
              lines
            })
            |> ignore
            undef()
          }),
          undef(),
        )
      })
      |> ignore
    } else if truthy(
        @host.checked(() => {
          call(
            make(global_value("RegExp"), [
              v("\\.(md|markdown|txt|tsv|csv)$"),
              v("i"),
            ]),
            "test",
            [name],
          )
        }),
      ) {
      @host.checked(() => {
        lines = call(call(utf8.val, "decode", [bytes]), "split", [
          make(global_value("RegExp"), [v("\\r\\n?|\\n"), v("")]),
        ])
        lines
      })
      |> ignore
    } else {
      return @host.reject(
        make(global_value("Error"), [v("此文件请下载后查看。")]),
      )
    }
    return lines
  })
}

///|
fn locate_passage(name : V, data : V, digest : V, quote : V) -> V {
  promise(() => {
    let lines : V = wait(() => archive_lines(name, data, digest))
    let group_9101 : V = @host.checked(() => unique(lines, quote))
    let index : V = prop(group_9101, "index")
    let at : V = prop(group_9101, "at")
    return @host.checked(() => {
      obj([
        ("number", combine(index, v(1))),
        (
          "before",
          call(lookup(lines, index), "slice", [
            call(global_value("Math"), "max", [v(0), v(number(at) - 100.0)]),
            at,
          ]),
        ),
        ("quote", quote),
        (
          "after",
          call(lookup(lines, index), "slice", [
            combine(at, prop(quote, "length")),
            combine(combine(at, prop(quote, "length")), v(100)),
          ]),
        ),
      ])
    })
  })
}

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  @host.set_thrower(prop(bindings, "throwValue"))
  utf8.val = make(global_value("TextDecoder"), [
    v("utf-8"),
    obj([("fatal", v(true)), ("ignoreBOM", v(true))]),
  ])
  encode.val = v(fn(text : V) -> V {
    return call(make(global_value("TextEncoder"), []), "encode", [text])
  })
  view.val = v(fn(bytes : V) -> V {
    return make(global_value("DataView"), [
      prop(bytes, "buffer"),
      prop(bytes, "byteOffset"),
      prop(bytes, "byteLength"),
    ])
  })
  u16.val = v(fn(b : V, i : V) -> V {
    return call(invoke(view.val, [b]), "getUint16", [i, v(true)])
  })
  u32.val = v(fn(b : V, i : V) -> V {
    return call(invoke(view.val, [b]), "getUint32", [i, v(true)])
  })
  set.val = v(fn(b : V, i : V, n : V) -> V {
    return call(invoke(view.val, [b]), "setUint32", [i, n, v(true)])
  })
  join.val = v(fn(parts : V) -> V {
    promise(() => {
      return make(global_value("Uint8Array"), [
        wait(() => call(make(global_value("Blob"), [parts]), "arrayBuffer", [])),
      ])
    })
  })
  obj([
    ("wordBody", v(word_body)),
    ("unique", v(unique)),
    ("replaceRuns", v(replace_runs)),
    ("b64", v(b64)),
    ("revisePacket", v(revise_packet)),
    ("archiveLines", v(archive_lines)),
    ("locatePassage", v(locate_passage)),
  ])
}
