---
finder: findings
slice: slice.legal-activity-legal-intake-change-deal-team
status: done
---

# Hard parts found by reading: findings

Read: prd-work/findings/part-4-requests.md, prd-work/findings/before-2026-11-15.md and prd-work/findings/closed/part-4-requests.md, every line about the deal team, Change Deal Team, the assignee and assigneeName.

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | Removing the assignee makes more than one update, and the multi-update save was never proven on orbit; v29 now makes three (deal team, assignee, assigneeName) | the assignee's row moved from Update Field to this run, so the Deal Team tab now takes this path every time | findings:before-2026-11-15.md "removing the assignee is unverified" |
| findings.2 | A server caller test was known to need proof that the composer's callers still pass; with v29 they do not pass for a legal writer who is neither the assignee nor on the deal team | v29 is that caller test, and the composer's step and the Word-tag prompt were not changed with it | findings:before-2026-11-15.md "the composer's callers still pass" |
| findings.3 | A person taken off the deal team keeps the request today, so the removal the PM says takes the request away does not | the new remove gate is the only way to take somebody off, and its promised effect is not built | findings:part-4-requests.md "keeps the request today" |
| findings.4 | The Unassigned filter and the Assigned to choices are worked out from assigneeName; earlier versions cleared only the assignee id, so requests unassigned before v29 carry a name with no id and fall outside both | v29 now clears assigneeName too, but only on new removals; old rows stay wrong | findings:part-4-requests.md "yet it counts under Unassigned" · findings:part-4-requests.md "Assigned to choice now also needs a name" |
| findings.5 | Two adds of one person at once: the second is refused as already on the team; the Word-tag prompt and the composer read that as done, the Deal Team tab shows it as a failure | adding is now open to every deal-team member, so two people adding the same person is more likely | findings:before-2026-11-15.md "Two lawyers adding the same person at once" |
| findings.6 | A person taken off the deal team is not listed again as a Word tag off the team until the file is read again | removals now come only from the assignee or a legal requester, and the Word tag list will not show the change until the next read | findings:before-2026-11-15.md "removed from the deal team after the read" |
| findings.7 | The title a deal-team entry should carry has no source since member rows stopped being read, so every entry is added with an empty title | r.records-the-person-their-title-and-side is one of this slice's four gap rows and cannot be built without a new answer | findings:before-2026-11-15.md "stopped every read of member rows" |
| findings.8 | The Remove and Add tooltips on screen are the developers' words; the finding says the words are the PM's to approve | t.remove is one of this slice's gap rows, and it shipped before the words were approved | findings:part-4-requests.md "the words are the PM's to approve" |
| findings.9 | The VIEW fix (the lookup by query) answers only id, name and username, so the run has no email for the person removed and the requester-by-email guard cannot match | the VIEW refusal is a seed gap of this slice; its fix is what leaves the email out | findings:before-2026-11-15.md "fails for a user without VIEW" |
