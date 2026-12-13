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
  entries,
  spread,
  fallback,
  then_value,
  default_value,
  optional_method,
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
let api_bindings : V = obj([])

///|
let node : Ref[V] = Ref(undef())

///|
let button : Ref[V] = Ref(undef())

///|
let read : Ref[V] = Ref(undef())

///|
let remember : Ref[V] = Ref(undef())

///|
let file_key : Ref[V] = Ref(undef())

///|
let version_key : Ref[V] = Ref(undef())

///|
let slides : Ref[V] = Ref(undef())

///|
fn choose_source(spec : V, last : V) -> V {
  let sources : V = call(prop(spec, "sources"), "filter", [
    v(fn(f : V) -> V { return v(same(prop(f, "kind"), v("source"))) }),
  ])
  return fallback(
    fallback(
      call(sources, "find", [
        v(fn(f : V) -> V { return v(same(invoke(file_key.val, [f]), last)) }),
      ]),
      () => {
        call(sources, "find", [v(fn(f : V) -> V { return prop(f, "primary") })])
      },
    ),
    () => lookup(sources, v(0)),
  )
}

///|
fn locate_change(spec : V, file : V, suggestion : V, lines : V) -> V {
  let current_value : V = call(prop(spec, "reports"), "find", [
    v(fn(r : V) -> V { return prop(r, "team") }),
  ])
  let pinned : V = then_value(
    v(
      same(
        opt(current_value, "id"),
        combine(v("DELIVERY-"), prop(spec, "execution")),
      ),
    ),
    () => v(!truthy(v(!truthy(prop(spec, "execution"))))),
  )
  if truthy(
      fallback(
        fallback(
          fallback(
            fallback(
              fallback(v(!truthy(current_value)), () => {
                v(!same(prop(suggestion, "report"), prop(current_value, "id")))
              }),
              () => {
                v(
                  !truthy(
                    call(prop(current_value, "files"), "some", [
                      v(fn(f : V) -> V {
                        return v(
                          same(
                            invoke(version_key.val, [f]),
                            invoke(version_key.val, [suggestion]),
                          ),
                        )
                      }),
                    ]),
                  ),
                )
              },
            ),
            () => v(!same(prop(file, "kind"), v("source"))),
          ),
          () => {
            v(
              !truthy(
                call(prop(spec, "sources"), "some", [
                  v(fn(f : V) -> V {
                    return v(
                      same(
                        invoke(file_key.val, [f]),
                        invoke(file_key.val, [file]),
                      ),
                    )
                  }),
                ]),
              ),
            )
          },
        ),
        () => {
          if truthy(prop(suggestion, "base")) {
            v(!same(prop(suggestion, "base"), prop(file, "sha256")))
          } else {
            fallback(v(!truthy(pinned)), () => {
              v(!same(prop(suggestion, "name"), prop(file, "name")))
            })
          }
        },
      ),
    ) {
    return throw_value(
      invoke(global_value("Error"), [
        v("建议未绑定这份原稿。请对照交回版手动核对。"),
      ]),
    )
  }
  if truthy(
      fallback(v(!truthy(call(prop(suggestion, "replacement"), "trim", []))), () => {
        v(same(prop(suggestion, "original"), prop(suggestion, "replacement")))
      }),
    ) {
    return throw_value(
      invoke(global_value("Error"), [v("没有可应用的替换文字。")]),
    )
  }
  return invoke(prop(prop(api_bindings, "dependency_0"), "unique"), [
    lines,
    prop(suggestion, "original"),
  ])
}

///|
fn json(url : V, data : V) -> V {
  promise(() => {
    let res : V = wait(() => {
      invoke(global_value("fetch"), [
        url,
        if truthy(data) {
          obj([
            ("method", v("POST")),
            ("headers", obj([("Content-Type", v("application/json"))])),
            ("body", call(global_value("JSON"), "stringify", [data])),
          ])
        } else {
          obj([])
        },
      ])
    })
    let body : V = wait(() => call(res, "json", []))
    if truthy(v(!truthy(prop(res, "ok")))) {
      return @host.reject(
        invoke(global_value("Error"), [
          if truthy(v(same(v(type_name(prop(body, "error"))), v("string")))) {
            prop(body, "error")
          } else {
            v("读取失败，请重试。")
          },
        ]),
      )
    }
    return body
  })
}

///|
fn copy(spec : V, file : V, action : V, arg_3 : V) -> V {
  let fields : V = default_value(arg_3, () => obj([]))
  return json(
    combine(
      combine(
        combine(
          combine(
            v("/api/company/plan/tasks/"),
            invoke(global_value("encodeURIComponent"), [prop(spec, "task")]),
          ),
          v("/"),
        ),
        action,
      ),
      v("-copy"),
    ),
    merge([
      obj([
        ("file_source", prop(file, "source")),
        ("name", prop(file, "name")),
        ("sha256", prop(file, "sha256")),
        ("authority", prop(spec, "authority")),
      ]),
      fields,
      obj([]),
    ]),
  )
}

///|
let archive : Ref[V] = Ref(undef())

///|
let editors : Ref[V] = Ref(undef())

///|
let actor : Ref[V] = Ref(undef())

