<img align="right" src="assets/moonproj.svg" width="88" height="88" alt="MoonProj" />

# MoonProj：基础一人公司（OPC）操作系统

[English](README.md)

> **领域产品 · 迁移与操作员预览 Alpha 版本。** 会计权限、权威账簿边界及发布门禁详见 [产品契约（PRODUCT_CONTRACT.md）](docs/PRODUCT_CONTRACT.md)。

MoonProj 是一套面向通用一人公司（One-Person Company，OPC）的独立操作系统。它以“公司”而非创始人个人工作区作为业务主体：资源归属公司名下，权限按角色下放，对外承诺、交易结算、财务记账、资金调度与税务申报全部留痕，出问题也能回溯恢复。

这套系统可以脱离外部工具链单独运行。它与 MoonSuite 保持浅层衔接：MoonClaw 通过可选的 Agent 适配器接入，MoonFish 的投资分析能力正逐步迁入原生投资域。原有的地产 ERP 仍保留在仓库内，作为首个行业扩展包和迁移验收基线，不再充当默认产品入口。

## 产品定位与边界

在 MoonProj 中，创始人统一指挥人类协作者和 Agent 团队，从目标拆解一路跟进到成果验收。每项任务都清楚记录来源、负责人、执行轨迹、交付文件及验收意见。项目、预算、会计、采购、销售、税务等模块退居后台支撑，不再主导日常导航。

### 职责划分

MoonProj 管辖 OPC 业务域记录、内控规则、财务对账、迁移证据，以及 `moonproj/project.plan.prepare@0.1.0` 计划包的领域语义。模型供应商路由、通用 Agent 对话循环、通用工作流引擎状态，以及持久化的 Wiki 知识库，均归属相邻系统，不放在本仓库内。

在 MoonSuite 协作场景下，MoonFlow 负责调度 `moonproj/project.plan.prepare@0.1.0`，MoonClaw 可以发起调用。无论哪一方接入，都必须遵守原生 `ProjectPlan` 的依赖关系与定点成本约束，待审阅的计划草稿永远不会自动升格为公司决议。

### 权限与账簿底线

- **具名人工审批**：涉及入账、付款、报税或对外签约的动作，均绑定具体操作人、授权依据、原始单据、会计期间、版本号及回执。Agent 可以起草提案或核对明细，无权冒充法定审批人，也不能改动已结账期间。
- **事实状态互不混同**：工作副本、任务跑完、内部验收、客户确认四件事分开记账。子任务即便全部结束，上级目标仍需创始人亲自点选验收，才会记入所有者决策。
- **迁移期以旧账为准**：正式切换决定与对账门禁放行之前，既有 ERP 继续担任生产权威系统。预览数据与生产账簿严格隔开，互不污染。

## 核心能力与当前状态

仓库正处于活跃的 MoonBit 迁移阶段。可执行的 `opc-basic` 配置搭配 `real-estate-erp` 扩展清单，让新产品边界在不仓促搬动老代码的前提下就能接受测试。

| 能力模块 | 当前状态 |
| --- | --- |
| 项目与管理会计模型 | 本地可用 |
| 采销、资金与税务流程 | 本地可用 |
| Rabbita 公司桌面预览 | 本地可用 |
| PostgreSQL 公司服务 | 开发环境可用 |
| Product In-Gate 审计轨迹 | 本地可用 |
| MoonFlow 项目计划适配器 | 本地可用 |
| 既有 ERP 影子迁移核对 | 实验阶段 |
| 生产级权威账簿 | 尚未声明 |
| 全自动付款或对外签约 | 明确排除 |

目前已落地的业务切片围绕三条主线展开：

1. **治理与财务底座**：覆盖法人实体、组织层级、作用域授权、定点货币计算、会计科目表与期间锁、业务单据到凭证的映射链、借贷平衡校验，以及受依赖关系约束的项目计划。
2. **经营与资金流转**：覆盖预算预留、承诺到结算的状态流转、开票应收、客户预订与按揭退款、营销投放、供应商招采里程碑、交付证据溯源、成本预测、异常预警、资金调度、税务义务及融资授信。
3. **平台与投资扩展**：覆盖迁移清单、版本化 SQL 目录、投资模型指标、本地组合估值、对账报告、带原子快照的 JSON 文件存储适配器、聚合投影、参数化 SQL 事务、资产折旧、ERP 夹具导入，以及与 MoonClaw 解耦的 Agent 端口。

各切片的核验细节及待解外部依赖，见 [开发进展（IMPLEMENTATION_STATUS.md）](docs/IMPLEMENTATION_STATUS.md)。

## 仓库目录

```text
moonproj/
├── foundation/      # 法人、组织架构、权限作用域、定点货币
├── finance/         # 会计科目、凭证、预算、资金、税务、资产折旧
├── operations/      # 项目计划、采购、销售、交付证据、审计追踪
├── investment/      # 原生投资域（逐步吸收 MoonFish 能力）
├── product/         # OPC 默认产品配置、计划工作台
├── persistence/     # 存储抽象、聚合投影、版本化 SQL 事务
├── migration/       # 既有 ERP 迁移队列、表映射、对账核验
├── integration/     # MoonFlow / MoonClaw 可选适配器
├── cmd/             # PostgreSQL 公司服务、网关、命令行入口
├── frontend/        # Rabbita 前端（opc 为默认产品，main 为地产扩展）
├── docs/            # 产品契约、架构决策、UI 指南、迁移文档
└── scripts/         # 构建、数据库初始化、种子数据、门禁脚本
```

