///|
test "a question while running is visible on the desktop but never from an old turn" {
  let model = workspace_test_model()
  let job = model.today.tasks[2]
  let metadata = model.today.task_metadata
  let fields : Map[String, Json] = { "state": "running", "command_id": "C" }
  metadata[job.id] = {
    "parentTaskGuid": "goal-1",
    "execution": Json::object(fields),
    "delivery_progress": {
      "schema": "moonproj.delivery-progress.v1",
      "task_id": job.id,
      "command_id": "C",
      "question_key": "question",
      "needs_user": "确认方法章样本口径？",
    },
  }
  assert_eq(workspace_job_stage(model, job), "running")
  assert_true(workspace_needs_attention(model, job))
  assert_true(
    products_test_html(model).contains("确认方法章样本口径？"),
  )
  fields["command_id"] = "revision"
  assert_false(workspace_needs_attention(model, job))
  fields["command_id"] = "C"
  fields["founder_answer"] = {
    "question_key": "question",
    "answer": "保留原口径",
  }
  assert_false(workspace_needs_attention(model, job))
}

///|
test "an answer uses the current running question, not a stale draft or a revision" {
  let model = delivery_progress_test_model()
  guard model.dispatch_offer_task is Object(fields) &&
    fields.get("delivery_progress") is Some(Object(note)) else {
    fail("missing fixture progress")
  }
  fields["created_by"] = Json::string(model.dispatch_task_actor_id)
  note["question_key"] = "K"
  let (_, typed) = update(
    _ => none,
    DeliveryAction(Reply("K", "Keep original")),
    model,
  )
  assert_true(products_test_html(typed).contains("回答负责人"))
  let (_, stale) = update(_ => none, DeliveryAction(SendAnswer("other")), typed)
  assert_false(stale.delivery.busy)
  let (_, sent) = update(_ => none, DeliveryAction(SendAnswer("K")), typed)
  assert_eq(
    products_text(sent.delivery.pending, "operation"),
    "answer-delivery",
  )
  assert_eq(products_text(sent.delivery.pending, "question_key"), "K")
}
