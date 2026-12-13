///|
fn legal_status(review : Json) -> @html.Html {
  let (caption, tone) = match legal_stage(review) {
    "in_review" => ("待审查", "muted")
    "decision_pending" => ("待审批", "warning")
    "changes_requested" => ("待修改", "warning")
    "approved" => ("已批准，待登记签署", "accent")
    "signed" => ("已登记签署", "accent")
    _ => ("状态未知", "muted")
  }
  status_badge(caption, tone~)
}

///|
fn legal_review_list(
  emit : @rabbita.Emit[Msg],
  state : LegalWorkspace,
) -> @html.Html {
  section(
    class="section-block legal-list",
    attrs=@html.Attrs::build().aria_label("合同审查"),
  ) <| [
    h2("合同审查"),
    ul(
      state.reviews.map(review => {
        let id = legal_review_id(review)
        li <| [
          button(
            type_="button",
            class="legal-list-row",
            disabled=state.operation is Some(_),
            attrs=@html.Attrs::build().aria_pressed(
              if state.selected == id {
                "true"
              } else {
                "false"
              },
            ),
            on_click=emit(LegalAction(Select(id))),
          ) <| [
            span <| [
              strong(dispatch_json_text(review, "title")),
              small(
                class="legal-muted",
                dispatch_json_text(review, "contract_id") +
                " · " +
                dispatch_json_text(review, "revision"),
              ),
            ],
            legal_status(review),
          ],
        ]
      }),
    ),
    if !state.next_cursor.is_empty() {
      legal_button(
        emit,
        LoadMore,
        if state.loading_more {
          "正在读取…"
        } else {
          "读取更多"
        },
        disabled=!legal_editable(state) ||
          state.form != Closed ||
          state.packet is Some(_),
      )
    } else {
      @html.nothing
    },
  ]
}

///|
fn legal_record_field(caption : String, value : String) -> @html.Html {
  div <| [
    @html.dt(caption),
    @html.dd(value),
  ]
}

///|
fn legal_review_metadata(state : LegalWorkspace, review : Json) -> @html.Html {
  @html.dl(class="legal-record") <| [
    legal_record_field(
      "合同编号",
      dispatch_json_text(review, "contract_id"),
    ),
    legal_record_field("合同版本", dispatch_json_text(review, "revision")),
    if legal_participant(state, review) {
      legal_record_field("审查人", dispatch_json_text(review, "reviewer_id"))
    } else {
      @html.nothing
    },
    if legal_participant(state, review) {
      legal_record_field("审批人", dispatch_json_text(review, "approver_id"))
    } else {
      @html.nothing
    },
  ]
}

///|
fn legal_findings_view(items : Array[Json]) -> @html.Html {
  if items.is_empty() {
    return p("审查完成，未报告需处理的问题。")
  }
  ul(
    class="legal-findings",
    items.map(item => {
      let playbook = dispatch_json_text(item, "playbook_ref")
      li <| [
        strong(dispatch_json_text(item, "clause")),
        @html.blockquote(
          class="legal-muted",
          dispatch_json_text(item, "excerpt"),
        ),
        p(dispatch_json_text(item, "recommendation")),
        if !playbook.is_empty() {
          small(class="legal-muted", "审查规则 · " + playbook)
        } else {
          @html.nothing
        },
      ]
    }),
  )
}

///|
fn legal_import_confirmation(
  emit : @rabbita.Emit[Msg],
  state : LegalWorkspace,
  packet : Json,
) -> @html.Html {
  div(class="legal-form") <| [
    h3("核对即将提交的审查意见"),
    legal_findings_view(legal_array(packet, "findings")),
    div(class="legal-actions") <| [
      legal_button(
        emit,
        Submit,
        "提交审查结论",
        primary=true,
        disabled=!legal_ready_to_submit(state),
      ),
      legal_button(
        emit,
        ClearFindings,
        "取消导入",
        disabled=state.operation is Some(_),
      ),
    ],
  ]
}

