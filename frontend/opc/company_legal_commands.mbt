///|
fn legal_moonbird_review_file(review : Json, request : Json) -> Json? {
  guard dispatch_json_text(request, "contract") ==
    "moonproj.legal-review-request.v1" &&
    legal_same_revision(review, request) &&
    dispatch_json_text(review, "reviewer_id") ==
    dispatch_json_text(request, "reviewer_id") &&
    dispatch_json_field(request, "source_text") is String(_) else {
    return None
  }
  Some({
    "contract": "moonbird.local-review-session.v1",
    "title": dispatch_json_field(request, "title"),
    "revision": dispatch_json_field(request, "revision"),
    "source_text": dispatch_json_field(request, "source_text"),
    "source_sha256": dispatch_json_field(request, "source_sha256"),
    "review_ref": dispatch_json_field(request, "review_id"),
    "findings": [],
  })
}

///|
fn legal_findings_packet(review : Json, raw : String) -> Json? {
  let packet = @json.parse(raw) catch { _ => return None }
  let packet : Json = match dispatch_json_text(packet, "contract") {
    "moonbird.local-legal-review.v1" => {
      guard dispatch_json_text(packet, "review_ref") ==
        dispatch_json_text(review, "review_id") &&
        dispatch_json_text(packet, "revision") ==
        dispatch_json_text(review, "revision") &&
        dispatch_json_text(packet, "source_sha256") ==
        dispatch_json_text(review, "source_sha256") else {
        return None
      }
      {
        "contract": "moonbird.legal-review-findings.v1",
        "review_id": dispatch_json_field(review, "review_id"),
        "company_id": dispatch_json_field(review, "company_id"),
        "contract_id": dispatch_json_field(review, "contract_id"),
        "revision": dispatch_json_field(review, "revision"),
        "source_sha256": dispatch_json_field(review, "source_sha256"),
        "findings": dispatch_json_field(packet, "findings"),
      }
    }
    "moonbird.legal-review-findings.v1" if legal_same_revision(review, packet) =>
      packet
    _ => return None
  }
  guard dispatch_json_field(packet, "findings") is Array(items) &&
    items.length() <= 32 else {
    return None
  }
  guard items.all(item => {
    [
      ("clause", 160),
      ("excerpt", 512),
      ("recommendation", 1000),
      ("playbook_ref", 256),
    ].all(entry => {
      let (field, maximum) = entry
      match dispatch_json_field(item, field) {
        String(text) =>
          legal_text_valid(text, maximum, allow_empty=field == "playbook_ref")
        _ => false
      }
    })
  }) else {
    return None
  }
  Some(packet)
}

///|
fn legal_source_valid(value : String) -> Bool {
  legal_text_valid(value, 65536) && legal_utf8_size(value) <= 65536
}

///|
fn legal_text_valid(
  value : String,
  limit : Int32,
  allow_empty~ : Bool = false,
) -> Bool {
  value.length() <= limit &&
  !value.contains("\u0000") &&
  (allow_empty || !value.trim().is_empty())
}

///|
fn legal_ready_to_submit(state : LegalWorkspace) -> Bool {
  if !legal_form_allowed(state, state.form) {
    return false
  }
  let field = key => legal_draft(state, key)
  let source = field("source_text")
  let revision = field("revision")
  let valid_revision = legal_text_valid(revision, 128)
  match state.form {
    Closed =>
      match (legal_selected(state), state.packet) {
        (Some(review), Some(packet)) =>
          legal_findings_ready(state, review) &&
          legal_same_revision(review, packet)
        _ => false
      }
    RequestReview => {
      let reviewer = field("reviewer_id")
      let approver = field("approver_id")
      let contract = field("contract_id")
      state.contract_phase == "ready" &&
      !contract.is_empty() &&
      state.contracts.any(row => {
        dispatch_json_text(row, "contract_id") == contract
      }) &&
      company_setup_identifier(reviewer) &&
      company_setup_identifier(approver) &&
      reviewer != approver &&
      legal_text_valid(field("title"), 256) &&
      valid_revision &&
      legal_source_valid(source)
    }
    Revise => {
      guard legal_selected(state) is Some(review) else { return false }
      valid_revision &&
      revision.trim().to_owned() != dispatch_json_text(review, "revision") &&
      legal_text_valid(field("title"), 256) &&
      legal_source_valid(source)
    }
    Decision(approve) =>
      legal_text_valid(field("note"), 2000, allow_empty=approve)
    SignedEvidence =>
      ["signed_copy_ref", "signature_receipt_ref"].all(key => {
        legal_text_valid(field(key), 512)
      })
    Obligation(_) =>
      legal_text_valid(field("title"), 256) &&
      company_setup_identifier(field("owner_id")) &&
      field("due_date").length() == 10
  }
}

