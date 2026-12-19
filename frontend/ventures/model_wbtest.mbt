///|
test "autonomous trials use open research and fresh ideas, only preview the latest feedback" {
  let root = empty(true, "", { ideas: [], trials: [], })
  let n : @board.Note = {
    id: "w1-cp1",
    resident: "cp1",
    scope: "cp",
    title: "食堂",
    experiment: "",
    query: "",
    parent: "",
    sources: [],
    thought: "",
  }
  let cn = { ..n, id: "w2-cn1", scope: "cn", title: "刻蚀", }
  let t : Trial = {
    idea: n,
    done: false,
    step: "",
    results: ["最新", "旧记录"],
  }
  let m = {
    ..root,
    board: { ..root.board, notes: [n, cn], wave: 2, },
    desk: { ideas: [], trials: [t, { ..t, idea: { ..n, id: "local-1", }, }], },
  }
  assert_eq(candidates(m).map(n => n.id), ["w1-cp1", "w2-cn1"])
  assert_eq(experiment_draft(m), "w1-cp1 最新")
  assert_eq(experiment_draft({ ..m, focus: "cn", }), "")
  assert_true(candidates(finish({ ..m, focus: "cp", }, n.id)).is_empty())
  let attempt : @board.Attempt = {
    idea: n.id,
    reason: "",
    terms: [],
    markers: [],
    observation: "",
    sources: [],
    expectation: "",
    review: "先放下",
  }
  let cycle : @board.Cycle = {
    day: "",
    attempts: [attempt],
    decision: "结束",
    next: "",
  }
  assert_true(visible_attempts({ ..m, focus: "cn", }, cycle).is_empty())
  assert_true(
    latest_review({ ..m, board: { ..m.board, cycles: [cycle, cycle], }, }, n.id)
    is Some((2, "先放下")),
  )
}

///|
test "a one-line idea can start immediately, record a result and reopen" {
  let base = empty(false, "", { ideas: [], trials: [], })
  let saved = commit_draft({
    ..base,
    composer: "idea",
    draft: "试一次交接清单",
    focus: "cp",
  })
  assert_eq(saved.tab, "Ideas")
  assert_eq(ideas(saved).length(), 1)
  assert_eq(ideas({ ..saved, focus: "cn", }).length(), 0)
  let id = saved.selected
  let project = start(saved, id)
  assert_eq(project.tab, "Projects")
  assert_eq(start(project, id).desk.trials.length(), 1)
  let ready = commit_draft({ ..project, draft: "先做一页", })
  let done = commit_draft({
    ..ready,
    composer: "result",
    draft: "已经有了模板",
  })
  assert_true(
    finish(done, id).trial(id)
    is Some(
      { step: "先做一页", done: true, results: ["已经有了模板"], .. },
    ),
  )
  assert_true(
    finish(finish(done, id), id).trial(id) is Some({ done: false, .. }),
  )
  let restored : Desk = @json.from_json(ToJson::to_json(done.desk))
  assert_eq(restored.trials[0].idea.title, "试一次交接清单")
}

///|
test "source-backed ideas retain their link and a standalone note has none" {
  let m = empty(true, "", { ideas: [], trials: [], })
  let s : @board.Signal = {
    id: "x",
    scope: "cn",
    sector: "",
    title: "x",
    kind: "",
    date: "",
    url: "https://example.org",
    detail: "",
  }
  let base = {
    ..m,
    board: { ..m.board, signals: [s], },
    draft: "核对功率",
    composer: "idea",
  }
  let saved = commit_draft({ ..base, selected: "x", })
  assert_true(saved.desk.ideas[0] is { scope: "cn", sources: ["x"], .. })
  assert_eq(commit_draft(base).desk.ideas[0].sources, [])
  assert_true(ideas({ ..saved, query: "无匹配", }).is_empty())
  let n = { ..saved.desk.ideas[0], resident: "cn1", experiment: "试一下", }
  assert_eq(references(n), references({ ..n, id: "other", resident: "cp1", }))
  assert_true(references(n) != references(saved.desk.ideas[0]))
}
