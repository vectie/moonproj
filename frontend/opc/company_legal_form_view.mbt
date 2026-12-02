///|
fn legal_button(
  emit : @rabbita.Emit[Msg],
  action : LegalMsg,
  label : String,
  primary~ : Bool = false,
  disabled~ : Bool = false,
) -> @html.Html {
  button(
    type_="button",
    class=if primary {
      "button button-primary"
    } else {
      "button button-secondary"
    },
    disabled~,
    on_click=emit(LegalAction(action)),
    label,
  )
}

///|
fn legal_field(
  emit : @rabbita.Emit[Msg],
  state : LegalWorkspace,
  key : String,
  caption : String,
  maximum~ : Int32,
  kind~ : @html.InputType = Text,
  required~ : Bool = true,
) -> @html.Html {
  let id = "legal-" + key
  div(class="field") <| [
    label(for_=id, caption),
    input(
      id~,
      input_type=kind,
      required~,
      value=legal_draft(state, key),
      maxlength=maximum,
      attrs=@html.Attrs::build().disabled(state.operation is Some(_)),
      on_input=emit.map(value => LegalAction(Input(key, value))),
    ),
  ]
}

///|
fn legal_text_field(
  emit : @rabbita.Emit[Msg],
  state : LegalWorkspace,
  key : String,
  caption : String,
  required~ : Bool,
  maximum~ : Int32,
  rows~ : Int32,
) -> @html.Html {
  let id = "legal-" + key
  div(class="field legal-text-field") <| [
    label(for_=id, caption),
    @html.textarea(
      id~,
      value=legal_draft(state, key),
      required~,
      maxlength=maximum,
      disabled=state.operation is Some(_),
      rows~,
      on_input=emit.map(value => LegalAction(Input(key, value))),
      "",
    ),
  ]
}

///|
fn legal_contract_select(
  emit : @rabbita.Emit[Msg],
  state : LegalWorkspace,
) -> @html.Html {
  let selected = legal_draft(state, "contract_id")
  let options = state.contracts.map(item => {
    let id = dispatch_json_text(item, "contract_id")
    let name = dispatch_json_text(item, "contract_name")
    @html.option(value=id, selected=selected == id, name + " · " + id)
  })
  div(class="field legal-text-field") <| [
    label(for_="legal-contract", "公司合同"),
    @html.select(
      id="legal-contract",
      name="contract_id",
      required=true,
      disabled=state.operation is Some(_),
      on_change=emit.map(value => LegalAction(Input("contract_id", value))),
      [
        @html.option(value="", selected=selected.is_empty(), "选择合同"),
        ..options,
      ],
    ),
  ]
}

///|
fn legal_revision_fields(
  emit : @rabbita.Emit[Msg],
  state : LegalWorkspace,
) -> Array[@html.Html] {
  [
    legal_field(emit, state, "title", "审查标题", maximum=256),
    legal_field(emit, state, "revision", "合同版本", maximum=128),
    legal_text_field(
      emit,
      state,
      "source_text",
      "合同正文（UTF-8 文本，最多 64 KiB）",
      required=true,
      maximum=65536,
      rows=8,
    ),
  ]
}

///|
fn legal_form_body(
  emit : @rabbita.Emit[Msg],
  state : LegalWorkspace,
) -> Array[@html.Html] {
  match state.form {
    RequestReview =>
      [
        legal_contract_select(emit, state),
        legal_field(
          emit,
          state,
          "reviewer_id",
          "审查人账号标识",
          maximum=128,
        ),
        legal_field(
          emit,
          state,
          "approver_id",
          "审批人账号标识",
          maximum=128,
        ),
        ..legal_revision_fields(emit, state),
      ]
    Revise => legal_revision_fields(emit, state)
    Decision(approve) =>
      [
        legal_text_field(
          emit,
          state,
          "note",
          if approve {
            "审批说明（选填）"
          } else {
            "修改要求"
          },
          required=!approve,
          maximum=2000,
          rows=3,
        ),
      ]
    SignedEvidence =>
      [
        legal_field(
          emit,
          state,
          "signed_copy_ref",
          "已签署副本引用",
          maximum=512,
        ),
        legal_field(
          emit,
          state,
          "signature_receipt_ref",
          "签署凭证引用",
          maximum=512,
        ),
      ]
    Obligation(_) =>
      [
        legal_field(emit, state, "title", "义务", maximum=256),
        legal_field(
          emit,
          state,
          "owner_id",
          "责任人账号标识",
          maximum=128,
        ),
        legal_field(
          emit,
          state,
          "due_date",
          "到期日期",
          kind=Date,
          maximum=10,
        ),
      ]
    Closed => []
  }
}

///|
fn legal_form_view(
  emit : @rabbita.Emit[Msg],
  state : LegalWorkspace,
) -> @html.Html {
  let (title, detail, submit_label) = match state.form {
    RequestReview =>
      (
        "发起合同审查", "指定不同的审查人和审批人。使用各自的公司登录账号标识。",
        "发起审查",
      )
    Revise =>
      (
        "送审新版本", "新版本需要重新审查和审批。", "提交新版本",
      )
    Decision(true) =>
      (
        "审批当前版本", "审批记录适用于此合同版本。", "确认审批",
      )
    Decision(false) => ("退回修改", "", "确认退回")
    SignedEvidence =>
      (
        "登记签署凭证", "填写已签署副本与签署凭证的存档引用。",
        "登记已签署",
      )
    Obligation(id) if id.is_empty() =>
      ("登记履约义务", "", "确认义务")
    Obligation(_) => ("修改履约义务", "", "保存义务")
    Closed => return @html.nothing
  }
  let pending = state.operation is Some(_)
  let render_fields = state.form != RequestReview ||
    (state.contract_phase == "ready" && !state.contracts.is_empty())
  form(
    class="legal-form",
    attrs=@html.Attrs::build().aria_label(title),
    on_submit=emit(LegalAction(Submit)),
  ) <| [
    h3(title),
    if !detail.is_empty() {
      p(class="legal-muted", detail)
    } else {
      @html.nothing
    },
    if render_fields {
      div(class="form-grid", legal_form_body(emit, state))
    } else {
      match state.contract_phase {
        "loading" =>
          p(
            attrs=@html.Attrs::build().role("status"),
            "正在读取公司合同…",
          )
        "error" =>
          legal_button(emit, Refresh, "重新读取合同", disabled=pending)
        _ =>
          p(
            "当前公司没有可送审的正式合同。请先在公司合同台账登记。",
          )
      }
    },
    div(class="legal-actions") <| [
      if render_fields {
        button(
          type_="submit",
          class="button button-primary",
          disabled=!legal_ready_to_submit(state),
          submit_label,
        )
      } else {
        @html.nothing
      },
      legal_button(emit, Open(Closed), "取消", disabled=pending),
    ],
  ]
}
