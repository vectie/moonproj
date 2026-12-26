///|
fn held_report() -> String {
  let text =
    #|{"schema":"moonsuite.factory.run.v1","factory_id":"factory-01","run_id":"sample","product_id":"t2-compute","revision":"rev-n","evidence_kind":"simulation","released":false,"measured":false,
    #|"opportunity":{"schema":"moonsuite.factory.opportunity.v1","id":"assembly","question":"Question","sources":[],"unknowns":[],"demand_verified":false,"next":"Visit"},
    #|"operations":["identify","pick","align","fasten","inspect","route"],
    #|"alternatives":[{"id":"t1","platform":"t1","layout":"standard","wrist_mm":66,"units":1,"accepted":0,"first_pass":0,"reworked":0,"held":1,"elapsed_s":20,"human_s":4,"adaptation_s":10,"cost_cny":3.5,"reason":"wrong_part"}],
    #|"selected":"","next":"Check tray","events":[{"case_id":"t1","unit":1,"operation":"identify","outcome":"hold","reason":"wrong_part","seconds":10}]}
  text
}

///|
test "each project owns its disposition and the history captures local summaries only" {
  let lab = import_report(new_lab(), held_report())
  let report = lab.report.unwrap()
  assert_eq(report.alternatives[0].unit_cost(), None)
  assert_eq(report.failures, ["t1 · identify · hold · wrong_part × 1"])
  assert_eq(lab.draft().next, "Check tray")
  let edited = lab.edit({ decision: "pause", next: "Check 2", })
  let research = { ..edited, study: "industrial-intelligence", }
  assert_eq(research.draft().decision, "review")
  assert_eq(research.draft().next, "Visit")
  let message = memo(edited, report, "today")
  let history = record_memo([], message)
  assert_eq(record_memo(history, message).length(), 1)
  assert_eq(
    record_memo(history, memo(research, report, "tomorrow")).length(),
    2,
  )
  let changed = memo(
    edited.edit({ decision: "revise", next: "Adjust bin", }),
    report,
    "later",
  )
  let saved = ToJson::to_json(record_memo(history, changed)).stringify()
  assert_false(saved.contains("wrong_part"))
  let old = load_history(new_lab(), saved)
  assert_eq(old.history.length(), 2)
  let restored = import_report(old, held_report())
  assert_eq(restored.draft().decision, "revise")
  assert_eq(restored.draft().next, "Adjust bin")
  assert_true(load_history(new_lab(), "{").history_error)
}

///|
test "malformed or conflicting imports keep the currently reviewed trial" {
  let lab = import_report(new_lab(), held_report())
  let report = lab.report.unwrap()
  for
    source in [
      "{}",
      held_report() + " ",
      held_report().replace(old="\"selected\":\"\"", new="\"selected\":\"t1\""),
    ] {
    let blocked = import_report(lab, source)
    assert_true(blocked.notice != "")
    assert_eq(blocked.report.unwrap().digest, report.digest)
  }
  let saved = { ..new_lab(), history: [memo(lab, report, "now")], }
  assert_true(import_report(saved, held_report() + " ").report is None)
  assert_true(
    import_report(saved, held_report().replace(old="sample", new="new-run")).report
    is Some(_),
  )
}

///|
test "Factory route renders project stages, import errors, comparisons, dispositions and history" {
  let emit : @rabbita.Emit[Msg] = _ => @rabbita.none
  let base = empty(false, "test", { ideas: [], trials: [], })
  let opened = route({ ..base, standalone: true, }, "Factory", "")
  let start = view(emit, opened).render_to_string()
  for
    text in [
      "./ventures.html", "打开运行报告", "下载项目模板", "Research Proposal",
      "Opening Defense", "Final Defense",
    ] {
    assert_true(start.contains(text), msg=text)
  }
  assert_false(start.contains("保存本地复盘"))
  let error = update(
      emit,
      Factory(Loaded("", "已取消文件选择。")),
      opened,
    ).1
  assert_true(
    view(emit, error).render_to_string().contains("已取消文件选择。"),
  )
  let pasted = update(emit, Factory(Input(held_report())), error).1
  let checked = update(emit, Factory(Check), pasted).1
  let selected = update(emit, Factory(Select("vectie-t1")), checked).1
  let paused = update(emit, Factory(Decide("pause")), selected).1
  let draft = update(emit, Factory(Next("Check <tool>")), paused).1
  let row = memo(draft.lab, draft.lab.report.unwrap(), "now")
  let saved = { ..draft, lab: { ..draft.lab, history: [row], }, }
  let page = view(emit, saved).render_to_string()
  for
    text in [
      "vectie-t1", "无合格件", "仿真未选出方案", "每件成本", "T1 是否比简单方案节省人工",
      "导出后续试验", "本机复盘", "暂停", "Check &lt;tool&gt;",
    ] {
    assert_true(page.contains(text), msg=text)
  }
  assert_false(page.contains("<tool>"))
  assert_true(saved.desk.trials.is_empty())
  assert_true(saved.desk.ideas.is_empty())
  assert_eq(saved.draft, "")
  assert_eq(checked.lab.paste, "")
  assert_eq(route(saved, "Explore", "").lab.draft().decision, "pause")
}

///|
test "only the three known report filenames are available for automatic import" {
  assert_eq(published_run("factory-01"), Some("./factory-01.run.json"))
  assert_eq(published_run("console"), Some("./factory-01.console.json"))
  assert_eq(published_run("populated"), Some("./factory-01.populated.json"))
  assert_eq(published_run(""), None)
  assert_eq(published_run("report.json"), None)
}
