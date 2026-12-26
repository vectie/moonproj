///|
/// A comparison refers to the full batch, including attempts that were held.
#derive(FromJson, ToJson)
pub struct Comparison {
  id : String
  platform : String
  layout : String
  wrist_mm : Double
  units : Int32
  accepted : Int32
  first_pass : Int32
  reworked : Int32
  held : Int32
  elapsed_s : Double
  human_s : Double
  adaptation_s : Double
  cost_cny : Json
  reason : String
}

///|
#derive(FromJson)
priv struct Event {
  case_id : String
  unit : Int32
  operation : String
  outcome : String
  seconds : Double
  reason : String
}

///|
#derive(FromJson)
priv struct Opportunity {
  schema : String
  id : String
  question : String
  sources : Array[String]
  unknowns : Array[String]
  demand_verified : Bool
  next : String
}

///|
#derive(FromJson)
priv struct Run {
  schema : String
  factory_id : String
  run_id : String
  product_id : String
  revision : String
  evidence_kind : String
  released : Bool
  measured : Bool
  opportunity : Opportunity
  operations : Array[String]
  alternatives : Array[Comparison]
  selected : String
  next : String
  events : Array[Event]
}

///|
/// Public research summary. No raw inputs or operator data are included.
#derive(ToJson, FromJson)
pub struct Review {
  run_id : String
  product_id : String
  revision : String
  digest : String
  population : String
  opportunity_id : String
  question : String
  sources : Array[String]
  unknowns : Array[String]
  demand : String
  counts : Counts?
  falsifiers : Array[String]
  failures : Array[String]
  targets : Targets?
  alternatives : Array[Comparison]
  selected : String
  next : String
  research_next : String
}

///|
fn present(text : String, limit : Int32) -> Bool {
  !text.trim().is_empty() && text.length() <= limit
}

///|
fn amount(n : Double) -> Bool {
  n >= 0 && n <= 1.0e12
}

///|
fn check_case(
  c : Comparison,
  events : Array[Event],
  steps : Array[String],
) -> Unit raise {
  guard present(c.id, 120) &&
    present(c.layout, 120) &&
    c.platform is ("manual" | "dedicated" | "fixed-arm" | "t1") &&
    c.units is (1..<=10000) &&
    amount(c.wrist_mm) &&
    amount(c.elapsed_s) &&
    amount(c.human_s) &&
    amount(c.adaptation_s) &&
    (c.cost_cny is Null || (c.cost_cny is Number(value, ..) && amount(value))) &&
    c.reason.length() <= 2000 else {
    fail(
      "请核对候选方案的名称、平台、数量、用时和成本。",
    )
  }
  let mut serial = 1
  let mut step = 0
  let mut retry = false
  let mut first = 0
  let mut accepted = 0
  let mut reworked = 0
  for event in events {
    guard event.unit == serial &&
      serial <= c.units &&
      event.operation == steps[step] &&
      amount(event.seconds) &&
      event.reason.length() <= 2000 else {
      fail("工序顺序、用时或序列号不符。请检查 " + c.id)
    }
    match event.outcome {
      "rework" if !retry => {
        retry = true
        reworked += 1
        step = 0
        continue
      }
      "hold" => ()
      "pass" => {
        step += 1
        if step < steps.length() {
          continue
        }
        accepted += 1
        if !retry {
          first += 1
        }
      }
      _ => fail("结果无效或重复返工。请检查 " + c.id)
    }
    serial += 1
    step = 0
    retry = false
  }
  guard serial == c.units + 1 &&
    c.accepted == accepted &&
    c.first_pass == first &&
    c.held == c.units - accepted &&
    c.reworked == reworked else {
    fail("工序未完成或数量与事件不一致。请检查 " + c.id)
  }
}

///|
/// Recount the unsigned aggregate. A demand lead can become reviewable,
/// never an adopted product or a purchase decision.
fn demand_status(body : Json) -> (String, Counts?) raise {
  guard body is { "opportunity": Object(fields), .. } &&
    fields.get("demand") is Some(d) else {
    return ("unknown", None)
  }
  guard d
    is {
      "recent_episodes": Number(count, ..),
      "independent_organizations": Number(orgs, ..),
      "behavioral_signals": Number(signals, ..),
      "ready_for_review": True
      | False as ready,
      ..
    } &&
    [count, orgs, signals]
    .iter()
    .all(x => x >= 0 && x <= 1.0e6 && x == x.to_int().to_double()) &&
    orgs <= count else {
    fail("请核对近期问题、独立用户及试点承诺的数量。")
  }
  let counts : Counts = {
    episodes: count.to_int(),
    organizations: orgs.to_int(),
    signals: signals.to_int(),
  }
  if ready is True && count >= 3 && orgs >= 2 && signals >= 1 {
    ("review_needed", Some(counts))
  } else {
    ("insufficient", Some(counts))
  }
}

///|
#derive(ToJson, FromJson)
pub struct Counts {
  episodes : Int32
  organizations : Int32
  signals : Int32
}

