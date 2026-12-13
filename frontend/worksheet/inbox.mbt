///|
fn inbox(s : Snapshot) -> Unit {
  let root = id("inbox")
  let preparer = id("preparer")
  let filter = id("inbox-filter")
  let draft = new_draft()
  let mut reviews : Array[Json] = []
  let mut responses : Array[Json] = []
  fn status(v : String) {
    message("inbox-status", v)
  }
  fn summary() {
    let pending = responses.filter(unresolved).length()
    message(
      "inbox-summary",
      "\{reviews.length()} review files; \{responses.length()} feedback items; \{pending} need action. Answered/not-adopted are preparer labels, not reviewer agreement or approval.",
    )
  }
  fn render() {
    empty(root)
    summary()
    let overview = add(root, "div")
    for i, item in reviews {
      let review = field(item, "review")
      let counts : Map[String, Int32] = Map([])
      for row in array(review, "annotations") {
        let state = text(row, "state")
        counts[state] = counts.get(state).unwrap_or(0) + 1
      }
      show(
        overview,
        "p",
        "Review \{i+1}: " +
        label(text(review, "reviewer"), "(blank reviewer label)") +
        " / " +
        text(item, "label") +
        " — " +
        Json(counts).stringify(),
      )
      button(
        overview,
        "reply-export-\{i}",
        "Download response packet for review \{i+1}",
        () => {
          try {
            let replies : Array[Json] = []
            for row in responses {
              if index(row, "review_index") == i {
                replies.push({
                  "review_index": 0,
                  "annotation_index": field(row, "annotation_index"),
                  "disposition": field(row, "disposition"),
                  "response": field(row, "response"),
                })
              }
            }
            let packet = validated_reply(s, {
              "schema": "moonproj.plan-review-response.v1",
              "preparer": value(preparer),
              "review": review,
              "responses": replies,
            })
            if too_large(packet) {
              raise Invalid("Response packet exceeds 40 MB.")
            }
            save(packet, "plan-review-response-\{i+1}.json")
            status(
              "Response packet download requested for review \{i+1}. Verify the file. It includes the complete plan and only this review and its responses. Share manually with the original worksheet; no message was sent.",
            )
          } catch {
            Invalid(msg) => status(msg)
          }
        },
      )
    }
    let mut visible = false
    for i, row in s.rows {
      let items = responses.filter(r => {
        index(r, "annotation_index") == i &&
        (value(filter) != "needs-action" || unresolved(r))
      })
      if items.is_empty() {
        continue
      }
      visible = true
      let group = add(root, "section")
      show(group, "h3", row.kind + ": " + label(row.id, "scope and budget"))
      show(group, "pre", pretty(row.data))
      for item in items {
        let j = index(item, "review_index")
        let review = field(reviews[j], "review")
        let original = array(review, "annotations")[i]
        let card = add(group, "article")
        show(
          card,
          "h4",
          "Review \{j+1}: " +
          label(text(review, "reviewer"), "(blank reviewer label)"),
        )
        show(card, "p", "Reviewer state: " + text(original, "state"))
        show(card, "pre", label(text(original, "note"), "(no note supplied)"))
        let key = "response-\{j}-\{i}"
        let state = control(
          card,
          key,
          "Preparer disposition",
          text(item, "disposition"),
          choices=Some(dispositions),
        )
        let note = control(
          card,
          key + "-text",
          "Preparer response / planned change",
          text(item, "response"),
        )
        watch(state, "change", () => {
          put(item, "disposition", Json::string(value(state)))
          draft.changed()
          summary()
        })
        watch(note, "input", () => {
          put(item, "response", Json::string(value(note)))
          draft.changed()
          summary()
        })
      }
    }
    if !visible {
      show(
        root,
        "p",
        if reviews.is_empty() {
          "Import returned review-notes JSON files to start."
        } else {
          "No feedback items in this view. Review coverage is listed above; this is not approval."
        },
      )
    }
  }
  watch(preparer, "input", () => draft.changed())
  watch(filter, "change", render)
  watch(id("inbox-refresh"), "click", render)
  load_files("inbox-import", "inbox-status", draft, files => {
    let next = reviews.copy()
    let seen : Map[String, Bool] = Map([])
    for item in reviews {
      seen[field(item, "review").stringify()] = true
    }
    for file in files {
      let review = validated_review(s, file.1)
      let key = review.stringify()
      if !seen.contains(key) {
        seen[key] = true
        next.push({ "label": file.0, "review": review })
      }
    }
    let checked = validated_inbox(
      s,
      inbox_data(
        s,
        value(preparer),
        next,
        [..responses, ..fresh(next, start=reviews.length())],
      ),
      unfinished=true,
    )
    let added = next.length() - reviews.length()
    reviews = array(checked, "reviews")
    responses = array(checked, "responses")
    if added != 0 {
      draft.changed()
    }
    render()
    status(
      "Added \{added} review files; skipped \{files.length()-added} identical copies. Original reviews are retained. No plan or approval changed.",
    )
  })
  action(id("inbox-save"), "inbox-status", () => {
    save(
      validated_inbox(s, inbox_data(s, value(preparer), reviews, responses)),
      "plan-review-inbox.json",
    )
    status(
      "Inbox download requested. Verify it was saved; keep this HTML to reopen it. No approval or company state changed.",
    )
  })
  load_files("inbox-load", "inbox-status", draft, files => {
    let checked = validated_inbox(s, files[0].1)
    if draft.dirty &&
      !confirm(
        "Replace the current feedback inbox and preparer responses with this saved file?",
      ) {
      return
    }
    reviews = array(checked, "reviews")
    responses = array(checked, "responses")
    set(preparer, text(checked, "preparer"))
    draft.dirty = false
    render()
    status(
      "Saved feedback inbox restored for this exact snapshot. Preparer dispositions are not approval.",
    )
  })
  watch(id("inbox-clear"), "click", () => {
    if (!reviews.is_empty() || value(preparer) != "") &&
      !confirm(
        "Clear the feedback inbox and preparer responses in this tab? Keep a downloaded copy if needed.",
      ) {
      return
    }
    reviews = []
    responses = []
    set(preparer, "")
    draft.changed()
    render()
    status(
      "Inbox cleared in this tab. Previously downloaded files are unchanged.",
    )
  })
  render()
}
