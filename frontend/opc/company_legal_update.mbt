///|
fn legal_refresh(emit : @rabbita.Emit[Msg], model : Model) -> (Cmd, Model) {
  let state = model.legal
  if state.posting {
    return (none, model)
  }
  if state.actor.is_empty() || state.phase == "unauthorized" {
    return (
      emit(CompanySetupAction(Refresh)),
      { ..model, legal: { ..state, phase: "session", }, },
    )
  }
  let next = {
    ..state,
    phase: "loading",
    loading_more: false,
    read_request: state.read_request + 1,
    file_request: state.file_request + 1,
    export_request: state.export_request + 1,
    reading_file: false,
    exporting: false,
    expert_request: state.expert_request + 1,
    expert_running: false,
    expert_draft: None,
    error: "",
  }
  (legal_load(emit, next), { ..model, legal: next, })
}

///|
fn legal_reconcile(
  emit : @rabbita.Emit[Msg],
  previous : Model,
  model : Model,
  command : Cmd,
) -> (Cmd, Model) {
  let state = model.legal
  let actor = model.company_setup.actor
  let changed = actor != state.actor
  let state = if changed {
    { ..legal_initial(), actor, generation: state.generation + 1, }
  } else if previous.page == Legal && model.page != Legal {
    {
      ..state,
      file_request: state.file_request + 1,
      export_request: state.export_request + 1,
      reading_file: false,
      exporting: false,
      expert_request: state.expert_request + 1,
      expert_running: false,
      expert_draft: None,
    }
  } else {
    state
  }
  let model = { ..model, legal: state, }
  if model.page == Legal &&
    !actor.is_empty() &&
    (
      changed ||
      previous.page != Legal ||
      (
        state.phase == "session" &&
        previous.company_setup.session_state == "loading" &&
        model.company_setup.session_state == "ready"
      )
    ) {
    let (load, model) = legal_refresh(emit, model)
    (@cmd.batch([command, load]), model)
  } else {
    (command, model)
  }
}

///|
fn legal_clear_sensitive(model : Model, status : Int32) -> Model {
  let state = model.legal
  {
    ..model,
    legal: {
      ..legal_initial(),
      actor: state.actor,
      generation: state.generation + 1,
      phase: "unauthorized",
      error: legal_read_error(status),
    },
  }
}

///|
fn legal_read_result(
  emit : @rabbita.Emit[Msg],
  model : Model,
  status : Int32,
  raw : String,
) -> (Cmd, Model) {
  let state = model.legal
  if status == 401 || status == 403 {
    return (none, legal_clear_sensitive(model, status))
  }
  let root = @json.parse(raw) catch { _ => Json::null() }
  let items = dispatch_json_field(root, "items")
  let company = dispatch_json_field(root, "company_id")
  let permission = dispatch_json_field(root, "can_request")
  if status != 200 ||
    !(items is Array(reviews) && reviews.all(legal_review_valid)) ||
    !(company is String(_) || company is Null) ||
    !(permission is True || permission is False) {
    return (
      none,
      {
        ..model,
        legal: {
          ..state,
          phase: if state.loading_more {
            "ready"
          } else {
            "error"
          },
          loading_more: false,
          error: legal_read_error(status),
        },
      },
    )
  }
  let company_id = dispatch_json_text(root, "company_id")
  let next_cursor = dispatch_json_text(root, "next_cursor")
  let more = state.loading_more && state.company_id == company_id
  let loaded = legal_array(root, "items")
  let previous = if more {
    state.reviews.filter(review => {
      legal_find(loaded, "review_id", legal_review_id(review)) is None
    })
  } else {
    []
  }
  let reviews = [..previous, ..loaded]
  let packet = match
    (legal_find(reviews, "review_id", state.selected), state.packet) {
    (Some(review), Some(packet)) if legal_stage(review) == "in_review" &&
      legal_same_revision(review, packet) => Some(packet)
    _ => None
  }
  let next = {
    ..state,
    phase: "ready",
    company_id,
    can_request: permission is True,
    reviews,
    loading_more: false,
    next_cursor,
    packet,
    contract_phase: "idle",
    contracts: [],
    selected: if reviews.any(review => legal_review_id(review) == state.selected) {
      state.selected
    } else if reviews.get(0) is Some(first) {
      legal_review_id(first)
    } else {
      ""
    },
  }
  let next = if next.operation is None && !legal_form_allowed(next, next.form) {
    { ..next, form: Closed, fields: Map([]), }
  } else {
    next
  }
  if next.form == RequestReview {
    let next = { ..next, contract_phase: "loading", }
    (legal_load_contracts(emit, next), { ..model, legal: next, })
  } else {
    (none, { ..model, legal: next, })
  }
}

