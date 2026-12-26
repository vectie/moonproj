///|
test "each project loads through the regular MoonProj plan workbench" {
  for s in @factory.studies() {
    let template = @plan.read_template(ToJson::to_json(s.template).stringify())
    let target : @plan.Draft = {
      key: "private-draft",
      project_id: s.id,
      prepared_at: "",
      notes: "",
      currency: "",
      limit: "",
      contingency: "",
      owners: [{ id: "local-actor", name: "Test", role: "research", }],
      tasks: [],
      milestones: [],
      risks: [],
    }
    let draft = @plan.apply_template(
      template,
      target,
      "local-actor",
      "research",
      "Test",
      s.id,
    )
    assert_eq(draft.project_id, s.id)
    assert_eq(draft.milestones.map(m => m.name), [
      "Research Proposal", "Opening Defense", "Final Defense",
    ])
    assert_true(
      draft.milestones.iter().all(m => m.criteria != "" && m.evidence != ""),
    )
    assert_eq(draft.tasks.length(), 12)
    assert_eq(draft.risks.length(), 3)
    assert_eq(draft.tasks[3].dependencies, [draft.tasks[2].id])
    assert_eq(draft.tasks[4].dependencies, [draft.tasks[3].id])
    assert_eq(draft.tasks[9].dependencies, [draft.tasks[7].id])
    assert_true(draft.tasks.iter().all(t => t.cost == ""))
    assert_eq(draft.limit, "")
    assert_true(@plan.dependency_plan(draft, "").issues.is_empty())
    let exported = @plan.export_template(draft)
    assert_false(exported.contains("local-actor"))
    assert_eq(@plan.read_template(exported).notes, s.template.notes)
  }
}

///|
fn fixture() -> String {
  let text =
    #|{"schema":"moonsuite.factory.run.v1","factory_id":"factory-01","run_id":"a","product_id":"robot-console","revision":"r01","evidence_kind":"simulation","released":false,"measured":false,
    #|"opportunity":{"schema":"moonsuite.factory.opportunity.v1","id":"o","question":"Why?","sources":["example"],"unknowns":["adoption"],"demand_verified":false,"next":"Observe.","demand":{"recent_episodes":3,"independent_organizations":2,"behavioral_signals":1,"ready_for_review":true}},
    #|"operations":["identify","pick","align","fasten","inspect","route"],
    #|"alternatives":[{"id":"arm","platform":"fixed-arm","layout":"standard","wrist_mm":0,"units":2,"accepted":1,"first_pass":0,"reworked":1,"held":1,"elapsed_s":10,"human_s":1,"adaptation_s":2,"cost_cny":6.5,"reason":"grip"}],
    #|"targets":{"max_cost_per_accepted_cny":5,"min_yield_pct":80,"min_first_pass_pct":50,"max_elapsed_s":9},
    #|"selected":"arm","next":"Revisit part ordering.","events":[
    #|{"case_id":"arm","unit":1,"operation":"identify","outcome":"rework","reason":"wrong","seconds":1},
    #|{"case_id":"arm","unit":1,"operation":"identify","outcome":"pass","reason":"matched","seconds":1},
    #|{"case_id":"arm","unit":1,"operation":"pick","outcome":"pass","reason":"","seconds":1},
    #|{"case_id":"arm","unit":1,"operation":"align","outcome":"pass","reason":"","seconds":1},
    #|{"case_id":"arm","unit":1,"operation":"fasten","outcome":"pass","reason":"","seconds":1},
    #|{"case_id":"arm","unit":1,"operation":"inspect","outcome":"pass","reason":"","seconds":1},
    #|{"case_id":"arm","unit":1,"operation":"route","outcome":"pass","reason":"accepted","seconds":1},
    #|{"case_id":"arm","unit":2,"operation":"identify","outcome":"hold","reason":"grip","seconds":1}]}
  text
}

///|
test "a selected candidate can fail all checks, and aggregate demand never approves production" {
  let r = @factory.review(fixture())
  let c = r.alternatives[0]
  assert_eq(c.unit_cost(), Some(6.5))
  assert_eq(c.holds(r.targets), ["yield", "first_pass", "elapsed", "cost"])
  assert_eq(r.demand, "review_needed")
  assert_eq(r.digest.length(), 64)
  assert_false(r.digest == @factory.review(fixture() + "\n").digest)
  let feedback = r.feedback(
    "industrial-intelligence", "pause", "Ask for costs.",
  )
  assert_true(
    feedback
    is {
      "authorized": false,
      "measured": false,
      "released": false,
      "gates": {
        "simulation": "needs_review",
        "demand": "review_needed",
        "physical": "unverified",
        "budget": "unapproved",
        ..
      },
      ..
    },
  )
  for
    (project, decision, next) in [
      ("missing", "review", "test"),
      ("vectie-t1", "approve", "test"),
      ("autonomous-factory", "review", "  "),
    ] {
    let blocked = try {
      ignore(r.feedback(project, decision, next))
      false
    } catch {
      _ => true
    }
    assert_true(blocked)
  }
}

