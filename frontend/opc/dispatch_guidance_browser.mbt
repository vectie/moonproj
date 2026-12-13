///|
// Deliberately separate from the accepted-report lesson/receipt bridge.
// The URL contains only source origin and a nonce; all content is postMessage.
fn dispatch_guidance_connect_book_on(
  browser : LessonHandoffBrowser,
  origin : String,
  payload : String,
  returned : (String, (Bool) -> Unit) -> Unit,
  closed : (String) -> Unit,
) -> () -> Unit {
  connect_book(
    browser,
    origin,
    payload,
    "null",
    true,
    _ => (),
    returned,
    closed,
    guidance=true,
  )
}
