///|
fn trello_text(
  v : Json,
  label : String,
  required~ : Bool = false,
  optional~ : Bool = false,
) -> String raise PlanImportError {
  if optional && v is Null {
    return ""
  }
  guard v is String(s) && (!required || !s.trim().is_empty()) else {
    raise ImportFailed(
      label +
      (if required { ": expected nonempty text" } else { ": expected text" }),
    )
  }
  s
}

///|
fn trello_object(v : Json, label : String) -> Unit raise PlanImportError {
  guard v is Object(_) else { raise ImportFailed(label + ": expected object") }
}

///|
fn trello_array(
  v : Json,
  label : String,
  optional~ : Bool = true,
) -> Array[Json] raise PlanImportError {
  if optional && v is Null {
    return []
  }
  guard v is Array(a) else { raise ImportFailed(label + ": expected array") }
  a
}

///|
fn trello_closed(row : Json, label : String) -> Bool raise PlanImportError {
  guard row is { "closed": True, .. } || row is { "closed": False, .. } else {
    raise ImportFailed(label + " closed: expected boolean")
  }
  row is { "closed": True, .. }
}

///|
fn trello_index(
  board : Json,
  key : String,
  label : String,
  optional~ : Bool = false,
) -> Map[String, Json] raise PlanImportError {
  let values : Map[String, Json] = Map([])
  let rows = trello_array(products_field(board, key), "Board " + key, optional~)
  for i, row in rows {
    trello_object(row, label + " \{i+1}")
    let id = trello_text(
      products_field(row, "id"),
      label + " id",
      required=true,
    )
    if values.contains(id) {
      raise ImportFailed(label + ": duplicate id " + id)
    }
    values[id] = row
  }
  values
}

///|
fn trello_position(row : Json) -> Double {
  match products_field(row, "pos") {
    Number(pos, ..) if pos.is_finite() => pos
    _ => 1.7976931348623157e308
  }
}

///|
fn trello_card_context(
  card : Json,
  list_name : String,
  members : Map[String, Json],
  checklists : Map[String, Json],
) -> String raise PlanImportError {
  let cid = products_text(card, "id")
  let label = "Card " + cid
  let assigned : Array[Json] = []
  for
    item in trello_array(products_field(card, "idMembers"), label + " members") {
    let id = trello_text(item, label + " member id", required=true)
    let name = match members.get(id) {
      None => "(not present in export)"
      Some(person) => {
        let full = trello_text(
          products_field(person, "fullName"),
          "Member name",
          optional=true,
        )
        if full != "" {
          full
        } else {
          trello_text(
            products_field(person, "username"),
            "Member username",
            optional=true,
          )
        }
      }
    }
    assigned.push({ "id": id, "name": name })
  }
  let labels : Array[Json] = []
  for item in trello_array(products_field(card, "labels"), label + " labels") {
    trello_object(item, "Label")
    labels.push({
      "name": trello_text(
        products_field(item, "name"),
        "Label name",
        optional=true,
      ),
      "color": trello_text(
        products_field(item, "color"),
        "Label color",
        optional=true,
      ),
    })
  }
  let checks : Array[Json] = []
  for
    entry in trello_array(
      products_field(card, "idChecklists"),
      label + " checklist IDs",
    ) {
    let id = trello_text(entry, "Checklist id", required=true)
    guard checklists.get(id) is Some(cl) else {
      raise ImportFailed(
        label + ": missing checklist " + id + "; export a complete board",
      )
    }
    let owner = products_field(cl, "idCard")
    if !(owner is Null) && owner != Json::string(cid) {
      raise ImportFailed(label + ": checklist belongs to another card")
    }
    let name = trello_text(products_field(cl, "name"), "Checklist name")
    let items : Array[Json] = []
    for
      item in trello_array(
        products_field(cl, "checkItems"),
        "Checklist items",
        optional=false,
      ) {
      trello_object(item, "Checklist item")
      items.push({
        "name": trello_text(products_field(item, "name"), "Checklist item name"),
        "state": trello_text(
          products_field(item, "state"),
          "Checklist item state",
        ),
      })
    }
    checks.push({ "name": name, "items": items })
  }
  let done = products_field(card, "dueComplete")
  guard done is Null || done is True || done is False else {
    raise ImportFailed(label + ": dueComplete must be boolean")
  }
  plan_source_context({
    "title": products_text(card, "name"),
    "list": list_name,
    "url": trello_text(
      products_field(card, "url"),
      label + " URL",
      optional=true,
    ),
    "description": trello_text(
      products_field(card, "desc"),
      label + " description",
      optional=true,
    ),
    "due": trello_text(
      products_field(card, "due"),
      label + " due",
      optional=true,
    ),
    "dueComplete": done,
    "members": assigned,
    "labels": labels,
    "checklists": checks,
  })
}

