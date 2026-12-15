///|
test "release is invisible in its own minute, future and late events cannot enter" {
  let first = 1704074400
  let w : ReleaseWindow = {
    cutoffs: [first, first + 86400],
    published: [first - 86400, first - 60, first, first + 60],
    days: 1,
    minimum: 1,
  }
  assert_true(release_mask(w, 2) == [true, true])
  let later = { ..w, published: [first, first + 60], }
  assert_true(release_mask(later, 2) == [false, true])
  let future = { ..w, published: [first + 86400], }
  assert_true((Some(release_mask(future, 2)) catch { _ => None }) is None)
  let early = { ..w, published: [first - 86400], }
  assert_true(release_mask(early, 2) == [false, false])
}

///|
test "count a delayed release separately and reject backwards clocks" {
  let j = example_market()
  let first = 1704074400
  let w : ReleaseWindow = {
    cutoffs: Array::makei(64, i => first + i * 86400),
    published: [first + 60],
    days: 2,
    minimum: 1,
  }
  let result = verify_market(
    { ..j, formula: [], lookback: 0, percentile: 0, },
    release=Some(w),
  )
  assert_true(
    result is { "mask": [false, true, true, false, ..], "reviewed": true, .. },
  )
  let bad = { ..w, cutoffs: [first, first], }
  assert_true((Some(release_mask(bad, 2)) catch { _ => None }) is None)
}

///|
test "depth mark follows entry, no credit or stale quote" {
  let samples : Array[Observation] = Array::makei(5, i => {
    let at = 1704074400 + i * 60
    {
      symbol: "510050",
      month: "202401",
      available: at + 2,
      book_at: at,
      options_at: at,
      bid: 10.0 + i.to_double(),
      ask: 11.0 + i.to_double(),
      buy: 10,
      sell: 5,
      call: 4,
      put: 8,
    }
  })
  let j : DepthJob = {
    samples,
    ticket: "f".repeat(64),
    forecast: 1,
    horizon: 1,
    bid_heavy: 1,
    put_heavy: 1,
  }
  assert_true(
    depth_review(j) is { "hits": [0, 0, 0, 3], "counts": [0, 0, 0, 3], .. },
  )
  samples[1] = { ..samples[1], book_at: samples[1].available + 1, }
  assert_true((Some(depth_review(j)) catch { _ => None }) is None)
}
