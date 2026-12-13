///|
fn issue_export(number : Int32, repo : String, closed~ : Bool = false) -> Json {
  {
    "number": number,
    "title": "Build a useful thing, 中文",
    "body": "First line\n- [ ] Deliver it",
    "url": "https://github.com/team/\{repo}/issues/\{number}",
    "state": if closed {
      "CLOSED"
    } else {
      "OPEN"
    },
    "assignees": [{ "login": "lee" }],
    "labels": [{ "name": "customer" }],
    "milestone": { "title": "Launch" },
  }
}

///|
fn import_checked(convert : (String) -> String, source : String) -> Json raise {
  let answer = convert(source)
  assert_eq(convert(source), answer)
  guard @json.parse(answer) is { "error": "", "template": String(plan), .. } else {
    fail(answer)
  }
  ignore(@plan_workbench.read_template(plan))
  let result = @json.parse(plan)
  guard result
    is {
      "format": "moonproj-plan-template/v1",
      "milestones": [],
      "risks": [],
      "currency": "",
      "limit": "",
      "contingency": "",
      "tasks": Array(tasks),
      ..
    } else {
    fail("unexpected template")
  }
  for task in tasks {
    assert_eq(
      task,
      plan_import_task(products_text(task, "id"), products_text(task, "name")),
    )
  }
  result
}

///|
fn refused_plan(
  convert : (String) -> String,
  text : String,
  reason : String,
) -> Unit raise {
  guard @json.parse(convert(text))
    is { "error": String(error), "template": "", .. } else {
    fail("expected complete refusal")
  }
  assert_true(error.contains(reason), msg=error)
}

///|
test "issue exports distinguish repositories and keep original source context only" {
  let issue = issue_export(7, "demo")
  let source : Json = [
    issue,
    issue_export(8, "demo", closed=true),
    issue_export(7, "another"),
  ]
  let plan = import_checked(plan_github_convert_json, source.stringify())
  assert_true(
    plan
    is {
      "tasks": [
        {
          "id": "gh-github.com-team-demo-7",
          "name": "Build a useful thing, 中文",
          ..
        },
        { "id": "gh-github.com-team-another-7", .. },
      ],
      ..
    },
  )
  let notes = products_text(plan, "notes")
  for
    s in [
      "First line", "Deliver it", "https://github.com/team/demo/issues/7", "lee",
      "customer", "Launch", "1 closed issues excluded",
    ] {
    assert_true(notes.contains(s))
  }
  ignore(plan_github_read_template(source.stringify()))
  for
    data in [
      "{",
      "[]",
      Json::array([issue_export(8, "demo", closed=true)]).stringify(),
      Json::array([issue, issue]).stringify(),
      source.stringify().replace_all(old="/issues/7", new="/issues/9"),
      source.stringify().replace_all(old="OPEN", new="done"),
    ] {
    refused_plan(plan_github_convert_json, data, "GitHub import")
  }
}

///|
fn example_board() -> Json {
  {
    "id": "b1",
    "name": "Client roadmap",
    "closed": false,
    "desc": "Source scope",
    "url": "https://trello.com/b/example",
    "actions": [{ "text": "PRIVATE_COMMENT_MARKER" }],
    "lists": [
      { "id": "later", "name": "Later", "closed": false, "pos": 20 },
      { "id": "now", "name": "Now", "closed": false, "pos": 10 },
      { "id": "old", "name": "Archive", "closed": true, "pos": 0 },
    ],
    "cards": [
      {
        "id": "C",
        "idBoard": "b1",
        "name": "Ship",
        "closed": false,
        "idList": "later",
        "pos": 10,
      },
      {
        "id": "B",
        "name": "Review",
        "closed": false,
        "idList": "now",
        "pos": 20,
        "dueComplete": true,
      },
      {
        "id": "A",
        "name": "Research, 中文",
        "closed": false,
        "idList": "now",
        "pos": 10,
        "desc": "Line one\nLine two",
        "due": "2026-11-01T12:00:00.000Z",
        "idMembers": ["m1", "missing"],
        "labels": [{ "name": "Customer", "color": "green" }],
        "idChecklists": ["cl1"],
        "attachments": [{ "name": "PRIVATE_ATTACHMENT_MARKER" }],
      },
      { "id": "X", "name": "Archived card", "closed": true, "idList": "now" },
      {
        "id": "Y",
        "name": "Archived list card",
        "closed": false,
        "idList": "old",
      },
    ],
    "members": [{ "id": "m1", "fullName": "Sam" }],
    "checklists": [
      {
        "id": "cl1",
        "idCard": "A",
        "name": "Preparation",
        "checkItems": [
          { "name": "Read brief", "state": "complete" },
          { "name": "Check sources", "state": "incomplete" },
        ],
      },
    ],
  }
}

