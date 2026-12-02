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
extern "js" fn legal_pick_findings(receive : (Int32, String) -> Unit) =
  #| receive => {
  #|   const input = document.createElement("input");
  #|   input.type = "file";
  #|   input.accept = ".json,application/json";
  #|   input.hidden = true;
  #|   let finished = false;
  #|   const finish = (status, text = "") => {
  #|     if (finished) return;
  #|     finished = true;
  #|     input.remove();
  #|     receive(status, text);
  #|   };
  #|   input.addEventListener("cancel", () => finish(0), { once: true });
  #|   input.addEventListener("change", async () => {
  #|     const file = input.files?.[0];
  #|     if (!file) { finish(0); return; }
  #|     if (file.size > 131072) { finish(2); return; }
  #|     try {
  #|       const text = new TextDecoder("utf-8", { fatal: true }).decode(await file.arrayBuffer());
  #|       finish(1, text);
  #|     } catch (_) { finish(3); }
  #|   }, { once: true });
  #|   document.body.appendChild(input);
  #|   try { input.click(); } catch (_) { finish(3); }
  #| }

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
extern "js" fn legal_utf8_size(text : String) -> Int32 =
  #| text => new TextEncoder().encode(text).byteLength
