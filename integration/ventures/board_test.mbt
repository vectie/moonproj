///|
test "exploration snapshots from before experiments still open" {
  let j : Json = {
    "day": "2026-12-19",
    "wave": 1,
    "signals": [],
    "notes": [],
    "gaps": [],
  }
  assert_true(@ventures.decode(j.stringify()).cycles.is_empty())
}

///|
test "scope stays independent of company size and a weak overlap stays local" {
  let s : @ventures.Signal = {
    id: "a",
    scope: "cp",
    sector: "",
    kind: "采购公告",
    title: "路灯",
    detail: "",
    url: "https://example.org",
    date: "",
  }
  let n : @ventures.Note = {
    id: "note",
    scope: "both",
    resident: "cn1",
    title: "灯具",
    thought: "芯片？",
    experiment: "",
    parent: "",
    query: "",
    sources: ["a"],
  }
  let b : @ventures.Board = {
    day: "",
    wave: 1,
    gaps: [],
    cycles: [],
    prototypes: [],
    signals: [
      s,
      { ..s, id: "b", scope: "cn", },
      { ..s, id: "c", scope: "both", kind: "中标 · 人工摘录", },
    ],
    notes: [n],
  }
  assert_true(@ventures.includes("cp", "both"))
  assert_true(@ventures.includes("cn", "both"))
  assert_false(@ventures.includes("both", "cn"))
  assert_eq(
    @ventures.decode(ToJson::to_json(b).stringify()).notes[0].scope,
    "cp",
  )
  assert_eq(b.locate({ ..n, sources: ["a", "b"], }).scope, "both")
  assert_eq(b.locate({ ..n, sources: ["c"], }).scope, "both")
  assert_true(b.signals[2].description().contains("供应商地址"))
  assert_eq(b.locate({ ..n, sources: [], }).scope, "cn")
  assert_eq(b.locate({ ..n, sources: ["b"], scope: "cp", }).scope, "cn")
}

///|
test "a note may have no references and cannot have a signal as its author" {
  let n : @ventures.Note = {
    id: "n",
    scope: "cp",
    resident: "cp1",
    title: "idea",
    thought: "an observation",
    experiment: "",
    parent: "",
    query: "",
    sources: [],
  }
  let b : @ventures.Board = {
    day: "",
    wave: 1,
    gaps: [],
    cycles: [],
    prototypes: [],
    signals: [],
    notes: [n],
  }
  assert_eq(
    @ventures.decode(ToJson::to_json(b).stringify()).notes[0].experiment,
    "",
  )
  let s : @ventures.Signal = {
    id: "a",
    scope: "cp",
    sector: "",
    kind: "",
    title: "",
    detail: "",
    url: "https://example.org",
    date: "",
  }
  let changed = { ..b, signals: [s], notes: [{ ..n, parent: "a", }], }
  try @ventures.decode(ToJson::to_json(changed).stringify()) catch {
    _ => ()
  } noraise {
    _ => fail("Unexpected parent")
  }
}
