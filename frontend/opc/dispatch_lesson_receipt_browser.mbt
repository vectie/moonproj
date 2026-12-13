///|
fn dispatch_lesson_origin(value : String) -> String {
  @web.attempt(
    () => {
      let u = @web.url(value)
      if @web.clean_origin(u) {
        @web.text(u, "origin")
      } else {
        ""
      }
    },
    "",
  )
}

///|
fn dispatch_lesson_observed_label(value : String) -> String {
  @web.attempt(
    () => {
      let seconds : Double = @web.call(@js.globalThis, "Number", [
        @web.val(value),
      ]).cast()
      @web.string(
        @web.call(
          @web.construct("Date", [@web.val(seconds * 1000.0)]),
          "toISOString",
          [],
        ),
      )
    },
    value,
  )
}

///|
fn dispatch_lesson_pick_receipt(done : (String) -> Unit) -> Unit {
  let input = @web.element("input")
  input.set_with_string("type", "file")
  input.set_with_string("accept", ".json,application/json")
  let mut ended = false
  let mut timer = @web.object()
  fn finish(raw : String) {
    if ended {
      return
    }
    ended = true
    @web.run(@js.globalThis, "clearTimeout", [timer])
    done(raw)
  }
  timer = @web.later(120000, () => finish(""))
  input.set_with_string("oncancel", () => finish(""))
  input.set_with_string("onchange", () => {
    let files = @web.get(input, "files")
    if @web.absent(files) {
      return finish("")
    }
    let file : @js.Value = files.get_with_index(0)
    if @web.absent(file) {
      return finish("")
    }
    let size : Double = file.get_with_string("size")
    if size > 131072.0 {
      return finish("")
    }
    if !@web.attempt(
        () => {
          @web.run(
            @web.call(@web.call(file, "text", []), "then", [@web.val(finish)]),
            "catch",
            [@web.val(() => finish(""))],
          )
          true
        },
        false,
      ) {
      finish("")
    }
  })
  if !@web.attempt(
      () => {
        @web.run(input, "click", [])
        true
      },
      false,
    ) {
    finish("")
  }
}

///|
fn dispatch_lesson_connect_book_on(
  browser : LessonHandoffBrowser,
  origin : String,
  payload : String,
  selected : String,
  receipt_mode : Bool,
  source_done : (String) -> Unit,
  returned : (String, (Bool) -> Unit) -> Unit,
  closed : (String) -> Unit,
) -> Unit {
  ignore(
    connect_book(
      browser,
      origin,
      payload,
      selected,
      receipt_mode,
      source_done,
      returned,
      closed,
      guidance=false,
    ),
  )
}
