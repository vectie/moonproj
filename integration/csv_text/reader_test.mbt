///|
test "desktop and provenance records differ only by explicit normalization" {
  let csv = "\u{FEFF}A,B\r\n\" x \",\"a,\"\"b\"\"\r\n🧪\"\r\n"
  assert_true(
    @csv_text.parse(csv, desktop=true)
    is Ok([["A", "B"], ["x", "a,\"b\"\n🧪"]]),
  )
  assert_true(
    @csv_text.parse(csv, desktop=false)
    is Ok([["A", "B"], [" x ", "a,\"b\"\r\n🧪"]]),
  )
}

///|
test "template limits and malformed records fail before preview or save" {
  for
    bad in [
      "A,B\nx",
      "A,A\nx,y",
      "A\n\"x",
      "A\n\"x\"bad",
      "A\n\"x\u{0}\"",
      "A\n" + "x".repeat(32769),
      "A\n" + "x\n".repeat(501),
      "A\n" + "x,".repeat(65),
      "0bad\n1",
    ] {
    assert_true(@csv_text.parse(bad, desktop=true) is Err(_))
  }
  assert_true(
    @csv_text.parse("A\n" + "x\n".repeat(500), desktop=true) is Ok(rows) &&
    rows.length() == 501,
  )
}
