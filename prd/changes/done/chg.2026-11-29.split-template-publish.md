---
id: chg.2026-11-29.split-template-publish
kind: change
title: Publishing a template is split in two, the Publish button and its box, and the publish itself, so each fits one ticket
status: done
---

# Publishing a template is split in two, the Publish button and its box, and the publish itself, so each fits one ticket

## 1. Why
legal-template-version.publish held 18 rules, 6 main and 12 edge. Its main rules fit one ticket, but its edge ticket
(slice.legal-template-version-publish-edge) reached 11 book rules on 28 Nov, and 12 once
legal-template-version.publish.r.the-version-and-the-status-land-together joined it, more than the 10 one ticket may
reach. So the planner held it back (prd-work/doctor/2026-11-28/plan/feat.templates-library.err). It is split the way
write-prd Way 3 says: one action per trigger.

The page had two triggers. screen.template-page.publish, the button above the template, opens the box and was marked
"no action"; screen.template-publish-box.publish, Publish vN in the box, publishes. So:

- legal-template-version.open-publish-box (screen.template-page.publish, verb read) takes the button's state and hovers, the box's words, the
  waiting-suggestions warning in both its forms, and the button and box of a Draft brought back from the archive.
  6 rules, 3 main and 3 edge. It writes nothing.
- legal-template-version.publish keeps its one start, screen.template-publish-box.publish, and the rules of the publish itself: who may, what
  is written, only accepted wording, the name check, an archived template, the Word session, two at once, the draft
  at the press, a lost answer and a half-done write. 12 rules, 3 main and 9 edge. Its id stays: it is still the
  action of its own start, and only the button that was "no action" became an action of its own. So it is not
  removed, and no row of it was given a new id.

