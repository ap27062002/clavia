---
id: dec.2026-11-29.the-at-menu-lists-every-source-kind-that-has-items-and-only-playbooks-fill-today
kind: decision
title: The @ menu lists every source kind that has items, two of each, and only Playbooks fill today
status: agreed
skill_version: git:37cdd11a5 files:882d9a07
---

# The @ menu lists every source kind that has items, two of each, and only Playbooks fill today

## 1. Question
Under the people, the @ menu shows two items per resource kind, then a View all that opens the source picker. Which kinds, and which two of each? The build fills only Playbooks.

## 2. Choice

```decision
id: dec.2026-11-29.the-at-menu-lists-every-source-kind-that-has-items-and-only-playbooks-fill-today
slice: slice.chat-thread-tag-in-an-ask
question: Which resource kinds does the @ menu list under the people, and which two of each?
options: [Playbooks now, the two the person opened most lately, and every other kind (Templates, Review tables, Artifacts, Web) left out of the menu until each has a read of its own, with View all opening the source picker on what exists | every kind the source picker names, each with two items, with empty headings left out | every kind the source picker names, in its tab order, the two most lately changed of each that match what was typed and that the person may see, a heading left out while its kind has nothing to show, a heading filled only from a real read of that kind and never from sample data, so only Playbooks fill until each other kind has a read]
chosen: every kind the source picker names, in its tab order, the two most lately changed of each that match what was typed and that the person may see, a heading left out while its kind has nothing to show, a heading filled only from a real read of that kind and never from sample data, so only Playbooks fill until each other kind has a read
reason: it is the PM's way (two items per kind, the kinds being the source picker's), with the two named as the build already orders them; "opened most lately" would need a record of what each person opened, which nothing keeps
door: two-way
decided_by: make-decisions agent
date: 2026-11-29
answers: [q.chat-thread-tag-in-an-ask-which-resource-kinds]
cases: [chat-thread.tag-in-an-ask.k.which-resource-kinds, hp.which-resource-kinds]
changes: [chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out, chat-thread.tag-in-an-ask.k.which-resource-kinds]
row_answer: keep
rule_text:
- chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out: **When** a person types @ in the box, **the system shall** open a menu at the cursor, downward, kept on screen, listing the people in the current thread first and then two items per resource kind under a heading each, the kinds those the source picker names in its tab order (Web, Playbooks, Templates, Review tables, Artifacts), the two of each the most lately changed that match what was typed and that the person may see, and a heading left out while its kind has nothing to show; a heading **shall** fill only from a read of that kind's own live records, never from sample or seed data, so today only Playbooks (and the people) fill, and Web, Templates, Review tables and Artifacts stay out until each has a real read; with the text typed after the @ mirrored as a search line at the top and a sticky View all at the bottom that opens the source picker. **The system shall not** list Agents, Skills or Projects, each of which has its own way in. **When** the person chooses an item, **the system shall** replace the @ text with a tag.
reference: pm:request-2026-11-28-chat-composer-and-prompts.md "People in the current thread come first, then two items per resource kind under headings."
reference_option: every kind the source picker names, each with two items, with empty headings left out
differs_from_reference: it is the reference option, with the two of each spelled out as the most lately changed that match what was typed and that the person may see, because the PM names two but not which two
door_tests:
- stored data: no, the menu reads the live playbooks the app already reads, ordered by the last-change time each already has; the "new stored shape" step 7 names belongs only to the turned-down "opened most lately" option, a per-person record of what was opened; this pick adds no stored shape
- people part way: no, the menu is read when it opens; a tag already in the box keeps its label
- deletes data: no, nothing is removed
- sends to real people: no, a menu row tells nobody anything
- money: no, nothing is charged
- law or privacy: no, the rows are playbook names and descriptions the person may already see; no person is listed by this pick
- permissions: no, "that the person may see" is the visibility rule the review picker already applies (visiblePlaybooks); nobody sees more or less than in that picker, and two per kind is the PM's own display count, not a cap that stops anyone, since View all opens the full list
may_change_if: a read for Templates, Review tables, Artifacts or Web is built, which fills its heading with no new decision; or the PM wants a different two (most used, pinned)
```

