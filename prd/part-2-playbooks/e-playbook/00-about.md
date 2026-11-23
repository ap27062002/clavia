---
id: e-playbook
kind: thing
title: The agent's playbook
part: part-2-playbooks
features: [feat.playbooks-build]
stored_as: e_playbook
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# The agent's playbook

## 1. What it is
The agent's own copy of a playbook, in the platform's `e_playbook` record. When a person builds or
changes a playbook in its chat, the agent saves what it built here, not in this app's playbook
(fe:clavia/playbooks/PlaybookAgentThread.tsx "The agent saves what it builds as its own `e_playbook` record, named in its").
This app only reads it, inside obj-lb-playbook.lb-playbook-import-from-eb, and copies it into
obj-lb-playbook and obj-lb-playbook-clause.

It is not the same as this app's playbook. It has its own shape, it has no versions and no audience,
and this app has no action that writes it. The repo has no schema for it: the shape below is what
the import reads (be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "object_type"). The agent behind the chat,
`clavia_agent`, has no export in the repo, so how the agent writes it cannot be quoted.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| e-playbook.f.record-id | record id | `id` | text | yes | no | n/a: the row's own record id, not a link to another record | the id the agent's reply names in its canvas. This app keeps it in obj-lb-playbook.f.source-eb-playbook-id | fe:clavia/playbooks/agentPlaybook.ts "data?.entityType !== 'e_playbook'" |
| e-playbook.f.name | name | `name` | text | no | no | n/a: words, not an id | the playbook's name. When it is blank the import uses the canvas's name | be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "def ebName = txt(ebp['name'])" |
| e-playbook.f.description | description | `description` | text | no | no | n/a: words, not an id | the playbook's description | be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "def ebDescription = txt(ebp['description'])" |
| e-playbook.f.sections | sections | `sections` | json | no | no | n/a: keys are title, clauses[].id, clauses[].title, clauses[].startingPosition, clauses[].notAcceptable, clauses[].fallbacks; clauses[].id is the agent's own handle for a clause inside this record, not the id of another record | the playbook's sections in order, each with a title and its clauses. A clause has an id, a title, a starting position, a list of positions not accepted, and a list of fallbacks. A blank section title is read as "General". A section with no clauses is skipped | be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "def sections = asList(ebp['sections'])" · be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "def fallbacks = asList(c['fallbacks'])" |
| e-playbook.f.rules | rules (older shape) | `rules` | json | no | no | n/a: keys are id, title, startingPosition, notAcceptable, fallbacks, the same clause keys as in sections; id is the agent's own handle for a clause, not the id of another record | an older record's clauses as one flat list, with no sections. Read only when `sections` is empty, as one section named "General" | be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "A v2 record carries sections[]; a v1 record carries a flat rules[], which" |

How each field lands in this app is the import's rule, on obj-lb-playbook.lb-playbook-import-from-eb.
In short: the clause id becomes the clause key's end, the starting position becomes the Starting
Position, the positions not accepted are joined one per line, every fallback comes across as its
own fallback, in order (obj-lb-playbook-clause.r.any-number-of-fallbacks; today the deployed import
fills Fallback 1 to 4 and folds the fifth and later into Fallback 4, a gap,
f.import-still-folds-the-fifth-fallback), and the drafting wording and `covers` are left blank.

## 3. States
None: the import reads no status from this record, and this app knows of none.

## 4. Part-way states
None: nobody moves through the agent's playbook over time.

## 5. Part-way things that reach it
None: this thing has no part-way state.

## 6. Links it stores
None: the import reads no id of another record from it. The clause ids inside `sections` and `rules`
are the agent's own handles inside this one record, and this app turns each into the end of a new
clause key.

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| obj-lb-playbook.l.source-eb-playbook | [obj-lb-playbook](../obj-lb-playbook/00-about.md) | id only | keep e-playbook.r.a-gone-agent-playbook-is-skipped | n/a: the agent's playbook has no archived state this app knows of | n/a: the agent's playbooks are never merged by this app |

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-duplicate (Copy a playbook (Duplicate, or Clone)) | obj-lb-playbook.l.source-eb-playbook | clear | the copy holds no agent playbook id, so an import never writes into it | obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries | [open](../../answers/obj-lb-playbook-lb-playbook-duplicate.md) |
| obj-lb-playbook.lb-playbook-import-from-eb (Bring the agent's playbook into ours, after a chat reply) | obj-lb-playbook.l.source-eb-playbook | keep | set by the first import and kept after it; a later import finds our playbook by it | obj-lb-playbook.lb-playbook-import-from-eb.r.a-later-import-updates-the-same-playbook | [open](../../answers/obj-lb-playbook-lb-playbook-import-from-eb.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: no test on this record is shared by two rules.

## 9. Always-true rules

#### e-playbook.r.the-agent-writes-it-and-this-app-only-reads-it · The agent writes its own playbook; this app only reads it, to bring it in
**The system shall** leave the agent's playbook to the agent: this app never creates, changes or deletes an `e_playbook` record, and reads one only when it brings it in, by the id the agent's reply names in its canvas.

```rule
id: e-playbook.r.the-agent-writes-it-and-this-app-only-reads-it
ears: ubiquitous
uses: []
cases: []
states: []
status: today
decision: none
questions: []
examples: [e-playbook.x.an-agent-reply-names-its-playbook]
proofs: []
sources:
  - fe:clavia/playbooks/PlaybookAgentThread.tsx "The agent saves what it builds as its own `e_playbook` record, named in its"
  - fe:clavia/playbooks/agentPlaybook.ts "The agent's own playbook record in the NEWEST reply canvas, with when that reply was written."
  - be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "object_type"
```

Before each turn the chat sends the agent the playbook as it reads now in this app, edits by hand
included, so the agent starts from it and not from its own last copy
(fe:clavia/playbooks/agentPlaybook.ts "The playbook as it reads now, for the agent."). When the
agent's copy wins over this app's is the import's rule (q.e-playbook-import-wins-when-newer, on
obj-lb-playbook.lb-playbook-import-from-eb).

