# Company Legal and MoonBird

Open **Company → Legal / 法务** in MoonProj to review a company contract, record
the decision and signing evidence, and assign the obligations that follow.
Open **Packs → MoonBird** in MoonDesk to compare contract text, apply the
company's playbook, and prepare clause-specific findings.

## Contract review

1. In MoonProj, select an existing company contract. Provide the document
   revision, exact review text, reviewer, and separate company approver.
2. Download the review request. Give the file to the assigned reviewer using
   the company's document-sharing process.
3. In MoonBird, import the request, compare against a prior version as needed,
   and inspect the exact clause excerpts alongside the playbook. Export the
   findings after reviewing them.
4. In MoonProj, the assigned reviewer imports the findings into the same
   review. The approver approves that revision or requests changes. A revised
   text goes through review again.
5. After the parties sign, record the signed copy and signature receipt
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

## Handoff contract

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
