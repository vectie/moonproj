///|
/// Export replaces the single source token with an encoded, inert JSON string.
fn main {
  run_sheet("__MOONPROJ_EXACT_TEMPLATE__")
}

///|
fn run_sheet(source : String) -> Unit {
  let s = snapshot(source) catch {
    Invalid(msg) => return message("status", msg)
  }
  let root = id("review")
  let reviewer = id("reviewer")
  let draft = new_draft()
  let controls : Array[Controls] = []
  for i, row in s.rows {
    let section = add(root, "section")
    let title = if i == 0 {
      "Scope and budget"
    } else {
      row.kind +
      ": " +
      label(text(row.data, "name"), label(text(row.data, "summary"), row.id))
    }
    show(section, "h2", title)
    show(section, "pre", pretty(row.data))
    let state = control(
      section,
      "review-\{i}",
      "Review state",
      "not-reviewed",
      choices=Some(states),
    )
    let note = control(section, "review-\{i}-note", "Review notes", "")
    let reply = add(section, "div")
    let history = add(section, "div")
    for name in ["input", "change"] {
      @web.on(history, name, e => @web.run(e, "stopPropagation", []))
    }
    controls.push({ state, note, reply, history, })
  }
  for name in ["input", "change"] {
    watch(root, name, () => draft.changed())
  }
  watch(reviewer, "input", () => draft.changed())
  action(id("save"), "status", () => {
    let annotations : Array[Json] = []
    for i, c in controls {
      annotations.push({
        "kind": s.rows[i].kind,
        "id": s.rows[i].id,
        "state": value(c.state),
        "note": value(c.note),
      })
    }
    let data = validated_review(s, {
      "schema": "moonproj.plan-review-notes.v1",
      "source_template": source,
      "reviewer": value(reviewer),
      "annotations": annotations,
    })
    save(data, "plan-review-notes.json", formatted=true)
    message(
      "status", "Download requested. Verify the file was saved before closing. No approval or company state changed.",
    )
  })
  fn restore(review : Json) {
    let notes = array(review, "annotations")
    set(reviewer, text(review, "reviewer"))
    for i, c in controls {
      set(c.state, text(notes[i], "state"))
      set(c.note, text(notes[i], "note"))
      empty(c.reply)
    }
    message("reply-status", "")
    draft.dirty = false
  }
  load_files("load", "status", draft, files => {
    let review = validated_review(s, files[0].1)
    if draft.dirty &&
      !confirm("Replace current review notes with this saved file?") {
      return
    }
    restore(review)
    message(
      "status", "Saved review restored for this exact plan snapshot. It is not a company approval.",
    )
  })
  load_files("reply-load", "reply-status", draft, files => {
    let reply = validated_reply(s, files[0].1)
    if draft.dirty &&
      !confirm(
        "Replace current review notes with the original review in this response packet? Save your edits first.",
      ) {
      return
    }
    let review = field(reply, "review")
    restore(review)
    for response in array(reply, "responses") {
      let i = index(response, "annotation_index")
      let original = array(review, "annotations")[i]
      let panel = controls[i].reply
      show(panel, "h3", "Preparer response to the original submitted review")
      show(panel, "p", "Original reviewer state: " + text(original, "state"))
      show(panel, "pre", label(text(original, "note"), "(no note supplied)"))
      show(
        panel,
        "p",
        "Self-declared preparer: " +
        label(text(reply, "preparer"), "(blank label)") +
        "; disposition: " +
        text(response, "disposition"),
      )
      show(
        panel,
        "pre",
        label(text(response, "response"), "(no response supplied yet)"),
      )
    }
    message(
      "reply-status",
      "Responses loaded for " +
      label(text(review, "reviewer"), "(blank reviewer label)") +
      ". Edit review states/notes above each reply, then download review notes JSON. Replies refer to the original submission; no change is applied to the plan and no agreement or approval is inferred. Keep this response packet for reply context.",
    )
    message(
      "status", "Original submitted review restored. Save revised notes separately before closing.",
    )
  })
  revisions(s, controls)
  inbox(s)
}
