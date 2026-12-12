///|
// A disposable, agent-authored explanation, not a scheduler or completion fact.
fn native_delivery_progress_command(task : Json) -> String {
  let execution = native_field(task, "execution")
  let revision = native_field(
    native_field(execution, "revision_request"),
    "snapshot",
  )
  if !native_text(revision, "command_id").is_empty() {
    native_text(revision, "command_id")
  } else {
    native_text(execution, "command_id")
  }
}

///|
fn founder_question_key(note : Json, command : String) -> String {
  let targets = native_array(note, "affected_files").filter(f => {
    f is String(name) && !name.trim().is_empty()
  })
  native_context_hash(
    @encoding/utf8.encode(
      ToJson::to_json(
        [
          command,
          native_text(note, "needs_user"),
          native_text(note, "evidence"),
          native_text(note, "options"),
          native_text(note, "impact"),
          ..targets.map(f => f.stringify()),
        ],
      ).stringify(),
    ),
  )
}

///|
// Inherit decisions only down this work's revision chain. A newer answer to
// the same question for the same files replaces it, not the original record.
fn founder_scoped_answers(task : Json, command : String) -> Array[Json] {
  let revision = native_field(
    native_field(native_field(task, "execution"), "revision_request"),
    "snapshot",
  )
  @task_evidence.founder_decisions(
    native_field(task, "execution"),
    command,
    revision,
  )
}

///|
fn native_delivery_progress_projection(
  task : Json,
  command : String,
  note : Json,
) -> Json {
  if native_text(note, "schema") != "moonproj.delivery-progress.v1" ||
    native_text(note, "task_id") != native_text(task, "taskGuid") ||
    command.is_empty() ||
    native_text(note, "command_id") != command {
    return Json::null()
  }
  let fields : Map[String, Json] = Map([])
  for
    key in [
      "schema", "task_id", "command_id", "deliverable", "now", "next", "needs_user",
      "output_path", "evidence", "options", "impact",
    ] {
    fields[key] = Json::string(native_text(note, key))
  }
  if !native_text(note, "needs_user").trim().is_empty() {
    let targets = native_array(note, "affected_files").filter(f => {
      f is String(name) && !name.trim().is_empty()
    })
    fields["affected_files"] = Json::array(targets)
    let key = founder_question_key(note, command)
    fields["question_key"] = Json::string(key)
    if founder_scoped_answers(task, command)
      .filter(a => {
        native_text(a, "question_key") ==
        founder_question_key(note, native_text(a, "command_id"))
      })
      .get(0)
      is Some(last) {
      fields["answer"] = native_field(last, "answer")
      fields["needs_user"] = Json::string("")
    }
  }
  fields["output_paths"] = Json::array(
    native_array(note, "output_paths").filter(x => x is String(_)),
  )
  fields["file_notes"] = Json::array(
    native_array(note, "file_notes").map(row => {
      let values : Map[String, Json] = Map([])
      for key in ["path", "fulfills", "change", "passage", "gap", "worker_id"] {
        values[key] = Json::string(native_text(row, key)[:1200].to_owned())
      }
      // Do not truncate a literal used to locate a passage in an editable copy.
      for key in ["original", "replacement", "reply_draft"] {
        let value = native_text(row, key)
        if !value.trim().is_empty() && value.length() <= 1200 {
          values[key] = Json::string(value)
        }
      }
      values["decision_facts"] = Json::array(
        native_array(row, "decision_facts"),
      )
      values["edits"] = Json::array(
        native_array(row, "edits").map(edit => {
          "by": native_text(edit, "by"),
          "worker_id": native_text(edit, "worker_id"),
          "original": native_text(edit, "original"),
          "replacement": native_text(edit, "replacement"),
          "reason": native_text(edit, "reason"),
        }),
      )
      values["decision_keys"] = Json::array(
        native_array(row, "decision_keys").filter(k => k is String(_)),
      )
      values["criteria"] = Json::array(
        native_array(row, "criteria").filter(c => {
          c is String(line) && !line.trim().is_empty()
        }),
      )
      Json::object(values)
    }),
  )
  fields["contributions"] = Json::array(
    native_array(note, "contributions").map(item => {
      let contribution : Map[String, Json] = Map([])
      for key in ["worker_id", "responsibility", "contributes_to"] {
        contribution[key] = Json::string(native_text(item, key))
      }
      Json::object(contribution)
    }),
  )
  Json::object(fields)
}

///|
async fn native_delivery_progress(task : Json) -> Json noraise {
  let command = native_delivery_progress_command(task)
  if !native_coordinated(task) || !valid_identifier(command) {
    return Json::null()
  }
  try {
    let bytes = native_continuation_read_file(
      native_text(native_field(task, "execution"), "workspace"),
      ".moonproj-progress-" + command + ".json",
      65536,
    )
    native_delivery_progress_projection(
      task,
      command,
      @json.parse(@encoding/utf8.decode(bytes)),
    )
  } catch {
    _ => Json::null()
  }
}

