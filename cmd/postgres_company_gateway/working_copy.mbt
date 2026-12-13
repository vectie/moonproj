///|
// A charter link alone grants no filesystem access. The selected work must
// name the exact same writable book. Do not guess from title or latest path.
fn working_book(task : Json, charter : Json) -> Json raise GatewayError {
  let execution = native_field(task, "execution")
  let root = if execution is Object(_) {
    native_text(execution, "workspace")
  } else {
    native_text(task, "execution_workspace")
  }
  let matches = native_array(charter, "resources").filter(r => {
    native_text(r, "kind") == "moonbook" &&
    ["read_write", "execute"].contains(native_text(r, "access")) &&
    native_text(r, "uri") == root &&
    !native_text(r, "desk_url").is_empty()
  })
  guard root.has_prefix("/") && root != "/" && matches is [book] else {
    raise GatewayError::InvalidInput(
      "工作区未对应唯一可写 MoonBook。请下载编辑，再从交付区添加版本。",
    )
  }
  book
}

///|
async fn working_file(
  root : String,
  relative : String,
  initial : Bytes?,
) -> Bytes {
  let canonical = @fs.realpath(root)
  guard canonical != "/" &&
    relative.has_prefix("wiki/moonproj-work/") &&
    relative
    .split("/")
    .all(p => !p.is_empty() && p != "." && p != ".." && !p.contains("\\")) &&
    relative.rev_find("/") is Some(last) else {
    raise fail("invalid copy path")
  }
  if initial is Some(bytes) {
    native_delivery_directory(canonical + "/" + relative[:last].to_owned())
    let path = canonical + "/" + relative
    @fs.write_file(path, bytes, create_mode=CreateNew, permission=0o600) catch {
      error =>
        if @fs.kind(path, follow_symlink=false) != Regular {
          raise error
        }
    }
  }
  native_continuation_read_file(canonical, relative, 10 * 1024 * 1024)
}

///|
async fn working_copy(
  bridge : NativeBridge,
  id : String,
  body : Json,
  action : String,
) -> ProxyResult raise GatewayError {
  let (result, task) = native_continuation_detail(bridge, id)
  if result.status != 200 {
    return result
  }
  if native_text(task, "created_by") != bridge.actor ||
    native_field(body, "authority") != native_delivery_authority(bridge, task) {
    return native_json_result(403, {
      "error": "请由工作创建人打开副本。",
    })
  }
  if action == "save-copy" &&
    (
      ["done", "accepted"].contains(native_text(task, "status")) ||
      !native_text(task, "accepted_report_id").is_empty()
    ) {
    return native_json_result(409, {
      "error": "这一版已验收。请先下载当前修改，再开启下一轮。",
    })
  }
  let charter = native_company_request(
    bridge,
    @http.Get,
    "/api/company/charter",
    Json::null(),
  )
  let book = working_book(
    task,
    native_field(native_result_json(charter), "charter"),
  )
  let key = founder_input_key(task, body)
  let pinned = native_field(native_field(task, "execution"), "file_input")
  let input = if native_text(body, "file_source").is_empty() &&
    pinned is Object(_) {
    pinned
  } else {
    founder_inputs(
      bridge,
      task,
      native_field(native_result_json(result), "data"),
      key,
    )
  }
  let name = native_text(body, "name")
  let hash = native_text(body, "sha256")
  guard native_array(input, "files").any(f => {
    native_text(f, "name") == name && native_text(f, "sha256") == hash
  }) else {
    raise GatewayError::InvalidInput("材料版本已变化，请刷新。")
  }
  let identity = native_text(input, "task_id") +
    "/" +
    native_text(input, "report_id") +
    "/" +
    hash
  let path = "wiki/moonproj-work/" +
    id +
    "/" +
    native_context_hash(@encoding/utf8.encode(identity + "/" + name)) +
    "/" +
    name
  let root = native_text(book, "uri")
  let read = action == "read-copy"
  let present = @fs.exists(root + "/" + path) catch { _ => false }
  if action == "view-copy" && !present {
    return native_json_result(200, { "name": name, "original": true })
  }
  let initial = if read || present {
    None
  } else {
    let archive = native_company_request(
      bridge,
      @http.Get,
      "/api/company/delivery/file/" + identity,
      Json::null(),
    )
    let bytes = @base64.decode(native_text(native_result_json(archive), "data")) catch {
      _ => b""
    }
    if bytes.is_empty() || native_context_hash(bytes) != hash {
      raise GatewayError::InvalidInput(
        "原件校验失败，请重新下载。",
      )
    }
    Some(bytes)
  }
  let bytes = working_file(native_text(book, "uri"), path, initial) catch {
    _ =>
      raise GatewayError::InvalidInput(
        "无法读取工作副本。请先打开并在 MoonDesk 保存，或下载后手动回传。",
      )
  }
  let digest = native_context_hash(bytes)
  if action == "view-copy" {
    return native_json_result(200, {
      "name": name,
      "data": @base64.encode(bytes),
      "sha256": digest,
    })
  }
  if action == "save-copy" {
    let data = @base64.decode(native_text(body, "data")) catch { _ => b"" }
    guard !data.is_empty() &&
      data.length() <= 10 * 1024 * 1024 &&
      native_context_hash(data) == native_text(body, "digest") &&
      [".docx", ".md", ".markdown", ".txt", ".csv", ".tsv"].any(ext => {
        name.to_lower().has_suffix(ext)
      }) else {
      return native_json_result(400, {
        "error": "文件校验失败或超过 10 MiB。",
      })
    }
    let saved = working_save(root, path, native_text(body, "previous"), data) catch {
      _ =>
        return native_json_result(503, {
          "error": "保存失败，请保留本地文件后重试。",
        })
    }
    if !saved {
      return native_json_result(409, {
        "error": "MoonDesk 工作稿已变化。请先下载当前修改，再重新读取。",
      })
    }
    return native_json_result(200, {
      "name": name,
      "sha256": native_context_hash(data),
    })
  }
  if read {
    if digest == hash {
      return native_json_result(409, {
        "error": "副本没有变化，请先在 MoonDesk 保存修改。",
      })
    }
    let files = working_package(input, name, bytes, origin => {
      let response = native_company_request(
        bridge,
        @http.Get,
        "/api/company/delivery/file/" + origin,
        Json::null(),
      )
      native_text(native_result_json(response), "data")
    })
    return native_json_result(200, {
      "name": name,
      "sha256": digest,
      "files": files,
    })
  }
  native_json_result(200, {
    "name": name,
    "path": path,
    "desk_url": native_field(book, "desk_url"),
    "changed": digest != hash,
  })
}

