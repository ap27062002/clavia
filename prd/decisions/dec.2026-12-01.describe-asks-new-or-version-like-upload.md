---
id: dec.2026-12-01.describe-asks-new-or-version-like-upload
kind: decision
title: Describe asks "a new template or a new version" with the same Existing card, check and outcome as Upload and Extract
status: agreed
---

# Describe asks "a new template or a new version" with the same Existing card, check and outcome as Upload and Extract

## 1. Question
When a template flow is about to make a template of a type the company keeps with a close name, Upload and
Extract asked the Existing card (kind.template-card.new-or-version), a new version going into the kept
template's draft after the owner, Legal Admin or Editor check, while Describe asked its own
"You already have <name>. Change it, make a variant, or start a new one?" and always made a new template.
Must Describe behave the same?

## 2. Choice

```decision
id: dec.2026-12-01.describe-asks-new-or-version-like-upload
question: Must Describe ask the same Existing card as Upload and Extract when a close kept template exists, with the same permission check and the same outcome?
options: [One behaviour for one agent: Describe asks Existing, as Upload and Extract do, with the same permission check; a new version goes into the kept template's draft and saves a Clavia version, publishing nothing; a new template is made alongside it and then asks Basis | Describe keeps its own "Change it, make a variant, or start a new one?" question]
chosen: One behaviour for one agent: Describe asks Existing, as Upload and Extract do, with the same permission check; a new version goes into the kept template's draft and saves a Clavia version, publishing nothing; a new template is made alongside it and then asks Basis
reason: Hitansh Chandra in chat on 2026-12-01, pm:request-2026-12-01-templates-describe-new-or-version.md "as at all places the agent is same, so the behaviour cannot be different"
door: one-way
decided_by: Hitansh Chandra
date: 2026-12-01
answers: []
changes: [legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists, legal-template.take-a-new-version-from-a-file.r.a-new-version-goes-into-the-draft, legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template, legal-template.take-a-new-version-from-a-file.r.the-owner-and-share-list-stay, legal-template.take-a-new-version-from-a-file.r.which-option-is-recommended-in-describe, legal-template.describe-base-and-draft.r.basis-options, legal-template.describe-base-and-draft.r.a-new-version-is-drafted-from-the-kept-template, legal-template.describe-read-the-ask.r.a-clear-kind, legal-template.describe-read-the-ask.r.a-type-we-keep-for-a-new-jurisdiction, legal-template.describe-read-the-ask.r.a-new-jurisdiction-asks-no-existing, legal-template.start-describing.r.makes-one-draft-template, legal-template.start-describing.r.the-reply-says-what-it-was-based-on, conv.template-drafting.r.edge-one-like-it-exists, conv.template-drafting.r.like-one-exists-comes-before-basis, kind.template-card.new-or-version, feat.template-describe.scope.new-or-version, legal-template.describe-base-and-draft.t.basis-title, legal-template.describe-base-and-draft.t.saved-a-new-version, legal-template.start-describing.t.drafted, legal-template.start-describing.t.reply-variants, legal-template.start-describing~legal-template.l.conversation, legal-template.take-a-new-version-from-a-file.t.existing-question, legal-template.take-a-new-version-from-a-file.t.nothing-was-made]
may_change_if: the PM team wants Describe to offer a third path, such as handing the work to Edit with Chat on the kept template
```

## 3. Why
One-way: a described ask may now write into a kept template's draft, which is a permission door (who may
change the company's paper), and it ends a question the PM had answered on 2026-11-27
(q.legal-template-like-one-exists-or-basis-first: "Change it" moved the work to Edit with Chat, "make a
variant" based the new one on it with no Basis card, "start a new one" went on to Basis). That three-way
question is no longer asked anywhere.

How the parts sit together, as the coordinator wrote them from his words:

- In Describe the order is: read the ask, then Existing, then (for a new template only) Basis or Stance,
  then the plan and its cards (legal-template.describe-base-and-draft.r.basis-comes-after-existing). The
  kept template stays offered on Basis, which covers what "make a variant" used to do.
- A new version is drafted from the kept template's last published wording, sections and fields, with the
  ask's changes, and goes into its draft through legal-template.take-a-new-version-from-a-file, exactly as an
  uploaded file does: the permission check, the unpublished-changes ask, the archived-mid-way ask, the open
  Word session, Stop here, and the owner and share list staying are one set of rules for all three flows.
  Describe then makes no new template.
- Case 16, a type the company keeps for a new jurisdiction, asks no Existing: a version keeps its template's
  jurisdiction, and the request already says case 16 makes a new template
  (legal-template.describe-read-the-ask.r.a-new-jurisdiction-asks-no-existing). A variant in a jurisdiction
  the company keeps is asked Existing when its name is close.
- Two points were left open as questions, since his words did not settle them. He answered both the same
  day, 2026-12-01 (word for word at the foot of the request file):
  - which option is Recommended in Describe (q.legal-template-describe-which-existing-option-is-recommended):
    "Yes" to the recommended option, "A new template, alongside it" unless the ask says to update, replace or
    make a new version of <name> (legal-template.take-a-new-version-from-a-file.r.which-option-is-recommended-in-describe);
  - whether another jurisdiction skips Existing in every flow
    (q.legal-template-another-jurisdiction-asks-no-existing-in-every-flow): he chose "Judge from context
    (Recommended)": in Upload, Extract and Describe alike Clavia judges the jurisdiction from the ask, the files,
    its instructions and memory; clearly new, no Existing; nothing pointing to a new one, Existing as usual;
    really unclear, Clavia asks first on Is that what you mean?
    (legal-template.take-a-new-version-from-a-file.r.the-jurisdiction-is-judged-from-context).

The rule page keeps its id, legal-template.take-a-new-version-from-a-file, though Describe brings no file: the
app's code and the slices quote that id, and its rules already read for every flow.
