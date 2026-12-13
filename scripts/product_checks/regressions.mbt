///|
/// Exercise real package files and copied negative cases. Re-sign catalog
/// mutations to ensure an unrelated stale manifest digest cannot satisfy them.
async fn test_catalog(repository : String) -> Unit {
  let root = scratch()
  defer @fs.rmdir(root, recursive=true)
  let docs = root + "/resources/product-documents"
  let config = root + "/config/moonsuite-engineering.json"
  let manifest = docs + "/manifest.json"
  let original = @fs.read_file(
    repository + "/config/moonsuite-engineering.json",
  ).binary()
  @fs.mkdir(root + "/resources")
  copy_tree(repository + "/resources/product-documents", docs)
  save(config, original)
  let checks = []
  async fn accepted(label : String) -> Unit {
    let report = catalog(root, None)
    for
      pair in [
        ("active_products", 20),
        ("engineering_targets", 9),
        ("packaged_prds", 20),
        ("unique_library_identities", 20),
      ] {
      require(number(report, pair.0) == pair.1, label + " unexpected totals")
    }
    checks.push(label)
  }
  async fn rejected(label : String) -> Unit {
    let result = Some(catalog(root, None)) catch { _ => None }
    require(result is None, label + " unexpectedly accepted")
    checks.push(label)
  }
  accepted("complete real catalog")
  for
    label in [
      "reordering", "wrong schema", "duplicate product", "retired product", "infrastructure excluded",
      "unapproved enrollment", "configured repository missing", "guessed origin",
      "guessed repository", "founder override", "unverified project", "fake score",
      "document traversal", "library identity", "unsupported current version",
    ] {
    let data = @json.parse(@utf8.decode(original))
    let products = items(data, "products")
    let map = identities(products, "id")
    let project = fields(map["moonproj"])
    let document = fields(items(map["moonproj"], "documents")[0])
    let fish = fields(map["moonfish"])
    match label {
      "reordering" => products.rev_in_place()
      "wrong schema" => fields(data)["schema"] = Json("invented")
      "duplicate product" => products[products.length() - 1] = products[0]
      "retired product" => fields(map["moonvis"])["id"] = Json("moonstat")
      "infrastructure excluded" =>
        fields(map["moonvis"])["id"] = Json("lunanexa")
      "unapproved enrollment" =>
        fields(map["moonfind"])["engineering_target"] = project["engineering_target"]
      "configured repository missing" => fish["repository"] = Json::null()
      "guessed origin" =>
        fields(fish["repository"])["url"] = Json(
          "https://example.invalid/guess.git",
        )
      "guessed repository" =>
        fields(map["moonpoly"])["repository"] = fish["repository"]
      "founder override" =>
        fields(project["philosophy"])["source_kind"] = Json("authored_prd")
      "unverified project" => project["company_project_id"] = Json("proj-0001")
      "fake score" => project["maturity_score"] = Json(100)
      "document traversal" => document["path"] = Json("../../secrets.docx")
      "library identity" =>
        document["library_file_id"] = Json("libfile_" + "a".repeat(32))
      "unsupported current version" =>
        document["library_current_version_number"] = Json(0)
      _ => fail("unknown case " + label)
    }
    let material = @utf8.encode(data.stringify())
    save(config, material)
    let receipt = read(manifest)
    fields(receipt)["catalog_sha256"] = Json(digest(material))
    save(manifest, @utf8.encode(receipt.stringify()))
    if label == "reordering" {
      accepted(label)
    } else {
      rejected(label)
    }
  }
  save(config, original)
  save(
    manifest,
    @fs.read_file(repository + "/resources/product-documents/manifest.json").binary(),
  )
  let path = docs + "/MoonProj_PRD.docx"
  let bytes = @fs.read_file(path).binary()
  @fs.remove(path)
  rejected("missing document")
  save(path, b"Q" + bytes[1:].to_owned())
  rejected("changed document")
  @fs.remove(path)
  let outside = root + "/outside.docx"
  save(outside, bytes)
  @fs.symlink(target=outside, path)
  rejected("symlink escape")
  @fs.remove(path)
  save(path, bytes)
  save(docs + "/extra.txt", b"unapproved")
  rejected("undeclared resource")
  require(checks.length() == 20, "catalog case count changed")
  let result : Json = { "passed": checks.length(), "checks": checks }
  println(result.stringify(indent=2))
}