///|
// A candidate revision replaces one file in the selected immutable set.
// Original materials are never outputs. Never copy the old check or worker.
async fn working_package(
  input : Json,
  name : String,
  edited : Bytes,
  fetch : async (String) -> String,
) -> Array[Json] raise GatewayError {
  let report = native_text(input, "report_id")
  let updated = native_context_hash(edited)
  if report == "MATERIALS" {
    return [{ "name": name, "sha256": updated, "data": @base64.encode(edited) }]
  }
  let files : Array[Json] = []
  let mut size = 0
  for f in native_array(input, "files") {
    let filename = native_text(f, "name")
    let original = native_text(f, "sha256")
    let changed = filename == name
    let data = if changed {
      @base64.encode(edited)
    } else {
      fetch(native_text(input, "task_id") + "/" + report + "/" + original) catch {
        _ =>
          raise GatewayError::Upstream("未能取回同版文件：" + filename)
      }
    }
    let bytes = if changed {
      edited
    } else {
      @base64.decode(data) catch {
        _ => b""
      }
    }
    if bytes.is_empty() || (!changed && native_context_hash(bytes) != original) {
      raise GatewayError::InvalidInput(
        "同版文件缺失或校验失败：" +
        filename +
        "。原版不变，请重试。",
      )
    }
    size += bytes.length()
    if size > 10 * 1024 * 1024 {
      raise GatewayError::InvalidInput(
        "整套文件超过 10 MiB。请精简副本后重试。",
      )
    }
    files.push({
      "name": filename,
      "data": data,
      "sha256": if changed {
        updated
      } else {
        original
      },
      "fulfills": native_text(f, "fulfills"),
      "base_report": report,
      "base_sha256": original,
    })
  }
  files
}

///|
// Stage next to the confined file, compare again just before atomic replace.
// No client-supplied path. A competing writer or failed save leaves the copy intact.
async fn working_save(
  root : String,
  path : String,
  previous : String,
  data : Bytes,
) -> Bool {
  let canonical = @fs.realpath(root)
  if native_context_hash(working_file(canonical, path, None)) != previous {
    return false
  }
  let dest = canonical + "/" + path
  let temp = dest + ".moonproj-saving"
  @fs.write_file(temp, data, create_mode=CreateNew, permission=0o600)
  let mut staged = true
  defer (if staged { @fs.remove(temp, allow_missing=true) catch { _ => () } })
  if native_context_hash(working_file(canonical, path, None)) != previous {
    return false
  }
  @fs.rename(temp, dest, replace=true)
  staged = false
  true
}