///|
test "board order, archive exclusions, omitted private fields and exact due text" {
  let source = example_board().stringify()
  let plan = import_checked(plan_trello_convert_json, "\uFEFF" + source)
  ignore(plan_trello_read_template(source))
  assert_true(
    plan
    is {
      "tasks": [
        { "id": "A", "name": "Research, 中文", .. },
        { "id": "B", .. },
        { "id": "C", .. },
      ],
      ..
    },
  )
  let notes = products_text(plan, "notes")
  for
    s in [
      "3 open cards imported; 2 archived", "Sam", "missing", "(not present in export)",
      "Line one\\nLine two", "2026-11-01T12:00:00.000Z", "Customer", "Preparation",
      "Read brief", "incomplete", "\"dueComplete\": true", "Comments, attachments, actions, custom fields",
    ] {
    assert_true(notes.contains(s))
  }
  assert_false(notes.contains("PRIVATE_"))
  for due in ["2026-02-30T25:99:00Z", "next Tuesday after review", ""] {
    let revised = import_checked(
      plan_trello_convert_json,
      source.replace_all(old="2026-11-01T12:00:00.000Z", new=due),
    )
    assert_true(products_text(revised, "notes").contains("\"due\": \"\{due}\""))
  }
  let no_pos = import_checked(
    plan_trello_convert_json,
    source.replace_all(
      old="\"idList\":\"now\",\"pos\"",
      new="\"idList\":\"now\",\"other\"",
    ),
  )
  assert_true(
    no_pos
    is {
      "tasks": [{ "id": "B", .. }, { "id": "A", .. }, { "id": "C", .. }],
      ..
    },
  )
}

///|
test "board imports have no partial result on a bad identity, type or size" {
  let source = example_board().stringify()
  for
    change in [
      ("\"idList\":\"now\"", "\"idList\":\"other\"", "missing list"),
      (
        "\"idChecklists\":[\"cl1\"]", "\"idChecklists\":[\"bad\"]", "missing checklist",
      ),
      ("\"idCard\":\"A\"", "\"idCard\":\"B\"", "another card"),
      ("\"id\":\"B\"", "\"id\":\"C\"", "duplicate id"),
      ("\"idBoard\":\"b1\"", "\"idBoard\":\"foreign\"", "another board"),
      ("\"closed\":false", "\"closed\":true", "Archived board"),
      ("\"closed\":false", "\"closed\":null", "expected boolean"),
      ("\"Source scope\"", "{}", "expected text"),
    ] {
    refused_plan(
      plan_trello_convert_json,
      source.replace_all(old=change.0, new=change.1),
      change.2,
    )
  }
  refused_plan(plan_trello_convert_json, "{", "Trello import")
  refused_plan(plan_trello_convert_json, "null", "expected object")
  refused_plan(plan_trello_convert_json, "x".repeat(1000001), "1,000,000")
  refused_plan(
    plan_trello_convert_json,
    source.replace_all(old="Line one", new="\\\\".repeat(300000)),
    "Converted plan exceeds",
  )
  guard example_board() is Object(board) else { fail("invalid board") }
  let cards : Array[Json] = []
  board["cards"] = Json::array(cards)
  refused_plan(
    plan_trello_convert_json,
    Json::object(board).stringify(),
    "No open cards",
  )
  for i in 0..<100 {
    cards.push({
      "id": "c\{i}",
      "name": "Task \{i}",
      "idList": "now",
      "closed": false,
      "pos": i,
    })
  }
  ignore(
    import_checked(plan_trello_convert_json, Json::object(board).stringify()),
  )
  cards.push({
    "id": "overflow",
    "name": "Task",
    "idList": "now",
    "closed": false,
  })
  refused_plan(
    plan_trello_convert_json,
    Json::object(board).stringify(),
    "100 open cards",
  )
}
