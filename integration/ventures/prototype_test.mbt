///|
fn sample_sheet() -> @ventures.Sheet {
  {
    name: "预算",
    user: "测试",
    purpose: "提取",
    columns: [
      { name: "项目", formula: ["cut", "名称：", " 预算"], },
      { name: "预算", formula: ["amount", "预算："], },
      { name: "限价", formula: ["amount", "限价："], },
      {
        name: "差额",
        formula: ["diff", ["ref", "预算"], ["ref", "限价"]],
      },
    ],
  }
}

///|
test "public notice amounts keep cents, missing units and genuinely zero margins separate" {
  let sheet = sample_sheet()
  assert_eq(
    sheet.apply(
      "名称:消防站 预算：216.73 万元 限价：209.796348万元",
    ),
    ["消防站", "2167300.00", "2097963.48", "69336.52"],
  )
  assert_eq(sheet.apply("预算: 89,000.00"), ["", "", "", ""])
  assert_eq(sheet.apply("预算: 89,000.00元 限价：8.9万元"), [
    "", "89000.00", "89000.00", "0.00",
  ])
  assert_eq(sheet.apply("预算：12,34元 限价：1.999元"), ["", "", "", ""])
  assert_eq(sheet.apply("预算：0.000001万元"), ["", "0.01", "", ""])
}

///|
test "a multi-line notice stays intact and exported pasted text cannot introduce a spreadsheet formula" {
  let sheet = sample_sheet()
  let rows = sheet.batch(
    "名称：=1+1\n预算：1元\r\n---\r\n名称：甲,乙\" 预算：10万元\n---",
  )
  assert_eq(rows.length(), 2)
  assert_eq(rows[0][0], "=1+1")
  assert_true(sheet.csv(rows).contains("\"'=1+1\""))
  assert_true(sheet.csv(rows).contains("\"甲,乙\"\"\""))
}

///|
test "use the actual result section and leave unknown alternatives blank" {
  let sheet = {
    ..sample_sheet(),
    columns: [
      {
        name: "供应商",
        formula: [
          "first",
          ["cut", "名称：", "地址：", ["cut", "中标信息", "六、"]],
          ["cut", "拟成交供应商：", " 5."],
        ],
      },
      {
        name: "阶段",
        formula: [
          "if",
          "中标信息",
          "中标",
          ["if", "拟成交供应商：", "拟成交", ""],
        ],
      },
    ],
  }
  assert_eq(
    sheet.apply(
      "候选名称：A 地址：X 中标信息 名称：B 地址：Y 六、",
    ),
    ["B", "中标"],
  )
  assert_eq(sheet.apply("拟成交供应商：C 5.报价"), ["C", "拟成交"])
  assert_eq(sheet.apply("采购意向"), ["", ""])
}
