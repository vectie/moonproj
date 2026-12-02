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
