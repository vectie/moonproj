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
  native_delivery_write_once(root, path, "result")
  let files = native_delivery_capture(task, run, progress)
  assert_eq(native_text(files[0], "child_command_id"), "child")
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
}
