///|
async fn legal_sql(sql : String) -> String raise CompanyServiceError {
  @postgres.run_private_sql(@postgres.connection_from_env(), sql) catch {
    error => raise CompanyServiceError::Database(error)
  }
}

///|
fn legal_profile_sql() -> String {
  "SELECT payload, source_event_id FROM company_aggregate_projection " +
  "WHERE aggregate_type = 'company_profile' AND aggregate_id = 'current' " +
  "ORDER BY revision DESC LIMIT 1"
}

///|
/// Resolve exactly the existing native or imported account when one exists.
/// A signed desktop or trusted-proxy actor can also be an invited participant.
fn legal_workspace_access_sql(actor_sql : String) -> String {
  let profile_query = legal_profile_sql()
  let sql =
    $|WITH resolved AS (
    $|  SELECT profile.payload->>'bu_guid' AS company_id,
    $|    creator.payload->>'actor_id'=\{actor_sql} AS founder,
    $|    coalesce(
    $|      (SELECT payload FROM company_record WHERE record_type='legacy/raw/sys_user'
    $|        AND payload->>'user_code'=\{actor_sql} ORDER BY record_id LIMIT 1),
    $|      (SELECT payload FROM company_aggregate_projection WHERE aggregate_type='rbac_user'
    $|        AND payload->>'user_code'=\{actor_sql} ORDER BY revision DESC, aggregate_id LIMIT 1)
    $|    ) AS account
    $|  FROM (\{profile_query}) profile
    $|  LEFT JOIN company_record creator ON creator.record_type='company_command'
    $|    AND creator.record_id=profile.source_event_id
    $|), scoped AS (
    $|  SELECT company_id, founder, account,
    $|    account IS NULL OR (
    $|      coalesce(account->>'enabled','false') IN ('true','1')
    $|      AND coalesce(account->>'state','active')<>'deleted'
    $|      AND (account->>'bu_guid'=company_id
    $|        OR (coalesce(founder,false) AND coalesce(account->>'bu_guid','')=''))
    $|    ) AS allowed
    $|  FROM resolved
    $|)
    $|SELECT company_id, coalesce(allowed,false) AS allowed,
    $|  coalesce(allowed AND (
    $|    founder OR coalesce(account->>'is_super_user','false') IN ('true','1')
    $|  ),false) AS can_request
    $|FROM scoped
  sql
}

///|
async fn legal_company_scope(
  actor : String,
) -> (String, Bool, Bool)? raise CompanyServiceError {
  let output = legal_sql(
      legal_workspace_access_sql(@postgres.sql_literal(actor)),
    )
    .trim()
    .to_owned()
  if output.is_empty() {
    return None
  }
  let row = fields(output, 3)
  if !valid_identifier(row[0]) {
    raise fail("invalid company profile scope")
  }
  Some((row[0], row[1] == "t", row[2] == "t"))
}

///|
fn legal_scope_predicate(review : String, actor : String) -> String {
  let id = @postgres.sql_literal(actor)
  id +
  " IN (" +
  review +
  "->>'requested_by', " +
  review +
  "->>'reviewer_id', " +
  review +
  "->>'approver_id')"
}

///|
fn legal_obligation_predicate(review : String, actor : String) -> String {
  "EXISTS (SELECT 1 FROM jsonb_array_elements(" +
  review +
  "->'obligations') obligation WHERE obligation->>'owner_id'=" +
  @postgres.sql_literal(actor) +
  ")"
}

