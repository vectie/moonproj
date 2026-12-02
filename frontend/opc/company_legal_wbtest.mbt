///|
fn legal_test_review(stage : String, version : Int32) -> Json {
  {
    "review_id": "LR-1",
    "company_id": "co-1",
    "contract_id": "contract-1",
    "revision": "版本 3",
    "source_sha256": "f27bbcea98711284b2788468a7b7363b3ee38dfd27a392b9bc392745cb2887a57",
    "title": "供应合同",
    "reviewer_id": "reviewer",
    "approver_id": "approver",
    "requested_by": "requester",
    "version": Json::number(version.to_double()),
    "state": Json::string(stage),
    "findings": [],
    "obligations": [
      {
        "obligation_id": "LOB-1",
        "title": "发送续期通知",
        "owner_id": "member",
        "due_date": "2027-01-03",
        "state": "open",
      },
    ],
  }
}

///|
fn legal_test_model(actor : String, stage : String) -> Model {
  let initial = initial_model()
  {
    ..initial,
    page: Legal,
    company_setup: { ..initial.company_setup, actor, session_state: "ready", },
    legal: {
      ..legal_initial(),
      actor,
      generation: 1,
      phase: "ready",
      company_id: "co-1",
      can_request: actor == "requester",
      reviews: [legal_test_review(stage, 1)],
      selected: "LR-1",
    },
  }
}

///|
fn legal_test_step(model : Model, message : LegalMsg) -> Model {
  update(_ => none, LegalAction(message), model).1
}

///|
fn legal_test_packet(review : Json) -> Json {
  let fields : Map[String, Json] = {
    "contract": "moonbird.legal-review-findings.v1",
    "findings": [],
  }
  for
    key in [
      "review_id", "company_id", "contract_id", "revision", "source_sha256",
    ] {
    fields[key] = dispatch_json_field(review, key)
  }
  Json::object(fields)
}

///|
#warnings("-alert_unstable")
fn legal_test_render(model : Model) -> String {
  let page = test_pure_component(model~, update=(_ : Msg, model) => model, view=(
    emit,
    model,
  ) => page_view(emit, model))
  opc_render_cell(page)
}

///|
test "legal route is addressable from company and stages expose actor-specific actions" {
  assert_eq(page_route_parse("legal"), Some(Legal))
  assert_eq(page_route_token(Legal), "legal")
  assert_true(
    legal_test_render({ ..initial_model(), page: Company, }).contains(
      "进入法务",
    ),
  )
  let reviewer = legal_test_model("reviewer", "in_review")
  assert_true(
    legal_test_render(reviewer).contains("导入 MoonBird 审查意见"),
  )
  assert_false(legal_test_render(reviewer).contains("审批当前版本"))
  let approver = legal_test_model("approver", "decision_pending")
  assert_true(legal_test_render(approver).contains("审批当前版本"))
  assert_false(legal_test_render(approver).contains("登记签署凭证"))
  let signed = legal_test_model("member", "signed")
  let signed_view = legal_test_render(signed)
  assert_true(signed_view.contains("标记完成"))
  assert_false(signed_view.contains("下载 MoonBird 审查包"))
  assert_false(signed_view.contains("修改义务"))
}

