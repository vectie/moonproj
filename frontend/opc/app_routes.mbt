///|
fn page_group(page : Page) -> String {
  match page {
    Workspace | Overview | Objectives | Fleet | Dispatch => "工作"
    Products | Projects | MoonSuite | Quality => "产品与计划"
    Company | Legal | PolicyRadar | Extensions | Guide => "公司"
    Observe
    | Operate
    | Evidence
    | Market
    | Commerce
    | Finance
    | Assurance
    | Delivery => "演练"
  }
}

///|
fn rehearsal_kind(page : Page) -> String {
  match page {
    Observe | Operate | Evidence => "只读样例"
    Market | Commerce | Finance | Assurance | Delivery => "会话演练"
    _ => ""
  }
}

///|
// The application launcher, route name and page boundary share one catalog.
fn nav_items() -> Array[NavItem] {
  [
    Workspace,
    Overview,
    Objectives,
    Fleet,
    Dispatch,
    Products,
    Projects,
    Quality,
    MoonSuite,
    Company,
    PolicyRadar,
    Extensions,
    Guide,
    Market,
    Delivery,
    Commerce,
    Finance,
    Assurance,
    Observe,
    Operate,
    Evidence,
  ].map(page => { page, group: page_group(page), })
}

///|
fn page_path(page : Page) -> String {
  match page {
    Workspace => "/workspace"
    Objectives => "/objectives"
    Overview => "/"
    Fleet => "/fleet"
    Dispatch => "/dispatch"
    Products => "/products"
    Projects => "/projects"
    MoonSuite => "/moon"
    Quality => "/quality"
    Observe => "/observe"
    Operate => "/operate"
    Company => "/company"
    Legal => "/legal"
    PolicyRadar => "/policy-radar"
    Evidence => "/evidence"
    Guide => "/guide"
    Market => "/market"
    Delivery => "/delivery"
    Commerce => "/commerce"
    Finance => "/finance"
    Assurance => "/assurance"
    Extensions => "/extensions"
  }
}

///|
fn page_title(page : Page) -> String {
  match page {
    Workspace => "公司桌面"
    Overview => "今日待办"
    Objectives => "目标与任务"
    Fleet => "我的办公室"
    Dispatch => "任务编排"
    Products => "产品"
    Projects => "交付计划"
    MoonSuite => "Moon 专案"
    Quality => "出厂质检"
    Observe => "运行监测"
    Operate => "事件处置"
    Company => "公司设置"
    Legal => "法务"
    PolicyRadar => "政策雷达"
    Evidence => "证据与审计"
    Guide => "使用指南"
    Market => "市场与客户"
    Delivery => "交付流程"
    Commerce => "商务与合同"
    Finance => "财务与资本"
    Assurance => "运营保障"
    Extensions => "智能与扩展"
  }
}

///|
fn can_start_work(model : Model) -> Bool {
  model.work_saved && model.workflow_ready && model.work_stage == 0
}

///|
fn can_submit_work(model : Model) -> Bool {
  model.work_stage == 1
}

///|
fn can_accept_work(model : Model) -> Bool {
  model.work_stage == 2
}

///|
fn can_approve_commitment(model : Model) -> Bool {
  model.commitment_saved && model.authority_ready && model.commitment_stage == 0
}

///|
fn can_sign_commitment(model : Model) -> Bool {
  model.commitment_stage == 1 && model.company_saved
}

///|
fn can_complete_commitment(model : Model) -> Bool {
  model.commitment_stage == 2 && model.work_stage == 3
}

///|
fn can_settle_commitment(model : Model) -> Bool {
  model.commitment_stage == 3 && model.treasury_ready
}

///|
fn can_recognize_commitment(model : Model) -> Bool {
  model.commitment_stage == 4 && model.ledger_ready
}
