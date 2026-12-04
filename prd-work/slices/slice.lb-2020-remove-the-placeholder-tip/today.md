---
slice: slice.lb-2020-remove-the-placeholder-tip
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: loop-lb-2020
made_at: 2026-12-02T18:55:00Z
status: draft
slice_kind: bug
---

# Today: the placeholder tip still sits above the template page's wording

The code was read on origin/main (a81ef8405f8).

## 1. The ask
> Remove the tip and its close button from the template page, for everyone

(Atlas LB-2020, status Dev Todo, decided by Vinay Khatri on 2026-12-02.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.template-page.hint.lb-2020 | rule-differs | screen.template-page.hint | the tip "Type [Field name] anywhere to add a placeholder." and its × still show above the wording |
| rule-differs:screen.template-page.hint-close.lb-2020 | rule-differs | screen.template-page.hint-close | the × still hides the tip for good, in the person's browser |
| rule-differs:legal-template-field.add.t.hint.lb-2020 | rule-differs | legal-template-field.add.t.hint | the tip's words still show on every template page |
| rule-differs:legal-template.r.the-hint-hides-for-good-for-that-person.lb-2020 | rule-differs | legal-template.r.the-hint-hides-for-good-for-that-person | the hint is still kept and hidden for good |

Seeds given to find_touched.py: screen.template-page.hint, screen.template-page.hint-close,
legal-template-field.add.t.hint, legal-template.r.the-hint-hides-for-good-for-that-person.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.template-page.hint | screens/part-3-templates.md | changes | seed: the tip's row, removed with the tip | t.01 |
| screen.template-page.hint-close | screens/part-3-templates.md | changes | seed: the tip's × row, removed with the tip | t.02 |
| legal-template-field.add.t.hint | part-3-templates/legal-template-field/add.md | changes | seed: the tip's screen-text row, removed with the tip | t.01, t.04 |
| legal-template.r.the-hint-hides-for-good-for-that-person | part-3-templates/legal-template/00-about.md | changes | seed: the rule that keeps the hidden tip, removed with it | t.03 |
| legal-template | part-3-templates/legal-template/00-about.md | reads | thing of the rule; nothing else on the page changes | t.03 |
| legal-template-field | part-3-templates/legal-template-field/00-about.md | reads | thing of the screen-text row; the selected-field strip stays | t.05 |
| legal-template-field.add | part-3-templates/legal-template-field/add.md | reads | action of the screen-text row; typing a name in brackets still makes a field | t.04 |
| screen.template-page.selected-field-prev | screens/part-3-templates.md | reads | added by reader: the same strip still shows the selected field's places | t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/page/editor/WordingEditor.tsx | n/a | n/a | yes | by reader: HintStrip draws the tip and its × when the page is editable, else the selected field's strip |
| fe:clavia/templates/page/editor/editorUi.ts | n/a | n/a | yes | by reader: hintHidden/hideHint keep the hidden choice in localStorage under clavia.templates.hintOff.<user> |

find_touched.py listed 0 code files for these seeds: the rows name words and a browser key, and the reader
does not tie a screen-text row or a screen row's words to a file. Both files are added above by reading the
ticket's own pointer at WordingEditor.tsx.

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | An editable template page shows the tip above the wording, with [Field name] in the template's bracket marks. | screen.template-page.hint | fe:clavia/templates/page/editor/WordingEditor.tsx "anywhere to add a placeholder." | no |
| t.02 | The tip's × hides it for good for that person. | screen.template-page.hint-close | fe:clavia/templates/page/editor/WordingEditor.tsx "aria-label=\"Hide this tip\"" | no |
| t.03 | The hidden choice is kept in this browser under a key per person. | legal-template.r.the-hint-hides-for-good-for-that-person | fe:clavia/templates/page/editor/editorUi.ts "localStorage.setItem(hintKey(userId), '1')" | no |
| t.04 | Typing a name in brackets still makes the placeholder and its field. | legal-template-field.add.t.hint | fe:clavia/templates/page/editor/WordingEditor.tsx "const hit = at && closedBracket(at.before)" | yes |
| t.05 | With a field selected the same strip shows its places, with ↑ ↓ and × Done. | screen.template-page.selected-field-done | fe:clavia/templates/page/editor/WordingEditor.tsx "onClick={() => setLit(null)}" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep of app/src and prd/data for "hintOff" and "Hide this tip": the key is the only stored thing | 1 |
| used-by | grep of app/src for hintHidden, hideHint and mx-hint-x | 0 |
| history | the tip writes no history row; nothing logs the press | 0 |
| timer | no timer reads the tip or the key | 0 |
| shared-code | HintStrip serves Clavia mode and Word mode, and the selected field's strip is the same component | 1 |
| copy | grep of app/src for "Type [Field name] anywhere": WordingEditor.tsx only; the prototype keeps its own copy and is not changed | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | the tip's × | the person's browser | localStorage `clavia.templates.hintOff.<user>` | a person who pressed × has a leftover key no code reads after this change | legal-template.r.the-hint-hides-for-good-for-that-person | fe:clavia/templates/page/editor/editorUi.ts "localStorage.getItem(hintKey(userId)) === '1'" |
| h.02 | shared-code | HintStrip | the selected field's strip | n/a | removing the whole strip would take ↑ ↓ and × Done with the tip | screen.template-page.selected-field-done | fe:clavia/templates/page/editor/WordingEditor.tsx "is-nav${stuck ? ' is-stuck' : ''}" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.template-page.hint | removed 2026-12-02: the tip came off the template page for everyone | still shows the tip above the wording | wrong-fact |
| d.02 | t.02 | screen.template-page.hint-close | removed 2026-12-02: there is no × to press | still shows the × and hides the tip | wrong-fact |
| d.03 | t.03 | legal-template.r.the-hint-hides-for-good-for-that-person | the rule is removed; nothing keeps a hidden tip | keeps the choice in localStorage per person | wrong-fact |


## 7. Already true?
Answer: no
- t.01, t.02, t.03: the tip, its × and the stored choice are all still there. Code error: the book (after
  dec.2026-12-02.the-placeholder-tip-is-removed) is right; the fix is the code.
- t.04, t.05: the code already does what the book keeps. They must not change.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | a leftover `clavia.templates.hintOff.<user>` key in a person's browser: nothing reads it after this change, and nothing needs deleting | no | h.01 |
| o.02 | the selected-field strip stays in the same place in the same component | no | h.02, t.05 |