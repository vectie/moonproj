///|
const LEGAL_REQUEST_CONTRACT = "moonproj.legal-review-request.v1"

///|
const LEGAL_FINDINGS_CONTRACT = "moonbird.legal-review-findings.v1"

///|
fn legal_text(
  value : Json,
  field : String,
  limit : Int32,
  allow_empty~ : Bool = false,
) -> String raise CompanyServiceError {
  guard json_field(value, field) is Some(String(text)) else {
    raise reject(422, field + " must be text")
  }
  if text.length() > limit ||
    text.contains("\u0000") ||
    (!allow_empty && text.trim().is_empty()) {
    raise reject(422, field + " is blank or exceeds its allowed length")
  }
  text
}

///|
fn legal_id(value : Json, field : String) -> String raise CompanyServiceError {
  let id = legal_text(value, field, 128)
  if !valid_identifier(id) {
    raise reject(422, field + " must be a valid identifier")
  }
  id
}

///|
fn legal_optional_text(
  value : Json,
  field : String,
  limit : Int32,
) -> String raise CompanyServiceError {
  match json_field(value, field) {
    None | Some(Null) => ""
    _ => legal_text(value, field, limit, allow_empty=true)
  }
}

///|
fn legal_sha256(text : String) -> String {
  @crypto.bytes_to_hex_string(@crypto.sha256(@encoding/utf8.encode(text)))
}

///|
fn legal_source_text(body : Json) -> String raise CompanyServiceError {
  let source = legal_text(body, "source_text", 65536)
  if @encoding/utf8.encode(source).length() > 65536 {
    raise reject(422, "source_text exceeds 64 KiB in UTF-8")
  }
  source
}

///|
fn legal_due_date(body : Json) -> String raise CompanyServiceError {
  let date = legal_text(body, "due_date", 10)
  if date.length() != 10 ||
    date.get_char(4) != Some('-') ||
    date.get_char(7) != Some('-') {
    raise reject(422, "due_date must be a date in YYYY-MM-DD format")
  }
  let (year, month, day) = (
    parse_decimal(date[:4].to_owned()),
    parse_decimal(date[5:7].to_owned()),
    parse_decimal(date[8:].to_owned()),
  ) catch {
    _ => raise reject(422, "due_date must be a date in YYYY-MM-DD format")
  }
  let leap = year % 4 == 0 && (year % 100 != 0 || year % 400 == 0)
  let days = match month {
    1 | 3 | 5 | 7 | 8 | 10 | 12 => 31
    4 | 6 | 9 | 11 => 30
    2 => if leap { 29 } else { 28 }
    _ => 0
  }
  if year < 1 || day < 1 || day > days {
    raise reject(422, "due_date must be a valid calendar date")
  }
  date
}

///|
fn legal_findings_packet(body : Json) -> Json raise CompanyServiceError {
  let packet = json_field(body, "packet").unwrap_or(Json::null())
  if legal_text(packet, "contract", 64) != LEGAL_FINDINGS_CONTRACT {
    raise reject(422, "unsupported MoonBird findings contract")
  }
  let digest = legal_text(packet, "source_sha256", 64)
  if digest.length() != 64 ||
    !digest.iter().all(fn(c) { c is ('0'..<='9' | 'a'..<='f') }) {
    raise reject(422, "source_sha256 must be a lowercase SHA-256 digest")
  }
  guard json_field(packet, "findings") is Some(Array(items)) else {
    raise reject(422, "findings must be an array")
  }
  if items.length() > 32 {
    raise reject(422, "findings contains more than 32 entries")
  }
  let findings : Array[Json] = []
  for item in items {
    findings.push(
      Json::object({
        "clause": Json::string(legal_text(item, "clause", 160)),
        "excerpt": Json::string(legal_text(item, "excerpt", 512)),
        "recommendation": Json::string(legal_text(item, "recommendation", 1000)),
        "playbook_ref": Json::string(
          legal_text(item, "playbook_ref", 256, allow_empty=true),
        ),
      }),
    )
  }
  Json::object({
    "contract": Json::string(LEGAL_FINDINGS_CONTRACT),
    "review_id": Json::string(legal_id(packet, "review_id")),
    "company_id": Json::string(legal_id(packet, "company_id")),
    "contract_id": Json::string(legal_id(packet, "contract_id")),
    "revision": Json::string(legal_text(packet, "revision", 128)),
    "source_sha256": Json::string(digest),
    "findings": Json::array(findings),
  })
}

