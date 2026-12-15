///|
fn example_market() -> Market {
  let rows = Array::makei(85, i => {
    [
      1.0,
      2.0,
      0.5,
      if i == 21 {
        1.1
      } else {
        1.0
      },
      20.0,
      1.0,
      1.01,
      0.99,
      1.0,
      1.0,
    ]
  })
  {
    ticket: "a".repeat(64),
    rows,
    a: "new",
    b: "up",
    x: 1,
    y: 1,
    metric: "win",
    exit: "1330",
    formula: ["C", "O", "H", "H"],
    lookback: 20,
    percentile: 50,
  }
}

///|
test "strict ties, context excluded, independent counts, changed horizon" {
  let j = example_market()
  let first = verify_market(j)
  assert_true(
    first
    is { "reviewed": true, "counts": [63, 0, 0, 1], "hits": [63, 0, 0, 1], .. },
  )
  let second = verify_market({ ..j, exit: "1430", x: 0, })
  assert_true(second is { "counts": [0, 1, 63, 0], "hits": [0, 0, 0, 0], .. })
  let before = j.rows[22][3]
  j.rows[22][3] = 1.2
  assert_true(verify_market(j) is { "mask": [true, true, ..], .. })
  j.rows[22][3] = before
  assert_eq(verify_market(j), first)
}

///|
test "reject future prices, invalid units and undeclared rolling windows" {
  let j = example_market()
  for
    bad in [
      { ..j, formula: ["exit", "O", "D", "T"], },
      { ..j, formula: ["V", "C", "H", "L"], },
      { ..j, lookback: 21, },
      { ..j, a: "hot", },
      { ..j, b: "new", },
      { ..j, rows: [], },
    ] {
    assert_true((Some(verify_market(bad)) catch { _ => None }) is None)
  }
}
