///|
fn workspace_question(model : Model, job : TodayTask) -> String {
  if workspace_job_stage(model, job) != "running" {
    return ""
  }
  let listed = objective_metadata(model.today, job.id)
  let record = workspace_record(model, job)
  let command = products_text(products_field(record, "execution"), "command_id")
  let current = verified_progress(record, job.id, command)
  let note = if current is Object(_) {
    current
  } else {
    verified_progress(listed, job.id, command)
  }
  let answer = products_field(
    products_field(record, "execution"),
    "founder_answer",
  )
  if !products_text(answer, "question_key").is_empty() &&
    products_text(answer, "question_key") == products_text(note, "question_key") {
    return ""
  }
  products_text(note, "needs_user").trim().to_owned()
}

///|
fn founder_can_reply(model : Model, key : String) -> Bool {
  let progress = delivery_progress(model)
  !key.is_empty() &&
  key == products_text(progress, "question_key") &&
  !products_text(progress, "needs_user").is_empty() &&
  delivery_run_state(model) == "running" &&
  ["", "active", "revising"].contains(delivery_control(model)) &&
  !delivery_accepted_current(model) &&
  model.dispatch_task_actor_id ==
  products_text(model.dispatch_offer_task, "created_by")
}

///|
fn founder_answer_view(
  emit : @rabbita.Emit[Msg],
  model : Model,
  progress : Json,
) -> @html.Html {
  let key = products_text(progress, "question_key")
  let answer = products_text(progress, "answer")
  if !answer.is_empty() {
    return p("已发给负责人 · " + answer)
  }
  if !founder_can_reply(model, key) {
    return @html.nothing
  }
  let reply = if model.delivery.reply_key == key {
    model.delivery.reply
  } else {
    ""
  }
  div(class="inline-form") <| [
    if dispatch_json_strings(progress, "affected_files") is [_, ..] {
      p(
        "影响文件 · " +
        dispatch_json_strings(progress, "affected_files").join("、"),
      )
    } else {
      @html.nothing
    },
    ..[
      ("evidence", "依据"),
      ("options", "可选方案"),
      ("impact", "影响"),
    ].filter_map(pair => {
      let (name, title) = pair
      let value = products_text(progress, name)
      if value.is_empty() {
        None
      } else {
        Some(p(title + " · " + value))
      }
    }),
    dispatch_outcome_textarea(
      "founder-reply",
      "你的决定",
      reply,
      "只回答这个问题，不改变授权范围",
      emit.map(v => DeliveryAction(Reply(key, v))),
    ),
    if !model.delivery.busy && !reply.trim().is_empty() {
      primary_button(emit, DeliveryAction(SendAnswer(key)), "回答负责人")
    } else {
      @html.nothing
    },
  ]
}
