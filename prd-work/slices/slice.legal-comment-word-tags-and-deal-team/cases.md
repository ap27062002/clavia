---
id: cases.legal-comment-word-tags-and-deal-team
kind: cases
slice: slice.legal-comment-word-tags-and-deal-team
change: chg.2026-11-14.word-tags-and-deal-team
status: draft
---

# Cases: slice.legal-comment-word-tags-and-deal-team

## 1. What changes
A Word tag of an app user off the request's deal team is listed on the thread for legal (`word.mentionsOutside`), and legal is asked there to add them. A Word mention keeps the words Word shows for it.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-comment.sync-comment | legal-comment | domain | Word Comments works out and stores the list | yes |
| legal-activity.legal-intake-change-deal-team | legal-request | change | Add to deal team calls it, unchanged | yes |

## 3. Ripple rows
| id | link | answer | reason |
|---|---|---|---|
| ripple.request-deal-team | legal-comment.l.request | keep | adding the person changes the request's deal team through Change Deal Team, as the Deal Team tab does; the thread is unchanged |
| ripple.removed-from-deal-team-later | legal-comment.l.request | keep | someone removed from the deal team after a tag is listed again on the next read of the file, and the app asks again at once (the check runs against the deal team as it is now) |

## 4. Part-way rows
| id | who | answer | reason |
|---|---|---|---|
| partway.threads-stored-before | threads read before this change | keep | they gain the list on the next read of their file; until then no prompt shows for them |
| partway.dismissed-then-added | a reader who dismissed, then the person is added | n/a | the person is on the team, so no prompt is due |

## 5. Step kind rows
None: no list of kinds changes.

## 6. History rows
| id | answer | reason |
|---|---|---|
| history.add-from-prompt | keep | the add writes the same history line Change Deal Team writes from the Deal Team tab; the prompt writes nothing of its own |
| history.dismiss | n/a | Dismiss writes nothing (kept in the browser) |

## 7. Other rows
| id | row kind | answer | reason | question | door |
|---|---|---|---|---|---|
| case.store-or-drop | other | keep (stored) | the tag is kept; the person cannot read until added | q.legal-comment-word-tag-off-the-team-stored | one-way |
| case.dismiss | other | hide for this reader | the mention stays | q.legal-comment-word-tag-dismiss | one-way |
| case.who-sees | other | all of legal, nobody else | gated read strips the list for others | q.legal-comment-word-tag-who-is-asked | one-way |
| case.grants-request | other | the whole request | same add as the Deal Team tab | q.legal-comment-word-tag-add-grants-the-request | one-way |
| case.tell-the-person | other | not built | scoped only | q.legal-comment-word-tag-tell-the-person | one-way |
| case.two-at-once | same-time | keep | two lawyers press Add together: Change Deal Team adds once; the second sees the prompt gone after the read again | none | two-way |
| case.add-fails | step fails | keep | a failed add says who and why, anyone added before stays added, the prompt stays | none | two-way |
| case.deleted-user | gone | n/a | a deleted user is never matched (PR 605), so never listed | none | two-way |

## 8. Questions
See questions.md.
