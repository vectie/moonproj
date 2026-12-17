///|
test "stress includes recurring cash costs and delivery time" {
  assert_true(
    @solo_trial.assess(1, 6, 2000, 2800)
    is { "decision": "hold", "cash_left_cny": 0, "stress_cny": 0, .. },
  )
  assert_true(
    @solo_trial.assess(1, 6, 200, 1001)
    is { "decision": "review_only", "authorized": false, .. },
  )
  assert_true(@solo_trial.assess(1, 32, 0, 5000) is { "decision": "hold", .. })
  for
    (n, h, c, p) in [
      (2, 6, 30, 400),
      (1, 0, 0, 1),
      (1, 4, 2001, 10),
      (1, 3, 0, 0),
    ] {
    try @solo_trial.assess(n, h, c, p) catch {
      _ => continue
    } noraise {
      _ => fail("Outside limits")
    }
  }
}
