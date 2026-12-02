///|
priv enum LegalReviewRoute {
  LegalReviewList
  LegalReviewExport(String)
  LegalReviewCommand(String, String)
}

///|
fn legal_review_route(
  request_method : @http.RequestMethod,
  path : String,
) -> LegalReviewRoute? {
  let base = "/api/company/legal/reviews"
  let reads = request_method is (@http.Get | @http.Head)
  if path == base {
    if reads {
      return Some(LegalReviewList)
    }
    if request_method is @http.Post {
      return Some(LegalReviewCommand("create", ""))
    }
  }
  let prefix = base + "/"
  if !path.has_prefix(prefix) {
    return None
  }
  let rest = path[prefix.length():]
    .split("/")
    .map(fn(p) { p.to_owned() })
    .to_array()
  guard rest is [id, action] && valid_identifier(id) else { return None }
  if reads && action == "request" {
    return Some(LegalReviewExport(id))
  }
  if request_method is @http.Post &&
    ["findings", "decision", "signed-evidence", "obligations", "revise"].contains(
      action,
    ) {
    return Some(LegalReviewCommand(action, id))
  }
  None
}

///|
async fn legal_review_response(
  route : LegalReviewRoute,
  request : @http.Request,
  body_reader : &@io.Reader,
  actor_signing_secret : String,
) -> (Int32, Json) raise CompanyServiceError {
  let actor = command_actor(request, actor_signing_secret)
  match route {
    LegalReviewList =>
      (200, legal_review_list(actor, query_value(request.path, "after")))
    LegalReviewExport(id) => (200, legal_review_export(id, actor))
    LegalReviewCommand(action, id) => {
      let key = header(request, "Idempotency-Key")
      if key.is_empty() {
        raise reject(400, "Idempotency-Key is required")
      }
      let body = read_json_body(body_reader)
      legal_review_command(action, id, body, actor, key)
    }
  }
}