///|
test "MoonBird findings bind exact revision and require a separate submit action" {
  let model = legal_test_model("reviewer", "in_review")
  let choosing = legal_test_step(model, ChooseFindings)
  assert_true(choosing.legal.reading_file)
  let review = legal_selected(model.legal).unwrap()
  let packet = legal_test_packet(review)
  let raw = packet.stringify()
  let wrong_revision = raw.replace_all(old="版本 3", new="版本 2")
  let rejected = legal_test_step(
    choosing,
    FindingsRead(
      choosing.legal.generation,
      choosing.legal.file_request,
      1,
      wrong_revision,
    ),
  )
  assert_false(rejected.legal.error.is_empty())
  assert_eq(rejected.legal.packet, None)
  let old_session = legal_test_step(
    choosing,
    FindingsRead(
      choosing.legal.generation - 1,
      choosing.legal.file_request,
      1,
      raw,
    ),
  )
  assert_eq(old_session.legal.packet, None)
  let loaded = legal_test_step(
    choosing,
    FindingsRead(choosing.legal.generation, choosing.legal.file_request, 1, raw),
  )
  assert_eq(loaded.legal.packet, Some(packet))
  assert_true(loaded.legal.operation is None)
  assert_true(legal_test_render(loaded).contains("提交审查结论"))
  let posting = legal_test_step(loaded, Submit)
  let operation = posting.legal.operation.unwrap()
  assert_eq(operation.path, "/api/company/legal/reviews/LR-1/findings")
  assert_eq(operation.expected_version, 1)
  let body = @json.parse(operation.body)
  assert_eq(dispatch_json_field(body, "packet"), packet)
  let failed = legal_test_step(posting, Posted(1, operation.key, 0, ""))
  assert_false(failed.legal.posting)
  let retried = legal_test_step(failed, Retry)
  assert_eq(retried.legal.operation.unwrap().key, operation.key)
  assert_eq(retried.legal.operation.unwrap().body, operation.body)
}

///|
test "MoonProj adapts a review to MoonBird's portable formats" {
  let review = legal_test_review("in_review", 1)
  let source = "第一条 付款\r\n验收后付款。"
  let request : Json = {
    "contract": "moonproj.legal-review-request.v1",
    "review_id": dispatch_json_field(review, "review_id"),
    "company_id": dispatch_json_field(review, "company_id"),
    "contract_id": dispatch_json_field(review, "contract_id"),
    "revision": dispatch_json_field(review, "revision"),
    "source_sha256": dispatch_json_field(review, "source_sha256"),
    "reviewer_id": dispatch_json_field(review, "reviewer_id"),
    "title": dispatch_json_field(review, "title"),
    "source_text": Json::string(source),
  }
  let file = legal_moonbird_review_file(review, request).unwrap()
  assert_eq(
    dispatch_json_text(file, "contract"),
    "moonbird.local-review-session.v1",
  )
  assert_eq(dispatch_json_text(file, "review_ref"), "LR-1")
  assert_eq(dispatch_json_text(file, "source_text"), source)
  assert_eq(dispatch_json_field(file, "company_id"), Json::null())
  assert_eq(dispatch_json_field(file, "reviewer_id"), Json::null())
  assert_eq(legal_moonbird_review_file(review, file), None)
  let findings : Json = {
    "contract": "moonbird.local-legal-review.v1",
    "review_ref": dispatch_json_field(file, "review_ref"),
    "revision": dispatch_json_field(file, "revision"),
    "source_sha256": dispatch_json_field(file, "source_sha256"),
    "findings": [],
  }
  let raw = findings.stringify()
  assert_eq(legal_findings_packet(review, raw), Some(legal_test_packet(review)))
  for
    mismatched in [
      raw.replace_all(old="LR-1", new="LR-2"),
      raw.replace_all(old="版本 3", new="版本 2"),
      raw.replace_all(
        old=dispatch_json_text(file, "source_sha256"),
        new="0".repeat(64),
      ),
    ] {
    assert_eq(legal_findings_packet(review, mismatched), None)
  }
}

///|
test "MoonBird expert drafts are tied to the reviewer and selected revision" {
  let observer = legal_test_model("approver", "in_review")
  assert_false(legal_test_step(observer, RunExpert).legal.expert_running)
  let running = legal_test_step(
    legal_test_model("reviewer", "in_review"),
    RunExpert,
  )
  assert_true(running.legal.expert_running)
  let review = legal_selected(running.legal).unwrap()
  let draft : Json = {
    "contract": "moonbird.expert-service-result.v1",
    "reviewStatus": "professional-review-required",
    "findings": [],
  }
  let result : Json = {
    "review_id": dispatch_json_field(review, "review_id"),
    "source_sha256": dispatch_json_field(review, "source_sha256"),
    "draft": draft,
  }
  let raw = result.stringify()
  let outdated = legal_test_step(
    running,
    ExpertReturned(
      running.legal.generation,
      running.legal.expert_request - 1,
      200,
      raw,
    ),
  )
  assert_eq(outdated.legal.expert_draft, None)
  let modified = raw.replace_all(
    old=dispatch_json_text(review, "source_sha256"),
    new="0".repeat(64),
  )
  let rejected = legal_test_step(
    running,
    ExpertReturned(
      running.legal.generation,
      running.legal.expert_request,
      200,
      modified,
    ),
  )
  assert_eq(rejected.legal.expert_draft, None)
  let returned = legal_test_step(
    running,
    ExpertReturned(
      running.legal.generation,
      running.legal.expert_request,
      200,
      raw,
    ),
  )
  assert_eq(returned.legal.expert_draft, Some(draft))
  assert_eq(returned.legal.packet, None)
  assert_true(returned.legal.operation is None)
}

