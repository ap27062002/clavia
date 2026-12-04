---
id: dec.2026-12-03.new-templates-are-named-by-type
kind: decision
title: A new template is named by its type and the word Template, with a number when the name is taken
status: agreed
---

# A new template is named by its type and the word Template, with a number when the name is taken

## 1. Question
The book named a new template by its flow: Describe from the description ("Consulting agreement", "MSA (Germany)", "One-way
NDA (they disclose)"), Upload from the file's name, cleaned ("Reseller Agreement"), and Extract from the type or the other
party's role, with the jurisdiction added when two would share a name ("MSA (Delaware)"). Only a Published template's
name counted as taken. Atlas LB-2139 asks that every new template be named by its type and the word Template, with a
number when the name is taken. How is a new template named, and what counts as taken?

## 2. Choice

```decision
id: dec.2026-12-03.new-templates-are-named-by-type
question: How does Clavia name a new template in Describe, Upload and Extract, and which templates count as taking a name?
options: [by its type's short name and the word Template ("Mutual NDA Template"), nothing else added, the same in every flow; a name any template not being deleted already has, of any status, gets the next number ("Mutual NDA Template (2)") | as before: by its flow (the description, the file's cleaned name, the type or the other party's role), only a Published template's name taken]
chosen: by its type's short name and the word Template ("Mutual NDA Template"), nothing else added, the same in every flow; a name any template not being deleted already has, of any status, gets the next number ("Mutual NDA Template (2)")
reason: Vinay Khatri on 2026-12-03, Atlas LB-2139, pm:request-2026-12-03-templates-named-by-type.md "A new template is named by its agreement type and the word Template, for example Mutual NDA Template." and "Make another the same way: it is named"; his answer "2" (change the book) to the factory's question on the ticket; and pm:request-2026-12-03-templates-named-by-type.md "Strict requirement, decided by Vinay Khatri 2026-12-03: change the book where it disagrees. Not a PM question."
door: two-way
decided_by: Vinay Khatri
date: 2026-12-03
answers: [q.legal-template-what-counts-as-a-taken-name]
changes: [conv.template-drafting.r.how-the-name-is-set, conv.template-drafting.r.a-taken-name-gets-a-number, conv.template-drafting.r.what-counts-as-a-taken-name, legal-template.describe-name-and-use-files.r.the-name-from-the-description, legal-template.describe-name-and-use-files.r.one-way-nda-names, legal-template.upload-group-and-name.r.how-upload-names-a-template, legal-template.upload-group-and-name.r.the-note-is-followed-where-it-can-be, legal-template.extract-build-and-reply.r.how-extract-names-a-template, legal-template.start-uploading.r.a-renamed-file-names-its-template, legal-template.start-describing.t.taken-name, legal-template.start-extracting.t.taken-name, legal-template.start-uploading.t.taken-name]
may_change_if: the PM team wants a template filed under Other named otherwise, a name the person gives in Upload to win over the type, or only Published names to count as taken again
```

## 3. Why

**Two-way.** Only the name a new template is first given changes. No stored shape changes, nothing is sent to anyone,
templates already made keep their names, and anyone who can edit a template renames it on its page. Going back is a
change to Clavia's naming, with nothing lost.

What holds now:

- **The name.** The type's short name, then "Template": Mutual NDA Template, One-way NDA Template, MSA Template, DPA
  Template, SoW Template, Order Form Template, Notice of Non-renewal Template. The short names are the type list as the
  Repository request first wrote it (pm:request-2026-11-12-repository.md "Mutual NDA, One-way NDA, MSA, DPA, SoW, Order
  Form, Notice of Non-renewal"), which the server's `TYPE_LABEL` still holds; the type's label on screen stays the full
  name (dec.2026-12-02.contract-type-labels-are-the-full-names).
- **Nothing else in it.** No country or language ("MSA (Germany)" is now "MSA Template"), no jurisdiction ("MSA
  (Delaware)"), no other party's role, and nothing that tells the two One-way NDAs apart ("One-way NDA (they disclose)"
  is now "One-way NDA Template"). Each template's language and jurisdiction are still its details.
- **The same in every flow.** Describe, Upload and Extract. When one Upload or Extract makes several templates, each is
  named by its own type; a second of the same type gets the number and the one made first keeps
  the plain name. A file renamed in the Upload dialog, or a note asking for names, no longer names a template of a known type.
- **Taken.** Any template not being deleted, of any status, whether or not the person can open it, compared ignoring
  case and extra spaces: the ticket's second "Mutual NDA Template", made while the first is still a Draft, is "Mutual
  NDA Template (2)". The server numbers a new name this way already (`uniqueName` in uacode
  `scripts/legal-intake/legal_templates.py`). The Publish check is unchanged: it refuses only a name another Published
  template holds (legal-template.c.name-is-free). This replaces the 27 Nov 2026 answer by Hitansh Chandra to
  q.legal-template-what-counts-as-a-taken-name ("only published templates").

**Not said by the ticket, kept as the book had it, for the PM team to confirm in the pull request's review:**

- A template filed under Other (no type fits it at 50% or more) keeps its flow's name: in Describe from the
  description ("Consulting agreement"), in Upload from the file's cleaned name or the name given in the dialog, in
  Extract from the kind of contract read or the other party's role ("Supplier Agreement"). "Other Template" would name
  nothing.
- A number can tell a person that a template they cannot open has that name. The names are now type names shared by
  many templates, so it tells little.

**What it supersedes.** dec.2026-10-27.pm-is-the-reference on the rules in `changes:`, for the name only.