///|
fn legal_stage_actions(
  emit : @rabbita.Emit[Msg],
  state : LegalWorkspace,
  review : Json,
) -> @html.Html {
  let buttons : Array[@html.Html] = []
  let stage = legal_stage(review)
  let disabled = !legal_editable(state)
  if legal_participant(state, review) {
    buttons.push(
      legal_button(
        emit,
        Export,
        if state.exporting {
          "正在准备下载…"
        } else {
          "下载 MoonBird 审查包"
        },
        disabled=disabled || state.exporting,
      ),
    )
  }
  if legal_actor_is(state, review, "reviewer_id") && stage == "in_review" {
    buttons.push(
      legal_button(
        emit,
        RunExpert,
        if state.expert_running {
          "MoonBird 正在审查…"
        } else {
          "调用 MoonBird 审查"
        },
        disabled=disabled || state.expert_running,
      ),
    )
    buttons.push(
      legal_button(
        emit,
        ChooseFindings,
        if state.reading_file {
          "正在读取文件…"
        } else {
          "导入 MoonBird 审查意见"
        },
        primary=true,
        disabled=disabled || state.reading_file,
      ),
    )
  }
  if legal_actor_is(state, review, "approver_id") {
    if stage == "decision_pending" {
      buttons.push(
        legal_button(
          emit,
          Open(Decision(true)),
          "审批当前版本",
          primary=true,
          disabled~,
        ),
      )
      buttons.push(
        legal_button(emit, Open(Decision(false)), "退回修改", disabled~),
      )
    } else if stage == "approved" {
      buttons.push(
        legal_button(
          emit,
          Open(SignedEvidence),
          "登记签署凭证",
          primary=true,
          disabled~,
        ),
      )
    }
  }
  if legal_actor_is(state, review, "requested_by") && stage != "signed" {
    buttons.push(
      legal_button(
        emit,
        Open(Revise),
        "送审新版本",
        primary=stage == "changes_requested",
        disabled~,
      ),
    )
  }
  if buttons.is_empty() {
    @html.nothing
  } else {
    div(class="legal-actions", buttons)
  }
}

///|
fn legal_expert_draft_view(draft : Json) -> @html.Html {
  section(class="legal-record-section") <| [
    h3("MoonBird 草稿 · 待专业复核"),
    ul(
      class="legal-findings",
      legal_array(draft, "findings").map(finding => {
        li([
          p(dispatch_json_text(finding, "statement")),
          details([
            summary("核对出处"),
            ul(
              legal_array(finding, "citations").map(citation => {
                let title = dispatch_json_text(citation, "title")
                let locator = dispatch_json_text(citation, "locator")
                let caption = if title.is_empty() {
                  locator
                } else {
                  title + " · " + locator
                }
                let url = dispatch_json_text(citation, "url")
                li([
                  if url.has_prefix("https://") {
                    @html.a(href=url, caption)
                  } else {
                    strong(caption)
                  },
                  @html.blockquote(dispatch_json_text(citation, "quote")),
                ])
              }),
            ),
          ]),
        ])
      }),
    ),
    details([
      summary("待核事项"),
      ul(
        legal_array(draft, "gaps").filter_map(gap => {
          if gap is String(text) {
            Some(li(text))
          } else {
            None
          }
        }),
      ),
    ]),
  ]
}

///|
fn legal_obligation_view(
  emit : @rabbita.Emit[Msg],
  state : LegalWorkspace,
  review : Json,
  item : Json,
) -> @html.Html {
  let id = dispatch_json_text(item, "obligation_id")
  let open = dispatch_json_text(item, "state") == "open"
  li <| [
    div(class="legal-obligation-copy") <| [
      strong(dispatch_json_text(item, "title")),
      p(
        class="legal-muted",
        dispatch_json_text(item, "owner_id") +
        " · 到期 " +
        dispatch_json_text(item, "due_date"),
      ),
    ],
    div(class="legal-actions") <| [
      status_badge(if open { "待履行" } else { "已记录完成" }),
      if state.form == Closed &&
        open &&
        legal_actor_is(state, review, "approver_id") {
        legal_button(
          emit,
          Open(Obligation(id)),
          "修改义务",
          disabled=!legal_editable(state),
        )
      } else {
        @html.nothing
      },
      if state.form == Closed && legal_can_complete(state, review, item) {
        legal_button(emit, Complete(id), "标记完成")
      } else {
        @html.nothing
      },
    ],
  ]
}

///|
fn legal_obligations_view(
  emit : @rabbita.Emit[Msg],
  state : LegalWorkspace,
  review : Json,
) -> @html.Html {
  let obligations = legal_array(review, "obligations")
  section(class="legal-record-section") <| [
    header(class="legal-section-title") <| [
      h3("履约义务"),
      if legal_actor_is(state, review, "approver_id") && state.form == Closed {
        legal_button(
          emit,
          Open(Obligation("")),
          "登记义务",
          primary=true,
          disabled=!legal_editable(state),
        )
      } else {
        @html.nothing
      },
    ],
    if obligations.is_empty() {
      p(class="legal-muted", "暂无已确认的履约义务。")
    } else {
      ul(
        class="legal-obligations",
        obligations.map(item => legal_obligation_view(emit, state, review, item)),
      )
    },
  ]
}

