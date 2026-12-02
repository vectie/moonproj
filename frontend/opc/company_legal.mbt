///|
#derive(Eq)
enum LegalForm {
  Closed
  RequestReview
  Decision(Bool)
  SignedEvidence
  Obligation(String)
  Revise
}

///|
struct LegalCommand {
  path : String
  key : String
  body : String
  review_id : String
  expected_version : Int32
}

///|
struct LegalWorkspace {
  actor : String
  generation : Int32
  read_request : Int32
  file_request : Int32
  export_request : Int32
  expert_request : Int32
  phase : String
  company_id : String
  can_request : Bool
  reviews : Array[Json]
  next_cursor : String
  loading_more : Bool
  contract_phase : String
  contracts : Array[Json]
  selected : String
  form : LegalForm
  fields : Map[String, String]
  packet : Json?
  reading_file : Bool
  exporting : Bool
  expert_running : Bool
  expert_draft : Json?
  operation : LegalCommand?
  posting : Bool
  note : String
  error : String
}

///|
enum LegalMsg {
  Refresh
  LoadMore
  Read(Int32, Int32, Int32, String)
  ContractsRead(Int32, Int32, Int32, String)
  Select(String)
  Open(LegalForm)
  Input(String, String)
  Submit
  Export
  Exported(Int32, Int32, String, Int32, String)
  RunExpert
  ExpertReturned(Int32, Int32, Int32, String)
  ChooseFindings
  FindingsRead(Int32, Int32, Int32, String)
  ClearFindings
  Complete(String)
  Retry
  Posted(Int32, String, Int32, String)
}

///|
fn legal_initial() -> LegalWorkspace {
  {
    actor: "",
    generation: 0,
    read_request: 0,
    file_request: 0,
    export_request: 0,
    expert_request: 0,
    phase: "idle",
    company_id: "",
    can_request: false,
    reviews: [],
    next_cursor: "",
    loading_more: false,
    contract_phase: "idle",
    contracts: [],
    selected: "",
    form: Closed,
    fields: Map([]),
    packet: None,
    reading_file: false,
    exporting: false,
    expert_running: false,
    expert_draft: None,
    operation: None,
    posting: false,
    note: "",
    error: "",
  }
}

///|
let legal_reviews_url = "/api/company/legal/reviews"

///|
fn legal_review_id(review : Json) -> String {
  dispatch_json_text(review, "review_id")
}

///|
fn legal_find_review(state : LegalWorkspace, id : String) -> Json? {
  legal_find(state.reviews, "review_id", id)
}

///|
fn legal_find(items : Array[Json], key : String, value : String) -> Json? {
  items
  .search_by(item => dispatch_json_text(item, key) == value)
  .map(index => items[index])
}

///|
fn legal_selected(state : LegalWorkspace) -> Json? {
  legal_find_review(state, state.selected)
}

///|
fn legal_array(value : Json, name : String) -> Array[Json] {
  match dispatch_json_field(value, name) {
    Array(items) => items
    _ => []
  }
}

///|
fn legal_draft(state : LegalWorkspace, field : String) -> String {
  state.fields.get(field).unwrap_or("")
}

///|
fn legal_actor_is(state : LegalWorkspace, review : Json, role : String) -> Bool {
  !state.actor.is_empty() && state.actor == dispatch_json_text(review, role)
}

///|
fn legal_participant(state : LegalWorkspace, review : Json) -> Bool {
  ["requested_by", "reviewer_id", "approver_id"].any(role => {
    legal_actor_is(state, review, role)
  })
}

///|
fn legal_stage(review : Json) -> String {
  dispatch_json_text(review, "state")
}

///|
fn legal_version(review : Json) -> Int32 {
  charter_json_int(review, "version", -1)
}

///|
fn legal_review_valid(review : Json) -> Bool {
  company_setup_identifier(legal_review_id(review)) &&
  company_setup_identifier(dispatch_json_text(review, "company_id")) &&
  company_setup_identifier(dispatch_json_text(review, "contract_id")) &&
  !dispatch_json_text(review, "revision").is_empty() &&
  legal_version(review) >= 1 &&
  ["in_review", "decision_pending", "changes_requested", "approved", "signed"].contains(
    legal_stage(review),
  )
}

///|
fn legal_same_revision(review : Json, packet : Json) -> Bool {
  ["review_id", "company_id", "contract_id", "revision", "source_sha256"].all(key => {
    let value = dispatch_json_text(review, key)
    !value.is_empty() && value == dispatch_json_text(packet, key)
  })
}

///|
fn legal_editable(state : LegalWorkspace) -> Bool {
  state.phase == "ready" && !state.loading_more && state.operation is None
}

///|
fn legal_findings_ready(state : LegalWorkspace, review : Json) -> Bool {
  legal_editable(state) &&
  !state.reading_file &&
  legal_actor_is(state, review, "reviewer_id") &&
  legal_stage(review) == "in_review"
}

///|
fn legal_form_allowed(state : LegalWorkspace, form : LegalForm) -> Bool {
  if !legal_editable(state) {
    return false
  }
  match form {
    Closed => true
    RequestReview => state.can_request && !state.company_id.is_empty()
    _ => {
      guard legal_selected(state) is Some(review) else { return false }
      let stage = legal_stage(review)
      let approver = legal_actor_is(state, review, "approver_id")
      match form {
        Decision(_) => approver && stage == "decision_pending"
        SignedEvidence => approver && stage == "approved"
        Obligation(id) =>
          approver &&
          stage == "signed" &&
          (
            id.is_empty() ||
            legal_array(review, "obligations").any(obligation => {
              dispatch_json_text(obligation, "obligation_id") == id &&
              dispatch_json_text(obligation, "state") == "open"
            })
          )
        Revise =>
          legal_actor_is(state, review, "requested_by") && stage != "signed"
        _ => false
      }
    }
  }
}

///|
fn legal_read_error(status : Int32) -> String {
  match status {
    0 => "无法连接法务服务，请检查网络后重试。"
    401 => "登录状态已失效，请重新连接公司会话。"
    403 => "当前账号没有读取权限。"
    _ => "暂时无法读取法务记录，请重试。"
  }
}

///|
fn legal_write_error(status : Int32) -> String {
  match status {
    400 | 422 =>
      "服务器拒绝了此记录，请核对字段及合同版本。"
    401 => "登录状态已失效，请重新连接公司会话。"
    403 => "当前账号没有执行此操作的权限。"
    404 => "未找到此公司合同或审查记录。"
    409 =>
      "记录已更新或与当前操作冲突，请重新读取后再操作。"
    _ => "服务器暂未确认结果，可重试原请求。"
  }
}
