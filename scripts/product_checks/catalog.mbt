///|
let active : Set[String] = Set(
  "moonbook mooncast moonchat moonclaw moondesk moonedit moonfind moonfish moonflow moonfort moongate moonleaf moonlib moonmold moonmoon moonpoly moonproj moonrobo moontown moonvis"
  .split(" ")
  .map(s => s.to_owned())
  .collect(),
)

///|
let enrolled : Set[String] = Set([
  "moonproj", "moonbook", "moonclaw", "moontown", "moondesk", "moongate", "moonrobo",
  "moonmoon", "moonfish",
])

///|
let unknown : Set[String] = Set(["moonpoly", "moonedit", "moonleaf", "moonvis"])

///|
let founders : Map[String, String] = {
  "moonproj": "Top-down management",
  "moondesk": "Quick prototyping and human interleaving",
  "moontown": "Bottom-up reuse and emergence",
  "moonbook": "Experienced agent and memory",
}

///|
fn check_hex(value : String, length : Int32) -> Bool {
  value.length() == length &&
  value.iter().all(c => (c >= 'a' && c <= 'f') || (c >= '0' && c <= '9'))
}

///|
fn inventory(inventory : Json) -> Unit raise {
  let unresolved = Set(["moonfish", ..unknown.iter().collect()])
  fn same(key : String, ids : Set[String]) -> Unit raise {
    let values : Array[String] = @json.from_json(get(inventory, key))
    require(
      values.length() == ids.length() && Set(values) == ids,
      "inventory mismatch " + key,
    )
  }
  same("active_product_ids", active)
  same(
    "source_manifest_product_ids",
    Set(active.iter().filter(id => !unresolved.contains(id)).collect()),
  )
  same("configured_only_repository_ids", Set(["moonfish"]))
  same("unknown_repository_ids", unknown)
  same("unresolved_in_source_manifest", unresolved)
  same("excluded_product_ids", Set(["moonprop", "mooncake"]))
  same("retired_product_ids", Set(["moonstat"]))
  same("infrastructure_outside_product_catalog", Set(["lunanexa"]))
}

///|
fn check_definition(
  id : String,
  row : Json,
  manifest : Json,
  targets : Map[String, Json],
) -> Unit raise {
  keys(
    row,
    [
      "id", "name", "product_kind", "purpose", "philosophy", "repository", "engineering_target",
      "documents", "company_project_id",
    ],
    id,
  )
  ignore(text(row, "purpose"))
  require(
    ["platform", "desktop", "library", "specialist"].contains(
      text(row, "product_kind"),
    ),
    id + " unsupported product type",
  )
  require(
    get(row, "company_project_id") is Null,
    id + " unverified project relationship",
  )
  let philosophy = get(row, "philosophy")
  keys(
    philosophy,
    ["excerpt", "paragraphs", "source_kind", "source", "version", "sha256"],
    id + " philosophy",
  )
  let excerpt = text(philosophy, "excerpt")
  ignore(text(philosophy, "version"))
  let paragraphs : Array[String] = @json.from_json(
    get(philosophy, "paragraphs"),
  )
  require(
    !paragraphs.is_empty() && paragraphs.all(s => !s.trim().is_empty()),
    id + " invalid philosophy",
  )
  if founders.get(id) is Some(heading) {
    require(
      text(philosophy, "source_kind") == "founder_intent" && excerpt == heading,
      id + " founder intent was overridden",
    )
    let capture = get(
      get(get(manifest, "founder_direction_capture"), "directions"),
      id,
    )
    require(
      excerpt == text(capture, "heading") &&
      paragraphs == [text(capture, "direction")],
      id + " founder direction differs",
    )
  } else {
    require(
      text(philosophy, "source_kind") == "authored_prd",
      id + " invalid source kind",
    )
  }
  let source = text(philosophy, "source").split("#").to_array()[0].to_owned()
  let hash = text(philosophy, "sha256")
  require(
    check_hex(hash, 64) &&
    hash == text(get(manifest, "source_file_hashes"), source),
    id + " philosophy hash mismatch",
  )
  let repo = get(row, "repository")
  if unknown.contains(id) {
    require(repo is Null, id + " guessed repository")
  } else {
    keys(repo, ["path", "url", "revision", "source_kind"], id + " repository")
    require(text(repo, "path") == id, id + " configured path changed")
    if id == "moonfish" {
      require(
        text(repo, "source_kind") == "configured" &&
        get(repo, "url") is Null &&
        get(repo, "revision") is Null,
        "configured target has unverified origin",
      )
    } else {
      require(
        text(repo, "source_kind") == "source_manifest" &&
        check_hex(text(repo, "revision"), 40),
        id + " invalid repository revision",
      )
      ignore(text(repo, "url"))
    }
  }
  let target = get(row, "engineering_target")
  if targets.get(id) is Some(original) {
    keys(target, ["id", "lifecycle", "role", "tier"], id + " target")
    for key, value in fields(target) {
      require(value == get(original, key), id + " enrollment changed")
    }
    require(
      text(original, "repository") == "../" + text(repo, "path"),
      id + " audit target changed",
    )
  } else {
    require(target is Null, id + " silently enrolled")
  }
}

