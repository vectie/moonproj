///|
test "the member inspector follows each writer's exact return, not the reviewer or another edit" {
  let base = { ..office_test_model(), page: Workspace, }
  let task = office_tasks(base)[0]
  let edits : Json = [
    {
      "by": "worker",
      "worker_id": "buyer-brief",
      "command_id": "W1",
      "original": "30 人",
      "replacement": "实际 24 人",
      "reason": "纠正样本量",
    },
    {
      "by": "worker",
      "worker_id": "handoff",
      "command_id": "W2",
      "original": "退出",
      "replacement": "原因未载",
      "reason": "避免推测",
    },
    {
      "by": "worker",
      "worker_id": "buyer-brief",
      "command_id": "prior",
      "original": "a",
      "replacement": "串稿",
    },
  ]
  let report : Json = {
    "reportGuid": "DELIVERY-C0",
    "delivery_source": { "command_id": "C0" },
    "report_files": [
      {
        "name": "方法.docx",
        "sha256": "digest",
        "worker_id": "checker",
        "child_command_id": "check",
        "edits": edits,
      },
    ],
  }
  let record = @json.parse(office_test_observation(base))
  guard record is Object(fields) else { fail("observation") }
  fields["packet"] = report
  let model = {
    ..base,
    office: {
      ..base.office,
      records: Map([(task.id, record)]),
      actor: base.today.actor,
      epoch: base.today.epoch,
      source_request: base.today.work_request,
    },
  }
  let agents = office_agents(model)
  fn render(index : Int32) {
    let (_, selected) = office_update(
      _ => none,
      model,
      Select(agents[index].key),
    )
    products_test_html(selected)
  }
  let first = render(1)
  for
    text in [
      "修改 · 方法.docx", "修改前", "30 人", "修改后", "实际 24 人",
      "纠正样本量", "待验收", "data-quote=\"实际 24 人\"", "/delivery/file/work-1/DELIVERY-C0/digest",
    ] {
    assert_true(first.contains(text), msg=text)
  }
  assert_false(first.contains("原因未载") || first.contains("串稿"))
  let second = render(2)
  assert_true(
    second.contains("原因未载") && second.contains("避免推测"),
  )
  assert_false(second.contains("实际 24 人"))
  let lead = render(0)
  assert_true(lead.contains("汇总 · 方法.docx"))
  assert_false(lead.contains("纠正样本量"))
  assert_true(
    office_edits(packet_files(report)[0], "checker", "check").is_empty(),
  )
  assert_true(office_outputs(report, "handoff", "wrong").is_empty())
}

///|
test "only a matching version and base file explain an edit's destination" {
  let file : Json = { "name": "论文.md", "sha256": "a" }
  fn destination(hash : String, base : String, accepted : String) {
    office_destination(
      "R",
      file,
      {
        "reportGuid": "copy",
        "report_files": [
          {
            "name": "论文.md",
            "base_sha256": base,
            "base_report": "R",
            "sha256": hash,
          },
        ],
      },
      accepted,
    )
  }
  assert_eq(destination("a", "a", "copy"), "验收版沿用了此文件")
  assert_eq(destination("b", "a", ""), "新候选版又修改了此文件")
  assert_eq(destination("a", "other", "copy"), "验收版未确认沿用")
  assert_eq(destination("b", "a", "R"), "已验收此版")
  assert_eq(
    office_destination(
      "R",
      file,
      {
        "report_id": "prior",
        "report_files": [
          {
            "name": "论文.md",
            "base_report": "R",
            "base_sha256": "a",
            "sha256": "a",
          },
        ],
      },
      "prior",
    ),
    "验收版沿用了此文件",
  )
}
