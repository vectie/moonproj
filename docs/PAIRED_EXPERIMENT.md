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

## Market measurements

`moonproj.market-interaction.v1` accepts a ticket and rows of positive finite numbers. Each row is the first half-hour's open, high, low, close and volume followed by the 10:30, 13:30 and 14:30 prices, previous close and previous last-hour open. Supply exactly 21 context sessions followed by 64 or 128 observations. The three later prices are outcome-only. MoonTown verifies the calendar and archive before dispatch.

Use `a`, `b`, binary states `x`, `y`, `exit` (1330 or 1430 as strings), and `metric` (win above 10 bp, loss below 10 bp, stress above 20 bp). Baseline flags are up, big, body, gap, hot, wide, upper, trend, late and high. For baseline use an empty formula and zero lookback and percentile. For `a=new`, pass four symbols in `formula` for A/B − C/D. Allowed inputs are O,H,L,C,V and their prior-session counterparts PO,PH,PL,PC,PV plus D and T for previous close and previous last-hour open. Each ratio must have like units. Compare strictly above the nearest-rank percentile (25–75) on the preceding 5–20 sessions, excluding today.

The worker returns `moonproj.market-result.v1` with the same ticket, raw A mask, counts and hits (00,01,10,11 by state satisfaction) and reviewed=true. A reverse scan independently checks the rolling rank by counting smaller values and each cell by membership. Both passes share the field and event definitions. The parent independently checks flags and counts against the original sessions. Only the parent applies discovery gates. Method regression still uses the separate delta contract.

## Release and depth checks

`moonproj.release-interaction.v1` uses the same market rows, flags, metrics and receipt as the market worker. Set a=new, formula=[], lookback=percentile=0. Supply a `window` with strictly increasing `cutoffs` (64 or 128 sessions at 10:00 UTC+8), nondecreasing `published` (whole-minute Unix seconds), `days` (1–14) and `minimum` (1–3). Distinct releases in one minute count separately. No release later than the last cutoff minus 60 seconds is accepted. A is true when at least minimum documents satisfy

```text
cutoff - days * 86400 < published <= cutoff - 60
```

The evaluator advances two pointers. A reverse pass scans the submitted times directly and checks mask and outcome cells. The caller independently binds each release to a source, verifies the calendar and checks the returned cells. Only the caller can issue discovery credit.

`moonproj.depth.v1` accepts a ticket, 4–240 ascending observations for one symbol, expiry and day, binary bid_heavy and put_heavy, forecast +1 or −1 and horizon 1 or 2. Each sample includes symbol, month, available, options_at, book_at, buy, sell, call, put, bid and ask. Buy and sell are summed five-level sizes. Call and put are cumulative nearest standard volumes. Availability and quote times are epoch seconds. Skip intervals without a strictly later entry quote and mark or with excessive quote gaps. Count strictly directional midpoint changes from entry to mark. Check again by enumerating cells. The `moonproj.depth-result.v1` receipt separates four counts, hits and coverage of bid-share increases crossed with put versus call volume increments. This last diagnostic has no hit or return calculation. No depth output contributes to credit or loss.
