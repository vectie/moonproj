///|
fn legal_review_command_path(path : String) -> Bool {
  let prefix = "/api/company/legal/reviews/"
  ["findings", "decision", "signed-evidence", "obligations", "revise"].any(fn(
    action,
  ) {
    path_with_identifier_suffix(prefix, "/" + action, path)
  })
}

///|
priv struct MoonBirdService {
  port : UInt64
  token : String
}

///|
fn legal_expert_review_id(path : String) -> String? {
  let prefix = "/api/company/legal/reviews/"
  let suffix = "/expert-draft"
  guard path_with_identifier_suffix(prefix, suffix, path) else { return None }
  Some(path[prefix.length():path.length() - suffix.length()].to_owned())
}

///|
fn legal_expert_materials(source : String) -> Array[Json]? {
  guard !source.trim().is_empty() &&
    @encoding/utf8.encode(source).length() <= 12000 else {
    return None
  }
  let parts : Array[String] = []
  let mut excerpt = StringBuilder()
  let mut bytes = 0
  for char in source {
    let point = char.to_int()
    let size = if point < 128 {
      1
    } else if point < 2048 {
      2
    } else if point < 65536 {
      3
    } else {
      4
    }
    if bytes + size > 3000 {
      parts.push(excerpt.to_string())
      excerpt = StringBuilder()
      bytes = 0
    }
    excerpt.write_char(char)
    bytes += size
  }
  parts.push(excerpt.to_string())
  Some(
    parts.mapi((index, text) => {
      "locator": Json::string("合同原文片段 " + (index + 1).to_string()),
      "excerpt": Json::string(text),
    }),
  )
}

///|
async fn legal_expert_draft(
  bridge : NativeBridge,
  moonbird : MoonBirdService,
  id : String,
  expected_digest : String,
) -> (Int32, Json) raise Error {
  let source_response = native_company_request(
    bridge,
    @http.Get,
    "/api/company/legal/reviews/" + id + "/request",
    Json::null(),
  )
  if source_response.status != 200 {
    return (source_response.status, { "error": "review_source_unavailable" })
  }
  let review = @json.parse(@encoding/utf8.decode_lossy(source_response.body[:]))
  if native_text(review, "reviewer_id") != bridge.actor {
    return (403, { "error": "assigned_reviewer_required" })
  }
  let source_digest = native_text(review, "source_sha256")
  if expected_digest.is_empty() || source_digest != expected_digest {
    return (409, { "error": "revision_changed" })
  }
  guard legal_expert_materials(native_text(review, "source_text"))
    is Some(materials) else {
    return (422, { "error": "contract_exceeds_expert_limit" })
  }
  let as_of = @time.unix((@env.now() / 1000UL).reinterpret_as_int64())
    .to_plain_date()
    .to_string()
  let task : Json = {
    "contract": "moonbird.expert-task.v1",
    "expert": "contract-review",
    "matterId": Json::string("review-" + source_digest),
    "jurisdiction": "CN-ML",
    "asOf": Json::string(as_of),
    "question": "按中国大陆法用中文审查本版本。检查签署授权、交付与验收、付款和违约条款，说明合同原文支持的风险及拟议修改。把证据不足和应由专业人员核实的问题列为待核事项。引用精确原文片段和适用的已提供法条。",
    "materials": Json::array(materials),
  }
  let client = @http.Client("http://127.0.0.1:" + moonbird.port.to_string())
  defer client.close()
  client.request(@http.Post, "/apps/moonbird/api/v1/expert-drafts", extra_headers={
    "Content-Type": "application/json",
    "Authorization": "Bearer " + moonbird.token,
  })
  client.write(@encoding/utf8.encode(task.stringify()))
  let response = client.end_request()
  if response.code == 429 {
    return (429, { "error": "expert_busy" })
  }
  if response.code != 200 {
    return (502, { "error": "expert_draft_unavailable" })
  }
  let body = client.read_all().binary()
  if body.length() > 262144 {
    return (502, { "error": "expert_draft_unavailable" })
  }
  let draft = @json.parse(@encoding/utf8.decode_lossy(body[:]))
  if native_text(draft, "contract") != "moonbird.expert-service-result.v1" ||
    native_text(draft, "reviewStatus") != "professional-review-required" ||
    native_text(draft, "expert") != "contract-review" {
    return (502, { "error": "expert_draft_unavailable" })
  }
  (
    200,
    {
      "review_id": Json::string(id),
      "source_sha256": Json::string(source_digest),
      "draft": draft,
    },
  )
}
