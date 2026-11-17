# Recorded CI output — Node 26

Source: https://github.com/prado-x/reactive-banking-harness/actions/runs/43986249841
Tested commit: 2a99249e88883801d1ce3e74de6ce7c8273df1e1
Date: 2026-11-17 UTC (2026-11-16 America/Sao_Paulo)
This is an excerpt from the repository's own automated checks, not an independent professional assessment. It preserves the runtime/inventory, eleven tests and eight-case reproduction output. ANSI display escapes were removed. Setup, upload and cleanup logs are omitted. The full retrieved job log SHA-256 is 1bca767219c3dbb142a69dc7093f986473a11306a5e8bbf5f8568817df55944b.

```text
2026-11-17T00:16:20.3835630Z ##[group]Run node --version
2026-11-17T00:16:20.3835860Z node --version
2026-11-17T00:16:20.3836023Z node scripts/verify-manifest.mjs
2026-11-17T00:16:20.3879345Z shell: /usr/bin/bash -e {0}
2026-11-17T00:16:20.3879521Z ##[endgroup]
2026-11-17T00:16:20.3975797Z v26.13.1
2026-11-17T00:16:20.4228949Z {
2026-11-17T00:16:20.4229217Z   "checked": 85,
2026-11-17T00:16:20.4229483Z   "status": "consistent",
2026-11-17T00:16:20.4229893Z   "note": "File consistency, not independent authenticity."
2026-11-17T00:16:20.4230224Z }
2026-11-17T00:16:20.4279496Z ##[group]Run node --test tests/core.test.mjs
2026-11-17T00:16:20.4279700Z node --test tests/core.test.mjs
2026-11-17T00:16:20.4317940Z shell: /usr/bin/bash -e {0}
2026-11-17T00:16:20.4318089Z ##[endgroup]
2026-11-17T00:16:20.6539657Z ✔ atlas: end-to-end synthetic happy path (152.820644ms)
2026-11-17T00:16:20.7923578Z ✔ atlas: injected contract mismatch is detected (138.72773ms)
2026-11-17T00:16:20.8558583Z ✔ atlas: failed prerequisite prevents dependent writes (63.791763ms)
2026-11-17T00:16:21.0277718Z ✔ atlas: replay returns same resource (171.319403ms)
2026-11-17T00:16:21.1625758Z ✔ harbor: end-to-end synthetic happy path (135.571776ms)
2026-11-17T00:16:21.2967801Z ✔ harbor: injected contract mismatch is detected (134.175774ms)
2026-11-17T00:16:21.3587047Z ✔ harbor: failed prerequisite prevents dependent writes (62.044311ms)
2026-11-17T00:16:21.5285303Z ✔ harbor: replay returns same resource (168.724166ms)
2026-11-17T00:16:21.5287456Z ✔ approval binds to exact plan and is mandatory (0.708798ms)
2026-11-17T00:16:21.5288215Z ✔ unknown apps, scenarios and extra execution fields are rejected (0.202896ms)
2026-11-17T00:16:21.6625953Z ✔ report hash covers evidence and HTML escapes supplied text (134.694845ms)
2026-11-17T00:16:21.6722890Z ℹ tests 11
2026-11-17T00:16:21.6723186Z ℹ suites 0
2026-11-17T00:16:21.6723390Z ℹ pass 11
2026-11-17T00:16:21.6723573Z ℹ fail 0
2026-11-17T00:16:21.6723764Z ℹ cancelled 0
2026-11-17T00:16:21.6723969Z ℹ skipped 0
2026-11-17T00:16:21.6724156Z ℹ todo 0
2026-11-17T00:16:21.6724382Z ℹ duration_ms 1216.438656
2026-11-17T00:16:21.6780730Z ##[group]Run node scripts/reproduce.mjs --approve-local
2026-11-17T00:16:21.6780977Z node scripts/reproduce.mjs --approve-local
2026-11-17T00:16:21.6822522Z shell: /usr/bin/bash -e {0}
2026-11-17T00:16:21.6822666Z ##[endgroup]
2026-11-17T00:16:22.7422529Z {
2026-11-17T00:16:22.7423046Z   "accepted": 8,
2026-11-17T00:16:22.7423263Z   "total": 8,
2026-11-17T00:16:22.7423652Z   "coreSha256": "111082a2f54988abe1080780858ae1608a15e8b95672234c4844d0da3c05d2a5",
2026-11-17T00:16:22.7424393Z   "output": "/home/runner/work/reactive-banking-harness/reactive-banking-harness/aionevt-kit-1.0/evidence/2026-11-17T00-16-21-718Z"
2026-11-17T00:16:22.7424875Z }
```
