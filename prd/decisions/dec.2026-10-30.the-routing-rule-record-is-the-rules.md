---
id: dec.2026-10-30.the-routing-rule-record-is-the-rules
kind: decision
title: The routing-rule record is the rules, and the copy inside the settings window goes
status: agreed
---

# The routing-rule record is the rules, and the copy inside the settings window goes

## 1. Question
A workspace's routing rules exist twice. The create run reads the ordered rules, the fallback rule and the member list out of the settings row's `design.settings` part and routes every request from them. A routing-rule record of its own also exists, and that is what the Routing rules screen reads and writes, in the order the rules are tried. Nothing joins the two.

Apoorva deferred the choice to the Settings chapter on 2026-10-30, so the book recorded both stores and picked neither, and carried the consequence she accepted: an admin can edit the Routing rules screen all day and change nothing that routes. The new Intake spec then specified a whole Routing rules screen that drives routing, which is a position on the question, so it went to the senior lead rather than being taken from the spec.

## 2. Choice

```decision
id: dec.2026-10-30.the-routing-rule-record-is-the-rules
question: Of the two places a workspace's routing rules live, which is the rules — the routing-rule record the screen reads and writes, or the copy inside the settings row's design.settings part that the create run actually routes from?
options: [the routing rule record is the rules: the create run reads it in order, and the copy inside the settings window goes; the settings window part is the rules, and the routing rule record goes, with the screen reading and writing the window part instead; the record is the rules and the window part becomes a cache the save keeps in step, so a reader of either sees the same rules]
chosen: the routing rule record is the rules: the create run reads it in order, and the copy inside the settings window goes
reason: the senior lead took the recommended option, which was this one. He was given a recommended default on each of the fifteen conflicts (pm:ruling-2026-10-30-abhishek.md:13 "were put to him with a recommended") and answered the eighth with pm:ruling-2026-10-30-abhishek.md:32 "Yes for Routing rules". His answer overrides the deferral under dec.2026-10-30.the-senior-lead-is-the-final-word, and it ends the consequence Apoorva had accepted meanwhile — pm:answers.md:75 "an admin can edit the Routing rules screen and change nothing that routing does" — by making the screen's store the one that routes.
door: one-way
decided_by: Abhishek Singh
date: 2026-10-30
answers: [q.legal-intake-settings-routing-rules-live-in-two-places]
changes: [legal-intake-settings.conflict.routing-rules-live-in-two-places, legal-intake-settings.f.design, feat.settings-intake.scope.routing-rules-live-in-two-places, feat.settings-intake.step.turn-a-routing-rule-on-or-off]
may_change_if: the Settings chapter finds evidence in the screens that the window part carries something the record cannot, in which case this is reopened with that evidence rather than quietly worked around
```

## 3. Why

### What it changes, and what it does not
Four rows carry it, and they are the four in `changes`: the conflict row that held the two stores side by side, the settings-window column that holds the live copy, and the two rows on the Intake settings feature page that had the deferral written into them. Each now says which store is the rules.

**No behaviour rule is written here, and that is not an oversight.** What the create run does today — read the rules out of `design.settings` — is still what it does, so [legal-intake-settings.legal-intake-create-request.md](../part-9-settings/legal-intake-settings/legal-intake-create-request.md) keeps its `today` rules exactly as they are, and they are now a gap against this decision rather than an unexamined fact. The rule that says the create run reads the record in order belongs to the Settings chapter, with the routing-rule record paged as a thing of its own (`obj-lb-routing-rule`, still a not-written row) and the screen read off its own files. This page settles which store wins; it does not write the chapter that depends on the answer.

### Why the deferral could be overridden rather than waited out
Apoorva deferred it, and a deferral is an answer in form with nothing in it: the book picked neither store, and `q.legal-intake-settings-routing-rules-live-in-two-places` is a one-way door, so everything downstream of it stayed unsizable. The senior lead's answer is final where it differs from hers, under [dec.2026-10-30.the-senior-lead-is-the-final-word](dec.2026-10-30.the-senior-lead-is-the-final-word.md), so the door is now closed by a person rather than left for the chapter.

The other question Apoorva deferred in the same breath — what the two free-shape columns, Signing and Channels, are meant to hold — **was not put to him and is not settled here.** Her answer deferred the two together, so the pair has come apart: routing rules are settled and the free-shape columns are still the Settings chapter's to answer, with the book guessing at neither. `q.legal-intake-settings-free-shape-objects` carries that half and is untouched by this page. Apoorva was shown the pair coming apart and left that deferral standing on 2026-10-30, so it is now one two people have looked at rather than one nobody revisited: `pm:answers.md:90 "the deferral is confirmed as it stands on 2026-10-30"`.

### The code gap this names
`f.the-live-routing-rules-sit-inside-a-settings-window-blob` in `prd-work/findings.md` is the defect, and this decision turns it from a doubt into an owed change: the create run has to read the routing-rule record, and the copy inside the settings window has to come out. One further thing follows that nobody should have to rediscover — the one Settings control that writes anything today is the switch that turns a routing rule on or off, and it writes the record, not the window. So the only live write in Settings is already on the right side of this decision, and it is the read that is on the wrong one.
