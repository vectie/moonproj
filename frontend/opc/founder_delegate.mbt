///|
// This one-shot intent lives only for the foreground create and first read.
fn founder_start_confirmed(
  emit : @rabbita.Emit[Msg],
  model : Model,
) -> (Cmd, Model) {
  let clean = { ..model, launch_draft: "", }
  guard dispatch_draft_by_id(model, model.launch_draft) is Some(draft) &&
    draft.state == "created" &&
    model.page == Objectives &&
    !model.dispatch_task_form_open &&
    draft.task_id == model.dispatch_task_id &&
    draft.project_id == model.dispatch_task_project_id &&
    model.dispatch_task_actor_id ==
    products_text(model.dispatch_offer_task, "created_by") &&
    model.dispatch_task_workspace == draft.workspace.trim().to_owned() &&
    model.dispatch_task_model == draft.model.trim().to_owned() &&
    products_text(model.dispatch_task_source_context, "reference") ==
    draft.source_reference.unwrap_or("").trim().to_owned() &&
    (
      !draft.source_reference.unwrap_or("").has_prefix("moonproj:files:") ||
      job_materials(model) is Object(_)
    ) &&
    draft.acceptance.trim().to_owned() == model.dispatch_task_acceptance &&
    draft.title.trim().to_owned() == model.dispatch_task_title &&
    delivery_coordinated(model) &&
    !dispatch_setup_needed(model) &&
    model.dispatch_run is None &&
    dispatch_can_start(model) else {
    return (
      none,
      {
        ..clean,
        notice: "工作已保存，未自动开工。请核对资料与工作区。",
      },
    )
  }
  update_model(emit, StartDispatchTask, clean)
}

///|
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
    materials: None,
    delivery_mode: Some("coordinated"),
    source_reference: if goal.materials is Some(_) {
      Some("moonproj:files:" + goal.task_id + "/MATERIALS/0")
    } else {
      Some(
        goal.source_reference
        .filter(s => !s.trim().is_empty())
        .unwrap_or("moonproj:objective:" + goal.task_id),
      )
    },
    observed_problem: if goal.materials is Some(files) &&
      !goal.source_reference.unwrap_or("").has_prefix("moonproj:files:") {
      Some("主稿：" + products_text(files[0], "name"))
    } else {
      Some(goal.observed_problem.unwrap_or(goal.title))
    },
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
      {
        ..next,
        launch_draft: "",
        notice: "目标已保存，请在草稿中继续委派。",
      },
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
  let review = job_review_for(model, record)
  let gaps = review.gaps
  let acceptance = founder_round_brief(
    model.dispatch_task_acceptance,
    record,
    primary,
    model.packet.feedback,
  )
  let missing = founder_missing(acceptance, record)
  let source = "moonproj:files:" +
    model.dispatch_task_id +
    "/" +
    report +
    "/" +
    index.to_string()
  let context = "上轮主稿：" +
    products_text(primary, "name") +
    "；" +
    products_text(record, "summary").trim(chars="。；").to_owned() +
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
    acceptance,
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
      packet: packet_initial(),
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

///|
fn founder_round_brief(
  acceptance : String,
  record : Json,
  primary : Json,
  feedback : String,
) -> String {
  let files = @task_evidence.founder_expected(acceptance)
  let name = products_text(primary, "name")
  let alt = name
    .strip_suffix(".docx")
    .map(stem => stem.to_owned() + ".md")
    .unwrap_or("")
  let previous = if !alt.is_empty() &&
    files.contains(alt) &&
    !files.contains(name) &&
    !packet_files(record).any(f => products_text(f, "name") == alt) {
    founder_update_criteria(
      acceptance,
      "files",
      files.map(n => if n == alt { name } else { n }).join("、"),
    )
  } else {
    acceptance
  }
  if feedback.is_empty() {
    previous
  } else {
    previous + "\n本轮反馈：" + feedback
  }
}
