///|
pub fn unset(owner : @js.Value, key : String) -> Unit {
  run(global("Reflect"), "deleteProperty", [owner, val(key)])
}

///|
pub fn same(a : @js.Value, b : @js.Value) -> Bool {
  call(global("Object"), "is", [a, b]).cast()
}

///|
pub fn deadline_request(
  url : String,
  verb : String,
  key : String,
  body : String,
  receive : (Int32, String) -> Unit,
  charter~ : Bool,
  timeout_ms~ : Int32 = 30000,
) -> Unit {
  let controller = if absent(global("AbortController")) {
    None
  } else {
    Some(construct("AbortController", []))
  }
  let mut done = false
  let mut timer = object()
  fn finish(code : Int32, message : String) {
    if done {
      return
    }
    done = true
    run(@js.globalThis, "clearTimeout", [timer])
    receive(code, message)
  }
  timer = later(timeout_ms, () => {
    finish(0, "{\"error\":\"request_timeout\"}")
    if controller is Some(ctl) {
      run(ctl, "abort", [])
    }
  })
  let headers = json({ "Accept": "application/json" })
  let options = object()
  options.set_with_string("method", verb)
  options.set_with_string("credentials", "same-origin")
  options.set_with_string("headers", headers)
  if verb == "POST" || (charter && verb == "PUT") {
    headers.set_with_string("Content-Type", "application/json")
    if !charter || key != "" {
      headers.set_with_string("Idempotency-Key", key)
    }
    options.set_with_string("body", body)
  }
  if controller is Some(ctl) {
    options.set_with_string("signal", get(ctl, "signal"))
  }
  if !attempt(
      () => {
        let request = call(@js.globalThis, "fetch", [val(url), options])
        let response = call(request, "then", [
          val((r : @js.Value) => {
            call(call(r, "text", []), "then", [
              val((s : String) => finish(r.get_with_string("status"), s)),
            ])
          }),
        ])
        run(response, "catch", [val(() => finish(0, ""))])
        true
      },
      false,
    ) {
    finish(0, "")
  }
}

///|
pub fn cancel(key : String) -> Unit {
  if !absent(global(key)) {
    run(@js.globalThis, key, [])
  }
}

///|
pub fn pick(
  key : String,
  limit : Int32,
  too_large : String,
  receive : (String, String) -> Unit,
) -> Unit {
  cancel(key)
  if absent(document()) {
    return receive("", "本地文件选择器不可用。")
  }
  let input = element("input")
  input.set_with_string("type", "file")
  input.set_with_string("accept", ".json,application/json")
  get(input, "style").set_with_string("display", "none")
  let mut done = false
  let mut cancel = object()
  fn finish(value : String, err : String) {
    if done {
      return
    }
    done = true
    run(input, "remove", [])
    if same(global(key), cancel) {
      unset(@js.globalThis, key)
    }
    receive(value, err)
  }
  fn cancelled() {
    finish("", "已取消文件选择。")
  }
  cancel = val(cancelled)
  @js.globalThis.set_with_string(key, cancel)
  run(input, "addEventListener", [val("cancel"), cancel, json({ "once": true })])
  fn changed() {
    let files = get(input, "files")
    if absent(files) {
      return cancelled()
    }
    let file : @js.Value = files.get_with_index(0)
    if absent(file) {
      return cancelled()
    }
    let size : Double = file.get_with_string("size")
    if size > limit.to_double() {
      return finish("", too_large)
    }
    let response = call(call(file, "text", []), "then", [
      val((data : String) => finish(data, "")),
    ])
    run(response, "catch", [
      val(() => finish("", "无法读取文件；请重新选择。")),
    ])
  }
  run(input, "addEventListener", [
    val("change"),
    val(changed),
    json({ "once": true }),
  ])
  run(get(document(), "body"), "appendChild", [input])
  if !attempt(
      () => {
        run(input, "click", [])
        true
      },
      false,
    ) {
    finish("", "无法打开文件选择器。")
  }
}

///|
pub fn location_url() -> @js.Value {
  url(text(get(window(), "location"), "href"))
}

///|
pub fn page_token(key : String) -> String {
  if absent(window()) {
    return ""
  }
  let params = get(location_url(), "searchParams")
  let values = call(params, "getAll", [val(key)])
  let count : Int32 = values.get_with_string("length")
  if count == 0 {
    return ""
  }
  let token : String = values.get_with_index(0)
  if count == 1 && token != "" {
    token
  } else {
    "!invalid"
  }
}

///|
pub fn product_id(value : String) -> Bool {
  value != "" &&
  value.length() <= 96 &&
  value
  .iter()
  .all(c => c.is_ascii_lowercase() || c.is_ascii_digit() || c == '-' || c == '_')
}

///|
pub fn without_hash(url : String) -> String {
  url.split("#").to_array()[0].to_owned()
}

///|
pub fn update_history(u : @js.Value, push : Bool, replace : Bool) -> Unit {
  let current = without_hash(text(get(window(), "location"), "href"))
  let target = without_hash(text(u, "href"))
  let history = get(window(), "history")
  if push && current != target {
    u.set_with_string("hash", "")
    run(history, "pushState", [json(Json::null()), val(""), u])
  } else if replace {
    run(history, "replaceState", [json(Json::null()), val(""), u])
  }
  window().set_with_string("__moonprojDispatchHistoryPage", target)
}
