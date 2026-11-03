---
who: <your name>
date: <yyyy-mm-dd>
---

<!-- The request for a new app or a new feature, in your own words. Copy this file to
     <work>/pm/request-<date>.md. No design is needed: write each screen in words.
     Write what a person sees and does. Leave out how it is built and the rare cases: the agent
     writes those into the book and asks you about them later, the main ones first.
     Example lines below are from a made-up legal app. Replace them. -->

# <Feature name>

## What it is for
<One or two sentences: who uses it, and what they get done.>
EXAMPLE: A lawyer keeps a playbook of the clauses their firm accepts, and checks a contract against it.

## Who uses it
- <role>: <what they may do>
EXAMPLE: - Lawyer: makes and changes playbooks.
EXAMPLE: - Reviewer: reads playbooks, changes nothing.

## Screens
<!-- One block per screen, and one per pop-up. For each control: its words, and what happens. -->

### <Screen name>
Shows: <what is on it, top to bottom>
- **<Control words>**: <what happens when a person uses it>
When it is empty: <what a person sees>

EXAMPLE:
### Playbook
Shows: the playbook name, then its sections in order, each with its clauses.
- **Add section**: a new empty section appears at the end, its name ready to type.
- **Add clause**: a new clause appears at the end of that section.
- **Drag a section or a clause**: it moves; the new order is saved.
- **Delete section**: opens the Delete section pop-up.
When it is empty: "No sections yet" and an Add section button.

### Delete section pop-up
Shows: "Delete <section name> and its <n> clauses?"
- **Delete**: the section and its clauses go; the playbook shows without them.
- **Cancel**: the pop-up closes; nothing changes.

## Not in this feature
- <what a person might expect, and is left out for now>
