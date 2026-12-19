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
