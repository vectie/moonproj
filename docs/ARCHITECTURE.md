# MoonProj architecture

MoonProj (`vectie/moonproj`) is a standalone MoonBit operating system for a Basic One-Person Company (OPC). Company records, authority rules, accounting entries, and delivery evidence stay under local ownership in PostgreSQL, while browser and macOS desktop surfaces run on Rabbita and Lepusa.

For normative product limits and release gates, read [PRODUCT_CONTRACT.md](PRODUCT_CONTRACT.md). Product positioning and the six organizational systems live in [OPC_PRODUCT_ARCHITECTURE.md](OPC_PRODUCT_ARCHITECTURE.md), and the multi-agent execution protocol is specified in [ADR_TOP_DOWN_COMPANY_EXECUTION.md](ADR_TOP_DOWN_COMPANY_EXECUTION.md).

## Module and package layout

The workspace is a single MoonBit module (`preferred_target = "native"`) with browser packages compiled to JS. Directories follow domain ownership from foundational primitives up to runtime binaries and UI surfaces.

| Directory | Primary packages | Responsibility |
| --- | --- | --- |
| `foundation/` | `identity`, `organization`, `access`, `evidence`, `parameters` | Legal entity identity, org hierarchy, scoped RBAC and delegations, evidence provenance |
| `finance/` | `accounting`, `cbs`, `cost`, `receivable`, `payable`, `treasury`, `financing`, `tax`, `assets`, `reconciliation`, `reporting` | Fixed-point money, double-entry ledger, budgets, period locks, cash, tax, and asset depreciation |
| `operations/` | `project`, `workflow`, `commitment`, `contract`, `procurement`, `sales`, `invoice`, `settlement`, `expense`, `delivery`, `task_evidence`, `marketing` | Dependency-gated project plans, commercial lifecycle, supplier and customer flows, delivery proof |
| `investment/` | `domain`, `model`, `analytics`, `portfolio` | Native investment mandates, proposals, valuation, and deterministic analytics absorbed from MoonFish |
| `product/` | `opc`, `plan_workbench`, `client_delivery`, `work_inventory`, `work_packet`, `research_handoff` | Default `opc-basic` capability catalog, Product In-Gate checks, and planning workbenches |
| `intelligence/` | `agent_port`, `policy`, `policy_alert`, `warning`, `attention`, `notification`, `procedure_learning` | Agent execution port, policy checks, warnings, founder attention budget, and reviewed learning |
| `persistence/` | `schema`, `sql`, `store`, `postgres` | Versioned envelopes, parameterized SQL transaction plans, atomic file/JSON snapshots, PostgreSQL adapters |
| `service/` & `cmd/` | `product_in_gate_projection`, `postgres_company_service`, `postgres_company_gateway`, `moonflow_project_plan_adapter` | Native HTTP services, gateway, suite adapter, and 100+ migration/parity CLI planners |
| `frontend/` & `browser/` | `frontend/opc`, `frontend/opc_public`, `frontend/main`, `browser/*` | Default 21-route Basic OPC desktop UI, preserved real-estate ERP UI, and JS workspace hosts |
| `integration/` & `schemas/` | `company_flow`, `customer_channel`, `moonflow_adapter`, `project_plan`, JSON schemas | Optional external ports and strict versioned schemas for `moonproj/project.plan.prepare@0.1.0` |
| `migration/` | `manifest`, `erp`, `shadow`, `parity`, `control`, `run` | Legacy ERP schema cohorts, translation maps, shadow verification, and quarantine handling |
| `extensions/` & `acceptance/` | `extensions/real_estate`, `opc_sellable_product`, `opc_commercial_portfolio`, `opc_edge_bypass_smoke` | Vertical real-estate extension manifest and end-to-end commercial acceptance suites |
| `engineering/` | `registry`, `evidence` | Moon Suite engineering control plane, G1-G9 evidence ledger, and project registry |

## Runtime topology and data flow

Desktop and browser sessions talk to a two-tier native backend. Static assets compiled from `frontend/opc` and `browser/` run inside a browser or the Lepusa macOS shell (`lepusa.json`), and every business operation crosses the authenticated gateway before reaching PostgreSQL.