///|
fn trello_plan(source : String) -> String raise PlanImportError {
  if source.length() > 1000000 {
    raise ImportFailed("Board exceeds 1,000,000 text code units")
  }
  let board = plan_import_source(source)
  trello_object(board, "Board")
  let id = trello_text(products_field(board, "id"), "Board id", required=true)
  let name = trello_text(
    products_field(board, "name"),
    "Board name",
    required=true,
  )
  if trello_closed(board, "Board") {
    raise ImportFailed(
      "Archived board: restore or choose an open board before planning",
    )
  }
  let lists = trello_index(board, "lists", "List")
  let cards = trello_index(board, "cards", "Card")
  let members = trello_index(board, "members", "Member", optional=true)
  let checklists = trello_index(board, "checklists", "Checklist", optional=true)
  let order : Array[(Double, Int32, String)] = []
  for key, list in lists {
    ignore(
      trello_text(products_field(list, "name"), "List name", required=true),
    )
    ignore(trello_closed(list, "List"))
    order.push((trello_position(list), order.length(), key))
  }
  order.sort()
  let rank : Map[String, Int32] = Map([])
  for i, entry in order {
    rank[entry.2] = i
  }
  let active : Array[(Int32, Double, Int32, String)] = []
  let mut excluded = 0
  for cid, card in cards {
    let lid = trello_text(
      products_field(card, "idList"),
      "Card list",
      required=true,
    )
    guard lists.get(lid) is Some(list) else {
      raise ImportFailed("Card " + cid + ": missing list " + lid)
    }
    if trello_closed(card, "Card") || trello_closed(list, "List") {
      excluded += 1
      continue
    }
    ignore(
      trello_text(products_field(card, "name"), "Card name", required=true),
    )
    let owner = products_field(card, "idBoard")
    if !(owner is Null) && owner != Json::string(id) {
      raise ImportFailed("Card " + cid + ": belongs to another board")
    }
    active.push((rank[lid], trello_position(card), active.length(), cid))
  }
  if active.length() == 0 {
    raise ImportFailed("No open cards in open lists to import")
  }
  if active.length() > 100 {
    raise ImportFailed("Plan limit: at most 100 open cards")
  }
  active.sort()
  let notes = [
    "Trello board import: " + name,
    "Board ID: " + id,
    "Board URL: " +
    trello_text(products_field(board, "url"), "Board URL", optional=true),
    trello_text(
      products_field(board, "desc"),
      "Board description",
      optional=true,
    ),
    "Planning-only snapshot. \{active.length()} open cards imported; \{excluded} archived cards/cards in archived lists excluded.",
    "Card membership, due/completion flags, labels and checklist states below are unverified source context, not MoonProj assignment, milestones, acceptance or execution evidence.",
    "Set owners, milestones, dependencies, costs, currency and budgets explicitly. Comments, attachments, actions, custom fields and other export fields are not imported. Keep the original export.",
  ]
  let tasks : Array[Json] = []
  let mut used = 0
  let too_large = "Converted plan exceeds 1,000,000 text code units; split the source board"
  for entry in active {
    let cid = entry.3
    let card = cards[cid]
    let list = lists[products_text(card, "idList")]
    let context = trello_card_context(
      card,
      products_text(list, "name"),
      members,
      checklists,
    )
    used += context.length()
    if used > 1000000 {
      raise ImportFailed(too_large)
    }
    notes.push(
      "\nSource card " + cid + " (task ID in this preview: " + cid + ")",
    )
    notes.push(context)
    tasks.push(plan_import_task(cid, products_text(card, "name")))
  }
  plan_import_template(
    notes, tasks, "Review imported work and assign owners explicitly", too_large,
  )
}
