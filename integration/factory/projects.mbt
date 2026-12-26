///|
/// The stable study ID links a local trial to its own plan. It never selects
/// a company project, owner account, or a financial ledger.
pub(all) struct Study {
  id : String
  name : String
  question : String
  template : @plan.Template
}

///|
priv struct Stage {
  work : Array[(String, String)]
  criteria : String
  evidence : Array[String]
  risk : String
  mitigation : String
}

///|
fn study(
  id : String,
  name : String,
  question : String,
  links : String,
  proposal : Stage,
  opening : Stage,
  defense : Stage,
) -> Study {
  let phases = [
    ("research-proposal", "Research Proposal", proposal),
    ("opening-defense", "Opening Defense", opening),
    ("final-defense", "Final Defense", defense),
  ]
  let tasks : Array[@plan.Task] = []
  let risks : Array[@plan.Risk] = []
  let gates : Array[@plan.Milestone] = []
  let mut prior = []
  for (phase, title, stage) in phases {
    let ids = []
    for (key, work) in stage.work {
      let tid = id + "-" + key
      ids.push(tid)
      tasks.push({
        id: tid,
        name: work,
        owner: "research",
        milestone: phase,
        cost: "",
        dependencies: prior,
      })
    }
    let check = id + "-review-" + phase
    tasks.push({
      id: check,
      name: "独立复核 " + title + "，记录反例、未决问题和建议",
      owner: "reviewer",
      milestone: phase,
      cost: "",
      dependencies: ids,
    })
    let decision = id + "-decision-" + phase
    tasks.push({
      id: decision,
      name: "审议 " +
      title +
      "，记录继续、修改或暂停的理由和授权范围",
      owner: "owner",
      milestone: phase,
      cost: "",
      dependencies: [check],
    })
    prior = [decision]
    gates.push({
      id: phase,
      name: title,
      owner: "owner",
      date: "",
      criteria: stage.criteria,
      evidence: stage.evidence.join("\n"),
    })
    risks.push({
      id: id + "-" + phase + "-risk",
      summary: stage.risk,
      severity: "high",
      owner: "reviewer",
      mitigation: stage.mitigation,
      tasks: ids,
    })
  }
  let template : @plan.Template = {
    format: "moonproj-plan-template/v1",
    notes: name +
    " · " +
    id +
    "\n" +
    question +
    "\n" +
    links +
    "\n独立研究计划。负责人、日期、预算及验收阈值待审。仿真和本地复盘不授予采购、生产、设备控制或公司签署权限。",
    currency: "",
    limit: "",
    contingency: "",
    owners: [
      {
        id: "owner",
        name: "项目负责人",
        role: "确定经费和里程碑处置",
      },
      {
        id: "research",
        name: "研究负责人",
        role: "设计试验并提交证据",
      },
      {
        id: "reviewer",
        name: "独立复核人",
        role: "复现结果，检查证据与限制",
      },
    ],
    tasks,
    milestones: gates,
    risks,
  }
  { id, name, question, template, }
}

