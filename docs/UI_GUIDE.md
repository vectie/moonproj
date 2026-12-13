# MoonProj desktop UI guide

MoonProj is a basic OPC operating system. It keeps company facts, delegated
work, evidence, and release decisions in one control surface. The desktop app
uses Rabbita for the UI and Lepusa for the native window and local-service
lifecycle.

## Start here

1. **Workspace** opens the company flow. Select a goal result or one task.
   The Dock switches jobs. **Today** lists decisions before full work queues.
   The team view reads existing execution, reports and files without launching
   a provider. The materials pane keeps a local MoonDesk editor attached.
2. **Objectives** defines the result and acceptance criteria in an actual company
   project. Describe the outcome, edit expected files and criteria (one check
   per line), and choose a primary document and references under **添加工作材料**.
   With a workspace, **确认并开始** saves the objective, creates its linked work
   and requests model execution once. **保存，暂不开工** creates both records
   without execution. **只存目标** keeps planning separate. If the launch is
   unconfirmed, refresh the job before deciding whether to retry.
   Switch objectives or jobs with the selectors. The active job shows what
   will arrive, current progress and your next decision.
3. **Company** establishes the workspace, authority and resources. Products,
   plans and task dispatch remain available under More tools. Workspace paths
   are needed for execution, not for saving a brief.
4. **Evidence and audit** shows who acted, under which authority, and what
   immutable receipt resulted.
5. **Release quality** asks MoonClaw to inspect one exact repository, branch,
   commit, version, and proposed tag.

UI drafts and design snapshots are not company facts. A change becomes a
formal fact only after the PostgreSQL service accepts it.

### Working from a document

Choose a writable registered MoonBook for editing. Inputs never appear as
candidates. Use **编辑副本** next to the intended version. In Objectives,
follow **在 MoonDesk 打开**. In the desktop, the materials pane opens in place.
Save in Wiki, return to the job, and choose **取回已保存修改** next to that file.
Review the imported file and **保存候选版**. Importing a single edited file
does not silently include siblings. To submit a complete set, use **添加新版本**
and select all files together. Without a matching Book, download the original
and add the edited version manually. Reopening a local draft after restarting
requires reselecting the same source files. Names alone do not establish identity.

Use **采用已有成果** only for an existing result.
For a renamed file, select the promised item it fulfills. Missing items remain
visible. You can accept that exact result without running an agent.

To run the team, save an accessible execution workspace. **以这版开始**
uses that report, for multiple files choose the primary, with the rest as
references. For a new job with no saved files, use **开始交付**. A decision
requested by a running coordinator can be answered in the job. Answering a
question is not an approval. Open a file's notes for recorded changes, gaps
and sources. The coordinator reports which files reflected each answer and
which criteria were checked against a passage. An agent's statement alone
is not verified review. **拟好补交要求** prepares an editable request.
**发送修改要求** actually sends it. Explicitly accepting missing items or known
gaps records a founder decision, not successful verification.

After acceptance, **有改动** means a different file version exists. **以这版开下一轮**
prepares a new editable brief from the chosen version, preserving the prior
receipt. No model starts until explicitly requested.

## Page inventory

| Page | Question answered | First action | Empty/error meaning |
| --- | --- | --- | --- |
| Products | Why does each product exist, and where are its documents and work? | Select a product by stable ID | Catalog, repository, document and detail-read failures are separate |
| Objectives | What result does the company need, and which work contributes? | Select a company project and define an objective | Failed reads never become an empty objective list |
| Cockpit | What needs an Owner decision today? | Review pending decisions | Zero means no accepted fact currently requires action |
| Agent fleet | Which work has recorded execution? | Select a company project | No fabricated workforce, online counts, autonomy levels or budgets |
| Task dispatch | Where is work in its lifecycle? | Prepare a local draft or recover a formal task | Browser drafts are separate from server task records |
| Project portfolio | Which delivery stage and Gate is current? | Select a project | Unknown means no accepted evidence |
| Moon projects | How close are Moon Suite products to release? | Open engineering evidence from Products, or use Moon mode | Missing siblings do not block the basic OPC |
| Release quality | Can this exact candidate ship? | Enter branch, version, and proposed tag | Unknown/fail/blocked keeps release locked |
| Observe | Are SLOs and error budgets healthy? | Review warnings | Missing telemetry is unknown, not healthy |
| Operate | Are incidents controlled and learned from? | Open an incident or runbook | No event does not prove readiness |
| Company domain | Does the company own and control its resources? | Establish the company and authority | Session records remain informal until persisted |
| [Company Legal](COMPANY_LEGAL.md) | Which contract revisions and obligations need action? | Request review for an existing company contract | Reviews appear for the people assigned to them |
| Policy Radar | Which policy change deserves verification today? | Scan verified sources | Scores never imply law, funding, or procurement intent |
| Evidence and audit | What happened and why may we trust it? | Inspect receipts and authorization | Missing evidence prevents acceptance |
| Guide | How does the system work? | Follow the three-step start path | The guide is always available offline |

