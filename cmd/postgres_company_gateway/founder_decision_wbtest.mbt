///|
test "active clarification matches the exact session and question and never approves" {
  let run : Json = {
    "state": "running",
    "command_id": "C",
    "session_id": "S",
    "workspace": "/book",
  }
  let task = continuation_test_field(delivery_test_task(), "execution", run)
  let note = continuation_test_field(
    delivery_progress_test_note(task, "C"),
    "needs_user",
    "Use the new sample?",
  )
  let progress = native_delivery_progress_projection(task, "C", note)
  let key = native_text(progress, "question_key")
  let scoped = native_delivery_progress_projection(
    task,
    "C",
    continuation_test_field(note, "affected_files", ["稿.docx", "表.md"]),
  )
  assert_true(native_text(scoped, "question_key") != key)
  let body : Json = { "question_key": key, "instruction": "Keep original" }
  let panel : Json = {
    "session_id": "S",
    "context": { "book_root": "/book", "active_command_id": "C" },
  }
  let steer = founder_steer(task, progress, body, panel)
  assert_eq(native_text(steer, "command"), "steer")
  assert_eq(steer, founder_steer(task, progress, body, panel))
  try
    founder_steer(
      task,
      progress,
      body,
      continuation_test_field(panel, "session_id", "other"),
    )
  catch {
    _ => ()
  } noraise {
    _ => assert_true(false)
  }
  let answered = continuation_test_field(run, "founder_answer", {
    "command_id": "C",
    "question_key": key,
    "answer": "Keep original",
  })
  let resolved = native_delivery_progress_projection(
    continuation_test_field(task, "execution", answered),
    "C",
    note,
  )
  assert_eq(native_text(resolved, "needs_user"), "")
  assert_eq(native_text(resolved, "answer"), "Keep original")
}

///|
async test "list projects the coordinator question and exact output evidence without a provider" {
  let root = @fs.tmpdir(prefix="mp-evidence-")
  defer (@fs.rmdir(root, recursive=true) catch { _ => () })
  let path = ".moonproj-deliveries/work/coordinator/final.md"
  let run : Json = {
    "state": "running",
    "workspace": root,
    "command_id": "run",
    "founder_answers": [
      { "command_id": "run", "question_key": "answer1" },
      { "command_id": "old", "question_key": "stale" },
    ],
    "workers": [
      {
        "worker_id": "research",
        "child_command_id": "child",
        "terminal": true,
        "successful": true,
      },
    ],
    "artifact_refs": [{ "path": path, "command_id": "run", "evidence_id": "E" }],
    "evidence_ids": ["E"],
  }
  let task : Json = {
    "taskGuid": "work",
    "delivery_mode": "coordinated",
    "execution": run,
  }
  @fs.write_file(
    root + "/.moonproj-progress-run.json",
    @encoding/utf8.encode(delivery_progress_test_note(task, "run").stringify()),
  )
  let quiet = founder_questions(native_json_result(200, { "items": [task] }))
  let brief = native_field(
    native_array(native_result_json(quiet), "items")[0],
    "delivery_progress",
  )
  assert_eq(native_text(brief, "now"), "Checking methods")
  assert_eq(native_array(brief, "contributions").length(), 1)
  assert_false(brief.stringify().contains("private"))
  let note : Json = {
    "schema": "moonproj.delivery-progress.v1",
    "task_id": "work",
    "command_id": "run",
    "needs_user": "Confirm the source",
    "output_path": path,
    "file_notes": [
      {
        "path": path,
        "worker_id": "research",
        "change": "revised methods",
        "edits": [
          {
            "by": "worker",
            "worker_id": "research",
            "command_id": "untrusted",
            "original": " 30 ",
            "replacement": " 24 ",
            "reason": "report the actual sample",
          },
          {
            "by": "worker",
            "worker_id": "unknown",
            "original": "a",
            "replacement": "b",
          },
          { "by": "coordinator", "original": "x", "replacement": "y" },
          { "by": "coordinator", "original": "x", "replacement": "x" },
        ],
        "passage": "chapter 3",
        "decision_keys": ["stale", "answer1", "unknown"],
        "criteria": ["Show the interview scope"],
      },
    ],
  }
  @fs.write_file(
    root + "/.moonproj-progress-run.json",
    @encoding/utf8.encode(note.stringify()),
  )
  let result = founder_questions(native_json_result(200, { "items": [task] }))
  let progress = native_field(
    native_array(native_result_json(result), "items")[0],
    "delivery_progress",
  )
  assert_eq(native_text(progress, "needs_user"), "Confirm the source")
  assert_true(native_field(progress, "file_notes") is Null)
  let progress = native_delivery_progress(task)
  native_delivery_write_once(root, path, "result")
  let files = native_delivery_capture(task, run, progress)
  assert_eq(native_text(files[0], "child_command_id"), "child")
  let edits = native_array(files[0], "edits")
  assert_eq(edits.length(), 2)
  assert_eq(native_text(edits[0], "command_id"), "child")
  assert_eq(native_text(edits[0], "original"), " 30 ")
  assert_eq(native_text(edits[0], "reason"), "report the actual sample")
  assert_eq(native_text(edits[1], "command_id"), "run")
  assert_eq(native_text(files[0], "passage"), "chapter 3")
  assert_eq(native_field(files[0], "decision_keys"), (["answer1"] : Json))
  assert_eq(
    native_field(files[0], "criteria"),
    (["Show the interview scope"] : Json),
  )
  let missing = native_delivery_capture(
    task,
    continuation_test_field(run, "workers", []),
    progress,
  )
  assert_true(native_field(missing[0], "worker_id") is Null)
  assert_eq(native_array(missing[0], "edits"), [edits[1]])
}

