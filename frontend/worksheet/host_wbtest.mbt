///|
priv struct TestHost {
  nodes : Array[@js.Value]
  by_name : Map[String, @js.Value]
  downloads : Array[@js.Value]
  original : Map[String, @js.Value]
  mut approve : Bool
}

///|
fn TestHost::node(self : TestHost, tag : String) -> @js.Value {
  let element = @web.json({
    "tag": tag,
    "value": "",
    "textContent": "",
    "children": [],
    "events": {},
  })
  self.nodes.push(element)
  element.set_with_string("appendChild", (child : @js.Value) => {
    @web.run(@web.get(element, "children"), "push", [child])
  })
  element.set_with_string("replaceChildren", () => {
    element.set_with_string("children", @web.json(Json::array([])))
  })
  element.set_with_string("click", () => {
    element.set_with_string("clicked", true)
  })
  element.set_with_string("addEventListener", (
    kind : String,
    handler : @js.Value,
  ) => {
    let events = @web.get(element, "events")
    if @web.absent(@web.get(events, kind)) {
      events.set_with_string(kind, @web.json(Json::array([])))
    }
    @web.run(@web.get(events, kind), "push", [handler])
  })
  element
}

///|
fn TestHost::find(self : TestHost, key : String) -> @js.Value {
  if self.by_name.get(key) is Some(node) {
    return node
  }
  for i = self.nodes.length() - 1; i >= 0; i = i - 1 {
    if @web.text(self.nodes[i], "id") == key {
      return self.nodes[i]
    }
  }
  let node = self.node(key)
  self.by_name[key] = node
  node
}

///|
fn TestHost::close(self : TestHost) -> Unit {
  for key, v in self.original {
    if v.is_undefined() {
      @web.unset(@js.globalThis, key)
    } else {
      @js.globalThis.set_with_string(key, v)
    }
  }
}

///|
fn test_sheet(source : String) -> TestHost {
  let host : TestHost = {
    nodes: [],
    by_name: Map([]),
    downloads: [],
    original: Map([]),
    approve: true,
  }
  let document = @web.object()
  document.set_with_string("getElementById", (key : String) => host.find(key))
  document.set_with_string("createElement", (tag : String) => host.node(tag))
  let window = host.find("window")
  window.set_with_string("confirm", (_ : String) => host.approve)
  let urls = @web.object()
  urls.set_with_string("createObjectURL", (blob : @js.Value) => {
    host.downloads.push(blob)
    "blob:review"
  })
  urls.set_with_string("revokeObjectURL", (_ : String) => ())
  for pair in [("document", document), ("window", window), ("URL", urls)] {
    host.original[pair.0] = @web.global(pair.0)
    @js.globalThis.set_with_string(pair.0, pair.1)
  }
  set(host.find("inbox-filter"), "all")
  run_sheet(source)
  host
}

///|
fn TestHost::edit(self : TestHost, key : String, v : String) -> Unit {
  set(self.find(key), v)
}

///|
fn TestHost::status(self : TestHost, key : String) -> String {
  @web.text(self.find(key), "textContent")
}

///|
fn TestHost::fire(self : TestHost, key : String, kind : String) -> @js.Value {
  let node = self.find(key)
  let listeners = @web.get(@web.get(node, "events"), kind)
  let n : Int32 = listeners.get_with_string("length")
  let event = @web.object()
  event.set_with_string("target", node)
  event.set_with_string("preventDefault", () => {
    event.set_with_string("prevented", true)
  })
  let mut result = event
  for i in 0..<n {
    let answer : @js.Value = listeners.apply_with_index(i, [event])
    if !@web.absent(answer) && !@web.absent(@web.get(answer, "then")) {
      result = answer
    }
  }
  result
}

///|
fn TestHost::click(self : TestHost, key : String) -> Unit {
  ignore(self.fire(key, "click"))
}

///|
fn TestHost::start(
  self : TestHost,
  key : String,
  files : FixedArray[@js.Value],
) -> @js_async.Promise[Unit] {
  self.find(key).set_with_string("files", files)
  self.fire(key, "change").cast()
}

///|
async fn TestHost::load(self : TestHost, key : String, data : Json) -> Unit {
  self
  .start(key, [@web.blob(@web.val(data.stringify()), "application/json")])
  .wait()
}

