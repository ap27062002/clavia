---
id: chg.2026-11-30.lb-1303-skills-search-no-match-on-an-empty-list
kind: change
title: The skills search says "No skills match your search" on an empty list
slice: slice.lb-1303-skills-search-no-match-on-empty-list
status: open
---

# The skills search says "No skills match your search" on an empty list

## 1. Why
LB-1303 (QA run 2026-11-28, case qa.ui.settings-app.empty-search-with-no-match): with no skills at all
and words in Search skills, the Skills tab's empty cell said "No skills yet", so a person whose list is
empty never saw the search's own line. The book's row for the search already says "No skills match your
search when none does" and makes no exception for an empty list; engineering settled the ticket's "Ask
PM" prefix on Atlas on 2026-11-30 (Harshal Baban Kotti) and no PM answer is needed. No book row
changes: the cell now follows the search box, so "No skills yet" stands only while the box is empty.
The ticket also asks for a proof row for the empty-list-with-search case, which this slice writes. The
fix is in `fe:clavia/settings/SkillsTab.tsx`; no backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.settings.skills-search | changed | screens/part-9-settings.md | target text kept; the code must follow it: "No skills match your search when none does" already covers a list holding no skill at all, so the empty cell now reads the search's line whenever the box holds words; why: rule-differs:screen.settings.skills-search.lb-1303, t.01, d.01 |
| screen.settings.skills-list | changed | screens/part-9-settings.md | target text kept; the code must follow it: "No skills yet when there are none" now stands only while the search box is empty, which is what the row already means beside the search; why: t.01, t.03, d.01 |
| proof.skills-search-no-match-on-an-empty-list | changed | proofs.md | the proof row the ticket asks for, written in this slice: with no skills at all and a search typed, the tab reads "No skills match your search" and not "No skills yet", and "No skills yet" shows while the box is empty; cited to the QA case qa.ui.settings-app.empty-search-with-no-match; why: t.01, t.02, request |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lb-1303-skills-search-no-match-on-an-empty-list
why: with no skills at all and words in the search box, the Skills tab said "No skills yet" instead of the search's own line; the empty cell now follows the search box
decisions: []
added: []
changed: [screen.settings.skills-search, screen.settings.skills-list, proof.skills-search-no-match-on-an-empty-list]
removed: []
```

The rows read as they are now written on their pages, with one proof row added.

### screens/part-9-settings.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.settings.skills-search | Search skills (the aria-label), a magnifier; once clicked, a box Search skills | Skills, at the top right | no action: filters the list as the person types, every word in any order in a skill's name or description; No skills match your search when none does. Escape empties the box | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SkillsTab.tsx "No skills match your search" · fe:data/skills.ts "The search box: every word, in any order, in the name or the description." |
| screen.settings.skills-list | Skills with the count of skills listed; Reusable instructions that teach us how you work — added by you or shared by your workspace. on one line, cut with … when long; a table with Skill, Last Updated (3h ago, 12d ago, 1mo ago) and Author (You, or Admin for someone else's), newest change first. A spinner while it loads; No skills yet when there are none; The skills could not be loaded. Close Settings and open it again. when the read fails | Skills, the whole tab under its title | no action: lists Clavia's skills people added (skill.r.kept-on-the-enterprise-chat-object-scoped-to-clavia), never Clavia's own (skill.r.built-in-skills-are-never-listed) | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/settings/SkillsTab.tsx "No skills yet" · fe:data/skills.ts "/** Clavia's skills people added, as the Skills tab lists them. */" |
