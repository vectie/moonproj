# Factory 01 in MoonProj

Open **应用 → 工作 → 产业探索 → Factory**. Pick **产业研究**, **自主工厂** or **Vectie T1**. Each project has its own question, decision history and editable work plan. The same run can inform all three without transferring a decision from one to another.

| Project ID | Research question | Evidence that changes the plan |
| --- | --- | --- |
| `industrial-intelligence` | Who repeatedly loses time or money during a changeover? | Dated, distinct user problems, current alternatives, willingness to share a workflow or pilot time, subsequent adoption |
| `autonomous-factory` | Which assembly process reduces operator effort and conversion cost per accepted unit? | Same-order comparison, missing parts, fixture shifts, first-pass yield, rework, holds, time and cost |
| `vectie-t1` | Can the robot adapt to unfamiliar layouts with less human effort than simpler equipment? | Fixture-only and wrist-only changes, joint changes, teach time, intervention and retention across held-out tasks |

## Take a project into the workbench

Use **下载项目模板** for each project. Create separate project drafts in the company workspace. Under **复用完整计划模板**, paste one JSON file into **计划模板 JSON** and choose **预览模板**. Select a preparer role, review each assignment, then apply it to the intended draft. Importing a template remaps its references. An existing Vectie T1 plan can be compared to this draft without overwriting a saved plan.

Every template uses `moonproj-plan-template/v1`. Each stage includes two research tasks, a separate reviewer, an owner decision, evidence requirements and a linked risk. Later work depends on the previous decision. A completed review still needs an owner to decide whether to continue, revise or pause. Owner slots are roles. Dates, named assignees and money fields remain open. No stage automatically allocates funds or authorizes equipment.

| Stage | Reviewer checks | Example reason to pause |
| --- | --- | --- |
| Research Proposal | A user benefit, alternative and disconfirming observation are explicit. | Procurement spending is the only evidence of demand. |
| Opening Defense | Record protocol, revision, cost scope, comparison, stop conditions and evaluation thresholds before running. | The shifted fixture has no matching robot revision or load assumptions. |
| Final Defense | Preserve failures, compare held-out cases, state uncertainty and reconcile measured outcomes with predictions. | Only a single supplied simulation shows an advantage. |

## Review a trial

1. Choose **打开运行报告** or expand **粘贴运行报告 JSON**. Use a complete MoonLink `moonsuite.factory.run.v1` simulation, limited to 8 MB. A failed import leaves the current trial intact.
2. Compare the batch table and expand **T1 是否比简单方案节省人工？**. Inspect layout, wrist and failed operations before attributing a change in yield to the robot. Check source references, missing evidence and falsifiers under **产业证据**.
3. Choose **复核**, **修改** or **暂停** and edit the proposed next test in each relevant project. **保存本地复盘** stores a summary, identifier, report digest and decision in this browser. Reopen the same report to resume. Save before changing reports or leaving the page. Reusing an existing product, revision and run ID with changed contents triggers a conflict.
4. **导出后续试验** downloads `moonsuite.factory.feedback.v1` for review. A digest binds the follow-up to the UTF-8 source text, including whitespace. Local storage contains no event log. The opportunity board, resident requests and company ledger receive no report or decision. A follow-up cannot authorize a physical action.

### How to interpret the checks

The reviewer accepts Factory 01 simulations of T2 Compute Rev N and Robot Console R01. It replays each serial through identify, pick, align, fasten, inspect and route. One rework may restart that serial. A hold ends it. Passing the final operation accepts it. Planned count is the denominator for yield and first-pass yield. A successfully reworked unit contributes to acceptance only. The elapsed time comes from the schedule because work can overlap.

The price check divides simulated batch conversion cost by accepted count. Zero accepted units or unknown batch cost yields an unknown unit cost. Missing targets cannot pass. The controller's selected case is kept alongside the independent checks. A passing case still has no measured performance, verified customer demand, approved budget or physical release.

For a conservative T1 comparison, first require the run's cost, elapsed, yield and first-pass targets. Require at least one priced case with output from each of manual work, dedicated equipment and a fixed arm. Compare against every such case. T1 must use strictly fewer operator seconds with no worse accepted count, first-pass count, adaptation time or unit cost. A simulation lead warrants replication on a second product. The screen cannot establish customer value on its own.

### Pilot 01 observations

The five MoonLink `pilot-01` simulations returned the following results for ten planned boards per case. Each priced row below had nine accepted boards and six first passes. Both T1 wrist lengths returned the same results in each listed layout.

| Bare board and layout | Fixed arm, CNY per accepted | T1, CNY per accepted | Operator seconds, fixed arm / T1 |
| --- | ---: | ---: | ---: |
| T2 Rev N, near | 1.95 | 2.03 | 311 / 268 |
| Robot Console R01, standard | 1.77 | 1.86 | 299 / 255 |

No T2 baseline candidate met every target. All ten configurations on each populated product had zero accepted boards, leaving unit cost undefined. The bare-board savings of 43 and 44 operator seconds warrant measuring actual intervention and setup effort. The modeled costs do not establish a T1 advantage. A useful next experiment changes tray location while holding wrist length fixed, then reverses the intervention on a new order. Retain all held units and account for the time spent teaching and recovering.

The [product intake gate](PRODUCT_IN_GATE.md) needs evidence beyond public announcements. MoonBird supplies recent counts for the preceding 90 days. MoonProj checks three episodes across two independent organizations, one behavioral signal and upstream readiness before flagging a review. Missing counts stay unknown. Counts alone cannot verify the underlying conversations, adoption or payment.

## Reproduce in MoonSuite

Run these commands in MoonProj with sibling MoonLink and MoonBird checkouts. The example report tests the wire format. Use the actual run for a decision.

```sh
moon run cmd/factory_review --target native -- ../moonlink/contracts/factory/run.example.json
moon run cmd/factory_review --target native -- --plan industrial-intelligence
moon run cmd/factory_review --target native -- --plan autonomous-factory
moon run cmd/factory_review --target native -- --plan vectie-t1
moon test integration/factory --target native
moon test integration/factory frontend/ventures --target js
```

For an isolated read-only preview, the same absolute directory serves both the board and UI. The PAUSE file keeps research actions disabled. The studio binds to loopback.

```sh
OUT="$(mktemp -d)"
moon run scripts/build_ventures.mbtx -- "$OUT" --standalone
cp ../moonlink/contracts/factory/run.example.json "$OUT/factory-01.run.json"
touch "$OUT/PAUSE"
moon -C ../moonbird/opportunity run . --target native -- studio "$OUT" "$OUT" 18766 '' '' ''
```

Open [Factory 01](http://127.0.0.1:18766/ventures.html?factory=autonomous-factory&run=factory-01). The `factory` parameter takes any project ID above. Omit `run` to start with a file picker. For preloaded results, MoonProj fetches only the following same-origin files and validates them with the same reviewer as local imports.

| Query | Published file beside ventures.html |
| --- | --- |
| `run=factory-01` | `factory-01.run.json` |
| `run=populated` | `factory-01.populated.json` |
| `run=console` | `factory-01.console.json` |
