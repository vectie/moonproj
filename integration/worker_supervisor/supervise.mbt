///|
fn digest(s : String) -> String {
  @crypto.bytes_to_hex_string(@crypto.sha256(@utf8.encode(s)))
}

///|
/// An assignment may select a configured worker but cannot supply a path,
/// arguments or commands. Payload and result schemas belong to that worker.
fn binding(name : String) -> String raise {
  guard name.length() is (1..<=48) &&
    name.iter().all(c => c is ('a'..<='z' | '0'..<='9' | '_')) else {
    fail("Invalid worker name")
  }
  "MOONPROJ_WORKER_" + name.to_upper()
}

///|
fn accept_worker(name : String, raw : String, packet : Json) -> Json raise {
  guard packet
    is {
      "contract": "moonproj.worker-result.v1",
      "worker": String(worker),
      "input_sha256": String(key),
      "reviewed": true,
      "result": result,
      ..
    } &&
    name == worker &&
    key == digest(raw) &&
    result != Json::null() else {
    fail("Missing review or mismatched worker receipt")
  }
  {
    "contract": "moonproj.receipt.v1",
    "worker": worker,
    "input_sha256": key,
    "output_sha256": digest(result.stringify()),
    "reviewed": true,
    "result": result,
  }
}

///|
fn verify_saved(name : String, raw : String, record : Json) -> Unit raise {
  guard record
    is {
      "contract": "moonproj.receipt.v1",
      "worker": String(w),
      "input_sha256": String(input),
      "output_sha256": String(output),
      "reviewed": true,
      "result": r,
      ..
    } &&
    w == name &&
    input == digest(raw) &&
    r != Json::null() &&
    output == digest(r.stringify()) else {
    fail("Changed assignment or receipt")
  }
}

///|
/// Dispatch a read-only job to a configured local executable. If a receipt
/// path is supplied, reuse only an exact match and never replace an existing
/// receipt. Worker names resolve through MOONPROJ_WORKER_<UPPERCASE NAME>.
pub async fn supervise(
  name : String,
  raw : String,
  receipt_path~ : String? = None,
) -> Json {
  let key = binding(name)
  if receipt_path is Some(path) && @fs.exists(path) {
    let cached = @json.parse(
      @fs.read_file(path).text(),
      reject_duplicate_keys=true,
    )
    verify_saved(name, raw, cached)
    return cached
  }
  guard @env.get_env_var(key) is Some(bin) && bin.has_prefix("/") else {
    fail("Set " + key + " to an absolute executable path")
  }
  let output = @async.with_timeout(60000, () => {
    @shell.Cmd(bin, [], stdin=Text(raw)).output(max_output_bytes=4194304)
  })
  output.check() catch {
    _ => fail("Worker failed: " + name)
  }
  let receipt = accept_worker(
    name,
    raw,
    @json.parse(output.stdout(), reject_duplicate_keys=true),
  )
  if receipt_path is Some(path) {
    @fs.write_file(
      path,
      receipt.stringify(),
      create_mode=CreateNew,
      permission=0o600,
    )
  }
  receipt
}
