///|
fn office_edits(file : Json, worker : String, command : String) -> Array[Json] {
  dispatch_continuation_array(file, "edits").filter(edit => {
    products_text(edit, "by") ==
    (if worker.is_empty() { "coordinator" } else { "worker" }) &&
    products_text(edit, "worker_id") == worker &&
    products_text(edit, "command_id") == command &&
    !command.is_empty()
  })
}

///|
// Compare the actual receipt, not the stage of the task or a similar filename.
fn office_destination(
  version : String,
  file : Json,
  current : Json,
  accepted : String,
) -> String {
  if version == accepted {
    return "已验收此版"
  }
  let latest = if products_text(current, "reportGuid").is_empty() {
    products_text(current, "report_id")
  } else {
    products_text(current, "reportGuid")
  }
  if latest == version {
    return if accepted.is_empty() {
      "待验收"
    } else {
      "已验收其他版本"
    }
  }
  let label = if accepted == latest && !latest.is_empty() {
    "验收版"
  } else if !accepted.is_empty() {
    return "已验收其他版本"
  } else {
    "新候选版"
  }
  let hash = products_text(file, "sha256")
  for next in packet_files(current) {
    if !hash.is_empty() &&
      products_text(next, "base_report") == version &&
      products_text(next, "base_sha256") == hash &&
      products_text(next, "name") == products_text(file, "name") {
      return label +
        (if products_text(next, "sha256") == hash {
          "沿用了此文件"
        } else {
          "又修改了此文件"
        })
    }
  }
  label + "未确认沿用"
}

///|
fn office_comparison(edit : Json, link : @html.Html) -> @html.Html {
  let before = products_text(edit, "original")
  let after = products_text(edit, "replacement")
  let reason = products_text(edit, "reason")
  div(class="office-edit") <| [
    if before == after || before.trim().is_empty() || after.trim().is_empty() {
      @html.nothing
    } else {
      div(class="office-compare") <| [
        small("修改前"),
        span(before),
        small("修改后"),
        span(after),
      ]
    },
    if reason.is_empty() {
      @html.nothing
    } else {
      p(reason)
    },
    link,
  ]
}

///|
fn office_contribution(
  emit : @rabbita.Emit[Msg],
  model : Model,
  assignment : OfficeAssignment,
  version : String,
  file : Json,
  current : Json,
) -> @html.Html {
  let task = assignment.task
  let worker = assignment.worker
  let edits = office_edits(file, worker, assignment.command)
  let receipt = workspace_receipt(model, task)
  let accepted = if receipt.is_empty() {
    products_text(
      products_field(office_record(model, task), "task"),
      "accepted_report_id",
    )
  } else {
    receipt
  }
  // A goal can adopt an earlier copy while the task has a newer draft.
  let adopted = products_field(
    objective_metadata(model.today, workspace_parent(model, task)),
    "objective_result",
  )
  let destination = if !receipt.is_empty() && !packet_files(adopted).is_empty() {
    adopted
  } else {
    current
  }
  let name = products_text(file, "name")
  let role = if !edits.is_empty() {
    "修改"
  } else if worker.is_empty() {
    "汇总"
  } else {
    "核对"
  }
  let target = job_promised_name(file)
  fn open_version(quote : String) -> @html.Html {
    if model.page != Workspace {
      return @html.nothing
    }
    if !quote.trim().is_empty() {
      packet_passage_lookup(
        task.id,
        version,
        file,
        quote,
        "在交回版中定位",
      )
    } else {
      secondary_button(
        emit,
        WorkspaceAction(Locate(task.id, version, file)),
        "查看交回版",
      )
    }
  }
  let impact = if !edits.is_empty() &&
    edits.all(e => !products_text(e, "reason").is_empty()) {
    ""
  } else if !worker.is_empty() &&
    !products_text(file, "contribution").is_empty() &&
    products_text(file, "worker_id") == worker {
    products_text(file, "contribution")
  } else if !assignment.contributes_to.is_empty() {
    assignment.contributes_to
  } else {
    products_text(file, "change")
  }
  div(class="office-contribution") <| [
    strong(role + " · " + name),
    small(
      (if name == target { "" } else { "对应 " + target + " · " }) +
      office_destination(version, file, destination, accepted),
    ),
    if edits.is_empty() {
      let before = products_text(file, "original")
      let after = products_text(file, "replacement")
      if !before.trim().is_empty() &&
        !after.trim().is_empty() &&
        before != after {
        div <| [
          small("团队改动"),
          office_comparison(file, @html.nothing),
        ]
      } else if !products_text(file, "passage").is_empty() {
        p("依据 · " + products_text(file, "passage"))
      } else if impact.is_empty() {
        p("未记录修改前后的原文。")
      } else {
        @html.nothing
      }
    } else {
      div <| edits.map(edit => {
        office_comparison(
          edit,
          open_version(products_text(edit, "replacement")),
        )
      })
    },
    if impact.is_empty() {
      @html.nothing
    } else {
      p(impact)
    },
    if edits.is_empty() {
      open_version(products_text(file, "replacement"))
    } else {
      @html.nothing
    },
  ]
}
