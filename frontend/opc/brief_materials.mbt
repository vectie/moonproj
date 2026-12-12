///|
// Only fingerprints survive draft serialization. The browser never persists
// a second copy of the manuscript or reattaches files by name alone.
fn material_descriptors(files : Array[Json]) -> Array[Json] {
  files.map(f => {
    "name": products_text(f, "name"),
    "sha256": products_text(f, "sha256"),
  })
}

///|
fn materials_need_reselect(draft : DispatchDraft) -> Bool {
  draft.materials
  .map(files => {
    files.is_empty() || files.any(f => products_text(f, "data").is_empty())
  })
  .unwrap_or(false)
}

///|
fn brief_material_update(
  emit : @rabbita.Emit[Msg],
  model : Model,
  action : DispatchDraftMsg,
) -> (Cmd, Model) {
  guard dispatch_active_draft(model) is Some(draft) &&
    model.dispatch_task_form_open &&
    (
      draft.state == "editing" ||
      (draft.state == "retryable" && materials_need_reselect(draft))
    ) else {
    return (none, model)
  }
  let previous = draft.materials.unwrap_or([])
  match action {
    ChooseMaterials =>
      (
        @cmd.custom_cmd(scheduler => {
          packet_pick((data, err) => {
            scheduler.add(emit(DraftAction(MaterialsRead(draft.id, data, err))))
          })
        }),
        model,
      )
    MaterialsRead(id, data, err) if id == draft.id => {
      let raw = @json.parse(data) catch { _ => Json::null() }
      guard raw is Array(items) && !items.is_empty() else {
        return (none, { ..model, notice: err, })
      }
      let files : Array[Json] = []
      for item in items {
        let data = products_text(item, "data")
        let bytes = @base64.decode(data) catch {
          _ =>
            return (
              none,
              { ..model, notice: "文件读取失败，请重选。", },
            )
        }
        files.push({
          "name": products_text(item, "name"),
          "data": data,
          "sha256": @crypto.bytes_to_hex_string(@crypto.sha256(bytes)),
        })
      }
      let selected = if materials_need_reselect(draft) {
        let ordered = previous.filter_map(f => {
          files
          .filter(x => {
            products_text(x, "name") == products_text(f, "name") &&
            products_text(x, "sha256") == products_text(f, "sha256")
          })
          .get(0)
        })
        if ordered.length() != previous.length() ||
          files.length() != ordered.length() {
          return (
            none,
            {
              ..model,
              notice: "文件与草稿中的版本不同，请重选原件。",
            },
          )
        }
        ordered
      } else {
        files
      }
      dispatch_save_draft(emit, { ..model, notice: "", }, {
        ..draft,
        materials: Some(selected),
        note: "已选材料，尚未开工。",
      })
    }
    PrimaryMaterial(name) if draft.state == "editing" &&
      previous.any(f => products_text(f, "name") == name) => {
      let files = previous.filter(f => products_text(f, "name") == name) +
        previous.filter(f => products_text(f, "name") != name)
      dispatch_save_draft(emit, model, { ..draft, materials: Some(files), })
    }
    ClearMaterials if draft.state == "editing" =>
      dispatch_save_draft(emit, { ..model, notice: "", }, {
        ..draft,
        materials: None,
        note: "已取消选择。",
      })
    _ => (none, model)
  }
}

///|
fn brief_material_view(
  emit : @rabbita.Emit[Msg],
  draft : DispatchDraft,
) -> @html.Html {
  let pinned = draft.source_reference
    .unwrap_or("")
    .has_prefix("moonproj:files:")
  if pinned && draft.task_type != Some("key_node") {
    return @html.nothing
  }
  let files = draft.materials.unwrap_or([])
  div(class="brief-materials") <| [
    if pinned {
      p(draft.observed_problem.unwrap_or("保留上轮主稿"))
    } else {
      @html.nothing
    },
    if files.is_empty() || materials_need_reselect(draft) {
      secondary_button(
        emit,
        DraftAction(ChooseMaterials),
        if files.is_empty() {
          if pinned {
            "补充参考材料"
          } else {
            "添加工作材料"
          }
        } else {
          "重选原文件"
        },
      )
    } else {
      @html.nothing
    },
    if pinned && !files.is_empty() {
      div <| [
        p(
          "补充参考：" +
          files.map(f => products_text(f, "name")).join("、"),
        ),
        if draft.state == "editing" {
          secondary_button(emit, DraftAction(ClearMaterials), "取消选择")
        } else {
          @html.nothing
        },
      ]
    } else if !files.is_empty() {
      div(class="field") <| [
        label(attrs=@html.Attrs::build().for_("brief-primary"), "主稿"),
        @html.select(
          id="brief-primary",
          on_change=emit.map(name => DraftAction(PrimaryMaterial(name))),
        ) <| files.mapi((i, f) => {
          @html.option(
            value=products_text(f, "name"),
            selected=i == 0,
            products_text(f, "name"),
          )
        }),
        if files.length() > 1 {
          p(
            "参考：" +
            files[1:].to_owned().map(f => products_text(f, "name")).join("、"),
          )
        } else {
          @html.nothing
        },
        if draft.state == "editing" {
          secondary_button(emit, DraftAction(ClearMaterials), "取消选择")
        } else {
          @html.nothing
        },
      ]
    } else {
      @html.nothing
    },
  ]
}
