///|
test "retain each decision across polls and retries including the legacy answer" {
  let current : Json = {
    "run_id": "r",
    "task_id": "t",
    "session_id": "s",
    "command_id": "c",
    "state": "running",
    "founder_answer": { "question_key": "one" },
  }
  let observation : Json = {
    "run_id": "r",
    "task_id": "t",
    "session_id": "s",
    "command_id": "c",
    "state": "running",
    "founder_answer": {
      "question_key": "two",
      "affected_files": ["paper", "list"],
    },
  }
  let merged = plan_task_execution_merge(current, observation)
  let replay = plan_task_execution_merge(merged, observation)
  let poll = plan_task_execution_merge(replay, {
    "run_id": "r",
    "task_id": "t",
    "session_id": "s",
    "command_id": "c",
    "state": "running",
  })
  let run = plan_task_execution_public({ "execution": poll })
  guard json_field(run, "founder_answers") is Some(Array([a, b])) else {
    raise fail("history")
  }
  assert_eq(json_text(a, "question_key", ""), "one")
  assert_true(json_field(b, "affected_files") is Some(Array([_, _])))
}
