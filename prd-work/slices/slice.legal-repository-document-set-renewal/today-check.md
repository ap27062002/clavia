---
slice: slice.legal-repository-document-set-renewal
kind: today-check
checker: today-checker-LB-752
made_at: 2026-11-14T00:00:00Z
status: done
---

# Today check: Legal users can set a Repository document's renewal to Auto or Manual

Sample: t.02, t.03 (2 of 3 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | `statusOf`/`endDayOf` closures both read `d.autoRenewalEndedOn` (statusOf via isExpired, endDayOf directly: "if (off != null) return off"), so the status and the retention clock both follow the marker `'renewal'` sets or clears |
| t.03 | yes | yes | yes | `RepositoryDocumentPage.tsx` read in full: no Renewal row |