///|
fn legal_review_view(
  emit : @rabbita.Emit[Msg],
  state : LegalWorkspace,
  review : Json,
) -> @html.Html {
  let stage = legal_stage(review)
  let note = dispatch_json_text(review, "decision_note")
  let findings = legal_array(review, "findings")
  section(class="section-block legal-detail") <| [
    header(class="legal-section-title") <| [
      h2(dispatch_json_text(review, "title")),
      legal_status(review),
    ],
    legal_review_metadata(state, review),
    if !note.is_empty() && legal_participant(state, review) {
      div(class="legal-record-section") <| [
        h3("审批记录"),
        p(note),
      ]
    } else {
      @html.nothing
    },
    if legal_participant(state, review) && stage != "in_review" {
      details(class="legal-record-section", open=stage == "decision_pending") <| [
        summary("审查意见"),
        legal_findings_view(findings),
      ]
    } else {
      @html.nothing
    },
    if stage == "signed" && legal_participant(state, review) {
      details(class="legal-record-section") <| [
        summary("签署凭证"),
        @html.dl(class="legal-record") <| [
          legal_record_field(
            "已签署副本",
            dispatch_json_text(review, "signed_copy_ref"),
          ),
          legal_record_field(
            "签署凭证",
            dispatch_json_text(review, "signature_receipt_ref"),
          ),
        ],
      ]
    } else {
      @html.nothing
    },
    if state.form == Closed && state.packet is None {
      legal_stage_actions(emit, state, review)
    } else {
      @html.nothing
    },
    if stage == "in_review" &&
      legal_actor_is(state, review, "reviewer_id") &&
      state.expert_draft is Some(draft) {
      legal_expert_draft_view(draft)
    } else {
      @html.nothing
    },
    if state.packet is Some(packet) {
      legal_import_confirmation(emit, state, packet)
    } else if state.form != RequestReview {
      legal_form_view(emit, state)
    } else {
      @html.nothing
    },
    if stage == "signed" {
      legal_obligations_view(emit, state, review)
    } else {
      @html.nothing
    },
  ]
}

///|
fn legal_page_status(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  let state = model.legal
  if state.actor.is_empty() {
    if ["idle", "loading"].contains(model.company_setup.session_state) {
      p(
        attrs=@html.Attrs::build().role("status"),
        "正在读取公司会话…",
      )
    } else {
      div(class="legal-alert") <| [
        p(
          attrs=@html.Attrs::build().role("alert"),
          "需要有效的公司会话才能读取法务记录。",
        ),
        legal_button(emit, Refresh, "重新连接公司会话"),
      ]
    }
  } else if ["loading", "session"].contains(state.phase) {
    p(attrs=@html.Attrs::build().role("status"), "正在读取法务记录…")
  } else if state.posting {
    p(attrs=@html.Attrs::build().role("status"), "正在保存法务记录…")
  } else if !state.error.is_empty() {
    div(class="legal-alert") <| [
      p(attrs=@html.Attrs::build().role("alert"), state.error),
      if state.operation is Some(_) {
        legal_button(emit, Retry, "重试原请求", primary=true)
      } else if ["error", "stale", "unauthorized"].contains(state.phase) {
        legal_button(emit, Refresh, "重新读取法务记录")
      } else {
        @html.nothing
      },
    ]
  } else if !state.note.is_empty() {
    p(attrs=@html.Attrs::build().role("status"), state.note)
  } else {
    @html.nothing
  }
}

///|
fn legal_view(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  let state = model.legal
  section(class="page company-legal") <| [
    div(
      class="legal-page-back",
      secondary_button(emit, Navigate(Company), "返回公司域"),
    ),
    header(class="legal-section-title legal-page-heading") <| [
      h1("法务"),
      div(class="legal-actions") <| [
        if state.form == Closed &&
          state.phase == "ready" &&
          state.operation is None {
          legal_button(emit, Refresh, "刷新法务记录")
        } else {
          @html.nothing
        },
        if state.form == Closed && legal_form_allowed(state, RequestReview) {
          legal_button(
            emit,
            Open(RequestReview),
            "发起合同审查",
            primary=true,
          )
        } else {
          @html.nothing
        },
      ],
    ],
    legal_page_status(emit, model),
    if state.form == RequestReview {
      section(class="section-block legal-detail", legal_form_view(emit, state))
    } else if !state.reviews.is_empty() {
      div(class="legal-workspace") <| [
        legal_review_list(emit, state),
        if legal_selected(state) is Some(review) {
          legal_review_view(emit, state, review)
        } else {
          @html.nothing
        },
      ]
    } else if state.phase == "ready" {
      div(class="empty-panel") <| [
        strong("暂无合同审查记录"),
        if state.company_id.is_empty() {
          secondary_button(emit, Navigate(Company), "前往公司档案")
        } else {
          @html.nothing
        },
      ]
    } else {
      @html.nothing
    },
  ]
}
