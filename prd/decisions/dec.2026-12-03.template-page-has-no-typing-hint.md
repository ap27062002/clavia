---
id: dec.2026-12-03.template-page-has-no-typing-hint
kind: decision
title: The template page shows no typing hint; the strip above the wording shows only for a selected field
status: agreed
---

# The template page shows no typing hint; the strip above the wording shows only for a selected field

## 1. Question
The template page showed the hint "Type [Field name] anywhere to add a placeholder." above the wording, with a × that hid
it for good for that person (legal-template.r.the-hint-hides-for-good-for-that-person). The design deployed on 2026-12-02
turns that tip off and shows the strip only while a field is selected. Does the template page keep the typing hint?

## 2. Choice

```decision
id: dec.2026-12-03.template-page-has-no-typing-hint
question: Does the template page show the hint "Type [Field name] anywhere to add a placeholder." above the wording, with its ×?
options: [No: no typing hint and no ×; the strip above the wording shows only while a field is selected, as the design has it | Yes, as before, hidden for good by its ×]
chosen: No: no typing hint and no ×; the strip above the wording shows only while a field is selected, as the design has it
reason: Hitansh Chandra in chat on 2026-12-03, pm:request-2026-12-03-templates-no-typing-hint.md "Also the attached image should not be in the template prd"
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-03
answers: []
changes: [legal-template.r.the-hint-hides-for-good-for-that-person, legal-template-field.add.t.hint, legal-template-field.r.a-selected-field-lights-every-place, feat.template-page.scope.placeholders]
may_change_if: people do not find out that typing a name in brackets makes a field
```

## 3. Why
Two-way: nothing stored changes shape in use (the per-person hidden-hint choice is simply never written), nothing is sent to
anyone, and nobody is part way through, since none of it is built.

What holds now:

- **No typing hint.** The words "Type [Field name] anywhere to add a placeholder." and their × are not on the template page,
  for anyone.
- **Typing still works.** A name typed in brackets still makes the placeholder and its field, and `[`, `{`, `{{` or `«` still
  opens the field list (legal-template-field.add.r.a-closing-bracket-makes-the-placeholder).
- **The strip is for a selected field.** It shows only while a field is selected: "[Name] is used in N places", "k of N",
  ↑ ↓ and × (legal-template-field.r.a-selected-field-lights-every-place); with none selected, nothing shows.
