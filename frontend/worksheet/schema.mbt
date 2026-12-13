///|
priv suberror ReviewError {
  Invalid(String)
}

///|
priv struct Row {
  kind : String
  id : String
  position : Int32
  data : Json
}

///|
priv struct Snapshot {
  source : String
  plan : Json
  rows : Array[Row]
}

///|
let kinds : Array[String] = ["owners", "tasks", "milestones", "risks"]

///|
let states : Array[String] = [
  "not-reviewed", "no-change-requested", "question", "change-requested",
]

///|
let dispositions : Array[String] = [
  "open", "answered", "change-planned", "not-adopted",
]

///|
fn field(value : Json, key : String) -> Json {
  match value {
    Object(m) => m.get(key).unwrap_or(Json::null())
    _ => Json::null()
  }
}

///|
fn text(value : Json, key : String) -> String {
  match field(value, key) {
    String(s) => s
    _ => ""
  }
}

///|
fn array(value : Json, key : String) -> Array[Json] {
  match field(value, key) {
    Array(a) => a
    _ => []
  }
}

///|
fn integer(v : Json) -> Int32 {
  match v {
    Number(n, ..) if n >= 0 && n.floor() == n && n < 2147483647 => n.to_int()
    _ => -1
  }
}

///|
fn index(v : Json, key : String) -> Int32 {
  integer(field(v, key))
}

///|
fn put(v : Json, key : String, value : Json) -> Unit {
  if v is Object(m) {
    m[key] = value
  }
}

///|
fn exact(v : Json, keys : Array[String]) -> Bool {
  v is Object(m) && m.length() == keys.length() && keys.all(k => m.contains(k))
}

///|
fn bounded(v : Json, key : String, limit : Int32) -> Bool {
  field(v, key) is String(s) && s.length() <= limit
}

///|
fn label(s : String, otherwise : String) -> String {
  if s == "" {
    otherwise
  } else {
    s
  }
}

///|
fn decode(s : String) -> Json raise ReviewError {
  @json.parse(s) catch {
    _ => raise Invalid("Invalid JSON. Choose a saved MoonProj file.")
  }
}

///|
fn pretty(v : Json) -> String {
  @web.string(
    @web.call(@web.global("JSON"), "stringify", [
      @web.json(v),
      @web.json(Json::null()),
      @web.val(2),
    ]),
  )
}

///|
fn snapshot(source : String) -> Snapshot raise ReviewError {
  let plan = decode(source)
  let scope : Json = {
    "notes": field(plan, "notes"),
    "currency": field(plan, "currency"),
    "limit": field(plan, "limit"),
    "contingency": field(plan, "contingency"),
  }
  let rows : Array[Row] = [{ kind: "scope", id: "", position: 0, data: scope, }]
  for kind in kinds {
    for position, data in array(plan, kind) {
      rows.push({ kind, id: text(data, "id"), position, data, })
    }
  }
  { source, plan, rows, }
}

///|
fn validated_review(s : Snapshot, v : Json) -> Json raise ReviewError {
  guard exact(v, ["schema", "source_template", "reviewer", "annotations"]) &&
    text(v, "schema") == "moonproj.plan-review-notes.v1" else {
    raise Invalid("Expected MoonProj review-notes JSON.")
  }
  if text(v, "source_template") != s.source {
    raise Invalid(
      "This feedback belongs to a different exact plan snapshot. Open its original review sheet.",
    )
  }
  if !bounded(v, "reviewer", 1000) {
    raise Invalid("Reviewer label must be text up to 1,000 characters.")
  }
  guard field(v, "annotations") is Array(a) && a.length() == s.rows.length() else {
    raise Invalid("The review rows are incomplete.")
  }
  let notes : Array[Json] = []
  for i, row in a {
    let target = s.rows[i]
    if !exact(row, ["kind", "id", "state", "note"]) ||
      field(row, "kind") != Json::string(target.kind) ||
      field(row, "id") != Json::string(target.id) ||
      !states.contains(text(row, "state")) ||
      !bounded(row, "note", 16384) {
      raise Invalid("Invalid review row \{i+1}.")
    }
    notes.push({
      "kind": target.kind,
      "id": target.id,
      "state": text(row, "state"),
      "note": text(row, "note"),
    })
  }
  {
    "schema": "moonproj.plan-review-notes.v1",
    "source_template": s.source,
    "reviewer": text(v, "reviewer"),
    "annotations": notes,
  }
}