## Products, intent, documents, and work

Products reads the authenticated, versioned `/api/moonsuite/products` catalog independently of PostgreSQL, MoonClaw, MoonGate, and model providers. The configured twenty active definitions are not twenty installed, running, accepted, or release-ready products. The existing nine engineering enrollments are a subset. A configured repository path may be absent on the serving machine. An unknown path is a different state.

The product detail shows authored purpose and intent before engineering evidence. MoonProj is top-down management that produces concrete working results. MoonDesk supports quick prototyping and human interleaving. MoonTown supports bottom-up reuse and emergence. MoonBook supports accumulated agent experience and memory. Full source paragraphs and provenance remain visible. These intentions do not imply that the capabilities are implemented or accepted.

PRD downloads are deliberately packaged authored snapshots. They are not live Library synchronization or implementation-completion evidence. A download link is displayed only for the exact declared product/document route with `available` status and a supported URL. Missing bytes or a missing opener remain visible without an invented link.

Search, name ordering, catalog refresh, Products, and Release quality all retain string product identity. The same exact ID appears in Quality with Moon mode off. Selecting a product only reads demand admission and, for enrolled targets, engineering evidence. It does not start an audit or create a task. HTTP authentication errors, invalid responses, offline state, missing evidence, and stale evidence remain distinct. A detail failure does not erase the catalog.

A product ID is not a company-project ID. Where no durable mapping is configured, the detail says so. **Read company projects** loads actual company records. Selecting one is local to preparing work and does not persist a product-to-project mapping. **Read product tasks** reads `/api/company/tasks?product_id=…` across explicitly recorded company projects, without requiring a picker choice. Two products using the same company project still have separate work histories. Untagged legacy tasks remain unassigned and are available through exact task links and the existing company-project list.

**Prepare task** requires an active company project returned by that read. It opens or resumes an independent local draft with sourced product context, a blank acceptance description, and a blank execution workspace. A source repository is never silently used as the execution workspace. Product identity, company project and workspace remain separate fields. The saved product-definition snapshot survives browsing or catalog changes. Canonical task attribution comes only from the task readback.

Choosing a suggested PRD outcome before a company project retains that outcome in the current page and opens the existing read-only project picker. The chosen title and next action stay visible while project reads are pending, empty or failed. The acceptance details remain expandable. After a valid project choice, **Prepare selected work** carries the same requirement IDs and acceptance into the ordinary draft. Reads and project selection never create or start a task. Repeated clicks reuse the pending read or existing matching draft. Cancel, a different product, or a refreshed catalog clears the temporary choice. Page reload does not restore it until it has become a saved draft. Edited or attempted drafts are resumed intact, with an explicit notice instead of overwritten scope.

The selected formal task and its native execution/report state are separate from the draft editor. Preparing B while A is running, submitted, interrupted, or loading does not overwrite A or accept its results. Repeated Prepare resumes the current matching product/project draft. **New draft** creates another slot. Close, browsing and task navigation park drafts. The local list can restore or explicitly remove a chosen draft without deleting any formal task. Generic and policy drafts do not inherit a product tag.

Drafts and recent task IDs are saved in a versioned browser-local record scoped to the authenticated actor. This contains ordinary draft fields and IDs, not credentials, cookies, headers, signing authority or provider secrets. Storage failure is visible. The first Create POST is withheld until its identity/request fields have been saved. Pre-POST failures remain editable. Browser storage is not a server backup and is not synchronized between devices. Clearing it can remove unsent drafts. Concurrent editing from several tabs is not a supported draft merge workflow.

