///|
fn dispatch_lesson_open_book_on(
  browser : LessonHandoffBrowser,
  origin : String,
  payload : String,
  done : (String) -> Unit,
) -> Unit {
  dispatch_lesson_connect_book_on(
    browser,
    origin,
    payload,
    "null",
    false,
    done,
    (_, _) => (),
    _ => (),
  )
}
