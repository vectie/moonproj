///|
test "one explicit handoff creates a linked child once and never starts a run" {
  let (_, model) = objective_prepare(_ => none, objectives_test_model(), None)
  let named = drafts_test_update(model, Input("title", "论文审阅"))
  let proposed = drafts_test_update(named, Input("suggest", ""))
  let saving = drafts_test_update(proposed, Delegate)
  let goal = dispatch_active_draft(saving).unwrap()
  assert_eq(goal.delegate, Some(true))
  if ToJson::to_json(goal) is Object(fields) {
    fields.remove("delegate")
    let legacy : DispatchDraft = @json.from_json(Json::object(fields))
    assert_eq(legacy.delegate, None)
  } else {
    fail("Goal is not a stored draft")
  }
  let pending = drafts_test_update(saving, Stored("founder", goal.id, true))
  let success = CreateRead(
    "founder",
    goal.id,
    200,
    drafts_test_receipt(goal.task_id),
  )
  let handed = drafts_test_update(pending, success)
  let child = dispatch_active_draft(handed).unwrap()
  assert_eq(child.state, "saving")
  assert_eq(child.delivery_mode, Some("coordinated"))
  assert_eq(child.parent_task_id, Some(goal.task_id))
  assert_eq(child.acceptance, goal.acceptance)
  assert_eq(drafts_test_update(handed, success).dispatch_drafts.length(), 2)
  assert_true(handed.dispatch_run is None)
  let (_, restored) = dispatch_draft_update(
    _ => none,
    Restored("founder", dispatch_draft_store(handed)),
    objectives_test_model(),
  )
  assert_eq(
    dispatch_draft_by_id(restored, child.id).unwrap().state,
    "uncertain",
  )
}

///|
test "saving the intended workspace comes before starting a handed-off goal" {
  let base = {
    ..delivery_progress_test_model(),
    dispatch_task_stage: "pending",
    dispatch_task_id: "task-1",
    dispatch_task_workspace: "",
    dispatch_task_model: "",
    dispatch_offer_task: { "delivery_mode": "coordinated" },
    dispatch_run: None,
    dispatch_task_acceptance: "交付文件：审阅.docx。按章节核对",
  }
  let initial = delivery_test_html(base)
  assert_true(initial.contains("请先填写并保存"))
  assert_true(initial.contains("审阅.docx"))
  assert_false(initial.contains("交付文件："))
  assert_false(initial.contains("尚无可查看的整合稿"))
  let edited = { ..base, dispatch_task_workspace: "/book", }
  assert_false(delivery_test_html(edited).contains("开始交付"))
  assert_true(delivery_test_html(edited).contains("保存执行设置"))
  let saved = {
    ..edited,
    dispatch_offer_task: {
      "delivery_mode": "coordinated",
      "execution_workspace": "/book",
    },
  }
  assert_true(delivery_test_html(saved).contains("开始交付"))
}
