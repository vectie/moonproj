///|
/// The caller binds scope to an actor and a particular study. Only the
/// same signed count operation on the same batch size is comparable.
#derive(FromJson)
priv struct Reading {
  scope : String
  basis : String
  pairs : Int32
  control : Int32
  variant : Int32
  answer : Int32
}

///|
#derive(FromJson)
priv struct Check {
  ticket : String
  history : Array[Reading]
}

///|
/// Recompute from bounded observations, never from a claimed level or
/// a forecast verdict. A regression consumes its successful baseline.
fn check_delta(job : Check) -> Json raise {
  guard job.ticket.length() == 64 &&
    job.history.length() <= 8 &&
    job.history.last() is Some(current) else {
    fail("Invalid check")
  }
  let seen : Set[String] = Set([])
  let mut baseline = ""
  for i, r in job.history {
    guard r.scope.length() == 64 &&
      !r.basis.is_empty() &&
      r.pairs >= 1 &&
      r.pairs <= 64 &&
      r.control >= 0 &&
      r.control <= r.pairs &&
      r.variant >= 0 &&
      r.variant <= r.pairs else {
      fail("Invalid evidence")
    }
    if r.scope != current.scope || r.pairs != current.pairs {
      continue
    }
    guard !seen.contains(r.basis) else { fail("Duplicate evidence") }
    seen.insert(r.basis)
    let expected = r.variant - r.control
    let correct = r.answer == expected
    if i == job.history.length() - 1 {
      let regression = !correct && !baseline.is_empty()
      return {
        "contract": "moonproj.delta-result.v1",
        "ticket": job.ticket,
        "basis": r.basis,
        "baseline": baseline,
        "expected": expected,
        "correct": correct,
        "loss": if regression {
          1
        } else {
          0
        },
      }
    }
    baseline = if correct { r.basis } else { "" }
  }
  fail("Missing current observation")
}
