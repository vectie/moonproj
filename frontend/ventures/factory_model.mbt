///|
/// Only this compact record can enter local history. It is independent of
/// the opportunity board, the resident prompt and any company ledger.
#derive(ToJson, FromJson)
struct Memo {
  project : String
  run : String
  product : String
  revision : String
  digest : String
  recorded : String
  selected : String
  summary : String
  decision : String
  next : String
}

///|
struct Disposition {
  decision : String
  next : String
}

///|
struct FactoryLab {
  studies : Array[@factory.Study]
  study : String
  report : @factory.Review?
  drafts : Map[String, Disposition]
  history : Array[Memo]
  history_error : Bool
  paste : String
  notice : String
  loading : Bool
}

///|
enum FactoryAction {
  Plan
  Select(String)
  Choose
  Loaded(String, String)
  Input(String)
  Check
  Decide(String)
  Next(String)
  Save
  Export
}

///|
fn new_lab() -> FactoryLab {
  {
    studies: @factory.studies(),
    study: "autonomous-factory",
    report: None,
    drafts: Map([]),
    history: [],
    history_error: false,
    paste: "",
    notice: "",
    loading: false,
  }
}

///|
fn published_run(name : String) -> String? {
  match name {
    "factory-01" => Some("./factory-01.run.json")
    "populated" => Some("./factory-01.populated.json")
    "console" => Some("./factory-01.console.json")
    _ => None
  }
}

///|
fn load_history(lab : FactoryLab, text : String) -> FactoryLab {
  if text == "" {
    return lab
  }
  let history : Array[Memo] = @json.from_json(@json.parse(text)) catch {
    _ => return { ..lab, history_error: true, }
  }
  { ..lab, history, }
}

///|
fn FactoryLab::current(lab : FactoryLab) -> @factory.Study {
  lab.studies
  .iter()
  .filter(s => s.id == lab.study)
  .next()
  .unwrap_or(lab.studies[1])
}

///|
fn FactoryLab::draft(lab : FactoryLab) -> Disposition {
  lab.drafts.get(lab.study).unwrap_or({ decision: "review", next: "", })
}

///|
fn FactoryLab::edit(lab : FactoryLab, draft : Disposition) -> FactoryLab {
  let drafts = lab.drafts.copy()
  drafts[lab.study] = draft
  { ..lab, drafts, notice: "", }
}

///|
fn import_report(lab : FactoryLab, source : String) -> FactoryLab {
  let report = @factory.review(source) catch {
    Failure::Failure(msg) => return { ..lab, notice: msg, }
    _ =>
      return { ..lab, notice: "请核对试验目标和产业研究字段。", }
  }
  if lab.history.any(x => {
      x.run == report.run_id &&
      x.product == report.product_id &&
      x.revision == report.revision &&
      x.digest != report.digest
    }) ||
    (
      lab.report is Some(last) &&
      last.run_id == report.run_id &&
      last.product_id == report.product_id &&
      last.revision == report.revision &&
      last.digest != report.digest
    ) {
    return {
      ..lab,
      notice: "同一产品和修订的运行编号已有不同内容。请核对原文件或使用新的运行编号。",
    }
  }
  if lab.report is Some(last) && last.digest == report.digest {
    return {
      ..lab,
      notice: "已打开相同的报告，保留当前草稿。",
      paste: "",
    }
  }
  let drafts : Map[String, Disposition] = Map([])
  for s in lab.studies {
    let previous = lab.history
      .iter()
      .filter(x => x.project == s.id && x.digest == report.digest)
      .next()
    drafts[s.id] = if previous is Some(x) {
      { decision: x.decision, next: x.next, }
    } else {
      {
        decision: "review",
        next: if s.id == "industrial-intelligence" {
          report.research_next
        } else {
          report.next
        },
      }
    }
  }
  { ..lab, report: Some(report), drafts, paste: "", notice: "", }
}

///|
fn memo(lab : FactoryLab, r : @factory.Review, now : String) -> Memo {
  let draft = lab.draft()
  let summary = if r.alternatives.iter().filter(c => c.id == r.selected).next()
    is Some(c) {
    "合格 \{c.accepted}/\{c.units} · 每件 \{price(c)} · 人工 \{c.human_s} 秒"
  } else {
    "没有选定方案"
  }
  {
    recorded: now,
    project: lab.study,
    run: r.run_id,
    product: r.product_id,
    revision: r.revision,
    digest: r.digest,
    selected: r.selected,
    summary,
    decision: draft.decision,
    next: draft.next.trim().to_owned(),
  }
}

///|
fn record_memo(history : Array[Memo], entry : Memo) -> Array[Memo] {
  let prior = history
    .iter()
    .filter(x => x.project == entry.project && x.digest == entry.digest)
    .next()
  if prior is Some(x) && x.decision == entry.decision && x.next == entry.next {
    return history
  }
  [entry] + history
}

///|
fn factory_update(
  emit : @rabbita.Emit[Msg],
  action : FactoryAction,
  m : Model,
) -> (@rabbita.Cmd, Model) {
  let lab = m.lab
  let draft = lab.draft()
  let next = match action {
    Plan => {
      let s = lab.current()
      @web.download(
        ToJson::to_json(s.template).stringify(indent=2),
        "application/json;charset=utf-8",
        s.id + "-plan.json",
      )
      lab
    }
    Select(study) => { ..lab, study, notice: "", }
    Choose =>
      return (
        @cmd.custom_cmd(scheduler => {
          @web.pick(
            "__moonprojFactoryCancel",
            8000000,
            "请选择 8 MB 以内的 JSON。",
            (text, error) => scheduler.add(emit(Factory(Loaded(text, error)))),
          )
        }),
        {
          ..m,
          lab: { ..lab, loading: true, notice: "正在读取运行报告…", },
        },
      )
    Loaded(text, error) => {
      let ready = { ..lab, loading: false, }
      if error != "" {
        { ..ready, notice: error, }
      } else {
        import_report(ready, text)
      }
    }
    Input(paste) => { ..lab, paste, notice: "", }
    Check => import_report(lab, lab.paste)
    Decide(decision) => lab.edit({ ..draft, decision, })
    Next(next) => lab.edit({ ..draft, next, })
    Save | Export => {
      guard lab.report is Some(r) else { return (@rabbita.none, m) }
      let packet = r.feedback(lab.study, draft.decision, draft.next) catch {
        _ =>
          return (
            @rabbita.none,
            {
              ..m,
              lab: { ..lab, notice: "请填写下一步，最多 2000 字。", },
            },
          )
      }
      if action is Export {
        @web.download(
          packet.stringify(indent=2),
          "application/json;charset=utf-8",
          lab.study + "-feedback.json",
        )
        lab
      } else {
        let key = m.key + "-factory-v1"
        let stored = load_history(new_lab(), @web.read(key))
        if lab.history_error ||
          stored.history_error ||
          ToJson::to_json(stored.history) != ToJson::to_json(lab.history) {
          {
            ..lab,
            notice: "记录已变化或无法读取。请先导出后续试验，再刷新页面。",
          }
        } else {
          let history = record_memo(lab.history, memo(lab, r, @web.now()))
          if @web.write(key, ToJson::to_json(history).stringify()) {
            {
              ..lab,
              history,
              notice: "已保存到本机，未提交到公司。",
            }
          } else {
            {
              ..lab,
              notice: "无法保存。请允许本站使用本地存储或导出后续试验。",
            }
          }
        }
      }
    }
  }
  (@rabbita.none, { ..m, lab: next, })
}
