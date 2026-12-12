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

///|
test "repair only a unique promised file with a matching output receipt" {
  let job : Json = {
    "taskGuid": "T",
    "remarks": "验收标准：交付文件：论文.md、表.md。对照计划",
  }
  let path = ".moonproj-deliveries/T/coordinator/表.md"
  let scratch = ".moonproj-deliveries/T/coordinator/notes.md"
  let run : Json = {
    "command_id": "C",
    "evidence_ids": ["E"],
    "artifact_refs": [
      { "command_id": "C", "path": path, "evidence_id": "E" },
      { "command_id": "C", "path": scratch, "evidence_id": "E" },
    ],
  }
  let row : Json = {
    "path": path,
    "change": "更新实际人数",
    "passage": "第2行",
  }
  let note : Json = {
    "task_id": "T",
    "command_id": "C",
    "file_notes": [
      row,
      { "path": scratch, "change": "记录", "passage": "原文" },
    ],
  }
  assert_eq(native_delivery_final_paths(job, run, note), [path])
  assert_eq(
    native_delivery_final_paths(
      job,
      run,
      continuation_test_field(note, "file_notes", [row, row]),
    ),
    [],
  )
  assert_eq(
    native_delivery_final_paths(
      job,
      continuation_test_field(run, "evidence_ids", []),
      note,
    ),
    [],
  )
}
