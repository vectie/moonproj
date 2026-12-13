///|
test "a one sentence brief proposes checkable outputs without overwriting decisions" {
  let (_, model) = update(
    _ => none,
    TodayAction(NewObjective),
    objectives_test_model(),
  )
  let (_, named) = update(
    _ => none,
    DraftAction(Input("title", "请审阅我的博士论文")),
    model,
  )
  let (_, proposed) = update(
    _ => none,
    DraftAction(Input("suggest", "")),
    named,
  )
  let draft = dispatch_active_draft(proposed).unwrap()
  assert_eq(@task_evidence.founder_expected(draft.acceptance).length(), 3)
  assert_eq(
    founder_missing(draft.acceptance, {
      "report_files": [
        { "name": "审阅副本.docx" },
        { "name": "章节问题清单.md" },
      ],
    }),
    ["开题承诺对照表.md"],
  )
  assert_eq(
    @task_evidence.founder_expected(founder_criteria("Research brief")).length(),
    2,
  )
  let (_, edited) = update(
    _ => none,
    DraftAction(Input("acceptance", "只检查数据")),
    proposed,
  )
  let (_, unchanged) = update(
    _ => none,
    DraftAction(Input("suggest", "")),
    edited,
  )
  assert_eq(
    dispatch_active_draft(unchanged).unwrap().acceptance,
    "只检查数据",
  )
  assert_true(unchanged.dispatch_run is None)
}

///|
test "a MoonDesk link does not confer write authority" {
  let book : CharterResource = {
    id: "book",
    kind: "moonbook",
    name: "论文",
    uri: "/books/thesis",
    desk_url: "http://127.0.0.1:4201/?workspace=B",
    access: "read_only",
    owner_role: "",
    notes: "",
  }
  assert_eq(founder_book_root(book), "")
  assert_eq(
    founder_book_root({ ..book, access: "read_write", }),
    "/books/thesis",
  )
  assert_eq(
    founder_book_root({ ..book, access: "execute", uri: book.desk_url, }),
    "",
  )
}

///|
test "return summary is relative to the same visit and not an invented report" {
  let before : Json = {
    "run": "running",
    "reports": ["v1"],
    "workers": ["check"],
  }
  let current : Json = {
    "run": "completed",
    "reports": ["v2", "v1"],
    "workers": ["check", "other"],
    "accepted": "v1",
  }
  assert_true(founder_changes(Json::null(), current).is_empty())
  assert_true(founder_changes(current, current).is_empty())
  let changes = founder_changes(before, current)
  assert_true(changes.contains("新增 1 份报告"))
  assert_true(changes.contains("1 位专员已交回成果"))
  assert_true(changes.contains("已验收指定版"))
}

///|
test "editing free prose preserves the checklist and a renamed file has one explicit match" {
  let initial = founder_criteria("research")
  let edited = founder_update_criteria(
    initial, "criteria", "逐条注明出处",
  )
  assert_eq(
    @task_evidence.founder_checklist(edited),
    ("研究简报.md、来源清单.md", "逐条注明出处"),
  )
  let base = workspace_test_model()
  let model = {
    ..base,
    dispatch_task_id: "work-1",
    dispatch_task_acceptance: edited,
    packet: {
      ..packet_initial(),
      draft: { "input_files": [{ "name": "客户简报.md" }] },
    },
  }
  let (_, mapped) = packet_update(
    _ => none,
    model,
    MapFile(0, "研究简报.md"),
  )
  let report : Json = {
    "report_files": products_field(mapped.packet.draft, "input_files"),
  }
  assert_eq(founder_missing(edited, report), ["来源清单.md"])
  assert_eq(
    founder_missing(edited, { "report_files": [{ "name": "客户简报.md" }] }).length(),
    2,
  )
}

///|
test "reuse only an accepted objective's checklist from this project" {
  let base = objectives_test_model()
  let prior = {
    ..today_test_task("prior", "2026-12-10", "done"),
    title: "上一轮论文",
  }
  let state = {
    ..base.today,
    tasks: [prior],
    task_metadata: {
      "prior": {
        "taskType": "key_node",
        "remarks": "验收标准：核对原句",
        "objective_result": { "report_id": "old", "summary": "私人数据" },
      },
    },
  }
  let model = { ..base, today: state, }
  assert_eq(
    founder_prior_checklist(model, "论文复核"),
    Some(("prior", "上一轮论文", "核对原句")),
  )
  assert_eq(founder_prior_checklist(model, "研究报告"), None)
  assert_eq(
    founder_prior_checklist(
      { ..model, today: { ..state, project_id: "other", }, },
      "论文",
    ),
    None,
  )
  assert_eq(
    founder_prior_checklist(
      {
        ..model,
        today: { ..state, tasks: [{ ..prior, status: "pending", }], },
      },
      "论文",
    ),
    None,
  )
}
