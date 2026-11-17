# AIOneVT Reusable Validation Kit 1.0

A small, inspectable demonstration of how to prepare a synthetic financial workflow, run its dependencies, verify explicit outcomes, and hand the procedure to another engineer.

The kit contains **two fictional API contracts and eight scenarios**. The same engine runs Atlas Lending and Harbor Accounts, records HTTP traces and assertions, and produces JSON and HTML evidence. It runs locally, without cloud services, paid AI, API keys, bank access, or downloaded application dependencies.

**Status:** synthetic demonstration; engine **0.1.0**; public packaging edition **1**. Publishing source makes review possible. It does not establish independent validation, external adoption, production readiness, or commercial demand.

## The problem this demonstrates

A test journey often needs valid setup data and completed prerequisites before its result can be checked. Running requests without recording those dependencies can make a failed preparation look like an application defect—or allow an incorrect association to go unnoticed.

This kit makes a limited procedure visible: create a synthetic person and consent, wait for both prerequisites, create a simulated application or account, fetch it, and compare the result with known expectations. Negative cases deliberately introduce a wrong-person association or a failed dependency. A replay case checks behavior explicitly supplied by the mock.

It is not a loan calculator, underwriting system, vulnerability scanner, or bank integration.

## Start locally

Install Node.js from [the official Node.js site](https://nodejs.org/en/download). Use Node.js **24.x or 26.x** for this public edition; the CI workflow checks both lines. Check the current workflow result before relying on its status.

The archived successful internal summary records **v24.22.1**. Earlier package prose and `engines` specified 26.x; that was inconsistent with the recorded run. This edition corrects the documentation without rewriting the recorded runtime. Other Node versions and operating systems are not claimed as tested.

Clone the repository, or download its source ZIP and open the kit folder:

```sh
git clone https://github.com/prado-x/reactive-banking-harness.git
cd reactive-banking-harness/aionevt-kit-1.0
node --version
node scripts/verify-manifest.mjs
node src/cli.mjs catalog
node src/cli.mjs plan --file scenarios/atlas-happy.json
```

Read `catalog.json`, the scenario files, and the plan output. Then authorize the eight local simulations:

```sh
node scripts/reproduce.mjs --approve-local
node --test tests/core.test.mjs
```

No `npm install` is required. The package has no third-party runtime dependencies. Git/Node installation and source download may need internet; the exercise itself only calls local mock HTTP servers on **127.0.0.1**, with automatically assigned ports. It does not use the optional AI runtime from the separate Studio.

The explicit flag authorizes the catalog-based local exercise. Approval metadata is checked against a plan hash; it is not user authentication, an electronic signature, or enterprise access control. The `plan` preview and later `run` generate separate plan instances from the selected template.

## Read the result correctly

The reproduction command prints `accepted`, `total`, the engine hash, and the output folder. A completed reference reproduction has **8 accepted cases out of 8**, not eight successful financial transactions.

Open the new timestamped folder under `evidence/`:

- `summary.json`: expected/actual status and acceptance checks for each case.
- `<case>-plan.json`: steps, input, synthetic contract, expected behavior, and plan hash.
- `<case>-run.json`: approval metadata, HTTP traces, assertions, findings, timings, and evidence hash.
- `<case>-report.html`: human-readable report; the bundled batch script generates Portuguese reports.
- `LEIA_RESULTADOS.md`: compact interpretation of the batch.

| Scenario file | Expected run status | Required observation |
|---|---|---|
| `atlas-happy.json` | `passed` | Active consent, correct person, preserved consent reference, and final `ready` status; all four assertions pass. |
| `atlas-contract.json` | `failed` | The injected wrong-person association is detected by the person-link assertion. |
| `atlas-dependency.json` | `blocked` | Consent returns HTTP 503 and no dependent `journey` call is executed. |
| `atlas-duplicate.json` | `passed` | Repeating the request with the same key returns the same resource ID. |
| `harbor-happy.json` | `passed` | The same four checks pass under Harbor's contract. |
| `harbor-contract.json` | `failed` | The incorrect `memberRef` is detected. |
| `harbor-dependency.json` | `blocked` | HTTP 503 is recorded and the account-creation step is not executed. |
| `harbor-duplicate.json` | `passed` | Repeating the request returns the same account ID under the mock's replay rule. |

Every case also checks expected status and consistency of its evidence hash. Four scenario types are exercised across two contracts; this is not eight unrelated classes of banking risk.

For the mismatch case, the mock accepts creation with an injected wrong association; the executor detects it on the subsequent GET. Do not describe this as prevention of the original write.

The batch exits **0** when all case acceptance checks pass and **2** when at least one check does not pass. Missing authorization exits **1**; other exceptions also cause a nonzero exit.

A single negative scenario deliberately produces a nonzero CLI exit even when its detection behavior is correct:

```sh
node src/cli.mjs run --file scenarios/atlas-contract.json --approve --out reports
```

This single-run command also writes `data/runs/`. Review expected status, traces and assertions instead of treating every nonzero result as a defect in the detector.

## Verify evidence and provenance

For a generated run file, replace the example path with the actual file:

```sh
node src/cli.mjs verify reports/YOUR-RUN-ID.json
```

A hash confirms consistency with the included digest. Someone able to modify both data and digest can recompute it; these are not tamper-proof records or independent signatures.

The published engine retains SHA-256:

```text
111082a2f54988abe1080780858ae1608a15e8b95672234c4844d0da3c05d2a5
```

`PROVENANCE.md` distinguishes the original private archive from this public packaging edition. `MANIFEST.json` inventories the files in this edition, excluding itself; `scripts/verify-manifest.mjs` checks their bytes and hashes. Generated output is not part of that fixed inventory. Record the Git commit, Node version, command, and output when reproducing results.

Two historical internal attempts remain distinguishable in `evidence/INDEX.json`: an initial **0/8** run affected by local connection restrictions and a later **8/8** run. Published summaries remove a person's name from explanatory metadata only; underlying plan/run records and measured outcomes are preserved. The core-test note records **11/11** internal tests and is identified as a developer record. Fresh CI output, if successful, is automated repository validation—not a third-party professional assessment.

## What is reusable, and what needs development?

| Shared procedure | Current boundary |
|---|---|
| Input validation, template planning, hash-bound approval checks | Only the two catalog applications and four scenario types are accepted. |
| Prerequisite handling and expected-result checks | The execution flow is fixed; it is not a general workflow/DAG engine. |
| Trace, assertion, findings and report format | Local files have no enterprise retention, identity or immutable storage service. |
| CLI, scenario catalog and training exercise | These support local reproduction, not automatic integration with arbitrary APIs. |

Atlas uses `/customers`, `/consents`, `/applications` and `customerId`. Harbor uses `/members`, `/permissions`, `/accounts` and `memberRef`. Their mappings are currently implemented inside `src/core.mjs` and `src/mock.mjs`; there is no plug-in adapter loader. Selecting Harbor reuses an already implemented mapping. Adding a new application name to JSON is rejected.

For a new authorized environment:

1. Agree on the system owner, test environment, permitted operations and synthetic data.
2. Write the API contract, dependencies, expected outcomes and fault cases from authorized specifications.
3. Implement and review a separate adapter boundary and the required input/contract changes; do not repurpose a mock as a production connector.
4. Build an expected-result reference that is not merely copied from the implementation under test.
5. Define credential handling, access control, redaction, retention and deletion before connecting.
6. Test representative success and failure paths, then have the receiving engineer repeat and explain them.
7. Record changes, assistance required, version and remaining limitations.

`templates/adaptation-spec.json` is a design worksheet, not an executable connector. Use independently written code and synthetic examples. Never copy employer or client implementations, internal documents, secrets or data.

## Transfer exercise

Have a reviewer run Atlas, locate the person-link failure and the blocked dependency, then run Harbor and explain the changed paths and identifier. Ask them to distinguish elapsed time from summed call durations and identify what would require development for a third API.

Use `templates/REVIEW_RECORD_EN.md` to record what was actually read or run, assistance received, failures, and disagreement. Do not pre-fill a favorable conclusion. A completed author run does not show that an outside team has completed this exercise.

## Repository contents

| Path | Purpose |
|---|---|
| `README.md`, `README_PT.md` | Reproduction and scope, in English and Portuguese. |
| `LICENSE`, `PROVENANCE.md`, `MANIFEST.json` | Rights, packaging history and file integrity. |
| `package.json`, `catalog.json` | Runtime information, commands and eight-case catalog. |
| `src/core.mjs`, `src/mock.mjs`, `src/cli.mjs`, `src/store.mjs` | Shared engine, mock HTTP servers, CLI and local storage. |
| `public/i18n.js` | Report text used by the engine. |
| `scenarios/` | Eight synthetic input files. |
| `scripts/reproduce.mjs`, `scripts/verify-manifest.mjs` | Batch reproduction and byte-level inventory checks. |
| `tests/core.test.mjs` | Eleven packaged core tests. |
| `docs/`, `templates/` | Transfer instructions, limitations and blank adaptation/review worksheets. |
| `evidence/` | Clearly labeled internal reference results and newly generated local results. |
| Repository-level `.github/workflows/aionevt-kit.yml` | Automated checks for this folder. |

Keep code, inputs, acceptance rules, instructions, license and inspectable reference outputs together. A README alone is not a runnable release.

## Publication boundary

Publish only owned generic code, fictional contracts, synthetic scenarios, technical documentation, blank templates, and inspected synthetic execution records.

Never publish bank/employer code or components; internal architecture documents or screenshots; real customer or employee data; production configurations; credentials, tokens or private keys; internal addresses; third-party confidential material; personal immigration documents; or a reviewer's identity/contact information without permission. Check generated files and Git history as well as current source. A `.gitignore` is not a confidentiality review.

The MIT license applies to the owned files in this kit directory. It does not grant rights over bank/client materials or unrelated files in the parent repository.

## Limitations and troubleshooting

- The cases do not test authorization, tenant isolation, concurrent access safety, complete schemas, credit calculations, disaster recovery, throughput, regulatory compliance, or production security.
- Replay behavior is implemented by the mock; the kit does not make an external API idempotent.
- The free-text request is context only and does not generate new operations.
- Timings contain artificial mock delays. Concurrent request durations must not be added and called elapsed journey time.
- If local sockets are blocked, obtain permission for a permitted local development environment. Do not disable organizational security controls or relabel connection failures as passing cases.
- If a status or hash differs, preserve the output and investigate runtime, modified files, and local network restrictions.
- For incident/security reports, provide a minimal synthetic reproduction. Do not upload secrets or institutional data.

No government endorsement, unique invention, commercial deployment, prevented historical incident or consumer-loss reduction is claimed.
