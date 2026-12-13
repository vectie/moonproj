///|
fn load_dispatch_desk_handoff(
  emit : @rabbita.Emit[Msg],
  state : DispatchDeskHandoff,
) -> Cmd {
  let page = dispatch_handoff_current_page()
  let return_to = dispatch_handoff_task_url(page, state.task_id)
  @http.get(
    "/api/company/tasks/" +
    dispatch_url_encode(state.task_id) +
    "/desk-handoff" +
    (if state.follow_up { "?mode=follow_up" } else { "" }),
  ).expect_text(result => {
    emit(
      DeskHandoffAction(
        Loaded(
          state.task_id,
          state.selection,
          state.request,
          page,
          return_to,
          match result {
            Ok(response) => Ok(response)
            Err(error) => Err(error.to_string())
          },
        ),
      ),
    )
  })
}

///|
#cfg(target="js")
fn dispatch_handoff_current_page() -> String {
  @web.page()
}

///|
#cfg(target="js")
fn dispatch_handoff_task_url(page : String, task : String) -> String {
  @web.attempt(
    () => {
      let u = @web.url(page)
      if @web.web_url(u) {
        @web.url_with(page, [("task", task)])
      } else {
        ""
      }
    },
    "",
  )
}

///|
#cfg(target="js")
fn dispatch_build_desk_url(
  origin : String,
  task : String,
  run : String,
  session : String,
  command : String,
  root : String,
  return_to : String,
) -> String {
  @web.attempt(
    () => {
      let u = @web.url(origin)
      let back = @web.url(return_to)
      if !@web.clean_origin(u) ||
        !@web.web_url(back) ||
        @web.text(back, "username") != "" ||
        @web.text(back, "password") != "" ||
        @web.query(back, "task") != task {
        return ""
      }
      @web.url_with(origin, [
        ("activity", "code"),
        ("session", session),
        ("book_root", root),
        ("command", command),
        ("work_task", task),
        ("work_run", run),
        ("work_mode", "inspect"),
        ("return_to", @web.text(back, "href")),
      ])
    },
    "",
  )
}

///|
#cfg(target="js")
fn dispatch_desk_title_url(value : String, title : String) -> String {
  @web.url_with(value, if title == "" { [] } else { [("work_title", title)] })
}

///|
#cfg(target="js")
fn dispatch_navigate_desk(expected_page : String, url : String) -> Unit {
  if !@web.absent(@web.global("location")) && @web.page_matches(expected_page) {
    @web.run(@web.global("location"), "assign", [@web.val(url)])
  }
}

///|
#cfg(target="js")
fn dispatch_desk_follow_up_url(value : String) -> String {
  @web.url_with(value, [("work_mode", "follow_up")])
}

///|
#cfg(target="js")
fn dispatch_desk_accepted_url(value : String, accepted : Bool) -> String {
  @web.url_with(value, [("work_accepted", accepted.to_string())])
}

///|
#cfg(target="js")
fn dispatch_desk_output_url_raw(
  value : String,
  command : String,
  path : String,
  evidence : String,
) -> String {
  @web.url_with(value, [
    ("work_mode", "inspect"),
    ("work_output_command", command),
    ("work_output_path", path),
    ("work_output_evidence", evidence),
  ])
}

///|
fn dispatch_desk_output_url(value : String, output : Json) -> String {
  dispatch_desk_output_url_raw(
    value,
    dispatch_json_text(output, "command_id"),
    dispatch_json_text(output, "path"),
    dispatch_json_text(output, "evidence_id"),
  )
}
