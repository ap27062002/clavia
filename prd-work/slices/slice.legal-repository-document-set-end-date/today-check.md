---
slice: slice.legal-repository-document-set-end-date
kind: today-check
checker: today-checker-LB-750
made_at: 2026-11-14T00:00:00Z
status: done
---

# Today check: Legal users can change or clear a Repository document's end date

Sample: t.02, t.04 (2 of 4 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | the `unset('autoRenewalEndedOn')` line in `case 'endDate':` runs unconditionally once `day(d.autoRenewalEndedOn) != null`, with no further condition — so every End date change, not only one that un-expires it, clears the old clock basis |
| t.04 | yes | yes | yes | `RepositoryDocumentPage.tsx` read in full: no End date row |
