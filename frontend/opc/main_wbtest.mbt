///|
test "basic OPC navigation is industry-neutral and complete" {
  let items = nav_items()
  assert_eq(items.length(), 21)
  assert_eq(page_path(Overview), "/")
  assert_eq(page_path(Evidence), "/evidence")
  assert_eq(page_path(Guide), "/guide")
  assert_eq(page_path(PolicyRadar), "/policy-radar")
  for item in items {
    assert_true(!page_title(item.page).contains("地产"))
    assert_true(!page_title(item.page).contains("项目全周期"))
  }
}

///|
test "decision-first navigation covers command execute delivery assurance and governance" {
  let items = nav_items()
  assert_true(
    items.any(fn(item) { item.group == "工作" && item.page == Overview }),
  )
  assert_true(
    items.any(fn(item) { item.group == "工作" && item.page == Fleet }),
  )
  assert_true(
    items.any(fn(item) {
      item.group == "演练" &&
      item.page == Delivery &&
      page_title(item.page) == "交付流程"
    }),
  )
  assert_true(
    items.any(fn(item) {
      item.group == "产品与计划" && item.page == Quality
    }),
  )
  assert_true(
    items.any(fn(item) { item.group == "演练" && item.page == Observe }),
  )
  assert_true(
    items.any(fn(item) { item.group == "演练" && item.page == Evidence }),
  )
  assert_true(
    items.any(fn(item) { item.group == "公司" && item.page == Guide }),
  )
}

///|
test "session-local delivery view states its non-PostgreSQL evidence boundary" {
  let notice = delivery_boundary_notice()
  assert_true(notice.contains("SESSION-LOCAL / NOT POSTGRESQL EVIDENCE"))
  assert_true(notice.contains("不写入 PostgreSQL"))
  assert_true(notice.contains("签名网关与持久化收据"))
}

///|
test "engineering names stay exact with Moon mode off" {
  let model = initial_model()
  assert_true(!model.moon_mode)
  assert_eq(page_path(MoonSuite), "/moon")
  assert_eq(quality_product_name(model, "moonproj"), "moonproj")
  assert_eq(
    quality_product_name({ ..model, moon_mode: true, }, "moonproj"),
    "moonproj",
  )
}

///|
test "release dashboard starts from one unknown nine-gate ledger" {
  let model = initial_model()
  assert_eq(model.engineering_gate_states.length(), 9)
  assert_true(
    model.engineering_gate_states.all(fn(state) { state == "unknown" }),
  )
  assert_eq(model.engineering_branch, "main")
  assert_eq(model.engineering_version, "0.1.0-preview.1")
  assert_eq(model.engineering_tag, "v0.1.0-preview.1")
  assert_eq(model.engineering_review, "needs_evidence")
}

///|
test "product in-gate starts unknown and remains separate from nine exit gates" {
  let model = initial_model()
  assert_eq(model.product_in_gate_decision, "unknown")
  assert_true(!model.product_in_gate_persisted)
  assert_eq(model.product_in_gate_current_behavior_cost, "")
  assert_eq(model.product_in_gate_review_by, "")
  assert_eq(model.engineering_gate_states.length(), 9)
  let refs = product_in_gate_refs("problem-1; problem-2; ; problem-3")
  assert_eq(refs.length(), 3)
}

///|
test "product in-gate response decoder preserves persisted portfolio marking" {
  let payload = @json.parse(
    "{\"product_in_gate\":{\"decision\":\"experiment\",\"primary_value\":\"solution\",\"problem_evidence\":[\"problem-1\",\"problem-2\"],\"persisted\":true}}",
  ) catch {
    _ => Json::null()
  }
  assert_eq(
    product_in_gate_response_text(payload, "decision", "unknown"),
    "experiment",
  )
  assert_eq(
    product_in_gate_response_refs(payload, "problem_evidence"),
    "problem-1; problem-2",
  )
  assert_true(product_in_gate_response_persisted(payload))
}

