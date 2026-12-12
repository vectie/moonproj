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
  read : Bool,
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
  let initial = if read {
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
  if read {
    if digest == hash {
      return native_json_result(409, {
        "error": "副本没有变化，请先在 MoonDesk 保存修改。",
      })
    }
    return native_json_result(200, {
      "name": name,
      "sha256": digest,
      "data": @base64.encode(bytes),
    })
  }
  native_json_result(200, {
    "name": name,
    "path": path,
    "desk_url": native_field(book, "desk_url"),
    "changed": digest != hash,
  })
}
