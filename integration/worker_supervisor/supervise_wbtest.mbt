///|
test "supervision binds arbitrary worker output without a subject-specific parser" {
  let raw = "text for a typesetter"
  let res : Json = { "pages": 3, "font": "serif" }
  let envelope : Json = {
    "contract": "moonproj.worker-result.v1",
    "worker": "typeset",
    "input_sha256": digest(raw),
    "reviewed": true,
    "result": res,
  }
  assert_eq(binding("typeset"), "MOONPROJ_WORKER_TYPESET")
  assert_true(
    accept_worker("typeset", raw, envelope)
    is { "result": { "pages": 3, .. }, "output_sha256": String(_), .. },
  )
  assert_true(
    (Some(accept_worker("other", raw, envelope)) catch { _ => None }) is None,
  )
  assert_true(
    (Some(accept_worker("typeset", raw + "!", envelope)) catch { _ => None })
    is None,
  )
  assert_true((Some(binding("/usr/bin/true")) catch { _ => None }) is None)
  assert_true(
    (Some(
      accept_worker("typeset", raw, {
        "contract": "moonproj.worker-result.v1",
        "worker": "typeset",
        "input_sha256": digest(raw),
        "reviewed": false,
        "result": res,
      }),
    ) catch {
      _ => None
    })
    is None,
  )
}

///|
test "saved receipts cannot be moved across inputs or altered" {
  let raw = "first"
  let packet : Json = {
    "contract": "moonproj.worker-result.v1",
    "worker": "draft",
    "input_sha256": digest(raw),
    "reviewed": true,
    "result": "a proof",
  }
  let ok = accept_worker("draft", raw, packet)
  verify_saved("draft", raw, ok)
  assert_true(
    (Some(verify_saved("draft", "second", ok)) catch { _ => None }) is None,
  )
  assert_true(
    (Some(verify_saved("typeset", raw, ok)) catch { _ => None }) is None,
  )
  let changed = @json.parse(
    ok.stringify().replace_all(old="a proof", new="revised"),
  )
  assert_true(
    (Some(verify_saved("draft", raw, changed)) catch { _ => None }) is None,
  )
}
