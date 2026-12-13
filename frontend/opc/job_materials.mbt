///|
fn workspace_has_materials(task : Json) -> Bool {
  !dispatch_continuation_array(task_materials(task), "files").is_empty()
}

///|
fn job_materials(model : Model) -> Json {
  task_materials(model.dispatch_offer_task)
}

///|
fn task_materials(task : Json) -> Json {
  let run = products_field(task, "execution")
  if run is Object(_) {
    products_field(run, "file_input")
  } else {
    products_field(task, "materials")
  }
}

///|
fn workspace_material_pane(model : Model) -> Bool {
  model.page == Workspace &&
  !model.workspace.job.is_empty() &&
  model.dispatch_task_id == model.workspace.job &&
  workspace_current_job(model)
  .map(job => workspace_source(model, job).is_empty())
  .unwrap_or(false) &&
  workspace_has_materials(model.dispatch_offer_task)
}

///|
fn job_material_view(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  let input = job_materials(model)
  let supplement = products_field(input, "supplement")
  section(class="job-materials") <| [
    h3("工作材料"),
    ..material_rows(emit, model, input, false),
    ..material_rows(emit, model, supplement, true),
  ]
}

///|
fn material_rows(
  emit : @rabbita.Emit[Msg],
  model : Model,
  input : Json,
  reference_only : Bool,
) -> Array[@html.Html] {
  let task = products_text(input, "task_id")
  let report = products_text(input, "report_id")
  dispatch_continuation_array(input, "files").map(file => {
    let name = products_text(file, "name")
    let primary = products_text(file, "role") == "primary"
    div(class="material-row") <| [
      span(if primary { "主稿" } else { "参考" }),
      button(
        type_="button",
        class="button button-secondary",
        attrs=@html.Attrs::build().title(
          "下载原件 · " + products_text(file, "sha256"),
        ),
        on_click=emit(PacketAction(DownloadSource(task, report, file))),
        "下载 " + name,
      ),
      workspace_reader(emit, model, task, report, file),
      if reference_only {
        @html.nothing
      } else {
        job_copy_button(emit, model, "", file)
      },
    ]
  })
}

///|
fn job_copy_url(reference : String, path : String) -> String {
  @web.attempt(
    () => {
      let url = @web.url(reference)
      let book = @web.query(url, "workspace")
      guard @web.text(url, "protocol") == "http:" &&
        @web.text(url, "hostname") is ("127.0.0.1" | "localhost" | "[::1]") &&
        @web.text(url, "port") is ("4201" | "4199") &&
        @web.text(url, "username").is_empty() &&
        @web.text(url, "password").is_empty() &&
        @web.text(url, "pathname") == "/" &&
        book.has_prefix("book-") &&
        path.has_prefix("wiki/moonproj-work/") else {
        return ""
      }
      url.set_with_string("search", "")
      @web.param(url, "workspace", book)
      @web.param(url, "activity", "wiki")
      @web.param(url, "path", path)
      url.set_with_string("hash", "")
      @web.text(url, "href")
    },
    "",
  )
}

///|
fn job_copy_request(
  emit : @rabbita.Emit[Msg],
  model : Model,
  body : Json,
  read : Bool,
) -> (Cmd, Model) {
  let task = model.dispatch_task_id
  let selection = model.dispatch_task_selection
  if !(body is Object(_)) ||
    model.packet.draft is Object(_) ||
    dispatch_task_inspection_only(model) ||
    !packet_accepted_id(model).is_empty() {
    return (none, model)
  }
  let operation = if read { "read-copy" } else { "open-copy" }
  (
    @http.post(
      "/api/company/plan/tasks/" + dispatch_url_encode(task) + "/" + operation,
    )
    .with_json(body)
    .expect_text(r => {
      emit(PacketAction(CopyRead(task, selection, body, read, r.unwrap_or(""))))
    }),
    {
      ..model,
      packet: {
        ..model.packet,
        busy: true,
        message: if read {
          "正在取回已保存修改…"
        } else {
          "正在准备工作副本…"
        },
      },
    },
  )
}

///|
fn job_copy_button(
  emit : @rabbita.Emit[Msg],
  model : Model,
  source : String,
  file : Json,
) -> @html.Html {
  if model.packet.draft is Object(_) ||
    dispatch_task_inspection_only(model) ||
    !packet_accepted_id(model).is_empty() ||
    model.dispatch_task_workspace.is_empty() {
    return @html.nothing
  }
  let name = products_text(file, "name")
  let selected = products_field(model.packet.copy, "request")
  if products_text(selected, "file_source") == source &&
    products_field(selected, "sha256") == products_field(file, "sha256") &&
    products_text(selected, "name") == name {
    return job_copy_view(emit, model)
  }
  button(
    type_="button",
    class="button button-secondary button-small",
    attrs=@html.Attrs::build()
      .aria_label("在 MoonDesk 编辑副本 · " + name)
      .title("在 MoonDesk 编辑副本 · " + name),
    on_click=emit(PacketAction(OpenCopy(source, file))),
    "编辑副本",
  )
}

///|
fn job_copy_view(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  let packet = model.packet
  let url = products_text(packet.copy, "url")
  if url.is_empty() ||
    packet.draft is Object(_) ||
    dispatch_task_inspection_only(model) ||
    !packet_accepted_id(model).is_empty() {
    return @html.nothing
  }
  div(class="material-row") <| [
    if products_field(packet.copy, "changed") is True {
      span("已保留上次修改")
    } else {
      @html.nothing
    },
    if model.page == Workspace {
      secondary_button(
        emit,
        WorkspaceAction(Pane("materials")),
        "返回 MoonDesk",
      )
    } else {
      a(
        href=url,
        target=Blank,
        attrs=@html.Attrs::build().rel("noopener noreferrer"),
        "在 MoonDesk 打开",
      )
    },
    secondary_button(emit, PacketAction(ImportCopy), "取回已保存修改"),
  ]
}
