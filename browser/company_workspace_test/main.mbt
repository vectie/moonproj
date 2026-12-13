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
  absent,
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
      let group_317 : V = call(global_value("JSON"), "parse", [
        invoke(prop(prop(api_bindings, "dependency_2"), "readFileSync"), [
          make(global_value("URL"), [
            v("../../lepusa.json"),
            prop(prop(api_bindings, "meta"), "url"),
          ]),
          v("utf8"),
        ]),
      ])
      let window : V = prop(group_317, "window")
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
          v("grid-template-rows: 48px minmax\\(0,1fr\\) 56px"),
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
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "only observed assignments, same-command returns and new native bundles transfer",
    ),
    v(fn() -> V {
      let job : V = obj([
        ("command", v("root")),
        (
          "members",
          make(global_value("Map"), [sequence([sequence([v("X"), v(false)])])]),
        ),
        ("report", v("")),
      ])
      let returned : V = merge([
        obj([]),
        job,
        obj([
          (
            "members",
            make(global_value("Map"), [
              sequence([
                sequence([v("X"), v(true)]),
                sequence([v("Y"), v(false)]),
              ]),
            ]),
          ),
        ]),
      ])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(prop(prop(api_bindings, "dependency_3"), "workTransitions"), [
          absent, job,
        ]),
        sequence([]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(prop(prop(api_bindings, "dependency_3"), "workTransitions"), [
          job, job,
        ]),
        sequence([]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(prop(prop(api_bindings, "dependency_3"), "workTransitions"), [
          job, returned,
        ]),
        sequence([
          sequence([v("returned"), v("X")]),
          sequence([v("assigned"), v("Y")]),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(prop(prop(api_bindings, "dependency_3"), "workTransitions"), [
          job,
          merge([obj([]), job, obj([("report", v("DELIVERY-other"))])]),
        ]),
        sequence([]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(prop(prop(api_bindings, "dependency_3"), "workTransitions"), [
          returned,
          merge([obj([]), returned, obj([("report", v("DELIVERY-root"))])]),
        ]),
        sequence([sequence([v("integrated"), v("root")])]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(prop(prop(api_bindings, "dependency_3"), "workTransitions"), [
          job,
          merge([
            obj([]),
            job,
            obj([
              (
                "members",
                make(global_value("Map"), [
                  sequence([sequence([v("C"), v(true)])]),
                ]),
              ),
            ]),
          ]),
        ]),
        sequence([]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  invoke(prop(prop(api_bindings, "dependency_0"), "default"), [
    v(
      "local change markers distinguish viewing from acceptance, scoped to actor/project/job",
    ),
    v(fn() -> V {
      let previous : V = obj([
        ("stage", v("running")),
        ("command", v("v1")),
        ("members", sequence([sequence([v("a"), v(false)])])),
        ("report", v("")),
        ("receipt", v("")),
      ])
      let next : V = merge([
        obj([]),
        previous,
        obj([
          (
            "members",
            sequence([sequence([v("a"), v(true)]), sequence([v("b"), v(true)])]),
          ),
        ]),
      ])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(prop(prop(api_bindings, "dependency_3"), "jobChanges"), [
          absent, next,
        ]),
        sequence([]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(prop(prop(api_bindings, "dependency_3"), "jobChanges"), [
          previous, previous,
        ]),
        sequence([]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(prop(prop(api_bindings, "dependency_3"), "jobChanges"), [
          previous, next,
        ]),
        sequence([v("1 位专员交回")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(prop(prop(api_bindings, "dependency_3"), "jobChanges"), [
          previous,
          merge([obj([]), next, obj([("command", v("v2"))])]),
        ]),
        sequence([]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(prop(prop(api_bindings, "dependency_3"), "jobChanges"), [
          previous,
          merge([obj([]), next, obj([("stage", v("unknown"))])]),
        ]),
        sequence([]),
      ])
      |> ignore
      let bundle : V = merge([
        obj([]),
        next,
        obj([("report", v("DELIVERY-v1"))]),
      ])
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(prop(prop(api_bindings, "dependency_3"), "jobChanges"), [
          next, bundle,
        ]),
        sequence([v("新交付版")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(prop(prop(api_bindings, "dependency_3"), "jobChanges"), [
          bundle, bundle,
        ]),
        sequence([]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "deepEqual", [
        invoke(prop(prop(api_bindings, "dependency_3"), "jobChanges"), [
          bundle,
          merge([obj([]), bundle, obj([("receipt", v("DELIVERY-v1"))])]),
        ]),
        sequence([v("目标已采纳")]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "notEqual", [
        invoke(prop(prop(api_bindings, "dependency_3"), "seenKey"), [
          v("a"),
          v("b:c"),
          v("d"),
        ]),
        invoke(prop(prop(api_bindings, "dependency_3"), "seenKey"), [
          v("a:b"),
          v("c"),
          v("d"),
        ]),
      ])
      |> ignore
      call(prop(prop(api_bindings, "dependency_1"), "default"), "notEqual", [
        invoke(prop(prop(api_bindings, "dependency_3"), "seenKey"), [
          v("a"),
          v("b"),
          v("c"),
        ]),
        invoke(prop(prop(api_bindings, "dependency_3"), "seenKey"), [
          v("a"),
          v("x"),
          v("c"),
        ]),
      ])
      |> ignore
      undef()
    }),
  ])
  |> ignore
  obj([])
}