///|
test "only identical evidence and affected files carry an answer into a revision" {
  let task = delivery_test_task()
  let note = continuation_test_field(
    delivery_progress_test_note(task, "C"),
    "needs_user",
    "人数？",
  )
  let key = founder_question_key(note, "C")
  let answer : Json = {
    "question_key": key,
    "question": "人数？",
    "answer": "实际 24 人",
    "command_id": "C",
  }
  let run : Json = {
    "command_id": "C",
    "founder_answers": [answer, { "question_key": "stale", "command_id": "X" }],
  }
  let job = continuation_test_field(task, "execution", run)
  let snapshot = native_delivery_revision_snapshot(
    job,
    {
      "prior_command_id": "C",
      "key": "rev",
      "file_input": { "files": [{ "name": "改稿.md" }] },
    },
    Json::null(),
  )
  assert_true(native_text(snapshot, "input_text").contains("实际 24 人"))
  assert_true(native_text(snapshot, "input_text").contains("改稿.md"))
  assert_eq(native_field(snapshot, "decision_keys"), ([key] : Json))
  let next = continuation_test_field(
    job,
    "execution",
    continuation_test_field(run, "revision_request", { "snapshot": snapshot }),
  )
  let command = native_text(snapshot, "command_id")
  let repeated = continuation_test_field(
    note,
    "command_id",
    Json::string(command),
  )
  assert_eq(
    native_text(
      native_delivery_progress_projection(next, command, repeated),
      "needs_user",
    ),
    "",
  )
  let changed = continuation_test_field(
    repeated, "evidence", "新记录：25 人",
  )
  assert_eq(
    native_text(
      native_delivery_progress_projection(next, command, changed),
      "needs_user",
    ),
    "人数？",
  )
}

///|
test "a complete packet with conflicting actual counts is not checked" {
  let answers : Array[Json] = [
    { "question_key": "k", "affected_files": ["论文.md", "表.md"] },
  ]
  let facts = Map([])
  let paper : Json = { "name": "论文.md", "decision_keys": ["k"] }
  let table : Json = { "name": "表.md", "decision_keys": ["k"] }
  let claim = (n : String) => {
    (
      {
        "decision_facts": [
          { "key": "k", "fact": "实际", "value": n, "quote": "实际 " + n },
        ],
      } : Json)
  }
  founder_check_facts(
    paper,
    @encoding/utf8.encode("计划 30，实际 24"),
    claim("24"),
    answers,
    facts,
  )
  assert_eq(native_text(paper, "gap"), "")
  founder_check_facts(
    table,
    @encoding/utf8.encode("实际 30"),
    claim("30"),
    answers,
    facts,
  )
  assert_true(native_text(table, "gap").contains("实际 24"))
  assert_true(native_text(paper, "gap").contains("表.md"))
  let false_quote : Json = { "name": "假.md", "decision_keys": ["k"] }
  founder_check_facts(
    false_quote,
    @encoding/utf8.encode("实际 30"),
    claim("24"),
    answers,
    facts,
  )
  assert_true(native_text(false_quote, "gap").contains("未在本版找到"))
}
