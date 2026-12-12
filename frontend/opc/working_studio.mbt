///|
// Pass only metadata. The document adapter fetches one verified file at a
// time and can only prefill existing, explicitly confirmed delivery forms.
fn working_files(
  origin : String,
  id : String,
  files : Array[Json],
  kind : String,
) -> Array[Json] {
  files.mapi((i, file) => {
    let source = if kind == "report" {
      origin + "/" + id + "/" + i.to_string()
    } else {
      ""
    }
    {
      "path": packet_file_path(origin, id, file),
      "source": source,
      "report": id,
      "kind": kind,
      "primary": products_text(file, "role") == "primary",
      "name": products_text(file, "name"),
      "sha256": products_text(file, "sha256"),
      "original": products_text(file, "original"),
      "replacement": products_text(file, "replacement"),
      "base": products_text(file, "base_sha256"),
      "passage": products_text(file, "passage"),
      "change": products_text(file, "change"),
      "gap": products_text(file, "gap"),
      "worker": products_text(file, "worker_id"),
    }
  })
}

///|
fn working_manifest(model : Model) -> Json {
  let task = model.dispatch_task_id
  let input = job_materials(model)
  let extra = products_field(input, "supplement")
  let sources = working_files(
    products_text(input, "task_id"),
    products_text(input, "report_id"),
    dispatch_continuation_array(input, "files"),
    "source",
  )
  let references = working_files(
    products_text(extra, "task_id"),
    products_text(extra, "report_id"),
    dispatch_continuation_array(extra, "files"),
    "reference",
  )
  let reports = packet_reports(model)
  let accepted = packet_accepted_id(model)
  let outputs = reports.map(r => {
    let id = products_text(r, "reportGuid")
    (
      {
        "id": id,
        "team": job_team_report(r),
        "files": working_files(task, id, packet_files(r), "report"),
      } : Json)
  })
  let editable = !dispatch_task_inspection_only(model) && accepted.is_empty()
  {
    "task": task,
    "actor": model.dispatch_task_actor_id,
    "project": model.dispatch_task_project_id,
    "sources": [..sources, ..references],
    "reports": outputs,
    "accepted": accepted,
    "execution": products_text(
      products_field(model.dispatch_offer_task, "execution"),
      "command_id",
    ),
    "editable": editable,
    "candidate": editable &&
    model.packet.draft is Null &&
    !model.packet.busy &&
    model.dispatch_task_pending_action.is_empty(),
    "authority": dispatch_task_authority(model, "project:task:update"),
  }
}

///|
fn working_studio_view(emit : @rabbita.Emit[Msg], model : Model) -> @html.Html {
  let id = model.workspace.job
  section(class="job-material-pane working-studio") <| [
    div(
      class="studio-document",
      attrs=@html.Attrs::build().data_set(
        "studio",
        working_manifest(model).stringify(),
      ),
      "",
    ),
    @html.textarea(
      class="studio-bridge",
      rows=1,
      attrs=@html.Attrs::build().aria_label("引用至团队指示"),
      on_input=emit.map(v => {
        WorkspaceAction(Instruct(id, model.workspace.instruction + v))
      }),
      "",
    ),
    @html.textarea(
      class="studio-candidate",
      rows=1,
      attrs=@html.Attrs::build().aria_label("工作稿候选版"),
      on_input=emit.map(v => {
        WorkspaceAction(Candidate(id, model.dispatch_task_selection, v))
      }),
      "",
    ),
    details(class="studio-tools") <| [
      summary("原件下载与 MoonDesk"),
      job_material_view(emit, model),
    ],
  ]
}