///|
fn legal_open_form(
  emit : @rabbita.Emit[Msg],
  model : Model,
  form : LegalForm,
) -> (Cmd, Model) {
  let state = model.legal
  guard legal_form_allowed(state, form) else { return (none, model) }
  let fields = match form {
    RequestReview => { "approver_id": state.actor }
    Revise =>
      { "title": dispatch_json_text(legal_selected(state).unwrap(), "title") }
    Obligation(id) if !id.is_empty() => {
      let review = legal_selected(state).unwrap()
      let item = legal_find(
        legal_array(review, "obligations"),
        "obligation_id",
        id,
      ).unwrap()
      {
        "title": dispatch_json_text(item, "title"),
        "owner_id": dispatch_json_text(item, "owner_id"),
        "due_date": dispatch_json_text(item, "due_date"),
      }
    }
    _ => Map([])
  }
  let next = {
    ..state,
    form,
    fields,
    packet: None,
    file_request: state.file_request + 1,
    reading_file: false,
    note: "",
    error: "",
  }
  if form == RequestReview && state.contract_phase != "ready" {
    let next = {
      ..next,
      contract_phase: "loading",
      // Each attempt owns its callback. A late contract list cannot replace
      // a new form's list after a close or an actor change.
      read_request: state.read_request + 1,
    }
    return (legal_load_contracts(emit, next), { ..model, legal: next, })
  }
  (none, { ..model, legal: next, })
}

///|
fn legal_posted(
  model : Model,
  command : LegalCommand,
  status : Int32,
  raw : String,
) -> Model {
  if status == 401 || status == 403 {
    return legal_clear_sensitive(model, status)
  }
  let state = model.legal
  let value = @json.parse(raw) catch { _ => Json::null() }
  let review = dispatch_json_field(value, "review")
  let review_id = legal_review_id(review)
  if status >= 200 &&
    status < 300 &&
    legal_review_valid(review) &&
    dispatch_json_text(review, "company_id") == state.company_id &&
    (command.review_id.is_empty() || review_id == command.review_id) &&
    legal_version(review) > command.expected_version {
    let reviews = if state.reviews.any(item => {
        legal_review_id(item) == review_id
      }) {
      state.reviews.map(item => {
        if legal_review_id(item) == review_id &&
          legal_version(item) < legal_version(review) {
          review
        } else {
          item
        }
      })
    } else {
      [review, ..state.reviews]
    }
    return {
      ..model,
      legal: {
        ..state,
        phase: "ready",
        reviews,
        selected: review_id,
        operation: None,
        posting: false,
        form: Closed,
        fields: Map([]),
        packet: None,
        note: "法务记录已更新。",
        error: "",
      },
    }
  }
  let uncertain = status == 0 ||
    status == 408 ||
    status == 429 ||
    status >= 500 ||
    (status >= 200 && status < 300)
  let next = {
    ..state,
    operation: if uncertain {
      Some(command)
    } else {
      None
    },
    posting: false,
    phase: if status == 409 {
      "stale"
    } else {
      state.phase
    },
    error: legal_write_error(status),
  }
  { ..model, legal: next, }
}

