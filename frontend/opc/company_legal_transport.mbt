///|
fn legal_review_url(id : String) -> String {
  legal_reviews_url +
  "/" +
  dispatch_url_encode(id).replace_all(old="%3A", new=":")
}

///|
fn legal_load(emit : @rabbita.Emit[Msg], state : LegalWorkspace) -> Cmd {
  let url = if state.loading_more {
    legal_reviews_url + "?after=" + dispatch_url_encode(state.next_cursor)
  } else {
    legal_reviews_url
  }
  company_setup_get(url, (status, body) => {
    emit(LegalAction(Read(state.generation, state.read_request, status, body)))
  })
}

///|
fn legal_load_contracts(
  emit : @rabbita.Emit[Msg],
  state : LegalWorkspace,
) -> Cmd {
  company_setup_get("/api/company/contracts", (status, body) => {
    emit(
      LegalAction(
        ContractsRead(state.generation, state.read_request, status, body),
      ),
    )
  })
}

///|
fn legal_export(emit : @rabbita.Emit[Msg], state : LegalWorkspace) -> Cmd {
  company_setup_get(legal_review_url(state.selected) + "/request", (
    status,
    body,
  ) => {
    emit(
      LegalAction(
        Exported(
          state.generation,
          state.export_request,
          state.selected,
          status,
          body,
        ),
      ),
    )
  })
}

///|
fn legal_post(
  emit : @rabbita.Emit[Msg],
  state : LegalWorkspace,
  command : LegalCommand,
) -> Cmd {
  @cmd.custom_cmd(scheduler => {
    company_setup_fetch(command.path, "POST", command.key, command.body, (
      status,
      body,
    ) => {
      scheduler.add(
        emit(LegalAction(Posted(state.generation, command.key, status, body))),
      )
    })
  })
}

///|
fn legal_run_expert(
  emit : @rabbita.Emit[Msg],
  state : LegalWorkspace,
  review : Json,
) -> Cmd {
  let path = legal_review_url(state.selected) + "/expert-draft"
  let body : Json = {
    "source_sha256": dispatch_json_field(review, "source_sha256"),
  }
  @cmd.custom_cmd(scheduler => {
    company_setup_fetch_for(path, "POST", "", body.stringify(), 145000, (
      status,
      raw,
    ) => {
      scheduler.add(
        emit(
          LegalAction(
            ExpertReturned(state.generation, state.expert_request, status, raw),
          ),
        ),
      )
    })
  })
}

///|
// This file picker is local. The reducer validates the packet and requires
// separate confirmation before any of its contents reach the company server.
fn legal_pick_findings(receive : (Int32, String) -> Unit) -> Unit {
  let input = @web.element("input")
  input.set_with_string("type", "file")
  input.set_with_string("accept", ".json,application/json")
  input.set_with_string("hidden", true)
  let mut done = false
  fn finish(code : Int32, raw : String) {
    if done {
      return
    }
    done = true
    @web.run(input, "remove", [])
    receive(code, raw)
  }
  @web.on(input, "cancel", _ => finish(0, ""))
  @web.on(input, "change", _ => {
    let files = @web.get(input, "files")
    if @web.absent(files) {
      return finish(0, "")
    }
    let file : @js.Value = files.get_with_index(0)
    if @web.absent(file) {
      return finish(0, "")
    }
    let size : Double = file.get_with_string("size")
    if size > 131072.0 {
      return finish(2, "")
    }
    fn decode(buffer : @js.Value) {
      let decoder = @web.construct("TextDecoder", [
        @web.val("utf-8"),
        @web.json({ "fatal": true }),
      ])
      let raw : String = @web.call(decoder, "decode", [buffer]).cast()
      finish(1, raw)
    }
    let ok = @web.attempt(
      () => {
        @web.run(
          @web.call(@web.call(file, "arrayBuffer", []), "then", [
            @web.val(decode),
          ]),
          "catch",
          [@web.val(() => finish(3, ""))],
        )
        true
      },
      false,
    )
    if !ok {
      finish(3, "")
    }
  })
  @web.run(@web.get(@web.document(), "body"), "appendChild", [input])
  if !@web.attempt(
      () => {
        @web.run(input, "click", [])
        true
      },
      false,
    ) {
    finish(3, "")
  }
}

///|
fn legal_open_picker(emit : @rabbita.Emit[Msg], state : LegalWorkspace) -> Cmd {
  @cmd.custom_cmd(scheduler => {
    legal_pick_findings((status, body) => {
      scheduler.add(
        emit(
          LegalAction(
            FindingsRead(state.generation, state.file_request, status, body),
          ),
        ),
      )
    })
  })
}

///|
fn legal_utf8_size(text : String) -> Int32 {
  @utf8.encode(text).length()
}