///|
fn mount_studio(root : V, motion : V) -> V {
  if truthy(v(!same(prop(prop(root, "dataset"), "actor"), actor.val))) {
    call(editors.val, "clear", []) |> ignore
    ({
      actor.val = prop(prop(root, "dataset"), "actor")
      actor.val
    })
    |> ignore
  }
  let host : V = call(root, "querySelector", [v("[data-studio]")])
  if truthy(v(!truthy(host))) {
    return undef()
  }
  let info : V = prop(prop(host, "dataset"), "studio")
  let spec : V = call(global_value("JSON"), "parse", [info])
  let key : V = combine(
    v("moonproj.work."),
    call(global_value("JSON"), "stringify", [
      sequence([
        actor.val,
        prop(spec, "project"),
        prop(spec, "task"),
        call(prop(spec, "sources"), "map", [file_key.val]),
      ]),
    ]),
  )
  let mut editor : V = call(editors.val, "get", [key])
  let side : V = call(root, "querySelector", [v(".studio-aside")])
  if truthy(v(!truthy(editor))) {
    ({
      editor = create_studio(spec, key, motion)
      editor
    })
    |> ignore
    call(editors.val, "set", [key, editor]) |> ignore
    for element_2985 in entries(editors.val) {
      let group_2985 : V = element_2985
      let id : V = opt(group_2985, "0")
      let entry : V = opt(group_2985, "1")
      if truthy(v(number(prop(editors.val, "size")) <= 4.0)) {
        break
      }
      if truthy(
          then_value(v(!same(id, key)), () => {
            v(!truthy(call(entry, "dirty", [])))
          }),
        ) {
        call(editors.val, "delete", [id]) |> ignore
      }
    }
  }
  if truthy(v(!same(prop(host, "firstChild"), prop(editor, "view")))) {
    call(host, "replaceChildren", [prop(editor, "view")]) |> ignore
    call(editor, "restore", []) |> ignore
  }
  if truthy(
      then_value(side, () => {
        v(!same(prop(side, "firstChild"), prop(editor, "aside")))
      }),
    ) {
    call(side, "replaceChildren", [prop(editor, "aside")]) |> ignore
  }
  if truthy(v(!same(prop(editor, "info"), info))) {
    put(editor, "info", info) |> ignore
    call(editor, "update", [spec]) |> ignore
  }
  undef()
}

