///|
// Only the specified revision may extend decision scope. A later answer for
// the identical issue replaces the earlier one without rewriting its report.
pub fn founder_decisions(
  run : Json,
  command : String,
  revision : Json,
) -> Array[Json] {
  if command.is_empty() {
    return []
  }
  let answers = match field(run, "founder_answers") {
    Array(items) => items
    _ =>
      match field(run, "founder_answer") {
        Object(_) as previous => [previous]
        _ => []
      }
  }
  let inherited = if command == text(revision, "command_id") {
    match field(revision, "decision_keys") {
      Array(items) => items
      _ => []
    }
  } else {
    []
  }
  let mut selected : Array[Json] = []
  for answer in answers {
    let key = text(answer, "question_key")
    let question = text(answer, "question")
    if key.is_empty() ||
      (
        text(answer, "command_id") != command &&
        !inherited.contains(Json::string(key))
      ) {
      continue
    }
    if !question.is_empty() {
      selected = selected.filter(a => {
        text(a, "question") != question ||
        field(a, "affected_files") != field(answer, "affected_files")
      })
    }
    selected.push(answer)
  }
  selected
}
