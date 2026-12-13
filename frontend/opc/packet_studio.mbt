///|
#derive(Eq)
enum StudioMode {
  Review
  Release
  Recipe
}

///|
struct PacketStudio {
  report : String
  mode : StudioMode
  values : Map[String, String]
  token : String
  files : Array[Json]
}

///|
fn studio_initial() -> PacketStudio {
  { report: "", mode: Review, values: Map([]), token: "", files: [], }
}

///|
fn PacketStudio::value(self : PacketStudio, key : String) -> String {
  self.values.get(key).unwrap_or("")
}

///|
enum StudioMsg {
  Open(StudioMode, String)
  Field(String, String)
  Close
  Delegate(Int32)
  Build
  Read(String, String)
  Edited(String, String, String)
  SaveRecipe
}

///|
fn packet_file_path(origin : String, report : String, file : Json) -> String {
  "/api/company/delivery/file/" +
  dispatch_url_encode(origin) +
  "/" +
  dispatch_url_encode(report) +
  "/" +
  dispatch_url_encode(products_text(file, "sha256"))
}

///|
fn studio_edit(input : String, done : (String, String) -> Unit) -> Unit {
  let failure = "无法生成新版，请重试或在 MoonDesk 编辑副本。"
  fn revise(loaded : @js.Value) -> @js.Value {
    let parsed = @web.call(@web.global("JSON"), "parse", [@web.val(input)])
    @web.call(loaded, "revisePacket", [parsed])
  }
  fn ok(files : @js.Value) {
    done(@web.string(@web.call(@web.global("JSON"), "stringify", [files])), "")
  }
  fn failed(e : @js.Value) {
    done(
      "",
      if !@web.absent(e) && @web.text(e, "name") == "Error" {
        @web.text(e, "message")
      } else {
        failure
      },
    )
  }
  if !@web.attempt(
      () => {
        let loading = @web.call(@web.window(), "moonprojLoadPacketEdits", [])
        let editing = @web.call(loading, "then", [@web.val(revise)])
        @web.run(editing, "then", [@web.val(ok), @web.val(failed)])
        true
      },
      false,
    ) {
    done("", failure)
  }
}

///|
fn studio_open(mode : StudioMode, report : Json) -> PacketStudio {
  let form = {
    ..studio_initial(),
    mode,
    report: products_text(report, "reportGuid"),
  }
  if mode == Review && job_team_report(report) {
    for i, file in packet_files(report) {
      let key = i.to_string()
      let original = products_text(file, "original")
      let changed = products_text(file, "replacement")
      if !original.is_empty() && !changed.is_empty() && original != changed {
        form.values["was" + key] = original
        form.values["before" + key] = changed
        form.values["after" + key] = changed
      }
      if form.value("reply").is_empty() {
        form.values["reply"] = products_text(file, "reply_draft")
      }
    }
  }
  form
}

///|
// A revision contains retained files and possibly a new reply as well as edits.
fn studio_revision_summary(files : Array[Json], feedback : String) -> String {
  let changed = []
  let added = []
  for file in files {
    let name = products_text(file, "name")
    let base = products_text(file, "base_sha256")
    if base.is_empty() {
      added.push(name)
    } else if base != products_text(file, "sha256") {
      changed.push(name)
    }
  }
  let parts = []
  if !changed.is_empty() {
    parts.push("已修改：" + changed.join("、"))
  }
  if !added.is_empty() {
    parts.push("新增：" + added.join("、"))
  }
  if parts.is_empty() {
    parts.push("文件未变")
  }
  if !feedback.trim().is_empty() {
    parts.push("待核对：" + feedback)
  }
  parts.join("。")
}

///|
fn studio_roles(model : Model) -> Array[CharterRole] {
  workspace_standing_agents(model).filter(r => r.status == "active")
}

///|
fn studio_instruction(model : Model) -> String {
  let form = model.packet.studio
  let role = studio_roles(model).filter(r => r.id == form.value("role")).get(0)
  let parts = [form.value("feedback").trim().to_owned()]
  if role is Some(r) {
    parts.push("请按「" + r.name + "」的职责复核：" + r.mission)
    if !r.skill_ref.is_empty() {
      parts.push("可用时参考方法：" + r.skill_ref)
    }
    if !r.limits.is_empty() {
      parts.push("边界：" + r.limits.join("；"))
    }
    parts.push(
      "指出最值得追问的一处、依据和推荐改法。负责人说明取舍。",
    )
  }
  if parts.length() > 1 || !parts[0].is_empty() {
    parts.push(
      "同步修订受影响的成果，逐份附一处原句和改后文字，拟好给对方的回复。",
    )
  }
  parts.filter(s => !s.is_empty()).join("\n")
}

///|
fn studio_can_revise(model : Model, id : String) -> Bool {
  id == model.dispatch_task_report_id &&
  delivery_coordinated(model) &&
  delivery_run_state(model) == "completed" &&
  dispatch_report_matches_selection(model)
}

