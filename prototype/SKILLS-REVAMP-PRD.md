# Skills revamp: Product Requirements

Status: draft for PM review · 15 December 2026
Behaviour reference: the Skills module in this prototype (`src/skills.js`, `src/skill-new.js`, `src/settings-skills.js`, `src/flows.js`)
UI reference: `skills-v2/` (the screens artifact Apoorva Ankit handed over on 15 Dec 2026)

This is written from the prototype. Under the repo rules, prototype behaviour is not decided until a
PM confirms it, so treat section 10 as the questions to answer before this goes into the product book
(`prd/`). Everything in sections 4 to 8 reads "the prototype does X"; it becomes a rule only when a PM
answer confirms it.

## 1. Problem
A lawyer who has a good way of doing one piece of work (checking a supplier NDA, drafting a board
resolution) has nowhere to write it down once. The way lives in a colleague's head, a saved prompt, or
a playbook that was never meant to carry steps. Every run starts from a blank chat and comes out a
little different. Skills that do exist sit in three places (a prompt library, a workflow builder, an
agent store) and nobody can say who owns one, who may run it, or which version is live.

## 2. Goal
A lawyer can describe a piece of legal work in the chat, answer a few questions, and get a skill they
can try, publish and share. A team can see every skill in one list in Settings, decide who can run
each, and trust that what runs is the published version.

**Success looks like:** a lawyer creates a skill by describing it, answers fewer than ten questions,
publishes it, and a colleague runs it from `/` in a chat, with the result filed as an artifact.

## 3. Users
- **Skill author (lawyer or PM):** describes the work, answers the questions, edits, publishes.
- **Runner (lawyer, or anyone the skill is open to):** runs a published skill from a chat.
- **Workspace admin:** sees all skills in Settings, sets who can use each, unpublishes, deletes.

## 4. What a skill is
One object, not three. A skill holds:

| Part | What it is |
|---|---|
| Name and about | what it is called, and when to use it, in one line |
| What it needs from you | the inputs asked for at the start of each run (a document, facts of the deal, a question) |
| Steps | numbered lines of plain English; a step can point at a playbook, template or Vault item |
| What it leans on | the playbooks, templates and Vault documents it follows |
| What it hands back | one of Redline, Draft, Memo, Table, Checklist, Answer |
| Who can use it | Only me · Legal team · Everyone at the company (they can run it, not read it) |
| Area | the practice area it belongs to |
| Status | Draft or Published; a published skill with unpublished edits keeps running its last published version |
| Versions and runs | every published version with who changed what; every run with who ran it and on what |

A skill exports as a `SKILL.md` and can be uploaded from one.

## 5. The flows
Journeys listed under **Skills** in the Flows menu, plus the ones a person meets without the menu.

| # | Flow | What happens |
|---|---|---|
| F1 | **Create from a description** | In any chat the person says "create a skill that ...". Clavia reads the kind of work, names the playbook or template that could be the standard, asks its questions (section 6), then drafts the skill beside the chat. |
| F2 | **Create without saying what for** | "I want to create a skill". Clavia first asks what the skill is for, then continues as F1. |
| F3 | **Build with AI from Settings** | New Skill > Build with AI opens the create page: say what it is for, then the chat asks its questions. |
| F4 | **Upload a Skill** | New Skill > Upload a Skill takes a `SKILL.md`, then it is edited here or in chat. |
| F5 | **Build manually** | New Skill > Build Manually opens a blank draft owned by the person; they write the steps. |
| F6 | **Save the draft** | The drafted skill opens beside the chat as its file (`check-supplier-nda.md`). Saving puts it into Skills as a draft. A skill started and never written in is not kept. |
| F7 | **Change it from the chat** | Once saved, the chat is the skill's own: add, change or remove a step, rename. Edit with chat is also a button on the skill's page. |
| F8 | **Try, then publish** | A draft can be tried (Try Skill). Publish is a deliberate act, shown in the header only while there is something to publish. Editing a published skill leaves the published version running until Publish Changes. |
| F9 | **Run** | Run Skill is New Chat with the skill already in the box; `/` finds any published skill in any composer. A run that hands back a redline, memo, draft or checklist writes a document; a table writes a spreadsheet; Answer writes nothing, the answer is the message. The artifact opens beside the chat, is filed in Artifacts, and the skill's Runs list names it. |
| F10 | **Add from the library** | Clavia's own skills can be added to the workspace; each lands as the person's own draft. |
| F11 | **Versions** | Every published version keeps what it said and can be restored. |

## 6. The questions
Creating by chat asks as little as it can. A question is asked only when the description or the
person's attached materials cannot answer it. Each is a card, one at a time, with a pager
(`1 of N`, previous, next, close), numbered options, one marked **Recommended**, **Something else**
(free text) and **Skip**. Skip takes the Recommended option. Saying "draft it" takes every
Recommended answer at once. Each card's subtitle reasons from the answer before it.

**Scope first (only if the description left it out)**
1. What kind of task is it? Review against a standard · Drafting from a template · Research and analysis · Extraction and summarising.
2. Which documents does it handle? NDA · MSA · Lease · Employment · other.

**Then, by kind.** Not every kind asks every question:

