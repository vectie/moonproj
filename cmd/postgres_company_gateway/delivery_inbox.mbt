///|
// The gateway outlives a browser. Track only work already admitted by its
// owner. The durable task/report remain the sole record; no startup scan.
priv struct DeliveryInbox {
  group : @async.TaskGroup[Unit]
  active : Map[String, String]
}

///|
fn inbox_task(result : ProxyResult) -> Json {
  if result.status != 200 {
    return Json::null()
  }
  let root = native_result_json(result) catch { _ => return Json::null() }
  native_field(native_field(root, "data"), "task")
}

///|
fn inbox_command(task : Json, actor : String) -> String {
  let run = native_field(task, "execution")
  if !native_coordinated(task) ||
    native_text(task, "created_by") != actor ||
    native_continuation_accepted(task) ||
    !native_bool(run, "dispatched") {
    return ""
  }
  match native_text(run, "control_state") {
    "revising" =>
      native_text(
        native_field(native_field(run, "revision_request"), "snapshot"),
        "command_id",
      )
    "active" | "" =>
      if ["running", "queued", "waiting_approval", "runtime_unavailable"].contains(
          native_text(run, "state"),
        ) ||
        !native_text(task, "delivery_report_error").is_empty() {
        native_text(run, "command_id")
      } else {
        ""
      }
    _ => ""
  }
}

///|
fn DeliveryInbox::observe(
  self : DeliveryInbox,
  bridge : NativeBridge,
  uri : String,
  result : ProxyResult,
) -> Unit {
  let task = inbox_task(result)
  let id = native_text(task, "taskGuid")
  let command = inbox_command(task, bridge.actor)
  if !valid_identifier(id) || !valid_identifier(command) {
    return
  }
  self.follow(bridge.actor + "/" + id, command, () => {
    let result = native_refresh_task(bridge, uri, id, watch_command=command)
    let latest = inbox_task(result)
    if result.status >= 500 ||
      native_text(native_field(latest, "execution"), "state") ==
      "runtime_unavailable" ||
      !native_text(latest, "delivery_report_error").is_empty() ||
      !native_text(native_field(latest, "execution"), "control_error").is_empty() {
      raise fail("unconfirmed")
    }
    inbox_command(latest, bridge.actor) == command
  })
}

///|
fn DeliveryInbox::follow(
  self : DeliveryInbox,
  key : String,
  command : String,
  step : async () -> Bool,
  delay~ : Int32 = 5000,
) -> Unit {
  if self.active.get(key) == Some(command) {
    return
  }
  self.active[key] = command
  self.group.spawn_bg(
    () => {
      defer (if self.active.get(key) == Some(command) {
        self.active.remove(key)
      })
      let mut retries = 0
      while self.active.get(key) == Some(command) {
        @async.sleep(delay * (1 << retries))
        if self.active.get(key) != Some(command) {
          break
        }
        try step() catch {
          _ => {
            retries += 1
            if retries >= 3 {
              break
            }
          }
        } noraise {
          true => retries = 0
          false => break
        }
      }
    },
    allow_failure=true,
  )
}
