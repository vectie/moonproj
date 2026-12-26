///|
fn concise(n : Double) -> String {
  if n >= 1.0e7 || (n > 0 && n < 0.01) {
    return n.to_string()
  }
  ((n * 100.0 + 0.5).to_int().to_double() / 100.0).to_string()
}

///|
fn price(c : @factory.Comparison) -> String {
  if c.accepted == 0 {
    "无合格件"
  } else if c.unit_cost() is Some(value) {
    "¥" + concise(value)
  } else {
    "成本待核"
  }
}

///|
fn decision_name(kind : String) -> String {
  match kind {
    "revise" => "修改"
    "pause" => "暂停"
    _ => "复核"
  }
}

///|
fn factory_plan(s : @factory.Study) -> @html.Html {
  div(
    class="sheet-history",
    [
      h2("研究计划"),
      p(
        "每个阶段先提交证据，独立复核后由负责人决定是否继续。日期、经费与人员待定。",
      ),
      ..s.template.milestones.map(m => {
        @html.details(class="sheet-review", [
          @html.summary(m.name),
          p(m.criteria),
          @html.ol(
            s.template.tasks
            .filter(t => t.milestone == m.id)
            .map(t => @html.li(t.name)),
          ),
          small("所需证据"),
          p(class="prose", m.evidence),
        ])
      }),
      small(
        "在公司工作台各自新建项目。在项目计划中展开「复用完整计划模板」，粘贴下载的 JSON 并预览。",
      ),
    ],
  )
}

///|
fn unmet(hold : String) -> String {
  match hold {
    "no_output" => "无合格件"
    "cost_unknown" => "成本待核"
    "targets_unknown" => "缺目标"
    "yield" => "良率"
    "first_pass" => "一次通过率"
    "elapsed" => "总用时"
    "operator" => "人工未减少"
    "adaptation" => "换型用时"
    "cost" => "成本"
    _ => hold
  }
}

///|
fn challenge_text(reason : String) -> String {
  // Preserve the original case identifier while localizing the metric names.
  let parts = reason.split(" · ").to_array()
  if parts is [id, metrics] {
    id.to_owned() +
    " · " +
    metrics
    .split(", ")
    .map(name => unmet(name.to_owned()))
    .to_array()
    .join("、")
  } else {
    unmet(reason)
  }
}