Every rule, example, case row and screen text row that moved, moved whole, under its old id first. Then
`rename_ids.py` gave it the new id on every page and in the gap rows. No rule text, status, decision, question or
source changed. No rule, decision or answer was added. The new page owes case rows the old page held once for both
(K26, K77). These are added below, each n/a with a reason or naming a rule already in the book.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-template-version.open-publish-box | added | part-3-templates/legal-template-version/open-publish-box.md | the action started by screen.template-page.publish: the Publish button above the template and the box it opens, which write nothing |
| legal-template-version.open-publish-box.k.same-time | added | part-3-templates/legal-template-version/open-publish-box.md | case row the new action owes (K26/K77); n/a or a rule already in the book, worded from the old page's rows |
| legal-template-version.open-publish-box.k.copy | added | part-3-templates/legal-template-version/open-publish-box.md | case row the new action owes (K26/K77); n/a or a rule already in the book, worded from the old page's rows |
| legal-template-version.open-publish-box.k.outside | added | part-3-templates/legal-template-version/open-publish-box.md | case row the new action owes (K26/K77); n/a or a rule already in the book, worded from the old page's rows |
| legal-template-version.open-publish-box.k.who-may | added | part-3-templates/legal-template-version/open-publish-box.md | case row the new action owes (K26/K77); n/a or a rule already in the book, worded from the old page's rows |
| legal-template-version.open-publish-box.k.time | added | part-3-templates/legal-template-version/open-publish-box.md | case row the new action owes (K26/K77); n/a or a rule already in the book, worded from the old page's rows |
| legal-template-version.open-publish-box.k.scope | added | part-3-templates/legal-template-version/open-publish-box.md | case row the new action owes (K26/K77); n/a or a rule already in the book, worded from the old page's rows |
| legal-template-version.open-publish-box.k.server-check | added | part-3-templates/legal-template-version/open-publish-box.md | case row the new action owes (K26/K77); n/a or a rule already in the book, worded from the old page's rows |
| legal-template-version.open-publish-box.k.deleted-link | added | part-3-templates/legal-template-version/open-publish-box.md | case row the new action owes (K26/K77); n/a or a rule already in the book, worded from the old page's rows |
| legal-template-version.open-publish-box.k.empty-input | added | part-3-templates/legal-template-version/open-publish-box.md | case row the new action owes (K26/K77); n/a or a rule already in the book, worded from the old page's rows |
| legal-template-version.open-publish-box.k.read-cap | added | part-3-templates/legal-template-version/open-publish-box.md | case row the new action owes (K26/K77); n/a or a rule already in the book, worded from the old page's rows |
| feat.templates-library.step.open-publish-box | added | part-3-templates/feature-templates-library.md | the step that opens the Publish box, before feat.templates-library.step.publish |
| legal-template-version.publish | changed | part-3-templates/legal-template-version/publish.md | its button and box rows moved out; it keeps its one start, screen.template-publish-box.publish, and its section 1 names the new page |
| legal-template-version.open-publish-box.r.the-button-follows-the-state | changed | part-3-templates/legal-template-version/open-publish-box.md | moved from legal-template-version.publish as legal-template-version.publish.r.the-button-follows-the-state; text, status, decision, questions, sources and examples unchanged |
| legal-template-version.open-publish-box.r.the-box-says-what-publishing-does | changed | part-3-templates/legal-template-version/open-publish-box.md | moved from legal-template-version.publish as legal-template-version.publish.r.the-box-says-what-publishing-does; text, status, decision, questions, sources and examples unchanged |
| legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns | changed | part-3-templates/legal-template-version/open-publish-box.md | moved from legal-template-version.publish as legal-template-version.publish.r.publish-with-suggestions-waiting-warns; text, status, decision, questions, sources and examples unchanged |
| legal-template-version.open-publish-box.r.a-restored-draft-is-published-with-publish | changed | part-3-templates/legal-template-version/open-publish-box.md | moved from legal-template-version.publish as legal-template-version.publish.r.a-restored-draft-is-published-with-publish; text, status, decision, questions, sources and examples unchanged |
| legal-template-version.open-publish-box.r.the-words-for-a-restored-draft | changed | part-3-templates/legal-template-version/open-publish-box.md | moved from legal-template-version.publish as legal-template-version.publish.r.the-words-for-a-restored-draft; text, status, decision, questions, sources and examples unchanged |
| legal-template-version.open-publish-box.r.one-suggestion-waiting-words | changed | part-3-templates/legal-template-version/open-publish-box.md | moved from legal-template-version.publish as legal-template-version.publish.r.one-suggestion-waiting-words; text, status, decision, questions, sources and examples unchanged |
| legal-template-version.open-publish-box.x.three-buttons | changed | part-3-templates/legal-template-version/open-publish-box.md | moved from legal-template-version.publish as legal-template-version.publish.x.three-buttons; text, status, decision, questions, sources and examples unchanged |
| legal-template-version.open-publish-box.x.roger-cancels-v5 | changed | part-3-templates/legal-template-version/open-publish-box.md | moved from legal-template-version.publish as legal-template-version.publish.x.roger-cancels-v5; text, status, decision, questions, sources and examples unchanged |
| legal-template-version.open-publish-box.x.nothing-to-publish | changed | part-3-templates/legal-template-version/open-publish-box.md | moved from legal-template-version.publish as legal-template-version.publish.x.nothing-to-publish; text, status, decision, questions, sources and examples unchanged |
| legal-template-version.open-publish-box.x.old-msa-restored-and-published | changed | part-3-templates/legal-template-version/open-publish-box.md | moved from legal-template-version.publish as legal-template-version.publish.x.old-msa-restored-and-published; text, status, decision, questions, sources and examples unchanged |
| legal-template-version.open-publish-box.x.one-suggestion-waiting | changed | part-3-templates/legal-template-version/open-publish-box.md | moved from legal-template-version.publish as legal-template-version.publish.x.one-suggestion-waiting; text, status, decision, questions, sources and examples unchanged |
| legal-template-version.open-publish-box.k.confirm-first | changed | part-3-templates/legal-template-version/open-publish-box.md | moved from legal-template-version.publish as legal-template-version.publish.k.confirm-first; text, status, decision, questions, sources and examples unchanged |
| legal-template-version.open-publish-box.t.never-published-hover | changed | part-3-templates/legal-template-version/open-publish-box.md | moved from legal-template-version.publish as legal-template-version.publish.t.never-published-hover; text, status, decision, questions, sources and examples unchanged |
| legal-template-version.open-publish-box.t.published-hover | changed | part-3-templates/legal-template-version/open-publish-box.md | moved from legal-template-version.publish as legal-template-version.publish.t.published-hover; text, status, decision, questions, sources and examples unchanged |
| legal-template-version.open-publish-box.t.changes-since-hover | changed | part-3-templates/legal-template-version/open-publish-box.md | moved from legal-template-version.publish as legal-template-version.publish.t.changes-since-hover; text, status, decision, questions, sources and examples unchanged |
| legal-template-version.open-publish-box.t.suggestions-waiting | changed | part-3-templates/legal-template-version/open-publish-box.md | moved from legal-template-version.publish as legal-template-version.publish.t.suggestions-waiting; text, status, decision, questions, sources and examples unchanged |
| legal-template-version.open-publish-box.t.already-published-box | changed | part-3-templates/legal-template-version/open-publish-box.md | moved from legal-template-version.publish as legal-template-version.publish.t.already-published-box; text, status, decision, questions, sources and examples unchanged |
| legal-template-version | changed | part-3-templates/legal-template-version/00-about.md | its actions table has a read row for the new action |
| screen.template-page.publish | changed | screens/part-3-templates.md | its action is now legal-template-version.open-publish-box, where it said "no action: opens screen.template-publish-box" |
| (journey) lena-keeps-the-template-library | changed | journeys.md | not a book row: step 14, which only opens the box and reads "v3 is published", now runs legal-template-version.open-publish-box |
| (questions) q.legal-template-publish-a-restored-draft-words, q.legal-template-publish-one-suggestion-waiting-words | changed | part-3-templates/legal-template-version/open-publish-box.md | not rows: moved with the rules they block, answers unchanged |
| (change note) chg.2026-11-26.templates-feature | changed | changes/open/ | not a row of this note: rename_ids.py wrote the new ids into its lists |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.split-template-publish
why: publishing a template held 12 edge rules, more than one ticket may reach, so the Publish button and its box are split from the publish itself, one action per trigger
decisions: []
added: [legal-template-version.open-publish-box, legal-template-version.open-publish-box.k.same-time, legal-template-version.open-publish-box.k.copy, legal-template-version.open-publish-box.k.outside, legal-template-version.open-publish-box.k.who-may, legal-template-version.open-publish-box.k.time, legal-template-version.open-publish-box.k.scope, legal-template-version.open-publish-box.k.server-check, legal-template-version.open-publish-box.k.deleted-link, legal-template-version.open-publish-box.k.empty-input, legal-template-version.open-publish-box.k.read-cap, feat.templates-library.step.open-publish-box]
changed: [legal-template-version.publish, legal-template-version.open-publish-box.r.the-button-follows-the-state, legal-template-version.open-publish-box.r.the-box-says-what-publishing-does, legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns, legal-template-version.open-publish-box.r.a-restored-draft-is-published-with-publish, legal-template-version.open-publish-box.r.the-words-for-a-restored-draft, legal-template-version.open-publish-box.r.one-suggestion-waiting-words, legal-template-version.open-publish-box.x.three-buttons, legal-template-version.open-publish-box.x.roger-cancels-v5, legal-template-version.open-publish-box.x.nothing-to-publish, legal-template-version.open-publish-box.x.old-msa-restored-and-published, legal-template-version.open-publish-box.x.one-suggestion-waiting, legal-template-version.open-publish-box.k.confirm-first, legal-template-version.open-publish-box.t.never-published-hover, legal-template-version.open-publish-box.t.published-hover, legal-template-version.open-publish-box.t.changes-since-hover, legal-template-version.open-publish-box.t.suggestions-waiting, legal-template-version.open-publish-box.t.already-published-box, legal-template-version, screen.template-page.publish]
removed: []
```
