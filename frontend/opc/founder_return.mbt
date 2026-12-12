///|
// Browser-local cursor, not a company event. No document contents or prompts.
fn founder_return_key(model : Model) -> String {
  "moonproj.visit.v1:" +
  ToJson::to_json([
    model.dispatch_task_actor_id,
    model.dispatch_task_project_id,
    model.dispatch_task_id,
  ]).stringify()
}

///|
fn founder_facts(model : Model) -> Json {
  let execution = products_field(model.dispatch_offer_task, "execution")
  let workers = delivery_workers(execution).filter(worker => {
    products_field(worker, "terminal") is True &&
    products_field(worker, "successful") is True &&
    !products_text(worker, "child_command_id").is_empty()
  })
  let reports = model.dispatch_continuation.report_records
    .map(r => products_text(r, "reportGuid"))
    .filter(id => !id.is_empty())
  {
    "reports": reports,
    "accepted": packet_accepted_id(model),
    "run": model.dispatch_run.map(r => r.state).unwrap_or(""),
    "workers": workers.map(w => products_text(w, "child_command_id")),
  }
}

///|
fn founder_changes(previous : Json, current : Json) -> Array[String] {
  guard previous is Object(_) && products_field(previous, "reports") is Array(_) else {
    return []
  }
  let changes : Array[String] = []
  let run = products_text(current, "run")
  if !run.is_empty() && run != products_text(previous, "run") {
    changes.push(
      workspace_stage_label(if run == "completed" { "review" } else { run }),
    )
  }
  for key in ["workers", "reports"] {
    let before = dispatch_json_strings(previous, key)
    let added = dispatch_json_strings(current, key).filter(id => {
      !before.contains(id)
    })
    if !added.is_empty() {
      changes.push(
        if key == "workers" {
          added.length().to_string() + " 位专员已交回成果"
        } else {
          "新增 " + added.length().to_string() + " 份报告"
        },
      )
    }
  }
  let accepted = products_text(current, "accepted")
  if !accepted.is_empty() && accepted != products_text(previous, "accepted") {
    changes.push("已验收指定版")
  }
  changes
}

///|
fn founder_observe(model : Model) -> (Cmd, Model) {
  if !dispatch_work_page(model) ||
    model.dispatch_task_actor_id.is_empty() ||
    model.dispatch_task_id.is_empty() ||
    model.dispatch_task_project_id.is_empty() ||
    (model.page == Workspace && model.workspace.job != model.dispatch_task_id) {
    return (none, model)
  }
  let key = founder_return_key(model)
  let previous = if model.visit_key == key {
    model.visit_previous
  } else {
    @json.parse(dispatch_selection_read(key)) catch {
      _ => Json::null()
    }
  }
  let now = founder_facts(model)
  let save = if model.visit_key == key && model.visit_current == now {
    none
  } else {
    @cmd.custom_cmd(_ => founder_remember(key, now.stringify()))
  }
  (
    save,
    { ..model, visit_key: key, visit_previous: previous, visit_current: now, },
  )
}

///|
extern "js" fn founder_remember(key : String, value : String) -> Unit =
  #| (key,value) => { try { globalThis.localStorage?.setItem(key,value) } catch {} }

///|
fn founder_return_view(model : Model) -> @html.Html {
  if model.visit_key.is_empty() || model.visit_key != founder_return_key(model) {
    return @html.nothing
  }
  let changes = founder_changes(model.visit_previous, model.visit_current)
  if changes.is_empty() {
    @html.nothing
  } else {
    p(
      class="return-changes",
      attrs=@html.Attrs::build().role("status"),
      "自上次查看 · " + changes.join("；"),
    )
  }
}
