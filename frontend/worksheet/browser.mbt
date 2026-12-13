///|
priv struct Draft {
  mut generation : Int32
  mut dirty : Bool
}

///|
priv struct Controls {
  state : @js.Value
  note : @js.Value
  reply : @js.Value
  history : @js.Value
}

///|
fn id(key : String) -> @js.Value {
  @web.by_id(key)
}

///|
fn message(key : String, value : String) -> Unit {
  id(key).set_with_string("textContent", value)
}

///|
fn value(el : @js.Value) -> String {
  @web.text(el, "value")
}

///|
fn set(el : @js.Value, v : String) -> Unit {
  el.set_with_string("value", v)
}

///|
fn empty(el : @js.Value) -> Unit {
  @web.run(el, "replaceChildren", [])
}

///|
fn add(root : @js.Value, tag : String, content~ : String = "") -> @js.Value {
  let element = @web.element(tag)
  if content != "" {
    element.set_with_string("textContent", content)
  }
  @web.run(root, "appendChild", [element])
  element
}

///|
fn show(root : @js.Value, tag : String, content : String) -> Unit {
  ignore(add(root, tag, content~))
}

///|
fn watch(node : @js.Value, event : String, handler : () -> Unit) -> Unit {
  @web.on(node, event, _ => handler())
}

///|
fn button(
  root : @js.Value,
  key : String,
  caption : String,
  handler : () -> Unit,
) -> Unit {
  let b = add(root, "button", content=caption)
  b.set_with_string("type", "button")
  b.set_with_string("id", key)
  watch(b, "click", handler)
}

///|
fn option(el : @js.Value, key : String, caption : String) -> Unit {
  set(add(el, "option", content=caption), key)
}

///|
fn control(
  root : @js.Value,
  key : String,
  caption : String,
  initial : String,
  choices~ : Array[String]? = None,
) -> @js.Value {
  add(root, "label", content=caption).set_with_string("htmlFor", key)
  let node = match choices {
    Some(values) => {
      let select = add(root, "select")
      for s in values {
        option(select, s, s)
      }
      select
    }
    None => {
      let note = add(root, "textarea")
      note.set_with_string("maxLength", 16384)
      note
    }
  }
  node.set_with_string("id", key)
  set(node, initial)
  node
}

///|
fn confirm(msg : String) -> Bool {
  @web.call(@web.window(), "confirm", [@web.val(msg)]).cast()
}

///|
fn new_draft() -> Draft {
  let draft : Draft = { generation: 0, dirty: false, }
  @web.on(@web.window(), "beforeunload", e => {
    if draft.dirty {
      @web.run(e, "preventDefault", [])
      e.set_with_string("returnValue", "")
    }
  })
  draft
}

///|
fn Draft::changed(self : Draft) -> Unit {
  self.generation += 1
  self.dirty = true
}

///|
fn too_large(data : Json) -> Bool {
  let blob = @web.blob(
    @web.val(data.stringify()),
    "application/json;charset=utf-8",
  )
  let size : Double = blob.get_with_string("size")
  size > 40000000
}

///|
fn save(data : Json, name : String, formatted~ : Bool = false) -> Unit {
  let raw = if formatted { pretty(data) } else { data.stringify() }
  @web.download_blob(
    @web.blob(@web.val(raw), "application/json;charset=utf-8"),
    name,
  )
}

///|

///|
fn action(
  node : @js.Value,
  status : String,
  operation : () -> Unit raise ReviewError,
) -> Unit {
  watch(node, "click", () => {
    operation() catch {
      Invalid(msg) => message(status, msg)
    }
  })
}

///|
fn load_files(
  key : String,
  status : String,
  draft : Draft,
  receive : (Array[(String, Json)]) -> Unit raise ReviewError,
) -> Unit {
  fn read(event : @js.Value) -> @js_async.Promise[Unit] {
    let input = @web.get(event, "target")
    let files = @web.get(input, "files")
    draft.generation += 1
    let generation = draft.generation
    let multiple = key == "inbox-import"
    let count : Int32 = if @web.absent(files) {
      0
    } else if multiple {
      files.get_with_string("length")
    } else if @web.absent(files.get_with_index(0)) {
      0
    } else {
      1
    }
    let list : Array[@js.Value] = Array::makei(
      if count > 12 {
        0
      } else {
        count
      },
      i => files.get_with_index(i),
    )
    if key != "load" {
      set(input, "")
    }
    @js_async.Promise::from_async(async fn() {
      if count == 0 {
        return
      }
      try {
        let mut total = 0.0
        for f in list {
          let size : Double = f.get_with_string("size")
          total += size
        }
        if multiple && (count > 12 || total > 40000000) {
          raise Invalid("Choose at most 12 files totaling 40 MB.")
        }
        if total > 40000000 {
          raise Invalid(
            if key == "load" {
              "Review notes exceed 40 MB."
            } else {
              "A feedback file exceeds 40 MB."
            },
          )
        }
        let items = []
        for f in list {
          let request : @js_async.Promise[String] = @web.call(f, "text", []).cast()
          let raw = request.wait()
          items.push(
            (label(@web.text(f, "name"), "unnamed review file"), decode(raw)),
          )
        }
        if generation == draft.generation {
          receive(items)
        }
      } catch {
        Invalid(msg) =>
          if generation == draft.generation {
            message(status, msg)
          }
        e =>
          if generation == draft.generation {
            message(status, "Cannot read file. " + e.to_string())
          }
      }
      if key == "load" && generation == draft.generation {
        set(input, "")
      }
    })
  }
  @web.run(id(key), "addEventListener", [@web.val("change"), @web.val(read)])
}
