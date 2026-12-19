///|
#derive(ToJson, FromJson)
struct Trial {
  idea : @board.Note
  step : String
  results : Array[String]
  done : Bool
}

///|
#derive(ToJson, FromJson)
struct Desk {
  ideas : Array[@board.Note]
  trials : Array[Trial]
}

///|
struct Model {
  board : @board.Board
  desk : Desk
  tab : String
  focus : String
  selected : String
  query : String
  composer : String
  draft : String
  message : String
  loading : Bool
  running : Bool
  live : Bool
  key : String
  scratch : Scratch
}

///|
enum Msg {
  Browse(String)
  Record(String)
  Follow(String, String)
  Work(String, String, String)
  Open(String, String)
  Filter(String)
  Search(String)
  Edit(String, String)
  Draft(String)
  Submit
  Start(String)
  Finish(String)
  Received(Result[String, Error])
  Reload
  PasteSample(String, String)
  Process(String, @board.Sheet)
  SortDeadline(Int32)
  ExportSheet(@board.Sheet)
}

///|
fn empty(live : Bool, key : String, desk : Desk) -> Model {
  {
    desk,
    tab: "Explore",
    focus: "all",
    selected: "",
    query: "",
    composer: "",
    draft: "",
    message: "",
    loading: true,
    running: false,
    live,
    key,
    scratch: blank_sheet(""),
    board: {
      day: "",
      wave: 0,
      notes: [],
      signals: [],
      gaps: [],
      cycles: [],
      prototypes: [],
    },
  }
}

///|
fn Model::idea(m : Model, id : String) -> @board.Note? {
  for n in m.desk.ideas {
    if id == n.id {
      return Some(n)
    }
  }
  if m.trial(id) is Some(t) {
    return Some(t.idea)
  }
  m.board.note(id)
}

///|
fn Model::trial(m : Model, id : String) -> Trial? {
  m.desk.trials.search_by(t => t.idea.id == id).map(i => m.desk.trials[i])
}

///|
fn references(n : @board.Note) -> String {
  if n.resident == "我" || n.sources.is_empty() {
    return n.id
  }
  let keys = n.sources.copy()
  keys.sort()
  n.scope + "-" + keys.join("|")
}

///|
fn ideas(m : Model) -> Array[@board.Note] {
  let out = []
  let seen = Set([])
  for n in m.desk.ideas + m.board.notes.rev() {
    if (n.experiment == "" && n.resident != "我") ||
      !@board.includes(m.focus, n.scope) ||
      !matches(m, n.title + n.thought + n.experiment) {
      continue
    }
    let key = references(n)
    if !seen.contains(key) {
      out.push(n)
      seen.insert(key)
    }
  }
  out
}

///|
fn matches(m : Model, text : String) -> Bool {
  text.to_lower().contains(m.query.trim().to_owned().to_lower())
}

///|
fn candidates(m : Model) -> Array[@board.Note] {
  let choices = m.desk.trials
    .filter(t => {
      !t.done &&
      @board.includes(m.focus, t.idea.scope) &&
      m.board.note(t.idea.id) is Some(_) &&
      matches(m, t.idea.title + t.step + t.results.join(" "))
    })
    .map(t => t.idea)
  for n in m.board.notes {
    if n.id.has_prefix("w\{m.board.wave}-") &&
      @board.includes(m.focus, n.scope) &&
      matches(m, n.title + n.thought) &&
      m.trial(n.id) is None {
      choices.push(n)
    }
  }
  choices.iter().take(12).to_array()
}

///|
fn experiment_draft(m : Model) -> String {
  let rows = []
  for idea in candidates(m) {
    if m.trial(idea.id) is Some(t) && t.results.get(0) is Some(latest) {
      rows.push(idea.id + " " + latest)
    }
  }
  let b = StringBuilder()
  for c in rows.join("\n").iter().take(700) {
    b.write_char(c)
  }
  b.to_string()
}

///|
fn route(m : Model, tab : String, id : String) -> Model {
  { ..m, tab, selected: id, composer: "", draft: "", query: "", message: "", }
}

