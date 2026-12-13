///|
struct Gateway {
  base : String
  checks : Array[String]
  mut cookie : String
}

///|
struct Reply {
  response : @http.Response
  body : Bytes
}

///|
fn Reply::json(self : Reply) -> Json raise {
  @json.parse(@utf8.decode(self.body))
}

///|
fn Reply::rows(self : Reply) -> Map[String, Json] raise {
  identities(items(self.json(), "products"), "id")
}

///|
fn Reply::status(self : Reply) -> Int32 {
  self.response.code
}

///|
fn Gateway::check(self : Gateway, reason : String, ok : Bool) -> Unit raise {
  require(ok, reason)
  self.checks.push(reason)
}

///|
/// An empty Origin would allow the desktop actor to supply its local identity.
/// Use an unrelated origin throughout, including the no-session checks.
async fn Gateway::fetch(
  self : Gateway,
  path : String,
  verb~ : @http.RequestMethod = Get,
  payload? : Json,
  cookie? : String,
) -> Reply {
  require(
    path.has_prefix("/") && !path.contains("\n") && !path.contains("\r"),
    "invalid local request path",
  )
  @async.with_timeout(10000, () => {
    let headers : Map[@http.CaseInsensitiveString, String] = {
      "Origin": "https://fixture.invalid",
    }
    let token = cookie.unwrap_or(self.cookie)
    if token != "" {
      headers["Cookie"] = token
    }
    if payload is Some(_) {
      headers["Content-Type"] = "application/json"
    }
    let client = @http.Client(self.base, headers~)
    defer client.close()
    client.request(verb, path)
    if payload is Some(body) {
      client.write(body.stringify())
    }
    let response = client.end_request()
    { response, body: client.read_all().binary(), }
  })
}

///|
const PRODUCTS : String = "/api/moonsuite/products"

///|
const DOCUMENT : String = "/api/moonsuite/products/moonproj/documents/prd"

///|
async fn Gateway::registry(
  self : Gateway,
  docs : String,
  reply : Reply,
) -> Unit {
  self.check(
    "catalog succeeds with company, MoonClaw and provider offline",
    reply.status() == 200,
  )
  self.check(
    "gateway readiness does not depend on company health",
    self.fetch("/ready").status() == 200 &&
    self.fetch("/health").status() == 503,
  )
  let rows = reply.rows()
  self.check(
    "exact twenty active product set and exclusions",
    Set(rows.keys().collect()) == active,
  )
  let targets = Set([])
  let mut missing = true
  let mut no_company = true
  for id, row in rows {
    if get(row, "engineering_target") != Json::null() {
      targets.insert(id)
    }
    if get(row, "repository") is Object(_) &&
      text(get(row, "repository"), "availability") != "missing" {
      missing = false
    }
    if get(row, "company_project_id") != Json::null() {
      no_company = false
    }
  }
  self.check("exact existing nine audit subset", targets == enrolled)
  let expected : Json = {
    "path": "moonfish",
    "url": null,
    "revision": null,
    "source_kind": "configured",
    "availability": "missing",
  }
  self.check(
    "MoonFish retains configured path and unknown origin",
    get(rows["moonfish"], "repository") == expected,
  )
  self.check(
    "four unresolved repositories stay null",
    unknown.iter().all(id => get(rows[id], "repository") is Null),
  )
  self.check("server missing repositories explicitly reported", missing)
  self.check("GET does not infer company records", no_company)
  for id, row in rows {
    for doc in items(row, "documents") {
      let output = self.fetch(text(doc, "url"))
      let file = local_file(docs, text(doc, "path"))
      let headers = output.response.headers
      self.check(
        id + " actual packaged PRD bytes and MIME/disposition",
        output.status() == 200 &&
        output.body == @fs.read_file(file).binary() &&
        digest(output.body) == text(doc, "sha256") &&
        headers.get("content-type") ==
        Some(
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ) &&
        headers.get("content-disposition") ==
        Some("attachment; filename=\"" + text(doc, "file_name") + "\""),
      )
    }
  }
  let head = self.fetch(DOCUMENT, verb=Head)
  self.check(
    "HEAD uses document MIME without body",
    head.status() == 200 &&
    head.body.length() == 0 &&
    head.response.headers
    .get("content-type")
    .unwrap_or("")
    .has_suffix("document"),
  )
  for
    part in [
      "unknown/documents/prd", "moonproj/documents/unknown", "moonproj/documents/%2e%2e",
      "../documents/prd", "moonproj/documents/prd/extra",
    ] {
    let path = PRODUCTS + "/" + part
    self.check(
      "unknown/traversal declared route 404 " + path,
      self.fetch(path).status() == 404,
    )
  }
  self.check(
    "product reads cannot mutate via POST",
    self.fetch(PRODUCTS, verb=Post, payload={}).status() == 405,
  )
}

