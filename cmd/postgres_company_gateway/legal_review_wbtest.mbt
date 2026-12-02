///|
test "legal review gateway allow-lists each explicit command only" {
  assert_true(command_path_allowed(@http.Post, "/api/company/legal/reviews"))
  let prefix = "/api/company/legal/reviews/LR-id/"
  for
    action in [
      "findings", "decision", "signed-evidence", "obligations", "revise",
    ] {
    assert_true(command_path_allowed(@http.Post, prefix + action))
    assert_false(command_path_allowed(@http.Put, prefix + action))
  }
  assert_false(command_path_allowed(@http.Post, prefix + "request"))
  assert_false(command_path_allowed(@http.Post, prefix + "../findings"))
  assert_false(command_path_allowed(@http.Post, prefix + "approve"))
}

///|
test "MoonBird consumes exact bounded UTF-8 excerpts and has its own route" {
  assert_eq(
    legal_expert_review_id("/api/company/legal/reviews/LR-id/expert-draft"),
    Some("LR-id"),
  )
  assert_eq(
    legal_expert_review_id("/api/company/legal/reviews/../expert-draft"),
    None,
  )
  assert_eq(
    legal_expert_review_id("/api/company/legal/reviews/LR-id/request"),
    None,
  )
  let text = "前\r\n" + "测试😀".repeat(850)
  let parts = legal_expert_materials(text).unwrap()
  assert_true(parts.length() > 1)
  let exact = parts.map(item => native_text(item, "excerpt"))
  assert_eq(exact.join(""), text)
  assert_true(exact.all(part => @encoding/utf8.encode(part).length() <= 3000))
  assert_eq(legal_expert_materials("字".repeat(4001)), None)
}