///|
fn commit_draft(m : Model) -> Model {
  let value = m.draft.trim().to_owned()
  if value == "" {
    return m
  }
  if m.composer == "idea" {
    let id = "local-\{m.desk.ideas.length()+1}"
    let source = m.board.signal(m.selected)
    let title = value.split("\n").next().unwrap_or("").to_owned()
    let item : @board.Note = {
      id,
      title,
      thought: value,
      resident: "我",
      experiment: "",
      parent: "",
      query: "",
      sources: if source is Some(s) {
        [s.id]
      } else {
        []
      },
      scope: if m.focus == "all" {
        source.map(s => s.scope).unwrap_or("all")
      } else {
        m.focus
      },
    }
    return route(
      { ..m, desk: { ..m.desk, ideas: [item] + m.desk.ideas, }, },
      "Ideas",
      id,
    )
  }
  let trials = m.desk.trials.map(t => {
    if t.idea.id != m.selected {
      t
    } else if m.composer == "step" {
      { ..t, step: value, }
    } else {
      { ..t, results: [value] + t.results, }
    }
  })
  { ..m, desk: { ..m.desk, trials, }, composer: "", draft: "", }
}

///|
fn start(m : Model, id : String) -> Model {
  let next = route(m, "Projects", id)
  if m.trial(id) is Some(_) {
    return next
  }
  guard m.idea(id) is Some(idea) else { return m }
  let t : Trial = { idea, step: idea.experiment, results: [], done: false, }
  {
    ..next,
    desk: { ..m.desk, trials: [t] + m.desk.trials, },
    composer: if t.step == "" {
      "step"
    } else {
      ""
    },
  }
}

///|
fn finish(m : Model, id : String) -> Model {
  let trials = m.desk.trials.map(t => {
    if t.idea.id == id {
      { ..t, done: !t.done, }
    } else {
      t
    }
  })
  { ..m, desk: { ..m.desk, trials, }, }
}

///|
fn endpoint(name : String) -> String {
  @web.text(
    @web.construct("URL", [@web.val(name), @web.val(@web.page())]),
    "href",
  )
}

///|
fn load(emit : @rabbita.Emit[Msg]) -> @rabbita.Cmd {
  @http.get(endpoint("./ventures.json")).expect_text(r => emit(Received(r)))
}

///|
fn persist(before : Model, next : Model) -> Model {
  if @web.write(before.key, ToJson::to_json(next.desk).stringify()) {
    next
  } else {
    {
      ..before,
      message: "浏览器无法保存，请允许本站使用本地存储。",
    }
  }
}