///|
test "missing costs and targets are separate from zero or passed" {
  let unknown = fixture()
    .replace(old="6.5", new="null")
    .replace(old="\"targets\"", new="\"other\"")
    .replace(old="\"demand\"", new="\"unrelated\"")
  let r = @factory.review(unknown)
  assert_eq(r.alternatives[0].unit_cost(), None)
  assert_eq(r.alternatives[0].holds(r.targets), [
    "cost_unknown", "targets_unknown",
  ])
  assert_eq(r.demand, "unknown")
  assert_eq(
    @factory.review(
      fixture().replace(
        old="\"behavioral_signals\":1",
        new="\"behavioral_signals\":0",
      ),
    ).demand,
    "insufficient",
  )
}

///|
test "reject invalid serial histories, inflated outcomes and claimed authority" {
  for
    (old, new) in [
      ("\"accepted\":1", "\"accepted\":2"),
      ("\"accepted\":1", "\"accepted\":1.2"),
      ("\"unit\":2", "\"unit\":2.4"),
      ("\"first_pass\":0", "\"first_pass\":1"),
      ("\"held\":1", "\"held\":0"),
      ("\"unit\":2", "\"unit\":3"),
      ("\"operation\":\"align\"", "\"operation\":\"inspect\""),
      ("\"outcome\":\"rework\"", "\"outcome\":\"hold\""),
      ("\"outcome\":\"pass\"", "\"outcome\":\"rework\""),
      ("\"outcome\":\"hold\"", "\"outcome\":\"pass\""),
      ("\"measured\":false", "\"measured\":true"),
      ("\"released\":false", "\"released\":true"),
      ("\"released\":false", "\"released\":false,\"physical_effects\":true"),
      ("\"released\":false", "\"released\":false,\"authorized\":true"),
      ("\"demand_verified\":false", "\"demand_verified\":true"),
      ("\"released\":false", "\"released\":false,\"released\":false"),
      ("\"selected\":\"arm\"", "\"selected\":\"unknown\""),
      ("\"r01\"", "\"rev-n\""),
      ("\"cost_cny\":6.5", "\"cost_cny\":-1"),
      ("\"min_yield_pct\":80", "\"min_yield_pct\":101"),
    ] {
    let blocked = try {
      ignore(@factory.review(fixture().replace(old~, new~)))
      false
    } catch {
      _ => true
    }
    assert_true(blocked, msg=old)
  }
}

///|
fn challenge_fixture(peers : Array[String]) -> String raise {
  let cases : Array[Json] = []
  let events : Array[Json] = []
  let steps = ["identify", "pick", "align", "fasten", "inspect", "route"]
  for platform in ["t1"] + peers {
    cases.push({
      "id": platform,
      "platform": platform,
      "layout": "near",
      "wrist_mm": 0,
      "units": 1,
      "accepted": 1,
      "first_pass": 1,
      "held": 0,
      "reworked": 0,
      "cost_cny": 1.5,
      "elapsed_s": 7,
      "human_s": if platform == "t1" {
        1
      } else {
        2
      },
      "adaptation_s": 1,
      "reason": "complete",
    })
    for operation in steps {
      events.push({
        "case_id": platform,
        "unit": 1,
        "operation": operation,
        "outcome": "pass",
        "seconds": 1,
        "reason": "",
      })
    }
  }
  guard @json.parse(fixture()) is Object(fields) else {
    fail("missing fixture")
  }
  fields["events"] = Json::array(events)
  fields["alternatives"] = Json::array(cases)
  fields["selected"] = Json::string("t1")
  Json::object(fields).stringify()
}

///|
test "a simulated T1 lead requires complete comparisons and strictly less human time" {
  let partial = @factory.review(challenge_fixture(["manual"]))
  assert_eq(partial.challenge()[0].status, "incomplete_baselines")
  assert_eq(partial.challenge()[0].reasons, ["dedicated", "fixed-arm"])
  let matched = challenge_fixture(["manual", "dedicated", "fixed-arm"])
  let complete = @factory.review(matched)
  assert_eq(complete.challenge()[0].status, "simulation_lead")
  assert_true(
    complete.feedback("vectie-t1", "review", "Replicate.")
    is { "authorized": false, "measured": false, "released": false, .. },
  )
  let tied = @factory.review(
    matched.replace(old="\"human_s\":1", new="\"human_s\":2"),
  )
  assert_eq(tied.challenge()[0].status, "advantage_unproven")
  assert_eq(tied.challenge()[0].reasons.length(), 3)
}