| Question | Review | Draft | Research | Extract |
|---|:-:|:-:|:-:|:-:|
| What goes in each time? (skipped if the description says) | ✓ | ✓ | ✓ | ✓ |
| Who do you usually act for? (options fit the document: customer/supplier, landlord/tenant, employer/employee, buyer/seller, or "it depends") | ✓ | ✓ | ✓ | |
| Which governing law does it work to? | ✓ | ✓ | ✓ | |
| What is the standard it checks against / what does it draft from / which sources are trusted / which fields to pull out | ✓ | ✓ | ✓ | ✓ |
| What must it never accept without escalating? (red lines) / What must every draft contain? | ✓ | ✓ | | |
| Which few points matter most? | ✓ | | | |
| Do positions change with the deal? (value, counterparty, client) | ✓ | | | |
| How should optional clauses be handled? | | ✓ | | |
| Which facts about the deal change what it does? | ✓ | ✓ | | |
| What should it do when a fact is missing? | ✓ | ✓ | | |
| How should it cite? As of what date should the law be applied? | | | ✓ | |
| What if a field is not in the document? | | | | ✓ |
| What has to go to a person? (senior lawyer, specialist, client, nobody) | ✓ | ✓ | ✓ | ✓ |
| What may it do on its own? | ✓ | ✓ | ✓ | |
| What should it produce every time? | ✓ | | | |
| What should it hand back? (the likely one is first and marked) | ✓ | ✓ | ✓ | ✓ |
| What must it never do, however it is asked? (send, accept changes, say a term is enforceable) | ✓ | ✓ | ✓ | ✓ |

That is 4 to 14 questions depending on kind, and fewer when the description or attached playbook
already answers them. Where the person has a matching playbook or template it is offered as the
Recommended source.

**What the answers write.** The draft is a short `SKILL.md`: when to use it, what it needs, the steps,
what it hands back, and the guardrails the answers imply. The reply says what it drafted and ends:
*"It is a draft. Test it on a document you have already reviewed by hand, then publish it when it
reads right."*

## 7. The settings view
Settings > Workspace > Skills (the side item shows the count of published skills).

- **Header:** "Skills", one line saying how many of the total are published ("which is what anyone can run"), and **New Skill** (Build with AI · Upload a Skill · Build Manually).
- **Tabs:** All · Published · Drafts, each with its count. Drafts only appears when there is one.
- **Search:** over name, about, owner, output, area and steps.
- **List columns:** Skill (name, a Draft pill if unpublished, an amber dot if a published skill has changes waiting, and the about line) · Hands back (with the mark of the artifact it produces) · Who can use it (a dropdown on the row) · Runs (count, or "Never run") · Last updated.
- **Change who can use it from the row.** Only me · Legal team · Everyone at the company. Each change shows a toast with Undo.
- **Row menu:** Run Skill (or Try Skill for a draft) · Open · Duplicate (lands as a draft) · Download as Markdown · Unpublish (published only) · Delete.
- **Unpublish:** the skill becomes a draft; nobody can run it until it is published again. Undo is offered.
- **Delete:** confirms; says how many runs it has had and that the runs it already did stay where they are. Undo is offered.
- **Empty states:** no skills yet (explains what a skill is, offers Build one with AI); nothing in Drafts; nothing published yet; no search match.
- **Opening a skill** goes to its page as an artifact file, full screen; the way back lands in Settings.

## 8. A skill's own page
The brief reads as a document: when to use it, then the steps, with a panel for Details, Runs and
Versions. Header: Edit with chat, Run Skill, Export as .md, Publish / Publish Changes. No Comment,
Export or Publish on the artifact header beyond these. Runs lists who ran it, on what, from where, and
links the artifact each run handed back. Versions lists what was published, by whom and why, and any
can be restored.

## 9. Out of scope for this cut
- The larger skill object in `skills-v2/README.md`: positions table (preferred / fallback / walk-away per clause), "escalate when", an example of the note, a "what it is not for" section. Adopting it is a rewrite of the skill object, not a merge.
- Sharing a skill outside the workspace; a marketplace.
- Scheduled or automatic runs; running a skill from an agent.
- Real model behaviour. The prototype drafts from rules over sample skills.

## 10. Questions for the PM (before this is the book)

| # | Question | Door |
|---|---|---|
| 1 | Who may publish a skill: its author, or only the legal team? Does publishing need a second person? | **one-way (permissions)** |
| 2 | "Everyone at the company can run it, not read it": does a run expose the steps, the playbook positions or the sources in its output? | **one-way (privacy)** |
| 3 | What happens to a run in progress when the skill is unpublished, edited or deleted? | **one-way (people part way through)** |
| 4 | What does a delete erase: the skill only, or its versions and run history? Prototype keeps runs. | **one-way (deleting data)** |
| 5 | Does a skill run with the runner's access to documents, or the author's? | **one-way (permissions, privacy)** |
| 6 | A skill that "may redline into the document" or "never sends": who enforces the guardrails, and what is the proof? | **one-way (law)** |
| 7 | Which of the 14 questions are always asked and which only when materials cannot answer? Is "draft it" (take all Recommended) allowed for a skill that will be shared? | two-way |
| 8 | Does Skip mean "take Recommended" for the red-line and "never do" questions too? | two-way |
| 9 | Should the larger skill object (positions table, escalate-when, example note) replace the current one, and when? | two-way |
| 10 | Is Area a fixed list or free text? Who owns the list? | two-way |
| 11 | Who owns a skill when its author leaves? | two-way |
| 12 | Do published versions have a limit, and can an old one be deleted? | two-way |

## 11. Not decided here
Nothing in this file is a decided rule. The people, skills, playbooks and numbers in the prototype are
sample data. Next step per `CLAUDE.md`: run `write-prd` with this file as the request, so each section
becomes book pages and each question in section 10 becomes a PM question card.