///|
fn update(
  emit : @rabbita.Emit[Msg],
  msg : Msg,
  m : Model,
) -> (@rabbita.Cmd, Model) {
  let next = match msg {
    PasteSample(id, text) => { ..m, scratch: { ..blank_sheet(id), text, }, }
    Process(id, sheet) => { ..m, scratch: process_text(m.scratch, id, sheet), }
    SortDeadline(i) => {
      let sorted = m.scratch.rows.copy()
      sorted.sort_by((a, b) => {
        if a[i] == b[i] {
          0
        } else if a[i] == "" {
          1
        } else if b[i] == "" {
          -1
        } else {
          a[i].compare(b[i])
        }
      })
      { ..m, scratch: { ..m.scratch, rows: sorted, }, }
    }
    ExportSheet(sheet) => {
      if !m.scratch.rows.is_empty() {
        @web.download(
          sheet.csv(m.scratch.rows),
          "text/csv;charset=utf-8",
          "MoonTown-" + m.scratch.id + ".csv",
        )
      }
      return (@rabbita.none, m)
    }
    Browse(scope) => { ..route(m, "Ideas", ""), focus: scope, }
    Record(id) =>
      { ..m, tab: "Signals", selected: id, composer: "idea", draft: "", }
    Follow(scope, draft) =>
      { ..m, focus: scope, composer: "explore", draft, message: "", }
    Work(id, composer, draft) =>
      { ..m, selected: id, composer, draft, message: "", }
    Reload => return (load(emit), { ..m, loading: true, message: "", })
    Received(r) => {
      let b = match r {
        Ok(raw) => Some(@board.decode(raw)) catch { _ => None }
        Err(_) => None
      }
      if b is Some(board) {
        if m.running {
          let next = if m.composer == "experiment" {
            route(m, "Projects", "")
          } else if m.composer == "explore" {
            route(m, "Explore", "")
          } else {
            m
          }
          {
            ..next,
            board,
            running: false,
            loading: false,
            message: if board.notes.length() == m.board.notes.length() &&
              board.cycles.length() == m.board.cycles.length() {
              "本轮没有新增观察。"
            } else {
              ""
            },
          }
        } else {
          { ..m, board, loading: false, }
        }
      } else {
        {
          ..m,
          loading: false,
          running: false,
          message: if m.running {
            "本轮未完成，原有记录已保留。请检查研究站后重试。"
          } else {
            "暂时读不到研究记录。"
          },
        }
      }
    }
    Open(tab, id) => {
      let next = route(m, tab, id)
      if m.idea(id) is Some(n) && !@board.includes(m.focus, n.scope) {
        { ..next, focus: "all", }
      } else {
        next
      }
    }
    Filter(focus) => { ..route(m, m.tab, ""), focus, }
    Search(query) =>
      { ..m, query, selected: if m.composer == "" { "" } else { m.selected }, }
    Draft(draft) => { ..m, draft, }
    Edit(composer, draft) =>
      {
        ..m,
        composer,
        draft,
        message: "",
        selected: if composer == "idea" {
          ""
        } else {
          m.selected
        },
      }
    Start(id) => persist(m, start(m, id))
    Finish(id) => persist(m, finish(m, id))
    Submit if m.composer is ("explore" | "experiment") => {
      if m.running || m.loading || !m.live {
        return (@rabbita.none, m)
      }
      let trial = m.composer == "experiment"
      let body : Json = if trial {
        {
          "focus": m.focus,
          "feedback": m.draft,
          "ideas": candidates(m).map(n => n.id),
        }
      } else {
        { "focus": m.focus, "feedback": m.draft }
      }
      return (
        @http.post(endpoint(if trial { "./experiment" } else { "./explore" }))
        .with_json(body)
        .expect_text(r => emit(Received(r))),
        { ..m, running: true, },
      )
    }
    Submit => persist(m, commit_draft(m))
  }
  if msg
    is (Open(_, _)
    | Filter(_)
    | Start(_)
    | Browse(_)
    | Submit
    | Follow(_, _)
    | Record(_)
    | Work(_, _, _)
    | Edit(_, _)) {
    ignore(
      @web.later(0, () => {
        let detail = @web.by_id("venture-detail")
        if !@web.absent(detail) {
          @web.run(detail, "scrollTo", [@web.val(0), @web.val(0)])
        }
        if next.composer != "" {
          let editor = @web.by_id("venture-editor")
          if !@web.absent(editor) {
            @web.run(editor, "focus", [])
          }
        } else {
          @web.run(@web.window(), "scrollTo", [@web.val(0), @web.val(0)])
        }
      }),
    )
  }
  (@rabbita.none, next)
}

///|
priv struct State(Model)

///|
impl Eq for State with fn equal(_, _) {
  false
}

///|
fn main {
  let element = @web.get(@web.global("document"), "documentElement")
  let live = @web.text(@web.get(element, "dataset"), "mode") == "live"
  let key = "moonproj.ventures.v1" +
    (if live {
      @web.text(@web.get(element, "dataset"), "study")
    } else {
      "-snapshot"
    })
  let saved : Desk = @json.from_json(@json.parse(@web.read(key))) catch {
    _ => { ideas: [], trials: [], }
  }
  let runtime = @rabbita.new(() => {
    let (model, emit) = @rabbita.create_state_with_init(
      init=emit => {
        let model = empty(live, key, saved)
        let project = @web.query(@web.url(@web.page()), "mvp")
        let initial = if project is ("cp" | "cn") {
          route(model, "Projects", "mvp-" + project)
        } else {
          model
        }
        (State(initial), load(emit))
      },
      update=(state, msg, emit) => {
        let (cmd, m) = update(emit, msg, state.0)
        (State(m), cmd)
      },
    )
    model.map(s => view(emit, s.0))
  })
  runtime.mount("app")
}
