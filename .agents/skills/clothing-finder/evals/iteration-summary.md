# Iteration summary (v1.6–v1.8)

| Version | Development lead coverage | New-description lead coverage | Notes |
|---|---:|---:|---|
| v1.5.0 | 36/50 (72%) | 21/30 (70%) | Prior run |
| v1.6.0 | 7/10 (70%) | — | Exposed targeted pilot; generalization cleanup |
| v1.7.0 | 40/50 (80%) | 21/30 (70%) | Frozen plan, pooled queries |
| v1.8.0 | 9/10 (90%) | 28/30 (93.3%) | Individual result delivery; exposed dev sample, fresh descriptions |

## Decision
Stop iterating at v1.8.0 for now: the fresh-description lead proxy exceeded 90%, with no hardcoded brand exceptions or search retries. The development result is only a 10-case transport ablation, so the original requirement of both full 50-case development and 30-case validation >=90% has **not** been demonstrated. The 3.3 pp difference is descriptive, not a reliable generalization gap. Exact garment identification and original-photo verification remain unmeasured; the strict labeled benchmark is NOT RUN. The results are same-session manual diagnostics, not a blinded external evaluation. A larger independent delivery budget can explain the change; the skill effect is not isolated.

## Anti-overfit controls
- Freeze queries before each scored round; retain failures, no replacements, no query reformulations.
- Keep retrieval rules generic and independent of brands or fixed batch-size constants.
- Exclude all exposed cases/families from a future sealed, labeled benchmark; family disjointness cannot be proven from synthetic descriptions alone.
- Do not use the reported coverage as evidence of exact-model or original-image accuracy.

## Evidence
- v16-pilot.json, generalization-v16.md
- v17-plan.json, v17-results.json
- independent-query-pilot-results.json
- v18-plan.json, v18-results.json
- benchmark-protocol.md

No v1.9 or v1.10 changes made merely to optimize the proxy. The next meaningful test is a full 50/30 labeled run with equal budgets and independent scoring.
