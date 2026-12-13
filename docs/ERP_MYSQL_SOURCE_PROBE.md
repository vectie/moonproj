# ERP MySQL Source Probe

Recorded: 2026-07-13  
Status: configured source discovered; listener unavailable

`../erp/erp_new/server/.env` contains the ERP's MySQL connection configuration.
The MoonBit source in `browser/erp_mysql_inventory` generates the read-only
Node command `scripts/erp_mysql_inventory.mjs`. The ERP server supplies its
existing dotenv and mysql2 packages. The probe requests only these fields.

- table names;
- row counts;
- primary-key columns.

It never selects business row payloads and never prints credentials, hostnames,
database names, or secrets. The probe uses a two-connection limit and a
10-second connect timeout.

The sandboxed probe was denied by the local network policy. An approved
read-only retry reached the configured endpoint but returned `ECONNREFUSED`.
No live MySQL inventory was produced. The 26-table SQLite snapshot and the
credential-free export contract therefore remain the authoritative migration
inputs until the ERP database listener is provisioned or a complete redacted
MySQL/JSON export is supplied.
