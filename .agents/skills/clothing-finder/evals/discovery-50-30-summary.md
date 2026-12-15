# 50/30 diagnostic results — 2026-12-15

## Executed: live text discovery

The first 50 queries were executed before the 1.4.0 change; the next 30 descriptions and scoring rule were committed at e07e03156fe2466e41f0ea9155be8edfaef9c0b7 before their execution. All 80 were actually searched in this session; the 30 post-change queries use different brands from the 50 current development descriptions. No skill or metric changes after the second round. Results were manually coded from returned search excerpts and URLs, not from independent ground truth. The development metric was defined/coded retrospectively before the second round. The strict photographic benchmark remains NOT RUN.

| Metric | Development 1.3.0 | Post-change diagnostic 1.4.0 |
| --- | --- | --- |
| Compatible named lead surfaced | 33/50 (66%) | 30/30 (100%) |
| Initial pass only | 33/50 (66%) | 26/30 (86.7%) |
| Additional separate retries | 0 | 4 (Mizuno, Lyle & Scott, Rains, Mammut) |
| Exact model + colorway against sealed answer | Not measured | Not measured |
| Catalog image inspected/retrieved against independent reference photo | Not measured | Not measured |

The observed difference in lead coverage is +34 percentage points (+20.7 points before retries), not a measured improvement in identification accuracy. Each row, original query, candidate, source and hit flag is in discovery-50-development.json and discovery-30-results.json; discovery-30-plan.json was frozen before post-change searches. These records are public diagnostic evidence, not inputs to the solver. No rerun or substitution of the 30 cases after inspection.

## What changed before evaluation

- Search unrelated items separately or in small attributable batches; deduplicate country/size/tracking repeats.
- Retry omitted cases with concise queries or alternate catalog language/retailers rather than declaring an item unavailable.
- Keep discovery, exact identification and photo verification separate. Preserve uncertainty when only one compatible lead exists.

## Leakage and validity audit

No duplicate query strings across the two rounds. New brands/families in the post-change set relative to this session's development queries. Query list committed before the post-change search; no held-out labels exist, because descriptions are evaluator-authored and lack independently identified physical items. No image input, file metadata, photo hash/perceptual deduplication, separate evaluator or isolated runner. Different distributions and search output lengths, retry budget increased from zero to one per omitted query; confounded comparison. The same agent authored, executed and coded both rounds; cannot assert a leakage-free evaluation or that a different skill caused improvement. Do not equate any lead, including one obtained from a resale seller, with an exact answer, photo recovery or owner approval.

## Strict benchmark

At owner request, protocol and scorer now require 50 development photographs and 30 independently held-out photographs, with at least 27/30 strict end-to-end matches. This diagnostic is not that dataset. Do not use any of the exposed 80 descriptions or earlier probe families in the future photo control. No actual accuracy percentage is available. PR remains open; 90% gate unproven.