///|
async fn Gateway::mutate(
  self : Gateway,
  root : String,
  config : String,
  docs : String,
  workspace : String,
  original : Bytes,
) -> Unit {
  let data = read(config)
  let rows = items(data, "products")
  rows.rev_in_place()
  save(config, @utf8.encode(data.stringify()))
  self.check(
    "reordered catalog preserves IDs and documents",
    Set(self.fetch(PRODUCTS).rows().keys().collect()) == active &&
    self.fetch(DOCUMENT).status() == 200,
  )
  let schema = get(data, "schema")
  fields(data)["schema"] = Json("wrong")
  let wrong = @utf8.encode(data.stringify())
  fields(data)["schema"] = schema
  rows.push(rows[0])
  for
    pair in [
      ("malformed", b"{"),
      ("wrong schema", wrong),
      ("duplicate identity", @utf8.encode(data.stringify())),
    ] {
    save(config, pair.1)
    let result = self.fetch(PRODUCTS)
    self.check(
      pair.0 + " catalog visibly invalid",
      result.status() == 503 &&
      text(result.json(), "code") == "product_catalog_invalid",
    )
    self.check(
      pair.0 + " catalog does not prevent gateway readiness",
      self.fetch("/ready").status() == 200,
    )
  }
  @fs.remove(config)
  let absent = self.fetch(PRODUCTS)
  self.check(
    "missing catalog visibly unavailable",
    absent.status() == 503 &&
    text(absent.json(), "code") == "product_catalog_missing",
  )
  self.check(
    "missing catalog does not prevent gateway readiness",
    self.fetch("/ready").status() == 200,
  )
  save(config, original)
  let path = docs + "/MoonProj_PRD.docx"
  let saved = @fs.read_file(path).binary()
  let output = @shell.Cmd("unzip", ["-p", path, "word/document.xml"]).output()
  output.check()
  let xml = output
    .stdout()
    .replace_all(
      old="</w:body>",
      new="<w:p><w:r><w:t>Local fixture edit</w:t></w:r></w:p></w:body>",
    )
  require(xml != output.stdout(), "DOCX body edit did not apply")
  save(root + "/word/document.xml", @utf8.encode(xml))
  @shell.Cmd("zip", ["-q", path, "word/document.xml"], cwd=root)
  .output()
  .check()
  let edited = @fs.read_file(path).binary()
  let download = self.fetch(DOCUMENT)
  self.check(
    "ordinary declared DOCX edit remains downloadable without a hash gate",
    download.status() == 200 &&
    download.body == edited &&
    digest(edited) != digest(saved),
  )
  @fs.remove(path)
  let unavailable = self.fetch(PRODUCTS)
  let missing = items(unavailable.rows()["moonproj"], "documents")[0]
  self.check(
    "missing PRD stays declared and unavailable",
    unavailable.status() == 200 &&
    text(missing, "availability") == "missing" &&
    get(missing, "url") is Null &&
    self.fetch(DOCUMENT).status() == 404,
  )
  save(root + "/outside.docx", saved)
  @fs.symlink(target=root + "/outside.docx", path)
  self.check(
    "declared symlink cannot escape document root",
    self.fetch(DOCUMENT).status() == 404,
  )
  @fs.remove(path)
  save(path, saved)
  @fs.mkdir(workspace + "/moonfish", recursive=true)
  self.check(
    "MoonFish runtime presence is checked on serving machine",
    text(
      get(self.fetch(PRODUCTS).rows()["moonfish"], "repository"),
      "availability",
    ) ==
    "present",
  )
  let audit : Json = {
    "project": "mooncast",
    "branch": "main",
    "version": "1.0",
    "tag": "v1.0",
  }
  let route = "/api/moonsuite/engineering/audits"
  let unregistered = self.fetch(route, verb=Post, payload=audit)
  self.check(
    "inventory-only target cannot start existing audit",
    unregistered.status() == 400 &&
    text(unregistered.json(), "error").contains("not registered"),
  )
  fields(audit)["project"] = Json("moonfish")
  let unavailable_target = self.fetch(route, verb=Post, payload=audit)
  self.check(
    "MoonFish enrolled target resolves before control workspace check",
    unavailable_target.status() == 400 &&
    text(unavailable_target.json(), "error").contains("control workspace"),
  )
}

///|
async fn available(port : Int32) -> Int32 {
  let server = @socket.TcpServer(
    @socket.Addr::parse("127.0.0.1:" + port.to_string()),
  )
  defer server.close()
  server.addr.port()
}

