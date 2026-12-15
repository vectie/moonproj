# Paired experiments for MoonTown

Build with `moon build --target native cmd/paired_experiment`. Run the resulting `paired_experiment.exe <file.json>`. The process has no persistent state, model calls or network actions. A successful call returns a single JSON object. An invalid assignment exits with a nonzero status. It does not open a company project, accept a delivery or authorize spending.

MoonTown binds each ticket to its work key, Book receipt and assignment. The worker echoes the 64-character correlation identifier. It runs as a trusted local child. The ticket is not an authentication mechanism.

| Contract | Inputs | Output |
| --- | --- | --- |
| `moonproj.paired-experiment.v1` | ticket, pairs (1–64), nonzero signed target_pp (±100 limit), rows of two binary characters in control/variant order | `moonproj.paired-result.v1`, counts, forecast verdict and discordant pair counts in each half |
| `moonproj.delta-check.v1` | ticket and chronological history of 1–8 readings with scope, basis, pairs, control, variant, answer | `moonproj.delta-result.v1`, basis, expected count change, correctness, prior baseline and loss |

Split at floor(pairs / 2). The two arrays gains and losses count 01 and 10 transitions. These are data, independent of the method loss. Forecast success uses exact integer comparison of 100 × (variant − control) and pairs × target_pp in the requested direction.

For the signed difference check, only compare the current actor, study scope and pair count. Each evidence ID can appear once. A correct answer establishes a baseline. A wrong answer following a correct one has loss 1 and clears the baseline. All other answers have loss 0. The caller omits abstentions. This contract tests the submitted count field only. Other operations need their own observable acceptance conditions.

Tests live in [cmd/paired_experiment](../cmd/paired_experiment). Run `moon test --target native cmd/paired_experiment`. The caller persists assignments and receipts and includes only checks from committed rounds in future histories.

## Supervising external workers

The reusable [worker supervisor](../integration/worker_supervisor) has no domain catalog or specialized agent. A caller chooses a question and an installed worker. The supervisor dispatches the exact input, verifies identity and review status, and files a receipt. The worker owns domain semantics, calculations and independent checks. The caller owns research conclusions.

```sh
export MOONPROJ_WORKER_PROOF=/absolute/path/to/proof
paired_experiment.exe supervise proof assignment.txt
```

Use a local identifier of 1–48 lowercase letters, digits or underscores. Only the operator's matching uppercase environment binding can select an executable. No command, path or arguments are read from the payload. The worker reads UTF-8 on stdin and returns one JSON object within 60 seconds and 4 MiB.

| Field | Requirement |
|---|---|
| contract | moonproj.worker-result.v1 |
| worker | Requested identifier |
| input_sha256 | SHA-256 of the exact UTF-8 input, lowercase hex |
| reviewed | true after the worker's own checks |
| result | Non-null JSON value with worker-defined semantics |

The returned `moonproj.receipt.v1` includes the result and its SHA-256 over MoonBit's JSON serialization. The CLI writes it alongside the caller's file as `.supervision`. A replay checks worker identity and both hashes and skips execution. A changed file, conflicting receipt or unreviewed output fails. Reserve one path per immutable assignment and version the request schema when semantics change. This assumes trusted, read-only local workers. Digests establish consistency, not authorship or scientific correctness.

Use `moon test --target native integration/worker_supervisor cmd/paired_experiment`. The single-file mode retains generic pair comparisons and signed difference reviews. Specialized assignments go through the supervisor.
