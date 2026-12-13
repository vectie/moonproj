///|
fn pair_value(v : Json) -> String {
  match v {
    Null => ""
    String(s) => s
    _ => integer(v).to_string()
  }
}

///|
fn revisions(s : Snapshot, controls : Array[Controls]) -> Unit {
  let draft = new_draft()
  let root = id("revision-previous")
  let mut saved : Comparison? = None
  fn status(msg : String) {
    message("revision-status", msg)
  }
  fn render() {
    for c in controls {
      empty(c.history)
    }
    empty(root)
    guard saved is Some(session) else {
      return message(
        "revision-summary", "No previous review loaded. Current review decisions are independent.",
      )
    }
    let prior = session.previous
    let annotations = array(session.review, "annotations")
    let pairs = session.pairing
    let used = pairs.map(integer).filter(n => n >= 0)
    let added = pairs.filter(v => v is String("added")).length()
    let pending = pairs.filter(v => v is Null).length()
    let remaining = prior.rows.length() -
      used.length() -
      session.removed.length()
    let reviewer = label(text(session.review, "reviewer"), "(blank label)")
    message(
      "revision-summary",
      "Historical reviewer: \{reviewer}. \{used.length()-1} paired rows; \{added} marked added; \{session.removed.length()} marked removed; \{pending} unresolved current rows; \{remaining} unresolved previous rows. Labels and relationships are reviewer assertions, not verified provenance. No current review state was copied.",
    )
    for i, row in s.rows {
      let panel = controls[i].history
      show(panel, "h3", "Previous-plan review comparison")
      if i > 0 {
        let choice = control(
          panel,
          "revision-pair-\{i}",
          "Explicitly pair this current row with a previous row",
          "",
          choices=Some([]),
        )
        option(choice, "", "Unresolved: no previous row selected")
        option(choice, "added", "Mark as added in this revision")
        for j, old in prior.rows {
          if old.kind == row.kind {
            let title = label(text(old.data, "name"), text(old.data, "summary"))
            option(
              choice,
              j.to_string(),
              "Previous #\{old.position+1} / \{old.id} / \{title}",
            )
          }
        }
        set(choice, pair_value(pairs[i]))
        @web.on(choice, "change", event => {
          if !@web.absent(@web.get(event, "stopPropagation")) {
            @web.run(event, "stopPropagation", [])
          }
          let candidate = pairs.copy()
          candidate[i] = match value(choice) {
            "" => Json::null()
            "added" => Json::string("added")
            raw =>
              match (@json.parse(raw) catch { _ => Json(-1) }) {
                Number(n, ..) => Json(n)
                _ => Json(-1)
              }
          }
          ignore(
            check_pairing(
              s,
              prior,
              candidate,
              session.removed.map(n => Json(n)),
            ) catch {
              Invalid(msg) => {
                set(choice, pair_value(pairs[i]))
                return status(msg + " Unpair or unmark the previous row first.")
              }
            },
          )
          pairs[i] = candidate[i]
          draft.changed()
          render()
          status(
            "Pairing changed. Inspect both complete rows and their linked context. Current review notes and states are unchanged.",
          )
        })
      }
      let j = integer(pairs[i])
      if j < 0 {
        show(
          panel,
          "p",
          if pairs[i] is String("added") {
            "Marked ADDED by reviewer. This row still needs a fresh review."
          } else {
            "UNRESOLVED current row. Matching template IDs do not establish identity."
          },
        )
        continue
      }
      let old = prior.rows[j]
      let annotation = annotations[j]
      show(
        panel,
        "p",
        "Explicit reference pairing only. Historical state: " +
        text(annotation, "state") +
        "; never a decision on this current plan.",
      )
      show(
        panel,
        "pre",
        "Historical reviewer note:\n" +
        label(text(annotation, "note"), "(no note supplied)"),
      )
      show(panel, "p", difference(old, row))
      if i > 0 {
        show(
          panel,
          "p",
          "Previous \{row.kind} position \{old.position+1} → current position \{row.position+1}" +
          (if old.position != row.position {
            " (POSITION CHANGED)."
          } else {
            " (same position; not identity proof)."
          }),
        )
      }
      show(panel, "pre", "PREVIOUS row:\n" + pretty(old.data))
      show(panel, "pre", "CURRENT row:\n" + pretty(row.data))
      if i > 0 {
        show(
          panel,
          "pre",
          "PREVIOUS linked context:\n" + pretty(context(prior, old)),
        )
        show(
          panel,
          "pre",
          "CURRENT linked context:\n" + pretty(context(s, row)),
        )
      }
    }
    for j, row in prior.rows {
      if used.contains(j) {
        continue
      }
      let card = add(root, "section")
      let removed = session.removed.contains(j)
      let annotation = annotations[j]
      let title = label(
        text(row.data, "name"),
        label(text(row.data, "summary"), label(row.id, "scope and budget")),
      )
      show(
        card,
        "h3",
        (if removed {
          "REMOVED (reviewer assertion): "
        } else {
          "UNPAIRED previous row: "
        }) +
        row.kind +
        ": " +
        title,
      )
      show(card, "pre", pretty(row.data))
      show(card, "p", "Historical state: " + text(annotation, "state"))
      show(card, "pre", label(text(annotation, "note"), "(no note supplied)"))
      button(
        card,
        "revision-remove-\{j}",
        if removed {
          "Undo removed label"
        } else {
          "Mark previous row as removed"
        },
        () => {
          if removed {
            session.removed = session.removed.filter(v => v != j)
          } else {
            session.removed.push(j)
            session.removed.sort()
          }
          draft.changed()
          render()
          status(
            "Previous row label changed. No plan row or review decision was changed.",
          )
        },
      )
    }
  }
  for key in ["revision-load", "revision-resume"] {
    load_files(key, "revision-status", draft, files => {
      let validated = comparison(s, files[0].1, key == "revision-resume")
      if draft.dirty &&
        !confirm(
          "Replace unsaved revision pairings? Current review notes will remain unchanged.",
        ) {
        return
      }
      saved = Some(validated)
      draft.dirty = false
      render()
      status(
        "Historical feedback loaded as reference only. Template IDs are regenerated positional slots. Pair rows explicitly and review the current plan independently; no approval or current decision was carried forward.",
      )
    })
  }
  action(id("revision-save"), "revision-status", () => {
    guard saved is Some(session) else {
      raise Invalid("Load a previous review first.")
    }
    let packet : Json = {
      "schema": "moonproj.plan-review-revision.v1",
      "source_template": s.source,
      "previous_review": session.review,
      "pairing": session.pairing,
      "removed": session.removed,
    }
    ignore(comparison(s, packet, true))
    if too_large(packet) {
      raise Invalid("Revision comparison exceeds 40 MB.")
    }
    save(packet, "plan-review-revision.json")
    status(
      "Comparison download requested. Verify the file. It contains both full plans, historical notes and your pairings. Save current review notes separately.",
    )
  })
  watch(id("revision-clear"), "click", () => {
    if draft.dirty &&
      !confirm(
        "Clear unsaved revision pairings? Current review notes will remain unchanged.",
      ) {
      return
    }
    draft.generation += 1
    saved = None
    draft.dirty = false
    render()
    status("Historical reference cleared. Current review notes are unchanged.")
  })
  render()
}
