///|
fn import_rows(input : String) -> Json raise {
  let result = parse_import_csv(input)
  assert_eq(result.error, "")
  assert_true(result.within_limit)
  @json.parse(result.rows_json)
}

///|
test "project and contract CSV preserve BOM, CRLF, quotes and amount strings" {
  let project = "projCode,projName,projShortName,buCode,projStatus,beginDate"
  let contract = "contractCode,contractName,projCode,htClass,yfProviderName,htAmount,signDate"
  assert_eq(
    import_rows(
      "\uFEFF" +
      project +
      "\n P-1 ,示例项目,Short,BU-1,initiation,2026-10-11\n",
    ),
    [
      {
        "projCode": "P-1",
        "projName": "示例项目",
        "projShortName": "Short",
        "buCode": "BU-1",
        "projStatus": "initiation",
        "beginDate": "2026-10-11",
      },
    ],
  )
  assert_eq(
    import_rows(
      contract +
      "\r\nC-1,\"Legal, \"\"review\"\"\",P-1,consulting,\"供应商\r\n上海\",00123.40,2026-10-11\r\n",
    ),
    [
      {
        "contractCode": "C-1",
        "contractName": "Legal, \"review\"",
        "projCode": "P-1",
        "htClass": "consulting",
        "yfProviderName": "供应商\n上海",
        "htAmount": "00123.40",
        "signDate": "2026-10-11",
      },
    ],
  )
  assert_true(
    import_rows(
      contract +
      ",buCode\nC-1,Review,P-1,consulting,Vendor,123.40,2026-10-11,BU-1",
    )
    is [{ "buCode": "BU-1", .. }],
  )
}

///|
test "blank cells and quoted newlines survive whitespace normalization" {
  assert_eq(import_rows("a,b,c\n1,,\n2,\"\",last"), [
    { "a": "1", "b": "", "c": "" },
    { "a": "2", "b": "", "c": "last" },
  ])
  assert_eq(import_rows("a,b\r1,\"two\rthree\"\r2,four\r"), [
    { "a": "1", "b": "two\nthree" },
    { "a": "2", "b": "four" },
  ])
  assert_eq(import_rows("\n \t\r\na\n\n\"\"\nvalue\n \n"), [
    { "a": "" },
    { "a": "value" },
  ])
  assert_eq(import_rows("a,b\n\"a  b\" \t,\" c \""), [{ "a": "a  b", "b": "c" }])
  assert_eq(import_rows("constructor,prototype\nx,y"), [
    { "constructor": "x", "prototype": "y" },
  ])
}

///|
test "CSV reader discards partial rows at each boundary" {
  let columns = Array::makei(64, i => "field\{i}").join(",")
  let result = parse_import_csv("id\n" + "row\n".repeat(500))
  assert_eq(result.row_count, "500")
  assert_eq(result.preview_rows.length(), 5)
  assert_true(
    @json.parse(result.rows_json) is Array(rows) && rows.length() == 500,
  )
  assert_true(
    parse_import_csv(columns + "\n" + "1,".repeat(63) + "1").within_limit,
  )
  assert_true(parse_import_csv("a\n\"" + "b".repeat(32768) + "\"").within_limit)
  let cases = [
    ("id\n" + "row\n".repeat(501), "500"),
    ("a,b\n1,2\n3", "第 3 行有 1 列"),
    ("a,b,c\n1,2", "有 2 列，表头为 3 列"),
    ("a,b\n1,2,3", "有 3 列，表头为 2 列"),
    ("a, a\n1,2", "重复表头"),
    ("a,\n1,2", "表头为空或无效"),
    ("user email\nvalue", "表头为空或无效"),
    ("__proto__\nvalue", "表头为空或无效"),
    ("a,b\n1,\"open\nnext", "未闭合"),
    ("a,b\n1,ab\"cd", "字段内的引号"),
    ("a,b\n1,\"ok\"garbage", "结束引号后"),
    ("a\n\"b\u0000c\"", "不支持 NUL"),
    ("a".repeat(2 * 1024 * 1024 + 1), "2 Mi"),
    ("a\n\"" + "b".repeat(32769) + "\"", "32768"),
    (columns + ",extra\n1", "64"),
  ]
  for input in ["", "\uFEFF", "\n\r\n", "a,b", "a,b\n\n"] {
    cases.push((input, "为空或没有数据"))
  }
  for pair in cases {
    let rejected = parse_import_csv(pair.0)
    assert_true(rejected.error.contains(pair.1))
    assert_false(rejected.within_limit)
    assert_eq(rejected.rows_json, "[]")
    assert_eq(rejected.preview_rows, [])
    assert_eq(rejected.row_count, "0")
  }
}

