# gap-confirmer-lb-838 notes

Book work (not code gaps):
- screens/part-4-requests.md still lists screen.intake-list.row-mark-completed as a live control, while feat.intake-list.scope.row-actions says it went on 2026-11-14. PR #632 swept the feature row and not the screen row.
- screen.request-page.more-mark-completed is still a live, built row (source pm:request-2026-10-28). PR #632 does not name it. Whether the request page's ⋯ Mark as Completed stays now that a signed request moves itself is not asked: an open PM question, not a code gap.
- The saved signing automation (v18 in this worktree) still holds the S-30 branch; LB-838 says the tenant already moves the status. The export is owed.
