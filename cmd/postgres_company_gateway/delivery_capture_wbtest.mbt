///|
test "an agent note may only narrow the selected command's recorded outputs" {
  let task : Json = { "taskGuid": "T" }
  let path = ".moonproj-deliveries/T/coordinator/notes.md"
  let outside = ".moonproj-deliveries/T/coordinator/../other"
  let execution : Json = {
    "command_id": "c",
    "evidence_ids": ["e"],
    "artifact_refs": [
      { "command_id": "c", "evidence_id": "e", "path": path },
      { "command_id": "c", "evidence_id": "e", "path": outside },
    ],
  }
  let note : Json = {
    "task_id": "T",
    "command_id": "c",
    "output_path": path,
    "output_paths": [path, outside, "private.txt"],
  }
  assert_eq(native_delivery_final_paths(task, execution, note), [path])
  assert_eq(
    native_delivery_final_paths(task, execution, {
      "task_id": "T",
      "command_id": "old",
      "output_path": path,
    }),
    [],
  )
}
