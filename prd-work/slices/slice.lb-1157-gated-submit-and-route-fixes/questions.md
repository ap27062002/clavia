---
slice: slice.lb-1157-gated-submit-and-route-fixes
kind: questions
made_by: make-decisions
date: 2026-11-30
---

# Questions for the person: slice.lb-1157-gated-submit-and-route-fixes

Two one-way doors are open, asked by this slice because only the PM may change her own rules: q.legal-intake-settings-create-request-a-legal-raised-request-gets-clavias-opening-line
(one-way: it would change a rule the PM decided). While nobody answers, QA keeps the Clavia line on a request legal raises, and
proof.legal-intake-a-request-legal-raises-is-not-routed fails there.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-intake-settings-create-request-a-legal-admin-files-in-another-name | legal-intake-settings.legal-intake-create-request.k.channel-call-keeps-sender | a legal admin may name another person as the submitter, and everybody else is filed as themselves | nobody files in another person's name from the browser |
| 1 | q.legal-intake-settings-create-request-a-legal-raised-request-gets-clavias-opening-line | legal-intake-settings.legal-intake-create-request.k.legal-raised-gets-clavia-line | yes: keep the one Clavia line naming the raiser, and change the rule's words and its test | no: a request legal raises gets the submitted line only |

The five doors of the ten tickets were decided by engineering (Harshal Kotti) on 2026-11-30, on each Atlas ticket:

| tickets | decision | door |
|---|---|---|
| LB-1157, LB-1158, LB-1325 | dec.2026-11-30.clavia-opens-every-thread | two-way |
| LB-1154, LB-1155, LB-1248 | dec.2026-11-30.legal-on-create-is-the-legal-side-role | two-way (the PM decided the behaviour) |
| LB-1140, LB-1141 | dec.2026-11-30.a-browser-files-as-the-signed-in-person | one-way, decided by a person; the legal-admin half is asked of the PM |
| LB-1308 | dec.2026-11-30.the-count-is-the-documents-the-request-holds | two-way |
| LB-1229 | dec.2026-11-30.no-rule-and-no-date-is-due-in-three-working-days | two-way |

## q.legal-intake-settings-create-request-a-legal-raised-request-gets-clavias-opening-line

The question as it stands in the book (part-9-settings/legal-intake-settings/legal-intake-create-request.md, section 8):

```question
id: q.legal-intake-settings-create-request-a-legal-raised-request-gets-clavias-opening-line
blocks: [legal-intake-settings.legal-intake-create-request.r.what-else-a-legal-raised-request-gets-from-routing]
ask: Since 30 November the gated submit keeps Clavia's opening line on every new request (dec.2026-11-30.clavia-opens-every-thread). On a request somebody on the legal team raises, that line now reads "gave this to Grace, who raised it" and says no routing rule was run. Your rule says routing leaves such a request entirely alone and no routing line is written to its thread, and its test wants the submitted line only. Should a request legal raises carry that one Clavia line?
options: [yes: keep the one Clavia line naming the raiser, since it runs no rule and only says who holds it, and change the rule's words and its test to allow it; no: a request legal raises gets the submitted line only, and the gated submit writes no Clavia line for it; yes, but with other words that do not sound like routing]
recommended: yes: keep the one Clavia line naming the raiser, since it runs no rule and only says who holds it, and change the rule's words and its test to allow it
default_if_no_answer: no: a request legal raises gets the submitted line only, and the gated submit writes no Clavia line for it
door: one-way
who: the PM, Apoorva Ankit
status: open
```

## q.legal-intake-settings-create-request-a-legal-admin-files-in-another-name

The question as it stands in the book (section 8 of the same page):

```question
id: q.legal-intake-settings-create-request-a-legal-admin-files-in-another-name
blocks: [legal-intake-settings.legal-intake-create-request.r.a-browser-call-files-as-the-signed-in-person, legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once]
ask: Since 30 November a request made from the browser is filed as the signed-in person, whatever name it sends (dec.2026-11-30.a-browser-files-as-the-signed-in-person, LB-1140). That stops anyone filing in another person's name, but it also stops a legal admin filing for a business person, which your answer on who holds such a request starts from, and its test now fails. May a legal admin, or anyone, file from the browser in another person's name, and if so, who counts as allowed?
options: [nobody files in another person's name from the browser; a request is always the signed-in person's, and a legal admin who acts for somebody names them in the request; a legal admin may name another person as the submitter, and everybody else is filed as themselves; anyone on the legal team may name another person as the submitter, and everybody else is filed as themselves]
recommended: a legal admin may name another person as the submitter, and everybody else is filed as themselves
default_if_no_answer: nobody files in another person's name from the browser; a request is always the signed-in person's, and a legal admin who acts for somebody names them in the request
door: one-way
who: the PM, Apoorva Ankit
status: open
```
