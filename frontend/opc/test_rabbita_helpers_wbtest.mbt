///|
#cfg(target="js")
fn opc_with_render_dom(mount : () -> Unit) -> String {
  let state = host_start("__renderDom")
  defer host_stop("__renderDom")
  let root = test_node(1, "div")
  let doc = @web.json({ "baseURI": "http://localhost/" })
  doc.set_with_string("getElementById", (key : String) => {
    if key == "__opc_render_root" {
      root
    } else {
      @web.json(Json::null())
    }
  })
  doc.set_with_string("createElement", (tag : String) => test_node(1, tag))
  doc.set_with_string("createElementNS", (ns : String, tag : String) => {
    test_node(1, tag, ns~)
  })
  doc.set_with_string("createTextNode", (s : String) => test_node(3, s))
  doc.set_with_string("createComment", (s : String) => test_node(8, s))
  doc.set_with_string("createDocumentFragment", () => test_node(11, ""))
  let win = @web.json({
    "location": { "href": "http://localhost/", "origin": "http://localhost" },
  })
  win.set_with_string("queueMicrotask", () => ())
  win.set_with_string("requestAnimationFrame", () => 0)
  win.set_with_string("document", doc)
  host_set(state, "HTMLElement", @web.global("Map"))
  host_set(state, "SVGElement", @web.global("Set"))
  host_set(state, "document", doc)
  host_set(state, "window", win)
  mount()
  let out = StringBuilder()
  test_render_children(root, false, out)
  out.to_string()
}

///|
fn opc_render_cell(cell : () -> @rabbita.Val[@html.Html]) -> String {
  opc_with_render_dom(() => @rabbita.new(cell).mount("__opc_render_root"))
}

///|
priv struct OpcTestScheduler {}

///|
#warnings("-alert_experimental")
impl @cmd.Context for OpcTestScheduler with fn get_base_uri(_) {
  "http://localhost/"
}

///|
#warnings("-alert_experimental")
impl @cmd.Context for OpcTestScheduler with fn inject_url_changed(_, _) {
  none
}

///|
#warnings("-alert_experimental")
impl @cmd.Context for OpcTestScheduler with fn inject_url_request(_, _) {
  none
}

///|
#warnings("-alert_experimental")
impl @cmd.Scheduler for OpcTestScheduler with fn queue_command(self, cmd) {
  opc_run_cmd_with_scheduler(self, cmd)
}

///|
#warnings("-alert_experimental")
impl @cmd.Scheduler for OpcTestScheduler with fn set_url_changed_injector(_, _) {
  ()
}

///|
#warnings("-alert_experimental")
impl @cmd.Scheduler for OpcTestScheduler with fn set_url_request_injector(_, _) {
  ()
}

///|
fn opc_http_body_parts(body : @http.Body) -> (Bool, String, String) {
  match body {
    @http.Body::Json(json) => (true, json.stringify(), "application/json")
    @http.Body::Text(text) => (true, text, "text/plain")
    @http.Body::BytesBody(ct, _) => (true, "", ct)
    @http.Body::BlobBody(ct, _) => (true, "", ct)
    @http.Body::Empty => (false, "", "")
  }
}

///|
fn opc_deliver_http_text(
  cb : (Result[String, @http.HttpError]) -> Cmd,
  ok : Bool,
  payload : String,
) -> Cmd {
  if ok {
    cb(Ok(payload))
  } else {
    cb(Err(@http.HttpError::RequestError(payload)))
  }
}

///|
fn opc_deliver_http_json(
  cb : (Result[Json, @http.HttpError]) -> Cmd,
  ok : Bool,
  payload : String,
) -> Cmd {
  if ok {
    let parsed : Result[Json, @http.HttpError] = Ok(@json.parse(payload)) catch {
      err => Err(@http.HttpError::RequestError(err.to_string()))
    }
    cb(parsed)
  } else {
    cb(Err(@http.HttpError::RequestError(payload)))
  }
}

///|
fn opc_cmd_array_each(cmds : Array[Cmd], f : (Cmd) -> Unit) -> Unit {
  for item in cmds {
    f(item)
  }
}