///|
async fn legal_review_list(
  actor : String,
  after : String?,
) -> Json raise CompanyServiceError {
  guard legal_company_scope(actor) is Some((company, allowed, can_request)) else {
    return Json::object({
      "company_id": Json::null(),
      "can_request": Json::boolean(false),
      "has_more": Json::boolean(false),
      "next_cursor": Json::null(),
      "items": Json::array([]),
    })
  }
  if !allowed {
    raise reject(403, "actor has no access to this company")
  }
  let cursor_clause = match after {
    Some(cursor) if valid_identifier(cursor) =>
      " AND aggregate_id > " + @postgres.sql_literal(cursor)
    Some(_) => raise reject(422, "after must be a valid review identifier")
    None => ""
  }
  let rows = json_array_output(
    legal_sql(
      "SELECT coalesce(jsonb_agg(payload ORDER BY aggregate_id), '[]'::jsonb)::text FROM (" +
      "SELECT aggregate_id, payload FROM (" +
      "SELECT DISTINCT ON (aggregate_id) aggregate_id, payload FROM company_aggregate_projection " +
      "WHERE aggregate_type = 'legal_review' AND payload->>'company_id'=" +
      @postgres.sql_literal(company) +
      cursor_clause +
      " ORDER BY aggregate_id, revision DESC) latest WHERE (" +
      legal_scope_predicate("payload", actor) +
      " OR " +
      legal_obligation_predicate("payload", actor) +
      ") ORDER BY aggregate_id LIMIT 51) visible",
    ),
  )
  let has_more = rows.length() > 50
  let rows = if has_more { rows[:50].to_owned() } else { rows }
  Json::object({
    "company_id": Json::string(company),
    "can_request": Json::boolean(can_request),
    "has_more": Json::boolean(has_more),
    "next_cursor": if has_more {
      rows
      .get(49)
      .map(fn(row) { Json::string(json_text(row, "review_id", "")) })
      .unwrap_or(Json::null())
    } else {
      Json::null()
    },
    "items": Json::array(rows.map(fn(item) { legal_review_view(item, actor) })),
  })
}

///|
async fn legal_review_load(
  id : String,
  company : String,
  actor : String,
  include_source~ : Bool = false,
  exact_version? : Int32,
) -> (Json, String)? raise CompanyServiceError {
  let source_select = if include_source {
    "coalesce(source.payload->>'text', '')"
  } else {
    "''"
  }
  let source_join = if include_source {
    "LEFT JOIN company_record source ON source.record_type='legal_review_source' " +
    "AND source.record_id=latest.payload->>'source_record_id' "
  } else {
    ""
  }
  let actor_predicate = legal_scope_predicate("latest.payload", actor)
  let actor_predicate = if include_source {
    actor_predicate
  } else {
    "(" +
    actor_predicate +
    " OR " +
    legal_obligation_predicate("latest.payload", actor) +
    ")"
  }
  let matching_version = match exact_version {
    Some(version) => " AND revision = " + version.to_string()
    None => ""
  }
  let output = legal_sql(
      "SELECT encode(convert_to(jsonb_build_object('review', latest.payload, " +
      "'source_text', " +
      source_select +
      ")::text, 'UTF8'), 'hex') " +
      "FROM (SELECT payload FROM company_aggregate_projection " +
      "WHERE aggregate_type='legal_review' AND aggregate_id=" +
      @postgres.sql_literal(id) +
      matching_version +
      " ORDER BY revision DESC LIMIT 1) latest " +
      source_join +
      "WHERE latest.payload->>'company_id'=" +
      @postgres.sql_literal(company) +
      " AND " +
      actor_predicate,
    )
    .trim()
    .to_owned()
  if output.is_empty() {
    return None
  }
  let record = @json.parse(decode_hex(output)) catch {
    _ => raise fail("invalid legal review projection")
  }
  guard json_field(record, "review") is Some(Object(_) as review) else {
    raise fail("invalid legal review projection")
  }
  let source = json_text(record, "source_text", "")
  if include_source &&
    (
      source.is_empty() ||
      legal_sha256(source) != json_text(review, "source_sha256", "")
    ) {
    raise fail("legal review source evidence is unavailable or inconsistent")
  }
  Some((review, source))
}

///|
async fn legal_review_export(
  id : String,
  actor : String,
) -> Json raise CompanyServiceError {
  guard legal_company_scope(actor) is Some((company, true, _)) &&
    legal_review_load(id, company, actor, include_source=true)
    is Some((review, source)) else {
    raise reject(404, "legal review not found")
  }
  legal_review_request_packet(review, source)
}