For reusable task text, [download and import a portable task brief](PORTABLE_TASK_BRIEF.md) from the draft editor. Preview its source, acceptance and dates, then create a fresh ordinary local draft while retaining the original. This six-field JSON excludes assignments, execution settings, receipts and attached research/proposals. It is not a complete draft-store backup.

Each draft gets a unique task ID and idempotency key before Create. The ordinary request fields freeze when sending. Lost, malformed, conflicting or unavailable responses remain uncertain. Restore performs an exact GET for the retained task ID before any retry. Only an exact404 enables the user's explicit same-ID, same-key, same-body retry. Authentication failures do not trigger Create. Reloaded in-flight drafts always recover first. Known noncommitting400/422 responses and the exact active-project409 validation can be revised explicitly into a new draft identity, preserving the original ID. If an earlier attempt was ambiguous, later validation failures do not erase that uncertainty. A matching receipt or canonical exact record confirms the created task, no draft creates a completion fact.

Task rows and recent IDs have canonical `?task=` links. Explicit task selection pushes browser history. Reload and Back/Forward read exact records without starting execution. The URL takes precedence over the pre-existing single-ID browser breadcrumb, which remains only a navigation hint for old tasks. The task's current product association and the report's product-at-creation snapshot are displayed separately. Absent or removed catalog definitions use the raw recorded ID. Legacy missing product identity remains unassigned.

Start, native execution completion, Submit, and Accept remain separate. Native run/session/command identity and reserved request bytes are not regenerated by drafting, navigation, or a product retag. Browser keyboard, narrow-viewport, and live desktop interaction verification must still be completed in a permitted browser environment. Reducer/HTML/transport checks do not substitute for browser acceptance.

## One nine-Gate release system

The three visible dimensions are projections of the same commit-level ledger:

- **How far**: the last consecutively passed Gate.
- **How well**: failures, blockers, unknowns, and reviewed findings.
- **Production quality**: whether G1–G9 and redlines R1–R3 permit an Owner
  authorization request.

G1 identifies intent and candidate. G2 covers functional completeness. G3 UI,
accessibility and guidance. G4 build/test quality. G5 integration and data.
G6 security/compliance. G7 artifacts and compatibility. G8 install/recovery.
and G9 repository, tag, checksum, signing, and release control.

An `accept` review verdict means the evidence is trustworthy. It does not mean
the candidate is production-eligible.

## Desktop data and recovery

Lepusa starts two loopback-only MoonBit sidecars: the company service and the
Rabbita gateway. PostgreSQL remains the system of record. The release does not
bundle a database password.

For password-authenticated local PostgreSQL, create a standard `pgpass` file at
the Lepusa app-data directory for `dev.vectie.moonproj`, with mode `0600`.
Alternatively launch from an environment that supplies normal `PGHOST`,
`PGPORT`, `PGUSER`, `PGDATABASE`, and `PGPASSWORD` variables. Never place these
values in the app bundle.

If PostgreSQL is unavailable, the desktop shell remains understandable but
data reads and commands fail closed. If MoonClaw or the Moon Suite workspace is
unavailable, engineering evidence remains unknown and release stays locked.

Closing the final MoonProj window stops both supervised services. User data is
kept under `LEPUSA_APP_DATA_DIR`. The signed app bundle must remain unchanged.

## Preview limitations

- This preview is ad-hoc signed and not notarized. On first launch, macOS may
  require Control-click → Open.
- PostgreSQL 18 and `psql` are external prerequisites in this build.
- MoonClaw and local sibling repositories are external prerequisites for live
  engineering audits.
- The real-estate ERP extension remains a separately enabled pack.

## Risk impact explorer

Projects → 风险与缓解（可选） → **Risk impact explorer / 风险影响分析**
traces a selected draft risk through its linked tasks and downstream dependencies.
Preview or download the source-backed UTF-8 brief with deduplicated task costs and
affected owners/milestones. Incomplete estimates and broken references remain
explicit. The brief has no company-state effect. See [Risk impact](RISK_IMPACT.md).
