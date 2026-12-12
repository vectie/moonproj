///|
test "only admitted work in the same company session needs a collector" {
  let run : Json = { "state": "running", "command_id": "c", "dispatched": true }
  let job : Json = {
    "delivery_mode": "coordinated",
    "execution": run,
    "created_by": "owner",
  }
  assert_eq(inbox_command(job, "owner"), "c")
  assert_eq(inbox_command(job, "other"), "")
  for
    stopped in [
      continuation_test_field(run, "dispatched", false),
      continuation_test_field(run, "state", "failed"),
      continuation_test_field(run, "control_state", "stopped"),
    ] {
    assert_eq(
      inbox_command(continuation_test_field(job, "execution", stopped), "owner"),
      "",
    )
  }
}

///|
async test "one follower per command; a revision supersedes the old observer" {
  let hits = Ref(0)
  @async.with_task_group(group => {
    let inbox : DeliveryInbox = { group, active: Map([]), }
    inbox.follow(
      "work",
      "old",
      () => {
        hits.val += 100
        false
      },
      delay=1,
    )
    for _ in 0..<3 {
      inbox.follow(
        "work",
        "new",
        () => {
          hits.val += 1
          false
        },
        delay=1,
      )
    }
  })
  assert_eq(hits.val, 1)
}

///|
// Opt in only with a disposable loopback service containing test project P.
// Inject a provider observation, not a report. Never open a gateway detail
// page before asserting the company service already has the archived files.
async test "closed client archives the observed result in isolated PostgreSQL" {
  if @env.get_env_var("MOONPROJ_TEST_INBOX_PG") != Some("disposable") {
    return
  }
  let bridge : NativeBridge = {
    service_uri: "http://127.0.0.1:46474",
    service_token: @env.get_env_var("MOONPROJ_SERVICE_TOKEN").unwrap(),
    actor_signing_secret: @env.get_env_var("MOONPROJ_ACTOR_SIGNING_SECRET").unwrap(),
    actor: "owner",
  }
  let root = @fs.tmpdir(prefix="inbox-isolated-")
  defer (@fs.rmdir(root, recursive=true) catch { _ => () })
  let id = "inbox-" + @env.now().to_string()
  let response = native_company_request(
    bridge,
    @http.Post,
    "/api/company/plan/tasks",
    {
      "task_id": id,
      "task_code": id,
      "idempotency_key": id,
      "task_name": "无人收件试验",
      "project_id": "P",
      "task_type": "task",
      "plan_begin_date": "2026-12-12",
      "plan_end_date": "2026-12-13",
      "owner_id": "owner",
      "execution_workspace": root,
      "delivery_mode": "coordinated",
      "delivery_limits": "仅测试",
      "remarks": "验收标准：交付文件：final.md、table.md。说明出处",
      "authority": {
        "active": true,
        "actor_id": "owner",
        "principal_id": "principal-opc-dispatch",
        "capability": "project:task:create",
        "scope": "project:P",
      },
    },
  )
  assert_true(response.status == 201 || response.status == 200)
  let (_, task) = native_continuation_detail(bridge, id)
  let run = native_execution_snapshot(task, "test", "owner")
  let command = native_text(run, "command_id")
  let reserve = native_company_request(
    bridge,
    @http.Post,
    "/api/company/internal/plan/tasks/" + id + "/execution/reserve",
    native_reservation_body(
      task,
      { "authority": native_delivery_authority(bridge, task) },
      run,
    ),
  )
  assert_eq(reserve.status, 200)
  native_company_observe(
    bridge,
    id,
    continuation_test_field(
      native_observation(run, "running", ""),
      "dispatched",
      true,
    ),
  )
  native_company_observe(
    bridge,
    id,
    continuation_test_field(
      native_observation(run, "running", ""),
      "founder_answer",
      {
        "command_id": command,
        "question_key": "actual",
        "question": "怎样标注人数？",
        "answer": "区分计划与实际，勿推测原因",
        "affected_files": ["final.md", "table.md"],
      },
    ),
  )
  let (active, _) = native_continuation_detail(bridge, id)
  assert_eq(inbox_command(inbox_task(active), "owner"), command)
  let path = ".moonproj-deliveries/" + id + "/coordinator/final.md"
  let table = ".moonproj-deliveries/" + id + "/coordinator/table.md"
  native_delivery_write_once(root, path, "planned 30; actual 24")
  native_delivery_write_once(root, table, "planned 30; actual 30")
  let note = (file : String, value : String) => {
    (
      {
        "path": file,
        "passage": "第 3 章",
        "criteria": ["说明出处"],
        "change": "注明实际人数",
        "original": "interviews 30",
        "replacement": "actual " + value,
        "reply_draft": if file == path {
          "已注明实际人数。"
        } else {
          ""
        },
        "decision_keys": ["actual"],
        "decision_facts": [
          {
            "key": "actual",
            "fact": "实际人数",
            "value": value,
            "quote": "actual " + value,
          },
        ],
      } : Json)
  }
  let progress : Json = {
    "schema": "moonproj.delivery-progress.v1",
    "task_id": id,
    "command_id": command,
    "output_path": path,
    "file_notes": [note(path, "24"), note(table, "30")],
  }
  @fs.write_file(
    root + "/.moonproj-progress-" + command + ".json",
    @encoding/utf8.encode(progress.stringify()),
  )
  @async.with_timeout(30000, () => {
    @async.with_task_group(group => {
      let inbox : DeliveryInbox = { group, active: Map([]), }
      inbox.observe(bridge, "http://127.0.0.1:46475", active)
      let completed = native_observation(run, "completed", "")
      if completed is Object(fields) {
        fields["summary"] = "已交回"
        fields["receipt"] = {
          "status": "runtime-completed",
          "command_id": command,
          "session_id": native_text(run, "session_id"),
        }
        fields["evidence_ids"] = ["E"]
        fields["artifact_refs"] = [
          { "path": path, "command_id": command, "evidence_id": "E" },
          { "path": table, "command_id": command, "evidence_id": "E" },
        ]
      }
      native_company_observe(bridge, id, completed)
    })
  })
  let (saved, record) = native_continuation_detail(bridge, id)
  let reports = native_array(
    native_field(native_result_json(saved), "data"),
    "reports",
  )
  guard reports is [report] &&
    native_array(report, "report_files") is [file, other] else {
    raise fail("Expected a single report with two archived files")
  }
  assert_eq(native_text(file, "original"), "interviews 30")
  assert_eq(native_text(other, "replacement"), "actual 30")
  assert_eq(native_text(file, "reply_draft"), "已注明实际人数。")
  assert_true(native_text(other, "gap").contains("actual 24"))
  assert_true(native_text(file, "gap").contains("table.md"))
  assert_eq(
    native_text(file, "sha256"),
    native_context_hash(b"planned 30; actual 24"),
  )
  let archived = native_company_request(
    bridge,
    @http.Get,
    "/api/company/delivery/file/" +
    id +
    "/" +
    native_text(report, "reportGuid") +
    "/" +
    native_text(file, "sha256"),
    Json::null(),
  )
  assert_eq(
    native_text(native_result_json(archived), "data"),
    @base64.encode(b"planned 30; actual 24"),
  )
  assert_false(native_continuation_accepted(record))
  println("Closed-client archived " + id)
}