///|
/// Three independent plans, exportable to the existing project workbench.
/// ```mbt check
/// test {
///   assert_eq(@factory.studies().map(s => s.id), [
///     "industrial-intelligence", "autonomous-factory", "vectie-t1",
///   ])
/// }
/// ```
pub fn studies() -> Array[Study] {
  [
    study(
      "industrial-intelligence",
      "产业研究",
      "哪些客户在换型或装配中反复返工，愿意投入时间和样品共同验证改进？",
      "从 MoonFind 与 MoonProp 经 MoonBird、MoonTown 取得原始资料。向 autonomous-factory 交接获准共享的工序、批量和验收条件。",
      {
        work: [
          (
            "sources", "核对交易原文、日期、交付对象、供应链和替代方案，合并重复公告",
          ),
          (
            "episodes", "记录至少两家潜在用户的三次独立问题、当前工时和交付成本",
          ),
        ],
        criteria: "明确用户、买方和重复发生的工序。将采购记录与用户实际困难分开。",
        evidence: [
          "带出处和日期的原文摘录", "去标识化的问题记录与替代方案",
        ],
        risk: "同一采购的分包被当成独立客户",
        mitigation: "按购买方、项目编号和时间去重，逐条核对用途。",
      },
      {
        work: [
          (
            "pilot", "核对试点承诺、数据使用范围、手工作业基准和复测窗口",
          ),
          (
            "cost", "确定对照方案、按合格件计算的成本上限和调整订单结构的规则",
          ),
        ],
        criteria: "买方有可查的行为承诺，预先约定收益指标、采集方式、成本与停止条件。",
        evidence: [
          "获准使用的流程或样品记录", "试点方案和未核实的成本项",
        ],
        risk: "公开预算被误读为客户付费意向",
        mitigation: "单独审阅客户提供的流程或试点时间，保留拒绝记录。",
      },
      {
        work: [
          (
            "adoption", "回访第二批未参与开发的用户，复核持续使用和额外人工干预",
          ),
          (
            "value", "按客户、订单和工序复核实际收益，记录失败及建议放弃的方向",
          ),
        ],
        criteria: "对照原始问题说明哪些机会值得跟进、哪些被推翻以及证据边界。",
        evidence: [
          "复访和试点记录", "基准、投入、结果和不确定性",
        ],
        risk: "试用一次被当作长期需求",
        mitigation: "将重复采用、付费和单次试验分别记录。",
      },
    ),
    study(
      "autonomous-factory",
      "自主工厂",
      "面对换型和缺件，哪种控制板装配方式能降低每件合格品的成本和人工干预？",
      "Factory 01 连接 industrial-intelligence 的工序需求和 vectie-t1 的能力边界。通过 MoonLink 的产品与工位修订号引用工程证据。",
      {
        work: [
          (
            "route", "分解无电装配、识别、抓取、定位、紧固、检查和返工工序",
          ),
          (
            "references", "比较人工、专机、通用机械臂与 Vectie T1 的资源和成本假设",
          ),
        ],
        criteria: "同一产品、质量标准和订单可用于四组对照，未知工艺与设备条件单列。",
        evidence: [
          "产品与工艺清单、工位图", "工序依赖和对照方案",
        ],
        risk: "把演示动画当作真实节拍",
        mitigation: "分别保留假设、仿真记录及测量依据。",
      },
      {
        work: [
          (
            "experiment", "锁定未见过的壳体、移位托盘、缺件和顺序变化试验",
          ),
          (
            "recovery", "预先定义错装隔离、返工复检、停机和恢复记录",
          ),
        ],
        criteria: "独立复现一次失败与恢复，确认工位、夹具、机器人版本及各项验收阈值。",
        evidence: [
          "Factory 01 仿真结果与版本", "复检记录、失败分母和测量方案",
        ],
        risk: "只保留成功批次导致良率偏高",
        mitigation: "保留全部计划件、首检、返工、报废与人工接管。",
      },
      {
        work: [
          (
            "held-out", "复查留出订单上的合格件成本、一次通过率、干预时间与换型时间",
          ),
          (
            "transfer", "对照获准的实测数据，标出仿真偏差及仍需验证的物理条件",
          ),
        ],
        criteria: "报告同口径结果与不适用场景。若缺实测，保留实体验收缺口。",
        evidence: [
          "全量订单与质量记录", "独立复现、成本敏感性和试点处置",
        ],
        risk: "成本不全仍做出量产承诺",
        mitigation: "列出缺失材料、维护、能耗及停机费用。独立审查生产授权。",
      },
    ),
    study(
      "vectie-t1",
      "Vectie T1",
      "在陌生布局中，改进机器人和工位能否减少教导、监督和恢复的总时间？",
      "衔接 MoonLink 的 Vectie T1 独立研究提案。Factory 01 是任务族之一。把操作失败反馈到 autonomous-factory 和 industrial-intelligence。",
      {
        work: [
          (
            "alternatives", "比较移动托盘、重做夹具、更换腕部及联合调整方案，保留简单替代",
          ),
          (
            "body", "核对整机质量、供电与装配，区分 66 mm 腕部试验和 R04 机体",
          ),
        ],
        criteria: "提出可被推翻的用户价值假设，并明确手工、固定、轮式和人形对照条件。",
        evidence: [
          "MoonMold 尺寸与 MoonWatt 电气接口", "MoonLink 质量清单及实际工序",
        ],
        risk: "复用其他修订的轨迹或载荷数据",
        mitigation: "同时锁定机器人、工具、工位、载荷和坐标系。",
      },
      {
        work: [
          (
            "motion", "按当前关节限位复算 800 mm 高度的 1 kg 侧抓与线束间隙",
          ),
          (
            "protocol", "锁定未知任务、教导预算、保留技能、能耗和独立停止验证方案",
          ),
        ],
        criteria: "独立复查轨迹和失败原因。分别评估双手各载 1 kg、整机低于 40 kg、连续行走操作 60 分钟。",
        evidence: [
          "MoonRobo 轨迹与间隙", "整机工况、干预与停止试验方案",
        ],
        risk: "静态载荷推算替代动态验证",
        mitigation: "分开报告静力筛查、动力仿真和实际运行。",
      },
      {
        work: [
          (
            "retention", "对照留出工位和非工厂任务，复测旧技能及换型后的完成率",
          ),
          (
            "effort", "比较教导、干预、重试和收尾的总人工时间，报告负结果",
          ),
        ],
        criteria: "逐项回答用户收益、适应边界和整机验证程度。保留未满足的条件。",
        evidence: [
          "独立评测和用户反馈", "留出任务记录与实测证据缺口",
        ],
        risk: "把单一工位的改进外推为通用能力",
        mitigation: "区分工位调整和机器人学习的贡献，按陌生程度分别报告。",
      },
    ),
  ]
}
