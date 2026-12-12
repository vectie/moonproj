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
      // Reject no bytes here: preserve a broken submission for review too.
      if (
          name.to_lower().has_suffix(".docx") ||
          json_text(file, "fulfills", "")
          .trim()
          .to_owned()
          .to_lower()
          .has_suffix(".docx")
        ) &&
        (
          !(bytes is [0x50, 0x4b, 3, 4, ..]) ||
          bytes.find(b"word/document.xml") is None ||
          bytes.find(b"[Content_Types].xml") is None
        ) {
        fields["format_issue"] = Json::string(
          "不是可识别的 Word 文档，请核对原件",
        )
      }
      if json_field(file, "decision_keys") is Some(Array(keys)) &&
        !keys.is_empty() {
        fields["decision_keys"] = Json::array(
          keys.filter(k => {
            k is String(key) && !key.is_empty() && key.length() <= 128
          }),
        )
      }
      if json_field(file, "criteria") is Some(Array(lines)) && !lines.is_empty() {
        fields["criteria"] = Json::array(
          lines.filter(l => l is String(line) && !line.trim().is_empty()),
        )
      }
      if json_field(file, "edits") is Some(Array(edits)) && !edits.is_empty() {
        fields["edits"] = Json::array(
          edits.map(edit => {
            let note : Map[String, Json] = Map([])
            for
              key in [
                "by", "worker_id", "command_id", "original", "replacement", "reason",
              ] {
              note[key] = Json::string(json_text(edit, key, ""))
            }
            Json::object(note)
          }),
        )
      }
      for key in ["original", "replacement", "reply_draft"] {
        let value = json_text(file, key, "")
        if !value.trim().is_empty() && value.length() <= 1200 {
          fields[key] = Json::string(value)
        }
      }
      for
        key in [
          "fulfills", "change", "passage", "gap", "worker_id", "child_command_id",
          "contribution", "base_report", "base_sha256",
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
fn task_materials_sql(request : Json, body : Json) -> String {
  guard json_field(request, "source_files") is Some(manifest) &&
    json_field(body, "source_files") is Some(files) else {
    return ""
  }
  report_files_sql(
    {
      "task_id": json_text(request, "task_id", ""),
      "report_id": "MATERIALS",
      "report_files": manifest,
    },
    { "input_files": files },
  )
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