///|
fn legal_command_new(
  path : String,
  payload : Map[String, Json],
  review : Json?,
) -> LegalCommand {
  let review_id = review.map(legal_review_id).unwrap_or("")
  let expected_version = review.map(legal_version).unwrap_or(0)
  if review is Some(_) {
    payload["expected_version"] = Json::number(expected_version.to_double())
  }
  {
    path: if review_id.is_empty() {
      legal_reviews_url
    } else {
      legal_review_url(review_id) + "/" + path
    },
    key: "legal-" + dispatch_command_nonce(),
    body: Json::object(payload).stringify(),
    review_id,
    expected_version,
  }
}

///|
fn legal_start_command(
  emit : @rabbita.Emit[Msg],
  model : Model,
  command : LegalCommand,
) -> (Cmd, Model) {
  let state = model.legal
  let next = {
    ..state,
    read_request: state.read_request + 1,
    operation: Some(command),
    posting: true,
    note: "",
    error: "",
  }
  (legal_post(emit, next, command), { ..model, legal: next, })
}

///|
fn legal_submit(emit : @rabbita.Emit[Msg], model : Model) -> (Cmd, Model) {
  let state = model.legal
  guard legal_ready_to_submit(state) else { return (none, model) }
  let source = key => Json::string(legal_draft(state, key))
  let value = key => Json::string(legal_draft(state, key).trim().to_owned())
  let review = legal_selected(state)
  let command = match state.form {
    Closed =>
      legal_command_new("findings", { "packet": state.packet.unwrap() }, review)
    RequestReview =>
      legal_command_new(
        "",
        {
          "company_id": Json::string(state.company_id),
          "contract_id": value("contract_id"),
          "revision": value("revision"),
          "title": value("title"),
          "reviewer_id": value("reviewer_id"),
          "approver_id": value("approver_id"),
          "source_text": source("source_text"),
        },
        None,
      )
    Revise =>
      legal_command_new(
        "revise",
        {
          "revision": value("revision"),
          "title": value("title"),
          "source_text": source("source_text"),
        },
        review,
      )
    Decision(approve) =>
      legal_command_new(
        "decision",
        {
          "decision": Json::string(
            if approve {
              "approve"
            } else {
              "request_changes"
            },
          ),
          "note": value("note"),
        },
        review,
      )
    SignedEvidence =>
      legal_command_new(
        "signed-evidence",
        {
          "signed_copy_ref": value("signed_copy_ref"),
          "signature_receipt_ref": value("signature_receipt_ref"),
        },
        review,
      )
    Obligation(id) => {
      let payload : Map[String, Json] = {
        "title": value("title"),
        "owner_id": value("owner_id"),
        "due_date": value("due_date"),
        "state": "open",
      }
      if !id.is_empty() {
        payload["obligation_id"] = Json::string(id)
      }
      legal_command_new("obligations", payload, review)
    }
  }
  if legal_utf8_size(command.body) > 131072 {
    return (
      none,
      {
        ..model,
        legal: {
          ..state,
          error: "传输内容超过 128 KiB，请缩短正文或审查意见。",
        },
      },
    )
  }
  legal_start_command(emit, model, command)
}

///|
fn legal_can_complete(
  state : LegalWorkspace,
  review : Json,
  item : Json,
) -> Bool {
  legal_editable(state) &&
  legal_stage(review) == "signed" &&
  (
    legal_actor_is(state, item, "owner_id") ||
    legal_actor_is(state, review, "approver_id")
  ) &&
  dispatch_json_text(item, "state") == "open"
}

///|
fn legal_complete(
  emit : @rabbita.Emit[Msg],
  model : Model,
  id : String,
) -> (Cmd, Model) {
  let state = model.legal
  guard legal_selected(state) is Some(review) else { return (none, model) }
  guard legal_find(legal_array(review, "obligations"), "obligation_id", id)
    is Some(item) &&
    legal_can_complete(state, review, item) else {
    return (none, model)
  }
  let payload : Map[String, Json] = { "state": "completed" }
  for field in ["obligation_id", "title", "owner_id", "due_date"] {
    payload[field] = dispatch_json_field(item, field)
  }
  legal_start_command(
    emit,
    model,
    legal_command_new("obligations", payload, Some(review)),
  )
}
