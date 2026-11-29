///|
#warnings("-alert_unstable")
test "execution cockpit renders activity, attention, and ledger boundary" {
  let projection = @execution_cockpit.sample_projection()
  assert_eq(projection.total, 5)
  assert_eq(projection.inbox.open_items().length(), 3)
  let rendered = @execution_cockpit.view().render_to_string()
  assert_true(rendered.contains("Attention Inbox"))
  assert_true(rendered.contains("不替代公司账"))
  assert_true(rendered.contains(@agent_port.protocol_version()))
}