///|
// Entries are fetched in manifest order, only after an explicit save/download.
// One token owns the whole operation; a late read can't edit another selection.
fn studio_update(
  emit : @rabbita.Emit[Msg],
  model : Model,
  action : StudioMsg,
) -> (Cmd, Model) {
  let packet = model.packet
  let form = packet.studio
  let accepted = packet_accepted_id(model)
  let task = model.dispatch_task_id
  let id = match action {
    Open(_, id) => id
    _ => form.report
  }
  fn show(next : PacketStudio, note : String, cmd : Cmd) -> (Cmd, Model) {
    (
      cmd,
      {
        ..model,
        packet: {
          ..packet,
          studio: next,
          busy: !next.token.is_empty(),
          message: note,
        },
      },
    )
  }
  fn issue(note : String) -> (Cmd, Model) {
    show({ ..form, token: "", files: [], }, note, none)
  }
  match action {
    Read(token, _) | Edited(token, _, _) if token.is_empty() ||
      token != form.token => return (none, model)
    Read(_, _) | Edited(_, _, _) => ()
    _ if packet.busy => return (none, model)
    Close => return show(studio_initial(), "", none)
    _ => ()
  }
  let records = packet_reports(model)
  let adopted = !accepted.is_empty() && id == accepted
  guard records.filter(r => products_text(r, "reportGuid") == id) is [record] &&
    (adopted || (accepted.is_empty() && records.get(0) == Some(record))) &&
    packet.draft is Null else {
    return show(
      studio_initial(),
      "当前版本已变化，请重新选择。",
      none,
    )
  }
  let files = packet_files(record)
  match action {
    Open(mode, _) => {
      if !adopted && mode != Review {
        return (none, model)
      }
      show(studio_open(mode, record), "", none)
    }
    Field(key, value) => {
      let values = form.values.copy()
      values[key] = value
      show({ ..form, values, }, "", none)
    }
    Close => (none, model)
    SaveRecipe => issue(save_service(model))
    Delegate(index) => {
      let feedback = studio_instruction(model)
      if !adopted && feedback.is_empty() {
        return issue("请先填写意见或选择复核角色。")
      }
      let clean = { ..model, packet: { ..packet_initial(), feedback, }, }
      if adopted {
        packet_update(emit, clean, NextFrom(id, index))
      } else if studio_can_revise(model, id) {
        update_model(emit, DeliveryAction(PrepareFixes(feedback)), {
          ..clean,
          packet: packet_initial(),
        })
      } else if model.dispatch_run is None {
        packet_update(emit, clean, StartFrom(id, index))
      } else {
        issue("请刷新后核对当前团队状态。")
      }
    }
    Edited(_, data, error) => {
      if !error.is_empty() {
        return issue(error)
      }
      let (_, ready) = packet_update(
        emit,
        { ..model, packet: packet_initial(), },
        Picked(task, model.dispatch_task_selection, data, ""),
      )
      let summary = studio_revision_summary(
        dispatch_continuation_array(ready.packet.draft, "input_files"),
        form.value("feedback"),
      )
      packet_update(emit, ready, Note(summary))
    }
    Build | Read(_, _) => {
      let send = form.mode == Release
      if send != adopted || form.mode == Recipe {
        return issue("交付版已变化，请重新打开。")
      }
      let chosen = files
        .mapi((i, file) => (i, file))
        .filter(pair => {
          !send || form.value("include" + pair.0.to_string()) == "yes"
        })
      if chosen.is_empty() ||
        (
          send &&
          (
            form.value("recipient").trim().is_empty() ||
            form.value("message").trim().is_empty()
          )
        ) {
        return issue("请填写收件人、说明并选择文件。")
      }
      let loaded = form.files.copy()
      if action is Read(_, body) {
        let (i, file) = chosen[loaded.length()]
        let key = i.to_string()
        let result = @json.parse(body) catch { _ => Json::null() }
        let data = products_text(result, "data")
        if !packet_verified(file, data) {
          return issue(
            products_text(file, "name") + " 校验失败，请重试。",
          )
        }
        loaded.push({
          "name": products_field(file, "name"),
          "data": data,
          "sha256": products_field(file, "sha256"),
          "fulfills": products_text(file, "fulfills"),
          "edit": {
            "before": form.value("before" + key),
            "after": form.value("after" + key),
          },
        })
      }
      let token = if form.token.is_empty() {
        dispatch_command_nonce()
      } else {
        form.token
      }
      if chosen.get(loaded.length()) is Some((_, file)) {
        let read = @http.get(packet_file_path(task, id, file)).expect_text(result => {
          emit(PacketAction(Studio(Read(token, result.unwrap_or("")))))
        })
        return show(
          { ..form, token, files: loaded, },
          "正在核对 " + products_text(file, "name") + "…",
          read,
        )
      }
      if send {
        let payload = loaded.map(f => {
          let bytes = @base64.decode(products_text(f, "data")) catch {
            _ => b""
          }
          (products_text(f, "name"), bytes)
        })
        let archive = @client_delivery.release(
          payload,
          form.value("recipient"),
          form.value("message"),
        ) catch {
          Invalid(message) => return issue(message)
        }
        return show(
          studio_initial(),
          "已请求下载交付包，尚未发送。",
          @cmd.custom_cmd(_ => {
            packet_download("交付包.zip", @base64.encode(archive))
          }),
        )
      }
      let input : Json = {
        "report": id,
        "files": loaded,
        "reply": form.value("reply"),
      }
      let run = @cmd.custom_cmd(scheduler => {
        studio_edit(input.stringify(), (data, error) => {
          scheduler.add(emit(PacketAction(Studio(Edited(token, data, error)))))
        })
      })
      show({ ..form, token, files: [], }, "正在生成修改副本…", run)
    }
  }
}