///|
#cfg(target="js")
fn opc_run_cmd_js(
  scheduler : &@cmd.Scheduler,
  command : Cmd,
  each_cmd : (Array[Cmd], (Cmd) -> Unit) -> Unit,
  body_has : (@http.Body) -> Bool,
  body_text : (@http.Body) -> String,
  body_ct : (@http.Body) -> String,
  deliver_text : ((Result[String, @http.HttpError]) -> Cmd, Bool, String) -> Cmd,
  deliver_json : ((Result[Json, @http.HttpError]) -> Cmd, Bool, String) -> Cmd,
) -> Unit {
  // The pinned Rabbita release keeps Cmd and its HTTP expectations opaque.
  // Restrict inspection of those compiled fields to this test adapter.
  fn walk(cmd : Cmd) {
    let c = @web.val(cmd)
    if @web.absent(c) {
      return
    }
    if @web.text(c, "$tag") == "0" {
      return each_cmd(c.get_with_string("_0"), walk)
    }
    let ext = @web.get(c, "_1")
    if @web.absent(ext) {
      return
    }
    let name = @web.text(@web.get(ext, "constructor"), "name")
    if name.has_suffix("Extension_2eLegacyEffect") {
      return @web.run(ext, "_1", [@web.val(scheduler)])
    }
    if name.has_suffix("Extension_2eLegacyMessage") {
      return @web.run(ext, "_0", [@web.val(scheduler)])
    }
    if name.has_suffix("Extension_2eDelay") {
      if !@web.absent(@web.global("setTimeout")) {
        @web.run(@js.globalThis, "setTimeout", [
          @web.val(() => walk(ext.get_with_string("_0"))),
          @web.get(ext, "_1"),
        ])
      }
      return
    }
    let http = if name.has_suffix("Extension_2eGet") {
      "GET"
    } else if name.has_suffix("Extension_2eDelete") {
      "DELETE"
    } else if name.has_suffix("Extension_2ePost") {
      "POST"
    } else if name.has_suffix("Extension_2ePut") {
      "PUT"
    } else if name.has_suffix("Extension_2ePatch") {
      "PATCH"
    } else {
      return
    }
    let has_body = ["POST", "PUT", "PATCH"].contains(http)
    let expect = @web.get(ext, if has_body { "_2" } else { "_1" })
    let config = @web.json({ "method": http })
    if has_body {
      let body : @http.Body = ext.get_with_string("_1")
      if body_has(body) {
        config.set_with_string("body", body_text(body))
        let ct = body_ct(body)
        if ct != "" {
          config.set_with_string("headers", @web.json({ "Content-Type": ct }))
        }
      }
    }
    fn deliver(ok : Bool, payload : String) {
      if @web.absent(expect) || @web.absent(@web.get(expect, "_0")) {
        return
      }
      let follow = if @web.text(expect, "$tag") == "0" {
        deliver_json(expect.get_with_string("_0"), ok, payload)
      } else {
        deliver_text(expect.get_with_string("_0"), ok, payload)
      }
      walk(follow)
    }
    if @web.absent(@web.global("fetch")) {
      return
    }
    let request = @web.call(@js.globalThis, "fetch", [
      @web.get(ext, "_0"),
      config,
    ])
    if @web.absent(request) || @web.absent(@web.get(request, "then")) {
      return
    }
    let response = @web.call(request, "then", [
      @web.val((r : @js.Value) => {
        if @web.absent(r) || @web.absent(@web.get(r, "text")) {
          return
        }
        let p = @web.call(r, "text", [])
        if !@web.absent(p) && !@web.absent(@web.get(p, "then")) {
          @web.run(p, "then", [@web.val((s : String) => deliver(true, s))])
        }
      }),
    ])
    if !@web.absent(response) && !@web.absent(@web.get(response, "catch")) {
      @web.run(response, "catch", [
        @web.val((err : @js.Value) => {
          let message = if @web.absent(err) {
            ""
          } else {
            @web.text(err, "message")
          }
          deliver(false, if message == "" { @web.string(err) } else { message })
        }),
      ])
    }
  }
  walk(command)
}

///|
fn opc_run_cmd_with_scheduler(
  scheduler : &@cmd.Scheduler,
  command : Cmd,
) -> Unit {
  opc_run_cmd_js(
    scheduler,
    command,
    opc_cmd_array_each,
    b => opc_http_body_parts(b).0,
    b => opc_http_body_parts(b).1,
    b => opc_http_body_parts(b).2,
    opc_deliver_http_text,
    opc_deliver_http_json,
  )
}

///|
fn opc_run_cmd(command : Cmd) -> Unit {
  let scheduler = OpcTestScheduler::{ }
  opc_run_cmd_with_scheduler(scheduler, command)
}

///|
#cfg(target="js")
fn opc_count_cmd_js(
  command : Cmd,
  each_cmd : (Array[Cmd], (Cmd) -> Unit) -> Unit,
) -> Int32 {
  let mut total = 0
  fn count(cmd : Cmd) {
    let c = @web.val(cmd)
    if @web.absent(c) {
      return
    }
    if @web.text(c, "$tag") == "0" {
      each_cmd(c.get_with_string("_0"), count)
    } else {
      total += 1
    }
  }
  count(command)
  total
}

///|
fn opc_count_cmd(command : Cmd) -> Int32 {
  opc_count_cmd_js(command, opc_cmd_array_each)
}
