///|
priv struct Comparison {
  previous : Snapshot
  review : Json
  pairing : Array[Json]
  mut removed : Array[Int32]
}

///|
fn previous_plan(source : String) -> Snapshot raise ReviewError {
  if source.length() > 1000000 {
    raise Invalid("Previous template must be text up to 1,000,000 code units.")
  }
  let s = snapshot(source)
  let plan = s.plan
  let headings = ["notes", "currency", "limit", "contingency"]
  if !exact(plan, ["format", ..headings, ..kinds]) ||
    text(plan, "format") != "moonproj-plan-template/v1" ||
    !headings.all(k => field(plan, k) is String(_)) {
    raise Invalid("Unsupported previous plan template.")
  }
  let keys : Map[String, Array[String]] = {
    "owners": ["id", "name", "role"],
    "tasks": ["id", "name", "owner", "milestone", "cost", "dependencies"],
    "milestones": ["id", "name", "owner", "date", "criteria", "evidence"],
    "risks": ["id", "summary", "severity", "owner", "mitigation", "tasks"],
  }
  let ids : Map[String, Map[String, Bool]] = Map([])
  for kind in kinds {
    let limit = if kind == "owners" || kind == "milestones" { 40 } else { 100 }
    guard field(plan, kind) is Array(rows) &&
      rows.length() <= limit &&
      (kind != "owners" || !rows.is_empty()) else {
      raise Invalid("Previous template row limits exceeded.")
    }
    ids[kind] = Map([])
    for row in rows {
      if !exact(row, keys[kind]) {
        raise Invalid("Unsupported previous " + kind + " row.")
      }
      for key in keys[kind] {
        if key == "dependencies" || key == "tasks" {
          guard field(row, key) is Array(references) else {
            raise Invalid("Invalid previous row references.")
          }
          let seen : Map[String, Bool] = Map([])
          for v in references {
            guard v is String(id) && !id.trim().is_empty() && !seen.contains(id) else {
              raise Invalid("Invalid previous row references.")
            }
            seen[id] = true
          }
        } else if !(field(row, key) is String(_)) {
          raise Invalid("Previous template fields must be text.")
        }
      }
      let id = text(row, "id")
      if id.trim().is_empty() || ids[kind].contains(id) {
        raise Invalid("Previous row IDs must be nonempty and unique.")
      }
      ids[kind][id] = true
    }
  }
  fn reference(v : Json, kind : String) -> Unit raise ReviewError {
    if v is String(id) && id != "" && !ids[kind].contains(id) {
      raise Invalid("Missing previous " + kind + " reference: " + id)
    }
  }
  for row in s.rows {
    reference(field(row.data, "owner"), "owners")
    reference(field(row.data, "milestone"), "milestones")
    for key in ["dependencies", "tasks"] {
      for v in array(row.data, key) {
        reference(v, "tasks")
      }
    }
  }
  s
}

///|
fn check_pairing(
  s : Snapshot,
  previous : Snapshot,
  pairs : Array[Json],
  removed : Array[Json],
) -> Array[Int32] raise ReviewError {
  if pairs.length() != s.rows.length() || integer(pairs[0]) != 0 {
    raise Invalid("Revision pairings are incomplete.")
  }
  let used : Map[Int32, Bool] = Map([])
  for i, v in pairs {
    if i > 0 && (v is Null || v is String("added")) {
      continue
    }
    let j = integer(v)
    if j < 0 ||
      j >= previous.rows.length() ||
      previous.rows[j].kind != s.rows[i].kind ||
      used.contains(j) {
      raise Invalid("Invalid or repeated previous row pairing.")
    }
    used[j] = true
  }
  let result = []
  for v in removed {
    let j = integer(v)
    if j <= 0 || j >= previous.rows.length() || used.contains(j) {
      raise Invalid("Removed rows must be unique unpaired previous rows.")
    }
    result.push(j)
    used[j] = true
  }
  result
}

///|
fn comparison(
  s : Snapshot,
  data : Json,
  resume_ : Bool,
) -> Comparison raise ReviewError {
  if resume_ {
    if !exact(data, [
        "schema", "source_template", "previous_review", "pairing", "removed",
      ]) ||
      text(data, "schema") != "moonproj.plan-review-revision.v1" {
      raise Invalid("Expected MoonProj revision comparison JSON.")
    }
    if text(data, "source_template") != s.source {
      raise Invalid(
        "This comparison belongs to a different exact current plan snapshot.",
      )
    }
  }
  let input = if resume_ { field(data, "previous_review") } else { data }
  guard field(input, "source_template") is String(source) else {
    raise Invalid("Previous template must be text up to 1,000,000 code units.")
  }
  let previous = previous_plan(source)
  let review = validated_review(previous, input)
  if !resume_ {
    let pairing = Array::make(s.rows.length(), Json::null())
    pairing[0] = Json(0)
    return { previous, review, pairing, removed: [], }
  }
  guard field(data, "pairing") is Array(pairing) else {
    raise Invalid("Revision pairings are incomplete.")
  }
  guard field(data, "removed") is Array(raw) else {
    raise Invalid("Removed rows must be unique unpaired previous rows.")
  }
  let removed = check_pairing(s, previous, pairing, raw)
  { previous, review, pairing, removed, }
}

///|
fn context(s : Snapshot, row : Row) -> Json {
  let result : Map[String, Json] = Map([])
  fn linked(kind : String, id : Json) -> Json {
    for item in array(s.plan, kind) {
      if field(item, "id") == id {
        return item
      }
    }
    Json::null()
  }
  for key in ["owner", "milestone"] {
    if field(row.data, key) is String(_) {
      result[key] = linked(key + "s", field(row.data, key))
    }
  }
  for key in ["dependencies", "tasks"] {
    if field(row.data, key) is Array(refs) {
      result[key] = Json::array(refs.map(v => linked("tasks", v)))
    }
  }
  Json::object(result)
}

///|
fn difference(old : Row, current : Row) -> String {
  let names : Map[String, Bool] = Map([])
  for row in [old, current] {
    if row.data is Object(m) {
      for key, _ in m {
        names[key] = true
      }
    }
  }
  let changed = []
  for key, _ in names {
    if field(old.data, key) != field(current.data, key) {
      changed.push(key)
    }
  }
  if changed.is_empty() {
    "No literal row-field differences. This does not establish unchanged meaning or review validity."
  } else {
    "Literal fields differ: " + changed.join(", ") + "."
  }
}