///|
test "quoted CSV round trips Unicode and delimiters over 100 batches" {
  let parts = [
    "alpha", "中文", "a,b", "a\"b", "x\ny", "x\r\ny", "x\ry", "", "  ", "\t", "🙂",
  ]
  fn quote(text : String) -> String {
    "\"" + text.replace_all(old="\"", new="\"\"") + "\""
  }
  fn clean(text : String) -> String {
    text
    .replace_all(old="\r\n", new="\n")
    .replace_all(old="\r", new="\n")
    .trim()
    .to_owned()
  }
  for run in 0..<100 {
    let source = ["a,b"]
    let expected : Array[Json] = []
    for row in 0..<6 {
      let a = parts[(run + row) % parts.length()]
      let b = parts[(run * 3 + row * 7) % parts.length()]
      source.push(quote(a) + "," + quote(b))
      expected.push({ "a": clean(a), "b": clean(b) })
    }
    assert_eq(import_rows(source.join("\r\n")), Json::array(expected))
  }
}

///|
test "file callbacks decode real UTF-8 and clear the batch on failure or cancellation" {
  let bytes = @web.call(@web.construct("TextEncoder", []), "encode", [
    @web.val("\uFEFFid,name\r\nP-1,\"规划, \"\"一期\"\"\"\r\n"),
  ])
  let input = @web.object()
  input.set_with_string("files", @web.val(FixedArray::make(1, bytes)))
  let mut text = "old"
  for mode in ["onload", "onerror", "onabort"] {
    let reader = @web.object()
    let mut codec = ""
    reader.set_with_string("readAsText", (file, encoding : String) => {
      codec = encoding
      reader.set_with_string(
        "result",
        @web.call(@web.construct("TextDecoder", []), "decode", [file]),
      )
      @web.run(reader, mode, [])
    })
    @web.read_text(input, v => text = v, reader_factory=() => reader)
    assert_eq(codec, "utf-8")
    if mode == "onload" {
      assert_eq(import_rows(text), [
        { "id": "P-1", "name": "规划, \"一期\"" },
      ])
    } else {
      assert_eq(text, "")
    }
  }
  text = "old"
  @web.read_text(@web.object(), v => text = v)
  assert_eq(text, "")
}

///|
test "a failed reselect cancels dry run and resets the prior submission key" {
  fn step(msg : Msg, m : Model) -> Model {
    update(_ => none, msg, m).1
  }
  let first = step(
    ImportCsvLoaded("project", "id,name\nold,\"First, draft\""),
    initial_model(),
  )
  assert_eq(first.import_state, "ready")
  assert_eq(step(CommitImportBatch, first).import_state, "ready")
  let invalid = step(
    ImportCsvLoaded("project", "id,name\nnew,\"unfinished"),
    first,
  )
  assert_eq(invalid.import_state, "idle")
  assert_eq(invalid.import_key, "")
  assert_eq(invalid.import_rows_json, "[]")
  assert_true(invalid.import_note.contains("未闭合"))
  assert_eq(step(RunImportDryRun, invalid).import_state, "idle")
  let corrected = step(
    ImportCsvLoaded("project", "id,name\nnew,\"Corrected, draft\""),
    invalid,
  )
  assert_eq(corrected.import_preview_rows, [["new", "Corrected, draft"]])
  assert_eq(step(RunImportDryRun, corrected).import_state, "dry_run")
  assert_eq(
    step(CommitImportBatch, { ..corrected, import_state: "dry_run_ok", }).import_state,
    "committing",
  )
}