///|
fn fresh(items : Array[Json], start~ : Int32 = 0) -> Array[Json] {
  let responses : Array[Json] = []
  for i in start..<items.length() {
    for j, row in array(field(items[i], "review"), "annotations") {
      if ["question", "change-requested"].contains(text(row, "state")) ||
        !text(row, "note").trim().is_empty() {
        responses.push({
          "review_index": i,
          "annotation_index": j,
          "disposition": "open",
          "response": "",
        })
      }
    }
  }
  responses
}

///|
fn inbox_data(
  s : Snapshot,
  preparer : String,
  reviews : Array[Json],
  responses : Array[Json],
) -> Json {
  {
    "schema": "moonproj.plan-review-inbox.v1",
    "source_template": s.source,
    "preparer": preparer,
    "reviews": reviews,
    "responses": responses,
  }
}

///|
fn unresolved(row : Json) -> Bool {
  ["open", "change-planned"].contains(text(row, "disposition")) ||
  text(row, "response").trim().is_empty()
}

///|
fn validated_inbox(
  s : Snapshot,
  v : Json,
  unfinished~ : Bool = false,
) -> Json raise ReviewError {
  guard exact(v, [
      "schema", "source_template", "preparer", "reviews", "responses",
    ]) &&
    text(v, "schema") == "moonproj.plan-review-inbox.v1" else {
    raise Invalid("Expected MoonProj feedback-inbox JSON.")
  }
  if text(v, "source_template") != s.source {
    raise Invalid(
      "This inbox belongs to a different exact plan snapshot. Open its original review sheet.",
    )
  }
  if !bounded(v, "preparer", 1000) {
    raise Invalid("Preparer label must be text up to 1,000 characters.")
  }
  guard field(v, "reviews") is Array(items) && items.length() <= 12 else {
    raise Invalid("An inbox supports at most 12 distinct review files.")
  }
  let seen : Map[String, Bool] = Map([])
  let reviews : Array[Json] = []
  for item in items {
    if !exact(item, ["label", "review"]) || !bounded(item, "label", 1000) {
      raise Invalid("Invalid review file label.")
    }
    let review = validated_review(s, field(item, "review"))
    let key = review.stringify()
    if seen.contains(key) {
      raise Invalid("Duplicate review in saved inbox.")
    }
    seen[key] = true
    reviews.push({ "label": text(item, "label"), "review": review })
  }
  let expected = fresh(reviews)
  guard field(v, "responses") is Array(responses) &&
    responses.length() == expected.length() else {
    raise Invalid("Inbox responses are incomplete.")
  }
  for i, row in responses {
    if !exact(row, [
        "review_index", "annotation_index", "disposition", "response",
      ]) ||
      index(row, "review_index") != index(expected[i], "review_index") ||
      index(row, "annotation_index") != index(expected[i], "annotation_index") ||
      !dispositions.contains(text(row, "disposition")) ||
      !bounded(row, "response", 16384) {
      raise Invalid("Invalid preparer response \{i+1}.")
    }
    if !unfinished &&
      text(row, "disposition") != "open" &&
      text(row, "response").trim().is_empty() {
      raise Invalid(
        "Add a preparer explanation for response \{i+1}, or leave it open.",
      )
    }
  }
  let result = inbox_data(s, text(v, "preparer"), reviews, responses)
  if too_large(result) {
    raise Invalid(
      "Combined inbox exceeds 40 MB. Use separate inboxes with fewer reviews.",
    )
  }
  result
}

///|
fn validated_reply(s : Snapshot, v : Json) -> Json raise ReviewError {
  guard exact(v, ["schema", "preparer", "review", "responses"]) &&
    text(v, "schema") == "moonproj.plan-review-response.v1" else {
    raise Invalid("Expected MoonProj reviewer-response packet.")
  }
  let checked = validated_inbox(s, {
    "schema": "moonproj.plan-review-inbox.v1",
    "source_template": s.source,
    "preparer": field(v, "preparer"),
    "reviews": [{ "label": "", "review": field(v, "review") }],
    "responses": field(v, "responses"),
  })
  {
    "schema": "moonproj.plan-review-response.v1",
    "preparer": field(checked, "preparer"),
    "review": field(array(checked, "reviews")[0], "review"),
    "responses": field(checked, "responses"),
  }
}
