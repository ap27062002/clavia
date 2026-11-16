---
slice: slice.legal-email-mark-sent-activity-to
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-lb630
made_at: 2026-11-16T00:00:00Z
status: draft
slice_kind: bug
---

# Today: the Activity tab's "emailed" line drops who it went to

The code was read on origin/main (app/src/clavia/intake/activityLine.ts, app/src/clavia/intake/RequestPage.tsx,
app/src/data/intakeRecords.ts) and the export of Legal Email | Check
(backend/entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json). No automation changes.

## 1. The ask
> Atlas LB-630, "Outlook | Flow Change" (QA): after an Email with Outlook draft is sent, the
> Activity tab shows only "emailed", with no recipient.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed.activity-drops-recipient | rule-differs | legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed | Check stores "emailed v1 of Mutual NDA to Apoorva Ankit"; the Activity tab draws only "emailed" and the version chip |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed | part-4-requests/legal-email/mark-sent.md | changes | "one activity line per attachment naming the document, its version and the recipient"; the text is kept, the screen must draw the recipient | t.01, t.02, t.03 |
| legal-email.mark-sent.x.sending-from-outlook-writes-the-line | part-4-requests/legal-email/mark-sent.md | reads | its line reads "You emailed v3 of Mutual NDA to Omar Haddad", tagged "on v3" | t.01, t.03 |
| legal-email.mark-sent | part-4-requests/legal-email/mark-sent.md | reads | the action whose line this is | t.01 |
| legal-email.mark-sent.k.outside | part-4-requests/legal-email/mark-sent.md | not touched | n/a: Outlook starts it; nothing here changes | n/a: not changed |
| legal-email.mark-sent~legal-email.l.request | part-4-requests/legal-email/mark-sent.md | not touched | n/a: the request's own row is not written | n/a: not changed |
| legal-email | part-4-requests/legal-email/00-about.md | not touched | n/a: no stored field changes | n/a: not changed |
| legal-email.f.status | part-4-requests/legal-email/00-about.md | not touched | n/a: the status write is unchanged | n/a: not changed |
| legal-email.f.external-id | part-4-requests/legal-email/00-about.md | not touched | n/a: unchanged | n/a: not changed |
| legal-email.s.sent | part-4-requests/legal-email/00-about.md | not touched | n/a: unchanged | n/a: not changed |
| dec.2026-11-01.email-with-outlook-is-the-spec | decisions | reads | the decision the rule rests on | t.01 |
| legal-email.log-reply | part-4-requests/legal-email/log-reply.md | reads | added by reader: the "replied" line goes through the same row drawing | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | yes | Legal Email / Check: writes `'emailed v' + a.version + ' of ' + str(a.title) + ' to ' + names`, names = first To name or email, " and N other(s)", or "them"; a reply writes `'replied: ' + bodyPreview` with no version |
| be:entities/ENTITY_TYPE/legal_email_0.json | 0 | 0 | yes | the legal_email object; no field changes |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | yes | Legal Email / What Changed: the "What changed, for them" panel; writes no activity line |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json | 4 | 4 | yes | Legal Email / Create: writes the "Draft created" line, which carries no version ref |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | yes | Legal Email / Sync: calls Check every 2 minutes; writes no line |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | yes | adds a reply's Word file as a new version; writes no emailed line |
| pm:request-2026-11-01-email-with-outlook.md | n/a | n/a | yes | the PM request the rule quotes |
| fe:clavia/intake/activityLine.ts | n/a | n/a | yes | `tidyLine` strips "(on) v<n>( of <document>)(: <words>)" when the line has a version chip |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | `readActivity` calls `tidyLine`; `Event` draws who, what, the Outlook logo, then the chip |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Check stores one line per attachment naming the version, the document and the recipient. | legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed | be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json "what: 'emailed v' + a.version + ' of ' + str(a.title) + ' to ' + names" | yes |
| t.02 | The tidier's " of <document>" part runs to the end of the line, so it eats " to <names>" too, and the line reads "emailed". | legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed | fe:clavia/intake/activityLine.ts "(?: of (?:(?!: ).)+)?" | no |
| t.03 | The version and document are drawn by the chip after the words, so only the recipient is lost. | legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed | fe:clavia/intake/RequestPage.tsx "<span className=\"rqp-ver-v\">v{e.ref.v}</span>" | yes |
| t.04 | A reply line ("replied: <words>") carries no version, so the tidier leaves it whole and the row reads "replied" with the words under it. | legal-email.log-reply | fe:clavia/intake/RequestPage.tsx "/^replied: ([\s\S]*)$/.exec(e.what)" | yes |

## 5. Hidden links
### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json's json paths (legal-email attachments[].docId, createdBy.userId, replyIds[], to[].userId): none is read or written by the line drawing | 0 |
| used-by | grep `tidyLine` across app/src | 1 |
| history | the stored legal_activity row is right; only its drawing changes, no history row is written | 0 |
| timer | Legal Email / Sync runs Check every 2 minutes; it is unchanged and writes the same words | 0 |
| shared-code | every `what:` line an automation export writes with a version ref, run through the tidier | 1 |
| copy | n/a: no copy is made of activity rows | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | readActivity | tidyLine | the Activity tab's drawn lines | its one caller must draw the new `after` part, or the recipient is still lost | legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed | fe:clavia/intake/RequestPage.tsx "const line = tidyLine(row.what ?? '', row.message_body ?? undefined" |
| h.02 | shared-code | tidyLine's " of <document>" group | other version lines with words after the title (signing "for signature to <signers>", approval "and told <names>") | legal_activity.what | the same group eats their tails too; found by the similar-miss hunt, filed as their own gap rows, not changed here | legal-request.r.signing-writes-every-activity-line | fe:clavia/intake/activityLine.ts "(?: of (?:(?!: ).)+)?" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed | the line names the document, its version and the recipient | the Activity tab drew only "emailed" and the version chip; the recipient was dropped | wrong-fact |

## 7. Already true?
Answer: no. t.02 is the bug QA saw.

## 8. Open points for decide-cases
(none: a screen drawing only; no stored data, no message, no access change.)
