///|
test "a file manifest preserves exact attributed edits without copying file data" {
  let manifest = report_file_manifest({
    "input_files": [
      {
        "name": "核对.md",
        "data": "YWJj",
        "edits": [
          {
            "by": "worker",
            "worker_id": "methods",
            "command_id": "c",
            "original": " 30",
            "replacement": " 24",
            "reason": "实际人数",
            "data": "private",
          },
        ],
      },
    ],
  })
  guard manifest is Array([file]) &&
    json_field(file, "edits") is Some(Array([edit])) else {
    raise fail("missing edits")
  }
  assert_eq(json_text(edit, "command_id", ""), "c")
  assert_eq(json_text(edit, "original", ""), " 30")
  assert_eq(json_text(edit, "replacement", ""), " 24")
  assert_eq(json_text(edit, "reason", ""), "实际人数")
  assert_false(manifest.stringify().contains("private"))
}

///|
test "file reports carry only the manifest and reuse exact evidence on replay" {
  let body : Json = {
    "input_files": [
      { "name": "论文.docx", "data": "AAEC/w==" },
      { "name": "核对.md", "data": "YWJj" },
    ],
  }
  let manifest = report_file_manifest(body)
  guard manifest is Array([word, note]) else { raise fail("manifest") }
  assert_true(json_field(word, "format_issue") is Some(_))
  assert_true(json_field(note, "format_issue") is None)
  assert_false(manifest.stringify().contains("AAEC/w=="))
  assert_true(
    manifest
    .stringify()
    .contains(
      "3d1f57c984978ef98a18378c8166c1cb8ede02c03eeb6aee7e2f121dfeee3e56",
    ),
  )
  let report : Json = {
    "task_id": "T",
    "project_id": "P",
    "report_id": "R",
    "report_files": manifest,
  }
  let sql = report_files_sql(report, body)
  assert_true(sql.contains("AAEC/w=="))
  assert_true(report_file_key("T", "R", "a") != report_file_key("B", "R", "a"))
  let binding = plan_task_acceptance_binding(
    { "task_id": "T", "project_id": "P" },
    { "report_id": "R" },
    report,
  )
  assert_eq(json_text(binding, "accepted_report_id", ""), "R")
}

///|
test "file imports reject empty content, duplicate filenames and paths" {
  for
    bad in (
      [
        { "name": "bad", "data": "" },
        { "name": "../notes", "data": "YWJj" },
        { "name": "same", "data": "YWJj" },
      ] : Array[Json]) {
    let result = report_file_manifest({
      "input_files": [{ "name": "same", "data": "YWJj" }, bad],
    }) catch {
      _ => Json::null()
    }
    assert_true(result is Null)
  }
}

///|
test "saved notes stay with the exact file and cannot replace bytes or digest" {
  let manifest = report_file_manifest({
    "input_files": [
      {
        "name": "改名.md",
        "data": "YWJj",
        "sha256": "not real",
        "fulfills": "来源.md",
        "passage": "§3",
        "gap": "补访谈",
        "decision_keys": ["decision"],
        "criteria": ["逐条比对"],
      },
    ],
  })
  guard manifest is Array([file]) else { raise fail("expected one file") }
  assert_eq(json_text(file, "passage", ""), "§3")
  assert_true(
    json_field(file, "decision_keys") is Some(Array([String("decision")])),
  )
  assert_true(
    json_field(file, "criteria") is Some(Array([String("逐条比对")])),
  )
  assert_eq(json_text(file, "fulfills", ""), "来源.md")
  assert_true(json_field(file, "data") is None)
  assert_eq(
    json_text(file, "sha256", ""),
    @crypto.bytes_to_hex_string(@crypto.sha256(b"abc")),
  )
}
