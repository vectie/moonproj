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
