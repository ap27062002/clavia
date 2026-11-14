---
finder: book
slice: slice.legal-repository-document-set-renewal
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | A plain build could treat the Renewal change's own confirm/erase-warning text (`legal-repository-document.set-renewal.t.erase-warning`) as a path it must make reachable through the Renewal dropdown, and spend build or test effort wiring a renewal-specific trigger for it. | The action's own "What it does" text already hedges this: "Switching an auto-renewing agreement to Manual or None starts its 7 years that day ..., so it never makes a document due at once; if another Renewal change ever does, the save first warns ...". The hedge ("if ... ever does") signals the book itself is not sure this path fires for Renewal, only that the shared Update gate must still be wired generically. | legal-repository-document.set-renewal.md "so it never makes a document due at once"; legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day |
| book.2 | A plain build could re-litigate the same-time edit case (two Legal users saving the Renewal and the End date, or two Renewal edits, at once) and the deleted-document case as open risks of this ticket. | Both are already decided on this exact action's own page, pointing at rules decided for the thing as a whole, not reopened by this change. | legal-repository-document.set-renewal.k.same-time -> legal-repository-document.r.two-people-change-one-document; legal-repository-document.set-renewal.k.deleted-link -> legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends |
| book.3 | A plain build could treat `autoRenewalEndedOn` as owned only by the End date action (since the sibling slice `slice.legal-repository-document-set-end-date` built and proved its own write of that field) and skip checking that the Renewal UI change does not disturb the End date op's write of the same field, or vice versa. | `today.md` section 5 (f.01) already flags this as a shared-field hidden link: "both cases can set or clear `autoRenewalEndedOn`"; the two actions are built by different tickets (LB-750/751 vs LB-752), so a build of one in isolation could regress the other's already-proved behaviour on the same field. | slice.legal-repository-document-set-renewal/today.md f.01; legal-repository-document.set-renewal.r.a-picked-renewal-is-saved |

