///|
/// Local measurement only. A row is control followed by treatment for
/// one authorized pair. There is no access to unallocated cases.
#derive(FromJson)
priv struct Assignment {
  contract : String
  ticket : String
  target_pp : Int32
  pairs : Int32
  rows : Array[String]
}

///|
fn execute(raw : String) -> Json raise {
  let data = @json.parse(raw, reject_duplicate_keys=true)
  if data
    is { "contract": "moonproj.release-interaction.v1", "window": window, .. } {
    return verify_market(
      @json.from_json(data),
      release=Some(@json.from_json(window)),
    )
  }
  if data is { "contract": "moonproj.depth.v1", .. } {
    return depth_review(@json.from_json(data))
  }
  if data is { "contract": "moonproj.market-interaction.v1", .. } {
    return verify_market(@json.from_json(data))
  }
  if data is { "contract": "moonproj.delta-check.v1", .. } {
    return check_delta(@json.from_json(data))
  }
  let job : Assignment = @json.from_json(data)
  guard job.contract == "moonproj.paired-experiment.v1" &&
    job.ticket.length() == 64 &&
    job.pairs >= 1 &&
    job.pairs <= 64 &&
    job.rows.length() == job.pairs &&
    job.target_pp != 0 &&
    job.target_pp >= -100 &&
    job.target_pp <= 100 else {
    fail("Invalid experiment assignment")
  }
  let mut control = 0
  let mut variant = 0
  // Two non-overlapping batches, in the order fixed before execution.
  // Retain both discordant counts: equal totals may hide individual changes.
  let gains = [0, 0]
  let losses = [0, 0]
  for i, row in job.rows {
    let half = if i < job.pairs / 2 { 0 } else { 1 }
    match row {
      "00" => ()
      "11" => {
        control += 1
        variant += 1
      }
      "01" => {
        variant += 1
        gains[half] += 1
      }
      "10" => {
        control += 1
        losses[half] += 1
      }
      _ => fail("Expected a binary pair")
    }
  }
  let delta = (variant - control) * 100
  let threshold = job.target_pp * job.pairs
  let verdict = if (threshold > 0 && delta >= threshold) ||
    (threshold < 0 && delta <= threshold) {
    "met"
  } else if delta * threshold < 0 {
    "opposite"
  } else {
    "missed"
  }
  {
    "contract": "moonproj.paired-result.v1",
    "ticket": job.ticket,
    "pairs": job.pairs,
    "control": control,
    "variant": variant,
    "gains": gains,
    "losses": losses,
    "verdict": verdict,
  }
}

///|
fn main {
  guard @env.args() is [_, file] else {
    println("usage: paired_experiment <assignment.json>")
    @env.exit(2)
  }
  let result = execute(@fs.read_file_to_string(file)) catch {
    _ => {
      println("Rejected paired experiment")
      @env.exit(1)
    }
  }
  println(result.stringify())
}
