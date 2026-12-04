---
slice: slice.lb-2139-new-templates-named-by-type
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: reader-lb-2139
made_at: 2026-12-03T13:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-12-03.new-templates-are-named-by-type
skill_version: git:48f782012 files:eb4dcc75
---

# Today: a new template is named by its type and the word Template

The code was read on origin/main (6863cc440), before this change. The server half (Describe's `create`, the server's
`uniqueName`) lives in the uacode legal-intake scripts, not in this repo; it is not changed by this slice.

## 1. The ask
> A new template is named by its agreement type and the word Template, for example Mutual NDA Template.

(Atlas LB-2139; Vinay Khatri, 3 Dec 2026: "Strict requirement, decided by Vinay Khatri 2026-12-03: change the book where
it disagrees. Not a PM question." The book was changed first: chg.2026-12-03.new-templates-are-named-by-type.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:conv.template-drafting.r.a-taken-name-gets-a-number.lb-2139 | rule-differs | conv.template-drafting.r.a-taken-name-gets-a-number | the app sends the name Clavia or the file gives; the server numbers it |
| rule-differs:conv.template-drafting.r.how-the-name-is-set.lb-2139 | rule-differs | conv.template-drafting.r.how-the-name-is-set | a new template takes the name Clavia proposed (the description, the file or the kind read), not the type and "Template" |

Seeds given to find_touched.py: the two gap rows (--gaps).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| conv.template-drafting.r.how-the-name-is-set | conventions/template-drafting.md | changes | Apply sent the proposed name; the type and "Template" is now the name | t.01, t.02, t.03 |
| conv.template-drafting.r.a-taken-name-gets-a-number | conventions/template-drafting.md | changes | the app adds no number; it sends the name and the server numbers a taken one | t.02, t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/chat/serverCards.ts | n/a | n/a | yes | added by reader: the blanks card's heading and the grouping card's names |
| fe:clavia/templates/chat/serverChat.ts | n/a | n/a | yes | added by reader: Apply sends the card's target, with its draftName |
| fe:data/callables.ts | n/a | n/a | yes | added by reader: the Change callable's draftName input |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The blanks card heads its rows with the card's own title, the name the server proposed. | conv.template-drafting.r.how-the-name-is-set | fe:clavia/templates/chat/serverCards.ts "return { id: card.artifactId, template: card.title" | no |
| t.02 | Apply sends the card's target back unchanged, so the new template takes the server's proposed draftName. | conv.template-drafting.r.how-the-name-is-set | fe:clavia/templates/chat/serverChat.ts "const target = card.target" | no |
| t.03 | The grouping card names each template by the name the server gave, else its type label. | conv.template-drafting.r.how-the-name-is-set | fe:clavia/templates/chat/serverCards.ts "groups: card.groups.map((g, i) => ({ id: `g${i}`, name: str(g.name)" | no |
| t.04 | The app adds no number to a name: it passes draftName through to the server, which numbers a taken one. | conv.template-drafting.r.a-taken-name-gets-a-number | fe:data/callables.ts "\"draftName\": \"{{draftName}}\"" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the name is the template's title field; grep draftName in app/src: only the callable and the card target | 0 |
| used-by | grep blanksGroupOf, groupingCardOf, applyPlaceholders in app/src: only TemplateServerThread.tsx and tests | 0 |
| history | the name is written once at Apply; no history row copies it in this repo | 0 |
| timer | none: nothing waits on the name | 0 |
| shared-code | the playbook chat has its own draftName (playbookChat.ts), not used by templates | 0 |
| copy | grep 'New template' and typeLabel in app/src/clavia/templates: only serverCards.ts | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | conv.template-drafting.r.how-the-name-is-set | a new template is the type's short name and "Template" | the card shows the server's proposed title | wrong-fact |
| d.02 | t.02 | conv.template-drafting.r.how-the-name-is-set | a new template is the type's short name and "Template" | Apply sends the proposed draftName unchanged | wrong-fact |
| d.03 | t.03 | conv.template-drafting.r.how-the-name-is-set | each template one Upload or Extract makes is named by its own type | the grouping card shows the server's name | wrong-fact |

## 7. Already true?
Answer: part
- t.04: the number for a taken name is the server's (its `uniqueName`), and the app does not get in its way.
- t.01, t.02, t.03: the name itself is not yet the type and "Template".

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Describe's create and an apply the person types in the chat name the template on the server, outside this repo; they keep the old names until the backend half of LB-2139 is built. | no | t.02 |
