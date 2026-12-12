///|
test "saved files can be reopened, used without a run, and accepted by exact report" {
  let base = workspace_test_model()
  let file : Json = {
    "name": "工作稿.docx",
    "sha256": "3d1f57c984978ef98a18378c8166c1cb8ede02c03eeb6aee7e2f121dfeee3e56",
  }
  assert_true(packet_verified(file, "AAEC/w=="))
  assert_false(packet_verified(file, "YWJj"))
  let saved : Json = {
    "reportGuid": "first",
    "task_id": "work-1",
    "summary": "核对开题",
    "report_files": [file],
  }
  let current : Json = {
    "reportGuid": "second",
    "task_id": "work-1",
    "summary": "补充方法",
    "report_files": [file],
  }
  let model = apply_dispatch_snapshot(
    {
      ..base,
      dispatch_task_id: "work-1",
      page: Workspace,
      workspace: { ..base.workspace, job: "work-1", pane: "progress", },
    },
    {
      ..dispatch_test_snapshot("completed"),
      task_id: "work-1",
      state: "pending",
      run: None,
      project_id: base.today.project_id,
      offer_task: {
        "taskGuid": "work-1",
        "execution_workspace": "/workspace/book",
        "taskType": "task",
        "parentTaskGuid": "goal-1",
      },
      report_records: [current, saved],
      report_id: "second",
    },
  )
  assert_eq(packet_reports(model).length(), 2)
  assert_true(dispatch_can_start(model))
  let html = products_test_html(model)
  assert_true(html.contains("下载 工作稿.docx"))
  assert_true(html.contains("验收这一版"))
  assert_false(html.contains("Accept · 接受报告"))
  assert_true(html.contains("以这版开始"))
  let (_, pinned) = update(
    _ => none,
    PacketAction(StartFrom("first", 0)),
    model,
  )
  assert_eq(
    products_text(dispatch_start_body(pinned), "file_source"),
    "work-1/first/0",
  )
  let (_, accepted) = update(_ => none, PacketAction(Accept("first")), model)
  assert_eq(accepted.dispatch_task_report_id, "first")
  assert_true(accepted.notice.contains("保存目标"))
  let (_, stale) = update(
    _ => none,
    PacketAction(Picked("other", model.dispatch_task_selection, "[]", "error")),
    model,
  )
  assert_true(stale.packet.draft is Null)
  let (_, invalid) = update(_ => none, PacketAction(Accept("missing")), model)
  assert_eq(invalid.dispatch_task_report_id, "second")
  let metadata = model.today.task_metadata.copy()
  metadata["goal-1"] = {
    "taskType": "key_node",
    "objective_result": { "task_id": "work-1", "report_id": "first" },
  }
  let delivered = {
    ..model,
    today: { ..model.today, task_metadata: metadata, },
  }
  assert_true(packet_delivered_without_run(delivered))
  assert_false(dispatch_can_start(delivered))
  assert_false(dispatch_guidance_editable(delivered))
  let after = products_test_html(delivered)
  assert_false(after.contains("开始交付"))
  assert_false(after.contains("尚未开始。"))
  assert_true(after.contains("有改动"))
  assert_true(after.contains("以这版开下一轮"))
  let (_, next) = packet_update(_ => none, delivered, NextFrom("second", 0))
  let draft = dispatch_active_draft(next).unwrap()
  assert_eq(draft.source_reference, Some("moonproj:files:work-1/second/0"))
  assert_eq(draft.state, "editing")
  assert_true(next.dispatch_run is None)
  assert_eq(packet_accepted_id(delivered), "first")
  metadata["goal-1"] = {
    "taskType": "key_node",
    "objective_result": { "task_id": "work-1", "report_id": "second" },
  }
  let latest = products_test_html(delivered)
  assert_true(latest.contains("其他历史版本"))
  assert_false(latest.contains("候选版"))
}

///|
test "founder seeing a new candidate never loses the already adopted version" {
  let base = workspace_test_model()
  let metadata = base.today.task_metadata.copy()
  metadata["goal-1"] = {
    "taskType": "key_node",
    "objective_result": {
      "task_id": "work-1",
      "report_id": "old",
      "summary": "旧工作稿",
      "report_files": [{ "name": "旧稿.docx" }],
    },
  }
  metadata["work-1"] = {
    "parentTaskGuid": "goal-1",
    "latest_file_report": "new",
  }
  let model = {
    ..base,
    today: { ..base.today, task_metadata: metadata, },
    dispatch_task_id: "work-1",
    dispatch_task_stage: "submitted",
    workspace: { ..base.workspace, job: "work-1", pane: "progress", },
  }
  assert_eq(workspace_job_stage(model, base.today.tasks[2]), "changed")
  assert_false(workspace_needs_attention(model, base.today.tasks[2]))
  assert_true(products_test_html(model).contains("旧稿.docx"))
  metadata["work-1"] = {
    "parentTaskGuid": "goal-1",
    "latest_file_report": "old",
  }
  assert_eq(workspace_job_stage(model, base.today.tasks[2]), "adopted")
}

///|
test "import one edited copy as a whole draft; reject a stale job or bad sibling" {
  let base = workspace_test_model()
  let model = { ..base, dispatch_task_id: "work-1", }
  let digest = "3d1f57c984978ef98a18378c8166c1cb8ede02c03eeb6aee7e2f121dfeee3e56"
  let request : Json = { "name": "论文.md", "sha256": "original" }
  let import_copy = (id : String, data : String) => {
    let body : Json = {
      "name": "论文.md",
      "sha256": digest,
      "files": [
        {
          "name": "论文.md",
          "data": "AAEC/w==",
          "sha256": digest,
          "base_sha256": "original",
        },
        {
          "name": "表.md",
          "data": data,
          "sha256": digest,
          "base_sha256": digest,
        },
      ],
    }
    packet_update(
      _ => none,
      model,
      CopyRead(
        id,
        model.dispatch_task_selection,
        request,
        true,
        body.stringify(),
      ),
    ).1
  }
  let draft = import_copy("work-1", "AAEC/w==").packet
  let files = dispatch_continuation_array(draft.draft, "input_files")
  assert_eq(files.length(), 2)
  assert_true(draft.note.contains("沿用同版"))
  assert_eq(packet_copy_label(files[0]), "本次修改")
  assert_eq(packet_copy_label(files[1]), "沿用原版")
  assert_true(import_copy("work-1", "bad").packet.draft is Null)
  assert_true(import_copy("other", "AAEC/w==").packet.draft is Null)
}
