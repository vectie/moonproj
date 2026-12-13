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
  merge,
  sequence,
  entries,
  fallback,
  type_name,
  wait,
  promise,
  throw_value,
  wrap_async,
  fallthrough,
  absent,
}

///|
let api_bindings : V = obj([])

///|
let server_root : Ref[V] = Ref(undef())

///|
let output : Ref[V] = Ref(undef())

///|
let require : Ref[V] = Ref(undef())

///|
fn safe_table(table : V) -> V {
  if truthy(
      v(
        !truthy(
          call(
            make(global_value("RegExp"), [v("^[A-Za-z0-9_]+$"), v("")]),
            "test",
            [table],
          ),
        ),
      ),
    ) {
    return throw_value(make(global_value("Error"), [v("unsafe table name")]))
  }
  return v("`" + string(table) + "`")
}

///|
fn main_value() -> V {
  promise(() => {
    let dotenv : V = @host.checked(() => {
      invoke(require.val, [
        call(prop(prop(api_bindings, "dependency_1"), "default"), "join", [
          server_root.val,
          v("node_modules/dotenv"),
        ]),
      ])
    })
    @host.checked(() => {
      call(dotenv, "config", [
        obj([
          (
            "path",
            call(prop(prop(api_bindings, "dependency_1"), "default"), "join", [
              server_root.val,
              v(".env"),
            ]),
          ),
          ("quiet", v(true)),
        ]),
      ])
    })
    |> ignore
    let mysql : V = @host.checked(() => {
      invoke(require.val, [
        call(prop(prop(api_bindings, "dependency_1"), "default"), "join", [
          server_root.val,
          v("node_modules/mysql2/promise.js"),
        ]),
      ])
    })
    let pool : V = @host.checked(() => {
      call(mysql, "createPool", [
        obj([
          ("host", prop(prop(global_value("process"), "env"), "DB_HOST")),
          (
            "port",
            invoke(global_value("Number"), [
              fallback(prop(prop(global_value("process"), "env"), "DB_PORT"), () => {
                v(3306)
              }),
            ]),
          ),
          ("user", prop(prop(global_value("process"), "env"), "DB_USER")),
          (
            "password",
            prop(prop(global_value("process"), "env"), "DB_PASSWORD"),
          ),
          ("database", prop(prop(global_value("process"), "env"), "DB_NAME")),
          ("waitForConnections", v(true)),
          ("connectionLimit", v(2)),
          ("connectTimeout", v(10000)),
        ]),
      ])
    })
    let attempted = wrap_async(() => {
      let group_1197 : V = wait(() => call(pool, "query", [v("SHOW TABLES")]))
      let table_rows : V = opt(group_1197, "0")
      let table_key : V = @host.checked(() => {
        lookup(
          call(global_value("Object"), "keys", [
            fallback(lookup(table_rows, v(0)), () => obj([])),
          ]),
          v(0),
        )
      })
      if truthy(v(!truthy(table_key))) {
        return @host.reject(
          make(global_value("Error"), [v("source returned no table metadata")]),
        )
      }
      let tables : V = sequence([])
      for row in entries(table_rows) {
        let table : V = @host.checked(() => {
          invoke(global_value("String"), [lookup(row, table_key)])
        })
        let quoted : V = @host.checked(() => safe_table(table))
        let group_1526 : V = wait(() => {
          call(pool, "query", [
            v("SELECT COUNT(*) AS rows FROM " + string(quoted)),
          ])
        })
        let counts : V = opt(group_1526, "0")
        let group_1609 : V = wait(() => {
          call(pool, "query", [
            v(
              "SHOW KEYS FROM " +
              string(quoted) +
              " WHERE Key_name = 'PRIMARY' ORDER BY Seq_in_index",
            ),
          ])
        })
        let keys : V = opt(group_1609, "0")
        @host.checked(() => {
          call(tables, "push", [
            obj([
              ("table", table),
              (
                "rows",
                invoke(global_value("Number"), [
                  fallback(opt(lookup(counts, v(0)), "rows"), () => v(0)),
                ]),
              ),
              (
                "primary_key",
                call(keys, "map", [
                  v(fn(key : V) -> V {
                    return invoke(global_value("String"), [
                      prop(key, "Column_name"),
                    ])
                  }),
                ]),
              ),
            ]),
          ])
        })
        |> ignore
      }
      let report : V = @host.checked(() => {
        obj([
          ("format", v("moonproj.erp.mysql.inventory.v1")),
          ("state", v("read_only_metadata_verified")),
          ("source_kind", v("mysql")),
          ("table_count", prop(tables, "length")),
          (
            "tables",
            call(tables, "sort", [
              v(fn(a : V, b : V) -> V {
                return call(prop(a, "table"), "localeCompare", [
                  prop(b, "table"),
                ])
              }),
            ]),
          ),
          ("rows_read", v(false)),
          ("credentials_emitted", v(false)),
        ])
      })
      @host.checked(() => {
        call(prop(prop(api_bindings, "dependency_0"), "default"), "mkdirSync", [
          call(prop(prop(api_bindings, "dependency_1"), "default"), "dirname", [
            output.val,
          ]),
          obj([("recursive", v(true))]),
        ])
      })
      |> ignore
      @host.checked(() => {
        call(
          prop(prop(api_bindings, "dependency_0"), "default"),
          "writeFileSync",
          [
            output.val,
            v(
              string(
                call(global_value("JSON"), "stringify", [report, absent, v(2)]),
              ) +
              "\n",
            ),
            v("utf8"),
          ],
        )
      })
      |> ignore
      @host.checked(() => {
        call(prop(global_value("process"), "stdout"), "write", [
          combine(
            call(global_value("JSON"), "stringify", [
              obj([
                ("output", output.val),
                ("state", prop(report, "state")),
                ("table_count", prop(report, "table_count")),
                ("rows_read", prop(report, "rows_read")),
                ("credentials_emitted", prop(report, "credentials_emitted")),
              ]),
            ]),
            v("\n"),
          ),
        ])
      })
      |> ignore
      fallthrough
    })
    wait(() => call(pool, "end", [])) |> ignore
    match attempted {
      Ok(value) => if !same(value, fallthrough) { return value }
      Err(thrown) => return @host.reject(thrown)
    }
    undef()
  })
}

