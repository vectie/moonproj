///|
/// Shared browser bindings. Only the receiver and its arguments cross the
/// host boundary. Validation and all application decisions stay in MoonBit.
pub fn[T] val(x : T) -> @js.Value {
  @js.Value::cast_from(x)
}

///|
pub fn global(key : String) -> @js.Value {
  @js.globalThis.get_with_string(key)
}

///|
pub fn absent(v : @js.Value) -> Bool {
  v.is_undefined() || v.is_null()
}

///|
pub fn get(v : @js.Value, key : String) -> @js.Value {
  v.get_with_string(key)
}

///|
pub fn string(v : @js.Value) -> String {
  if absent(v) {
    ""
  } else {
    @js.globalThis.apply_with_string("String", [v])
  }
}

///|
pub fn text(v : @js.Value, key : String) -> String {
  string(get(v, key))
}

///|
pub fn call(
  receiver : @js.Value,
  key : String,
  args : FixedArray[@js.Value],
) -> @js.Value {
  receiver.apply_with_string(key, args)
}

///|
pub fn run(
  receiver : @js.Value,
  key : String,
  args : FixedArray[@js.Value],
) -> Unit {
  ignore(call(receiver, key, args))
}

///|
pub fn construct(key : String, args : FixedArray[@js.Value]) -> @js.Value {
  call(global("Reflect"), "construct", [global(key), val(args)])
}

///|
pub fn object() -> @js.Value {
  @js.Object::new().to_value()
}

///|
pub fn json(value : Json) -> @js.Value {
  call(global("JSON"), "parse", [val(value.stringify())])
}

///|
pub fn[T] attempt(operation : () -> T, fallback : T) -> T {
  @js.Error_::wrap(() => val(operation())) catch {
    _ => fallback
  }
}

///|
pub fn document() -> @js.Value {
  global("document")
}

///|
pub fn window() -> @js.Value {
  global("window")
}

///|
pub fn element(tag : String) -> @js.Value {
  call(document(), "createElement", [val(tag)])
}

///|
pub fn by_id(id : String) -> @js.Value {
  call(document(), "getElementById", [val(id)])
}

///|
pub fn on(
  node : @js.Value,
  event : String,
  callback : (@js.Value) -> Unit,
) -> Unit {
  run(node, "addEventListener", [val(event), val(callback)])
}

///|
pub fn later(ms : Int32, callback : () -> Unit) -> @js.Value {
  call(@js.globalThis, "setTimeout", [val(callback), val(ms)])
}

///|
pub fn nonce() -> String {
  @env.now().to_string()
}

///|
pub fn encode(text : String) -> String {
  @js.globalThis.apply_with_string("encodeURIComponent", [text])
}

///|
pub fn blob(data : @js.Value, mime : String) -> @js.Value {
  let parts : FixedArray[@js.Value] = [data]
  construct("Blob", [val(parts), json({ "type": mime })])
}

///|
pub fn download_blob(
  blob : @js.Value,
  name : String,
  attach~ : Bool = false,
  delay~ : Int32 = 1000,
) -> Unit {
  let browser = global("URL")
  let url = call(browser, "createObjectURL", [blob])
  let anchor = element("a")
  anchor.set_with_string("href", url)
  anchor.set_with_string("download", name)
  if attach {
    run(get(document(), "body"), "appendChild", [anchor])
  }
  run(anchor, "click", [])
  if attach {
    run(anchor, "remove", [])
  }
  fn release() {
    run(browser, "revokeObjectURL", [url])
  }
  if delay <= 0 {
    release()
  } else {
    ignore(later(delay, release))
  }
}

///|
pub fn download(data : String, mime : String, name : String) -> Unit {
  download_blob(blob(val(data), mime), name)
}

///|
pub fn read_text(
  input : @js.Value,
  receive : (String) -> Unit,
  reader_factory~ : () -> @js.Value = () => construct("FileReader", []),
) -> Unit {
  if absent(input) || absent(get(input, "files")) {
    return receive("")
  }
  let file : @js.Value = get(input, "files").get_with_index(0)
  if absent(file) {
    return receive("")
  }
  let reader = reader_factory()
  reader.set_with_string("onload", () => receive(text(reader, "result")))
  reader.set_with_string("onerror", () => receive(""))
  reader.set_with_string("onabort", () => receive(""))
  run(reader, "readAsText", [file, val("utf-8")])
}

///|
pub fn now() -> String {
  string(call(construct("Date", []), "toISOString", []))
}

///|
pub fn today() -> String {
  now()[:10].to_owned()
}

///|
pub fn read(
  key : String,
  fallback~ : String = "",
  store~ : String = "localStorage",
  owner~ : @js.Value = global("window"),
) -> String {
  attempt(
    () => string(call(get(owner, store), "getItem", [val(key)])),
    fallback,
  )
}

///|
pub fn write(
  key : String,
  value : String,
  store~ : String = "localStorage",
) -> Bool {
  attempt(
    () => {
      run(get(window(), store), "setItem", [val(key), val(value)])
      true
    },
    false,
  )
}

///|
pub fn url(s : String) -> @js.Value {
  construct("URL", [val(s)])
}

///|
pub fn query(u : @js.Value, key : String) -> String {
  string(call(get(u, "searchParams"), "get", [val(key)]))
}

///|
pub fn param(u : @js.Value, key : String, value : String) -> Unit {
  run(get(u, "searchParams"), "set", [val(key), val(value)])
}

///|
pub fn url_with(s : String, params : Array[(String, String)]) -> String {
  let u = url(s)
  for pair in params {
    param(u, pair.0, pair.1)
  }
  text(u, "href")
}

///|
pub fn page() -> String {
  let location = global("location")
  if absent(location) {
    ""
  } else {
    text(location, "href")
  }
}

///|
pub fn page_matches(source : String) -> Bool {
  absent(global("location")) ||
  page().split("#").to_array()[0] == source.split("#").to_array()[0]
}

///|
pub fn web_url(u : @js.Value) -> Bool {
  ["http:", "https:"].contains(text(u, "protocol"))
}

///|
pub fn clean_origin(u : @js.Value) -> Bool {
  web_url(u) &&
  text(u, "pathname") == "/" &&
  ["username", "password", "search", "hash"].all(key => text(u, key) == "")
}

///|
pub fn fetch(
  url : String,
  verb : String,
  receive : (Int32, String) -> Unit,
  body? : String,
  accept~ : Bool = true,
  content~ : Bool = false,
) -> Unit {
  let headers = object()
  if accept {
    headers.set_with_string("Accept", "application/json")
  }
  if content || body is Some(_) {
    headers.set_with_string("Content-Type", "application/json")
  }
  let options = object()
  options.set_with_string("method", verb)
  options.set_with_string("credentials", "same-origin")
  options.set_with_string("headers", headers)
  if body is Some(data) {
    options.set_with_string("body", data)
  }
  fn read_response(response : @js.Value) -> @js.Value {
    let status : Int32 = response.get_with_string("status")
    call(call(response, "text", []), "then", [
      val((s : String) => receive(status, s)),
    ])
  }
  let request = call(@js.globalThis, "fetch", [val(url), options])
  run(call(request, "then", [val(read_response)]), "catch", [
    val(() => receive(0, "")),
  ])
}
