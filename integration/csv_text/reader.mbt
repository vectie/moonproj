///|
priv enum State {
  Start
  Plain
  Quoted
  Closed
}

///|
fn valid_header(s : String) -> Bool {
  if s == "" || s.length() > 64 {
    return false
  }
  for i, c in s.iter() {
    if (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') {
      continue
    }
    if i == 0 || (c != '_' && !(c >= '0' && c <= '9')) {
      return false
    }
  }
  true
}

///|
/// Desktop imports enforce the template and its row and field limits.
/// Source dossier exports preserve whitespace and quoted line endings.
pub fn parse(
  raw : String,
  desktop~ : Bool,
) -> Result[Array[Array[String]], String] {
  if desktop && raw.length() > 2097152 {
    return Err("CSV 超过 2 Mi 字符上限 · 请拆分文件")
  }
  let rows : Array[Array[String]] = []
  let field = StringBuilder()
  let mut size = 0
  let mut state = Start
  let mut line = 1
  let mut column = 1
  let mut start = 1
  let mut touched = false
  let mut row = []
  fn problem(reason : String) -> String {
    "CSV 第 " +
    line.to_string() +
    " 行，第 " +
    column.to_string() +
    " 列：" +
    reason
  }
  fn finish_field() {
    let content = field.to_string()
    row.push(if desktop { content.trim().to_owned() } else { content })
    field.reset()
    size = 0
    state = Start
  }
  fn finish_record() -> String {
    finish_field()
    if touched {
      if rows.is_empty() {
        if desktop && row.length() > 64 {
          return "CSV 表头超过 64 列上限"
        }
        if desktop && row.any(s => !valid_header(s)) {
          return "CSV 表头为空或无效 · 请使用下载模板的字段名"
        }
        if Set(row).length() != row.length() {
          return "CSV 包含重复表头 · 每个字段只能出现一次"
        }
      } else {
        if row.length() != rows[0].length() {
          return "CSV 第 " +
            start.to_string() +
            " 行有 " +
            row.length().to_string() +
            " 列，表头为 " +
            rows[0].length().to_string() +
            " 列 · 请补齐空值或用双引号包围逗号"
        }
        if desktop && rows.length() == 501 {
          return "CSV 超过 500 行上限 · 请拆分批次"
        }
      }
      rows.push(row)
    }
    row = []
    touched = false
    ""
  }
  let mut index = if raw.has_prefix("\u{FEFF}") { 1 } else { 0 }
  while index < raw.length() {
    let c = raw.get_char(index).unwrap()
    let width = if c.to_int() > 65535 { 2 } else { 1 }
    index += width
    if c == '\u{0}' {
      return Err(problem("不支持 NUL 字符"))
    }
    let newline = c == '\r' || c == '\n'
    let crlf = c == '\r' && raw.get_char(index) is Some('\n')
    if state is Quoted {
      if c == '"' {
        if raw.get_char(index) is Some('"') {
          field.write_char('"')
          size += 1
          index += 1
          column += 1
        } else {
          state = Closed
        }
      } else if newline {
        field.write_char(if desktop { '\n' } else { c })
        if !desktop && crlf {
          field.write_char('\n')
        }
        size += 1
      } else {
        field.write_char(c)
        size += width
      }
    } else if c == ',' {
      finish_field()
      touched = true
      if desktop && row.length() >= 64 {
        return Err(problem("超过 64 列上限"))
      }
    } else if newline {
      let err = finish_record()
      if err != "" {
        return Err(err)
      }
    } else if state is Closed {
      if c != ' ' && c != '\t' {
        return Err(problem("结束引号后只允许逗号、换行或空白"))
      }
    } else if c == '"' {
      if !(state is Start) {
        return Err(
          problem(
            "字段内的引号必须转义，或用双引号包围整个字段",
          ),
        )
      }
      state = Quoted
      touched = true
    } else {
      field.write_char(c)
      size += width
      state = Plain
      if !desktop || !c.is_whitespace() {
        touched = true
      }
    }
    if desktop && size > 32768 {
      return Err(problem("字段超过 32768 字符上限"))
    }
    if newline {
      if crlf {
        index += 1
      }
      line += 1
      column = 1
      if state is Start {
        start = line
      }
    } else {
      column += width
    }
  }
  if state is Quoted {
    return Err(problem("双引号未闭合"))
  }
  if touched || !row.is_empty() || !field.is_empty() {
    let err = finish_record()
    if err != "" {
      return Err(err)
    }
  }
  if rows.length() < 2 {
    return Err("CSV 为空或没有数据行")
  }
  Ok(rows)
}
