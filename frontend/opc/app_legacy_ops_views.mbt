///|
fn market_form(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  form(
    class="inline-form",
    attrs=@html.Attrs::build().aria_label("登记客户机会"),
  ) <| [
    div(class="form-heading") <| [
      div <| [
        h3("登记客户机会"),
        p("先记录买方与问题，不把兴趣误当作收入。"),
      ],
      status_badge("未成交", tone="warning"),
    ],
    div(class="form-grid") <| [
      div(class="field") <| [
        label(
          attrs=@html.Attrs::build().for_("market-party"),
          "客户或买方",
        ),
        input(
          input_type=Text,
          attrs=@html.Attrs::build().id("market-party").required(true),
          value=model.market_party,
          placeholder="组织或个人",
          on_input=emit.map(value => InputMarketParty(value)),
        ),
      ],
      div(class="field") <| [
        label(
          attrs=@html.Attrs::build().for_("market-problem"),
          "需要验证的问题",
        ),
        input(
          input_type=Text,
          attrs=@html.Attrs::build().id("market-problem").required(true),
          value=model.market_problem,
          placeholder="客户愿意为什么结果付费？",
          on_input=emit.map(value => InputMarketProblem(value)),
        ),
      ],
    ],
    div(class="form-actions") <| [
      primary_button(emit, SaveMarket, "保存机会"),
    ],
  ]
}

///|
fn market_view(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  section(class="page") <| [
    page_intro(
      Market,
      if model.market_form_open {
        @html.nothing
      } else {
        primary_button(
          emit,
          OpenMarketForm,
          if model.market_saved {
            "编辑机会"
          } else {
            "登记客户机会"
          },
        )
      },
    ),
    if model.market_form_open {
      market_form(emit, model)
    } else {
      @html.nothing
    },
    div(class="system-grid") <| [
      system_setup(
        emit,
        "报价、定价与续购",
        "把已验证问题封装为可比较的报价、价值度量和下一次购买条件。",
        model.offer_register_ready,
        SetupOfferRegister,
      ),
    ],
    section(class="section-block") <| [
      div(class="section-heading") <| [
        div <| [
          h2("客户机会"),
          p(
            "从明确买方和付费问题开始，而不是从功能清单开始。",
          ),
        ],
        status_badge(
          if model.market_saved {
            "1 条界面记录"
          } else {
            "空白"
          },
          tone="muted",
        ),
      ],
      if model.market_saved {
        div(class="table-scroll") <| [
          table(class="data-table") <| [
            thead <| [
              tr <| [
                th("客户或买方"),
                th("待验证问题"),
                th("商业状态"),
                th("下一步"),
              ],
            ],
            tbody <| [
              tr <| [
                td(model.market_party),
                td(model.market_problem),
                td <| [
                  status_badge("待验证", tone="warning"),
                ],
                td("定义付费试用与接受标准"),
              ],
            ],
          ],
        ]
      } else {
        p("还没有客户机会。")
      },
    ],
    div(class="two-column") <| [
      section(class="section-block") <| [
        div(class="section-heading") <| [
          div <| [
            h2("标准报价"),
            p("输入、输出、边界和接受标准。"),
          ],
        ],
        if model.offer_register_ready {
          div(class="empty-panel is-ready") <| [
            strong("报价台账已启用"),
            p(
              "尚无报价记录；客户问题、价格、边界和接受标准必须来自真实交易。",
            ),
          ]
        } else {
          div(class="empty-panel") <| [
            strong("尚未定义报价"),
            p("验证客户问题后，再把可重复交付封装为报价。"),
          ]
        },
      ],
      section(class="section-block") <| [
        div(class="section-heading") <| [
          div <| [
            h2("客户成功"),
            p("激活、价值实现、续购和流失原因。"),
          ],
        ],
        div(class="empty-panel") <| [
          strong("尚无客户使用证据"),
          p("这里不使用访问量或线索数替代真实价值。"),
        ],
      ],
    ],
  ]
}

///|
fn work_form(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  form(
    class="inline-form",
    attrs=@html.Attrs::build().aria_label("创建工作项"),
  ) <| [
    div(class="form-heading") <| [
      div <| [
        h3("创建可验收工作"),
        p("每项工作都必须说明完成后如何被检查。"),
      ],
      status_badge("不自动执行", tone="muted"),
    ],
    div(class="form-grid") <| [
      div(class="field") <| [
        label(attrs=@html.Attrs::build().for_("work-title"), "工作名称"),
        input(
          input_type=Text,
          attrs=@html.Attrs::build().id("work-title").required(true),
          value=model.work_title,
          placeholder="需要完成的结果",
          on_input=emit.map(value => InputWorkTitle(value)),
        ),
      ],
      div(class="field") <| [
        label(
          attrs=@html.Attrs::build().for_("work-acceptance"),
          "验收标准",
        ),
        input(
          input_type=Text,
          attrs=@html.Attrs::build().id("work-acceptance").required(true),
          value=model.work_acceptance,
          placeholder="如何判断结果可以接受？",
          on_input=emit.map(value => InputWorkAcceptance(value)),
        ),
      ],
    ],
    div(class="form-actions") <| [
      primary_button(emit, SaveWork, "保存工作项"),
    ],
  ]
}

