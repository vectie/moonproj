///|
// The coordinator describes a check. Neither the filename, a worker receipt nor
// a decision key establishes the truth of a claim in a document.
struct JobReview {
  missing : Array[String]
  gaps : Array[String]
  applied : Array[String]
}

///|
fn job_promised_name(file : Json) -> String {
  let name = products_text(file, "fulfills")
  if name.is_empty() {
    products_text(file, "name")
  } else {
    name
  }
}

///|
fn job_team_report(report : Json) -> Bool {
  let command = products_text(
    products_field(report, "delivery_source"),
    "command_id",
  )
  !command.is_empty() &&
  products_text(report, "reportGuid") == "DELIVERY-" + command
}

///|
fn job_review(
  acceptance : String,
  report : Json,
  execution : Json,
) -> JobReview {
  let missing = founder_missing(acceptance, report)
  let files = packet_files(report)
  let team = job_team_report(report)
  let gaps = []
  let applied = []
  let command = products_text(
    products_field(report, "delivery_source"),
    "command_id",
  )
  for file in files {
    let name = products_text(file, "name")
    let issue = products_text(file, "format_issue")
    let gap = products_text(file, "gap")
    if !issue.is_empty() {
      gaps.push(name + " · " + issue)
    }
    if !team {
      continue
    }
    if !gap.is_empty() {
      gaps.push(name + " · " + gap)
    } else if products_text(file, "passage").trim().is_empty() {
      gaps.push(name + " · 缺核对依据")
    }
  }
  if team && !files.is_empty() {
    let (_, criteria) = founder_checklist(acceptance)
    for line in criteria.split("\n") {
      let expectation = line.trim().to_owned()
      if expectation.is_empty() {
        continue
      }
      if !files.any(f => {
          !products_text(f, "passage").trim().is_empty() &&
          products_text(f, "gap").is_empty() &&
          products_text(f, "format_issue").is_empty() &&
          dispatch_json_strings(f, "criteria").any(c => {
            c.trim() == expectation[:]
          })
        }) {
        gaps.push("未见逐项依据 · " + expectation)
      }
    }
  }
  let answers = match products_field(execution, "founder_answers") {
    Array(items) => items
    _ => [products_field(execution, "founder_answer")]
  }
  for answer in answers {
    let key = products_text(answer, "question_key")
    if key.is_empty() ||
      command.is_empty() ||
      products_text(answer, "command_id") != command {
      continue
    }
    let decision = products_text(answer, "answer")
    let targets = dispatch_json_strings(answer, "affected_files")
    let recorded = files.filter(f => {
      team &&
      dispatch_json_strings(f, "decision_keys").contains(key) &&
      !products_text(f, "change").trim().is_empty() &&
      !products_text(f, "passage").trim().is_empty() &&
      products_text(f, "gap").is_empty() &&
      products_text(f, "format_issue").is_empty()
    })
    if targets.is_empty() {
      gaps.push("决定未注明影响范围 · " + decision)
    }
    for name in targets {
      if !recorded.any(f => job_promised_name(f) == name) {
        gaps.push(name + " · 未见决定落实依据：" + decision)
      }
    }
    for f in recorded {
      applied.push(
        decision +
        " → " +
        products_text(f, "name") +
        " · " +
        products_text(f, "change") +
        "（" +
        products_text(f, "passage") +
        "）",
      )
    }
  }
  { missing, gaps, applied, }
}

///|
fn job_review_for(model : Model, report : Json) -> JobReview {
  job_review(
    model.dispatch_task_acceptance,
    report,
    products_field(model.dispatch_offer_task, "execution"),
  )
}

///|
fn JobReview::fixes(review : JobReview) -> String {
  let lines = review.missing.map(name => "补交 " + name)
  lines.append(review.gaps)
  if lines.is_empty() {
    return ""
  }
  "请保留已确认内容，逐项补齐并注明出处。无法核实的事实请保留缺口。\n" +
  lines.join("\n")
}
