///|
fn research_test_picker_setup() -> Unit {
  let state = host_start("__researchPickerTest")
  state.set_with_string("inputs", @web.json([]))
  let document = @web.json({ "body": {} })
  @web.get(document, "body").set_with_string("appendChild", () => ())
  document.set_with_string("createElement", () => {
    let item = @web.json({
      "style": {},
      "events": {},
      "files": [],
      "removed": false,
    })
    item.set_with_string("addEventListener", (name : String, f : @js.Value) => {
      @web.get(item, "events").set_with_string(name, f)
    })
    item.set_with_string("remove", () => item.set_with_string("removed", true))
    item.set_with_string("click", () => ())
    host_push(state, "inputs", item)
    item
  })
  host_set(state, "document", document)
}

///|
fn research_test_picker_finish(
  index : Int32,
  text : String,
  size : Int32,
  failed : Bool,
) -> Unit {
  let input = host_item(@web.global("__researchPickerTest"), "inputs", index)
  let file = @web.json({ "size": size })
  file.set_with_string("text", () => {
    let req = @web.object()
    req.set_with_string("then", (ok : @js.Value) => {
      if !failed {
        host_invoke(ok, [@web.val(text)])
      }
      let chain = @web.object()
      chain.set_with_string("catch", (fail : @js.Value) => {
        if failed {
          host_invoke(fail, [])
        }
      })
      chain
    })
    req
  })
  input.set_with_string("files", FixedArray::make(1, file))
  @web.run(@web.get(input, "events"), "change", [])
}

///|
fn research_test_picker_removed(index : Int32) -> Bool {
  host_item(@web.global("__researchPickerTest"), "inputs", index).get_with_string(
    "removed",
  )
}

///|
fn research_test_picker_cleanup() -> Unit {
  @web.cancel("__moonprojResearchFileCancel")
  host_stop("__researchPickerTest")
}

///|
test "research actual local picker cancels replaced selection cleans up and handles read bounds" {
  research_test_picker_setup()
  defer research_test_picker_cleanup()
  let received : Array[(String, String)] = []
  research_pick_file((text, error) => received.push((text, error)))
  research_pick_file((text, error) => received.push((text, error)))
  assert_true(research_test_picker_removed(0))
  assert_eq(received.length(), 1)
  assert_eq(received[0].0, "")
  research_test_picker_finish(0, "stale", 5, false)
  assert_eq(received.length(), 1)
  research_test_picker_finish(1, "selected 学习", 30, false)
  assert_eq(received[1], ("selected 学习", ""))
  assert_true(research_test_picker_removed(1))
  research_pick_file((text, error) => received.push((text, error)))
  research_test_picker_finish(2, "too large", 8000001, false)
  assert_true(received[2].1.contains("8 MB"))
  research_pick_file((text, error) => received.push((text, error)))
  research_test_picker_finish(3, "not readable", 5, true)
  assert_true(received[3].1.contains("无法读取"))
  research_pick_file((text, error) => received.push((text, error)))
  research_cancel_file()
  assert_true(research_test_picker_removed(4))
  assert_true(received[4].1.contains("已取消"))
}

///|
test "research interrupted navigation executes picker cleanup and rejects late read" {
  research_test_picker_setup()
  defer research_test_picker_cleanup()
  let messages : Array[Msg] = []
  let (pick, choosing) = update(
    msg => {
      messages.push(msg)
      none
    },
    ResearchImportAction(Choose),
    { ..initial_model(), page: Dispatch, },
  )
  drafts_test_execute(pick)
  let (close, closed) = update(
    msg => {
      messages.push(msg)
      none
    },
    ResearchImportAction(Close),
    choosing,
  )
  drafts_test_execute(close)
  assert_true(research_test_picker_removed(0))
  assert_eq(messages.length(), 1)
  let (_, after) = update(_ => none, messages[0], closed)
  assert_false(after.research_import.open)
  assert_eq(after.research_import.brief, None)
}
