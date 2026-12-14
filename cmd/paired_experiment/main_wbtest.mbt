///|
fn sample_assignment(rows : Array[String], target : Int32) -> String {
  let data : Json = {
    "contract": "moonproj.paired-experiment.v1",
    "ticket": "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
    "pairs": rows.length(),
    "rows": rows,
    "target_pp": target,
  }
  data.stringify()
}

///|
test "the signed threshold never hides opposite paired movements" {
  let rows = ["01", "01", "11", "10", "00"]
  let input = sample_assignment(rows, 20)
  assert_true(
    execute(input)
    is {
      "control": 2,
      "variant": 3,
      "verdict": "met",
      "gains": [2, 0],
      "losses": [0, 1],
      ..
    },
  )
  assert_true(execute(input) == execute(input))
  assert_true(
    execute(sample_assignment(rows, 21)) is { "verdict": "missed", .. },
  )
  assert_true(
    execute(sample_assignment(rows, -1)) is { "verdict": "opposite", .. },
  )
  assert_true(
    execute(sample_assignment(["10", "00"], -50)) is { "verdict": "met", .. },
  )
  assert_true(
    execute(sample_assignment(["01", "10"], 1))
    is { "verdict": "missed", "gains": [1, 0], "losses": [0, 1], .. },
  )
}

///|
test "no unsupported data or excess cases" {
  for
    bad in [
      sample_assignment([], 10),
      sample_assignment(["00"], 0),
      sample_assignment(["01", "unknown"], 10),
      sample_assignment(Array::make(65, "00"), 1),
      sample_assignment(["00"], 1).replace(old="\"pairs\":1", new="\"pairs\":2"),
    ] {
    try execute(bad) catch {
      _ => ()
    } noraise {
      _ => fail("Unexpected measurement")
    }
  }
}

///|
test "only a regression on a previously successful check has loss" {
  let ticket = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"
  let good : Reading = {
    scope: ticket,
    basis: "a",
    pairs: 8,
    control: 6,
    variant: 2,
    answer: -4,
  }
  let bad = { ..good, basis: "b", answer: 4, }
  for
    history in [
      [bad],
      [good, { ..bad, pairs: 16, }],
      [good, { ..bad, scope: ticket.replace(old="a", new="b"), }],
      [good, { ..good, basis: "b", }],
      [good, bad, { ..bad, basis: "c", }],
    ] {
    assert_true(check_delta({ ticket, history, }) is { "loss": 0, .. })
  }
  let job : Check = { ticket, history: [good, bad], }
  assert_true(
    check_delta(job) is { "loss": 1, "baseline": "a", "expected": -4, .. },
  )
  assert_true(check_delta(job) == check_delta(job))
  try check_delta({ ticket, history: [good, good], }) catch {
    _ => ()
  } noraise {
    _ => fail("Repeated evidence")
  }
}
