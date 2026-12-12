///|
struct ReportPacket {
  studio : PacketStudio
  feedback : String
  copy : Json
  file_source : String
  draft : Json
  busy : Bool
  note : String
  message : String
}

///|
fn packet_initial() -> ReportPacket {
  {
    studio: studio_initial(),
    feedback: "",
    copy: Json::null(),
    file_source: "",
    draft: Json::null(),
    busy: false,
    note: "",
    message: "",
  }
}

///|
enum PacketMsg {
  Studio(StudioMsg)
  OpenCopy(String, Json)
  ImportCopy
  CopyRead(String, Int32, Json, Bool, String)
  Pick
  Picked(String, Int32, String, String)
  Note(String)
  MapFile(Int32, String)
  Save
  Saved(String, Int32, String, String)
  DiscardPacket
  Download(String, Json)
  DownloadSource(String, String, Json)
  Received(String, Int32, Json, String)
  Accept(String)
  StartFrom(String, Int32)
  NextFrom(String, Int32)
}

///|
fn packet_files(report : Json) -> Array[Json] {
  dispatch_continuation_array(report, "report_files")
}

///|
fn packet_verified(file : Json, data : String) -> Bool {
  let bytes = @base64.decode(data) catch { _ => return false }
  !bytes.is_empty() &&
  @crypto.bytes_to_hex_string(@crypto.sha256(bytes)) ==
  dispatch_json_text(file, "sha256")
}

///|
fn packet_parent(model : Model) -> String {
  let from_task = products_text(model.dispatch_offer_task, "parentTaskGuid")
  if from_task.is_empty() {
    products_text(
      objective_metadata(model.today, model.dispatch_task_id),
      "parentTaskGuid",
    )
  } else {
    from_task
  }
}

///|
fn packet_reports(model : Model) -> Array[Json] {
  let state = model.dispatch_continuation
  if state.task_id != model.dispatch_task_id ||
    state.actor != model.dispatch_task_actor_id ||
    state.selection != model.dispatch_task_selection {
    return []
  }
  let promised = !@task_evidence.founder_expected(
    model.dispatch_task_acceptance,
  ).is_empty()
  state.report_records.filter(r => {
    !packet_files(r).is_empty() || (promised && job_team_report(r))
  })
}