## 快速开始与验证

在仓库根目录执行标准 MoonBit 命令，即可完成原生目标编译、单元测试、接口检查与格式化：

```sh
moon check --target native
moon test --target native
moon info
moon fmt
```

改动涉及 Rabbita 前端（`frontend/opc`）或桌面工作区脚本时，可补充运行 JS 测试：

```sh
MOONPROJ_PLAN_FIXTURE_DIR=/tmp/moonproj-plan-fixtures moon test --target js frontend/opc
node --test frontend/opc_public/company_workspace.test.mjs
```

面向财务或生产环境发布前，还须补齐借贷平衡、权限隔离、防重复执行、迁移对账以及备份恢复演练。本地 PostgreSQL 目标库的搭建步骤见 [PostgreSQL 目标库配置](docs/POSTGRES_TARGET_SETUP.md)。

## 核心文档索引

| 主题 | 文档 | 说明 |
| --- | --- | --- |
| 产品契约 | [PRODUCT_CONTRACT.md](docs/PRODUCT_CONTRACT.md) | 会计权限、权威账簿边界、运维要求与发布门禁 |
| 执行架构 | [ADR_TOP_DOWN_COMPANY_EXECUTION.md](docs/ADR_TOP_DOWN_COMPANY_EXECUTION.md) | 双授权平面、三本账簿、可恢复多 Agent 协作 |
| 产品架构 | [OPC_PRODUCT_ARCHITECTURE.md](docs/OPC_PRODUCT_ARCHITECTURE.md) | 默认产品形态、三条主回路与地产扩展边界 |
| 产品宪章 | [PRODUCT_CHARTER.md](docs/PRODUCT_CHARTER.md) | 既定方向、核心不变量与成功标准 |
| 准入门禁 | [PRODUCT_IN_GATE.md](docs/PRODUCT_IN_GATE.md) | 大规模研发投入前的需求证据与采纳门槛 |
| 决策日志 | [DESIGN_DECISIONS.md](docs/DESIGN_DECISIONS.md) | 独立定位、浅层集成与迁移策略的演变记录 |
| 套件边界 | [MOON_SUITE_BOUNDARY.md](docs/MOON_SUITE_BOUNDARY.md) | 相邻仓库的权责分工与复用规则 |
| 工程控制面 | [MOONSUITE_ENGINEERING_CONTROL_PLANE.md](docs/MOONSUITE_ENGINEERING_CONTROL_PLANE.md) | 三类证据视图、项目注册表与独立评审规则 |
| 桌面指南 | [UI_GUIDE.md](docs/UI_GUIDE.md) | 基础 OPC 页面说明、九门禁模型与 LEPUSA 恢复 |
| UI 验收 | [OPC_UI_ACCEPTANCE.md](docs/OPC_UI_ACCEPTANCE.md) | 页面地图、响应式证据与本地运行命令 |
| 前端入口 | [frontend/README.md](frontend/README.md) | `frontend/opc` 默认界面与 `frontend/main` 地产扩展 |
| 商业用例 | [OPC_SELLABLE_PRODUCT_USE_CASE.md](docs/OPC_SELLABLE_PRODUCT_USE_CASE.md) | 固定总价客户订单从签约到回款的全链路验证 |
| 场景组合 | [OPC_COMMERCIAL_PORTFOLIO_USE_CASES.md](docs/OPC_COMMERCIAL_PORTFOLIO_USE_CASES.md) | 覆盖销售、采购、税务、对账与治理的十组场景 |
| 冒烟验证 | [OPC_EDGE_BYPASS_SMOKE.md](docs/OPC_EDGE_BYPASS_SMOKE.md) | 持久化、运行态与跨步骤角色分离的沙箱验证 |
| 预览发布 | [v0.1.0-preview.1.md](docs/releases/v0.1.0-preview.1.md) | 0.1.0 预览版特性、验证证据与签名限制 |
| 计划能力 | [MOONFLOW_PROJECT_PLAN.md](docs/MOONFLOW_PROJECT_PLAN.md) | `moonproj/project.plan.prepare@0.1.0` 契约与人工审阅边界 |
| 审阅工作表 | [PLAN_REVIEW_WORKSHEET.md](docs/PLAN_REVIEW_WORKSHEET.md) | 离线审阅计划模板并基于精确快照续跑 |
| 迁移路线 | [MIGRATION_PLAN.md](docs/MIGRATION_PLAN.md) | 分阶段迁移、MoonFish 吸收与回滚门禁 |
| ERP 映射 | [ERP_TRANSLATION_MAP.md](docs/ERP_TRANSLATION_MAP.md) | 既有 ERP 表结构到目标包的语义映射 |
| 迁移审计 | [MIGRATION_COMPLETION_AUDIT.md](docs/MIGRATION_COMPLETION_AUDIT.md) | 已验证要求与待解外部数据源门禁 |
| 内控边界 | [AUTHORITY_CONTROLS.md](docs/AUTHORITY_CONTROLS.md) | RBAC、授权委托与职责分离约束 |
| 部署门禁 | [PRODUCTION_DEPLOYMENT_GATE.md](docs/PRODUCTION_DEPLOYMENT_GATE.md) | 托管数据库、备份恢复与上线审批契约 |