///|
fn create_studio(spec : V, key : V, motion : V) -> V {
  let mut spec = spec
  let mut file : V = undef()
  let mut mode : V = undef()
  let mut dir : V = undef()
  let mut open_value : V = undef()
  let mut persist : V = undef()
  let mut download_draft : V = undef()
  let mut handoff : V = undef()
  let mut quote_selection : V = undef()
  let mut suggestions : V = undef()
  let view : V = invoke(node.val, [v("div"), absent, v("manuscript")])
  let aside : V = invoke(node.val, [
    v("section"),
    absent,
    v("editor-suggestions"),
  ])
  let bar : V = invoke(node.val, [v("div"), absent, v("manuscript-bar")])
  let content : V = invoke(node.val, [v("div"), absent, v("manuscript-body")])
  let outline : V = invoke(node.val, [v("nav"), absent, v("manuscript-outline")])
  let paper : V = invoke(node.val, [v("article"), absent, v("paper")])
  let note : V = invoke(node.val, [v("div"), absent, v("manuscript-note")])
  let versions : V = invoke(node.val, [v("select")])
  call(versions, "setAttribute", [v("aria-label"), v("查看版本")]) |> ignore
  call(outline, "setAttribute", [v("aria-label"), v("文档与章节")])
  |> ignore
  call(note, "setAttribute", [v("role"), v("status")]) |> ignore
  dir = invoke(button.val, [
    v("目录"),
    v(fn() -> V {
      put(outline, "hidden", v(!truthy(prop(outline, "hidden")))) |> ignore
      call(dir, "setAttribute", [
        v("aria-expanded"),
        invoke(global_value("String"), [v(!truthy(prop(outline, "hidden")))]),
      ])
      |> ignore
      undef()
    }),
  ])
  put(
    outline,
    "hidden",
    prop(
      invoke(global_value("matchMedia"), [v("(max-width: 1250px)")]),
      "matches",
    ),
  )
  |> ignore
  call(dir, "setAttribute", [
    v("aria-expanded"),
    invoke(global_value("String"), [v(!truthy(prop(outline, "hidden")))]),
  ])
  |> ignore
  let save : V = invoke(button.val, [
    v("保存"),
    v(fn() -> V { return invoke(persist, []) }),
  ])
  let refresh : V = invoke(button.val, [
    v("重新读取"),
    v(fn() -> V { return invoke(open_value, [file, mode]) }),
  ])
  let submit : V = invoke(button.val, [
    v("准备验收"),
    v(fn() -> V { invoke(handoff, []) }),
  ])
  let download : V = invoke(button.val, [
    v("下载此稿"),
    v(fn() -> V { invoke(download_draft, []) }),
  ])
  let quote : V = invoke(button.val, [
    v("选段问团队"),
    v(fn() -> V { invoke(quote_selection, []) }),
  ])
  call(bar, "append", [dir, versions, save, quote, submit, download, refresh])
  |> ignore
  call(content, "append", [outline, paper]) |> ignore
  call(view, "append", [bar, note, content]) |> ignore
  let mut doc : V = undef()
  let mut bytes : V = undef()
  let mut previous : V = undef()
  let mut dirty : V = v(false)
  let mut busy : V = v(false)
  let mut token : V = v(0)
  let mut paragraphs : V = sequence([])
  let mut spot : V = v(0)
  let mut work : V = choose_source(spec, invoke(read.val, [key]))
  let mut editable : V = undef()
  editable = v(fn() -> V {
    return then_value(
      then_value(
        then_value(prop(spec, "editable"), () => v(same(mode, v("work")))),
        () => doc,
      ),
      () => v(!same(prop(doc, "type"), v("slides"))),
    )
  })
  let lines : V = v(fn() -> V {
    return call(paragraphs, "map", [
      v(fn(p : V) -> V { return prop(p, "textContent") }),
    ])
  })
  let last_position : V = v(fn() -> V {
    return combine(combine(key, v(".position.")), invoke(file_key.val, [file]))
  })
  let history_key : V = v(fn(s : V) -> V {
    return combine(
      combine(
        combine(
          combine(key, v(".review.")),
          invoke(file_key.val, [
            if truthy(v(same(mode, v("work")))) {
              file
            } else {
              work
            },
          ]),
        ),
        v("/"),
      ),
      invoke(version_key.val, [s]),
    )
  })
  let emit : V = v(fn(target : V, text : V) -> V {
    let field : V = optional_method(
      call(view, "closest", [v(".working-studio")]),
      "querySelector",
      [target],
    )
    if truthy(v(!truthy(field))) {
      return v(false)
    }
    put(field, "value", text) |> ignore
    call(field, "dispatchEvent", [
      make(global_value("Event"), [v("input"), obj([("bubbles", v(true))])]),
    ])
    |> ignore
    return v(true)
  })
  let notify : V = v(fn(msg : V) -> V {
    put(note, "textContent", msg) |> ignore
    undef()
  })
  fn controls() -> V {
    put(save, "hidden", v(!truthy(invoke(editable, [])))) |> ignore
    put(save, "disabled", fallback(busy, () => v(!truthy(dirty)))) |> ignore
    put(
      submit,
      "hidden",
      fallback(v(!truthy(invoke(editable, []))), () => {
        v(!truthy(prop(spec, "candidate")))
      }),
    )
    |> ignore
    put(
      submit,
      "disabled",
      fallback(fallback(busy, () => dirty), () => {
        v(same(previous, opt(file, "sha256")))
      }),
    )
    |> ignore
    put(
      submit,
      "title",
      if truthy(prop(submit, "disabled")) {
        v("先保存修改，再准备候选版")
      } else {
        v("形成候选版，仍需另行验收")
      },
    )
    |> ignore
    put(
      quote,
      "hidden",
      fallback(v(!truthy(doc)), () => v(!truthy(prop(spec, "editable")))),
    )
    |> ignore
    put(download, "disabled", fallback(v(!truthy(bytes)), () => busy)) |> ignore
    put(refresh, "disabled", busy) |> ignore
    put(versions, "disabled", busy) |> ignore
    for p in entries(paragraphs) {
      let state : V = if truthy(
          then_value(
            then_value(invoke(editable, []), () => {
              v(same(prop(prop(p, "dataset"), "editable"), v("true")))
            }),
            () => v(!truthy(busy)),
          ),
        ) {
        v("plaintext-only")
      } else {
        v("false")
      }
      if truthy(v(!same(prop(p, "contentEditable"), state))) {
        put(p, "contentEditable", state) |> ignore
      }
    }
    undef()
  }
  fn version_options() -> V {
    let options : V = sequence([
      sequence([
        v("work"),
        v("我的工作稿"),
        if truthy(v(same(mode, v("work")))) {
          file
        } else {
          work
        },
      ]),
    ])
    for f in entries(prop(spec, "sources")) {
      call(options, "push", [sequence([v("source"), v("原始材料"), f])])
      |> ignore
    }
    for r in entries(prop(spec, "reports")) {
      for f in entries(prop(r, "files")) {
        call(options, "push", [
          sequence([
            v("report"),
            if truthy(v(same(prop(r, "id"), prop(spec, "accepted")))) {
              v("已采纳版")
            } else if truthy(prop(r, "team")) {
              v("团队交回版")
            } else {
              v("候选版")
            },
            f,
          ]),
        ])
        |> ignore
      }
    }
    call(
      versions,
      "replaceChildren",
      spread([
        v(
          call(global_value("Array"), "from", [
            call(options, "map", [
              v(fn(arg_0 : V, i : V) -> V {
                let group_6142 : V = arg_0
                let m : V = opt(group_6142, "0")
                let label : V = opt(group_6142, "1")
                let f : V = opt(group_6142, "2")
                let option : V = invoke(node.val, [
                  v("option"),
                  combine(combine(label, v(" · ")), prop(f, "name")),
                ])
                put(option, "value", invoke(global_value("String"), [i]))
                |> ignore
                put(
                  option,
                  "selected",
                  then_value(v(same(m, mode)), () => {
                    v(
                      same(
                        invoke(file_key.val, [f]),
                        invoke(file_key.val, [file]),
                      ),
                    )
                  }),
                )
                |> ignore
                return option
              }),
            ]),
          ]),
        ),
      ]).cast(),
    )
    |> ignore
    put(
      versions,
      "onchange",
      v(fn() -> V {
        let group_6371 : V = lookup(options, prop(versions, "selectedIndex"))
        let m : V = opt(group_6371, "0")
        let f : V = opt(group_6371, "2")
        invoke(open_value, [f, m]) |> ignore
        undef()
      }),
    )
    |> ignore
    undef()
  }
  fn mark() -> V {
    if truthy(v(!truthy(dirty))) {
      ({
        dirty = v(true)
        dirty
      })
      |> ignore
      invoke(notify, [v("尚未保存 · ⌘S / Ctrl+S")]) |> ignore
      put(save, "disabled", v(false)) |> ignore
      put(submit, "disabled", v(true)) |> ignore
    }
    undef()
  }
  call(paper, "addEventListener", [v("input"), v(mark)]) |> ignore
  call(paper, "addEventListener", [
    v("beforeinput"),
    v(fn(e : V) -> V {
      if truthy(
          call(
            sequence([v("insertParagraph"), v("insertLineBreak")]),
            "includes",
            [prop(e, "inputType")],
          ),
        ) {
        call(e, "preventDefault", []) |> ignore
        invoke(notify, [
          v(
            "此处可修改段落文字；增删段落请在 MoonDesk 编辑。",
          ),
        ])
        |> ignore
      }
      undef()
    }),
  ])
  |> ignore
  call(paper, "addEventListener", [
    v("paste"),
    v(fn(e : V) -> V {
      if truthy(
          call(make(global_value("RegExp"), [v("[\\r\\n]"), v("")]), "test", [
            fallback(
              optional_method(prop(e, "clipboardData"), "getData", [
                v("text/plain"),
              ]),
              () => v(""),
            ),
          ]),
        ) {
        call(e, "preventDefault", []) |> ignore
        invoke(notify, [
          v("请一次粘贴一个段落，或在 MoonDesk 编辑。"),
        ])
        |> ignore
      }
      undef()
    }),
  ])
  |> ignore
  put(
    view,
    "onkeydown",
    v(fn(e : V) -> V {
      if truthy(
          then_value(fallback(prop(e, "metaKey"), () => prop(e, "ctrlKey")), () => {
            v(same(prop(e, "key"), v("s")))
          }),
        ) {
        call(e, "preventDefault", []) |> ignore
        if truthy(then_value(dirty, () => v(!truthy(busy)))) {
          ({
            invoke(persist, []) |> ignore
            undef()
          })
          |> ignore
        }
      }
      undef()
    }),
  )
  |> ignore
  fn jump(index : V) -> V {
    let p : V = lookup(paragraphs, index)
    if truthy(v(!truthy(p))) {
      return undef()
    }
    if truthy(
        then_value(v(number(prop(view, "clientWidth")) < 700.0), () => {
          v(!truthy(prop(outline, "hidden")))
        }),
      ) {
      call(dir, "click", []) |> ignore
    }
    put(paper, "scrollTop", v(number(prop(p, "offsetTop")) - 12.0)) |> ignore
    undef()
  }
  fn restore() -> V {
    invoke(global_value("requestAnimationFrame"), [
      v(fn() -> V {
        if truthy(then_value(doc, () => prop(paper, "clientHeight"))) {
          put(paper, "scrollTop", spot) |> ignore
        }
        undef()
      }),
    ])
    |> ignore
    undef()
  }
  put(
    paper,
    "onscroll",
    v(fn() -> V {
      if truthy(
          fallback(v(!truthy(doc)), () => {
            v(!truthy(prop(paper, "clientHeight")))
          }),
        ) {
        return undef()
      }
      ({
        spot = prop(paper, "scrollTop")
        spot
      })
      |> ignore
      if truthy(v(same(mode, v("work")))) {
        invoke(remember.val, [invoke(last_position, []), spot]) |> ignore
      }
      undef()
    }),
  )
  |> ignore
  fn navigate() -> V {
    call(outline, "replaceChildren", [
      invoke(node.val, [v("strong"), v("材料")]),
    ])
    |> ignore
    for f in entries(prop(spec, "sources")) {
      let b : V = invoke(button.val, [
        prop(f, "name"),
        v(fn() -> V {
          return invoke(open_value, [
            f,
            if truthy(
                then_value(v(same(prop(f, "kind"), v("source"))), () => {
                  v(!truthy(invoke(slides.val, [f])))
                }),
              ) {
              v("work")
            } else {
              v("source")
            },
          ])
        }),
      ])
      call(b, "setAttribute", [
        v("aria-current"),
        invoke(global_value("String"), [
          v(same(invoke(file_key.val, [f]), invoke(file_key.val, [file]))),
        ]),
      ])
      |> ignore
      put(b, "title", prop(f, "name")) |> ignore
      call(outline, "append", [b]) |> ignore
    }
    let mut label : V = v(false)
    optional_method(opt(doc, "rows"), "forEach", [
      v(fn(arg_0 : V, i : V) -> V {
        let group_7948 : V = arg_0
        let text : V = prop(group_7948, "text")
        let depth : V = prop(group_7948, "depth")
        if truthy(
            fallback(v(!truthy(depth)), () => v(!truthy(call(text, "trim", [])))),
          ) {
          return undef()
        }
        if truthy(v(!truthy(label))) {
          call(outline, "append", [
            invoke(node.val, [
              v("strong"),
              if truthy(v(same(prop(doc, "type"), v("slides")))) {
                v("幻灯片")
              } else {
                v("章节")
              },
            ]),
          ])
          |> ignore
        }
        ({
          label = v(true)
          label
        })
        |> ignore
        let b : V = invoke(button.val, [
          lookup(call(text, "split", [v("\n")]), v(0)),
          v(fn() -> V { return jump(i) }),
        ])
        put(
          prop(b, "style"),
          "paddingInlineStart",
          combine(
            v(number(call(global_value("Math"), "min", [depth, v(4)])) * 8.0),
            v("px"),
          ),
        )
        |> ignore
        call(outline, "append", [b]) |> ignore
        undef()
      }),
    ])
    |> ignore
    undef()
  }
  open_value = v(fn(next : V, kind : V) -> V {
    promise(() => {
      if truthy(busy) {
        return undef()
      }
      if truthy(
          @host.checked(() => {
            then_value(dirty, () => {
              v(
                !truthy(
                  invoke(global_value("confirm"), [
                    v(
                      "有尚未保存的修改。放弃这些修改并重新读取？",
                    ),
                  ]),
                ),
              )
            })
          }),
        ) {
        @host.checked(() => version_options()) |> ignore
        return undef()
      }
      let serial : V = {
        token = combine(token, v(1))
        token
      }
      @host.checked(() => {
        file = next
        file
      })
      |> ignore
      @host.checked(() => {
        mode = kind
        mode
      })
      |> ignore
      @host.checked(() => {
        dirty = v(false)
        dirty
      })
      |> ignore
      @host.checked(() => {
        bytes = {
          doc = absent
          doc
        }
        bytes
      })
      |> ignore
      @host.checked(() => {
        paragraphs = sequence([])
        paragraphs
      })
      |> ignore
      @host.checked(() => {
        spot = v(0)
        spot
      })
      |> ignore
      @host.checked(() => call(paper, "replaceChildren", [])) |> ignore
      @host.checked(() => version_options()) |> ignore
      @host.checked(() => navigate()) |> ignore
      @host.checked(() => controls()) |> ignore
      @host.checked(() => {
        invoke(notify, [
          combine(combine(v("正在读取 "), prop(file, "name")), v("…")),
        ])
      })
      |> ignore
      let attempted = wrap_async(() => {
        let mut saved : V = undef()
        if truthy(v(same(kind, v("work")))) {
          ({
            saved = wait(() => copy(spec, next, v("view"), undef()))
            saved
          })
          |> ignore
        }
        let data : V = if truthy(opt(saved, "data")) {
          wait(() => {
            invoke(prop(prop(api_bindings, "dependency_1"), "verified"), [
              prop(saved, "data"),
              prop(saved, "sha256"),
            ])
          })
        } else {
          wait(() => invoke(archive.val, [next]))
        }
        if truthy(v(!same(serial, token))) {
          return undef()
        }
        @host.checked(() => {
          bytes = data
          bytes
        })
        |> ignore
        @host.checked(() => {
          previous = fallback(opt(saved, "sha256"), () => prop(next, "sha256"))
          previous
        })
        |> ignore
        let parsed : V = wait(() => {
          invoke(prop(prop(api_bindings, "dependency_1"), "manuscript"), [
            prop(next, "name"),
            data,
          ])
        })
        if truthy(v(!same(serial, token))) {
          return undef()
        }
        @host.checked(() => {
          doc = parsed
          doc
        })
        |> ignore
        @host.checked(() => {
          paragraphs = call(prop(doc, "rows"), "map", [
            v(fn(arg_0 : V, i : V) -> V {
              let group_9024 : V = arg_0
              let text : V = prop(group_9024, "text")
              let depth : V = prop(group_9024, "depth")
              let editable : V = prop(group_9024, "editable")
              let p : V = invoke(node.val, [v("p"), text])
              if truthy(depth) {
                put(prop(p, "dataset"), "depth", depth) |> ignore
              }
              if truthy(v(same(prop(doc, "type"), v("slides")))) {
                put(
                  prop(p, "dataset"),
                  "page",
                  invoke(global_value("String"), [combine(i, v(1))]),
                )
                |> ignore
              }
              put(
                prop(p, "dataset"),
                "editable",
                invoke(global_value("String"), [editable]),
              )
              |> ignore
              if truthy(
                  then_value(v(!truthy(editable)), () => {
                    v(same(prop(doc, "type"), v("word")))
                  }),
                ) {
                put(p, "title", v("复杂格式 · 请在 MoonDesk 编辑"))
                |> ignore
              }
              if truthy(then_value(editable, () => v(same(kind, v("work"))))) {
                call(p, "setAttribute", [
                  v("aria-label"),
                  combine(combine(v("正文第 "), combine(i, v(1))), v(" 段")),
                ])
                |> ignore
              }
              return p
            }),
          ])
          paragraphs
        })
        |> ignore
        @host.checked(() => {
          call(
            paper,
            "replaceChildren",
            spread([v(call(global_value("Array"), "from", [paragraphs]))]).cast(),
          )
        })
        |> ignore
        @host.checked(() => {
          spot = if truthy(v(same(kind, v("work")))) {
            fallback(invoke(read.val, [invoke(last_position, [])]), () => v(0))
          } else {
            v(0)
          }
          spot
        })
        |> ignore
        @host.checked(() => restore()) |> ignore
        @host.checked(() => {
          invoke(notify, [
            if truthy(v(!truthy(invoke(editable, [])))) {
              combine(v("只读 · "), prop(file, "name"))
            } else if truthy(v(same(previous, prop(file, "sha256")))) {
              v("")
            } else {
              v("已保存至 MoonDesk")
            },
          ])
        })
        |> ignore
        @host.checked(() => navigate()) |> ignore
        fallthrough
      })
      match attempted {
        Ok(value) => if !same(value, fallthrough) { return value }
        Err(thrown) => {
          let e = thrown
          if truthy(v(!same(serial, token))) {
            return undef()
          }
          @host.checked(() => {
            invoke(notify, [
              fallback(prop(e, "message"), () => {
                v("无法读取，请重试。")
              }),
            ])
          })
          |> ignore
          if truthy(
              then_value(v(same(kind, v("work"))), () => v(!truthy(bytes))),
            ) {
            @host.checked(() => {
              call(note, "append", [
                invoke(button.val, [
                  v("查看原件"),
                  v(fn() -> V { return invoke(open_value, [next, v("source")]) }),
                ]),
              ])
            })
            |> ignore
          }
        }
      }
      if truthy(v(same(serial, token))) {
        @host.checked(() => controls()) |> ignore
        @host.checked(() => invoke(suggestions, [])) |> ignore
      }
      undef()
    })
  })
  fn build() -> V {
    promise(() => {
      let result_value : V = if truthy(dirty) {
        wait(() => {
          invoke(prop(prop(api_bindings, "dependency_1"), "serialize"), [
            doc,
            bytes,
            invoke(lines, []),
          ])
        })
      } else {
        bytes
      }
      if truthy(
          fallback(v(!truthy(prop(result_value, "length"))), () => {
            v(scalar(result_value, "length") > 10.0 * 1024.0 * 1024.0)
          }),
        ) {
        return @host.reject(
          invoke(global_value("Error"), [v("文件为空或超过 10 MiB。")]),
        )
      }
      return {
        let arguments : FixedArray[V] = [
          file,
          result_value,
          wait(() => {
            invoke(prop(prop(api_bindings, "dependency_1"), "digest"), [
              result_value,
            ])
          }),
        ]
        @host.checked(() => {
          invoke(
            prop(prop(api_bindings, "dependency_1"), "candidate"),
            arguments,
          )
        })
      }
    })
  }
  persist = v(fn() -> V {
    promise(() => {
      if truthy(
          @host.checked(() => {
            fallback(fallback(busy, () => v(!truthy(invoke(editable, [])))), () => {
              v(!truthy(dirty))
            })
          }),
        ) {
        return v(false)
      }
      @host.checked(() => {
        busy = v(true)
        busy
      })
      |> ignore
      @host.checked(() => controls()) |> ignore
      @host.checked(() => invoke(notify, [v("正在保存…")])) |> ignore
      let attempted = wrap_async(() => {
        let f : V = wait(() => build())
        let result_value : V = wait(() => {
          copy(
            spec,
            file,
            v("save"),
            obj([
              ("previous", previous),
              ("digest", prop(f, "sha256")),
              ("data", prop(f, "data")),
            ]),
          )
        })
        if truthy(v(!same(prop(result_value, "sha256"), prop(f, "sha256")))) {
          return @host.reject(
            invoke(global_value("Error"), [
              v("保存尚未确认，请保留本地副本。"),
            ]),
          )
        }
        ({
          bytes = wait(() => {
            invoke(prop(prop(api_bindings, "dependency_1"), "verified"), [
              prop(f, "data"),
              prop(f, "sha256"),
            ])
          })
          bytes
        })
        |> ignore
        @host.checked(() => {
          previous = prop(f, "sha256")
          previous
        })
        |> ignore
        @host.checked(() => {
          work = file
          work
        })
        |> ignore
        @host.checked(() => {
          invoke(remember.val, [key, invoke(file_key.val, [work])])
        })
        |> ignore
        @host.checked(() => {
          dirty = v(false)
          dirty
        })
        |> ignore
        @host.checked(() => version_options()) |> ignore
        @host.checked(() => invoke(notify, [v("已保存至 MoonDesk")]))
        |> ignore
        return v(true)
      })
      let stored = match attempted {
        Ok(value) => value
        Err(thrown) => {
          let e = thrown
          @host.checked(() => invoke(notify, [prop(e, "message")])) |> ignore
          v(false)
        }
      }
      @host.checked(() => {
        busy = v(false)
        busy
      })
      |> ignore
      @host.checked(() => controls()) |> ignore
      @host.checked(() => invoke(suggestions, [])) |> ignore
      stored
    })
  })
  download_draft = v(fn() -> V {
    promise(() => {
      if truthy(fallback(busy, () => v(!truthy(bytes)))) {
        return undef()
      }
      let attempted = wrap_async(() => {
        let f : V = wait(() => build())
        let link : V = @host.checked(() => invoke(node.val, [v("a")]))
        put(
          link,
          "href",
          call(global_value("URL"), "createObjectURL", [
            make(global_value("Blob"), [
              sequence([
                wait(() => {
                  invoke(prop(prop(api_bindings, "dependency_1"), "verified"), [
                    prop(f, "data"),
                    prop(f, "sha256"),
                  ])
                }),
              ]),
            ]),
          ]),
        )
        |> ignore
        @host.checked(() => put(link, "download", prop(f, "name"))) |> ignore
        @host.checked(() => call(link, "click", [])) |> ignore
        @host.checked(() => {
          invoke(global_value("setTimeout"), [
            v(fn() -> V {
              return call(global_value("URL"), "revokeObjectURL", [
                prop(link, "href"),
              ])
            }),
            v(30000),
          ])
        })
        |> ignore
        fallthrough
      })
      match attempted {
        Ok(value) => if !same(value, fallthrough) { return value }
        Err(thrown) => {
          let e = thrown
          @host.checked(() => invoke(notify, [prop(e, "message")])) |> ignore
        }
      }
      undef()
    })
  })
  handoff = v(fn() -> V {
    promise(() => {
      if truthy(
          @host.checked(() => {
            fallback(
              fallback(fallback(busy, () => dirty), () => {
                v(!truthy(prop(spec, "candidate")))
              }),
              () => v(!truthy(invoke(editable, []))),
            )
          }),
        ) {
        return undef()
      }
      @host.checked(() => {
        busy = v(true)
        busy
      })
      |> ignore
      @host.checked(() => controls()) |> ignore
      @host.checked(() => invoke(notify, [v("正在核对已保存版本…")]))
      |> ignore
      let attempted = wrap_async(() => {
        let result_value : V = wait(() => copy(spec, file, v("read"), undef()))
        if truthy(
            fallback(v(!truthy(opt(prop(result_value, "files"), "length"))), () => {
              v(!same(previous, prop(result_value, "sha256")))
            }),
          ) {
          return @host.reject(
            invoke(global_value("Error"), [
              v("已保存版本发生变化，请先重新读取。"),
            ]),
          )
        }
        for f in entries(prop(result_value, "files")) {
          wait(() => {
            invoke(prop(prop(api_bindings, "dependency_1"), "verified"), [
              prop(f, "data"),
              prop(f, "sha256"),
            ])
          })
          |> ignore
        }
        if truthy(
            @host.checked(() => {
              fallback(v(!truthy(prop(spec, "candidate"))), () => {
                v(
                  !truthy(
                    invoke(emit, [
                      v(".studio-candidate"),
                      call(global_value("JSON"), "stringify", [
                        prop(result_value, "files"),
                      ]),
                    ]),
                  ),
                )
              })
            }),
          ) {
          return @host.reject(
            invoke(global_value("Error"), [v("请返回当前工作重试。")]),
          )
        }
        @host.checked(() => {
          invoke(notify, [v("已准备候选版，请核对交付内容。")])
        })
        |> ignore
        @host.checked(() => {
          invoke(global_value("requestAnimationFrame"), [
            v(fn() -> V {
              return optional_method(
                optional_method(
                  call(view, "closest", [v(".job-app-window")]),
                  "querySelector",
                  [v("#packet-summary")],
                ),
                "scrollIntoView",
                [obj([("block", v("center"))])],
              )
            }),
          ])
        })
        |> ignore
        fallthrough
      })
      match attempted {
        Ok(_) => ()
        Err(thrown) => {
          let e = thrown
          @host.checked(() => invoke(notify, [prop(e, "message")])) |> ignore
        }
      }
      @host.checked(() => {
        busy = v(false)
        busy
      })
      |> ignore
      @host.checked(() => controls()) |> ignore
      undef()
    })
  })
  quote_selection = v(fn() -> V {
    let sel : V = invoke(global_value("getSelection"), [])
    if truthy(
        fallback(
          fallback(
            v(!truthy(call(paper, "contains", [prop(sel, "anchorNode")]))),
            () => v(!truthy(call(paper, "contains", [prop(sel, "focusNode")]))),
          ),
          () => v(!truthy(call(call(sel, "toString", []), "trim", []))),
        ),
      ) {
      invoke(notify, [v("请先在正文中选择要讨论的文字。")])
      |> ignore
      return undef()
    }
    let first : V = call(paragraphs, "findIndex", [
      v(fn(p : V) -> V { return call(p, "contains", [prop(sel, "anchorNode")]) }),
    ])
    let last : V = call(paragraphs, "findIndex", [
      v(fn(p : V) -> V { return call(p, "contains", [prop(sel, "focusNode")]) }),
    ])
    let source : V = combine(
      combine(
        combine(
          combine(
            combine(prop(file, "name"), v(" · ")),
            if truthy(dirty) {
              v("未保存草稿")
            } else {
              call(previous, "slice", [v(0), v(10)])
            },
          ),
          v(" · 第 "),
        ),
        combine(call(global_value("Math"), "min", [first, last]), v(1)),
      ),
      if truthy(v(same(prop(doc, "type"), v("slides")))) {
        v(" 页")
      } else {
        v(" 段")
      },
    )
    invoke(emit, [
      v(".studio-bridge"),
      combine(
        combine(
          combine(combine(v("\n"), source), v("：「")),
          call(sel, "toString", []),
        ),
        v("」\n"),
      ),
    ])
    |> ignore
    undef()
  })
  put(
    quote,
    "onmousedown",
    v(fn(e : V) -> V { return call(e, "preventDefault", []) }),
  )
  |> ignore
  fn show_passage(s : V) -> V {
    if truthy(fallback(v(!same(mode, v("work"))), () => v(!truthy(doc)))) {
      return throw_value(
        invoke(global_value("Error"), [v("请先返回工作稿。")]),
      )
    }
    let location : V = locate_change(spec, file, s, invoke(lines, []))
    let p : V = lookup(paragraphs, prop(location, "index"))
    for row in entries(call(paper, "querySelectorAll", [v("[data-located]")])) {
      call(row, "removeAttribute", [v("data-located")]) |> ignore
    }
    put(prop(p, "dataset"), "located", v("true")) |> ignore
    jump(prop(location, "index")) |> ignore
    return merge([obj([("p", p)]), location, obj([])])
  }
  fn decide(s : V, apply_value : V) -> V {
    promise(() => {
      if truthy(
          @host.checked(() => {
            fallback(fallback(busy, () => dirty), () => {
              v(!truthy(invoke(editable, [])))
            })
          }),
        ) {
        @host.checked(() => {
          invoke(notify, [v("请先保存并返回工作稿。")])
        })
        |> ignore
        return undef()
      }
      let history : V = @host.checked(() => invoke(history_key, [s]))
      if truthy(apply_value) {
        let group_12971 : V = @host.checked(() => show_passage(s))
        let p : V = prop(group_12971, "p")
        let at : V = prop(group_12971, "at")
        if truthy(v(!same(prop(prop(p, "dataset"), "editable"), v("true")))) {
          return @host.reject(
            invoke(global_value("Error"), [
              v("此段包含复杂格式，请在 MoonDesk 处理。"),
            ]),
          )
        }
        let original : V = prop(p, "textContent")
        @host.checked(() => {
          put(
            p,
            "textContent",
            combine(
              combine(
                call(original, "slice", [v(0), at]),
                prop(s, "replacement"),
              ),
              call(original, "slice", [
                combine(at, prop(prop(s, "original"), "length")),
              ]),
            ),
          )
        })
        |> ignore
        @host.checked(() => mark()) |> ignore
        if truthy(v(!truthy(wait(() => invoke(persist, []))))) {
          @host.checked(() => put(p, "textContent", original)) |> ignore
          @host.checked(() => {
            dirty = v(false)
            dirty
          })
          |> ignore
          @host.checked(() => controls()) |> ignore
          return undef()
        }
        if truthy(@host.checked(() => invoke(motion, []))) {
          @host.checked(() => {
            call(p, "animate", [
              sequence([
                obj([("backgroundColor", v("var(--accent-soft)"))]),
                obj([("backgroundColor", v("transparent"))]),
              ]),
              obj([("duration", v(650))]),
            ])
          })
          |> ignore
        }
      }
      let recorded : V = @host.checked(() => {
        invoke(remember.val, [
          history,
          obj([
            ("applied", apply_value),
            ("digest", previous),
            ("time", call(global_value("Date"), "now", [])),
          ]),
        ])
      })
      @host.checked(() => {
        invoke(notify, [
          if truthy(recorded) {
            if truthy(apply_value) {
              v("已写入工作稿，尚未验收。")
            } else {
              v("已保留原文。")
            }
          } else {
            v("无法保存处理记录，请核对工作稿。")
          },
        ])
      })
      |> ignore
      @host.checked(() => invoke(suggestions, [])) |> ignore
      undef()
    })
  }
  suggestions = v(fn() -> V {
    let report : V = call(prop(spec, "reports"), "find", [
      v(fn(r : V) -> V { return prop(r, "team") }),
    ])
    let items : V = fallback(
      optional_method(opt(report, "files"), "filter", [
        v(fn(f : V) -> V {
          return then_value(
            then_value(prop(f, "original"), () => prop(f, "replacement")),
            () => v(!same(prop(f, "original"), prop(f, "replacement"))),
          )
        }),
      ]),
      () => sequence([]),
    )
    call(aside, "replaceChildren", []) |> ignore
    if truthy(
        fallback(v(!truthy(prop(items, "length"))), () => prop(spec, "accepted")),
      ) {
      return undef()
    }
    call(aside, "append", [invoke(node.val, [v("h2"), v("团队建议")])])
    |> ignore
    for s in entries(items) {
      let row : V = invoke(node.val, [v("section")])
      let result_value : V = invoke(read.val, [invoke(history_key, [s])])
      let error_value : V = invoke(node.val, [v("p"), absent, v("review-error")])
      let action : V = v(fn(label : V, fn_value : V) -> V {
        return invoke(button.val, [
          label,
          v(fn() -> V {
            promise(() => {
              let attempted = wrap_async(() => {
                @host.checked(() => put(error_value, "textContent", v("")))
                |> ignore
                wait(() => invoke(fn_value, [])) |> ignore
                fallthrough
              })
              match attempted {
                Ok(value) => if !same(value, fallthrough) { return value }
                Err(thrown) => {
                  let e = thrown
                  @host.checked(() => {
                    put(error_value, "textContent", prop(e, "message"))
                  })
                  |> ignore
                }
              }
              undef()
            })
          }),
        ])
      })
      call(row, "append", [
        invoke(node.val, [
          v("strong"),
          fallback(prop(s, "change"), () => prop(s, "name")),
        ]),
        invoke(node.val, [v("del"), prop(s, "original")]),
        invoke(node.val, [v("ins"), prop(s, "replacement")]),
      ])
      |> ignore
      if truthy(prop(s, "gap")) {
        call(row, "append", [invoke(node.val, [v("p"), prop(s, "gap")])])
        |> ignore
      }
      let context : V = invoke(node.val, [v("details")])
      call(context, "append", [
        invoke(node.val, [v("summary"), v("查看依据")]),
        invoke(node.val, [
          v("p"),
          fallback(prop(s, "passage"), () => v("未提供依据。")),
        ]),
        invoke(button.val, [
          v("对照团队交回版"),
          v(fn() -> V { return invoke(open_value, [s, v("report")]) }),
        ]),
      ])
      |> ignore
      call(row, "append", [context]) |> ignore
      if truthy(v(!same(mode, v("work")))) {
        call(row, "append", [
          invoke(button.val, [
            v("返回工作稿"),
            v(fn() -> V { return invoke(open_value, [work, v("work")]) }),
          ]),
        ])
        |> ignore
      } else if truthy(result_value) {
        call(row, "append", [
          invoke(node.val, [
            v("small"),
            combine(
              combine(
                if truthy(prop(result_value, "applied")) {
                  v("已采纳")
                } else {
                  v("保留原文")
                },
                v(" · "),
              ),
              call(
                make(global_value("Date"), [prop(result_value, "time")]),
                "toLocaleString",
                [],
              ),
            ),
          ]),
        ])
        |> ignore
      } else if truthy(invoke(editable, [])) {
        call(row, "append", [
          invoke(action, [
            v("定位原文"),
            v(fn() -> V { return show_passage(s) }),
          ]),
          invoke(action, [
            v("采纳到工作稿"),
            v(fn() -> V { return decide(s, v(true)) }),
          ]),
          invoke(action, [
            v("保留原文"),
            v(fn() -> V { return decide(s, v(false)) }),
          ]),
        ])
        |> ignore
      }
      call(row, "append", [error_value]) |> ignore
      call(aside, "append", [row]) |> ignore
    }
    undef()
  })
  ({
    invoke(open_value, [work, v("work")]) |> ignore
    undef()
  })
  |> ignore
  fn resume_value() -> V {
    if truthy(
        then_value(then_value(doc, () => v(!truthy(busy))), () => {
          v(!truthy(dirty))
        }),
      ) {
      ({
        invoke(open_value, [work, v("work")]) |> ignore
        undef()
      })
      |> ignore
    } else {
      restore() |> ignore
    }
    undef()
  }
  return obj([
    ("view", view),
    ("aside", aside),
    ("restore", v(resume_value)),
    ("dirty", v(fn() -> V { return fallback(dirty, () => busy) })),
    (
      "update",
      v(fn(next : V) -> V {
        let changed : V = v(
          !same(prop(spec, "editable"), prop(next, "editable")),
        )
        if truthy(
            then_value(
              v(!same(prop(spec, "accepted"), prop(next, "accepted"))),
              () => prop(next, "accepted"),
            ),
          ) {
          invoke(notify, [v("已验收指定版本。工作稿只读。")])
          |> ignore
        } else if truthy(
            then_value(
              then_value(v(!truthy(prop(spec, "candidate"))), () => {
                prop(next, "candidate")
              }),
              () => v(!truthy(dirty)),
            ),
          ) {
          invoke(notify, [v("")]) |> ignore
        }
        ({
          spec = next
          spec
        })
        |> ignore
        version_options() |> ignore
        invoke(suggestions, []) |> ignore
        if truthy(then_value(changed, () => dirty)) {
          invoke(notify, [
            v("工作状态已变，修改尚未提交，请下载保留。"),
          ])
          |> ignore
        }
        controls() |> ignore
        undef()
      }),
    ),
  ])
}

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  @host.set_thrower(prop(bindings, "throwValue"))
  node.val = v(fn(tag : V, text : V, cls : V) -> V {
    let el : V = call(global_value("document"), "createElement", [tag])
    if truthy(text) {
      put(el, "textContent", text) |> ignore
    }
    if truthy(cls) {
      put(el, "className", cls) |> ignore
    }
    return el
  })
  button.val = v(fn(label : V, handler : V) -> V {
    let el : V = invoke(node.val, [v("button"), label])
    put(el, "type", v("button")) |> ignore
    put(el, "onclick", handler) |> ignore
    return el
  })
  read.val = v(fn(key : V) -> V {
    let attempted = wrap_exception(() => {
      return call(global_value("JSON"), "parse", [
        call(global_value("localStorage"), "getItem", [key]),
      ])
    })
    match attempted {
      Ok(value) => return value
      Err(thrown) => {
        ignore(thrown)
        return absent
      }
    }
  })
  remember.val = v(fn(key : V, v_value : V) -> V {
    let attempted = wrap_exception(() => {
      call(global_value("localStorage"), "setItem", [
        key,
        call(global_value("JSON"), "stringify", [v_value]),
      ])
      |> ignore
      return v(true)
    })
    match attempted {
      Ok(value) => return value
      Err(thrown) => {
        ignore(thrown)
        return v(false)
      }
    }
  })
  file_key.val = v(fn(f : V) -> V {
    return call(sequence([prop(f, "path"), prop(f, "name")]), "join", [v("/")])
  })
  version_key.val = v(fn(f : V) -> V {
    return call(
      sequence([prop(f, "report"), prop(f, "name"), prop(f, "sha256")]),
      "join",
      [v("/")],
    )
  })
  slides.val = v(fn(f : V) -> V {
    return call(make(global_value("RegExp"), [v("\\.pptx$"), v("i")]), "test", [
      prop(f, "name"),
    ])
  })
  archive.val = v(fn(file : V) -> V {
    promise(() => {
      return {
        let arguments : FixedArray[V] = [
          prop(wait(() => json(prop(file, "path"), undef())), "data"),
          prop(file, "sha256"),
        ]
        @host.checked(() => {
          invoke(
            prop(prop(api_bindings, "dependency_1"), "verified"),
            arguments,
          )
        })
      }
    })
  })
  editors.val = make(global_value("Map"), [])
  obj([
    ("chooseSource", v(choose_source)),
    ("locateChange", v(locate_change)),
    ("mountStudio", v(mount_studio)),
  ])
}
