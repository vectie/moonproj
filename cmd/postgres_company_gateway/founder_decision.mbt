///|
fn founder_command_running(task : Json) -> Bool {
  if !native_coordinated(task) || native_continuation_accepted(task) {
    return false
  }
  let run = native_field(task, "execution")
  if !["", "active", "revising"].contains(native_text(run, "control_state")) {
    return false
  }
  let command = native_delivery_progress_command(task)
  if command == native_text(run, "command_id") {
    native_text(run, "control_state") != "revising" &&
    native_text(run, "state") == "running"
  } else {
    native_array(task, "continuations").any(c => {
      native_text(c, "command_id") == command &&
      native_text(c, "state") == "running"
    })
  }
}

///|
// Read only local notes for running jobs. No session calls, task-by-task HTTP
// requests or reconciliation on the company overview.
async fn founder_questions(result : ProxyResult) -> ProxyResult noraise {
  let data = native_result_json(result) catch { _ => return result }
  let mut changed = false
  for task in native_array(data, "items") {
    if task is Object(fields) && founder_command_running(task) {
      let progress = native_delivery_progress(task)
      if progress is Object(_) {
        // The map needs assignments, not full passages or revision drafts.
        let brief : Map[String, Json] = Map([])
        for
          key in [
            "schema", "task_id", "command_id", "now", "next", "contributions", "needs_user",
            "question_key", "answer",
          ] {
          brief[key] = native_field(progress, key)
        }
        fields["delivery_progress"] = Json::object(brief)
        changed = true
      }
    }
  }
  if changed {
    native_json_result(result.status, data)
  } else {
    result
  }
}

///|
fn founder_steer(
  task : Json,
  progress : Json,
  body : Json,
  panel : Json,
) -> Json raise GatewayError {
  let run = native_field(task, "execution")
  let command = native_delivery_progress_command(task)
  let key = native_text(progress, "question_key")
  let answer = native_text(body, "instruction").trim().to_owned()
  let context = native_field(panel, "context")
  if !founder_command_running(task) ||
    !valid_identifier(command) ||
    native_text(progress, "command_id") != command ||
    key.is_empty() ||
    native_text(body, "question_key") != key ||
    native_text(progress, "needs_user").is_empty() ||
    native_text(panel, "session_id") != native_text(run, "session_id") ||
    native_text(context, "book_root") != native_text(run, "workspace") ||
    native_text(context, "active_command_id") != command {
    raise GatewayError::InvalidInput(
      "问题或执行已变化，请刷新后再回答。",
    )
  }
  if answer.is_empty() || answer.length() > 4000 {
    raise GatewayError::InvalidInput("请填写 1 至 4000 字的回答。")
  }
  {
    "protocol": "mooncode.v1",
    "command": "steer",
    "session_id": native_field(run, "session_id"),
    "model": native_field(run, "model"),
    "book_root": native_field(run, "workspace"),
    "packet": { "command_id": "answer-" + key },
    "text": "Founder clarification for " +
    command +
    " only. No additional permissions or external approval. Apply it to the affected work, clear the resolved question and update progress.\nQuestion: " +
    native_text(progress, "needs_user") +
    "\nAffected files: " +
    native_field(progress, "affected_files").stringify() +
    "\nFor each affected file include change, passage and this key in file_notes[].decision_keys only if applied; otherwise report the gap. Key: " +
    key +
    "\nAnswer: " +
    answer,
  }
}

///|
async fn founder_send_answer(
  bridge : NativeBridge,
  uri : String,
  id : String,
  body : Json,
) -> ProxyResult raise GatewayError {
  let (detail, task) = native_continuation_detail(bridge, id)
  if detail.status != 200 {
    return detail
  }
  if native_text(task, "created_by") != bridge.actor ||
    native_field(body, "authority") != native_delivery_authority(bridge, task) {
    return native_json_result(403, {
      "error": "仅工作创建人可回答此问题。",
    })
  }
  let run = native_field(task, "execution")
  let question = native_delivery_progress(task)
  let answer = native_text(body, "instruction").trim().to_owned()
  let key = native_text(body, "question_key")
  if key != "" &&
    key == native_text(question, "question_key") &&
    native_text(question, "answer") == answer &&
    answer != "" {
    return native_delivery_finish_detail(bridge, detail)
  }
  if !founder_command_running(task) {
    return native_json_result(409, {
      "error": "本轮已不在运行，请刷新。",
    })
  }
  let control = native_load_control(uri)
  let base = "/v1/code/sessions/" +
    native_component(native_text(run, "session_id"))
  let panel = native_request(
    control,
    @http.Post,
    base + "/task-controls",
    ({ "action": "inspect", "book_root": native_field(run, "workspace") } : Json).stringify(),
  )
  let steer = founder_steer(task, question, body, panel)
  let result = native_request(
    control,
    @http.Post,
    base + "/turns",
    steer.stringify(),
  )
  if !native_bool(result, "accepted") ||
    native_text(result, "command_id") != "answer-" + key ||
    native_text(result, "session_id") != native_text(run, "session_id") ||
    native_text(result, "book_root") != native_text(run, "workspace") {
    raise GatewayError::Upstream("尚未确认回复，请刷新此工作。")
  }
  let observation = native_observation(run, native_text(run, "state"), "")
  if observation is Object(fields) {
    fields["founder_answer"] = {
      "question_key": key,
      "question": native_field(question, "needs_user"),
      "affected_files": native_field(question, "affected_files"),
      "answer": answer,
      "command_id": native_delivery_progress_command(task),
    }
  }
  native_company_observe(bridge, id, observation)
  let (latest, record) = native_continuation_detail(bridge, id)
  let saved = native_field(native_field(record, "execution"), "founder_answer")
  if native_text(saved, "question_key") != key ||
    native_text(saved, "answer") != answer {
    return native_json_result(409, {
      "error": "未确认记录，请刷新后重试原回答。",
    })
  }
  native_delivery_finish_detail(bridge, latest)
}
