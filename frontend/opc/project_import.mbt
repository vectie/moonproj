///|
priv suberror PlanImportError {
  ImportFailed(String)
}

///|
fn plan_import_source(source : String) -> Json raise PlanImportError {
  let text = if source.has_prefix("\uFEFF") {
    source[1:].to_owned()
  } else {
    source
  }
  @json.parse(text) catch {
    _ => raise ImportFailed("Invalid JSON")
  }
}

///|
fn plan_import_adapter(
  source : String,
  provider : String,
  convert : (String) -> String raise PlanImportError,
) -> String {
  let template = convert(source) catch {
    ImportFailed(reason) => {
      let result : Json = {
        "error": provider + " import: " + reason,
        "template": "",
      }
      return result.stringify()
    }
  }
  let result : Json = { "error": "", "template": template }
  result.stringify()
}

///|
fn plan_import_task(id : String, name : String) -> Json {
  {
    "id": id,
    "name": name,
    "owner": "",
    "milestone": "",
    "cost": "",
    "dependencies": [],
  }
}

///|
fn plan_import_template(
  notes : Array[String],
  tasks : Array[Json],
  role : String,
  overflow : String,
) -> String raise PlanImportError {
  let plan : Json = {
    "format": "moonproj-plan-template/v1",
    "notes": notes.join("\n"),
    "currency": "",
    "limit": "",
    "contingency": "",
    "owners": [
      { "id": "planning-owner", "name": "Planning preparer", "role": role },
    ],
    "tasks": tasks,
    "milestones": [],
    "risks": [],
  }
  let text = plan.stringify()
  if text.length() > 1000000 {
    raise ImportFailed(overflow)
  }
  text
}

///|
/// Preserve the two-space source context in the exported planning notes.
fn plan_source_context(value : Json) -> String {
  @web.string(
    @web.call(@web.global("JSON"), "stringify", [
      @web.json(value),
      @web.json(Json::null()),
      @web.val(2),
    ]),
  )
}

///|
fn github_plan(source : String) -> String raise PlanImportError {
  if source.length() > 1000000 {
    raise ImportFailed("Split exports larger than 1,000,000 characters")
  }
  guard plan_import_source(source) is Array(issues) else {
    raise ImportFailed("Expected a gh issue list JSON array")
  }
  let notes = [
    "GitHub issue planning snapshot", "Only open issues become planning tasks. Assignees, labels, milestones and closed state are source context, not MoonProj assignments or completion evidence. Set owners, milestones, dependencies and budget explicitly. Keep the original export.",
  ]
  let tasks : Array[Json] = []
  let seen : Map[String, Bool] = Map([])
  let ids : Map[String, Bool] = Map([])
  let mut excluded = 0
  for issue in issues {
    guard issue is Object(_) else {
      raise ImportFailed("Expected issue objects")
    }
    guard issue is { "number": Number(n, ..), "title": String(title), .. } &&
      n >= 1.0 &&
      n <= 9007199254740991.0 &&
      n.floor() == n &&
      !title.trim().is_empty() else {
      raise ImportFailed("Each issue needs a positive number and title")
    }
    guard issue is { "url": String(url), .. } else {
      raise ImportFailed("Each issue needs its GitHub issue URL")
    }
    let parts = url.split("/").map(v => v.to_owned()).to_array()
    guard parts is ["https:", "", host, org, repo, "issues", number] &&
      host != "" &&
      org != "" &&
      repo != "" &&
      number == n.to_int64().to_string() else {
      raise ImportFailed("Issue URL and number must match")
    }
    let id = "gh-" + [host, org, repo, number].map(@web.encode).join("-")
    if seen.contains(url) {
      raise ImportFailed("Duplicate issue URL: " + url)
    }
    seen[url] = true
    match products_text(issue, "state") {
      "CLOSED" => {
        excluded += 1
        continue
      }
      "OPEN" => ()
      _ => raise ImportFailed("Issue state must be OPEN or CLOSED")
    }
    match products_field(issue, "body") {
      Null | String(_) => ()
      _ => raise ImportFailed("Issue body must be text")
    }
    fn values(key : String) -> Json raise PlanImportError {
      match products_field(issue, key) {
        Null => Json::array([])
        Array(values) => Json::array(values)
        _ => raise ImportFailed("Issue " + key + " must be an array")
      }
    }
    notes.push("Source issue (preview task ID: " + id + ")")
    notes.push(
      plan_source_context({
        "number": n,
        "title": title,
        "url": url,
        "body": products_text(issue, "body"),
        "assignees": values("assignees"),
        "milestone": products_field(issue, "milestone"),
        "labels": values("labels"),
      }),
    )
    tasks.push(plan_import_task(id, title))
    ids[id] = true
  }
  if tasks.length() == 0 || tasks.length() > 100 {
    raise ImportFailed("Choose between 1 and 100 open issues")
  }
  if tasks.length() != ids.length() {
    raise ImportFailed("Issue identity collision; split exports by repository")
  }
  notes.push(
    "\{tasks.length()} open issues imported; \{excluded} closed issues excluded.",
  )
  plan_import_template(
    notes, tasks, "Assign imported work explicitly", "Converted plan is too large; split the export",
  )
}