///|
#warnings("-alert_unstable")
test "product in-gate renders on Moon Suite but not on exit quality" {
  let model = {
    ..initial_model(),
    page: MoonSuite,
    moon_mode: true,
    product_in_gate_decision: "experiment",
    product_in_gate_owner: "owner-1",
    product_in_gate_persisted: true,
  }
  let moon_page = test_pure_component(
    model~,
    update=(_ : Msg, model) => model,
    view=(emit, model) => moon_suite_view(msg => emit(msg), model),
  )
  let moon_html = opc_render_cell(moon_page)
  assert_true(moon_html.contains("产品 In-Gate · 采用标记"))
  assert_true(moon_html.contains("PostgreSQL 已持久化"))
  assert_true(moon_html.contains("不是 G0，不改变出厂 G1-G9"))
  assert_true(moon_html.contains("当前做法与成本"))
  assert_true(moon_html.contains("复核日期"))
  let quality_model = { ..model, page: Quality, }
  let quality_page = test_pure_component(
    model=quality_model,
    update=(_ : Msg, model) => model,
    view=(emit, model) => quality_view(msg => emit(msg), model),
  )
  let quality_html = opc_render_cell(quality_page)
  assert_true(!quality_html.contains("产品 In-Gate · 采用标记"))
  assert_true(quality_html.contains("统一九 Gate 证据账本"))
}

///|
test "release projection reads gate states from the shared audit" {
  let payload = @json.parse(
    "{\"audit\":{\"gates\":[{\"id\":\"G1\",\"status\":\"pass\"},{\"id\":\"G2\",\"status\":\"blocked\"}]}}",
  ) catch {
    _ => Json::null()
  }
  let states = projection_gate_states(payload)
  assert_eq(states.length(), 9)
  assert_eq(states[0], "pass")
  assert_eq(states[1], "blocked")
  assert_eq(states[8], "unknown")
}

///|
test "blank workspace contains no fictional company data" {
  let model = initial_model()
  assert_eq(model.company_name, "")
  assert_true(!model.company_saved)
  assert_true(!model.market_saved)
  assert_true(!model.work_saved)
  assert_true(!model.commitment_saved)
  assert_false(model.ledger_ready)
}

///|
#warnings("-alert_unstable")
test "blank workspace shell is truthful and exposes navigation state" {
  let model = initial_model()
  let page = test_pure_component(model~, update=(_ : Msg, model) => model, view=(
    emit,
    model,
  ) => view(msg => emit(msg), model))
  let html = opc_render_cell(page)
  assert_true(html.contains("MoonProj"))
  assert_true(html.contains("产品"))
  assert_true(html.contains("任务编排"))
  assert_true(html.contains("演练与样例"))
  assert_true(html.contains("aria-current=\"page\""))
  assert_true(html.contains("main-content"))
  assert_false(html.contains("证据与授权边界"))
  assert_true(html.contains("aria-pressed=\"true\""))
  assert_true(html.contains("aria-expanded=\"false\""))
  assert_true(html.contains("aria-controls=\"primary-sidebar\""))
  assert_true(html.contains("tabindex=\"-1\""))
  assert_true(html.contains("src=\"./moonproj.svg\""))
  assert_true(!html.contains("14.2 月"))
  assert_true(!html.contains("Agent 在线 11/12"))
  assert_true(!html.contains("治理正常"))
}

///|
test "rehearsing approvals cannot alter the real company profile" {
  let base = { ..initial_model(), page: Commerce, commitment_saved: true, }
  let (_, next) = update(_ => none, SetupAuthority, base)
  assert_true(can_approve_commitment(next))
  assert_false(next.company_saved)
  let (_, real) = update(_ => none, Navigate(Company), next)
  assert_false(products_test_html(real).contains("空台账已启用"))
}

///|
test "finance uses a single setup per register and no simulated balance" {
  let html = products_test_html({ ..initial_model(), page: Finance, })
  assert_eq(guided_count(html, "class=\"system-setup\""), 6)
  assert_false(html.contains("可用现金"))
}