///|
async fn TestHost::download(self : TestHost, key : String) -> Json {
  let count = self.downloads.length()
  self.click(key)
  assert_eq(self.downloads.length(), count + 1)
  let body : @js_async.Promise[String] = @web.call(
    self.downloads[count],
    "text",
    [],
  ).cast()
  let raw = body.wait()
  let dir = @web.text(
    @web.get(@web.global("process"), "env"),
    "MOONPROJ_PLAN_FIXTURE_DIR",
  )
  if dir == "" {
    return decode(raw)
  }
  let fs = @web.call(@web.global("process"), "getBuiltinModule", [
    @web.val("fs"),
  ])
  let path = @web.val(dir + "/worksheet-" + key + ".json")
  @web.run(fs, "mkdirSync", [@web.val(dir), @web.json({ "recursive": true })])
  @web.run(fs, "writeFileSync", [path, @web.val(raw)])
  let saved = @web.string(
    @web.call(fs, "readFileSync", [path, @web.val("utf8")]),
  )
  assert_eq(raw, saved)
  decode(saved)
}

///|
fn test_source(shift~ : Bool = false) -> String {
  let tasks : Array[Json] = [
    {
      "id": "t1",
      "name": "Review",
      "owner": "o",
      "milestone": "m",
      "cost": "",
      "dependencies": [],
    },
  ]
  if shift {
    tasks.insert(0, {
      "id": "t0",
      "name": "New",
      "owner": "",
      "milestone": "",
      "cost": "",
      "dependencies": [],
    })
  }
  let plan : Json = {
    "format": "moonproj-plan-template/v1",
    "notes": "</script><img src=x> & 中文",
    "currency": "",
    "limit": "",
    "contingency": "",
    "owners": [
      {
        "id": "o",
        "name": if shift {
          "Ada"
        } else {
          "Sam"
        },
        "role": "Reviewer",
      },
    ],
    "tasks": tasks,
    "milestones": [
      {
        "id": "m",
        "name": "Finish",
        "owner": "o",
        "date": "",
        "criteria": "Check",
        "evidence": "signed export",
      },
    ],
    "risks": [],
  }
  plan.stringify()
}

///|
async test "offline reviewer saves a real Blob and restores only the identical snapshot" {
  test_browser_mutex.acquire()
  defer test_browser_mutex.release()
  let source = test_source()
  let host = test_sheet(source)
  defer host.close()
  assert_eq(value(host.find("review-3")), "not-reviewed")
  assert_true(
    host.nodes.any(n => {
      @web.text(n, "tag") == "pre" &&
      @web.text(n, "textContent").contains("</script>")
    }),
  )
  host.edit("reviewer", "李 / Sam")
  host.edit("review-2", "question")
  host.edit("review-2-note", "What evidence?\n保留原文")
  ignore(host.fire("review", "input"))
  let packet = host.download("save")
  assert_eq(text(packet, "source_template"), source)
  assert_true(
    @web.same(
      @web.get(host.fire("window", "beforeunload"), "prevented"),
      @web.val(true),
    ),
  )
  host.edit("review-2-note", "local")
  host.approve = false
  host.load("load", packet)
  assert_eq(value(host.find("review-2-note")), "local")
  host.approve = true
  host.load("load", packet)
  assert_eq(value(host.find("review-2-note")), "What evidence?\n保留原文")
  assert_eq(host.download("save"), packet)
  put(packet, "source_template", Json::string(source + "\n"))
  host.load("load", packet)
  assert_true(host.status("status").contains("different exact plan snapshot"))
}

///|
fn fixture_review(source : String, note : String) -> Json raise {
  let view = snapshot(source)
  let annotations : Array[Json] = []
  for i, row in view.rows {
    annotations.push({
      "kind": row.kind,
      "id": row.id,
      "state": if i == 2 && note != "" {
        "question"
      } else {
        "not-reviewed"
      },
      "note": if i == 2 {
        note
      } else {
        ""
      },
    })
  }
  validated_review(view, {
    "schema": "moonproj.plan-review-notes.v1",
    "source_template": source,
    "reviewer": "same label",
    "annotations": annotations,
  })
}

///|
fn test_file(v : Json) -> @js.Value {
  @web.blob(@web.val(v.stringify()), "application/json")
}

///|
fn TestHost::change(self : TestHost, key : String, v : String) -> Unit {
  self.edit(key, v)
  ignore(self.fire(key, "change"))
}

///|
fn TestHost::type_text(self : TestHost, key : String, v : String) -> Unit {
  self.edit(key, v)
  ignore(self.fire(key, "input"))
}

