///|
/// The first 21 rows supply context only. No aggregate, flag, selected
/// outcome, expected direction or research credit comes from the proposer.
#derive(FromJson)
priv struct Market {
  ticket : String
  rows : Array[Array[Double]]
  a : String
  b : String
  x : Int32
  y : Int32
  metric : String
  exit : String
  formula : Array[String]
  lookback : Int32
  percentile : Int32
}

///|
fn field(
  key : String,
  today : Array[Double],
  prior : Array[Double],
) -> Double raise {
  match key {
    "O" => today[0]
    "H" => today[1]
    "L" => today[2]
    "C" => today[3]
    "V" => today[4]
    "PO" => prior[0]
    "PH" => prior[1]
    "PL" => prior[2]
    "PC" => prior[3]
    "PV" => prior[4]
    "D" => today[8]
    "T" => today[9]
    _ => fail("Non-observable field")
  }
}

///|
fn spread(job : Market, i : Int32) -> Double raise {
  let f = job.formula.map(k => field(k, job.rows[i], job.rows[i - 1]))
  f[0] / f[1] - f[2] / f[3]
}

///|
fn observed(job : Market, i : Int32, key : String) -> Bool raise {
  let d = job.rows[i]
  let prev = job.rows[i - 1]
  let body = (d[3] - d[0]).abs()
  match key {
    "up" => d[3] > d[0]
    "big" => body * 10000.0 >= 35.0 * d[0]
    "body" => d[1] > d[2] && body * 2.0 >= d[1] - d[2]
    "gap" => d[0] > d[8]
    "hot" => d[4] > prev[4]
    "wide" => (d[1] - d[2]) / d[0] > (prev[1] - prev[2]) / prev[0]
    "upper" => d[1] + d[2] > d[3] + d[0]
    "trend" => d[8] > prev[0]
    "late" => d[8] > d[9]
    "high" => 2.0 * d[3] > d[1] + d[2]
    _ => fail("Unknown signal")
  }
}

///|
fn outcome(job : Market, i : Int32) -> Bool {
  let row = job.rows[i]
  let bp = (row[if job.exit == "1330" { 6 } else { 7 }] / row[5] - 1.0) *
    10000.0
  match job.metric {
    "win" => bp > 10.0
    "loss" => bp < 10.0
    _ => bp > 20.0
  }
}

///|
fn verify_market(job : Market, release~ : ReleaseWindow? = None) -> Json raise {
  guard job.ticket.length() == 64 &&
    job.rows.length() is (85 | 149) &&
    job.x is (0 | 1) &&
    job.y is (0 | 1) &&
    job.a != job.b &&
    job.b != "new" &&
    job.metric is ("win" | "loss" | "stress") &&
    job.exit is ("1330" | "1430") else {
    fail("Invalid market assignment")
  }
  for row in job.rows {
    guard row.length() == 10 &&
      row.iter().all(n => n > 0.0 && n < 1.0e16) &&
      row[1] >= row[0] &&
      row[1] >= row[3] &&
      row[2] <= row[0] &&
      row[2] <= row[3] else {
      fail("Invalid market row")
    }
  }
  let external = if release is Some(w) {
    guard job.a == "new" &&
      job.formula.is_empty() &&
      job.lookback == 0 &&
      job.percentile == 0 else {
      fail("Overlapping inputs")
    }
    release_mask(w, job.rows.length() - 21)
  } else {
    []
  }
  if job.a == "new" && release is None {
    guard job.formula.length() == 4 &&
      job.lookback is (5..<=20) &&
      job.percentile is (25..<=75) else {
      fail("Invalid rolling spread")
    }
    for j in [0, 2] {
      guard (job.formula[j] is ("V" | "PV")) ==
        (job.formula[j + 1] is ("V" | "PV")) else {
        fail("Incompatible ratio")
      }
    }
  } else if !job.formula.is_empty() || job.percentile != 0 || job.lookback != 0 {
    fail("Unexpected formula")
  }
  let mask = []
  let counts = [0, 0, 0, 0]
  let hits = [0, 0, 0, 0]
  for i in 21..<job.rows.length() {
    let a = if release is Some(_) {
      external[i - 21]
    } else if job.a == "new" {
      let past = []
      for j in (i - job.lookback)..<i {
        past.push(spread(job, j))
      }
      past.sort()
      spread(job, i) > past[(job.lookback * job.percentile - 1) / 100]
    } else {
      observed(job, i, job.a)
    }
    mask.push(a)
    let cell = (if a == (job.x == 1) { 2 } else { 0 }) +
      (if observed(job, i, job.b) == (job.y == 1) { 1 } else { 0 })
    counts[cell] += 1
    if outcome(job, i) {
      hits[cell] += 1
    }
  }
  // Second pass in reverse order. Rank by strict comparisons without
  // sorting. Review each quadrant by membership, not a copied cell index.
  let n = [0, 0, 0, 0]
  let k = [0, 0, 0, 0]
  for i = job.rows.length() - 1; i >= 21; i = i - 1 {
    let a = if release is Some(w) {
      let end = w.cutoffs[i - 21]
      w.published
      .iter()
      .filter(t => t + 60 <= end && end - t < w.days * 86400)
      .count() >=
      w.minimum
    } else if job.a == "new" {
      let now = spread(job, i)
      let mut smaller = 0
      for lag in 1..<(job.lookback + 1) {
        if spread(job, i - lag) < now {
          smaller += 1
        }
      }
      smaller * 100 >= job.lookback * job.percentile
    } else {
      observed(job, i, job.a)
    }
    guard a == mask[i - 21] else { fail("Rank mismatch") }
    let b = observed(job, i, job.b)
    for group in 0..<4 {
      if (group / 2 == job.x) == a && (group % 2 == job.y) == b {
        n[group] += 1
        if outcome(job, i) {
          k[group] += 1
        }
      }
    }
  }
  guard n == counts && k == hits else { fail("Counter mismatch") }
  {
    "contract": "moonproj.market-result.v1",
    "ticket": job.ticket,
    "mask": mask,
    "counts": counts,
    "hits": hits,
    "reviewed": true,
  }
}
