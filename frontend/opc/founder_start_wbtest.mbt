///|
test "start intent can only release the exact fresh child after explicit confirmation" {
  let (_, base) = objective_prepare(_ => none, objectives_test_model(), None)
  let named = drafts_test_update(base, Input("title", "审阅论文"))
  let prepared = drafts_test_update(
    drafts_test_update(named, Input("suggest", "")),
    Input("workspace", "/book"),
  )
  let saving = drafts_test_update(prepared, DelegateStart)
  let goal = dispatch_active_draft(saving).unwrap()
  let creating = drafts_test_update(saving, Stored("founder", goal.id, true))
  let handed = drafts_test_update(
    creating,
    CreateRead("founder", goal.id, 201, drafts_test_receipt(goal.task_id)),
  )
  let work = dispatch_active_draft(handed).unwrap()
  assert_eq(handed.launch_draft, work.id)
  let pending = drafts_test_update(handed, Stored("founder", work.id, true))
  let lost = drafts_test_update(pending, CreateRead("founder", work.id, 0, ""))
  assert_eq(lost.launch_draft, "")
  let receipt = CreateRead(
    "founder",
    work.id,
    201,
    drafts_test_receipt(work.task_id),
  )
  let opened = drafts_test_update(pending, receipt)
  let snapshot = {
    ..dispatch_test_snapshot("pending"),
    task_id: work.task_id,
    project_id: work.project_id,
    run: None,
    state: "pending",
    workspace: "/book",
    title: work.title,
    acceptance: work.acceptance,
    source_context: { "reference": work.source_reference.unwrap_or("") },
    offer_task: {
      "created_by": "founder",
      "delivery_mode": "coordinated",
      "execution_workspace": "/book",
    },
  }
  let (_, live) = update(
    _ => none,
    DispatchTaskLoaded(work.task_id, opened.dispatch_task_selection, snapshot),
    opened,
  )
  assert_eq(live.dispatch_task_pending_action, "start")
  assert_eq(live.launch_draft, "")
  let (_, failed) = update(
    _ => none,
    DispatchTaskCommandFailed(
      work.task_id,
      live.dispatch_task_selection,
      "原生执行",
      "offline",
    ),
    live,
  )
  assert_false(dispatch_can_start(failed))
  assert_eq(delivery_now(failed), "开工未确认。")
  let (_, refreshed) = update(
    _ => none,
    DispatchTaskLoaded(work.task_id, live.dispatch_task_selection, snapshot),
    failed,
  )
  assert_true(dispatch_can_start(refreshed))
  assert_eq(refreshed.dispatch_task_pending_action, "")
  let (_, changed) = update(
    _ => none,
    DispatchTaskLoaded(work.task_id, opened.dispatch_task_selection, {
      ..snapshot,
      workspace: "/wrong",
    }),
    opened,
  )
  assert_false(changed.dispatch_task_pending_action == "start")
  assert_eq(changed.launch_draft, "")
  let (_, switched) = open_dispatch_task(_ => none, {
    ..opened,
    dispatch_task_open_id: "another",
  })
  assert_eq(switched.launch_draft, "")
}
