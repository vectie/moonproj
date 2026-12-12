///|
// The report retains the manifest. Only an explicit open reads bytes; neither
// project listings nor command replay responses contain a second copy.
fn report_file_manifest(body : Json) -> Json raise CompanyServiceError {
  guard json_field(body, "input_files") is Some(Array(files)) &&
    !files.is_empty() &&
    files.length() <= 12 else {
    raise reject(422, "choose 1–12 files")
  }
  let manifest : Array[Json] = []
  let mut total = 0
  for file in files {
    let name = json_text(file, "name", "")
    let data = json_text(file, "data", "")
    if name.trim().is_empty() ||
      name.length() > 255 ||
      name == "." ||
      name == ".." ||
      name.iter().any(c => c < ' ' || c == '/' || c == '\\') ||
      manifest.any(prior => json_text(prior, "name", "") == name) {
      raise reject(422, "choose distinct filenames without paths")
    }
    let bytes = @base64.decode(data) catch {
      _ => raise reject(422, "invalid file content")
    }
    total += bytes.length()
    if bytes.is_empty() ||
      total > 10 * 1024 * 1024 ||
      @base64.encode(bytes) != data {
      raise reject(422, "choose nonempty files totalling up to 10 MiB")
    }
    let digest = @crypto.bytes_to_hex_string(@crypto.sha256(bytes))
    let item : Json = { "name": name, "size": bytes.length(), "sha256": digest }
    if item is Object(fields) {
      for
        key in [
          "fulfills", "change", "passage", "gap", "worker_id", "child_command_id",
          "contribution",
        ] {
        let value = json_text(file, key, "").trim().to_owned()
        if value.length() > 1200 {
          raise reject(422, "file note exceeds 1200 characters")
        }
        if !value.is_empty() {
          fields[key] = Json::string(value)
        }
      }
    }
    manifest.push(item)
  }
  Json::array(manifest)
}

///|
fn report_file_key(task : String, report : String, digest : String) -> String {
  @crypto.bytes_to_hex_string(
    @crypto.sha256(@encoding/utf8.encode(task + "/" + report + "/" + digest)),
  )
}

///|
// Part of the same locked insert as the report. Two different names may
// legitimately refer to the same bytes.
fn report_files_sql(request : Json, body : Json) -> String {
  guard json_field(request, "report_files") is Some(Array(manifest)) &&
    json_field(body, "input_files") is Some(Array(files)) else {
    return ""
  }
  let task = json_text(request, "task_id", "")
  let report = json_text(request, "report_id", "")
  let inserts : Array[String] = []
  for index, item in manifest {
    let digest = json_text(item, "sha256", "")
    let key = report_file_key(task, report, digest)
    let data = json_text(files[index], "data", "")
    inserts.push(
      "INSERT INTO company_record(record_type,record_id,schema_version,payload,source_id) VALUES ('report_file','" +
      key +
      "',4,jsonb_build_object('data'," +
      @postgres.sql_literal(data) +
      ",'sha256','" +
      digest +
      "'),'moonproj:file:" +
      key +
      "') ON CONFLICT DO NOTHING; ",
    )
  }
  inserts.join("")
}

///|
async fn report_file_response(
  path : String,
) -> (Int32, Json) raise CompanyServiceError {
  let prefix = "/api/company/delivery/file/"
  let parts = path[prefix.length():]
    .to_owned()
    .split("/")
    .map(x => x.to_owned())
    .to_array()
  guard parts is [task, report, digest] &&
    parts.all(valid_identifier) &&
    digest.length() == 64 else {
    raise reject(404, "file not found")
  }
  let key = report_file_key(task, report, digest)
  let value = run_sql(
    "SELECT payload FROM company_record WHERE record_type='report_file' AND record_id='" +
    key +
    "'",
  )
  if value.trim().is_empty() {
    raise reject(404, "file not found")
  }
  let file = @json.parse(value) catch { _ => raise fail("invalid report file") }
  (200, file)
}
