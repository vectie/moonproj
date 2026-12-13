///|
test "offline export embeds exactly one script and treats the source as literal text" {
  let source = "{\"notes\":\"</script><img src=x onerror=alert(1)> & 中文\u2028\u2029 <script>evil()</script>\"}"
  let html = plan_review_html(source)
  assert_eq(html.split("<script>").to_array().length(), 2)
  assert_eq(html.split("</script>").to_array().length(), 2)
  assert_true(html.contains("connect-src 'none'"))
  assert_true(html.contains("Nothing is sent automatically"))
  assert_true(html.contains("\\u003c/script\\u003e"))
  assert_false(html.contains("__MOONPROJ_EXACT_TEMPLATE__"))
  assert_false(html.contains("<img src=x"))
  assert_false(html.contains("\u2028"))
}
