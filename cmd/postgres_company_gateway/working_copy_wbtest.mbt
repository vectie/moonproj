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
  assert_false(
    working_save(root, path, native_context_hash(b"first"), b"stale"),
  )
  assert_eq(working_file(root, path, None), b"edited")
  assert_true(working_save(root, path, native_context_hash(b"edited"), b"mine"))
  assert_eq(working_file(root, path, None), b"mine")
  let invalid = working_file(
    root,
    "wiki/moonproj-work/../source",
    Some(b"wrong"),
  ) catch {
    _ => b""
  }
  assert_true(invalid.is_empty())
}

///|
async test "one Desk change preserves only the matching package, not claims or materials" {
  let set : Json = {
    "task_id": "T",
    "report_id": "v1",
    "files": [
      {
        "name": "稿.docx",
        "sha256": native_context_hash(b"old"),
        "fulfills": "审阅.docx",
        "passage": "old",
      },
      {
        "name": "对照.md",
        "sha256": native_context_hash(b"table"),
        "decision_keys": ["old"],
      },
    ],
  }
  let files = working_package(set, "稿.docx", b"edited", path => {
    assert_true(path.has_prefix("T/v1/"))
    @base64.encode(b"table")
  })
  assert_eq(files.length(), 2)
  assert_eq(native_text(files[0], "sha256"), native_context_hash(b"edited"))
  assert_eq(native_text(files[0], "fulfills"), "审阅.docx")
  assert_eq(native_text(files[1], "data"), @base64.encode(b"table"))
  assert_true(native_field(files[1], "decision_keys") is Null)
  assert_true(native_field(files[0], "passage") is Null)
  let bad = working_package(set, "稿.docx", b"edited", _ => {
    @base64.encode(b"other")
  }) catch {
    _ => []
  }
  assert_true(bad.is_empty())
  let raw = working_package(
    continuation_test_field(set, "report_id", "MATERIALS"),
    "稿.docx",
    b"edited",
    _ => "",
  )
  assert_eq(raw.length(), 1)
}
