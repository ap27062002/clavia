---
id: chg.2026-12-02.lb-2020-remove-the-placeholder-tip
kind: change
title: The placeholder tip comes off every template page
slice: slice.lb-2020-remove-the-placeholder-tip
status: open
---

# The placeholder tip comes off every template page

## 1. Why
Atlas LB-2020 (Vinay Khatri, 2026-12-02): the tip "Type [Field name] anywhere to add a placeholder." and
its × sat above the wording on every template page. It took space and repeated what the Fields tab
already shows, so it comes off for everyone, in Clavia mode and Word mode. The book already says so
(dec.2026-12-02.the-placeholder-tip-is-removed); the fix is the code.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.template-page.hint | removed | screens/part-3-templates.md | the tip's row, marked gone; why: rule-differs:screen.template-page.hint.lb-2020, t.01, d.01 |
| screen.template-page.hint-close | removed | screens/part-3-templates.md | the ×'s row, marked gone; why: rule-differs:screen.template-page.hint-close.lb-2020, t.02, d.02 |
| legal-template-field.add.t.hint | removed | part-3-templates/legal-template-field/add.md | the tip's screen-text row, marked gone; the bracket typing stays; why: rule-differs:legal-template-field.add.t.hint.lb-2020, t.04, d.03 |
| legal-template.r.the-hint-hides-for-good-for-that-person | removed | part-3-templates/legal-template/00-about.md | the rule that keeps and hides the tip, marked removed; why: rule-differs:legal-template.r.the-hint-hides-for-good-for-that-person.lb-2020, t.03, d.03 |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.lb-2020-remove-the-placeholder-tip
why: the placeholder tip and its × come off the template page for everyone, in Clavia mode and Word mode
decisions: [dec.2026-12-02.the-placeholder-tip-is-removed]
added: []
changed: []
removed: [screen.template-page.hint, screen.template-page.hint-close, legal-template-field.add.t.hint, legal-template.r.the-hint-hides-for-good-for-that-person]
```

### screens/part-3-templates.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.template-page.hint | removed 2026-12-02 with the tip; it was the words "Type [Field name] anywhere to add a placeholder.", and, with a field selected, "[Name] is used in N places" with k of N | removed 2026-12-02: the tip came off the template page for everyone, in Clavia mode and Word mode (prd/decisions/dec.2026-12-02.the-placeholder-tip-is-removed.md) | no action: gone: it said how to add a placeholder; the strip above the wording still shows the selected field's places (legal-template-field.r.a-selected-field-lights-every-place) | actor.lawyer, actor.legal-admin, actor.requester | pm:request-2026-11-26-templates.md "**Hint above the wording:**" |
| screen.template-page.hint-close | removed 2026-12-02 with the tip; it was the × at the end of the tip | removed 2026-12-02: with the tip gone there is no × to press (prd/decisions/dec.2026-12-02.the-placeholder-tip-is-removed.md) | no action: gone: it hid the tip; the tip is off for everyone now | actor.lawyer, actor.legal-admin, actor.requester | pm:request-2026-11-26-templates.md "(hides it for good, for that person)." |

### part-3-templates/legal-template-field/add.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template-field.add.t.hint | screen.template-page.hint | removed 2026-12-02 with the tip: Type [Field name] anywhere to add a placeholder. | removed 2026-12-02: the tip came off the template page for everyone; typing a name in any of the design's bracket styles still makes the placeholder and the field (prd/decisions/dec.2026-12-02.the-placeholder-tip-is-removed.md) | legal-template-field.add.r.a-closing-bracket-makes-the-placeholder | no |

### part-3-templates/legal-template/00-about.md, 9. Always-true rules

#### legal-template.r.the-hint-hides-for-good-for-that-person · The hint hides for good, for that person
**When** a person presses × on the hint "Type [Field name] anywhere to add a placeholder." above the wording, **the system shall** hide it for good for that person, on every template and on any device, keeping the choice on the server, and keep showing it to everyone else.

**Removed on 2026-12-02:** the tip came off the template page for everyone, in Clavia mode and Word mode, with its × (dec.2026-12-02.the-placeholder-tip-is-removed, Atlas LB-2020). The rule is kept for the record.

```rule
id: legal-template.r.the-hint-hides-for-good-for-that-person
ears: event
uses: []
cases: []
states: []
status: removed
decision: dec.2026-12-02.the-placeholder-tip-is-removed
questions: []
examples: [legal-template.x.roger-hides-the-hint]
sources:
  - pm:request-2026-11-26-templates.md "Type [Field name] anywhere to add a placeholder."
  - pm:request-2026-11-26-templates.md "(hides it for good, for that person)."
  - pm:answers.md "on the server, per person, so they follow the person"
```