///|
fn comparison(r : @factory.Review) -> @html.Html {
  let tests = r.challenge()
  let rows = r.alternatives.map(c => {
    let holds = c.holds(r.targets)
    [
      c.id,
      "\{c.accepted}/\{c.units} · \{concise(100.0*c.accepted.to_double()/c.units.to_double())}%",
      price(c),
      if holds.is_empty() {
        "达标"
      } else {
        holds.map(unmet).join("、")
      },
      "\{concise(100.0*c.first_pass.to_double()/c.units.to_double())}%",
      "\{c.reworked} / \{c.held}",
      concise(c.human_s),
      concise(c.adaptation_s),
      concise(c.elapsed_s),
    ]
  })
  div([
    div(class="meta", [
      h2(r.run_id),
      small(
        r.product_id +
        " · " +
        r.revision +
        (match r.population {
          "bare" => " · 裸板"
          "populated" => " · 已装元件"
          _ => ""
        }),
      ),
    ]),
    p(
      (if r.selected == "" {
        "仿真未选出方案。"
      } else {
        "仿真选定 " + r.selected + "。"
      }) +
      "以下按整批成本和合格件数复核，金额为估算。",
    ),
    results_table(
      [
        "方案", "合格 / 计划", "每件成本", "未达目标", "一次通过率",
        "返工 / 隔离", "人工（秒）", "换型（秒）", "总用时（秒）",
      ],
      rows,
    ),
    if r.targets is Some(t) {
      small(
        "目标 · 每件 ≤ ¥\{t.max_cost_per_accepted_cny} · 良率 ≥ \{t.min_yield_pct}% · 一次通过率 ≥ \{t.min_first_pass_pct}% · 总用时 ≤ \{t.max_elapsed_s} 秒",
      )
    } else {
      small("报告未提供目标，不能判定达标。")
    },
    if !tests.is_empty() {
      @html.details(class="case", [
        @html.summary("T1 是否比简单方案节省人工？"),
        p(
          "在同批次满足目标后，与人工、专机和固定机械臂中各个有合格件与成本的方案对照。T1 须减少人工用时，且成本、良率、一次通过率和换型用时均不变差。",
        ),
        results_table(
          ["T1 方案", "仿真复核", "未通过的对照与指标"],
          tests.map(t => {
            let result = match t.status {
              "simulation_lead" => "本次仿真领先"
              "targets_unmet" => "未满足目标"
              "incomplete_baselines" => "缺少对照"
              _ => "优势未证实"
            }
            [
              t.case_id,
              result,
              if t.reasons.is_empty() {
                "—"
              } else {
                t.reasons.map(challenge_text).join(" / ")
              },
            ]
          }),
        ),
      ])
    } else {
      nothing
    },
    @html.details(class="case", [
      @html.summary("布局、腕部与失败工序"),
      results_table(
        ["平台", "方案", "布局", "腕部（mm）", "结果"],
        r.alternatives.map(c => {
          [
            c.platform,
            c.id,
            c.layout,
            if c.wrist_mm == 0.0 {
              "—"
            } else {
              concise(c.wrist_mm)
            },
            c.reason,
          ]
        }),
      ),
      if r.failures.is_empty() {
        p("本次没有返工或隔离记录。")
      } else {
        p(class="prose", r.failures.iter().take(100).to_array().join("\n"))
      },
      if r.failures.length() > 100 {
        small("仅显示前 100 组，完整事件请查看运行报告。")
      } else {
        nothing
      },
    ]),
  ])
}

///|
fn research_review(r : @factory.Review) -> @html.Html {
  let status = match r.demand {
    "review_needed" =>
      "用户线索达到复核门槛，仍需核实实际采用。"
    "insufficient" => "用户线索不足，需求尚未得到证实。"
    _ => "未提供近期用户记录，需求未知。"
  }
  div(class="sheet-history", [
    h2("产业证据"),
    p(r.question),
    strong(status),
    if r.counts is Some(counts) {
      p(
        "近 90 天 · 问题记录 \{counts.episodes}/3 · 独立组织 \{counts.organizations}/2 · 行为承诺 \{counts.signals}/1",
      )
    } else {
      nothing
    },
    @html.details(class="case", [
      @html.summary("来源（\{r.sources.length()}）、未知项与反例"),
      p(
        class="prose",
        if r.sources.is_empty() {
          "尚无来源。"
        } else {
          r.sources.join("\n")
        },
      ),
      small("未知项"),
      p(
        class="prose",
        if r.unknowns.is_empty() {
          "未列出"
        } else {
          r.unknowns.join("\n")
        },
      ),
      small("可推翻假设的证据"),
      p(
        class="prose",
        if r.falsifiers.is_empty() {
          "待补充"
        } else {
          r.falsifiers.join("\n")
        },
      ),
      small("报告 SHA-256 · " + r.digest),
    ]),
  ])
}