///|
/// Check the owning contract projection under the shared command transaction
/// lock. A deleted native contract cannot fall back to an imported shadow.
fn legal_contract_is_scoped_sql() -> String {
  let sql =
    #|WITH native_contract AS (
    #|  SELECT payload FROM company_aggregate_projection
    #|  WHERE aggregate_type='contract' AND aggregate_id=snapshot->>'contract_id'
    #|  ORDER BY revision DESC LIMIT 1
    #|), imported_contract AS (
    #|  SELECT payload FROM company_aggregate_projection
    #|  WHERE aggregate_type='commitment' AND aggregate_id=snapshot->>'contract_id'
    #|  ORDER BY revision DESC LIMIT 1
    #|)
    #|SELECT EXISTS (
    #|  SELECT 1 FROM native_contract
    #|  WHERE coalesce(payload->>'state', '') NOT IN ('deleted', 'void', 'voided')
    #|  AND payload->>'bu_guid'=snapshot->>'company_id'
    #|  UNION ALL
    #|  SELECT 1 FROM imported_contract
    #|  LEFT JOIN company_record raw_contract ON raw_contract.record_type='legacy/raw/cb_contract'
    #|    AND raw_contract.record_id=snapshot->>'contract_id'
    #|  WHERE NOT EXISTS (SELECT 1 FROM native_contract)
    #|    AND coalesce(imported_contract.payload->>'state', '') NOT IN ('deleted', 'void', 'voided')
    #|    AND coalesce(nullif(raw_contract.payload->>'bu_guid', ''), imported_contract.payload->>'bu_guid')=snapshot->>'company_id'
    #|) INTO contract_in_scope;
  sql
}

