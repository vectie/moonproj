///|
/// One popup, origin and cryptographically random nonce per session. The
/// receiver decides whether to acknowledge a returned selection.
fn connect_book(
  browser : LessonHandoffBrowser,
  origin : String,
  payload : String,
  selected : String,
  receipt_mode : Bool,
  source_done : (String) -> Unit,
  returned : (String, (Bool) -> Unit) -> Unit,
  closed : (String) -> Unit,
  guidance~ : Bool,
) -> () -> Unit {
  let host = @web.val(browser)
  let mut child = @web.object()
  let mut target = ""
  let mut nonce = ""
  let mut lesson = @web.object()
  let mut timer = @web.object()
  let mut listener = @web.object()
  let mut ended = false
  let mut ready = false
  fn clear() {
    @web.run(host, "clearTimeout", [timer])
  }
  fn finish(reason : String) {
    if ended {
      return
    }
    ended = true
    @web.attempt(
      () => {
        clear()
        @web.run(host, "removeEventListener", [@web.val("message"), listener])
      },
      (),
    )
    if !guidance && !ready {
      ready = true
      source_done("{}")
    }
    if receipt_mode {
      closed(reason)
    }
  }
  fn is_closed() -> Bool {
    @web.same(@web.get(child, "closed"), @web.val(true))
  }
  fn arm(ms : Int32) {
    timer = @web.call(host, "setTimeout", [
      @web.val(() => {
        finish(if guidance && is_closed() { "closed" } else { "timeout" })
      }),
      @web.val(ms),
    ])
  }
  fn send(kind : String, text : String, include_selection : Bool) -> Bool {
    if is_closed() {
      finish("closed")
      return false
    }
    let ok = @web.attempt(
      () => {
        let message = @web.json({
          "kind": kind,
          "nonce": nonce,
          "payload": text,
        })
        if include_selection && !@web.absent(lesson) {
          message.set_with_string("selected_lesson", lesson)
        }
        @web.run(child, "postMessage", [message, @web.val(target)])
        true
      },
      false,
    )
    if !ok {
      finish("unavailable")
    }
    ok
  }
  fn receive(event : @js.Value) {
    if ended ||
      !@web.same(@web.get(event, "source"), child) ||
      !@web.same(@web.get(event, "origin"), @web.val(target)) {
      return
    }
    let data = @web.get(event, "data")
    if @web.absent(data) || !@web.same(@web.get(data, "nonce"), @web.val(nonce)) {
      return
    }
    if guidance && is_closed() {
      return finish("closed")
    }
    let kind = @web.get(data, "kind")
    if !kind.is_string() {
      return
    }
    let name = @web.string(kind)
    if !guidance && name == "moonbook.lesson-ready.v1" {
      ignore(send("moonproj.lesson-handoff.v1", payload, true))
      return
    }
    if guidance && name == "moonbook.guidance-ready.v1" {
      if !ready {
        ready = true
        if send("moonproj.guidance-query.v1", payload, false) {
          clear()
          arm(600000)
        }
      }
      return
    }
    let raw = @web.get(data, "payload")
    if !raw.is_string() {
      return
    }
    let text = @web.string(raw)
    if !guidance &&
      !ready &&
      name == "moonbook.lesson-readback.v1" &&
      text.length() <= 2097152 {
      ready = true
      source_done(text)
      clear()
      if receipt_mode {
        arm(600000)
      } else {
        finish("source")
      }
      return
    }
    let expected = if guidance {
      "moonbook.guidance-selection.v1"
    } else {
      "moonbook.saved-lesson-return.v1"
    }
    if receipt_mode && ready && name == expected && text.length() <= 131072 {
      let mut answered = false
      returned(text, accepted => {
        if ended || answered || !accepted {
          return
        }
        answered = true
        let reply = if guidance {
          "moonproj.guidance-received.v1"
        } else {
          "moonproj.saved-lesson-received.v1"
        }
        if send(reply, text, false) {
          finish("received")
        }
      })
    }
  }
  if !@web.attempt(
      () => {
        let u = @web.url(origin)
        if !@web.clean_origin(u) {
          return false
        }
        target = @web.text(u, "origin")
        let token = @web.call(@web.get(host, "crypto"), "randomUUID", [])
        if !token.is_string() || @web.string(token) == "" {
          return false
        }
        nonce = @web.string(token)
        let source = @web.text(@web.get(host, "location"), "origin")
        if guidance {
          let from = @web.url(source)
          if !@web.web_url(from) || @web.text(from, "origin") != source {
            return false
          }
        } else {
          lesson = @web.call(@web.global("JSON"), "parse", [@web.val(selected)])
        }
        let prefix = if guidance { "proj_guidance_" } else { "proj_lesson_" }
        u.set_with_string("pathname", "/apps/moonbook/")
        @web.param(u, prefix + "source", source)
        @web.param(u, prefix + "nonce", nonce)
        u.set_with_string(
          "hash",
          if guidance {
            "task-guidance-query"
          } else {
            "task-lesson-handoff"
          },
        )
        child = @web.call(host, "open", [
          @web.get(u, "href"),
          @web.val("_blank"),
        ])
        if @web.absent(child) || @web.same(child, @web.val(false)) {
          return false
        }
        listener = @web.val(receive)
        @web.run(host, "addEventListener", [@web.val("message"), listener])
        arm(120000)
        true
      },
      false,
    ) {
    finish("unavailable")
  }
  () => finish("cancelled")
}
