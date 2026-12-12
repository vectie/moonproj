///|
test "opening requires the task's own writable book, not a nearby book or a reference" {
  let task : Json = { "execution_workspace": "/book" }
  let book : Json = {
    "kind": "moonbook",
    "uri": "/book",
    "access": "read_write",
    "desk_url": "http://localhost:4201/",
  }
  assert_eq(working_book(task, { "resources": [book] }), book)
  for
    c in (
      [
        { "resources": [book, book] },
        { "resources": [continuation_test_field(book, "uri", "/other")] },
        { "resources": [continuation_test_field(book, "access", "read")] },
      ] : Array[Json]) {
    let found = working_book(task, c) catch { _ => Json::null() }
    assert_true(found is Null)
  }
}

///|
async test "working copy never resets saved edits, separate versions and traversal" {
  let root = @fs.tmpdir(prefix="mp-work-copy-")
  defer (@fs.rmdir(root, recursive=true) catch { _ => () })
  let path = "wiki/moonproj-work/T/v1/paper.docx"
  assert_eq(working_file(root, path, Some(b"first")), b"first")
  @fs.write_file(root + "/" + path, b"edited")
  assert_eq(working_file(root, path, Some(b"first")), b"edited")
  assert_eq(
    working_file(root, "wiki/moonproj-work/T/v2/paper.docx", Some(b"new")),
    b"new",
  )
  assert_eq(working_file(root, path, None), b"edited")
  let invalid = working_file(
    root,
    "wiki/moonproj-work/../source",
    Some(b"wrong"),
  ) catch {
    _ => b""
  }
  assert_true(invalid.is_empty())
}