///|
test "commitment lifecycle keeps business stages distinct" {
  assert_eq(commitment_state(0), "草案")
  assert_eq(commitment_state(1), "已批准")
  assert_eq(commitment_state(2), "已签署")
  assert_eq(commitment_state(3), "已履约")
  assert_eq(commitment_state(4), "已结算")
  assert_eq(commitment_state(5), "已记录入账")
}

///|
test "delivery transitions require their preceding state" {
  let blank = initial_model()
  assert_true(!can_start_work(blank))
  assert_true(!can_submit_work(blank))
  assert_true(!can_accept_work(blank))
  assert_true(
    can_start_work({ ..blank, work_saved: true, workflow_ready: true, }),
  )
  assert_true(can_submit_work({ ..blank, work_stage: 1, }))
  assert_true(can_accept_work({ ..blank, work_stage: 2, }))
}

///|
test "commitment effects require authority delivery treasury and ledger" {
  let blank = initial_model()
  assert_true(!can_approve_commitment(blank))
  assert_true(
    can_approve_commitment({
      ..blank,
      commitment_saved: true,
      authority_ready: true,
    }),
  )
  assert_true(
    can_sign_commitment({ ..blank, commitment_stage: 1, company_saved: true, }),
  )
  assert_true(
    can_complete_commitment({ ..blank, commitment_stage: 2, work_stage: 3, }),
  )
  assert_true(
    can_settle_commitment({
      ..blank,
      commitment_stage: 3,
      treasury_ready: true,
    }),
  )
  assert_true(
    can_recognize_commitment({
      ..blank,
      commitment_stage: 4,
      ledger_ready: true,
    }),
  )
}

///|
test "formal task goal flow follows durable task stages" {
  let blank = initial_model()
  assert_eq(dispatch_goal_stage(blank), 1)
  assert_eq(
    dispatch_goal_stage({ ..blank, dispatch_task_stage: "pending", }),
    2,
  )
  assert_eq(
    dispatch_goal_stage({ ..blank, dispatch_task_stage: "in_progress", }),
    3,
  )
  assert_eq(
    dispatch_goal_stage({ ..blank, dispatch_task_stage: "submitted", }),
    4,
  )
  assert_eq(
    dispatch_goal_stage({ ..blank, dispatch_task_stage: "accepted", }),
    5,
  )
}

///|
#warnings("-alert_unstable")
test "formal task flow renders one next action denial and receipt boundary" {
  let model = { ..initial_model(), page: Dispatch, }
  let page = test_pure_component(model~, update=(_ : Msg, model) => model, view=(
    emit,
    model,
  ) => dispatch_goal_flow(msg => emit(msg), model))
  let html = opc_render_cell(page)
  assert_true(html.contains("交付一个可验收的正式任务"))
  assert_true(html.contains("创建正式任务"))
  assert_true(html.contains("下一步"))
}