///|
test "a legal request selects a scoped contract and preserves the exact supplied text" {
  let requester = legal_test_model("requester", "in_review")
  let opened = legal_test_step(requester, Open(RequestReview))
  let contracts =
    #|{"items":[{"contract_id":"outside","contract_name":"外部合同","bu_guid":"co-2"},
    #|{"contract_id":"contract-1","contract_name":"供应合同","bu_guid":"co-1"}]}
  let loaded = legal_test_step(
    opened,
    ContractsRead(1, opened.legal.read_request, 200, contracts),
  )
  assert_eq(loaded.legal.contracts.length(), 1)
  let mut state = loaded
  let source = "  第一条\r\n核对期限。\n"
  for
    field in [
      ("contract_id", "contract-1"),
      ("reviewer_id", "reviewer"),
      ("revision", "v4"),
      ("source_text", source),
    ] {
    let (key, value) = field
    state = legal_test_step(state, Input(key, value))
  }
  let sent = legal_test_step(state, Submit)
  let command = sent.legal.operation.unwrap()
  let body = @json.parse(command.body)
  assert_eq(command.path, "/api/company/legal/reviews")
  assert_eq(dispatch_json_text(body, "source_text"), source)
  assert_eq(dispatch_json_text(body, "contract_id"), "contract-1")
  assert_eq(dispatch_json_text(body, "company_id"), "co-1")
  assert_eq(dispatch_json_text(body, "title"), "供应合同")
}

///|
test "changing login clears legal data and rejects in-flight results from prior actor" {
  let obligation_owner = legal_test_model("member", "signed")
  let posting = legal_test_step(obligation_owner, Complete("LOB-1"))
  let original = posting.legal.operation.unwrap()
  let (ignored, switched) = legal_reconcile(
    _ => none,
    posting,
    { ..posting, company_setup: { ..posting.company_setup, actor: "other", }, },
    none,
  )
  ignore(ignored)
  assert_true(switched.legal.reviews.is_empty())
  assert_true(switched.legal.operation is None)
  let stale = legal_test_step(
    switched,
    Posted(
      1,
      original.key,
      200,
      ({ "review": legal_test_review("signed", 2) } : Json).stringify(),
    ),
  )
  assert_true(stale.legal.reviews.is_empty())
}

///|
test "denied legal reads clear cached content and fence earlier packets" {
  let model = legal_test_model("reviewer", "in_review")
  let choosing = legal_test_step(model, ChooseFindings)
  let packet = legal_test_packet(legal_selected(choosing.legal).unwrap()).stringify()
  let loading = legal_test_step(choosing, Refresh)
  let denied = legal_test_step(
    loading,
    Read(loading.legal.generation, loading.legal.read_request, 403, ""),
  )
  assert_eq(denied.legal.phase, "unauthorized")
  assert_false(legal_test_render(denied).contains("供应合同"))
  assert_true(
    legal_test_render(denied).contains("当前账号没有读取权限"),
  )
  let stale = legal_test_step(
    denied,
    FindingsRead(
      choosing.legal.generation,
      choosing.legal.file_request,
      1,
      packet,
    ),
  )
  assert_true(stale.legal.packet is None)
  assert_true(stale.legal.reviews.is_empty())
}
