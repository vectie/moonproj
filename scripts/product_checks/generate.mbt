///|
let intent : Json = {
  "MoonDesk": {
    "role": "Quick prototyping: turn an idea or source into an inspectable artifact and review package.",
    "status": "User-directed intent; end-to-end promotion not yet verified",
    "handoff": "Inspectable prototype → evidence-bound MoonProj proposal or project decision",
  },
  "MoonProj": {
    "role": "Top-down management: set company goals, constraints, commitments, authority and review decisions.",
    "status": "User-directed intent; full company loop not yet verified",
    "handoff": "Owner decision → bounded work; reviewed result → next experiment",
  },
  "MoonTown": {
    "role": "Bottom-up emergence: surface book and worker observations as reviewable opportunities and dissent.",
    "status": "User-directed intent; live cross-product promotion not yet verified",
    "handoff": "Emerging opportunity → MoonProj owner decision queue",
  },
}

///|
fn sample(entry : Json, key : String) -> Array[Json] raise {
  let rows = items(entry, key)
  rows[:rows.length().min(3)].to_owned()
}

///|
async fn generate(opts : Map[String, String]) -> Unit {
  let evidence = @fs.read_file(required(opts, "--evidence")).binary()
  let requirements = @fs.read_file(required(opts, "--requirements")).binary()
  let output = required(opts, "--output")
  let source = @json.parse(
    @utf8.decode(evidence),
    reject_duplicate_keys=true,
    preserve_number_repr=true,
  )
  require(
    text(source, "schema") == "opc-prd-evidence-dossier.v1",
    "unexpected consolidated evidence schema",
  )
  let records = match
    @csv_text.parse(@utf8.decode(requirements), desktop=false) {
    Ok(rows) => rows
    Err(reason) => fail(reason)
  }
  let entries = items(source, "products")
  require(
    entries.length() == 26 && records.length() == 448,
    "reviewed inventory must have 26 products and 447 requirements",
  )
  let header = records[0]
  let grouped : Map[String, Array[Json]] = Map([])
  for i in 1..<records.length() {
    let row = Map([])
    for j, key in header {
      row[key] = records[i][j]
    }
    guard row.get("Product") is Some(name) else {
      fail("missing Product column")
    }
    if !grouped.contains(name) {
      grouped[name] = []
    }
    grouped[name].push(Json(row))
  }
  let products : Array[Json] = []
  let mut total = 0
  for entry in entries {
    let name = text(entry, "name")
    guard grouped.get(name) is Some(rows) else {
      fail("missing requirements for " + name)
    }
    products.push({
      "id": get(entry, "id"),
      "name": name,
      "lifecycle": if name == "MoonStat" {
        "retired"
      } else {
        "active"
      },
      "group": get(entry, "group"),
      "class": get(entry, "class"),
      "maturity_claim": get(entry, "repo_maturity_claim"),
      "users": get(entry, "primary_users"),
      "job": get(entry, "job"),
      "philosophy_recommendation": get(entry, "opc_philosophy_fit"),
      "role_intent": fields(intent).get(name).unwrap_or(Json::null()),
      "boundaries": sample(entry, "interfaces_and_handoffs"),
      "evidence_summary": sample(entry, "verified_evidence"),
      "known_gaps": sample(entry, "known_gaps"),
      "optimality_assessment": get(entry, "prd_optimality_assessment"),
      "future_recommendations": sample(entry, "future_use_cases"),
      "requirements": rows,
    })
    total += rows.length()
  }
  require(
    total == 447 && grouped.length() == 26,
    "unmatched or duplicate product requirements",
  )
  let result : Json = {
    "schema": "moonproj.portfolio.catalog.v1",
    "source": {
      "evidence_library_file_id": "libfile_f2831aa05e40819184026f9ce4eb82d2",
      "evidence_sha256": digest(evidence),
      "requirements_library_file_id": "libfile_daaefa906fb08191817c793c27a3090d",
      "requirements_sha256": digest(requirements),
      "assessed_at": get(source, "date"),
      "status": "Author-supplied portfolio dossier and PRD source; current operation not reverified by catalog load",
    },
    "excluded": ["MoonProp", "Mooncake"],
    "aliases": { "MoonMini": "alias, not an active product" },
    "products": products,
  }
  let bytes = @utf8.encode(result.stringify())
  save(output, bytes)
  println(
    products.length().to_string() +
    " entries, " +
    total.to_string() +
    " requirements, " +
    bytes.length().to_string() +
    " bytes",
  )
}