///|
fn legal_review_command_input(
  action : String,
  id : String,
  body : Json,
  actor : String,
  key : String,
) -> Json raise CompanyServiceError {
  company_command_validate_ids("legal_review:" + action + ":", key)
  let request : Map[String, Json] = {
    "action": Json::string(action),
    "review_id": Json::string(id),
    "actor": Json::string(actor),
  }
  if action == "create" {
    for field in ["company_id", "contract_id", "reviewer_id", "approver_id"] {
      request[field] = Json::string(legal_id(body, field))
    }
    if json_equal(request["reviewer_id"], request["approver_id"]) {
      raise reject(422, "reviewer and approver must be different actors")
    }
    request["title"] = Json::string(legal_text(body, "title", 256))
  } else {
    request["expected_version"] = Json::number(
      charter_require_int(
        body,
        "expected_version",
        "expected_version",
        Some(1),
        None,
      ).to_double(),
    )
  }
  match action {
    "create" | "revise" => {
      request["revision"] = Json::string(legal_text(body, "revision", 128))
      request["source_text"] = Json::string(legal_source_text(body))
      if action == "revise" {
        match json_field(body, "title") {
          None | Some(Null) => ()
          _ => request["title"] = Json::string(legal_text(body, "title", 256))
        }
      }
    }
    "findings" => request["packet"] = legal_findings_packet(body)
    "decision" => {
      let decision = legal_text(body, "decision", 32)
      if decision != "approve" && decision != "request_changes" {
        raise reject(422, "decision must be approve or request_changes")
      }
      request["decision"] = Json::string(decision)
      request["note"] = Json::string(legal_optional_text(body, "note", 2000))
    }
    "signed-evidence" =>
      for field in ["signed_copy_ref", "signature_receipt_ref"] {
        request[field] = Json::string(legal_text(body, field, 512))
      }
    "obligations" => {
      let supplied_id = legal_optional_text(body, "obligation_id", 128)
      let state = legal_text(body, "state", 16)
      if state != "open" && state != "completed" {
        raise reject(422, "state must be open or completed")
      }
      if !supplied_id.is_empty() && !valid_identifier(supplied_id) {
        raise reject(422, "obligation_id must be a valid identifier")
      }
      if supplied_id.is_empty() && state != "open" {
        raise reject(422, "new obligations must start open")
      }
      request["new_obligation"] = Json::boolean(supplied_id.is_empty())
      request["obligation"] = Json::object({
        "obligation_id": Json::string(
          if supplied_id.is_empty() {
            "LOB-" + legal_sha256(id + ":" + key)[:32].to_owned()
          } else {
            supplied_id
          },
        ),
        "title": Json::string(legal_text(body, "title", 256)),
        "owner_id": Json::string(legal_id(body, "owner_id")),
        "due_date": Json::string(legal_due_date(body)),
        "state": Json::string(state),
      })
    }
    _ => raise reject(404, "legal review action not found")
  }
  Json::object(request)
}

///|
fn legal_review_obligations(review : Json) -> Array[Json] {
  match json_field(review, "obligations") {
    Some(Array(obligations)) => obligations
    _ => []
  }
}

///|
fn legal_review_is_participant(review : Json, actor : String) -> Bool {
  ["requested_by", "reviewer_id", "approver_id"].any(fn(field) {
    json_text(review, field, "") == actor
  })
}

///|
fn legal_review_view(review : Json, actor : String) -> Json {
  guard review is Object(fields) else { return Json::null() }
  let visible = fields.copy()
  visible.remove("source_record_id")
  if !legal_review_is_participant(review, actor) {
    for
      field in [
        "findings", "decision_note", "signed_copy_ref", "signature_receipt_ref",
      ] {
      visible.remove(field)
    }
    visible["findings"] = Json::array([])
    visible["obligations"] = Json::array(
      legal_review_obligations(review).filter(fn(item) {
        json_text(item, "owner_id", "") == actor
      }),
    )
  }
  Json::object(visible)
}

///|
fn legal_review_open(request : Json) -> Json {
  let result : Map[String, Json] = {
    "version": Json::number(1),
    "state": Json::string("in_review"),
    "requested_by": Json::string(json_text(request, "actor", "")),
    "source_sha256": Json::string(
      legal_sha256(json_text(request, "source_text", "")),
    ),
    "source_record_id": Json::string(json_text(request, "review_id", "") + ":1"),
    "findings": Json::array([]),
    "obligations": Json::array([]),
  }
  for
    field in [
      "review_id", "company_id", "contract_id", "revision", "title", "reviewer_id",
      "approver_id",
    ] {
    result[field] = json_field(request, field).unwrap_or(Json::null())
  }
  Json::object(result)
}

///|
fn legal_review_assert_actor(
  actor : String,
  review : Json,
  field : String,
) -> Unit raise CompanyServiceError {
  if json_text(review, field, "") != actor {
    raise reject(403, "actor is not assigned to this legal review action")
  }
}

///|
fn legal_review_assert_state(
  state : String,
  required : String,
) -> Unit raise CompanyServiceError {
  if state != required {
    raise reject(409, "legal review is not in the required state")
  }
}

///|
fn legal_review_validate_findings(
  review : Json,
  packet : Json,
  source : String,
) -> Json raise CompanyServiceError {
  for
    field in [
      "review_id", "company_id", "contract_id", "revision", "source_sha256",
    ] {
    if json_field(packet, field) != json_field(review, field) {
      raise reject(
        409, "MoonBird findings refer to a different contract revision or review",
      )
    }
  }
  guard json_field(packet, "findings") is Some(Array(items)) else {
    raise reject(422, "findings must be an array")
  }
  for item in items {
    if !source.contains(json_text(item, "excerpt", "")) {
      raise reject(422, "a finding excerpt is absent from the reviewed source")
    }
  }
  Json::array(items)
}