```example
id: e-playbook.x.an-agent-reply-names-its-playbook
rules: [e-playbook.r.the-agent-writes-it-and-this-app-only-reads-it]
case: read
states: []
given:
  - Ana asks the agent, in the chat of "Vendor MSA", to add a clause on audits
when: the agent's reply ends with a playbook canvas
then:
  - the reply's canvas names the agent's `e_playbook` record
  - this app reads that record once, to bring it in, and writes nothing to it
proof: none
```

#### e-playbook.r.a-gone-agent-playbook-is-skipped · An agent's playbook that is gone, empty or has no clause ids is skipped with a reason
**If** the agent's playbook cannot be read, holds no clauses, or holds no clause with an id, **the system shall** skip it, write nothing for it, and give the reason; this app's playbook keeps the id it stored and stays as it was.

```rule
id: e-playbook.r.a-gone-agent-playbook-is-skipped
ears: unwanted
uses: []
cases: [link, empty-input, not-found]
states: []
status: today
decision: none
questions: []
examples: [e-playbook.x.the-agent-copy-was-deleted]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "The Enterprise Brain playbook record was not found, or is not readable by the user running the import."
  - be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "The Enterprise Brain playbook holds no clauses, so there is nothing to import."
  - be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "Every clause in the Enterprise Brain playbook is missing an id, so none can be keyed."
  - fe:clavia/playbooks/ImportAgentPlaybook.tsx "toast(`Clavia's playbook could not be brought in"
```

```example
id: e-playbook.x.the-agent-copy-was-deleted
rules: [e-playbook.r.a-gone-agent-playbook-is-skipped]
case: link
states: []
given:
  - "Vendor MSA" was brought in from the agent's playbook E1
  - E1 has since been deleted on the platform
when: a reply in the chat of "Vendor MSA" names E1 again, and the app tries to bring it in
then:
  - a message says Clavia's playbook could not be brought in, with the reason
  - "Vendor MSA" and its clauses are unchanged, and it still holds the id of E1
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | n/a: the agent makes it; no action of this app creates one | fe:clavia/playbooks/PlaybookAgentThread.tsx "The agent saves what it builds as its own `e_playbook` record, named in its" |
| update | n/a: the agent changes it; this app only reads it | fe:clavia/playbooks/PlaybookAgentThread.tsx "The agent saves what it builds as its own `e_playbook` record, named in its" |
| delete | n/a: no action of this app deletes one | be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "object_type" |
| archive | n/a: this app knows of no archived state for it | be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "object_type" |
| restore | n/a: nothing to restore; this app never deletes one | be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "object_type" |
| move | n/a: this app never moves one | be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "object_type" |
| copy | n/a: this app never copies one; it copies its content into this app's playbook, which is obj-lb-playbook.lb-playbook-import-from-eb | be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "Imports Enterprise Brain playbook artifacts as Clavia playbook drafts." |
| merge | n/a: this app never merges two | be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "object_type" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| e-playbook.history.none | n/a: this app has no action that writes it | none: this app writes no history row about the agent's playbook. Bringing it in writes this app's playbook and clauses, and their history rule is on obj-lb-playbook | n/a: no history row is written, so no field is copied into one | n/a: no history row is written, so there is no copied name to read back | n/a: nothing is kept by this app; see the keep rule below | be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "It writes no version: a version is what a publish takes (LB-209)." |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| e-playbook.keep.the-agents | The agent's playbook is kept by the platform for the agent. This app keeps it for no time and erases nothing of it. This app's playbook keeps only its id, which stays after the record is gone. It holds no personal field | n/a: no duty in part-0-front/goals-duties-cost.md names the agent's playbook | fe:clavia/playbooks/PlaybookAgentThread.tsx "The agent saves what it builds as its own `e_playbook` record, named in its" |

## 13. Conflicts
None: only the import reads this record in this app, and only one version of the import is quoted.

## 14. Open questions
None: nothing is open here. When the agent's copy wins is answered on the import's page.
