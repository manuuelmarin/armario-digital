# Single-query diagnostic — v1.4.0 to v1.5.0

| Version | Split | Hits | Coverage | Reformulations |
|---|---|---:|---:|---:|
| 1.4.0 | Development | 27/50 | 54% | 0 |
| 1.5.0 | Validation (new descriptions) | 21/30 | 70% | 0 |
| 1.5.0 | Development (replay) | 36/50 | 72% | 0 |

Total 130 initial queries across three evaluations. The same 50 development descriptions were intentionally reused across versions. The 30 validation descriptions and candidate skill were committed before validation at ca2f0ee942348623aaeeffaad027d3db0aa773a2. No changes to the skill after validation. The 1.5 runs both used batches of five and medium result budgets; the 1.4 baseline used batches of ten and mixed long/medium budgets. Hence the +18 pp development difference is a workflow observation, not an isolated causal estimate of the skill text.

Stop at v1.5.0 because the observed gap is 2 pp, within the prespecified 5 pp similarity tolerance. Neither split meets 90%; similarity does not establish statistical equivalence or high accuracy. The combined 57/80 = 71.25% is descriptive only. No further tuning on these validation cases.

Metric: A returned search result names a commercial product of the supplied brand/category and main color (or compatible color family) plus at least one descriptive feature, with no explicit contradiction in that selected result. Missing details do not count as evidence. This measures a plausible lead only, not exact identity or image retrieval.

Scoring is manual and same-session on returned snippets. No independent product ground truth, real photographs, blinded evaluator, actual image validation or direct-image download verification. New descriptions are not a sealed independent test set. The exact-product/photo benchmark remains NOT RUN; exclude all exposed families from its holdout. The evaluated skill stays frozen; this commit adds results only.

See one-query-v14-development.json, one-query-v15-plan.json and one-query-v15-results.json.
