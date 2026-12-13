///|
fn workspace_priority_key(model : Model) -> String {
  let scope = if model.today.scope == "all" {
    ""
  } else {
    model.today.project_id
  }
  "moonproj.priority." +
  dispatch_url_encode(model.today.actor) +
  "/" +
  dispatch_url_encode(scope)
}

///|
fn store_priority(key : String, id : String) -> Unit {
  @web.attempt(
    () => {
      let storage = @web.global("localStorage")
      if id.is_empty() {
        @web.run(storage, "removeItem", [@web.val(key)])
      } else {
        @web.run(storage, "setItem", [@web.val(key), @web.val(id)])
      }
    },
    (),
  )
}

///|
fn read_priority(key : String) -> String {
  @web.read(key, owner=@js.globalThis)
}

///|
// Choose once for the entire portfolio, never once per project. A priority
// is a presentation preference. It cannot start or approve anything.
fn workspace_main_branch(
  model : Model,
  goals : Array[TodayTask],
  jobs : Array[TodayTask],
  spotlight : String,
) -> (String, String) {
  let parents : Map[String, String] = Map([])
  for goal in goals {
    parents[goal.id] = goal.project_id
  }
  let chosen = workspace_chosen(model)
  let mut best = ("", "")
  let mut score = 99
  for item in [..goals, ..jobs] {
    let parent = workspace_parent(model, item)
    let root = if parents.get(parent) == Some(item.project_id) {
      parent
    } else {
      item.id
    }
    if root == chosen {
      return (item.project_id, root)
    }
    let rank = if item.id == spotlight {
      0
    } else if charter_is_critical_task(model.charter, item.id) {
      1
    } else if parents.contains(item.id) {
      if item.status == "done" {
        9
      } else {
        6
      }
    } else if !workspace_question(model, item).is_empty() {
      2
    } else {
      match workspace_job_stage(model, item) {
        "waiting_approval" | "failed" | "runtime_unavailable" => 2
        "running" | "resuming" | "revising" | "queued" | "stopping" => 3
        "submitted" | "review" | "file_review" | "changed" => 4
        "pending" => 5
        _ => 8
      }
    }
    if rank < score {
      score = rank
      best = (item.project_id, root)
    }
  }
  best
}

///|
fn workspace_chosen(model : Model) -> String {
  if model.workspace.priority.is_empty() {
    read_priority(workspace_priority_key(model))
  } else {
    model.workspace.priority
  }
}
