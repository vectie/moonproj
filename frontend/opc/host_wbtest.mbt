///|
/// Test-only global overrides preserve own-property descriptors. The browser
/// under test can exercise storage denial, interrupted reads and late events.
fn host_define(owner : @js.Value, key : String, descriptor : @js.Value) -> Unit {
  if descriptor.is_undefined() {
    @web.unset(owner, key)
  } else {
    @web.run(@web.global("Object"), "defineProperty", [
      owner,
      @web.val(key),
      descriptor,
    ])
  }
}

///|
fn[T] host_set(
  state : @js.Value,
  key : String,
  v : T,
  owner~ : @js.Value = @js.globalThis,
) -> Unit {
  let descriptor = @web.call(
    @web.global("Object"),
    "getOwnPropertyDescriptor",
    [owner, @web.val(key)],
  )
  let saved = @web.json({ "key": key })
  saved.set_with_string("descriptor", descriptor)
  saved.set_with_string("owner", owner)
  host_push(state, "saved", saved)
  let next = @web.json({ "writable": true, "configurable": true })
  next.set_with_string("value", v)
  host_define(owner, key, next)
}

///|
fn host_start(key : String) -> @js.Value {
  let state = @web.json({
    "saved": [],
    "events": [],
    "requests": [],
    "pending": [],
    "downloads": [],
    "listeners": [],
  })
  host_set(state, key, state)
  state
}

///|
fn host_stop(key : String) -> Unit {
  let saved = @web.get(@web.global(key), "saved")
  let count : Int32 = saved.get_with_string("length")
  for i = count - 1; i >= 0; i = i - 1 {
    let item : @js.Value = saved.get_with_index(i)
    host_define(
      @web.get(item, "owner"),
      @web.text(item, "key"),
      @web.get(item, "descriptor"),
    )
  }
}

///|
fn host_item(state : @js.Value, key : String, i : Int32) -> @js.Value {
  @web.get(state, key).get_with_index(i)
}

///|
fn host_json(v : @js.Value) -> String {
  if @web.absent(v) {
    "null"
  } else {
    @web.string(@web.call(@web.global("JSON"), "stringify", [v]))
  }
}

///|
fn[T] host_push(state : @js.Value, key : String, v : T) -> Unit {
  @web.run(@web.get(state, key), "push", [@web.val(v)])
}

///|
fn host_join(state : @js.Value, key : String) -> String {
  @web.string(@web.call(@web.get(state, key), "join", [@web.val("|")]))
}

///|
fn host_invoke(f : @js.Value, args : FixedArray[@js.Value]) -> Unit {
  let _ : @js.Value = f.apply(args)
}

///|
fn host_env(name : String) -> String {
  @web.text(@web.get(@web.global("process"), "env"), name)
}

///|
fn host_module(name : String) -> @js.Value {
  @js.require("node:" + name)
}

///|
fn host_read(path : String) -> String {
  if path == "" {
    return ""
  }
  @web.string(
    @web.call(host_module("fs"), "readFileSync", [
      @web.val(path),
      @web.val("utf8"),
    ]),
  )
}

///|
fn host_write(path : String, v : @js.Value) -> Unit {
  if path != "" {
    @web.run(host_module("fs"), "writeFileSync", [@web.val(path), v])
  }
}

///|
fn host_output(key : String, name : String, v : @js.Value) -> Unit {
  let dir = host_env(key)
  if dir != "" {
    host_write(dir + "/" + name, v)
  }
}

///|
fn host_buffer(input : String, codec : String) -> @js.Value {
  @web.call(@web.global("Buffer"), "from", [@web.val(input), @web.val(codec)])
}

///|
fn host_encode(buf : @js.Value, codec : String) -> String {
  @web.string(@web.call(buf, "toString", [@web.val(codec)]))
}

///|
fn host_zip(input : String) -> String {
  let zip = host_buffer(input, "base64")
  let rows : Array[Json] = []
  fn size(i : Int32, wide : Bool) -> Int32 {
    @web.call(zip, if wide { "readUInt32LE" } else { "readUInt16LE" }, [
      @web.val(i),
    ]).cast()
  }
  fn part(i : Int32, n : Int32) -> @js.Value {
    @web.call(zip, "subarray", [@web.val(i), @web.val(i + n)])
  }
  let mut offset = 0
  while size(offset, true) == 0x04034b50 {
    let length = size(offset + 18, true)
    let name_size = size(offset + 26, false)
    let start = offset + 30 + name_size + size(offset + 28, false)
    let data = part(start, length)
    rows.push({
      "name": host_encode(part(offset + 30, name_size), "utf8"),
      "base64": host_encode(data, "base64"),
      "text": host_encode(data, "utf8"),
    })
    offset = start + length
  }
  Json::array(rows).stringify()
}

