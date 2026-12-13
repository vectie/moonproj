///|
test "all filenames can be present while one decision is only partly accounted for" {
  let run : Json = {
    "founder_answers": [
      {
        "command_id": "c",
        "question_key": "a",
        "answer": "按实际访谈 24 人",
        "affected_files": ["论文.docx", "对照表.md"],
      },
      {
        "command_id": "old",
        "question_key": "b",
        "answer": "旧指示",
        "affected_files": ["旧稿"],
      },
    ],
  }
  let report : Json = {
    "reportGuid": "DELIVERY-c",
    "delivery_source": { "command_id": "c" },
    "report_files": [
      {
        "name": "稿二.docx",
        "fulfills": "论文.docx",
        "decision_keys": ["a"],
        "change": "改为24",
        "passage": "第3章",
        "criteria": ["按原文"],
      },
      {
        "name": "对照表.md",
        "decision_keys": ["b"],
        "change": "重新排序",
        "passage": "第5行",
      },
    ],
  }
  let review = job_review(
    "交付文件：论文.docx、对照表.md。按原文", report, run,
  )
  assert_true(review.missing.is_empty())
  assert_eq(review.applied.length(), 1)
  assert_eq(review.gaps.length(), 1)
  assert_true(
    review.fixes().contains("对照表.md · 未见决定落实依据"),
  )
  assert_false(review.fixes().contains("旧指示"))
}

///|
test "format, evidence, missing file and manual draft are different" {
  let brief = "交付文件：论文.docx、表.md。请核对"
  let file : Json = {
    "name": "论文.docx",
    "format_issue": "格式错误",
    "decision_keys": ["key"],
  }
  let report : Json = {
    "reportGuid": "DELIVERY-c",
    "delivery_source": { "command_id": "c" },
    "report_files": [file],
  }
  let review = job_review(brief, report, Json::null())
  assert_eq(review.missing, ["表.md"])
  assert_eq(review.gaps, [
    "论文.docx · 格式错误", "论文.docx · 缺核对依据", "未见逐项依据 · 请核对",
  ])
  let manual = job_review(
    brief,
    { "reportGuid": "FILES-x", "report_files": [file] },
    Json::null(),
  )
  assert_eq(manual.gaps.length(), 1)
  assert_true(manual.applied.is_empty())
  assert_eq(job_review("报告即可", {}, {}).fixes(), "")
}

///|
test "return summary describes content, missing work and the next owner without caching text" {
  let base = workspace_test_model()
  let report : Json = {
    "reportGuid": "DELIVERY-c",
    "delivery_source": { "command_id": "c" },
    "report_files": [
      {
        "name": "论文.md",
        "change": "已修改方法章",
        "passage": "第三章",
      },
    ],
  }
  let job = apply_dispatch_snapshot({ ..base, dispatch_task_id: "work-1", }, {
    ..dispatch_test_snapshot("completed"),
    task_id: "work-1",
    acceptance: "交付文件：论文.md、表.md。比对",
    report_records: [report],
    report_id: "DELIVERY-c",
  })
  let now = founder_facts(job)
  let changed = founder_return_summary({
    ..job,
    visit_previous: { "reports": [] },
    visit_current: now,
  })
  assert_eq(changed, "负责人已交回，仍需补交。")
  assert_eq(job_review_for(job, report).missing, ["表.md"])
  assert_false(now.stringify().contains("方法章"))
}

///|
test "Wiki copy links target the saved file, not the charter homepage" {
  let path = "wiki/moonproj-work/T/1/document.docx"
  let url = job_copy_url(
    "http://127.0.0.1:4201/?workspace=book-test&activity=code&path=old", path,
  )
  assert_true(url.contains("activity=wiki"))
  assert_true(url.contains("document.docx"))
  assert_false(url.contains("old"))
  assert_eq(job_copy_url("http://example.org:4201/?workspace=book-t", path), "")
}

///|
test "a complete customer package with a missing check is not a complete review" {
  let report : Json = {
    "reportGuid": "DELIVERY-r",
    "delivery_source": { "command_id": "r" },
    "report_files": [
      {
        "name": "简报.md",
        "criteria": ["说明客户为何离开"],
        "passage": "第 2 页",
      },
      { "name": "来源.md", "passage": "访谈 1" },
    ],
  }
  let review = job_review(
    "交付文件：简报.md、来源.md。说明客户为何离开\n核对反例",
    report,
    Json::null(),
  )
  assert_true(review.missing.is_empty())
  assert_eq(review.gaps, ["未见逐项依据 · 核对反例"])
}

///|
test "revision still owes evidence for each affected file even after every filename is present" {
  let execution : Json = {
    "founder_answers": [
      {
        "command_id": "one",
        "question_key": "k",
        "answer": "实际24人",
        "affected_files": ["论文.md", "表.md"],
      },
    ],
  }
  let packet : Json = {
    "reportGuid": "DELIVERY-two",
    "delivery_source": { "command_id": "two" },
    "delivery_source_snapshot": { "command_id": "two", "decision_keys": ["k"] },
    "report_files": [
      {
        "name": "论文.md",
        "change": "24人",
        "passage": "第三章",
        "decision_keys": ["k"],
        "worker_id": "reviewer",
        "child_command_id": "child",
      },
      { "name": "表.md", "change": "30人", "passage": "第三行" },
    ],
  }
  let review = job_review(
    "交付文件：论文.md、表.md。", packet, execution,
  )
  assert_true(review.missing.is_empty())
  assert_eq(review.gaps, ["表.md · 未见决定落实依据：实际24人"])
  assert_eq(office_outputs(packet, "reviewer", "child").length(), 1)
  assert_true(office_outputs(packet, "reviewer", "prior").is_empty())
  assert_true(office_outputs(packet, "other", "child").is_empty())
}