///|
async fn local_file(root : String, name : String) -> String {
  require(
    !name.contains("\\") &&
    !name.split("/").any(s => s == "" || s == "." || s == ".."),
    "invalid resource path",
  )
  let path = root + "/" + name
  require(
    @fs.kind(path, follow_symlink=false) is Regular &&
    @fs.realpath(path).has_prefix(root + "/"),
    "resource left approved root",
  )
  path
}

///|
async fn inspect_archive(path : String) -> Unit {
  @shell.Cmd("unzip", ["-tqq", path]).output(timeout_ms=10000).check()
  let output = @shell.Cmd("unzip", ["-Z1", path]).output(timeout_ms=10000)
  output.check()
  let names = output.stdout().split("\n").to_array()
  require(
    names.contains("[Content_Types].xml") && names.contains("word/document.xml"),
    "not a DOCX package",
  )
}

///|
async fn verify_document(
  root : String,
  id : String,
  row : Json,
  asset : Json,
  hashes : Json,
  library : Set[String],
  files : Set[String],
) -> (Int32, Int32, Bool) {
  let docs = items(row, "documents")
  require(docs.length() == 1, id + " requires exactly one declared PRD")
  let doc = docs[0]
  keys(
    doc,
    [
      "id", "title", "type", "source_kind", "path", "version", "provenance", "sha256",
      "size_bytes", "library_file_id", "file_name", "library_captured_version_number",
    ],
    id + " document",
  )
  require(
    text(doc, "id") == "prd" &&
    text(doc, "type") == "prd" &&
    text(doc, "source_kind") == "packaged",
    id + " invalid PRD declaration",
  )
  let filename = text(row, "name") + "_PRD.docx"
  require(
    !filename.contains("/") &&
    text(doc, "path") == filename &&
    text(doc, "file_name") == filename,
    id + " invalid resource filename",
  )
  let path = local_file(root, filename)
  let size = number(doc, "size_bytes")
  require(size > 0 && size <= 16777216, id + " invalid document size")
  let bytes = @fs.read_file(path).binary()
  let hash = text(doc, "sha256")
  require(
    bytes.length() == size && digest(bytes) == hash,
    id + " document size or hash mismatch",
  )
  let file_id = text(doc, "library_file_id")
  require(
    file_id.has_prefix("libfile_") &&
    check_hex(file_id[8:].to_owned(), 32) &&
    !library.contains(file_id),
    id + " invalid or duplicate Library ID",
  )
  library.insert(file_id)
  let version = number(doc, "library_captured_version_number")
  inspect_archive(path)
  require(
    text(asset, "document_id") == "prd" &&
    text(asset, "path") == filename &&
    number(asset, "size_bytes") == size,
    id + " manifest identity mismatch",
  )
  require(
    text(asset, "source_sha256") == hash &&
    text(asset, "packaged_sha256") == hash &&
    text(hashes, text(asset, "source_path")) == hash,
    id + " PRD source mismatch",
  )
  require(
    text(hashes, text(asset, "definition_path")) ==
    text(asset, "definition_sha256"),
    id + " definition hash mismatch",
  )
  let identity : Json = {
    "library_file_id": file_id,
    "file_name": filename,
    "captured_version_number": version,
    "captured_status": "succeeded",
    "captured_on": "2026-09-30",
  }
  require(
    get(asset, "library") == identity,
    id + " Library receipt identity changed",
  )
  let extraction = get(asset, "text_extraction")
  keys(
    extraction,
    [
      "schema", "path", "media_type", "source_docx_sha256", "source_docx_size_bytes",
      "text_sha256", "size_bytes", "extraction_version", "coverage", "limitations",
      "counts",
    ],
    id + " extraction",
  )
  require(
    text(extraction, "schema") == "moonsuite.product-document-text.v1" &&
    text(extraction, "extraction_version") == "docx-body-v1",
    id + " invalid text extraction",
  )
  let sidecar = text(extraction, "path")
  let raw = @fs.read_file(local_file(root, sidecar)).binary()
  ignore(@utf8.decode(raw))
  require(
    text(extraction, "source_docx_sha256") == hash &&
    number(extraction, "source_docx_size_bytes") == size,
    id + " stale text",
  )
  require(
    text(extraction, "media_type") == "text/plain; charset=utf-8" &&
    raw.length() == number(extraction, "size_bytes") &&
    digest(raw) == text(extraction, "text_sha256"),
    id + " text content mismatch",
  )
  let coverage = text(extraction, "coverage")
  require(
    ["complete", "partial"].contains(coverage),
    id + " invalid extraction coverage",
  )
  let limitations : Array[String] = @json.from_json(
    get(extraction, "limitations"),
  )
  require(
    limitations.length() >= 2 && limitations.all(s => !s.trim().is_empty()),
    id + " missing extraction scope",
  )
  let counts = get(extraction, "counts")
  keys(
    counts,
    ["paragraphs", "tables", "table_rows", "table_cells"],
    id + " extraction counts",
  )
  for key in fields(counts).keys() {
    ignore(number(counts, key))
  }
  for name in [sidecar, filename] {
    require(!files.contains(name), id + " duplicate resource path")
    files.insert(name)
  }
  (size, raw.length(), coverage == "complete")
}