///|
fn legal_review_write_sql(input : Json) -> String {
  let body =
    #|DECLARE input jsonb; snapshot jsonb; canonical jsonb; current_version integer;
    #|        event_id text; command_source text; action text; actor text; contract_in_scope boolean;
    #|        status integer := 200; error_message text; response jsonb; target_id text;
    #|        assignees_allowed boolean := true;
    #|BEGIN
    #|  SELECT convert_from(decode(raw,'hex'),'UTF8')::jsonb INTO input FROM moonproj_legal_input;
    #|  snapshot := input->'snapshot';
    #|  action := input->>'action';
    #|  actor := input->>'actor';
    #|  target_id := snapshot->>'review_id';
    #|  event_id := 'legal_review:' || action || ':' || (input->>'key');
    #|  command_source := 'moonproj:command:' || (input->>'key');
    #|  SELECT payload INTO canonical FROM company_record WHERE source_id=command_source;
    #|  SELECT revision INTO current_version FROM company_aggregate_projection
    #|  WHERE aggregate_type='legal_review' AND aggregate_id=target_id
    #|  ORDER BY revision DESC LIMIT 1;
    #|
  let guard_sql =
    #|  IF canonical IS NOT NULL THEN
    #|    IF canonical->>'command_family'='legal_review'
    #|      AND canonical->'request'->>'sha256'=input->>'command_sha256' THEN
    #|      SELECT payload INTO snapshot FROM company_aggregate_projection
    #|      WHERE aggregate_type='legal_review' AND aggregate_id=target_id
    #|        AND revision=(canonical->'result'->>'version')::integer;
    #|      response := jsonb_build_object('review',snapshot,'idempotent_replay',true);
    #|    ELSE
    #|      status := 409; error_message := 'Idempotency-Key was already used for another request';
    #|    END IF;
    #|  ELSIF NOT EXISTS (SELECT 1 FROM (
    #|
  let checks =
    #|  ) scope WHERE scope.company_id=snapshot->>'company_id'
    #|    AND scope.allowed AND (action<>'create' OR scope.can_request)) OR NOT contract_in_scope THEN
    #|    status := 404; error_message := 'active contract not found in this company';
    #|  ELSIF NOT assignees_allowed THEN
    #|    status := 422; error_message := 'a named assignee has no access to this company';
    #|  ELSIF coalesce(current_version, 0) <> (input->>'expected_version')::integer THEN
    #|    status := 409; error_message := 'legal review version conflict; reload and retry';
    #|  ELSIF action='create' AND EXISTS (
    #|    SELECT 1 FROM (
    #|      SELECT DISTINCT ON (aggregate_id) payload
    #|      FROM company_aggregate_projection
    #|      WHERE aggregate_type='legal_review'
    #|        AND payload->>'company_id'=snapshot->>'company_id'
    #|        AND payload->>'contract_id'=snapshot->>'contract_id'
    #|      ORDER BY aggregate_id, revision DESC
    #|    ) latest WHERE payload->>'state'<>'signed' OR payload->>'revision'=snapshot->>'revision'
    #|  ) THEN
    #|    status := 409; error_message := 'an open review or a signed review of this revision already exists';
    #|  ELSIF action IN ('revise','create') AND EXISTS (
    #|    SELECT 1 FROM company_aggregate_projection
    #|    WHERE aggregate_type='legal_review'
    #|      AND payload->>'company_id'=snapshot->>'company_id'
    #|      AND payload->>'contract_id'=snapshot->>'contract_id'
    #|      AND payload->>'revision'=snapshot->>'revision'
    #|  ) THEN
    #|    status := 409; error_message := 'this contract revision was already reviewed; use a new revision label';
    #|  ELSE
    #|    IF input ? 'source_text' THEN
    #|      INSERT INTO company_record(record_type,record_id,schema_version,payload,source_id)
    #|      VALUES ('legal_review_source', snapshot->>'source_record_id', 4,
    #|        jsonb_build_object('text',input->>'source_text'),
    #|        'moonproj:legal-source:' || (snapshot->>'source_record_id'));
    #|    END IF;
    #|    INSERT INTO company_aggregate_projection(aggregate_type,aggregate_id,revision,payload,source_event_id)
    #|    VALUES ('legal_review',target_id,(snapshot->>'version')::integer,snapshot,event_id);
    #|    INSERT INTO company_record(record_type,record_id,schema_version,payload,source_id)
    #|    VALUES ('company_command',event_id,4,
    #|      jsonb_build_object('kind','company_command','command_family','legal_review','command_type',action,
    #|        'aggregate_type','legal_review','aggregate_id',target_id,'actor_id',actor,
    #|        'request',jsonb_build_object('sha256',input->>'command_sha256'),
    #|        'result',jsonb_build_object('review_id',target_id,'version',snapshot->'version')),
    #|      command_source);
    #|    INSERT INTO company_record(record_type,record_id,schema_version,payload,source_id)
    #|    VALUES ('company_audit_event',event_id || ':audit',4,
    #|      jsonb_build_object('audit_id',event_id || ':audit','action','legal_review.' || action,
    #|        'event_id',event_id,'aggregate_type','legal_review','aggregate_id',target_id,
    #|        'actor_id',actor,'company_id',snapshot->>'company_id','revision',snapshot->'version'),
    #|      'moonproj:audit:' || event_id);
    #|    status := CASE WHEN action='create' THEN 201 ELSE 200 END;
    #|    response := jsonb_build_object('review',snapshot,'idempotent_replay',false);
    #|  END IF;
    #|  IF error_message IS NOT NULL THEN response := jsonb_build_object('error',error_message); END IF;
    #|  INSERT INTO moonproj_command_response VALUES(jsonb_build_object('status',status,'body',response));
    #|END;
  // Stream an encoded value rather than embedding private text in SQL
  // statements, error diagnostics, or process arguments.
  let assignee_checks = legal_assignees_sql()
  let command = company_command_transaction_sql(
    body +
    "\n" +
    legal_contract_is_scoped_sql() +
    "\n" +
    assignee_checks +
    "\n" +
    guard_sql +
    legal_workspace_access_sql("actor") +
    "\n" +
    checks,
  )
  let encoded = @crypto.bytes_to_hex_string(
    @encoding/utf8.encode(input.stringify()),
  )
  "CREATE TEMP TABLE moonproj_legal_input(raw text NOT NULL);\n" +
  "COPY moonproj_legal_input(raw) FROM STDIN;\n" +
  encoded +
  "\n\\.\n" +
  command +
  "\n"
}

///|
fn legal_assignees_sql() -> String {
  let reviewer = legal_workspace_access_sql("(snapshot->>'reviewer_id')")
  let approver = legal_workspace_access_sql("(snapshot->>'approver_id')")
  let owner = legal_workspace_access_sql("(input->>'obligation_owner')")
  let sql =
    $|  IF action = 'create' THEN
    $|    SELECT EXISTS(SELECT 1 FROM (\{reviewer}) access WHERE access.allowed) AND
    $|      EXISTS(SELECT 1 FROM (\{approver}) access WHERE access.allowed) INTO assignees_allowed;
    $|  ELSIF action = 'obligations' THEN
    $|    SELECT EXISTS(SELECT 1 FROM (\{owner}) access WHERE access.allowed) INTO assignees_allowed;
    $|  END IF;
  sql
}

