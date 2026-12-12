///|
// Only the confirmed goal can release its child. Use one stable identity across
// recovery, and never dispatch a model as a consequence of saving a brief.
fn founder_delegate(
  emit : @rabbita.Emit[Msg],
  model : Model,
  goal : DispatchDraft,
) -> (Cmd, Model) {
  let id = "work-" + goal.id
  if dispatch_draft_by_id(model, id) is Some(_) {
    return (dispatch_persist_drafts(emit, model, ""), model)
  }
  let child = {
    ..goal,
    id,
    task_id: "WORK-" + goal.task_id,
    idempotency_key: "work-" + goal.idempotency_key,
    task_type: Some("task"),
    parent_task_id: Some(goal.task_id),
    delegate: None,
    delivery_mode: Some("coordinated"),
    source_reference: Some(
      goal.source_reference.unwrap_or("moonproj:objective:" + goal.task_id),
    ),
    observed_problem: Some(goal.observed_problem.unwrap_or(goal.title)),
    offer_draft: None,
    attempted: false,
    recovery_required: false,
    state: "editing",
    note: "目标已保存，继续委派这项工作。",
  }
  let next = dispatch_replace_draft(model, child)
  if !model.dispatch_task_form_open ||
    model.dispatch_draft_id != goal.id ||
    model.page != Objectives {
    return (
      dispatch_persist_drafts(emit, next, ""),
      { ..next, notice: "目标已保存，请在草稿中继续委派。", },
    )
  }
  dispatch_draft_update(emit, Create, { ..next, dispatch_draft_id: id, })
}

///|
fn founder_next_round(
  emit : @rabbita.Emit[Msg],
  model : Model,
  report : String,
  index : Int32,
) -> (Cmd, Model) {
  let records = packet_reports(model).filter(r => {
    products_text(r, "reportGuid") == report
  })
  guard records is [record] &&
    packet_files(record).get(index) is Some(primary) &&
    !packet_accepted_id(model).is_empty() &&
    !model.dispatch_task_actor_id.is_empty() &&
    model.dispatch_task_actor_id == model.today.actor &&
    !model.dispatch_task_project_id.is_empty() else {
    return (
      none,
      { ..model, notice: "请刷新并确认上轮交付版本。", },
    )
  }
  let project = model.dispatch_task_project_id
  let (_, prepared) = dispatch_prepare_draft(
    emit,
    model,
    "",
    project,
    None,
    true,
  )
  let base = dispatch_active_draft(prepared).unwrap()
  let gaps = packet_files(record)
    .map(f => products_text(f, "gap"))
    .filter(g => !g.is_empty())
  let missing = founder_missing(model.dispatch_task_acceptance, record)
  let source = "moonproj:files:" +
    model.dispatch_task_id +
    "/" +
    report +
    "/" +
    index.to_string()
  let context = "上轮主稿：" +
    products_text(primary, "name") +
    "；" +
    products_text(record, "summary") +
    (if gaps.is_empty() { "" } else { "；待解决：" + gaps.join("；") }) +
    (if missing.is_empty() {
      ""
    } else {
      "；待补交：" + missing.join("、")
    })
  let goal = {
    ..base,
    task_type: Some("key_node"),
    title: "续做：" +
    model.dispatch_task_title
    .strip_prefix("续做：")
    .unwrap_or(model.dispatch_task_title[:])
    .to_owned(),
    acceptance: model.dispatch_task_acceptance,
    workspace: model.dispatch_task_workspace,
    model: model.dispatch_task_model,
    owner_id: model.dispatch_task_actor_id,
    begin_date: dispatch_today(),
    end_date: dispatch_today(),
    source_reference: Some(source),
    observed_problem: Some(context),
    delivery_limits: Some(
      "仅改工作副本，保留上轮交付；优先解决未完成项。",
    ),
    note: "已保留上轮验收版。请确认这轮要改什么。",
  }
  let next = dispatch_replace_draft(
    {
      ..prepared,
      page: Objectives,
      notice: "",
      today: { ..model.today, scope: "project", project_id: project, },
    },
    goal,
  )
  let (read, selected) = if model.today.project_id != project ||
    model.today.scope != "project" ||
    model.today.project_state != "ready" {
    today_update(emit, Refresh, next)
  } else {
    (none, next)
  }
  (
    @cmd.batch([
      read,
      dispatch_persist_drafts(emit, selected, ""),
      remember_page_route(Objectives, "", push=true),
    ]),
    selected,
  )
}
