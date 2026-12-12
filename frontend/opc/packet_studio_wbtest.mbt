///|
test "the proposed revision summary separates altered files, carryovers and new replies" {
  let original : Json = {
    "name": "final.md",
    "sha256": "a",
    "base_sha256": "a",
  }
  let edited : Json = { "name": "table.md", "sha256": "a", "base_sha256": "b" }
  let reply : Json = { "name": "回复-2.txt", "sha256": "c" }
  assert_eq(
    studio_revision_summary([original, edited, reply], "实际人数"),
    "已修改：table.md。新增：回复-2.txt。待核对：实际人数",
  )
  assert_eq(
    studio_revision_summary([original, reply], ""),
    "新增：回复-2.txt",
  )
  assert_eq(studio_revision_summary([original], ""), "文件未变")
}

///|
test "team excerpts are applied already; restore and reply are local explicit decisions" {
  let record : Json = {
    "reportGuid": "DELIVERY-run",
    "delivery_source": { "command_id": "run" },
    "report_files": [
      {
        "name": "论文.docx",
        "original": "30 人",
        "replacement": "计划 30 人，完成 24 人",
        "reply_draft": "已区分。",
      },
      { "name": "对照.md", "original": "30", "replacement": "24" },
    ],
  }
  let form = studio_open(Review, record)
  assert_eq(form.value("before0"), "计划 30 人，完成 24 人")
  assert_eq(form.value("was0"), "30 人")
  assert_eq(form.value("after1"), "24")
  assert_eq(form.value("reply"), "已区分。")
  assert_true(studio_open(Release, record).values.is_empty())
  assert_true(studio_open(Recipe, record).values.is_empty())
  let untrusted : Json = {
    "reportGuid": "FILES-picked",
    "report_files": products_field(record, "report_files"),
  }
  assert_true(studio_open(Review, untrusted).values.is_empty())
  let brief = founder_round_brief(
    "交付文件：论文.md、对照.md。核对",
    record,
    packet_files(record)[0],
    "补记录",
  )
  assert_eq(
    brief, "交付文件：论文.docx、对照.md。核对\n本轮反馈：补记录",
  )
}

///|
test "a role instruction requests work, never a grant or observation of completed work" {
  let base = charter_loaded_test_model()
  let role = studio_roles(base)[0]
  let form = {
    ..studio_initial(),
    values: { "role": role.id, "feedback": "只查方法章" },
  }
  let instruction = studio_instruction({
    ..base,
    packet: { ..packet_initial(), studio: form, },
  })
  assert_true(instruction.contains(role.mission))
  assert_true(instruction.contains("只查方法章"))
  assert_true(instruction.contains("负责人说明取舍"))
  assert_false(instruction.contains("authority"))
}

///|
test "a recipe starts a new draft without importing outcomes, identity, price or prior sources" {
  let base = objectives_test_model()
  let (_, prepared) = update(_ => none, TodayAction(NewObjective), base)
  let draft = dispatch_active_draft(prepared).unwrap()
  let form = {
    ..studio_initial(),
    values: {
      "service": "比较简报",
      "inputs": "候选材料",
      "outputs": "简报.md、对照.md",
      "audience": "决策人",
      "approach": "核对出处",
      "lesson": "说明未选项",
      "effort": "上回三小时",
      "outcome": "上家已采用",
      "materials": "论文.docx",
      "price": "报价9999",
      "authority": "旧授权",
    },
  }
  let reuse = service_apply(draft, service_method(form))
  let text = reuse.acceptance
  assert_true(text.contains("说明未选项"))
  assert_true(founder_sample(reuse).contains("未选方案"))
  assert_eq(@task_evidence.founder_expected(text), ["简报.md", "对照.md"])
  assert_true(
    reuse.materials is None &&
    reuse.offer_draft is None &&
    reuse.source_reference is None,
  )
  for prior in ["上家", "报价9999", "旧授权", "论文.docx", "三小时"] {
    assert_false(text.contains(prior))
  }
  assert_false(service_available(reuse))
  assert_true(service_key(base, "a") != service_key(base, "b"))
}

///|
test "founder focus uses calendar due dates and explains what review unlocks" {
  let model = workspace_test_model()
  let later = today_test_task("later", "2026-12-20", "pending")
  let earlier = today_test_task("earlier", "2026-12-18", "pending")
  let chosen = founder_focus(model, [
    later,
    today_test_task("empty", "", "pending"),
    earlier,
  ])
  assert_eq(chosen.id, "earlier")
  assert_true(
    founder_focus_reason(model, chosen, "review", "").contains(
      "2026-12-18 截止",
    ),
  )
  assert_true(
    founder_focus_reason(model, chosen, "running", "谁核对？").contains(
      "团队等你回答",
    ),
  )
}
