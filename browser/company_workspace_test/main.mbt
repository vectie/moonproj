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
  obj,
  merge,
  sequence,
  entries,
}

///|
let api_bindings : V = obj([])

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "desktop opens in an ordinary resizable window, not a screen-sized surface",
    ),
    v(fn() -> V {
      let group_279 : V = call(global_value("JSON"), "parse", [
        invoke(prop(prop(api_bindings, "dependency_2"), "readFileSync"), [
          make(global_value("URL"), [
            v("../../lepusa.json"),
            prop(prop(api_bindings, "meta"), "url"),
          ]),
          v("utf8"),
        ]),
      ])
      let window : V = prop(group_279, "window")
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(window, "titleBar"),
        v("native"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(window, "resizable"),
        v(true),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(window, "width"),
        v(1040),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(window, "height"),
        v(680),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "notEqual", [
        prop(window, "fullscreen"),
        v(true),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "notEqual", [
        prop(window, "maximized"),
        v(true),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v("job apps keep exact Book/path and follow the local shell hostname"),
    v(fn() -> V {
      let reference : V = v(
        "http://127.0.0.1:4201/?activity=wiki&workspace=book-research&path=wiki%2Fproposal.md",
      )
      let url : V = make(global_value("URL"), [
        invoke(prop(prop(api_bindings, "dependency_3"), "jobAppURL"), [
          reference,
          v("http://localhost:4283/?page=workspace&task=T"),
        ]),
      ])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(url, "origin"),
        v("http://localhost:4201"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        call(prop(url, "searchParams"), "get", [v("workspace")]),
        v("book-research"),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        call(prop(url, "searchParams"), "get", [v("path")]),
        v("wiki/proposal.md"),
      ])
      |> ignore
      let dev_url : V = make(global_value("URL"), [
        invoke(prop(prop(api_bindings, "dependency_3"), "jobAppURL"), [
          v(
            "http://127.0.0.1:4199/?activity=wiki&workspace=book-research&path=wiki%2Findex.md",
          ),
          v("http://localhost:4283/?page=workspace"),
        ]),
      ])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
        prop(dev_url, "origin"),
        v("http://localhost:4199"),
      ])
      |> ignore
      for
        value in entries(
          sequence([
            v("javascript:alert(1)"),
            v("https://example.com/?workspace=book-a&path=x&activity=wiki"),
            v("http://127.0.0.1:4201/"),
            v(
              "http://user:secret@127.0.0.1:4201/?workspace=book-a&path=x&activity=wiki",
            ),
            v("http://127.0.0.1:8888/?workspace=book-a&path=x&activity=wiki"),
          ]),
        ) {
        call(prop(prop(api_bindings, "dependency_1"), "default"), "equal", [
          invoke(prop(prop(api_bindings, "dependency_3"), "jobAppURL"), [
            value,
            v("http://localhost:4283"),
          ]),
          v(""),
        ])
        |> ignore
      }
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v("animated transfers require a newly observed exact contribution receipt"),
    v(fn() -> V {
      let next : V = sequence([
        obj([("id", v("A")), ("parent", v("G")), ("receipt", v("R1"))]),
      ])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(
          prop(prop(api_bindings, "dependency_3"), "newDeliveryReceipts"),
          [make(global_value("Map"), []), next],
        ),
        sequence([]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(
          prop(prop(api_bindings, "dependency_3"), "newDeliveryReceipts"),
          [
            make(global_value("Map"), [sequence([sequence([v("A"), v("")])])]),
            next,
          ],
        ),
        next,
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(
          prop(prop(api_bindings, "dependency_3"), "newDeliveryReceipts"),
          [
            make(global_value("Map"), [sequence([sequence([v("A"), v("R1")])])]),
            next,
          ],
        ),
        sequence([]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(
          prop(prop(api_bindings, "dependency_3"), "newDeliveryReceipts"),
          [
            make(global_value("Map"), [sequence([sequence([v("A"), v("")])])]),
            sequence([
              obj([("id", v("A")), ("parent", v("")), ("receipt", v("R1"))]),
            ]),
          ],
        ),
        sequence([]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v("reduced motion and manual pause retain readable static relationships"),
    v(fn() -> V {
      let css : V = invoke(
        prop(prop(api_bindings, "dependency_2"), "readFileSync"),
        [
          make(global_value("URL"), [
            v("./company_workspace.css"),
            prop(prop(api_bindings, "meta"), "url"),
          ]),
          v("utf8"),
        ],
      )
      let motion_css : V = invoke(
        prop(prop(api_bindings, "dependency_2"), "readFileSync"),
        [
          make(global_value("URL"), [
            v("./workspace_motion.css"),
            prop(prop(api_bindings, "meta"), "url"),
          ]),
          v("utf8"),
        ],
      )
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        css,
        make(global_value("RegExp"), [
          v("prefers-reduced-motion: reduce"),
          v(""),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        css,
        make(global_value("RegExp"), [v("data-motion=\"paused\""), v("")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        css,
        make(global_value("RegExp"), [
          v("grid-template-rows: 48px minmax\\(0,1fr\\) 100px"),
          v(""),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        motion_css,
        make(global_value("RegExp"), [
          v("prefers-reduced-motion: reduce"),
          v(""),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "match", [
        motion_css,
        make(global_value("RegExp"), [v("data-motion=\"paused\""), v("")]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  obj([])
}