///|
fn host_details(html : String, text : String, all~ : Bool) -> Bool {
  guard html.find(text) is Some(stop) else { return false }
  let stack : Array[Bool] = []
  let mut last = false
  let mut i = 0
  while i < stop {
    guard html[i:].find("<") is Some(delta) else { break }
    let start = i + delta
    if start >= stop {
      break
    }
    let tail = html[start:]
    if tail.has_prefix("</details>") {
      ignore(stack.pop())
      i = start + 10
      continue
    }
    if !tail.has_prefix("<details") {
      i = start + 1
      continue
    }
    guard tail.find(">") is Some(length) else { break }
    let tag = tail[:length + 1].to_owned()
    let re = @web.construct("RegExp", [@web.val("\\sopen(?:[=\\s>])")])
    last = @web.call(re, "test", [@web.val(tag)]).cast()
    stack.push(last)
    i = start + length + 1
  }
  if all {
    stack.all(v => v)
  } else {
    last
  }
}

///|
fn host_failure(msg : String) -> Unit {
  abort(msg)
}

///|
fn host_storage(
  state : @js.Value,
  key~ : String = "store",
  event~ : String = "",
  clear~ : String = "",
  failed~ : Bool = false,
) -> @js.Value {
  let data = @web.construct("Map", [])
  state.set_with_string(key, data)
  let storage = @web.object()
  storage.set_with_string("getItem", (key : String) => {
    let item = @web.call(data, "get", [@web.val(key)])
    if @web.absent(item) {
      @web.json(Json::null())
    } else {
      item
    }
  })
  storage.set_with_string("setItem", (key : String, value : String) => {
    if event != "" {
      host_push(state, "events", event)
    }
    if failed {
      return host_failure("storage denied")
    }
    @web.run(data, "set", [@web.val(key), @web.val(value)])
  })
  storage.set_with_string("removeItem", (key : String) => {
    if clear != "" {
      host_push(state, "events", clear)
    }
    @web.run(data, "delete", [@web.val(key)])
  })
  storage
}

///|
fn host_window(
  state : @js.Value,
  url : String,
  storage : @js.Value,
) -> @js.Value {
  let window = @web.json({ "location": { "href": url }, "history": {} })
  window.set_with_string("localStorage", storage)
  let loc = @web.get(window, "location")
  loc.set_with_string("assign", (page : String) => {
    state.set_with_string("assigned", page)
  })
  fn navigate(_ : @js.Value, _ : @js.Value, href : @js.Value) {
    loc.set_with_string("href", @web.string(href))
  }
  for name in ["pushState", "replaceState"] {
    @web.get(window, "history").set_with_string(name, navigate)
  }
  window.set_with_string("addEventListener", (name : String, f : @js.Value) => {
    if name == "popstate" {
      host_push(state, "listeners", f)
    }
  })
  host_set(state, "window", window)
  window
}

///|
fn host_pop(state : @js.Value, url : String) -> Unit {
  @web.get(@web.window(), "location").set_with_string("href", url)
  let listeners = @web.get(state, "listeners")
  let count : Int32 = listeners.get_with_string("length")
  for i in 0..<count {
    @web.run(listeners, i.to_string(), [@web.json({ "type": "popstate" })])
  }
}

///|
fn host_method(config : @js.Value) -> String {
  if @web.absent(config) {
    return "GET"
  }
  let verb = @web.text(config, "method")
  if verb == "" {
    "GET"
  } else {
    verb
  }
}

///|
fn host_pending(pending : @js.Value) -> @js.Value {
  let request = @web.object()
  request.set_with_string("then", (callback : @js.Value) => {
    pending.set_with_string("callback", callback)
    let chain = @web.object()
    chain.set_with_string("catch", (reject : @js.Value) => {
      pending.set_with_string("failure", reject)
    })
    chain
  })
  request
}

///|
fn host_answer(state : @js.Value, body : String, status~ : Int32 = 200) -> Unit {
  let pending = @web.call(@web.get(state, "pending"), "shift", [])
  let response = @web.json({ "status": status })
  response.set_with_string("text", () => {
    let promise = @web.object()
    promise.set_with_string("then", (resolve : @js.Value) => {
      host_invoke(resolve, [@web.val(body)])
    })
    promise
  })
  @web.run(pending, "callback", [response])
}

