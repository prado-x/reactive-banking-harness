# Recorded internal core tests

Developer record dated 2026-11-16: `node --test tests/core.test.mjs` was reported to pass 11 tests, with 0 failures, when local communication was permitted.

The test file contains eight application/scenario combinations, one approval/plan check, one input-rejection test, and one evidence-hash/HTML-escaping test. This note is not a raw TAP log, independent reviewer execution, or production validation. Consult fresh CI output or rerun the command for a new execution record.

The successful historical scenario summary records Node v24.22.1. The original documentation's claim that the recorded verification used Node 26 was inconsistent with that metadata.
