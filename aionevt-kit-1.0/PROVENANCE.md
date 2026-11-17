# Public packaging provenance

This directory is public packaging edition 1 of AIOneVT Kit 1.0, engine 0.1.0. The original private archive remains a separate historical artifact.

Original archive: AIOneVT_Kit_Reutilizavel_1.0.zip
Original archive SHA-256: bde5b371735cb23a03114204fe24d2a3e6e4e230ebd756c12211101be329f33e
Original engine SHA-256: 111082a2f54988abe1080780858ae1608a15e8b95672234c4844d0da3c05d2a5

During publication preparation, all 79 archive entries were decoded with ZIP CRC checks; all 78 entries in the original manifest matched their stated byte lengths and SHA-256 values. That inspection checks packaged bytes. It is not another execution of the scenarios.

Unchanged behavioral files: src/core.mjs, src/mock.mjs, src/cli.mjs, src/store.mjs, public/i18n.js, tests/core.test.mjs, catalog.json, and the eight scenario inputs. The historical *-plan.json, *-run.json and HTML reports retain their original contents.

Packaging changes:
- New English README and concise Portuguese instructions.
- Runtime documentation corrected: the successful historical summary says v24.22.1; original prose/engines specified 26.x.
- Public-edition engines identify 24.x and 26.x; consult CI results for new runtime checks.
- MIT license selected by the owner; former proposed private-distribution text replaced.
- One person's name removed from summary scope and narrative notes; outcomes, timestamps, trace files and checks are not rewritten.
- The reproduction script's summary-scope wording changed only; execution and acceptance logic are unchanged.
- Blank review worksheet, inventory verifier, ignore/line-ending settings, and repository CI added.
- MANIFEST.json regenerated for this edition. It must not be represented as the original 78-entry inventory.

Historical records:
- 2026-11-16T08-50-05-392Z: 0/8 accepted; local connection restriction.
- 2026-11-16T08-50-36-686Z: 8/8 accepted; recorded runtime v24.22.1.
- evidence/CORE_TESTS.md: developer-authored record of 11/11 core tests; not raw TAP output.

Public repository timestamps and CI results postdate the original preparation. No outside user's reproduction or adoption is claimed. Publication is a distribution milestone, not evidence of market demand or institutional endorsement.
