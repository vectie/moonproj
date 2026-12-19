///|
test "processing is local and editing clears any stale spreadsheet" {
  let sheet : @board.Sheet = {
    name: "x",
    user: "y",
    purpose: "z",
    columns: [{ name: "预算元", formula: ["amount", "预算："], }],
  }
  let draft = {
    ..blank_sheet("a"),
    text: "预算：2万元\n---\n预算：5元",
  }
  assert_eq(process_text(draft, "a", sheet).rows, [["20000.00"], ["5.00"]])
  assert_true(process_text(draft, "b", sheet).rows.is_empty())
  let invalid = process_text({ ..draft, text: "未披露", }, "a", sheet)
  assert_true(invalid.rows.is_empty() && invalid.error != "")
  let m = empty(true, "", { ideas: [], trials: [], })
  let changed = { ..m, scratch: draft, }
  assert_eq(ToJson::to_json(m.desk), ToJson::to_json(changed.desk))
  assert_false(experiment_draft(changed).contains("2万元"))
}