///|
async test "inbox retains coverage, deduplicates and refuses the entire mixed-snapshot batch" {
  test_browser_mutex.acquire()
  defer test_browser_mutex.release()
  let source = test_source()
  let host = test_sheet(source)
  defer host.close()
  let a = fixture_review(source, "First question")
  let b = fixture_review(source, "Other question")
  let c = fixture_review(source, "")
  host
  .start("inbox-import", [
    test_file(a),
    test_file(b),
    test_file(a),
    test_file(c),
  ])
  .wait()
  assert_true(host.status("inbox-status").contains("skipped 1"))
  assert_true(
    host
    .status("inbox-summary")
    .contains("3 review files; 2 feedback items; 2 need action"),
  )
  let initial = host.download("inbox-save")
  assert_eq(array(initial, "reviews").length(), 3)
  host
  .start("inbox-import", [
    test_file(fixture_review(source, "new")),
    test_file(fixture_review(source + " ", "bad")),
  ])
  .wait()
  assert_true(
    host.status("inbox-status").contains("different exact plan snapshot"),
  )
  assert_eq(host.download("inbox-save"), initial)
  host.change("response-0-2", "answered")
  host.click("inbox-save")
  assert_true(host.status("inbox-status").contains("explanation"))
  host.type_text("response-0-2-text", "Attached evidence")
  host.change("response-1-2", "change-planned")
  host.type_text("response-1-2-text", "Will edit")
  assert_true(host.status("inbox-summary").contains("1 need action"))
  host.change("inbox-filter", "needs-action")
  host.click("inbox-refresh")
  let saved = host.download("inbox-save")
  host.approve = false
  host.click("inbox-clear")
  host.load("inbox-load", initial)
  assert_eq(host.download("inbox-save"), saved)
  host.approve = true
  host.click("inbox-clear")
  assert_true(host.status("inbox-summary").contains("0 review files"))
  host.load("inbox-load", saved)
  assert_eq(host.download("inbox-save"), saved)
  let malformed = decode(saved.stringify())
  put(array(malformed, "responses")[0], "annotation_index", Json(0))
  host.load("inbox-load", malformed)
  assert_true(host.status("inbox-status").contains("Invalid preparer response"))
  assert_eq(host.download("inbox-save"), saved)
}

///|
async test "one selected response excludes other reviewers even when labels match" {
  test_browser_mutex.acquire()
  defer test_browser_mutex.release()
  let source = test_source()
  let host = test_sheet(source)
  defer host.close()
  let first = fixture_review(source, "<b>First?</b>")
  let other = fixture_review(source, "PRIVATE_REVIEW")
  host
  .start("inbox-import", [
    test_file(first),
    test_file(other),
    test_file(fixture_review(source, "")),
  ])
  .wait()
  host.type_text("preparer", "Team")
  host.change("response-0-2", "answered")
  host.type_text("response-0-2-text", "Public reply")
  host.change("response-1-2", "answered")
  let reply = host.download("reply-export-0")
  assert_false(reply.stringify().contains("PRIVATE_REVIEW"))
  assert_eq(field(reply, "review"), first)
  assert_eq(array(reply, "responses").length(), 1)
  assert_eq(array(host.download("reply-export-2"), "responses"), [])
  host.load("reply-load", reply)
  assert_eq(host.download("save"), first)
  assert_true(
    host.nodes.any(n => @web.text(n, "textContent") == "Public reply"),
  )
  host.type_text("response-1-2-text", "Private answer")
  let second = host.download("reply-export-1")
  assert_eq(index(array(second, "responses")[0], "review_index"), 0)
  assert_eq(field(second, "review"), other)
  host.edit("review-2-note", "local")
  ignore(host.fire("review", "change"))
  host.approve = false
  host.load("reply-load", second)
  assert_eq(value(host.find("review-2-note")), "local")
  host.approve = true
  put(second, "responses", Json::array([]))
  host.load("reply-load", second)
  assert_true(host.status("reply-status").contains("incomplete"))
  assert_eq(value(host.find("review-2-note")), "local")
  host.load("load", first)
  assert_eq(host.status("reply-status"), "")
}

///|
async test "a pending review, reply, inbox or revision read never overwrites a newer edit" {
  test_browser_mutex.acquire()
  defer test_browser_mutex.release()
  let source = test_source()
  let host = test_sheet(source)
  defer host.close()
  let review = fixture_review(source, "slow")
  let read = host.start("load", [test_file(review)])
  host.type_text("reviewer", "Newer reviewer")
  read.wait()
  assert_eq(value(host.find("reviewer")), "Newer reviewer")
  let incoming = host.start("inbox-import", [test_file(review)])
  host.type_text("preparer", "Newer preparer")
  incoming.wait()
  assert_eq(array(host.download("inbox-save"), "reviews"), [])
  host.load("inbox-import", review)
  let packet = host.download("reply-export-0")
  let pending = host.start("reply-load", [test_file(packet)])
  host.edit("review-2-note", "newer")
  ignore(host.fire("review", "change"))
  pending.wait()
  assert_eq(value(host.find("review-2-note")), "newer")
  let prior = host.start("revision-load", [test_file(review)])
  host.click("revision-clear")
  prior.wait()
  assert_true(host.status("revision-summary").contains("No previous"))
}

