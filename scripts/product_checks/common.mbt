///|
fn require(condition : Bool, reason : String) -> Unit raise {
  if !condition {
    fail(reason)
  }
}

///|
fn fields(doc : Json) -> Map[String, Json] raise {
  guard doc is Object(items) else { fail("object required") }
  items
}

///|
fn get(doc : Json, key : String) -> Json raise {
  guard fields(doc).get(key) is Some(value) else { fail("missing " + key) }
  value
}

///|
fn text(doc : Json, key : String) -> String raise {
  guard get(doc, key) is String(value) && !value.trim().is_empty() else {
    fail("missing text " + key)
  }
  value
}

///|
fn items(doc : Json, key : String) -> Array[Json] raise {
  guard get(doc, key) is Array(values) else { fail("missing array " + key) }
  values
}

///|
fn number(doc : Json, key : String) -> Int32 raise {
  let n : Int32 = @json.from_json(get(doc, key))
  require(
    n >= 0 && get(doc, key).stringify() == n.to_string(),
    "invalid non-negative integer " + key,
  )
  n
}

///|
fn keys(doc : Json, expected : Array[String], context : String) -> Unit raise {
  require(
    Set(fields(doc).keys().collect()) == Set(expected),
    context + " fields differ",
  )
}

///|
fn identities(rows : Array[Json], key : String) -> Map[String, Json] raise {
  let result = Map([])
  for row in rows {
    let id = text(row, key)
    require(!result.contains(id), "duplicate identity " + id)
    result[id] = row
  }
  result
}

///|
fn digest(raw : Bytes) -> String {
  @crypto.bytes_to_hex_string(@crypto.sha256(raw))
}

///|
async fn read(path : String) -> Json {
  @json.parse(
    @fs.read_file(path).text(),
    preserve_number_repr=true,
    reject_duplicate_keys=true,
  )
}

///|
async fn save(path : String, data : Bytes) -> Unit {
  if path.rev_split_once("/") is Some((dir, _)) && dir != "" {
    @fs.mkdir(dir, recursive=true, allow_exist=true)
  }
  @fs.write_file(path, data, create_mode=CreateOrTruncate, permission=0o600)
}

///|
async fn scratch() -> String {
  let base = @env.get_env_var("TMPDIR").unwrap_or("/tmp")
  let root = @fs.realpath(base) +
    "/moonproj-product-" +
    @crypto.bytes_to_hex_string(@env.rand(16).unwrap())
  @fs.mkdir(root, permission=0o700)
  root
}

///|
async fn copy_tree(source : String, target : String) -> Unit {
  @fs.mkdir(target, permission=0o700)
  for entry in @fs.readdir(source, include_hidden=true) {
    let path = source + "/" + entry
    match @fs.kind(path, follow_symlink=false) {
      Directory => copy_tree(path, target + "/" + entry)
      Regular => save(target + "/" + entry, @fs.read_file(path).binary())
      _ => fail("unexpected resource type " + entry)
    }
  }
}

///|
fn options(
  args : ArrayView[String],
  names : Array[String],
  flags~ : Array[String] = [],
) -> Map[String, String] raise {
  let opts = Map([])
  let mut index = 0
  while index < args.length() {
    let name = args[index]
    require(!opts.contains(name), "duplicate " + name)
    index += 1
    if flags.contains(name) {
      opts[name] = "true"
      continue
    }
    require(
      names.contains(name) && index < args.length() && args[index] != "",
      "invalid argument " + name,
    )
    opts[name] = args[index]
    index += 1
  }
  opts
}

///|
fn required(opts : Map[String, String], key : String) -> String raise {
  guard opts.get(key) is Some(value) else { fail("missing " + key) }
  value
}
