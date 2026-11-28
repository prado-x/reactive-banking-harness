# AIOneVT Reusable Validation Kit 1.0

AIOneVT demonstrates how to validate a multi-step API workflow and give another engineer enough evidence to reproduce the result. Its two fictional financial API contracts show how to check prerequisites, detect an incorrect association, and verify explicitly modeled replay behavior.

**Use it to explore** automated integration tests, dependency-aware validation, and evidence handoff. The public kit runs against local mocks and needs no cloud account, credentials, AI service, or npm install.

## Run the demonstration

With Node.js 24 or 26, clone this repository and run:

```sh
cd aionevt-kit-1.0
node scripts/verify-manifest.mjs
node --test tests/core.test.mjs
node scripts/reproduce.mjs --approve-local
```

```mermaid
flowchart LR
  Scenario["Scenario and expectations"] --> Plan["Validation plan"]
  Plan --> Runner["Local runner"]
  Runner --> Mocks["Fictional HTTP APIs"]
  Runner --> Evidence["Assertions and evidence"]
```

The runner writes JSON traces and HTML reports to a timestamped directory under `aionevt-kit-1.0/evidence/`. An accepted negative scenario means the runner observed the expected mismatch or block. The kit models a limited synthetic workflow and documents its assumptions and limits.

- [Versioned kit and full quickstart](aionevt-kit-1.0/README.md)
- [Portuguese documentation](aionevt-kit-1.0/README_PT.md)
- [Provenance](aionevt-kit-1.0/PROVENANCE.md)
- [MIT license for the kit](aionevt-kit-1.0/LICENSE)
