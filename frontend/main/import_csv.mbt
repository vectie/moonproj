///|
/// The upload preview and wire rows share the bounded native CSV parser.
fn parse_import_csv_json(text : String) -> String {
  let envelope : Json = match @csv_text.parse(text, desktop=true) {
    Err(message) =>
      {
        "headers": [],
        "preview_rows": [],
        "rows_json": "[]",
        "row_count": "0",
        "within_limit": false,
        "error": message,
      }
    Ok(records) => {
      let headers = records[0]
      let rows : Array[Json] = []
      let preview = []
      for i in 1..<records.length() {
        let row = records[i]
        let fields = Map([])
        for j, key in headers {
          fields[key] = row[j]
        }
        rows.push(Json(fields))
        if i <= 5 {
          preview.push(row)
        }
      }
      {
        "headers": headers,
        "preview_rows": preview,
        "rows_json": Json(rows).stringify(),
        "row_count": rows.length().to_string(),
        "within_limit": true,
        "error": "",
      }
    }
  }
  envelope.stringify()
}
