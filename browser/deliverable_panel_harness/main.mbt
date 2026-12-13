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
  combine,
  obj,
  accessor,
  merge,
  sequence,
  entries,
  spread,
  fallback,
  then_value,
  default_value,
  absent,
}

///|
let api_bindings : V = obj([])

///|
fn harness() -> V {
  let mut html : V = v("")
  let mut nodes : V = sequence([])
  let unescape : V = v(fn(text : V) -> V {
    return call(
      call(
        call(
          call(
            call(text, "replace", [
              make(global_value("RegExp"), [v("&quot;"), v("g")]),
              v("\""),
            ]),
            "replace",
            [make(global_value("RegExp"), [v("&#39;"), v("g")]), v("'")],
          ),
          "replace",
          [make(global_value("RegExp"), [v("&lt;"), v("g")]), v("<")],
        ),
        "replace",
        [make(global_value("RegExp"), [v("&gt;"), v("g")]), v(">")],
      ),
      "replace",
      [make(global_value("RegExp"), [v("&amp;"), v("g")]), v("&")],
    )
  })
  let matches : V = v(fn(node : V, selector : V) -> V {
    let m : V = call(selector, "match", [
      make(global_value("RegExp"), [
        v("^\\[([^=\\]]+)(?:=\"([^\"]*)\")?\\]$"),
        v(""),
      ]),
    ])
    return then_value(
      then_value(m, () => {
        call(global_value("Object"), "hasOwn", [
          prop(node, "attrs"),
          lookup(m, v(1)),
        ])
      }),
      () => {
        fallback(v(same(lookup(m, v(2)), undef())), () => {
          v(same(lookup(prop(node, "attrs"), lookup(m, v(1))), lookup(m, v(2))))
        })
      },
    )
  })
  let host : V = accessor(
    obj([
      (
        "innerHTML",
        @host.wrap_method(fn(_receiver : V, args_list : V) -> V {
          let value : V = @host.prop(args_list, "0")
          ({
            html = value
            html
          })
          |> ignore
          ({
            nodes = sequence([])
            nodes
          })
          |> ignore
          for
            match_value in entries(
              call(html, "matchAll", [
                make(global_value("RegExp"), [
                  v("<(input|textarea|button|select|div)\\b([^>]*)>"),
                  v("g"),
                ]),
              ]),
            ) {
            let attrs : V = call(global_value("Object"), "fromEntries", [
              call(
                sequence(
                  spread([
                    v(
                      call(global_value("Array"), "from", [
                        call(lookup(match_value, v(2)), "matchAll", [
                          make(global_value("RegExp"), [
                            v("([\\w-]+)(?:=\"([^\"]*)\")?"),
                            v("g"),
                          ]),
                        ]),
                      ]),
                    ),
                  ]).cast(),
                ),
                "map",
                [
                  v(fn(m : V) -> V {
                    return sequence([
                      lookup(m, v(1)),
                      invoke(unescape, [fallback(lookup(m, v(2)), () => v(""))]),
                    ])
                  }),
                ],
              ),
            ])
            let dataset : V = call(global_value("Object"), "fromEntries", [
              call(
                call(
                  call(global_value("Object"), "entries", [attrs]),
                  "filter",
                  [
                    v(fn(arg_0 : V) -> V {
                      let group_1019 : V = arg_0
                      let k : V = opt(group_1019, "0")
                      return call(k, "startsWith", [v("data-")])
                    }),
                  ],
                ),
                "map",
                [
                  v(fn(arg_0 : V) -> V {
                    let group_1055 : V = arg_0
                    let k : V = opt(group_1055, "0")
                    let v_value : V = opt(group_1055, "1")
                    return sequence([
                      call(call(k, "slice", [v(5)]), "replace", [
                        make(global_value("RegExp"), [v("-([a-z])"), v("g")]),
                        v(fn(__value : V, c : V) -> V {
                          return call(c, "toUpperCase", [])
                        }),
                      ]),
                      v_value,
                    ])
                  }),
                ],
              ),
            ])
            call(nodes, "push", [
              obj([
                ("attrs", attrs),
                ("dataset", dataset),
                (
                  "disabled",
                  call(global_value("Object"), "hasOwn", [attrs, v("disabled")]),
                ),
                (
                  "checked",
                  call(global_value("Object"), "hasOwn", [attrs, v("checked")]),
                ),
                (
                  "value",
                  fallback(prop(attrs, "value"), () => {
                    invoke(unescape, [
                      if truthy(
                          v(same(lookup(match_value, v(1)), v("textarea"))),
                        ) {
                        call(html, "slice", [
                          combine(
                            prop(match_value, "index"),
                            prop(lookup(match_value, v(0)), "length"),
                          ),
                          call(html, "indexOf", [
                            v("</textarea>"),
                            prop(match_value, "index"),
                          ]),
                        ])
                      } else {
                        v("")
                      },
                    ])
                  }),
                ),
                ("events", obj([])),
                (
                  "addEventListener",
                  @host.wrap_method(fn(receiver : V, args_list : V) -> V {
                    let type_value : V = @host.prop(args_list, "0")
                    let handler : V = @host.prop(args_list, "1")
                    put(prop(receiver, "events"), string(type_value), handler)
                    |> ignore
                    undef()
                  }),
                ),
              ]),
            ])
            |> ignore
          }
          undef()
        }),
      ),
      (
        "querySelectorAll",
        v(fn(selector : V) -> V {
          return call(nodes, "filter", [
            v(fn(node : V) -> V { return invoke(matches, [node, selector]) }),
          ])
        }),
      ),
      (
        "querySelector",
        @host.wrap_method(fn(receiver : V, args_list : V) -> V {
          let selector : V = @host.prop(args_list, "0")
          return fallback(
            lookup(call(receiver, "querySelectorAll", [selector]), v(0)),
            () => absent,
          )
        }),
      ),
    ]),
    "innerHTML",
    v(fn() -> V { return html }),
  )
  let get_value : V = v(fn(selector : V) -> V {
    let found : V = call(host, "querySelector", [selector])
    call(prop(prop(api_bindings, "dependency_0"), "default"), "ok", [
      found,
      v("Missing " + string(selector)),
    ])
    |> ignore
    return found
  })
  let mut input : V = undef()
  input = v(fn(name : V, value : V) -> V {
    let n : V = invoke(get_value, [v("[data-field=\"" + string(name) + "\"]")])
    put(n, "value", value) |> ignore
    call(prop(n, "events"), "input", [obj([("target", n)])]) |> ignore
    if truthy(prop(prop(n, "events"), "change")) {
      call(prop(n, "events"), "change", [obj([("target", n)])]) |> ignore
    }
    undef()
  })
  let check : V = v(fn(selector : V, arg_1 : V) -> V {
    let checked_value : V = default_value(arg_1, () => v(true))
    let n : V = invoke(get_value, [selector])
    put(n, "checked", checked_value) |> ignore
    call(prop(n, "events"), "change", [obj([("target", n)])]) |> ignore
    undef()
  })
  let acceptance : V = v(fn(id : V, field : V, value : V) -> V {
    let n : V = call(
      call(host, "querySelectorAll", [v("[data-acceptance-field]")]),
      "find",
      [
        v(fn(n : V) -> V {
          return then_value(
            v(same(prop(prop(n, "dataset"), "acceptanceTask"), id)),
            () => v(same(prop(prop(n, "dataset"), "acceptanceField"), field)),
          )
        }),
      ],
    )
    call(prop(prop(api_bindings, "dependency_0"), "default"), "ok", [n])
    |> ignore
    put(n, "value", value) |> ignore
    call(prop(n, "events"), "input", [obj([("target", n)])]) |> ignore
    undef()
  })
  let load_plan : V = v(fn(files : V) -> V {
    let n : V = invoke(get_value, [v("[data-plan-file]")])
    put(n, "files", files) |> ignore
    return call(prop(n, "events"), "change", [obj([("target", n)])])
  })
  return obj([
    ("host", host),
    ("get", get_value),
    ("input", input),
    ("check", check),
    ("acceptance", acceptance),
    ("loadPlan", load_plan),
    (
      "click",
      v(fn(action : V) -> V {
        return call(
          prop(
            invoke(get_value, [v("[data-action=\"" + string(action) + "\"]")]),
            "events",
          ),
          "click",
          [],
        )
      }),
    ),
    (
      "upload",
      v(fn(files : V) -> V {
        let n : V = invoke(get_value, [v("[data-evidence-files]")])
        put(n, "files", files) |> ignore
        return call(prop(n, "events"), "change", [obj([("target", n)])])
      }),
    ),
  ])
}

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  obj([("harness", v(harness))])
}