///|
fn packet_update(
  emit : @rabbita.Emit[Msg],
  model : Model,
  action : PacketMsg,
) -> (Cmd, Model) {
  let task = model.dispatch_task_id
  let selection = model.dispatch_task_selection
  let packet = model.packet
  if task.is_empty() {
    return (none, model)
  }
  fn change(state : ReportPacket) -> (Cmd, Model) {
    (none, { ..model, packet: state, })
  }
  fn notice(msg : String) -> (Cmd, Model) {
    change({ ..packet, busy: false, message: msg, })
  }
  fn prepare(files : Json, names : String) -> (Cmd, Model) {
    let nonce = dispatch_command_nonce()
    let draft : Json = {
      "report_id": "FILES-" + nonce,
      "idempotency_key": "packet-" + nonce,
      "task_id": task,
      "project_id": model.dispatch_task_project_id,
      "progress_pct": 100,
      "report_date": dispatch_today(),
      "input_files": files,
      "evidence_ids": ["user-files:" + nonce],
    }
    change({
      ..packet_initial(),
      copy: packet.copy,
      draft: dispatch_report_with_source(draft, model),
      note: names,
    })
  }
  match action {
    Studio(msg) => studio_update(emit, model, msg)
    CopyRead(id, n, request, read, body) => {
      if id != task || selection != n {
        return (none, model)
      }
      let result = @json.parse(body) catch { _ => Json::null() }
      let name = products_text(request, "name")
      if name.is_empty() || products_text(result, "name") != name {
        let issue = products_text(result, "error")
        return notice(
          if issue.is_empty() {
            "副本不可用。请下载编辑后手动添加版本。"
          } else {
            issue
          },
        )
      }
      let idle = { ..model, packet: { ..packet, busy: false, message: "", }, }
      if read {
        let files = dispatch_continuation_array(result, "files")
        let digest = products_text(result, "sha256")
        if digest == products_text(request, "sha256") ||
          !files.any(f => {
            products_text(f, "name") == name &&
            products_text(f, "sha256") == digest
          }) ||
          !files.all(f => packet_verified(f, products_text(f, "data"))) {
          return notice(
            "未能确认整套版本，请检查 MoonDesk 保存状态后重试。",
          )
        }
        let note = if files.length() > 1 {
          "已修改 " +
          name +
          "，沿用同版其余 " +
          (files.length() - 1).to_string() +
          " 份文件。"
        } else {
          "已修改 " + name
        }
        return prepare(Json::array(files), note)
      }
      let url = job_copy_url(
        products_text(result, "desk_url"),
        products_text(result, "path"),
      )
      if url.is_empty() {
        return notice(
          "MoonDesk 链接不可用。请下载编辑后手动添加版本。",
        )
      }
      let copy : Json = {
        "request": request,
        "url": url,
        "changed": products_field(result, "changed"),
      }
      let ready = { ..idle, packet: { ..idle.packet, copy, }, }
      if model.page == Workspace && model.workspace.job == task {
        workspace_update(emit, ready, Pane("materials"))
      } else {
        (none, ready)
      }
    }
    Picked(id, n, _, _) | Saved(id, n, _, _) | Received(id, n, _, _) if id !=
      task ||
      n != selection => (none, model)
    Saved(_, _, report, response) => {
      if dispatch_json_text(packet.draft, "report_id") != report {
        return (none, model)
      }
      if dispatch_result_text(response, "task_report", "aggregate_id") != report ||
        dispatch_result_text(response, "task_report", "state") != "observed" {
        return notice(
          "尚未确认保存。刷新查看已存版本，或重试同一请求。",
        )
      }
      (
        @cmd.batch([
          emit(RefreshDispatchTask(task, selection)),
          if model.page == Workspace {
            emit(TodayAction(RefreshTasks))
          } else {
            none
          },
        ]),
        {
          ..model,
          packet: {
            ..packet_initial(),
            message: "已保存候选版，未验收或发送。",
          },
        },
      )
    }
    Received(_, _, file, body) => {
      let result = @json.parse(body) catch { _ => Json::null() }
      let data = dispatch_json_text(result, "data")
      if !packet_verified(file, data) {
        return notice("此版文件缺失或校验失败，请重试。")
      }
      (
        @cmd.custom_cmd(_ => {
          packet_download(dispatch_json_text(file, "name"), data)
        }),
        { ..model, packet: { ..packet, busy: false, message: "", }, },
      )
    }
    _ if packet.busy => (none, model)
    OpenCopy(source, file) =>
      job_copy_request(
        emit,
        model,
        {
          "file_source": source,
          "name": products_field(file, "name"),
          "sha256": products_field(file, "sha256"),
          "authority": dispatch_task_authority(model, "project:task:update"),
        },
        false,
      )
    ImportCopy =>
      job_copy_request(
        emit,
        model,
        products_field(packet.copy, "request"),
        true,
      )
    Download(report, file) =>
      packet_update(emit, model, DownloadSource(task, report, file))
    DownloadSource(origin, report, file) => {
      let path = packet_file_path(origin, report, file)
      (
        @http.get(path).expect_text(result => {
          emit(
            PacketAction(Received(task, selection, file, result.unwrap_or(""))),
          )
        }),
        {
          ..model,
          packet: {
            ..packet,
            busy: true,
            message: "正在核对文件版本…",
          },
        },
      )
    }
    DiscardPacket => change(packet_initial())
    NextFrom(report, index) => founder_next_round(emit, model, report, index)
    StartFrom(report, index) => {
      if !packet_reports(model).any(r => {
          products_text(r, "reportGuid") == report &&
          packet_files(r).get(index) is Some(_)
        }) ||
        model.dispatch_run is Some(_) ||
        !dispatch_can_start(model) {
        return (none, model)
      }
      let key = task + "/" + report + "/" + index.to_string()
      if dispatch_guidance_identity(model) &&
        model.dispatch_guidance.start_body is Some(body) &&
        products_text(body, "file_source") != key {
        return notice(
          "已有启动请求，请先刷新查看使用的版本。",
        )
      }
      update_model(emit, StartDispatchTask, {
        ..model,
        packet: { ..packet, file_source: key, },
      })
    }
    Note(note) => change({ ..packet, note, })
    MapFile(index, name) => {
      let files = dispatch_continuation_array(packet.draft, "input_files").copy()
      guard packet.draft is Object(draft) &&
        files.get(index) is Some(Object(file)) &&
        (
          name.is_empty() ||
          @task_evidence.founder_expected(model.dispatch_task_acceptance).contains(
            name,
          )
        ) else {
        return (none, model)
      }
      let next = file.copy()
      next["fulfills"] = Json::string(name)
      files[index] = Json::object(next)
      let body = draft.copy()
      body["input_files"] = Json::array(files)
      change({ ..packet, draft: Json::object(body), })
    }
    Accept(report) => {
      if !packet_reports(model).any(r => {
          dispatch_json_text(r, "reportGuid") == report
        }) {
        return (none, model)
      }
      let (_, selected) = dispatch_continuation_update(
        emit,
        SelectReport(report),
        model,
      )
      if selected.dispatch_task_report_id != report ||
        !dispatch_can_accept_report(selected) {
        return notice(
          "当前来源与报告不一致，请刷新并核对版本。",
        )
      }
      let parent = packet_parent(model)
      if parent.is_empty() {
        return (emit(AcceptDispatchTask), selected)
      }
      objective_accept(emit, selected, parent, task)
    }
    _ if dispatch_task_inspection_only(model) ||
      !model.dispatch_task_pending_action.is_empty() => (none, model)
    Pick =>
      (
        @cmd.custom_cmd(scheduler => {
          packet_pick((data, error) => {
            scheduler.add(
              emit(PacketAction(Picked(task, selection, data, error))),
            )
          })
        }),
        model,
      )
    Picked(_, _, data, error) => {
      let files = @json.parse(data) catch { _ => return notice(error) }
      guard files is Array(items) && !items.is_empty() else {
        return notice(error)
      }
      let names = items
        .map(item => dispatch_json_text(item, "name"))
        .join("、")
      prepare(files, names)
    }
    Save => {
      guard packet.draft is Object(fields) &&
        dispatch_json_text(packet.draft, "task_id") == task &&
        !packet.note.trim().is_empty() else {
        return notice("请说明这版交付内容。")
      }
      let body = fields.copy()
      body["summary"] = Json::string(packet.note)
      let report = dispatch_json_text(packet.draft, "report_id")
      (
        @http.post(
          "/api/company/plan/tasks/" + dispatch_url_encode(task) + "/report",
        )
        .with_json(Json::object(body))
        .expect_text(result => {
          emit(
            PacketAction(Saved(task, selection, report, result.unwrap_or(""))),
          )
        }),
        {
          ..model,
          packet: { ..packet, busy: true, message: "正在保存候选版…", },
        },
      )
    }
  }
}

///|
fn packet_accepted_id(model : Model) -> String {
  let result = products_field(
    objective_metadata(model.today, packet_parent(model)),
    "objective_result",
  )
  if products_text(result, "task_id") == model.dispatch_task_id {
    products_text(result, "report_id")
  } else if model.dispatch_continuation.task_id == model.dispatch_task_id {
    model.dispatch_continuation.accepted_report_id
  } else {
    ""
  }
}

///|
fn packet_delivered_without_run(model : Model) -> Bool {
  model.dispatch_run is None &&
  !packet_reports(model).is_empty() &&
  !packet_accepted_id(model).is_empty()
}