///|
fn native_delivery_progress_prompt(task : Json, command : String) -> String {
  if !native_coordinated(task) {
    return ""
  }
  let example : Json = {
    "schema": "moonproj.delivery-progress.v1",
    "task_id": native_text(task, "taskGuid"),
    "command_id": command,
    "deliverable": "Describe the concrete final deliverable, not agent activity",
    "now": "What is actually happening, or what is blocked",
    "next": "The next step toward the integrated deliverable",
    "needs_user": "Only a specific decision or input required from the owner; otherwise empty",
    "evidence": "For a question cite the exact conflicting passages and locations; otherwise empty",
    "options": "Concise alternatives and recommendation, or empty",
    "affected_files": [
      "Exact promised filenames affected by the question; otherwise use []",
    ],
    "impact": "Consequences of the choice; keep unaffected work moving. Clear needs_user once answered.",
    "output_path": "Relative path of the integrated deliverable once written; otherwise empty",
    "output_paths": [
      "All final files only, including output_path. Use distinct filenames under the assigned coordinator directory.",
    ],
    "file_notes": [
      {
        "path": "Exact output path, one entry per file",
        "fulfills": "Promised filename, only if renamed",
        "change": "What specifically changed in this version",
        "original": "For feedback, quote one unique original passage from the pinned version per affected file, otherwise empty",
        "replacement": "Exact corresponding passage ALREADY applied in this output, unique within one paragraph. Both excerpts at most 1200 characters. Otherwise empty",
        "reply_draft": "Once, on the main file only: short recipient-facing response to this feedback, or empty. Do not include internal notes",
        "passage": "Source, section and short quote checked; empty if unknown",
        "gap": "Unresolved issue, or empty",
        "decision_facts": [
          {
            "key": "Applied owner decision key",
            "fact": "Same short fact label across files, e.g. actual interviews (separate from planned)",
            "value": "Exact value including unit",
            "quote": "Verbatim short excerpt from THIS output containing that value",
          },
        ],
        "decision_keys": [
          "Only keys of founder answers actually applied here, otherwise []",
        ],
        "criteria": [
          "Exact lines from the owner's acceptance criteria checked against this passage, excluding the 交付文件 list. Use [] if not checked.",
        ],
        "worker_id": "ID of the specialist who actually checked this file, or empty",
        "edits": [
          {
            "by": "worker for a specialist's applied wording, coordinator for your own edit",
            "worker_id": "Exact author ID from spawn_workers for worker edits only. Never credit a checker as the author",
            "original": "Verbatim text before this change from the input or prior draft",
            "replacement": "Exact text now in the final file; one entry per applied change, even on the first delivery",
            "reason": "Which part of the deliverable this improves and why, in one sentence. Use [] for edits when no pair is known",
          },
        ],
      },
    ],
    "contributions": [
      {
        "worker_id": "Exact ID passed to spawn_workers",
        "responsibility": "Plain-language assignment",
        "contributes_to": "Which part of the final deliverable this improves and why",
      },
    ],
  }
  "\nKeep the owner informed without technical jargon. Before delegating, write " +
  ".moonproj-progress-" +
  command +
  ".json in this coordinator book using this JSON shape: " +
  example.stringify() +
  " Before completing this authorized turn, reopen every promised output. For each shared decision in text outputs, record decision_facts for the same facts in each affected file. Compare actual excerpts across files and to original sources. Keep planned and actual facts distinct. For a missing output, missing evidence, or mismatch, repair it now if supported and recheck. Preserve unrelated author edits. Never invent a cause. If unresolved, identify the file, passage, competing values and why in gap. Use [] for no comparable facts. No extra paid turn or approval." +
  " Check each promise against the actual files and cited passages. Resolve safe omissions before handing back. For feedback, apply the decision across related outputs, preserve unrelated content, and return original, replacement and reply_draft. For a requested reviewer, give one specific challenge, source and recommendation and explain the coordinator's choice in change. Only claim a worker or skill if actually used. Never invent missing facts or rename text as Word; reopen edited documents if possible and disclose unverified results in gap." +
  ". Replace example text with this task's real plan, use the owner's language, and update after delegation, worker results, integration, review, or a blocker. Only list real worker IDs you assign; preserve useful prior contributions. This note explains intent and progress, never certifies completion or acceptance. After all workers are terminal, stop waiting and integrate their substantive results; report a concrete blocker if integration cannot proceed. This note is not the deliverable and must not be listed as a final artifact.\n"
}

///|
fn native_delivery_worker_projection(worker : Json) -> Json {
  let fields : Map[String, Json] = Map([])
  for
    key in [
      "worker_id", "child_session_id", "child_command_id", "child_book_root", "status",
      "terminal", "successful", "terminal_evidence",
    ] {
    fields[key] = native_field(worker, key)
  }
  let output = native_field(worker, "result")
  fields["summary"] = native_field(output, "answer")
  fields["summary_truncated"] = native_field(output, "answer_truncated")
  fields["artifact_references"] = native_field(output, "artifact_references")
  Json::object(fields)
}
