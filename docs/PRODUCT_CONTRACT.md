# MoonProj product contract

Class: domain pack
Visible surface: founder objectives, delegated work, results and owner decisions
Maturity: migration and operator-preview alpha
Last reviewed: 2026-12-12

## Outcome

MoonProj is where one accountable founder directs a company of people and
agents from objectives to accepted results. The founder sets priorities,
success criteria, and delegation limits. Work retains its source, owner,
execution, output, and acceptance. Projects, budget, accounting, procurement,
sales, tax, and treasury support that operating loop instead of defining the
default navigation.

The company desktop is the front door. Today surfaces decisions, while
Objectives and Company manage the underlying records. Objectives currently
reuse PostgreSQL company `key_node` records, and delegated tasks retain their
`parent_task_id`. Existing key nodes are visible too, not silently migrated
or certified as newly approved objectives. Parent links express accountability,
not execution dependencies. Existing Flow graphs remain the dependency mechanism.

The founder explicitly accepts an objective after reviewing its work. This
records an owner decision, not automatic evidence of customer acceptance,
financial effects or publication. Child completion never accepts the objective.

An objective may carry a primary manuscript and references. These are
inputs, not a report. Saving is independent from launching. Only a fresh,
explicit start on matching work may request execution. A missing response
is not a running team. Reopening the task never repeats the start.

A saved report may contain a file manifest. Its files can come from a person's
explicit selection or a coordinator's recorded outputs. The report identifies
one version, never a moving filename. A working copy, a completed run, an
internal acceptance and an external reply are different facts. See
[founder rollout](FOUNDER_ROLLOUT.md) for verified paths and limits.

A task may promise files and individual acceptance criteria, or a report
alone. Account for missing files, missing evidence and unanswered parts of a
decision separately. A coordinator's passage and a specialist's return receipt
are attributed statements and events, not proof that the author agrees.
Never convert a clarification into approval, a working copy into a candidate
without the author's action, or internal acceptance into external adoption.

One handoff can create the goal and its linked work. It does not authorize
execution. A selected report, its primary file and its references follow the
work into the execution snapshot. A clarification belongs to a single live
question, not to a general approval queue. File-level claims travel with the
version they describe, not the latest task state. New work can inherit that
version and its open issues without reopening a prior acceptance.

## Bounded simplification

Use existing authority and execution controls. Do not introduce another policy,
approval, evidence or orchestration framework for ordinary internal work.
Require execution configuration when executing, not when saving a brief.
Keep signing, financial authority, destructive-action boundaries, and uncertain
request reconciliation. Put raw receipts and occasional operator utilities behind
disclosures, and keep actionable errors visible. Real autonomous multi-agent delivery
still requires its configured executor and a live end-to-end acceptance run.

## Users and jobs

- Founders plan and monitor work, cash, obligations and performance.
- Operators import or shadow existing ERP records.
- Agents prepare analyses and proposals under explicit authority.
- Named humans approve accounting, payment, tax and external business effects.

## Ownership

MoonProj owns OPC business-domain records, controls, reconciliations, reports
and migration evidence. It does not own model-provider access, the generic
agent loop, generic workflow state or durable wiki truth.

For Moon Suite jobs, MoonProj additionally owns the planning semantics of the
versioned `moonproj/project.plan.prepare@0.1.0` capability. MoonFlow may
schedule it and MoonClaw may invoke it, but neither product may bypass
MoonProj's native `ProjectPlan` invariants or turn its review-pending output
into company authority.

## Capability status

| Capability | Status |
| --- | --- |
| Project, budget and management-accounting models | available locally |
| Procurement, sales, treasury and tax workflows | available locally |
| [Company Legal and MoonBird handoff](COMPANY_LEGAL.md) | available locally |
| Rabbita operator preview | available locally |
| PostgreSQL company service | available for development |
| Persisted Product In-Gate marking and audit trail | available locally |
| Versioned project-plan pack and restart-safe MoonFlow adapter | available locally |
| Existing ERP migration/shadowing | experimental |
| Production system of record | not yet declared |
| Autonomous payment, filing or contracting | excluded |

## Authority and accounting integrity

Every posting, approval, payment, filing and external communication records the
actor, authority, source document, period, revision and resulting receipt.
Agents may draft or reconcile, but they cannot silently become the legal approver
or change a closed period.

During migration, the existing ERP remains authoritative until a named cutover
decision and reconciliation gate say otherwise.

## Operations and recovery

Production readiness requires database backup/restore, migration rollback,
period-close protection, audit export, credential rotation and clean-machine
deployment instructions. Preview data must remain distinguishable from
production books.

## Verification

```sh
moon check --target native
moon test --target native
moon info
moon fmt
```

Financial release validation additionally requires balanced-ledger,
authorization, duplicate-effect, migration reconciliation and restore tests.

The suite planning capability has a narrower release gate: exact manifest and
schema identity, source-evidence digests, deterministic replay, durable
reconciliation, budget-envelope validation, and an output that remains
pending named-human review with no business effects. See
[MOONFLOW_PROJECT_PLAN.md](MOONFLOW_PROJECT_PLAN.md).

## Release gates and next milestones

- Pass the upstream Product In-Gate for one narrow OPC workflow with dated
  problem evidence, a quantified workaround, a qualifying user commitment, a
  measurable outcome, and an adoption path. The current decision is
  `experiment`. See [PRODUCT_IN_GATE.md](PRODUCT_IN_GATE.md).
- Split oversized frontend and PostgreSQL service packages by business
  capability.
- Complete one real ERP shadow period with reconciliation.
- Prove backup, restore, close, reopen and rollback controls.
- Select one paid OPC workflow before expanding further modules.