///|
fn host_reject(state : @js.Value) -> Unit {
  let pending = @web.call(@web.get(state, "pending"), "shift", [])
  @web.run(pending, "failure", [@web.construct("Error", [@web.val("offline")])])
}

///|
fn host_request(
  state : @js.Value,
  url : String,
  options : @js.Value,
) -> @js.Value {
  let request = @web.json({ "url": url })
  @web.run(@web.global("Object"), "assign", [request, options])
  host_push(state, "requests", request)
  let pending = @web.object()
  host_push(state, "pending", pending)
  host_pending(pending)
}

///|
fn host_constructor(create : (@js.Value) -> @js.Value) -> @js.Value {
  let handler = @web.object()
  handler.set_with_string("construct", (_ : @js.Value, args : @js.Value) => {
    create(args)
  })
  @web.construct("Proxy", [@web.global("Object"), handler])
}

///|
fn host_downloads(state : @js.Value, mode : String) -> Unit {
  let blobs = @web.construct("Map", [])
  let blob_class = host_constructor(args => {
    let parts : @js.Value = args.get_with_index(0)
    let opts : @js.Value = args.get_with_index(1)
    let item = @web.object()
    if !@web.absent(opts) {
      item.set_with_string("type", @web.get(opts, "type"))
    }
    if mode == "packet" {
      let parts_bytes = @web.json([])
      let count : Int32 = parts.get_with_string("length")
      for i in 0..<count {
        let bytes = @web.call(@web.global("Buffer"), "from", [
          parts.get_with_index(i),
        ])
        @web.run(parts_bytes, "push", [bytes])
      }
      let bytes = @web.call(@web.global("Buffer"), "concat", [parts_bytes])
      item.set_with_string("base64", host_encode(bytes, "base64"))
      item.set_with_string("text", host_encode(bytes, "utf8"))
    } else {
      item.set_with_string("text", @web.call(parts, "join", [@web.val("")]))
    }
    item
  })
  host_set(state, "Blob", blob_class)
  host_set(
    state,
    "createObjectURL",
    (blob : @js.Value) => {
      let key = "blob:" + @web.text(blobs, "size")
      @web.run(blobs, "set", [@web.val(key), blob])
      key
    },
    owner=@web.global("URL"),
  )
  host_set(state, "revokeObjectURL", () => (), owner=@web.global("URL"))
  let document = @web.object()
  document.set_with_string("createElement", () => {
    let element = @web.object()
    element.set_with_string("click", () => {
      let saved = @web.call(blobs, "get", [@web.get(element, "href")])
      let item = @web.object()
      item.set_with_string(
        if mode == "plan" || mode == "offer" {
          "name"
        } else {
          "filename"
        },
        @web.get(element, "download"),
      )
      item.set_with_string("text", @web.get(saved, "text"))
      if mode == "packet" || mode == "plan" {
        item.set_with_string("type", @web.get(saved, "type"))
      }
      if mode == "packet" {
        item.set_with_string("base64", @web.get(saved, "base64"))
      }
      host_push(state, "downloads", item)
    })
    element
  })
  host_set(state, "document", document)
  if mode != "plan" {
    host_set(state, "setTimeout", () => 0)
  }
}

///|
fn host_delivery(key : String, mode : String, run : () -> Unit) -> Unit {
  let state = host_start(key)
  defer host_stop(key)
  if mode == "offer" {
    let win = host_window(
      state,
      "https://example.test/?task=offer-task",
      host_storage(state, key="storage", event="store"),
    )
    for verb in ["pushState", "replaceState"] {
      @web.get(win, "history").set_with_string(verb, () => ())
    }
  } else {
    let storage = @web.object()
    state.set_with_string("storage", 0)
    storage.set_with_string("setItem", () => {
      let count : Int32 = state.get_with_string("storage")
      state.set_with_string("storage", count + 1)
      host_failure("delivery stays page-local")
    })
    storage.set_with_string("getItem", () => @web.json(Json::null()))
    host_set(state, "localStorage", storage)
  }
  host_set(state, "fetch", (url : String, config : @js.Value) => {
    if mode == "offer" {
      host_push(state, "events", host_method(config))
    }
    host_request(state, url, config)
  })
  host_downloads(state, mode)
  run()
}

///|
fn host_result(state : @js.Value, key : String) -> String {
  let result = @web.object()
  for k in ["requests", "downloads", key] {
    result.set_with_string(k, @web.get(state, k))
  }
  host_json(result)
}

///|
fn host_entries(key : String) -> String {
  let data = @web.get(@web.global("__offerTransport"), key)
  host_json(
    @web.call(@web.global("Array"), "from", [@web.call(data, "entries", [])]),
  )
}