///|
async fn check_tree(
  root : String,
  prefix : String,
  expected : Set[String],
) -> Unit {
  for entry in @fs.readdir(root + "/" + prefix, include_hidden=true) {
    let name = prefix + entry
    match @fs.kind(root + "/" + name, follow_symlink=false) {
      Directory => {
        require(
          expected.iter().any(file => file.has_prefix(name + "/")),
          "unexpected directory " + name,
        )
        check_tree(root, name + "/", expected)
      }
      Regular => require(expected.contains(name), "undeclared file " + name)
      _ => fail("unexpected resource type " + name)
    }
  }
}

///|
async fn catalog(repository : String, sources : String?) -> Json {
  let repo = @fs.realpath(repository)
  let config = repo + "/config/moonsuite-engineering.json"
  let root = @fs.realpath(repo + "/resources/product-documents")
  let data = @fs.read_file(config).binary()
  let doc = @json.parse(
    @utf8.decode(data),
    reject_duplicate_keys=true,
    preserve_number_repr=true,
  )
  let manifest = read(local_file(root, "manifest.json"))
  keys(doc, ["schema", "workspace_root", "policy", "products"], "catalog")
  require(
    text(doc, "schema") == "moonsuite.product-portfolio.v2" &&
    text(doc, "workspace_root") == "..",
    "unsupported catalog or workspace convention",
  )
  require(
    text(manifest, "schema") == "moonsuite.product-documents.v1" &&
    text(manifest, "catalog_sha256") == digest(data),
    "manifest or catalog digest mismatch",
  )
  let original = get(manifest, "original_engineering_portfolio")
  require(
    text(original, "schema") == "moonsuite.engineering-portfolio.v1" &&
    get(doc, "policy") == get(original, "policy"),
    "original engineering policy mismatch",
  )
  let targets = identities(items(original, "projects"), "id")
  let rows = identities(items(doc, "products"), "id")
  let assets = identities(items(manifest, "assets"), "product_id")
  require(
    Set(targets.keys().collect()) == enrolled,
    "engineering subset differs",
  )
  require(
    Set(rows.keys().collect()) == active &&
    Set(assets.keys().collect()) == active,
    "active identities differ",
  )
  inventory(get(manifest, "inventory"))
  let hashes = get(manifest, "source_file_hashes")
  let library = Set([])
  let files = Set(["manifest.json"])
  let mut total = 0
  let mut size = 0
  let mut complete = 0
  for id, row in rows {
    check_definition(id, row, manifest, targets)
    let (prd, sidecar, full) = verify_document(
      root,
      id,
      row,
      assets[id],
      hashes,
      library,
      files,
    )
    total += prd
    size += sidecar
    if full {
      complete += 1
    }
  }
  check_tree(root, "", files)
  require(
    number(manifest, "asset_count") == 20 &&
    number(manifest, "total_size_bytes") == total,
    "resource totals differ",
  )
  let mut verified = 0
  if sources is Some(source) {
    let workspace = @fs.realpath(source)
    for path in fields(hashes).keys() {
      if path == "moonproj/config/moonsuite-engineering.json" {
        continue
      }
      require(
        digest(@fs.read_file(local_file(workspace, path)).binary()) ==
        text(hashes, path),
        "original source changed " + path,
      )
      verified += 1
    }
  }
  {
    "status": "passed",
    "active_products": rows.length(),
    "engineering_targets": targets.length(),
    "source_manifest_repositories": 15,
    "configured_only_repositories": 1,
    "unknown_repository_locations": unknown.length(),
    "packaged_prds": assets.length(),
    "total_prd_bytes": total,
    "packaged_text_sidecars": rows.length(),
    "complete_body_extractions": complete,
    "partial_body_extractions": rows.length() - complete,
    "total_text_bytes": size,
    "unique_library_identities": library.length(),
    "original_sources_checked": verified,
    "catalog_sha256": digest(data),
  }
}