## 3. Why

### 1. Restate the case
Trigger: Grace types @ with nothing after it. Actor: Grace. Result: under People, a Playbooks heading with the two live playbooks she may see that changed most lately; no Web, Templates, Review tables or Artifacts heading, because nothing fills them yet; View all at the bottom. Typing @mut narrows Playbooks to the two latest that match "mut". Row: chat-thread.tag-in-an-ask.k.which-resource-kinds. Hard part: hp.which-resource-kinds.

New row text for chat-thread.tag-in-an-ask.k.which-resource-kinds (written into chg.md section 3 by hand): the kinds are the source picker's, in its tab order, two of each, the most lately changed that match what was typed and that the person may see; a heading with nothing to show is left out, so today only Playbooks fill.

### 2. Who is hurt, and how many
Everyone who types @. As built nobody is hurt by the order; a person who wants a template from the menu finds none until Templates has a read. Count of live playbooks: unknown, count on the tenant (the read takes the newest 200, asked in q.chat-composer-load-in-numbers).

### 3. What the reference product does
pm:request-2026-11-28-chat-composer-and-prompts.md "People in the current thread come first, then two items per resource kind under headings." The kinds come from the source picker it opens: "Tabs: All, Web, Playbooks, Templates, Review tables, Artifacts." The PM names two per kind and does not say which two.

### 4. What our code does today
clavia/chat/tagSources.ts as it read then (changed in Atlas LB-1562) "{ kind: 'web', label: 'Web', one: 'Web' }," names the kinds in tab order; fe:clavia/chat/tagSources.ts "const items = k.items.filter((i) => matchesQuery(i, query)).slice(0, MENU_PER_KIND)" takes two after the search; the playbook read sorts "field: 'properties.updated_at', order: 'DESC'" and keeps those visiblePlaybooks allows. Only Playbooks have a read.

### 5. Options
1. Playbooks only, the two the person opened most lately, other kinds out of the menu until each has a read. 2. Every kind the source picker names, two each, empty headings left out (the reference). 3. Option 2 with the two named: the most lately changed that match what was typed and that the person may see.

### 6. Cost to people part way through
None: the menu is read when it opens.

### 7. Data shape and undo
Option 3 stores nothing and matches the build. Option 1 would need a per-person record of what was opened, a new stored shape. Undo of option 3 is a redeploy. Two-way.

### 8. Law and privacy
n/a: the rows are playbooks the person may already see; no person data is read by this pick.

### 9. Pick and why
Option 3: the reference's way with the two spelled out as the build already orders them, so a tester and a builder read the same thing. It differs from S2's recommended option only in not needing an "opened" record. The build keeps today; no build task changes except that the rule now names the order. Pre-mortem: three months on, Templates gets a read and its heading appears with sample rows, because templateStore is still a seed. Guard: the rule itself now says a heading fills only from a real read of its kind, never from sample or seed data (fe:clavia/chat/tagSources.ts "A heading fills only from that kind's real read, never from sample data"), and the proof runs with the app's sample template seed present, so wiring that seed into the menu fails it.

### 10. Proof that it works
Given the app's sample template seed is loaded (the app's sample seed in clavia/data/templateStore; fe:clavia/chat/tagSources.ts "never from sample data"), and three live playbooks Grace may see, "Mutual NDA" changed today, "Vendor MSA" yesterday and "DPA" last week, and one live playbook she may not see changed an hour ago
When Grace types @ in the box with nothing after it
Then under People the menu shows one Playbooks heading listing Mutual NDA then Vendor MSA, no DPA and not the hidden one, no Web, Templates, Review tables or Artifacts heading (not one of the seed's sample templates is listed), and View all at the bottom

### Changed since, 2026-11-30 (Atlas LB-1562)
Web is no longer a kind: the @ menu and the Add context window list no Web heading and no Web tab, and Web search stays a tool in the + menu (pm:answers.md "Please update the PRD that web will not be part of that context menu."; chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag). The chat box's @ menu also lists no people (pm:answers.md "at the rate menu should never have people. It is mistake in the prototype"). Where this page names Web or People above, it is the record of what was decided then.