///|
fn lane(title : String, count : Int32, content : @html.Html) -> @html.Html {
  article(class="work-lane") <| [
    div(class="lane-heading") <| [
      strong(title),
      span(count.to_string()),
    ],
    content,
  ]
}

///|
fn work_card(model : Model, state : String, action : @html.Html) -> @html.Html {
  article(class="work-card") <| [
    strong(model.work_title),
    p(model.work_acceptance),
    div(class="work-meta") <| [
      span("负责人未指定"),
      status_badge(state, tone="muted"),
    ],
    action,
  ]
}

///|
fn delivery_boundary_notice() -> String {
  "SESSION-LOCAL / NOT POSTGRESQL EVIDENCE：此看板只演练定义 → 执行 → 提交 → 具名接受的界面状态，不写入 PostgreSQL，不构成正式交付、审计或结算证据。正式任务仍须通过任务编排的签名网关与持久化收据。"
}

///|
fn delivery_view(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  section(class="page") <| [
    page_intro(Delivery, primary_button(emit, OpenWorkForm, "创建工作项")),
    details(class="journey-details") <| [
      summary("演练范围与正式交付入口"),
      p(delivery_boundary_notice()),
    ],
    if model.work_form_open {
      work_form(emit, model)
    } else {
      @html.nothing
    },
    div(class="system-grid") <| [
      system_setup(
        emit,
        "工作流与独立验收",
        "定义执行、提交、接受、变更与返工的分离状态。",
        model.workflow_ready,
        SetupWorkflow,
      ),
      system_setup(
        emit,
        "容量与负责人关注",
        "预算审批、例外、返工、救火和上下文恢复所消耗的负责人时间。",
        model.attention_ready,
        SetupAttention,
      ),
    ],
    section(class="section-block") <| [
      div(class="section-heading") <| [
        div <| [
          h2("交付流"),
          p("执行者不能单独批准自己的重要结果。"),
        ],
        status_badge("按例外管理", tone="accent"),
      ],
      div(class="work-board") <| [
        lane(
          "待定义",
          if model.work_saved && model.work_stage == 0 {
            1
          } else {
            0
          },
          if model.work_saved && model.work_stage == 0 {
            work_card(
              model,
              "待计划",
              secondary_button(emit, StartWork, "开始执行"),
            )
          } else {
            div(class="lane-empty", "没有工作项")
          },
        ),
        lane(
          "进行中",
          if model.work_saved && model.work_stage == 1 {
            1
          } else {
            0
          },
          if model.work_saved && model.work_stage == 1 {
            work_card(
              model,
              "进行中",
              secondary_button(emit, SubmitWork, "提交验收"),
            )
          } else {
            div(class="lane-empty", "没有进行中的工作")
          },
        ),
        lane(
          "待验收",
          if model.work_saved && model.work_stage == 2 {
            1
          } else {
            0
          },
          if model.work_saved && model.work_stage == 2 {
            work_card(
              model,
              "待验收",
              primary_button(emit, AcceptWork, "接受结果"),
            )
          } else {
            div(class="lane-empty", "没有等待验收的结果")
          },
        ),
        lane(
          "已接受",
          if model.work_saved && model.work_stage == 3 {
            1
          } else {
            0
          },
          if model.work_saved && model.work_stage == 3 {
            work_card(
              model,
              "已接受",
              status_badge("等待结算与入账", tone="accent"),
            )
          } else {
            div(class="lane-empty", "没有已接受的交付")
          },
        ),
      ],
    ],
    div(class="two-column") <| [
      section(class="section-block") <| [
        div(class="section-heading") <| [
          div <| [
            h2("质量边界"),
            p("接受、返工和缺陷分别记录。"),
          ],
        ],
        ul(class="plain-list") <| [
          li <| [
            strong("输入"),
            span("来源与版本必须明确"),
          ],
          li <| [
            strong("输出"),
            span("产物和证据必须可定位"),
          ],
          li <| [
            strong("验收"),
            span("由独立角色或规则检查"),
          ],
          li <| [
            strong("变化"),
            span("范围变化必须重新定价或批准"),
          ],
        ],
      ],
      section(class="section-block") <| [
        div(class="section-heading") <| [
          div <| [
            h2("创始人容量"),
            p("关注必须像现金一样被预算。"),
          ],
        ],
        div(
          class=if model.attention_ready {
            "empty-panel is-ready"
          } else {
            "empty-panel"
          },
        ) <| [
          strong(
            if model.attention_ready {
              "关注预算台账已启用"
            } else {
              "尚未记录干预时间"
            },
          ),
          p(
            "开始运行后记录审批、例外、返工和上下文重建时间。",
          ),
        ],
      ],
    ],
  ]
}