///|
test "accepted task can open a clean next task draft" {
  let completed = {
    ..initial_model(),
    dispatch_task_id: "task-completed",
    dispatch_task_report_id: "report-completed",
    dispatch_task_stage: "accepted",
    dispatch_task_title: "Previous result",
    dispatch_task_acceptance: "Previous acceptance",
    dispatch_task_evidence_id: "previous-result.pdf",
    dispatch_task_event_id: "previous-event",
    dispatch_task_audit_id: "previous-audit",
    dispatch_task_project_id: "my-product",
    dispatch_task_owner_id: "owner",
  }
  let (_, next) = update(_ => none, OpenDispatchTaskForm, completed)
  assert_true(next.dispatch_task_form_open)
  assert_eq(next.dispatch_task_id, completed.dispatch_task_id)
  assert_eq(next.dispatch_task_report_id, completed.dispatch_task_report_id)
  assert_eq(next.dispatch_task_stage, "accepted")
  assert_eq(next.dispatch_task_title, completed.dispatch_task_title)
  assert_eq(next.dispatch_task_acceptance, completed.dispatch_task_acceptance)
  assert_eq(next.dispatch_task_evidence_id, completed.dispatch_task_evidence_id)
  assert_eq(next.dispatch_task_event_id, completed.dispatch_task_event_id)
  assert_eq(next.dispatch_task_audit_id, completed.dispatch_task_audit_id)
  assert_eq(next.dispatch_task_project_id, "my-product")
  assert_eq(next.dispatch_task_owner_id, "owner")
  assert_eq(dispatch_active_draft(next).unwrap().title, "")
  assert_eq(dispatch_active_draft(next).unwrap().product_id, "")
  assert_eq(dispatch_active_draft(next).unwrap().project_id, "")
  let (_, draft) = update(
    _ => none,
    DraftAction(Input("title", "New result")),
    next,
  )
  let (_, reopened) = update(_ => none, OpenDispatchTaskForm, draft)
  assert_eq(reopened.dispatch_drafts[0].title, "New result")
  assert_eq(reopened.dispatch_drafts.length(), 2)
  for stage in ["pending", "in_progress", "submitted"] {
    let active = { ..completed, dispatch_task_stage: stage, }
    let (_, retained) = update(_ => none, OpenDispatchTaskForm, active)
    assert_eq(retained.dispatch_task_id, "task-completed")
    assert_eq(retained.dispatch_task_stage, stage)
    assert_true(retained.dispatch_task_form_open)
  }
}

///|
test "every app shares one desktop and keeps practice behind one disclosure" {
  let base = workspace_test_model()
  for item in nav_items() {
    let token = page_route_token(item.page)
    assert_eq(page_route_parse(token), Some(item.page))
    let html = products_test_html({ ..base, page: item.page, mobile_nav: true, })
    assert_eq(html.split("class=\"job-dock\"").count(), 2)
    assert_eq(html.split("id=\"main-content\"").count(), 2)
    assert_true(html.contains("data-dock-job=\"work-1\""))
    assert_eq(
      html.contains("class=\"practice-notice\""),
      item.group == "演练",
    )
    assert_eq(
      html.contains("data-app-page=\"" + token + "\""),
      item.page != Workspace,
    )
    assert_false(html.contains("legacy-shell"))
  }
}

///|
test "return to a running job through Dock or reach a company sheet from another app" {
  let base = workspace_test_model()
  let (_, job) = update(_ => none, WorkspaceAction(Focus("work-1")), base)
  let (_, away) = update(_ => none, Navigate(Guide), {
    ..job,
    mobile_nav: true,
  })
  assert_false(away.mobile_nav)
  assert_eq(away.workspace.job, "work-1")
  let (_, back) = update(_ => none, WorkspaceAction(Focus("work-1")), away)
  assert_eq(back.page, Workspace)
  assert_eq(back.workspace.job, "work-1")
  assert_eq(back.workspace.pane, "materials")
  let (_, sheet) = update(_ => none, WorkspaceAction(Tab("org")), away)
  assert_eq(sheet.page, Workspace)
  assert_eq(sheet.workspace.tab, "org")
}

///|
test "restoring a failed task never offers a new task or leaves a loading indicator" {
  for page in [Dispatch, Workspace] {
    let base = workspace_test_model()
    let (_, opened) = update(_ => none, WorkspaceAction(Focus("work-1")), base)
    let (_, failed) = update(
      _ => none,
      DispatchTaskCommandFailed(
        "work-1",
        opened.dispatch_task_selection,
        "读取任务",
        "HTTP 503",
      ),
      { ..opened, page, },
    )
    let html = products_test_html(failed)
    assert_eq(guided_count(html, "HTTP 503"), 1)
    assert_eq(guided_count(html, "重新读取任务"), 1)
    assert_false(html.contains("正在读取工作与交付…"))
    assert_false(html.contains("从产品创建正式任务"))
    let (_, retry) = update(
      _ => none,
      RefreshDispatchTask("work-1", failed.dispatch_task_selection),
      failed,
    )
    assert_eq(retry.dispatch_task_pending_action, "load")
  }
}
