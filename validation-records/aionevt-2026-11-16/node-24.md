# Recorded CI output — Node 24

Source: https://github.com/prado-x/reactive-banking-harness/actions/runs/43986249841
Tested commit: 2a99249e88883801d1ce3e74de6ce7c8273df1e1
Date: 2026-11-17 UTC (2026-11-16 America/Sao_Paulo)
This is an excerpt from the repository's own automated checks, not an independent professional assessment. It preserves the runtime/inventory, eleven tests and eight-case reproduction output. ANSI display escapes were removed. Setup, upload and cleanup logs are omitted. The full retrieved job log SHA-256 is 6212630f34db49c3ad8a46b82c66bccbc11ad5400b91ae2efe0bb0bab12515f9.

```text
2026-11-17T00:16:30.3493549Z ##[group]Run node --version
2026-11-17T00:16:30.3493968Z node --version
2026-11-17T00:16:30.3494315Z node scripts/verify-manifest.mjs
2026-11-17T00:16:30.4733299Z shell: /usr/bin/bash -e {0}
2026-11-17T00:16:30.4733739Z ##[endgroup]
2026-11-17T00:16:30.4831722Z v24.22.2
2026-11-17T00:16:30.5178825Z {
2026-11-17T00:16:30.5179248Z   "checked": 85,
2026-11-17T00:16:30.5180065Z   "status": "consistent",
2026-11-17T00:16:30.5181160Z   "note": "File consistency, not independent authenticity."
2026-11-17T00:16:30.5181628Z }
2026-11-17T00:16:30.5251845Z ##[group]Run node --test tests/core.test.mjs
2026-11-17T00:16:30.5252188Z node --test tests/core.test.mjs
2026-11-17T00:16:30.5270486Z shell: /usr/bin/bash -e {0}
2026-11-17T00:16:30.5270762Z ##[endgroup]
2026-11-17T00:16:30.9941001Z ✔ atlas: end-to-end synthetic happy path (239.985303ms)
2026-11-17T00:16:31.1378692Z ✔ atlas: injected contract mismatch is detected (144.743674ms)
2026-11-17T00:16:31.2035834Z ✔ atlas: failed prerequisite prevents dependent writes (65.947696ms)
2026-11-17T00:16:31.3792365Z ✔ atlas: replay returns same resource (175.692891ms)
2026-11-17T00:16:31.5167202Z ✔ harbor: end-to-end synthetic happy path (137.696417ms)
2026-11-17T00:16:31.6546660Z ✔ harbor: injected contract mismatch is detected (137.550378ms)
2026-11-17T00:16:31.7191135Z ✔ harbor: failed prerequisite prevents dependent writes (64.301198ms)
2026-11-17T00:16:31.8954814Z ✔ harbor: replay returns same resource (175.28272ms)
2026-11-17T00:16:31.8956168Z ✔ approval binds to exact plan and is mandatory (1.062628ms)
2026-11-17T00:16:31.8957140Z ✔ unknown apps, scenarios and extra execution fields are rejected (0.289189ms)
2026-11-17T00:16:32.0344440Z ✔ report hash covers evidence and HTML escapes supplied text (139.647065ms)
2026-11-17T00:16:32.0429952Z ℹ tests 11
2026-11-17T00:16:32.0430578Z ℹ suites 0
2026-11-17T00:16:32.0430878Z ℹ pass 11
2026-11-17T00:16:32.0431183Z ℹ fail 0
2026-11-17T00:16:32.0431532Z ℹ cancelled 0
2026-11-17T00:16:32.0432332Z ℹ skipped 0
2026-11-17T00:16:32.0432636Z ℹ todo 0
2026-11-17T00:16:32.0433015Z ℹ duration_ms 1480.672333
2026-11-17T00:16:32.0503995Z ##[group]Run node scripts/reproduce.mjs --approve-local
2026-11-17T00:16:32.0504416Z node scripts/reproduce.mjs --approve-local
2026-11-17T00:16:32.0523484Z shell: /usr/bin/bash -e {0}
2026-11-17T00:16:32.0523809Z ##[endgroup]
2026-11-17T00:16:33.1626717Z {
2026-11-17T00:16:33.1627446Z   "accepted": 8,
2026-11-17T00:16:33.1627757Z   "total": 8,
2026-11-17T00:16:33.1628489Z   "coreSha256": "111082a2f54988abe1080780858ae1608a15e8b95672234c4844d0da3c05d2a5",
2026-11-17T00:16:33.1629339Z   "output": "/home/runner/work/reactive-banking-harness/reactive-banking-harness/aionevt-kit-1.0/evidence/2026-11-17T00-16-32-101Z"
2026-11-17T00:16:33.1629971Z }
```