///|
/// Validate a Factory 01 simulation and recount each serial's final state.
/// The digest identifies the UTF-8 source text, including extra fields.
/// ```mbt check
/// test {
///   let rejected = try {
///     ignore(@factory.review("{}"))
///     false
///   } catch {
///     _ => true
///   }
///   assert_true(rejected)
/// }
/// ```
pub fn review(text : String) -> Review raise {
  guard text.length() is (1..<=8000000) else {
    fail("请提供 8 MB 以内的仿真报告。")
  }
  let bytes = @utf8.encode(text)
  guard bytes.length() <= 8000000 else {
    fail("请提供 8 MB 以内的仿真报告。")
  }
  let body = @json.parse(text, reject_duplicate_keys=true) catch {
    _ => fail("请选择有效的 JSON 文件，字段名不可重复。")
  }
  let r : Run = @json.from_json(body) catch {
    _ =>
      fail(
        "缺少工厂试验字段或格式不符。请使用 MoonLink 导出的运行报告。",
      )
  }
  guard r.schema == "moonsuite.factory.run.v1" &&
    r.factory_id == "factory-01" &&
    r.evidence_kind == "simulation" &&
    !r.released &&
    !r.measured &&
    !r.opportunity.demand_verified &&
    r.opportunity.schema == "moonsuite.factory.opportunity.v1" &&
    (r.product_id, r.revision)
    is (("t2-compute", "rev-n") | ("robot-console", "r01")) else {
    fail(
      "仅可复盘 Factory 01 未放行的 T2 Rev N 或 Robot Console R01 仿真。",
    )
  }
  let o = r.opportunity
  let population = match body {
    { "population": String("bare" | "populated" as p), .. } => p
    { "population": _, .. } => fail("板件装配状态无效。")
    _ => ""
  }
  guard !(body is { "authorized": true, .. }) &&
    !(body is { "physical_effects": true, .. }) &&
    !(body is { "opportunity": { "measured": true, .. }, .. }) &&
    !(body is { "opportunity": { "released": true, .. }, .. }) else {
    fail("仿真报告不能声称已有授权、实测或放行。")
  }
  let falsifiers : Array[String] = if body
    is { "opportunity": { "falsifiers": items, .. }, .. } {
    @json.from_json(items)
  } else {
    []
  }
  guard present(r.run_id, 150) &&
    present(r.next, 2000) &&
    present(o.next, 2000) &&
    present(o.id, 160) &&
    present(o.question, 2000) &&
    o.sources.length() <= 256 &&
    o.unknowns.length() <= 256 &&
    falsifiers.length() <= 128 &&
    (o.sources + o.unknowns + falsifiers).iter().all(s => present(s, 2048)) &&
    r.operations == ["identify", "pick", "align", "fasten", "inspect", "route"] &&
    r.alternatives.length() is (1..<=128) &&
    r.events.length() is (1..<=60000) else {
    fail("请检查工序、候选方案、问题来源和下一步。")
  }
  let grouped : Map[String, Array[Event]] = Map([])
  for c in r.alternatives {
    guard !grouped.contains(c.id) && c.units == r.alternatives[0].units else {
      fail("方案编号重复或批量不一致。")
    }
    grouped[c.id] = []
  }
  for event in r.events {
    guard grouped.get(event.case_id) is Some(series) else {
      fail("事件未对应已知方案。")
    }
    series.push(event)
  }
  for c in r.alternatives {
    check_case(c, grouped[c.id], r.operations)
  }
  guard r.selected == "" ||
    r.alternatives.any(c => c.id == r.selected && c.accepted > 0) else {
    fail("选定方案缺失或没有合格件。")
  }
  let targets : Targets? = if body is { "targets": value, .. } &&
    value != Json::null() {
    let t : Targets = @json.from_json(value)
    guard amount(t.max_cost_per_accepted_cny) &&
      t.min_yield_pct is (0..<=100) &&
      t.min_first_pass_pct is (0..<=100) &&
      t.max_elapsed_s > 0 else {
      fail("试验目标超出范围。")
    }
    Some(t)
  } else {
    None
  }
  let (demand, counts) = demand_status(body)
  let failures : Map[String, Int32] = Map([])
  for event in r.events {
    if event.outcome != "pass" {
      let key = event.case_id +
        " · " +
        event.operation +
        " · " +
        event.outcome +
        " · " +
        event.reason
      failures[key] = failures.get(key).unwrap_or(0) + 1
    }
  }
  {
    run_id: r.run_id,
    product_id: r.product_id,
    revision: r.revision,
    population,
    opportunity_id: o.id,
    question: o.question,
    sources: o.sources,
    unknowns: o.unknowns,
    demand,
    counts,
    falsifiers,
    failures: failures
    .keys()
    .map(k => k + " × " + failures[k].to_string())
    .to_array(),
    targets,
    alternatives: r.alternatives,
    selected: r.selected,
    next: r.next,
    research_next: o.next,
    digest: @crypto.bytes_to_hex_string(@crypto.sha256(bytes)),
  }
}
