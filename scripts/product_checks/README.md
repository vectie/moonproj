# Product and migration checks

Run these commands from the repository root. The catalog verifier compares the
twenty packaged definitions, founder directions, original nine enrollments,
Library receipts, exact DOCX files, text sidecars, and all resource paths.
Add --source-workspace with an authorized source root to verify original
receipts. The test command runs twenty copied-resource cases in a private
temporary directory. These operations use unzip for full DOCX CRC validation.

    moon run --target native scripts/product_checks -- verify
    moon run --target native scripts/product_checks -- test
    moon run --target native scripts/product_checks -- generate --evidence DOSSIER --requirements CSV --output DESTINATION

Generation is a separate 26-product, 447-requirement portfolio snapshot.
It preserves the supplied role descriptions and evidence labels. Only provide
reviewed Library exports. Use a new destination and review the result before
publishing a replacement.

## Gateway

    moon run --target native scripts/product_checks -- gateway --binary GATEWAY --catalog config/moonsuite-engineering.json --documents resources/product-documents --output RESULT.json

The verifier creates a private desktop layout, launches the selected binary
on loopback with synthetic identities, and leaves upstream services offline.
An unrelated Origin exercises the no-session and tampered-session refusals.
The positive session comes from the actual desktop page. zip and unzip are
required to exercise an ordinary DOCX edit. The process log is stored beside
the result. For a pre-registry binary use --baseline to require an expected
refusal. The optional --launcher scripts/moonproj_desktop_service.sh variant
requires both desktop ports free and uses a private failing company stub.

## ERP coverage

    moon run --target native scripts/erp_ui_parity_matrix.mbtx -- ROUTER ROUTES_DIR TARGET_FRONTEND REPORT.json --markdown-output REPORT.md

The report inventories actual routes and handler declarations. The reviewed
endpoint rules classify each action. The report always leaves cutover disabled.

See ../native_tool_inventory.tsv for the SHA-256 digest of each former source
and its native entry point. Historical references in audit documents describe
the inputs used at that time. Seventy wrappers already had matching names.
Identical cohort verifiers were previously consolidated into the SQLite and
PostgreSQL exact parity commands. Historical development gateway and service
smoke programs have been superseded by separate scoped smoke scripts. The table
names representative entry points, without asserting that the historical
monolithic smoke programs and the scoped tests have identical coverage.
