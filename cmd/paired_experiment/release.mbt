///|
/// Seconds since the Unix epoch. Releases are minute precision. Wait until
/// the entire publishing minute has elapsed before counting an observation.
#derive(FromJson)
priv struct ReleaseWindow {
  cutoffs : Array[Int32]
  published : Array[Int32]
  days : Int32
  minimum : Int32
}

///|
fn release_mask(w : ReleaseWindow, size : Int32) -> Array[Bool] raise {
  guard w.cutoffs.length() == size &&
    size > 0 &&
    w.days is (1..<=14) &&
    w.minimum is (1..<=3) else {
    fail("Invalid publication window")
  }
  let mut prev = 0
  for t in w.published {
    guard t >= prev && t % 60 == 0 && t > 0 && t <= w.cutoffs[size - 1] - 60 else {
      fail("Publication order or future observation")
    }
    prev = t
  }
  let mut lo = 0
  let mut hi = 0
  let mut last = 0
  let flags = []
  for d in w.cutoffs {
    guard d > last && d % 86400 == 7200 else {
      fail("Cutoff must be 10:00 CST")
    }
    last = d
    while hi < w.published.length() && w.published[hi] <= d - 60 {
      hi += 1
    }
    while lo < hi && w.published[lo] <= d - w.days * 86400 {
      lo += 1
    }
    flags.push(hi - lo >= w.minimum)
  }
  flags
}

///|
#derive(FromJson)
priv struct Observation {
  symbol : String
  month : String
  available : Int32
  book_at : Int32
  options_at : Int32
  buy : Double
  sell : Double
  call : Double
  put : Double
  bid : Double
  ask : Double
}

///|
#derive(FromJson)
priv struct DepthJob {
  ticket : String
  samples : Array[Observation]
  bid_heavy : Int32
  put_heavy : Int32
  forecast : Int32
  horizon : Int32
}

///|
/// Diagnostic only. At least one quote between signal and mark. No fills,
/// discovery, or method penalties can be issued by this contract.
fn depth_review(j : DepthJob) -> Json raise {
  let rows = j.samples
  guard j.ticket.length() == 64 &&
    rows.length() is (4..<=240) &&
    j.bid_heavy is (0 | 1) &&
    j.put_heavy is (0 | 1) &&
    (j.forecast == 1 || j.forecast == -1) &&
    j.horizon is (1 | 2) else {
    fail("Invalid micro experiment")
  }
  let mut prev = 0
  for s in rows {
    guard s.symbol == rows[0].symbol &&
      s.month == rows[0].month &&
      s.buy > 0 &&
      s.sell > 0 &&
      s.put >= 0 &&
      s.call >= 0 &&
      s.put + s.call > 0 &&
      s.ask > s.bid &&
      s.bid > 0 &&
      s.available > prev &&
      s.available >= s.options_at &&
      s.available >= s.book_at &&
      s.available - s.book_at <= 60 &&
      s.available - s.options_at <= 60 &&
      s.available / 86400 == rows[0].available / 86400 else {
      fail("Invalid depth observation")
    }
    prev = s.available
  }
  let counts = [0, 0, 0, 0]
  let hits = [0, 0, 0, 0]
  let confirm = [0, 0, 0, 0]
  let confirmed = [0, 0, 0, 0]
  // Inspect support for changes separately. No returns or hypothesis
  // selection are permitted on this post-collection coverage check.
  let changes = [0, 0, 0, 0]
  for i in 0..<(rows.length() - j.horizon - 1) {
    let s = rows[i]
    let entry = rows[i + 1]
    let mark = rows[i + 1 + j.horizon]
    if entry.book_at <= s.available ||
      mark.book_at <= entry.available ||
      entry.book_at - s.book_at > 95 ||
      mark.book_at - entry.book_at > 95 * j.horizon {
      continue
    }
    if i > 0 {
      let prev = rows[i - 1]
      if s.options_at > prev.options_at &&
        s.book_at > prev.book_at &&
        s.book_at - prev.book_at <= 95 &&
        s.put >= prev.put &&
        s.call >= prev.call &&
        s.put + s.call > prev.put + prev.call {
        let bid = s.buy * prev.sell > prev.buy * s.sell
        let put = s.put - prev.put > s.call - prev.call
        changes[(if bid { 2 } else { 0 }) + (if put { 1 } else { 0 })] += 1
      }
    }
    let a = (s.buy > s.sell) == (j.bid_heavy == 1)
    let b = (s.put > s.call) == (j.put_heavy == 1)
    let group = (if a { 2 } else { 0 }) + (if b { 1 } else { 0 })
    counts[group] += 1
    if (mark.ask + mark.bid - (entry.ask + entry.bid)) * j.forecast.to_double() >
      0 {
      hits[group] += 1
    }
    for c in 0..<4 {
      if (s.buy - s.sell > 0) == (j.bid_heavy == c / 2) &&
        (s.put - s.call > 0) == (j.put_heavy == c % 2) {
        confirm[c] += 1
        let start = (entry.ask + entry.bid) / 2
        let end = (mark.ask + mark.bid) / 2
        if (if j.forecast == 1 { end > start } else { end < start }) {
          confirmed[c] += 1
        }
      }
    }
  }
  guard confirm == counts && confirmed == hits else {
    fail("Depth disagreement")
  }
  {
    "contract": "moonproj.depth-result.v1",
    "ticket": j.ticket,
    "counts": counts,
    "hits": hits,
    "change_support": changes,
    "reviewed": true,
  }
}
