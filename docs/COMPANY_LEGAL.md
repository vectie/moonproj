# Company Legal and MoonBird

Open **Company → Legal / 法务** in MoonProj to review a company contract, record
the decision and signing evidence, and assign the obligations that follow.
Open **Packs → MoonBird** in MoonDesk to compare contract text, apply the
company's playbook, and prepare clause-specific findings.

## Contract review

1. In MoonProj, select an existing company contract. Provide the document
   revision, exact review text, reviewer, and separate company approver.
2. The assigned reviewer can choose **调用 MoonBird 审查**. MoonProj sends the
   exact selected revision to MoonBird and shows the returned legal draft,
   source excerpts and unresolved questions for professional review.
3. For a file-based review, download the MoonBird review file. Give it to the assigned reviewer using
   the company's document-sharing process.
4. In MoonBird, choose **Open saved review**, compare against a prior version as needed,
   and inspect the exact clause excerpts alongside the playbook. Export the
   findings after reviewing them.
5. In MoonProj, the assigned reviewer imports the findings into the same
   review. The approver approves that revision or requests changes. A revised
   text goes through review again.
6. After the parties sign, record the signed copy and signature receipt
   references. Assign each obligation a named owner and a due date. Record
   completion in MoonProj when the responsible work is done.

The transfer files contain the contract text or clause excerpts. Keep them in
the company's approved storage and share them only with the people handling
the review. MoonBird can also prepare standalone reviews in MoonDesk.

## Company procurement acceptance

A test equipment purchase exercised the full contract lifecycle with separate
PostgreSQL-backed users. The reviewer downloaded the exact Chinese contract
revision in MoonProj and used the installed MoonBird pack to compare revisions,
apply the playbook and export an exact clause finding. The approver requested
changes. MoonProj rejected the original findings on the revised contract and
accepted the reviewer's confirmed zero-findings export for the new revision.
The approver recorded signing references, then assigned a payment obligation.
The assignee completed it and the owner confirmed the saved state in a fresh
session. Outsider access, an attempt to approve as reviewer, stale versions,
and altered source digests were tested as rejection cases.

## MoonProj adapter

MoonProj creates a `moonbird.local-review-session.v1` file using its authorized
review request. It includes the title, revision, UTF-8 text and source digest.
It passes the review identifier as an opaque `review_ref` and keeps company,
contract and reviewer identities in MoonProj. The reviewer opens the file in
MoonBird and exports `moonbird.local-legal-review.v1` findings.

MoonProj matches the reference, revision and digest to the selected review and
converts the result to its internal format. Submission follows a separate
reviewer confirmation. Previously exported `moonbird.legal-review-findings.v1` files still
work in the MoonProj import. Download a fresh review file for MoonBird 0.4.0 or
later if you have an older `moonproj.legal-review-request.v1` export.

The adapter was verified in the browser with the installed MoonBird pack and
a PostgreSQL-backed reviewer. A modified reference was rejected in MoonProj.
The valid result stayed in preview until the reviewer submitted it, then the
exact finding was saved and the review moved to decision pending.

## Direct MoonBird service calls

Enable MoonBird's expert service with an approved MoonClaw model and a current
Mainland China source cache. Set `MOONBIRD_SERVICE_PORT` and the matching
`MOONBIRD_SERVICE_TOKEN` in the MoonProj gateway environment. The gateway
calls MoonBird on loopback. The browser uses the ordinary signed-in company
session and receives no service credential.

The service call is available to the assigned reviewer and is bound to the
source digest the reviewer selected. The initial workflow reviews Mainland
China commercial contracts up to 12,000 UTF-8 bytes. The gateway splits the
exact source into excerpts and sends the task to MoonBird. The returned draft
is shown with the current review, separately from submitted findings. Normal
review and approval continue through the existing company workflow.

The procurement fixture took 76 seconds in one live browser run. MoonProj
displayed six draft findings and 21 evidence citations, including contract
excerpts and official legal sources. The database review remained in review
with an empty submitted findings list. Session, reviewer and source-digest
rejection cases were checked before that run.

## Internal contract

The request carries the review and company IDs, the existing contract ID,
the document revision, title, assigned reviewer, exact UTF-8 source text,
and its lowercase hexadecimal SHA-256. Its JSON discriminator is
`moonproj.legal-review-request.v1`.

The response uses `moonbird.legal-review-findings.v1` and repeats the review,
company, contract, revision, and source digest. Each finding supplies a clause
label, a verbatim excerpt, a recommendation, and an optional playbook
reference. An empty findings array represents a completed review that found no
issues. MoonProj checks the current revision, source digest, excerpts, and signed
session actor before recording the review. The actor is taken from the session.

MoonProj stores the company decision, evidence references, obligation owners,
and audit history. Recording evidence describes a signing that took place
elsewhere. Commerce, cash, tax, and accounting continue through their existing
company workflows. Review requests and company decisions use the authenticated
MoonProj API. Obligation owners can complete their assignments from their own
accounts. MoonBird uses MoonDesk's workspace-scoped pack launcher.