///|
async test "review size and shape bounds preserve prior edits and never publish a partial file" {
  test_browser_mutex.acquire()
  defer test_browser_mutex.release()
  let source = test_source()
  let host = test_sheet(source)
  defer host.close()
  host.edit("reviewer", "x".repeat(1001))
  host.click("save")
  assert_true(host.downloads.is_empty())
  host.edit("reviewer", "Local")
  host.edit("review-2-note", "x".repeat(16385))
  host.click("save")
  assert_true(host.downloads.is_empty())
  host.edit("review-2-note", "local")
  let review = fixture_review(source, "remote")
  let oversized = @web.json({ "size": 40000001 })
  host.start("load", [oversized]).wait()
  assert_true(host.status("status").contains("40 MB"))
  host.start("inbox-import", FixedArray::make(13, test_file(review))).wait()
  assert_true(host.status("inbox-status").contains("12 files"))
  host.start("load", [@web.blob(@web.val("{"), "application/json")]).wait()
  assert_true(host.status("status").contains("Invalid JSON"))
  put(array(review, "annotations")[0], "state", Json::string("approved"))
  host.load("load", review)
  assert_true(host.status("status").contains("Invalid review row"))
  put(review, "extra", Json(true))
  host.load("load", review)
  assert_eq(value(host.find("review-2-note")), "local")
}

///|
async test "historical comparisons require explicit pairing, preserve context and never copy decisions" {
  test_browser_mutex.acquire()
  defer test_browser_mutex.release()
  let source = test_source(shift=true)
  let previous = fixture_review(test_source(), "Historical caution")
  let host = test_sheet(source)
  defer host.close()
  host.load("revision-load", previous)
  assert_true(host.status("revision-summary").contains("0 paired rows"))
  assert_true(
    host.status("revision-summary").contains("4 unresolved current rows"),
  )
  assert_eq(value(host.find("review-2")), "not-reviewed")
  host.change("revision-pair-3", "2")
  assert_true(
    host.nodes.any(n => @web.text(n, "textContent").contains("POSITION CHANGED")),
  )
  assert_true(
    host.nodes.any(n => {
      @web.text(n, "textContent").contains("PREVIOUS linked context") &&
      @web.text(n, "textContent").contains("Sam")
    }),
  )
  assert_true(
    host.nodes.any(n => {
      @web.text(n, "textContent").contains("CURRENT linked context") &&
      @web.text(n, "textContent").contains("Ada")
    }),
  )
  assert_true(
    host.nodes.any(n => {
      @web.text(n, "textContent").contains("No literal row-field differences")
    }),
  )
  host.change("revision-pair-2", "2")
  assert_true(host.status("revision-status").contains("repeated"))
  host.change("revision-pair-2", "added")
  host.click("revision-remove-3")
  host.change("revision-pair-4", "3")
  assert_true(host.status("revision-status").contains("unmark"))
  let saved = host.download("revision-save")
  assert_eq(field(saved, "previous_review"), previous)
  assert_eq(field(saved, "pairing"), [0, null, "added", 2, null])
  assert_eq(field(saved, "removed"), [3])
  assert_false(host.download("save").stringify().contains("Historical caution"))
  assert_true(
    @web.same(
      @web.get(host.fire("window", "beforeunload"), "prevented"),
      @web.val(true),
    ),
  )
  host.approve = false
  host.click("revision-clear")
  host.load("revision-load", previous)
  assert_eq(host.download("revision-save"), saved)
  host.approve = true
  host.click("revision-clear")
  host.load("revision-resume", saved)
  assert_eq(host.download("revision-save"), saved)
  let bad = decode(saved.stringify())
  put(bad, "removed", [2])
  host.load("revision-resume", bad)
  assert_true(host.status("revision-status").contains("unique unpaired"))
  put(bad, "source_template", Json::string(source + " "))
  host.load("revision-resume", bad)
  assert_true(
    host.status("revision-status").contains("different exact current plan"),
  )
  assert_eq(host.download("revision-save"), saved)
  let racing = host.start("revision-resume", [test_file(saved)])
  host.click("revision-remove-3")
  racing.wait()
  assert_eq(array(host.download("revision-save"), "removed"), [])
}

///|
test "older snapshots require valid shape, identity and all linked references" {
  let source = test_source()
  ignore(previous_plan(source))
  for
    input in [
      "{}",
      source.replace_all(old="\"t1\"", new="\"\""),
      source.replace_all(old="\"owner\":\"o\"", new="\"owner\":\"missing\""),
      source.replace_all(
        old="\"dependencies\":[]",
        new="\"dependencies\":[\"missing\"]",
      ),
      source.replace_all(old="\"name\"", new="\"extra\""),
    ] {
    let valid = try {
      ignore(previous_plan(input))
      true
    } catch {
      _ => false
    }
    assert_false(valid)
  }
}

///|
let test_browser_mutex : @async.Mutex = @async.Mutex::Mutex()
