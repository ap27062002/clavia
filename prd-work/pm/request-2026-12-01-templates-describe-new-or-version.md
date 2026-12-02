---
who: Hitansh Chandra
date: 2026-12-01
kind: request
part: part-3-templates
feature: feat.template-describe
source: said in chat on 2026-12-01, after being shown that the book asks "new template or new version" in Upload and Extract only, while Describe asks a different question
authority: Hitansh Chandra decides for the PM team (as in request-2026-11-26-templates.md). His words decide what is new here
---

# Request: Describe asks "new template or new version" the same way Upload and Extract do

## His words, word for word

Why is there a different behaviour, please make it consistent in PRD as well as raise the issue, as at all places the agent is same, so the behaviour cannot be different

## What he was shown (the book on main before this request)

- Upload and Extract: when a template they are about to build has the same contract type as one the
  company keeps and a close name or wording, Clavia asks Existing (kind.template-card.new-or-version):
  "You already keep <name>. Make a new template, or a new version of <name>?", with the permission check
  (only the owner, a Legal Admin or an Editor may pick a new version; anyone else is told they cannot
  edit it and offered a new template or to stop). A new version goes into the kept template's draft and
  saves a version made by Clavia; it publishes nothing
  (legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists).
- Describe: it asked "You already have <name>. Change it, make a variant, or start a new one?"
  (conv.template-drafting.r.like-one-exists-comes-before-basis), then the Basis card ("You already have
  <name> vN. What should I base the new one on?"), and always made a new template, numbering a taken
  name "(2)" (conv.template-drafting.r.a-taken-name-gets-a-number).

## The plain reading (the coordinator's, from his words)

Clavia is one agent, so the same situation gets the same question and the same outcome in every flow
that makes a template. Describe now asks the same Existing card as Upload and Extract, with the same
permission check and the same outcome: a new version goes into the kept template's draft and saves a
Clavia version, publishing nothing; a new template is made alongside it, numbered if its name is taken.
Describe's own "Change it, make a variant, or start a new one?" question is no longer asked. The
Basis card is asked only after the person picks a new template.

"Raise the issue" is a ticket for the build team; it is raised outside this book.

## Answers in chat, 2026-12-01 (Hitansh Chandra, for the PM team)

Each answer is the person's choice or words, as given, under the question it answers. "(Recommended)"
marks the option that was recommended. Where his first words left a reading open, he was asked to pick
the reading, and his pick is given word for word too.

- q.legal-template-describe-which-existing-option-is-recommended: Describe now asks Existing, as Upload and
  Extract do. Upload marks "A new version" Recommended for a blank file and "A new template" for a filled or
  signed one; Describe has no file. Which option is marked Recommended in Describe? Options: [A new
  template, alongside it, unless the ask says to update, replace or make a new version of <name>, then A new
  version of <name> (recommended) | A new version of <name> always, as for a blank file | neither is
  marked]. Answer: "Yes" (to the recommended option)
- q.legal-template-another-jurisdiction-asks-no-existing-in-every-flow: Describe asks no Existing for a type
  the company keeps in another jurisdiction (case 16). For one behaviour, should a file or contracts for a
  jurisdiction no close kept template has also skip Existing in Upload and Extract? Options: [yes: in every
  flow a kept template for another jurisdiction is not close, and Existing is not asked for it (recommended)
  | no: Upload and Extract keep asking for any close kept template, whatever its jurisdiction]. Answer:
  "Yes if no context of new jursidition i the ask, then we should not show. Agent should act very smartly based on the context, system prompt and memory"
- The same question, asked again to pick the reading of his words. Answer, the option he chose: "Judge from context (Recommended) — Clavia works out the jurisdiction from the ask, the file, its instructions and memory. If it's clearly a new one ("MSA for Germany"), it doesn't ask new-version-or-new. If nothing points to a new jurisdiction, it treats it as the same one and asks as usual. If it really can't tell, it asks."
