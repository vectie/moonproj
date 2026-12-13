///|
fn legal_review_fixture() -> Json raise CompanyServiceError {
  legal_review_open(
    legal_review_command_input(
      "create",
      "LR-fixture",
      {
        "company_id": "BU-fixture",
        "contract_id": "CT-fixture",
        "revision": "Revision 1",
        "title": "Supplier agreement",
        "reviewer_id": "reviewer",
        "approver_id": "owner",
        "source_text": "§8. Give 30 days’ written notice.\n",
      },
      "owner",
      "create-key",
    ),
  )
}

///|
fn legal_findings_fixture(review : Json, excerpt : String) -> Json {
  {
    "packet": {
      "contract": "moonbird.legal-review-findings.v1",
      "review_id": "LR-fixture",
      "company_id": "BU-fixture",
      "contract_id": "CT-fixture",
      "revision": "Revision 1",
      "source_sha256": Json::string(json_text(review, "source_sha256", "")),
      "findings": [
        {
          "clause": "§8",
          "excerpt": Json::string(excerpt),
          "recommendation": "Schedule notice after signing.",
          "playbook_ref": "",
        },
      ],
    },
    "expected_version": 1,
  }
}

///|
test "legal review keeps exact source and verifies every imported quotation" {
  let source = "§8. Give 30 days’ written notice.\n"
  let review = legal_review_fixture()
  let exported = legal_review_request_packet(review, source)
  assert_eq(json_text(exported, "contract", ""), LEGAL_REQUEST_CONTRACT)
  assert_eq(json_text(exported, "source_text", ""), source)
  assert_eq(json_text(exported, "source_sha256", ""), legal_sha256(source))
  assert_eq(
    legal_sha256("abc"),
    "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
  )
  fn validate(excerpt : String) -> Json raise CompanyServiceError {
    let request = legal_review_command_input(
      "findings",
      "LR-fixture",
      legal_findings_fixture(review, excerpt),
      "reviewer",
      "findings-key",
    )
    legal_review_advance(review, request, source)
  }
  let reviewed = validate("Give 30 days’ written notice.")
  assert_eq(json_int(reviewed, "version", 0), 2)
  assert_eq(json_text(reviewed, "state", ""), "decision_pending")
  let altered = Ok(validate("Give 60 days’ notice.")) catch { e => Err(e) }
  assert_true(altered is Err(CompanyServiceError::CommandRejected(422, _)))
}

///|
test "legal review revision clears decision and rejects prior packet" {
  let source = "§8. Give 30 days’ written notice.\n"
  let review = legal_review_fixture()
  fn advance(
    snapshot : Json,
    action : String,
    body : Json,
    actor : String,
  ) -> Json raise CompanyServiceError {
    legal_review_advance(
      snapshot,
      legal_review_command_input(action, "LR-fixture", body, actor, "key"),
      source,
    )
  }
  let findings = legal_findings_fixture(
    review, "Give 30 days’ written notice.",
  )
  let unauthorized = Ok(advance(review, "findings", findings, "owner")) catch {
    e => Err(e)
  }
  assert_true(unauthorized is Err(CompanyServiceError::CommandRejected(403, _)))
  let reviewed = advance(review, "findings", findings, "reviewer")
  let decision : Json = {
    "expected_version": 2,
    "decision": "request_changes",
    "note": "Confirm notice period.",
  }
  let unauthorized = Ok(advance(reviewed, "decision", decision, "reviewer")) catch {
    e => Err(e)
  }
  assert_true(unauthorized is Err(CompanyServiceError::CommandRejected(403, _)))
  let changes = advance(reviewed, "decision", decision, "owner")
  let revised = advance(
    changes,
    "revise",
    {
      "expected_version": 3,
      "revision": "Revision 2",
      "source_text": "§8. Give 45 days’ written notice.\n",
    },
    "owner",
  )
  assert_eq(json_text(revised, "state", ""), "in_review")
  assert_true(json_field(revised, "decision_note") is None)
  assert_true(json_field(revised, "findings") is Some(Array([])))
  let stale : Json = {
    "expected_version": 4,
    "packet": json_field(findings, "packet").unwrap(),
  }
  let rejected = Ok(advance(revised, "findings", stale, "reviewer")) catch {
    e => Err(e)
  }
  assert_true(rejected is Err(CompanyServiceError::CommandRejected(409, _)))
}

///|
test "legal obligation owner can complete and sees only their responsibilities" {
  let source = "§8. Give 30 days’ written notice.\n"
  let review = legal_review_fixture()
  fn advance(
    snapshot : Json,
    action : String,
    body : Json,
    actor : String,
    key : String,
  ) -> Json raise CompanyServiceError {
    legal_review_advance(
      snapshot,
      legal_review_command_input(action, "LR-fixture", body, actor, key),
      source,
    )
  }
  let reviewed = advance(
    review,
    "findings",
    legal_findings_fixture(review, "Give 30 days’ written notice."),
    "reviewer",
    "findings-key",
  )
  let approved = advance(
    reviewed,
    "decision",
    { "expected_version": 2, "decision": "approve" },
    "owner",
    "approve-key",
  )
  let signed = advance(
    approved,
    "signed-evidence",
    {
      "expected_version": 3,
      "signed_copy_ref": "library:signed",
      "signature_receipt_ref": "library:receipt",
    },
    "owner",
    "evidence-key",
  )
  let assigned = advance(
    signed,
    "obligations",
    {
      "expected_version": 4,
      "title": "Send written notice",
      "owner_id": "procurement",
      "due_date": "2028-02-29",
      "state": "open",
    },
    "owner",
    "assign-key",
  )
  let row = legal_review_obligations(assigned)[0]
  let completing : Json = {
    "expected_version": 5,
    "obligation_id": json_field(row, "obligation_id").unwrap(),
    "title": "Send written notice",
    "owner_id": "procurement",
    "due_date": "2028-02-29",
    "state": "completed",
  }
  let unauthorized = Ok(
    advance(assigned, "obligations", completing, "reviewer", "bad-key"),
  ) catch {
    e => Err(e)
  }
  assert_true(unauthorized is Err(CompanyServiceError::CommandRejected(403, _)))
  let completed = advance(
    assigned, "obligations", completing, "procurement", "complete-key",
  )
  assert_eq(
    json_text(legal_review_obligations(completed)[0], "state", ""),
    "completed",
  )
  let visible = legal_review_view(completed, "procurement")
  assert_true(json_field(visible, "findings") is Some(Array([])))
  for
    key in [
      "source_record_id", "signed_copy_ref", "signature_receipt_ref", "decision_note",
    ] {
    assert_true(json_field(visible, key) is None)
  }
  let invalid_date = Ok(legal_due_date({ "due_date": "2027-02-29" })) catch {
    e => Err(e)
  }
  assert_true(invalid_date is Err(CompanyServiceError::CommandRejected(422, _)))
}

///|
test "legal review service routes only exact scopes and operations" {
  assert_true(
    legal_review_route(@http.Get, "/api/company/legal/reviews")
    is Some(LegalReviewList),
  )
  assert_true(
    legal_review_route(@http.Get, "/api/company/legal/reviews/LR-id/request")
    is Some(LegalReviewExport("LR-id")),
  )
  assert_true(
    legal_review_route(@http.Post, "/api/company/legal/reviews/LR-id/findings")
    is Some(LegalReviewCommand("findings", "LR-id")),
  )
  assert_true(
    legal_review_route(@http.Post, "/api/company/legal/reviews/../findings")
    is None,
  )
}
