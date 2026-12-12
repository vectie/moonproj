///|
// A worker's assertion is not evidence of the text in an output. Check
// short literal claims at capture, without rereading the book on every view.
fn founder_fact_gap(file : Json, issue : String) -> Unit {
  if file is Object(fields) {
    let prior = native_text(file, "gap")
    let gap = if prior.is_empty() { issue } else { prior + "；" + issue }
    fields["gap"] = Json::string(gap[:1200].to_owned())
  }
}

///|
fn founder_check_facts(
  file : Json,
  bytes : Bytes,
  row : Json,
  answers : Array[Json],
  seen : Map[String, Json],
) -> Unit {
  let name = native_text(file, "name")
  if ![".md", ".txt", ".csv", ".tsv"].any(x => name.to_lower().has_suffix(x)) {
    return
  }
  for answer in answers {
    let key = native_text(answer, "question_key")
    if native_array(answer, "affected_files").length() < 2 ||
      !native_array(file, "decision_keys").contains(Json::string(key)) {
      continue
    }
    let claims = native_array(row, "decision_facts").filter(c => {
      native_text(c, "key") == key
    })
    if claims.is_empty() {
      founder_fact_gap(file, "缺跨文件决定的原文对照")
      continue
    }
    for claim in claims {
      let label = native_text(claim, "fact").trim().to_owned()
      let value = native_text(claim, "value").trim().to_owned()
      let quote = native_text(claim, "quote").trim().to_owned()
      if label.is_empty() ||
        value.is_empty() ||
        !quote.contains(value) ||
        bytes.find(@encoding/utf8.encode(quote)[:]) is None {
        founder_fact_gap(
          file,
          "未在本版找到决定依据：「" + quote + "」",
        )
        continue
      }
      let id = key + "/" + label
      match seen.get(id) {
        Some(previous) if native_text(previous, "value") != value => {
          let peer = native_field(previous, "file")
          founder_fact_gap(
            file,
            label +
            "「" +
            quote +
            "」与 " +
            native_text(peer, "name") +
            "「" +
            native_text(previous, "quote") +
            "」不一致",
          )
          if native_text(peer, "name") != name {
            founder_fact_gap(peer, label + " 与 " + name + " 不一致")
          }
        }
        None => seen[id] = { "file": file, "value": value, "quote": quote }
        _ => ()
      }
    }
  }
}