///|
#export_name("initialize")
pub fn initialize(bindings : V) -> V {
  ignore(merge([api_bindings, bindings]))
  @host.set_thrower(prop(bindings, "throwValue"))
  server_root.val = call(
    prop(prop(api_bindings, "dependency_1"), "default"),
    "resolve",
    [
      fallback(prop(prop(global_value("process"), "env"), "ERP_SERVER_ROOT"), () => {
        v("../erp/erp_new/server")
      }),
    ],
  )
  output.val = call(
    prop(prop(api_bindings, "dependency_1"), "default"),
    "resolve",
    [
      fallback(lookup(prop(global_value("process"), "argv"), v(2)), () => {
        v("/tmp/moonproj-erp-mysql-inventory.json")
      }),
    ],
  )
  require.val = invoke(
    prop(prop(api_bindings, "dependency_2"), "createRequire"),
    [prop(prop(api_bindings, "meta"), "url")],
  )
  call(main_value(), "catch", [
    v(fn(error_value : V) -> V {
      let code : V = if truthy(
          v(same(v(type_name(opt(error_value, "code"))), v("string"))),
        ) {
        prop(error_value, "code")
      } else {
        v("metadata_probe_failed")
      }
      call(prop(global_value("process"), "stderr"), "write", [
        v("ERP MySQL metadata probe failed: " + string(code) + "\n"),
      ])
      |> ignore
      put(global_value("process"), "exitCode", v(1)) |> ignore
      undef()
    }),
  ])
  |> ignore
  obj([])
}
