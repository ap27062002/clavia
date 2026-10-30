---
id: dec.2026-10-30.part-1-ships-with-the-rules-switched-off
kind: decision
title: Approvals are phase 2, and Part 1 ships with approvals, routing and signing rules all switched off
status: agreed
---

# Approvals are phase 2, and Part 1 ships with approvals, routing and signing rules all switched off

## 1. Question
Three rule engines stand between an ask and a signed contract — one that picks the owner, one that asks for an internal OK, and one that decides who signs and through which service. The new Intake spec specifies all three in full and then, in its section 3, pins every rule in all three to off for the release being built now, leaving only each engine's fallback in play.

Two things had to be settled rather than inferred. Are legal approvals being built in this release at all? And is "every rule off" the configuration that actually ships, or a convenience the spec adopted so it could describe the flow without the rules in the way? The answer frames every page of Intake, because with the rules off a request arrives unassigned on a three-working-day fallback, no approval is ever asked for, and every envelope goes to the fallback signer. Reading it wrongly in either direction mis-describes the whole part.

## 2. Choice

```decision
id: dec.2026-10-30.part-1-ships-with-the-rules-switched-off
question: Are legal approvals in this release, and is the spec's section 3 baseline — approvals, routing and signing rules all off, only the fallback rule applying to each — the shipping configuration for Part 1?
options: [approvals are phase 2, and Part 1 ships with approvals, routing and signing rules all switched off, so only the fallback rule applies to each | approvals are in this release, and Part 1 ships with all three rule engines on | the baseline is a description for the spec only, and what ships with each engine on or off is settled per engine nearer the release]
chosen: approvals are phase 2, and Part 1 ships with approvals, routing and signing rules all switched off, so only the fallback rule applies to each
reason: the senior lead settled it as the sixteenth item of his ruling — pm:ruling-2026-10-30-abhishek.md:41 "we need to build legal approvals but that would be part of phase 2", and the configuration in his own words, pm:ruling-2026-10-30-abhishek.md:41 "switched off so that we can achieve the happy path". So it is the shipping configuration and not a convenience: pm:answers.md:86 "That confirms the spec's section 3 baseline as the shipping configuration". It is not the same as the engines being absent — Intake still makes every routing, approval and signing decision through Settings even with every rule off, so turning the rules on later changes behaviour without changing the flow.
door: two-way
decided_by: Abhishek Singh
date: 2026-10-30
answers: [q.intake-part-1-ships-with-the-rules-switched-off]
changes: [feat.intake-triage]
may_change_if: phase 2 is brought forward, or one of the three engines is switched on before the others, in which case the baseline is restated per engine rather than kept as one fact
```

## 3. Why

### Where this is written for a reader, and why it is not on a rule
It is a framing fact for the whole of Intake, so it is said where a reader meets Intake — [overview.md](../part-0-front/overview.md), with the main flow — rather than buried on one action page. It is the shape of the release, not the behaviour of one write.

`changes` names one row, `feat.intake-triage`, because routing is the only one of the three whose consequence lands inside a part this book has written: with every routing rule off, every new request arrives unassigned on the fallback rule, and legal picks it up by hand. **Approvals and signing rules have no row to change**, because they have no pages at all — `legal-document.approval` and `legal-document.legal-intake-signing` are both not-written rows on [features.md](../part-0-front/features.md), and the Settings pages that would hold the rule editors are out of scope on [feature-settings-intake.md](../part-9-settings/feature-settings-intake.md). The absence is the honest state: a decision cannot reach rows nobody has written, and naming rows it does not reach would be worse than naming one.

### The trap this decision sets, and how to read the spec against it
The spec contradicts itself on exactly this point, and a writer who quotes the wrong passage will specify UI this decision says is hidden. Its section 3 says the My Approvals view, the Approval filter and the Approval pill are hidden while approvals are off, and its document-status section agrees that a document can only ever read Draft, Out for signature or Signed. Four other sections then specify My Approvals as a pinned button with its own empty state, an Approval pill on the status cell, an Approval filter with three values, and an Approval column in the CSV export. **This decision takes section 3's side**, because that is what the senior lead confirmed, and because "all approvals, routings, signing flows switched off" cannot be true of a release that ships an Approval filter.

One thing it does **not** decide, and nobody should read into it: the Approval and Signing automations are already built and deployed, and reachable by nobody — no callable, no call node, no trigger. "Phase 2" is about the rules and the screens, not about engines that do not exist. What those two automations need is a way in, not an implementation, and that distinction is why neither can be written as a `today` row however much of it is deployed.
