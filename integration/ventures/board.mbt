///|
/// A published public signal can belong to either or both studies.
#derive(ToJson, FromJson)
pub(all) struct Signal {
  id : String
  scope : String
  sector : String
  title : String
  kind : String
  date : String
  url : String
  detail : String
}

///|
/// No mandatory quotation, valuation, expert review or disposition.
#derive(ToJson, FromJson)
pub(all) struct Note {
  id : String
  resident : String
  scope : String
  title : String
  thought : String
  experiment : String
  sources : Array[String]
  parent : String
  query : String
}

///|
#derive(ToJson, FromJson)
pub(all) struct Board {
  day : String
  wave : Int32
  signals : Array[Signal]
  notes : Array[Note]
  gaps : Array[String]
  cycles : Array[Cycle]
  prototypes : Array[Prototype]
}

///|
/// A resident picks the price of learning by choosing zero or more reads.
/// The host fills observation and sources. Review comes after execution.
#derive(ToJson, FromJson)
pub(all) struct Attempt {
  idea : String
  reason : String
  terms : Array[String]
  markers : Array[String]
  expectation : String
  observation : String
  sources : Array[String]
  review : String
}

///|
#derive(ToJson, FromJson)
pub(all) struct Cycle {
  day : String
  attempts : Array[Attempt]
  decision : String
  next : String
}

///|
pub fn includes(filter : String, scope : String) -> Bool {
  filter == "all" || filter == scope || scope == "both"
}

///|
pub fn Board::signal(self : Board, id : String) -> Signal? {
  self.signals.search_by(s => s.id == id).map(i => self.signals[i])
}

///|
pub fn Board::note(self : Board, id : String) -> Note? {
  self.notes.search_by(n => n.id == id).map(i => self.notes[i])
}

///|
/// A broad association can remain an idea. Only label the overlap when
/// its signals actually touch both projects. This says nothing about sales.
pub fn Board::locate(self : Board, n : Note) -> Note {
  let touches = fn(scope : String) {
    n.sources.any(id => self.signal(id) is Some(s) && includes(scope, s.scope))
  }
  let cp = touches("cp")
  let cn = touches("cn")
  if cp && cn {
    return n
  }
  let side = if cp {
    "cp"
  } else if cn {
    "cn"
  } else if n.scope != "both" {
    n.scope
  } else if n.resident.has_prefix("cp") {
    "cp"
  } else {
    "cn"
  }
  { ..n, scope: side, }
}

///|
pub fn Signal::description(s : Signal) -> String {
  if s.kind.has_prefix("中标") && s.scope == "both" {
    s.detail +
    "。公告列出的供应商地址在北京市昌平区，交付地点待核。"
  } else {
    s.detail
  }
}

///|
pub fn decode(text : String) -> Board raise {
  let j = @json.parse(text)
  if j is Object(fields) && !fields.contains("prototypes") {
    fields["prototypes"] = Json::array([])
  }
  if j is Object(fields) && !fields.contains("cycles") {
    fields["cycles"] = Json::array([])
  }
  let b : Board = @json.from_json(j)
  for run in b.prototypes {
    guard run.scope is ("cp" | "cn") &&
      run.rows.iter().all(r => r.url.has_prefix("https://")) else {
      fail("Invalid prototype source")
    }
  }
  let ids = Set([])
  for s in b.signals {
    guard !ids.contains(s.id) &&
      s.url.has_prefix("https://") &&
      s.scope is ("cp" | "cn" | "both") else {
      fail("Invalid signal")
    }
    ids.insert(s.id)
  }
  let prior = Set([])
  for n in b.notes {
    guard n.scope is ("cp" | "cn" | "both") &&
      !ids.contains(n.id) &&
      n.sources.iter().all(id => b.signal(id) is Some(_)) &&
      (n.parent == "" || prior.contains(n.parent)) else {
      fail("Unknown note reference")
    }
    ids.insert(n.id)
    prior.insert(n.id)
  }
  { ..b, notes: b.notes.map(n => b.locate(n)), }
}