///|
async fn gateway(opts : Map[String, String]) -> Unit {
  let binary = @fs.realpath(required(opts, "--binary"))
  let output = required(opts, "--output")
  let original = @fs.read_file(required(opts, "--catalog")).binary()
  let root = scratch()
  defer @fs.rmdir(root, recursive=true)
  let packaged = opts.contains("--launcher")
  let resources = root + "/Resources"
  let config = resources + "/config/moonsuite-engineering.json"
  let docs = resources + "/product-documents"
  let temp = root + "/unrelated-cwd"
  let bin = root + "/bin"
  let workspace = if packaged {
    root + "/appdata/workspaces"
  } else {
    root + "/workspace"
  }
  @fs.mkdir(temp)
  @fs.mkdir(bin)
  @fs.mkdir(workspace, recursive=true)
  save(
    resources + "/public/index.html",
    b"<html><body>packaged UI fixture</body></html>",
  )
  save(config, original)
  copy_tree(required(opts, "--documents"), docs)
  let port = available(if packaged { 4173 } else { 0 }).to_string()
  let offline = available(if packaged { 4174 } else { 0 }).to_string()
  require(port != offline, "duplicate loopback port")
  let env : Map[String, String] = {
    "HOME": root,
    "TMPDIR": temp,
    "PATH": bin + ":/usr/bin:/bin",
    "LEPUSA_RESOURCE_DIR": resources,
    "LEPUSA_APP_DATA_DIR": root + "/appdata",
    "MOONPROJ_SERVICE_TOKEN": "synthetic-token",
    "MOONPROJ_ACTOR_SIGNING_SECRET": "synthetic-actor-secret",
    "MOONPROJ_SESSION_SECRET": "synthetic-session-secret",
    "MOONPROJ_DEV_USER": "fixture",
    "MOONPROJ_DEV_PASSWORD": "synthetic-password",
    "MOONPROJ_DESKTOP_ACTOR": "desktop-owner",
    "MOONCLAW_DAEMON_URI": "http://127.0.0.1:" + offline,
  }
  let (exe, args) = if packaged {
    @fs.symlink(target="/usr/bin/false", bin + "/moonproj-company-service")
    @fs.symlink(target=binary, bin + "/moonproj-company-gateway")
    ("/bin/sh", [@fs.realpath(opts["--launcher"])])
  } else {
    env["MOONPROJ_PRODUCT_CATALOG"] = config
    env["MOONPROJ_PRODUCT_DOCUMENT_ROOT"] = docs
    env["MOONSUITE_WORKSPACE_ROOT"] = workspace
    (
      binary,
      [
        "--host",
        "127.0.0.1",
        "--port",
        port,
        "--service-port",
        offline,
        "--public-dir",
        resources + "/public",
        "--moonsuite-workspace-root",
        workspace,
      ],
    )
  }
  let log = if output.rev_split_once(".") is Some((stem, extension)) &&
    !extension.contains("/") {
    stem.to_owned() + ".process.log"
  } else {
    output + ".process.log"
  }
  let client : Gateway = {
    base: "http://127.0.0.1:" + port,
    checks: [],
    cookie: "",
  }
  let result : Json = @async.with_task_group(group => {
    let stream = @process.redirect_to_file(
      log,
      create_mode=CreateOrTruncate,
      permission=0o600,
      shared=true,
    )
    defer stream.close()
    let child = @process.spawn(
      group,
      exe,
      args[:],
      cwd=temp,
      inherit_env=false,
      extra_env=env,
      stdout=stream,
      stderr=stream,
      no_wait=true,
      cancel_handler=@process.graceful_cancel(timeout=10000),
    )
    @async.with_timeout(20000, () => {
      while true {
        if child.try_wait() is Some(code) {
          fail("gateway exited " + code.to_string())
        }
        let status = client.fetch("/ready").status() catch { _ => 0 }
        if status == 200 {
          break
        }
        @async.sleep(100)
      }
    })
    client.check(
      "no-session catalog is 401",
      client.fetch(PRODUCTS).status() == 401,
    )
    client.check(
      "no-session document is 401",
      client.fetch(DOCUMENT).status() == 401,
    )
    let page = client.fetch("/")
    client.check(
      "supported desktop page establishes session",
      page.status() == 200 && !page.response.cookies.is_empty(),
    )
    let cookie = page.response.cookies[0]
    client.cookie = cookie.name + "=" + cookie.value
    client.check(
      "tampered session is 401",
      client.fetch(PRODUCTS, cookie=client.cookie + "bad").status() == 401,
    )
    let catalog = client.fetch(PRODUCTS)
    let hash = digest(@fs.read_file(binary).binary())
    if opts.contains("--baseline") {
      require(
        catalog.status() != 200,
        "historical baseline unexpectedly supports the registry",
      )
      Json::object({
        "expected_red": true,
        "catalog_http_status": catalog.status(),
        "checks": client.checks,
        "binary_sha256": hash,
        "reason": "Baseline lacks local product registry route; upstream is deliberately offline",
      })
    } else {
      client.registry(docs, catalog)
      client.mutate(root, config, docs, workspace, original)
      require(client.checks.length() == 54, "incomplete gateway coverage")
      Json::object({
        "passed": client.checks.length(),
        "checks": client.checks,
        "launcher": packaged,
        "cwd": "non-repository temporary directory",
        "upstream_services": "offline",
        "binary_sha256": hash,
        "catalog_sha256": digest(original),
      })
    }
  })
  save(output, @utf8.encode(result.stringify(indent=2) + "\n"))
  println(result.stringify())
}
