# MoonProj browser and portfolio modules

Edit the MoonBit packages in this directory. Each module declares ESM imports
and public names in module.json. The output paths in modules.json preserve
the browser, Node and test entry points.

```sh
moon run scripts/build_platform.mbtx --target native
moon run scripts/build_platform.mbtx --target native -- --check
moon test --target js browser/host
node --test --test-concurrency=1 frontend/opc_public/*.test.mjs frontend/opc_tests/*.test.mjs scripts/*.test.mjs
```

The linker keeps module namespaces, dynamic import paths, import.meta and
host exception propagation at the ESM boundary. The browser build invokes
it automatically. Tests use local synthetic services and temporary files.
The MySQL metadata command is separate and requires ERP server packages.
The portfolio host still requires explicit native configuration and approved
execution inputs to run jobs. Building the modules does not start it.

Keep the exact response digests, error ordering, cancellation behavior and
read-only preview boundary when changing a package. In particular the
deliverable panel must record an error before clearing the busy state and
redrawing the form. The paired HTML accessor in the test host must preserve
both the reader and writer. The synthetic capability health checks compare
ISO text chronologically using lexicographic order.
