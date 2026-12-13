///|
test "materials are inputs not reports; only their identity survives draft restore" {
  let (_, start) = objective_prepare(_ => none, objectives_test_model(), None)
  let id = start.dispatch_draft_id
  let raw : Array[Json] = [
    { "name": "proposal.md", "data": "YWJj" },
    { "name": "thesis.docx", "data": "b2xk" },
  ]
  let chosen = drafts_test_update(
    start,
    MaterialsRead(id, Json::array(raw).stringify(), ""),
  )
  let ordered = drafts_test_update(chosen, PrimaryMaterial("thesis.docx"))
  let draft = dispatch_active_draft(ordered).unwrap()
  let request = dispatch_draft_create_body(draft, "founder")
  assert_eq(
    products_text(
      dispatch_continuation_array(request, "source_files")[0],
      "name",
    ),
    "thesis.docx",
  )
  assert_true(products_field(request, "report_id") is Null)
  let stored = dispatch_draft_store(ordered)
  assert_false(stored.contains("b2xk"))
  let saved : DispatchDraftStore = @json.from_json(@json.parse(stored))
  assert_true(materials_need_reselect(saved.drafts[0]))
  let restored = { ..ordered, dispatch_drafts: saved.drafts, }
  let stale = drafts_test_update(restored, MaterialsRead(id, "[]", "wrong"))
  assert_true(materials_need_reselect(dispatch_active_draft(stale).unwrap()))
  let reselection = drafts_test_update(
    restored,
    MaterialsRead(id, Json::array(raw).stringify(), ""),
  )
  assert_eq(
    dispatch_active_draft(reselection).unwrap().materials,
    draft.materials,
  )
}