///|
fn follow_up(emit : @rabbita.Emit[Msg], lab : FactoryLab) -> @html.Html {
  let draft = lab.draft()
  let invalid = draft.next.trim().is_empty() || draft.next.length() > 2000
  div(class="sheet-history", [
    h2(lab.current().name + " · 下一步"),
    p(
      "仅保存本机复盘。导出的 JSON 供后续试验参考，不授权采购、投产或设备控制。",
    ),
    div(
      class="actions",
      [
        ..["review", "revise", "pause"].map(kind => {
          action(
            emit,
            decision_name(kind),
            Factory(Decide(kind)),
            if kind == draft.decision {
              "filter active"
            } else {
              "filter"
            },
          )
        }),
      ],
    ),
    textarea(
      rows=3,
      value=draft.next,
      attrs=@html.Attrs::build().aria_label("下一步试验"),
      placeholder="写下要验证的假设和停止条件",
      on_input=emit.map(s => Factory(Next(s))),
      "",
    ),
    if invalid {
      p("请填写下一步，最多 2000 字。")
    } else {
      nothing
    },
    div(class="actions", [
      button(
        type_="button",
        class="act primary",
        disabled=invalid || lab.history_error,
        on_click=emit(Factory(Save)),
        "保存本地复盘",
      ),
      button(
        type_="button",
        class="act secondary",
        disabled=invalid,
        on_click=emit(Factory(Export)),
        "导出后续试验",
      ),
    ]),
  ])
}

///|
fn factory_history(lab : FactoryLab) -> @html.Html {
  let entries = lab.history.filter(x => x.project == lab.study)
  if lab.history_error {
    return p(
      class="warning",
      "无法读取本机复盘。已停止写入，仍可导出试验。",
    )
  }
  if entries.is_empty() {
    return nothing
  }
  div(
    class="sheet-history",
    [
      h2("本机复盘 · \{entries.length()}"),
      p("重新打开同一份报告可继续编辑。"),
      ..entries.map(x => {
        @html.details(class="sheet-review", [
          @html.summary(
            x.run +
            " · " +
            x.product +
            " " +
            x.revision +
            " · " +
            decision_name(x.decision),
          ),
          p(x.selected + " · " + x.summary),
          p(class="prose", x.next),
          small(x.recorded + " · SHA-256 " + x.digest),
        ])
      }),
    ],
  )
}

///|
fn factory_view(emit : @rabbita.Emit[Msg], lab : FactoryLab) -> @html.Html {
  let study = lab.current()
  main_(class="factory", [
    div(class="filters", [
      div(
        class="row",
        [
          ..lab.studies.map(s => {
            action(
              emit,
              s.name,
              Factory(Select(s.id)),
              if s.id == lab.study {
                "filter active"
              } else {
                "filter"
              },
            )
          }),
        ],
      ),
      button(
        type_="button",
        class="act primary",
        disabled=lab.loading,
        on_click=emit(Factory(Choose)),
        "打开运行报告",
      ),
    ]),
    if lab.notice != "" {
      div(attrs=@html.Attrs::build().role("status"), class="warning", [
        span(lab.notice),
      ])
    } else {
      nothing
    },
    div(class="split single", [
      div(id="venture-detail", class="detail", [
        div(class="reading sheet", [
          div(class="meta", [
            small("Factory 01 · " + lab.study),
            small("仅仿真 · 未实测 · 未批准经费"),
          ]),
          h1(study.question),
          if lab.report is None {
            p(
              "打开 MoonLink 的 Factory 01 运行报告，对照人工、专机、固定机械臂与 T1 的合格件成本。原始报告仅在本页处理。",
            )
          } else {
            nothing
          },
          @html.details(class="report-input", [
            @html.summary("粘贴运行报告 JSON"),
            textarea(
              rows=4,
              value=lab.paste,
              attrs=@html.Attrs::build().aria_label("运行报告 JSON"),
              placeholder="moonsuite.factory.run.v1 · 最大 8 MB",
              on_input=emit.map(s => Factory(Input(s))),
              "",
            ),
            button(
              type_="button",
              class="act secondary",
              disabled=lab.paste.trim().is_empty() || lab.loading,
              on_click=emit(Factory(Check)),
              "核对报告",
            ),
          ]),
          if lab.report is Some(r) {
            section([comparison(r), research_review(r), follow_up(emit, lab)])
          } else {
            nothing
          },
          factory_history(lab),
          factory_plan(study),
        ]),
      ]),
    ]),
  ])
}
