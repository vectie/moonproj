///|
#derive(FromJson, ToJson)
pub struct Targets {
  max_cost_per_accepted_cny : Double
  min_yield_pct : Int32
  min_first_pass_pct : Int32
  max_elapsed_s : Int32
}

///|
/// Batch costs include the entire batch. A batch with no usable output
/// has no defined unit price, even if the batch cost is known.
pub fn Comparison::unit_cost(c : Comparison) -> Double? {
  if c.accepted > 0 && c.cost_cny is Number(total, ..) {
    Some(total / c.accepted.to_double())
  } else {
    None
  }
}

///|
/// Return all reasons a simulated alternative needs review, keeping
/// the controller's selected design separate from this independent check.
pub fn Comparison::holds(c : Comparison, limits : Targets?) -> Array[String] {
  let out = []
  if c.accepted == 0 {
    out.push("no_output")
  }
  if c.cost_cny is Null {
    out.push("cost_unknown")
  }
  if limits is Some(t) {
    if c.accepted * 100 < c.units * t.min_yield_pct {
      out.push("yield")
    }
    if c.first_pass * 100 < c.units * t.min_first_pass_pct {
      out.push("first_pass")
    }
    if c.elapsed_s > t.max_elapsed_s.to_double() {
      out.push("elapsed")
    }
    if c.unit_cost() is Some(cost) && cost > t.max_cost_per_accepted_cny {
      out.push("cost")
    }
  } else {
    out.push("targets_unknown")
  }
  out
}

///|
fn unit_json(c : Comparison) -> Json {
  if c.unit_cost() is Some(cost) {
    Json::number(cost)
  } else {
    Json::null()
  }
}

///|
/// Export an inert follow-up bound to a validated run. Local decisions
/// cannot become a business commitment or change the engineering release.
pub fn Review::feedback(
  r : Review,
  project : String,
  decision : String,
  next : String,
) -> Json raise {
  guard studies().any(s => s.id == project) &&
    decision is ("review" | "revise" | "pause") &&
    present(next, 2000) else {
    fail("请选择研究项目、复盘处置并填写下一步。")
  }
  let metrics : Array[Json] = r.alternatives.map(c => {
    "case_id": c.id,
    "accepted": c.accepted,
    "units": c.units,
    "cost_per_accepted_cny": unit_json(c),
    "yield_pct": 100.0 * c.accepted.to_double() / c.units.to_double(),
    "first_pass_pct": 100.0 * c.first_pass.to_double() / c.units.to_double(),
    "human_s": c.human_s,
    "elapsed_s": c.elapsed_s,
    "adaptation_s": c.adaptation_s,
    "holds": c.holds(r.targets),
  })
  let status = if r.selected == "" {
    "no_selection"
  } else if r.alternatives.any(c => {
      c.id == r.selected && c.holds(r.targets).is_empty()
    }) {
    "within_simulation_targets"
  } else {
    "needs_review"
  }
  {
    "schema": "moonsuite.factory.feedback.v1",
    "factory_id": "factory-01",
    "run_id": r.run_id,
    "product_id": r.product_id,
    "revision": r.revision,
    "population": if r.population == "" {
      Json::null()
    } else {
      Json::string(r.population)
    },
    "run_sha256": r.digest,
    "producer": "moonproj",
    "project": project,
    "opportunity_id": r.opportunity_id,
    "decision": decision,
    "selected": r.selected,
    "gates": {
      "simulation": status,
      "demand": r.demand,
      "budget": "unapproved",
      "physical": "unverified",
    },
    "metrics": metrics,
    "t1_comparison": r.challenge(),
    "next": next.trim().to_owned(),
    "evidence_kind": "simulation",
    "authorized": false,
    "physical_effects": false,
    "measured": false,
    "released": false,
  }
}

///|
/// A conservative screen for user effort on a matched simulated batch.
/// Saving operator time by producing fewer accepted units cannot pass.
#derive(ToJson)
pub struct Challenge {
  case_id : String
  status : String
  reasons : Array[String]
}

///|
pub fn Review::challenge(r : Review) -> Array[Challenge] {
  let peers = r.alternatives.filter(c => c.platform != "t1")
  let missing = ["manual", "dedicated", "fixed-arm"].filter(kind => {
    !peers.any(p => p.platform == kind && p.unit_cost() is Some(_))
  })
  r.alternatives
  .filter(c => c.platform == "t1")
  .map(c => {
    let reasons = c.holds(r.targets)
    let status = if !reasons.is_empty() {
      "targets_unmet"
    } else if !missing.is_empty() {
      reasons.append(missing)
      "incomplete_baselines"
    } else {
      for p in peers {
        guard p.unit_cost() is Some(unit) else { continue }
        let weaker = []
        if c.accepted < p.accepted {
          weaker.push("yield")
        }
        if c.first_pass < p.first_pass {
          weaker.push("first_pass")
        }
        if c.human_s >= p.human_s {
          weaker.push("operator")
        }
        if c.adaptation_s > p.adaptation_s {
          weaker.push("adaptation")
        }
        if c.unit_cost() is Some(cost) && cost > unit {
          weaker.push("cost")
        }
        if !weaker.is_empty() {
          reasons.push(p.id + " · " + weaker.join(", "))
        }
      }
      if reasons.is_empty() {
        "simulation_lead"
      } else {
        "advantage_unproven"
      }
    }
    { case_id: c.id, status, reasons, }
  })
}