///|
async fn legal_review_replay(
  receipt : Json,
  id : String,
  fingerprint : String,
  company : String,
  actor : String,
) -> (Int32, Json) raise CompanyServiceError {
  let request = json_field(receipt, "request").unwrap_or(Json::null())
  if json_text(receipt, "command_family", "") != "legal_review" ||
    json_text(receipt, "aggregate_id", "") != id ||
    json_text(receipt, "actor_id", "") != actor ||
    json_text(request, "sha256", "") != fingerprint {
    raise reject(409, "Idempotency-Key was already used for another request")
  }
  let result = json_field(receipt, "result").unwrap_or(Json::null())
  let version = json_int(result, "version", 0)
  guard legal_review_load(id, company, actor, exact_version=version)
    is Some((review, _)) else {
    raise company_command_uncertain_response()
  }
  (200, legal_review_result(review, actor, true))
}

///|
fn legal_review_result(review : Json, actor : String, replay : Bool) -> Json {
  Json::object({
    "review": legal_review_view(review, actor),
    "idempotent_replay": Json::boolean(replay),
  })
}

///|
async fn legal_review_command(
  action : String,
  path_id : String,
  body : Json,
  actor : String,
  key : String,
) -> (Int32, Json) raise CompanyServiceError {
  let id = if action == "create" {
    "LR-" + legal_sha256(key)[:32].to_owned()
  } else {
    path_id
  }
  let request = legal_review_command_input(action, id, body, actor, key)
  guard legal_company_scope(actor) is Some((company, allowed, can_request)) else {
    raise reject(409, "configure the company profile before using Legal")
  }
  if !allowed {
    raise reject(
      if action == "create" {
        403
      } else {
        404
      },
      if action == "create" {
        "actor has no access to this company"
      } else {
        "legal review not found"
      },
    )
  }
  let fingerprint = legal_sha256(request.stringify())
  if existing_company_command(key) is Some(receipt) {
    return legal_review_replay(receipt, id, fingerprint, company, actor)
  }
  let candidate = try {
    if action == "create" {
      if json_text(request, "company_id", "") != company || !can_request {
        raise reject(
          403, "requesting a legal review requires access to this company",
        )
      }
      Ok(legal_review_open(request))
    } else {
      guard legal_review_load(
          id,
          company,
          actor,
          include_source=action == "findings",
        )
        is Some((current, source)) else {
        raise reject(404, "legal review not found")
      }
      Ok(legal_review_advance(current, request, source))
    }
  } catch {
    error => Err(error)
  }
  let snapshot = match candidate {
    Ok(snapshot) => snapshot
    Err(error) => {
      // The same command may have committed between the initial receipt read
      // and checking the current state. Recover it before returning a conflict.
      if (existing_company_command(key) catch { _ => None }) is Some(receipt) {
        return legal_review_replay(receipt, id, fingerprint, company, actor)
      }
      raise error
    }
  }
  let staged : Map[String, Json] = {
    "snapshot": snapshot,
    "action": Json::string(action),
    "actor": Json::string(actor),
    "key": Json::string(key),
    "command_sha256": Json::string(fingerprint),
    "expected_version": Json::number(
      json_int(request, "expected_version", 0).to_double(),
    ),
  }
  if json_field(request, "source_text") is Some(source) {
    staged["source_text"] = source
  }
  if json_field(request, "obligation") is Some(obligation) {
    staged["obligation_owner"] = Json::string(
      json_text(obligation, "owner_id", ""),
    )
  }
  let (status, response) = company_command_parse_response(
    legal_sql(legal_review_write_sql(Json::object(staged))),
  ) catch {
    _ => {
      if (existing_company_command(key) catch { _ => None }) is Some(receipt) {
        return legal_review_replay(receipt, id, fingerprint, company, actor)
      }
      raise company_command_uncertain_response()
    }
  }
  if status >= 400 {
    return (status, response)
  }
  guard json_field(response, "review") is Some(Object(_) as review) else {
    raise company_command_uncertain_response()
  }
  (
    status,
    legal_review_result(
      review,
      actor,
      json_bool(response, "idempotent_replay", false),
    ),
  )
}
