///|
/// A sheet of resident-written formulas runs on native and in the browser.
#derive(FromJson, ToJson)
pub(all) struct Sheet {
  name : String
  user : String
  purpose : String
  columns : Array[Column]
}

///|
#derive(FromJson, ToJson)
pub(all) struct Column {
  name : String
  formula : Json
}

///|
#derive(FromJson, ToJson)
pub(all) struct Comparison {
  id : String
  url : String
  body : String
  expected : Array[String]
  actual : Array[String]
  direct : Array[String]
  previous : Array[String]
}

///|
#derive(FromJson, ToJson)
pub(all) struct Prototype {
  scope : String
  day : String
  revision : Int32
  reason : String
  sheet : Sheet?
  rows : Array[Comparison]
  decision : String
  lesson : String
  elapsed_ms : Int32
  direct_ms : Int32
}

///|
fn section(text : String, left : String, right : String) -> String {
  let pos = if left == "" {
    0
  } else if text.find(left) is Some(i) {
    i + left.length()
  } else {
    return ""
  }
  let rest = text[pos:].trim_start()
  if right == "" {
    return rest.trim().to_owned()
  }
  guard rest.find(right) is Some(j) else { return "" }
  rest[:j].trim().to_owned()
}

///|
/// Parse decimal digits so 0.000001 万元 stays one fen.
fn decimal(raw : String, scale : Int32) -> Int64? {
  let parts = raw.split(".").to_array()
  guard parts.length() is (1..<=2) && !parts[0].is_empty() else { return None }
  let frac = if parts.length() == 2 { parts[1].to_owned() } else { "" }
  guard frac.length() <= scale && (parts.length() == 1 || frac != "") else {
    return None
  }
  let mut digits = parts[0].to_owned() + frac
  for _ in frac.length()..<scale {
    digits += "0"
  }
  guard digits.length() <= 17 && digits.iter().all(c => c is ('0'..<='9')) else {
    return None
  }
  Some(@string.parse_int64(digits)) catch {
    _ => None
  }
}

///|
fn yuan(fen : Int64) -> String {
  let n = if fen < 0L { -fen } else { fen }
  let tail = n % 100L
  (if fen < 0L { "-" } else { "" }) +
  (n / 100L).to_string() +
  "." +
  (if tail < 10L { "0" } else { "" }) +
  tail.to_string()
}

///|
fn amount(text : String, marker : String) -> String {
  let raw = section(text, marker, "")
  let mut i = 0
  for c in raw.iter() {
    if c is ('0'..<='9' | ',' | '.') {
      i += 1
    } else {
      break
    }
  }
  let rest = raw[i:].trim_start()
  let scale = if rest.has_prefix("万元") {
    6
  } else if rest.has_prefix("元") {
    2
  } else {
    return ""
  }
  let parts = raw[:i].split(".").to_array()
  let groups = parts[0].split(",").to_array()
  if groups.length() > 1 &&
    (
      !(groups[0].length() is (1..<=3)) ||
      groups[1:].iter().any(g => g.length() != 3)
    ) {
    return ""
  }
  if parts.length() > 1 && parts[1].contains(",") {
    return ""
  }
  let digits = raw[:i].to_owned().replace_all(old=",", new="")
  if decimal(digits, scale) is Some(n) {
    yuan(n)
  } else {
    ""
  }
}

///|
fn cell(
  expr : Json,
  text : String,
  fields : Map[String, String],
  depth : Int32,
) -> String raise {
  guard depth < 12 else { fail("Formula too deep") }
  let eval = fn(inner : Json) raise { cell(inner, text, fields, depth + 1) }
  match expr {
    String(value) => value
    ["cut", String(a), String(b)] => section(text, marker(a), marker(b))
    ["cut", String(a), String(b), src] =>
      section(eval(src), marker(a), marker(b))
    ["amount", String(label)] if label != "" => amount(text, marker(label))
    ["if", String(term), yes, no] =>
      if text.contains(marker(term)) {
        eval(yes)
      } else {
        eval(no)
      }
    ["first", .. alternatives] => {
      for other in alternatives {
        let x = eval(other)
        if x != "" {
          return x
        }
      }
      ""
    }
    ["ref", String(key)] => fields.get(key).unwrap_or("")
    ["diff", x, y] =>
      if decimal(eval(x), 2) is Some(a) && decimal(eval(y), 2) is Some(b) {
        yuan(a - b)
      } else {
        ""
      }
    _ => fail("Unsupported sheet formula")
  }
}

///|
fn marker(value : String) -> String {
  value.replace_all(old="：", new=":")
}

///|
/// Evaluate one pasted document locally. Return cells in column order.
pub fn Sheet::apply(self : Sheet, raw : String) -> Array[String] raise {
  guard self.columns.length() is (1..<=12) && raw.length() <= 100000 else {
    fail("Unsupported sheet size")
  }
  let text = raw
    .replace_all(old="\r", new=" ")
    .replace_all(old="\n", new=" ")
    .replace_all(old="\t", new=" ")
    .replace_all(old="：", new=":")
  let text = text
    .split(" ")
    .filter(x => !x.is_empty())
    .map(x => x.to_owned())
    .collect()
    .join(" ")
  let fields : Map[String, String] = Map([])
  let output = []
  for col in self.columns {
    let value = cell(col.formula, text, fields, 0)
    fields[col.name] = value
    output.push(value)
  }
  output
}

///|
/// A line with just --- starts a new document. Keep input order.
pub fn Sheet::batch(self : Sheet, input : String) -> Array[Array[String]] raise {
  let results = []
  let mut lines : Array[String] = []
  for line in (input + "\n---").split("\n") {
    if line.trim() == "---" {
      let body = lines.join("\n").trim().to_owned()
      if body != "" {
        results.push(self.apply(body))
      }
      lines = []
    } else {
      lines.push(line.to_owned())
    }
  }
  results
}

///|
fn csv_cell(text : String) -> String {
  let safe = if text.trim_start().iter().next() is Some('=' | '+' | '-' | '@') {
    "'" + text
  } else {
    text
  }
  "\"" + safe.replace_all(old="\"", new="\"\"") + "\""
}

///|
/// Export the same cells shown on screen to a UTF-8 spreadsheet.
pub fn Sheet::csv(self : Sheet, rows : Array[Array[String]]) -> String {
  let all = [self.columns.map(c => c.name)] + rows
  "\u{feff}" + all.map(r => r.map(csv_cell).join(",")).join("\r\n") + "\r\n"
}