///|
fn legal_update(
  emit : @rabbita.Emit[Msg],
  action : LegalMsg,
  model : Model,
) -> (Cmd, Model) {
  let state = model.legal
  match action {
    Read(generation, request, status, body) if generation == state.generation &&
      request == state.read_request =>
      legal_read_result(emit, model, status, body)
    ContractsRead(generation, request, status, body) if generation ==
      state.generation &&
      request == state.read_request => {
      if status == 401 || status == 403 {
        return (none, legal_clear_sensitive(model, status))
      }
      let root = @json.parse(body) catch { _ => Json::null() }
      let state = if status == 200 &&
        dispatch_json_field(root, "items") is Array(items) {
        {
          ..state,
          contract_phase: "ready",
          contracts: items.filter(item => {
            dispatch_json_text(item, "bu_guid") == state.company_id &&
            company_setup_identifier(dispatch_json_text(item, "contract_id")) &&
            dispatch_json_text(item, "state") != "deleted"
          }),
        }
      } else {
        {
          ..state,
          contract_phase: "error",
          error: "无法读取公司合同，请重试。",
        }
      }
      (none, { ..model, legal: state, })
    }
    Posted(generation, key, status, raw) if generation == state.generation =>
      match state.operation {
        Some(command) if command.key == key && state.posting =>
          (none, legal_posted(model, command, status, raw))
        _ => (none, model)
      }
    _ if model.page != Legal => (none, model)
    Refresh => legal_refresh(emit, model)
    LoadMore if legal_editable(state) &&
      state.form == Closed &&
      state.packet is None &&
      !state.next_cursor.is_empty() => {
      let next = {
        ..state,
        read_request: state.read_request + 1,
        loading_more: true,
        error: "",
      }
      (legal_load(emit, next), { ..model, legal: next, })
    }
    Select(id) if state.operation is None &&
      id != state.selected &&
      legal_find_review(state, id) is Some(_) =>
      (
        none,
        {
          ..model,
          legal: {
            ..state,
            selected: id,
            form: Closed,
            fields: Map([]),
            packet: None,
            file_request: state.file_request + 1,
            export_request: state.export_request + 1,
            reading_file: false,
            exporting: false,
            expert_request: state.expert_request + 1,
            expert_running: false,
            expert_draft: None,
            note: "",
            error: "",
          },
        },
      )
    Open(form) => legal_open_form(emit, model, form)
    Input(key, value) if legal_form_allowed(state, state.form) &&
      state.form != Closed => {
      let fields = state.fields.copy()
      fields[key] = value
      if key == "contract_id" && state.form == RequestReview {
        let contract = legal_find(state.contracts, "contract_id", value)
        fields["title"] = contract
          .map(item => dispatch_json_text(item, "contract_name"))
          .unwrap_or("")
      }
      (none, { ..model, legal: { ..state, fields, }, })
    }
    ChooseFindings if state.form == Closed =>
      match legal_selected(state) {
        Some(review) if legal_findings_ready(state, review) => {
          let next = {
            ..state,
            packet: None,
            file_request: state.file_request + 1,
            reading_file: true,
            error: "",
            note: "",
          }
          (legal_open_picker(emit, next), { ..model, legal: next, })
        }
        _ => (none, model)
      }
    FindingsRead(generation, request, status, raw) if generation ==
      state.generation &&
      request == state.file_request &&
      state.reading_file => {
      let packet = if status == 1 {
        legal_selected(state).bind(review => legal_findings_packet(review, raw))
      } else {
        None
      }
      let error = match status {
        1 if packet is None =>
          "此文件不是与当前合同版本匹配的 MoonBird 审查意见。"
        2 =>
          "文件超过 128 KiB，请选择符合大小限制的审查意见文件。"
        3 => "无法读取 UTF-8 JSON 文件，请重新选择。"
        _ => ""
      }
      (
        none,
        { ..model, legal: { ..state, reading_file: false, packet, error, }, },
      )
    }
    ClearFindings if state.operation is None =>
      (none, { ..model, legal: { ..state, packet: None, }, })
    RunExpert if state.form == Closed && !state.expert_running =>
      match legal_selected(state) {
        Some(review) if legal_findings_ready(state, review) => {
          let next = {
            ..state,
            expert_running: true,
            expert_request: state.expert_request + 1,
            expert_draft: None,
            error: "",
          }
          (legal_run_expert(emit, next, review), { ..model, legal: next, })
        }
        _ => (none, model)
      }
    ExpertReturned(generation, request, status, raw) if generation ==
      state.generation &&
      request == state.expert_request &&
      state.expert_running => {
      let payload = @json.parse(raw) catch { _ => Json::null() }
      let draft = dispatch_json_field(payload, "draft")
      let matches = legal_selected(state)
        .map(review => {
          legal_findings_ready(state, review) &&
          legal_review_id(review) == dispatch_json_text(payload, "review_id") &&
          dispatch_json_text(review, "source_sha256") ==
          dispatch_json_text(payload, "source_sha256")
        })
        .unwrap_or(false)
      let valid = status == 200 &&
        matches &&
        dispatch_json_text(draft, "contract") ==
        "moonbird.expert-service-result.v1" &&
        dispatch_json_text(draft, "reviewStatus") ==
        "professional-review-required"
      let error = if valid {
        ""
      } else {
        match status {
          401 | 403 => legal_read_error(status)
          409 => "合同版本已更新，请刷新后重试。"
          422 => "当前调用支持不超过 12,000 字节的合同原文。"
          429 => "MoonBird 正在处理另一项审查，请稍后重试。"
          503 => "尚未配置 MoonBird 法律服务。"
          _ =>
            "未能取得 MoonBird 审查草稿，请核对服务后重试。"
        }
      }
      (
        none,
        {
          ..model,
          legal: {
            ..state,
            expert_running: false,
            expert_draft: if valid {
              Some(draft)
            } else {
              None
            },
            error,
          },
        },
      )
    }
    Export if legal_editable(state) && !state.exporting =>
      match legal_selected(state) {
        Some(review) if legal_participant(state, review) => {
          let next = {
            ..state,
            export_request: state.export_request + 1,
            exporting: true,
            error: "",
            note: "",
          }
          (legal_export(emit, next), { ..model, legal: next, })
        }
        _ => (none, model)
      }
    Exported(generation, request, id, status, raw) if generation ==
      state.generation &&
      request == state.export_request &&
      id == state.selected &&
      state.exporting => {
      if status == 401 || status == 403 {
        return (none, legal_clear_sensitive(model, status))
      }
      let payload = @json.parse(raw) catch { _ => Json::null() }
      let file = legal_selected(state).bind(review => {
        if legal_participant(state, review) {
          legal_moonbird_review_file(review, payload)
        } else {
          None
        }
      })
      if status == 200 && file is Some(review_file) {
        let revision = dispatch_json_text(review_file, "revision")
        let filename = "moonbird-review-" +
          id +
          "-" +
          dispatch_url_encode(revision) +
          ".json"
        (
          @cmd.custom_cmd(_ => {
            plan_download(review_file.stringify(), filename, true)
          }),
          {
            ..model,
            legal: {
              ..state,
              exporting: false,
              note: "在 MoonBird 中选择「打开已保存审查」，然后选择下载的文件。",
            },
          },
        )
      } else {
        (
          none,
          {
            ..model,
            legal: {
              ..state,
              exporting: false,
              error: if status == 200 {
                "下载内容与当前合同版本不一致，请重新读取。"
              } else {
                legal_read_error(status)
              },
            },
          },
        )
      }
    }
    Submit => legal_submit(emit, model)
    Complete(id) => legal_complete(emit, model, id)
    Retry if !state.posting =>
      match state.operation {
        Some(command) => legal_start_command(emit, model, command)
        None => (none, model)
      }
    _ => (none, model)
  }
}
