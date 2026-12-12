///|
test "file reports carry only the manifest and reuse exact evidence on replay" {
  let body : Json = {
    "input_files": [
      { "name": "论文.docx", "data": "AAEC/w==" },
      { "name": "核对.md", "data": "YWJj" },
    ],
  }
  let manifest = report_file_manifest(body)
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
