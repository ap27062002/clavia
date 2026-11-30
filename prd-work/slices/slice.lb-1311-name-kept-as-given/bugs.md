---
slice: slice.lb-1311-name-kept-as-given
kind: bugs
---

# Bugs: slice.lb-1311-name-kept-as-given

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.other-sides-name-swapped-for-a-lookup-company | S1 | Submit with AI changed the other side's name to one from the list its web lookup found: a person whose company was not among them had their own words replaced, and the draft's counterparty was not what they wrote (Atlas LB-1311, automated QA run of 2026-11-28, decided by engineering (Harshal Kotti) on 2026-11-30) | be:.claude/skills/intake-drafting/SKILL.md "companies you found as the options" | code | book is right: legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given | n/a | n/a |