///|
fn legal_review_update_obligations(
  review : Json,
  request : Json,
  actor : String,
) -> Json raise CompanyServiceError {
  let obligations = legal_review_obligations(review)
  let item = json_field(request, "obligation").unwrap_or(Json::null())
  let id = json_text(item, "obligation_id", "")
  let is_approver = json_text(review, "approver_id", "") == actor
  if json_bool(request, "new_obligation", false) {
    legal_review_assert_actor(actor, review, "approver_id")
    if obligations.length() >= 64 {
      raise reject(409, "this review already has 64 obligations")
    }
    let updated = obligations.copy()
    updated.push(item)
    return Json::array(updated)
  }
  let mut matched = false
  let updated : Array[Json] = []
  for prior in obligations {
    if json_text(prior, "obligation_id", "") != id {
      updated.push(prior)
      continue
    }
    matched = true
    if json_text(prior, "state", "") == "completed" {
      raise reject(409, "a completed obligation cannot be changed")
    }
    if !is_approver {
      let same_details = ["title", "owner_id", "due_date"].all(fn(field) {
        json_field(item, field) == json_field(prior, field)
      })
      if json_text(prior, "owner_id", "") != actor ||
        json_text(item, "state", "") != "completed" ||
        !same_details {
        raise reject(403, "only the approver can change obligation details")
      }
    }
    updated.push(item)
  }
  if !matched {
    raise reject(404, "obligation not found")
  }
  Json::array(updated)
}

///|
fn legal_review_advance(
  review : Json,
  request : Json,
  source : String,
) -> Json raise CompanyServiceError {
  guard review is Object(previous) else {
    raise reject(404, "legal review not found")
  }
  let actor = json_text(request, "actor", "")
  let state = json_text(review, "state", "")
  let version = json_int(review, "version", 0)
  if json_int(request, "expected_version", 0) != version {
    raise reject(409, "legal review version conflict; reload and retry")
  }
  let changes = previous.copy()
  match json_text(request, "action", "") {
    "findings" => {
      legal_review_assert_actor(actor, review, "reviewer_id")
      legal_review_assert_state(state, "in_review")
      let packet = json_field(request, "packet").unwrap_or(Json::null())
      changes["findings"] = legal_review_validate_findings(
        review, packet, source,
      )
      changes["state"] = Json::string("decision_pending")
    }
    "decision" => {
      legal_review_assert_actor(actor, review, "approver_id")
      legal_review_assert_state(state, "decision_pending")
      changes["state"] = Json::string(
        if json_text(request, "decision", "") == "approve" {
          "approved"
        } else {
          "changes_requested"
        },
      )
      changes["decision_note"] = json_field(request, "note").unwrap_or(
        Json::null(),
      )
    }
    "signed-evidence" => {
      legal_review_assert_actor(actor, review, "approver_id")
      legal_review_assert_state(state, "approved")
      for field in ["signed_copy_ref", "signature_receipt_ref"] {
        changes[field] = json_field(request, field).unwrap_or(Json::null())
      }
      changes["state"] = Json::string("signed")
    }
    "obligations" => {
      legal_review_assert_state(state, "signed")
      changes["obligations"] = legal_review_update_obligations(
        review, request, actor,
      )
    }
    "revise" => {
      legal_review_assert_actor(actor, review, "requested_by")
      if state == "signed" {
        raise reject(409, "a signed review cannot be revised")
      }
      let revision = json_text(request, "revision", "")
      if revision == json_text(review, "revision", "") {
        raise reject(409, "use a new contract revision label")
      }
      changes["revision"] = Json::string(revision)
      changes["source_sha256"] = Json::string(
        legal_sha256(json_text(request, "source_text", "")),
      )
      changes["source_record_id"] = Json::string(
        json_text(review, "review_id", "") + ":" + (version + 1).to_string(),
      )
      if json_field(request, "title") is Some(title) {
        changes["title"] = title
      }
      changes["state"] = Json::string("in_review")
      changes["findings"] = Json::array([])
      changes.remove("decision_note")
    }
    _ => raise reject(404, "legal review action not found")
  }
  changes["version"] = Json::number((version + 1).to_double())
  Json::object(changes)
}

///|
fn legal_review_request_packet(review : Json, source : String) -> Json {
  let packet : Map[String, Json] = {
    "contract": Json::string(LEGAL_REQUEST_CONTRACT),
    "source_text": Json::string(source),
  }
  for
    field in [
      "review_id", "company_id", "contract_id", "revision", "source_sha256", "title",
      "reviewer_id",
    ] {
    packet[field] = json_field(review, field).unwrap_or(Json::null())
  }
  Json::object(packet)
}
