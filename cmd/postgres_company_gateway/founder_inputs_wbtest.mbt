///|
test "brief source files can start work without a report even on a linked child" {
  let parent : Json = {
    "taskGuid": "goal",
    "projGuid": "p",
    "created_by": "owner",
    "source_files": [
      { "name": "draft.docx", "sha256": native_context_hash(b"abc") },
    ],
  }
  let child : Json = {
    "taskGuid": "work",
    "projGuid": "p",
    "created_by": "owner",
    "source_context": { "reference": "moonproj:files:goal/MATERIALS/0" },
  }
  let key = founder_input_key(child, Json::null())
  let manifest = founder_input_manifest(
    child,
    { "task": parent, "reports": [] },
    key,
  )
  assert_eq(key, founder_input_key(parent, Json::null()))
  assert_eq(native_text(native_array(manifest, "files")[0], "role"), "primary")
}

///|
async test "pinned report materializes the earlier primary and its references even on resume" {
  let root = @fs.tmpdir(prefix="mp-pinned-")
  defer (@fs.rmdir(root, recursive=true) catch { _ => () })
  let task : Json = {
    "taskGuid": "work",
    "created_by": "owner",
    "projGuid": "P",
    "execution_workspace": root,
  }
  let data : Json = {
    "task": task,
    "reports": [
      {
        "reportGuid": "new",
        "task_id": "work",
        "report_files": [
          { "name": "论文.docx", "sha256": native_context_hash(b"wrong") },
        ],
      },
      {
        "reportGuid": "old",
        "task_id": "work",
        "report_files": [
          { "name": "proposal.md", "sha256": native_context_hash(b"abc") },
          { "name": "论文.docx", "sha256": native_context_hash(b"old") },
        ],
      },
    ],
  }
  let manifest = founder_input_manifest(task, data, "work/old/1")
  let snapshot = native_execution_snapshot(
    task,
    "moongate/test",
    "owner",
    file_input=manifest,
  )
  let request = native_text(snapshot, "request_body")
  assert_true(request.contains("work/old/1"))
  assert_false(request.contains(native_context_hash(b"wrong")))
  assert_eq(native_text(native_array(manifest, "files")[1], "role"), "primary")
  for _ in 0..<2 {
    founder_install_inputs(snapshot, path => {
      assert_true(path.contains("/work/old/"))
      if path.has_suffix(native_context_hash(b"abc")) {
        { "data": "YWJj" }
      } else {
        { "data": "b2xk" }
      }
    })
  }
  assert_eq(
    @fs.read_file(root + "/.moonproj-inputs/work/1/论文.docx").binary(),
    b"old",
  )
  try founder_install_inputs(snapshot, _ => { "data": "YmFk" }) catch {
    _ => ()
  } noraise {
    _ => assert_true(false)
  }
  try
    founder_input_manifest(
      continuation_test_field(task, "projGuid", "other"),
      data,
      "work/old/1",
    )
  catch {
    _ => ()
  } noraise {
    _ => assert_true(false)
  }
}