```text
Rabbita UI (frontend/opc + frontend/opc_public)
  |  authenticated HTTP + Idempotency-Key
  v
Native Company Gateway (cmd/postgres_company_gateway, :4173)
  |  actor verification, digest check, MoonDesk/MoonFlow bridge
  v
Native Company Service (cmd/postgres_company_service, :4174)
  |  parameterized SQL / stdin payloads
  v
PostgreSQL (company commands, events, projections, binary archives)
```

In desktop mode (`MoonProj.app`), `scripts/moonproj_desktop_service.sh` starts both native binaries, tracks their PIDs, reclaims stale listeners on launch, and terminates child processes when the GUI exits. Optional local companions such as MoonDesk (`:4201`) and MoonGate (`:15721`) connect over loopback bridges exposed by the gateway, so embedded editors open inside the desktop shell without direct database access.

Write requests carry an actor identity, scope, and idempotency key. The gateway verifies the signed session and input digests, then forwards typed commands to the company service. Large binary report manifests and private legal review texts travel to PostgreSQL over stdin so payloads stay out of OS process arguments. Read queries return scoped projections for the desktop shell, objectives, and finance views while keeping sensitive aggregates (such as Company Legal records) isolated from generic list endpoints.

## Authorization planes and three ledgers

Top-down execution separates tool access from business authority so an agent runtime can never turn technical completion into a legal or accounting fact.

- **Runtime-permission plane**: governs host resources such as shell commands, filesystem paths, network access, and execution budgets. Passing a runtime check answers whether a process may invoke a tool.
- **Company-authority plane**: governs business effects inside MoonProj by checking principal, actor, capability, amount ceiling, effective dates, separation of duties, and named-human approval rules. Agent proposals always arrive with `company_authority_granted=false`.

State is split across three ledgers with distinct guarantees:

1. **Company ledger**: PostgreSQL commands, domain events, aggregate revisions, accounting links, and audit receipts. This store holds authoritative business state.
2. **Execution ledger**: operational tracking for multi-agent work, including attempt counts, leases, waits, rework rounds, and terminal error classes conforming to `intelligence/agent_port`.
3. **Evidence ledger**: immutable, content-addressed inputs and outputs, including `MATERIALS` input manifests, archived report packets, and delivery receipts.

Working copies, completed agent runs, internal founder acceptances, and external customer replies are recorded as separate facts. Finishing every child task never auto-accepts its parent objective, and saving a brief or attachment stays decoupled from launching execution.

## Boundaries and external interfaces

Dependency direction is strictly enforced across three seams:

- **Extension isolation**: `extensions/real_estate` depends on the `opc-basic` contract defined in `product/opc`. Core OPC packages never import vertical real-estate code or routes, and `frontend/main` remains isolated as the designer-authoritative UI for the extension pack.
- **Optional Moon Suite ports**: MoonProj runs standalone when sibling products are absent. MoonClaw, MoonFlow, MoonBook, MoonDesk, MoonGate, and MoonTown interact through versioned manifests, proposals, or receipts defined in `integration/`, `adapters/`, and `providers/`. No sibling writes directly to MoonProj tables.
- **Versioned planning capability**: `moonproj/project.plan.prepare@0.1.0` validates incoming payloads against `schemas/project-plan-request.schema.json`, enforces native `ProjectPlan` dependency and fixed-point cost invariants, persists restart-safe MoonFlow receipts, and emits a review-pending `project-plan-artifact` with no spending, posting, or contracting effect.
- **Migration authority**: legacy ERP MySQL databases remain source-only during shadow periods. Rows move into typed, versioned cohorts under `migration/`, inconsistent source states stay quarantined as evidence, and production cutover requires reconciliation, backup/restore proof, and explicit owner approval.

## Related documentation

- [Product contract](PRODUCT_CONTRACT.md) for maturity status, accounting integrity, and verification gates.
- [Basic OPC product architecture](OPC_PRODUCT_ARCHITECTURE.md) for the three operating circuits and six company systems.
- [Top-down company execution ADR](ADR_TOP_DOWN_COMPANY_EXECUTION.md) for protocol invariants and ledger rules.
- [Moon Suite boundary](MOON_SUITE_BOUNDARY.md) and [governed project-plan capability](MOONFLOW_PROJECT_PLAN.md) for sibling ports.
- [Authority controls](AUTHORITY_CONTROLS.md), [company desktop](COMPANY_DESKTOP.md), and [migration plan](MIGRATION_PLAN.md) for control, UI, and cutover details.
- [Project handoff](project/HANDOFF.md) for operational pitfalls, test flags, and recent verification notes.
