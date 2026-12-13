///|
fn legal_review_command_path(path : String) -> Bool {
  let prefix = "/api/company/legal/reviews/"
  ["findings", "decision", "signed-evidence", "obligations", "revise"].any(fn(
    action,
  ) {
    path_with_identifier_suffix(prefix, "/" + action, path)
  })
}
