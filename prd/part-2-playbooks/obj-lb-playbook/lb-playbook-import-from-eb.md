---
id: obj-lb-playbook.lb-playbook-import-from-eb
kind: action
thing: obj-lb-playbook
verb: create
title: Bring the agent's playbook into ours, after a chat reply
feature: feat.playbooks-build.scope.import-from-eb
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.playbook-chat.reply-done, screen.playbook-chat.reply-card]
started_by: []
touches: [obj-lb-playbook.l.source-eb-playbook, obj-lb-playbook-clause.l.playbook, obj-lb-contract-review-clause.l.playbook-clause]
writes_fields: [obj-lb-playbook.f.playbook-key, obj-lb-playbook.f.name, obj-lb-playbook.f.description, obj-lb-playbook.f.status, obj-lb-playbook.f.version, obj-lb-playbook.f.updated-at, obj-lb-playbook.f.source-eb-playbook-id, obj-lb-playbook.f.source-eb-artifact-id, obj-lb-playbook-clause.f.clause-key, obj-lb-playbook-clause.f.playbook, obj-lb-playbook-clause.f.section, obj-lb-playbook-clause.f.section-order, obj-lb-playbook-clause.f.clause-order, obj-lb-playbook-clause.f.title, obj-lb-playbook-clause.f.covers, obj-lb-playbook-clause.f.starting-position, obj-lb-playbook-clause.f.not-acceptable, obj-lb-playbook-clause.f.fallback-1, obj-lb-playbook-clause.f.fallback-2, obj-lb-playbook-clause.f.fallback-3, obj-lb-playbook-clause.f.fallback-4]
writes_history: []
edits_kinds: []
reads: [e-playbook, obj-lb-playbook-clause]
status: draft
old_ids: [obj-lb-playbook.lb-playbook-import-from-eb.r.only-the-owner-imports-into-a-playbook -> obj-lb-playbook.lb-playbook-import-from-eb.r.any-editor-imports-into-the-playbook]
---

# Bring the agent's playbook into ours, after a chat reply

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-lb-playbook-import-from-eb.md](../../answers/obj-lb-playbook-lb-playbook-import-from-eb.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In a playbook's chat, the agent keeps its own copy of the playbook (e-playbook). When a reply ends,
or when the person clicks the reply's playbook card, the browser calls `LB | playbook.import_from_eb`
with the canvas id the reply names. The automation maps the agent's sections and clauses onto our
clause rows. A first import makes a new draft; a later one updates the same playbook, found by
`source_eb_playbook_id`.

**Version 7 is deployed, and it is the export quoted here** (LB-306). It refuses an anonymous
caller before it reads anything (be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "Sign in to import playbooks. An anonymous caller cannot import, and nothing was written."),
finds our playbook by `source_eb_playbook_id` alone, and reads the clause rows of these playbooks
only, page by page. The PM decided an import writes no version row
(obj-lb-playbook-version.r.a-version-is-made-only-on-publish-and-duplicate), and v7 writes none
(be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "It writes no version: a version is what a publish takes").

The newer-wins check is in the browser, not in the automation. Before the call, until LB-765 the
browser also wrote our row itself to tag it, with no server check
(obj-lb-playbook.lb-playbook-import-from-eb.r.the-browser-tags-our-row-first, removed); since
LB-765 it calls `set_source_eb` on `LB | playbook.edit` instead
(obj-lb-playbook.r.every-write-checks-the-editor).

## 2. Rules

#### obj-lb-playbook.lb-playbook-import-from-eb.r.the-newer-one-wins-with-no-warning · The agent's playbook is brought in only when it is newer, and then it wins with no warning
**When** a reply ends and its canvas names an agent playbook, **the system shall** bring it in only when its canvas is newer than our playbook's last change, and then write it over our playbook with no warning.

```rule
id: obj-lb-playbook.lb-playbook-import-from-eb.r.the-newer-one-wins-with-no-warning
ears: event
uses: [obj-lb-playbook.f.updated-at]
cases: [same-time]
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.e-playbook-import-wins-when-newer]
examples: [obj-lb-playbook.lb-playbook-import-from-eb.x.the-agent-adds-a-clause, obj-lb-playbook.lb-playbook-import-from-eb.x.an-older-canvas-is-left]
proofs: []
sources:
  - pm:answers.md "the agent's playbook is brought in only when its canvas is newer than our last save, and the newer one wins, with no warning"
  - fe:clavia/playbooks/ImportAgentPlaybook.tsx "if (!askedHere && !(agent.at > (pb.updated_at ?? 0))) return"
```

Today the browser also brings in a canvas that arrived after the page opened even when it is older
than our last change (the `askedHere` path), so there the older copy wins. That is a code gap,
f.playbook-import-older-copy-when-asked.

#### obj-lb-playbook.lb-playbook-import-from-eb.r.the-browser-tags-our-row-first · Until LB-765, before the first import into a playbook, the browser tagged our row itself
**The system shall not** let the browser tag our row with the agent playbook's id itself. Until LB-765 it did: first the sheet's typing was saved, then the browser read our row again and wrote it itself with only that id changed, and only then called the import. Since LB-765 the browser calls `set_source_eb` on `LB | playbook.edit` instead, before the import, and saves the sheet's typing first the same way.

```rule
id: obj-lb-playbook.lb-playbook-import-from-eb.r.the-browser-tags-our-row-first
ears: ubiquitous
uses: [obj-lb-playbook.f.source-eb-playbook-id]
cases: [who-may]
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-import-from-eb.x.the-agent-adds-a-clause]
proofs: []
sources:
  - fe:clavia/playbooks/ImportAgentPlaybook.tsx "if (!isNew && pb && pb.source_eb_playbook_id !== agent.entityId) {"
  - fe:clavia/playbooks/ImportAgentPlaybook.tsx "await editPlaybook({ source_eb_playbook_id: agent.entityId })"
```

Since LB-765 this write goes through the editor check the PM asked for
(obj-lb-playbook.r.every-write-checks-the-editor): fe:clavia/playbooks/ImportAgentPlaybook.tsx "await edit(setSourceEbInput(playbookKey, agent.entityId))". The gap f.playbook-writes-skip-the-editor-check is closed for this field.

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-new-agent-playbook-makes-a-new-draft · A first import makes a new draft
**When** no playbook of ours holds the agent playbook's id, **the system shall** make a new draft with the key `eb-` and the agent's name in lower case with dashes (a number added when taken), the agent's name and description, version 1, the time now and both agent ids; the person who ran it owns it, and the chat moves onto it.

```rule
id: obj-lb-playbook.lb-playbook-import-from-eb.r.a-new-agent-playbook-makes-a-new-draft
ears: event
uses: [obj-lb-playbook.f.playbook-key, obj-lb-playbook.f.source-eb-playbook-id]
cases: [create]
states: [obj-lb-playbook.s.draft]
status: today
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-import-from-eb.x.build-with-ai-makes-a-draft]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "Create the new playbook drafts"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "def base = prefix + slug(ebName)"
  - fe:clavia/playbooks/ImportAgentPlaybook.tsx "if (mode === 'move' || (mode === 'dock' && cannotClose.current)) into(landed.playbook_key)"
```

Who may make a playbook this way is obj-lb-playbook.create.r.only-the-legal-team-creates; who may import into one that exists is obj-lb-playbook.lb-playbook-import-from-eb.r.any-editor-imports-into-the-playbook: the same
rule holds for a playbook the import makes. Today anyone signed in may; only an anonymous caller is refused.

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in · A playbook the agent builds in New Chat is brought in too, and docks beside the chat
**When** a reply in New Chat ends with a playbook the agent built, or a person clicks that reply's playbook card, **the system shall** bring the agent's playbook into ours as the playbook chat does (a first import makes a new draft; a playbook already made from it is followed, and a later change of the agent's asked for here, newer than our last save, updates it) and dock that playbook beside the same conversation, with its Publish, while the chat stays where it is; from the moment the copilot would open its own canvas on the agent's copy, that canvas is closed and our playbook's frame stands in its place until the import lands; while the playbook is docked, each message sends the agent the playbook as it reads now; it **shall not** leave the playbook in the copilot's own canvas, where it is not in Playbooks and cannot be published.

```rule
id: obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in
ears: event
uses: [obj-lb-playbook.f.source-eb-playbook-id]
cases: [create]
states: [obj-lb-playbook.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-import-from-new-chat]
examples: [obj-lb-playbook.lb-playbook-import-from-eb.x.new-chat-builds-a-playbook]
proofs: []
sources:
  - pm:answers.md "run the import in every chat (New Chat too)"
  - fe:clavia/assistant/ClaviaCopilot.tsx "<ImportAgentPlaybook playbookKey={NEW_PLAYBOOK} mountedOn={chatId} generating={generating} openCard={openCard}"
```

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays · In a chat about a request, the agent's playbook is brought in and the chat stays beside its request
**When** a reply in Submit with AI or in a request's Ask Clavia chat ends with a playbook the agent built, **the system shall** bring it into ours (a first import makes a new draft; a later change of the agent's, asked for in this chat and newer than our last save, updates the same playbook), close the copilot's own canvas on the agent's copy, keep the conversation where it is beside its request, and say in a toast that the playbook is saved in Playbooks, with Open; **when** a person clicks that reply's playbook card, **the system shall** move the conversation onto that playbook's chat, with the playbook beside it and its Publish.

```rule
id: obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays
ears: event
uses: [obj-lb-playbook.f.source-eb-playbook-id]
cases: [create, update]
states: [obj-lb-playbook.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-import-from-request-chats]
examples: [obj-lb-playbook.lb-playbook-import-from-eb.x.submit-with-ai-builds-a-playbook]
proofs: []
sources:
  - pm:answers.md "fix the similar gap also"
  - fe:clavia/assistant/AssistantScreen.tsx "<ImportAgentPlaybook playbookKey={NEW_PLAYBOOK} mountedOn={chatId} generating={generating} openCard={openCard} onReply="
  - fe:clavia/playbooks/ImportAgentPlaybook.tsx "return clickCanvasClose(root?.current)"
```

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-later-import-updates-the-same-playbook · A later import writes over the same playbook's name, description and clauses
**When** a playbook of ours already holds the agent playbook's id, **the system shall** set its name, its description, both agent ids and its last change from the agent's copy, write every clause of the agent's copy over the clause row with the same key, and leave its status, version, published version and who can view it as they were.

```rule
id: obj-lb-playbook.lb-playbook-import-from-eb.r.a-later-import-updates-the-same-playbook
ears: event
uses: [obj-lb-playbook.f.source-eb-playbook-id, obj-lb-playbook.f.name]
cases: []
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live]
status: today
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-import-from-eb.x.the-agent-adds-a-clause]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "Refresh the playbooks an earlier import already created"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "Write the clause rows"
```

On a published playbook the change is unpublished work: reviews keep the published version until
the next publish. The agent's tools read the current name and description at once, though
(obj-lb-playbook.r.the-agent-reads-the-current-name-and-description). How the agent's fields map
onto ours (blank `covers` and drafting, joined red lines) is the e-playbook page. Every fallback
the agent's copy holds comes across as its own fallback, in order, folding nothing
(obj-lb-playbook-clause.r.any-number-of-fallbacks); today v7 still puts a fifth and later fallback
into the fourth, one per line, a gap for the developers (f.import-still-folds-the-fifth-fallback).

#### obj-lb-playbook.lb-playbook-import-from-eb.r.an-archived-playbook-takes-no-import · An archived playbook takes no import
**If** a later import would write into a playbook that is archived, **then the system shall** skip it, write nothing for it, and give the reason that it must be restored to a draft first.

```rule
id: obj-lb-playbook.lb-playbook-import-from-eb.r.an-archived-playbook-takes-no-import
ears: unwanted
uses: [obj-lb-playbook.f.status]
cases: [locked]
states: [obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-11-02.playbook-delete-and-archive
questions: [q.obj-lb-playbook-clause-archived-is-read-only]
examples: [obj-lb-playbook.lb-playbook-import-from-eb.x.an-archived-playbook-is-skipped]
proofs: []
sources:
  - pm:answers.md "the clauses of an archived playbook cannot be edited, added or removed; to change it, restore it to a draft first"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "is archived, so this import was not applied. Restore it to a draft first."
```

This is obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only for the import. Since
v7 the import skips an archived playbook and writes nothing for it
(be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "is archived, so this import was not applied. Restore it to a draft first."),
which closes the server half of f.playbook-import-writes-into-archived. The rule stays `decided`
until a release-to-test run proves it.

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-taken-live-name-is-not-brought-in · A name another published playbook holds is not brought in
**If** a later import into a published playbook carries a name that another published playbook already has, **then the system shall** bring in the clauses and the description, keep our playbook's own name, and say that the agent's name is taken.

```rule
id: obj-lb-playbook.lb-playbook-import-from-eb.r.a-taken-live-name-is-not-brought-in
ears: unwanted
uses: [obj-lb-playbook.f.name]
cases: [bad-input]
states: [obj-lb-playbook.s.live]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-import-taken-name]
examples: [obj-lb-playbook.lb-playbook-import-from-eb.x.the-agent-picks-a-taken-name]
proofs: []
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks"
  - pm:answers.md "two live playbooks may not share a name"
```

Names are compared as obj-lb-playbook.rename.r.how-a-live-name-is-compared says. A draft may hold any
name; the check comes when it is published. Since v7 a later import keeps our name when another
playbook already holds the agent's name (be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "Keep our name when the Enterprise Brain name is taken by another playbook."),
and says so in its message. Today's code is wider than this rule: it also keeps our name when the
other playbook is a draft or archived, and it compares the exact text, not case and outer spaces.
So f.playbook-import-ignores-live-names is now that smaller gap. A first import with a taken name
is obj-lb-playbook.lb-playbook-import-from-eb.r.a-first-import-with-a-taken-name.

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-first-import-with-a-taken-name · What a first import does when another playbook already has the agent's name
**When** a first import makes a new draft whose agent name another playbook of ours already holds, **the system shall** do what q.obj-lb-playbook-import-first-taken-name decides. Today it makes the draft under the agent's name and adds a note naming the other playbook.

```rule
id: obj-lb-playbook.lb-playbook-import-from-eb.r.a-first-import-with-a-taken-name
ears: event
uses: [obj-lb-playbook.f.name]
cases: [bad-input]
states: [obj-lb-playbook.s.draft]
status: unknown
decision: none
questions: [q.obj-lb-playbook-import-first-taken-name]
examples: [obj-lb-playbook.lb-playbook-import-from-eb.x.a-first-import-meets-a-taken-name]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "new playbook(s) share their Enterprise Brain name with an existing playbook"
```

No PM answer covers this case. A draft may hold any name until it is published
(obj-lb-playbook.r.live-names-are-unique), so today's way breaks no decided rule; the question asks
whether the note is wanted.

#### obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed · Clauses the agent's copy no longer holds are removed, even one a review cites
**When** a later import runs, **the system shall** delete every clause row of our playbook that the agent's copy no longer holds, even one a contract review cites, since that review goes on reading the clause's pinned wording.

```rule
id: obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed
ears: event
uses: [obj-lb-playbook-clause.f.clause-key]
cases: [cascade]
states: []
status: decided
decision: dec.2026-11-02.playbook-versions-and-history
questions: [q.obj-lb-playbook-replaced-clause-a-review-cites]
examples: [obj-lb-playbook.lb-playbook-import-from-eb.x.a-cited-clause-is-dropped]
proofs: []
sources:
  - pm:answers.md "a clause a review cites is removed from the draft, by hand, by Restore and by the agent's import alike"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "Remove the clause rows the Enterprise Brain playbook no longer holds"
```

The import already does this. Restore does not yet: it keeps a cited clause, which is now the gap
(obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too).

#### obj-lb-playbook.lb-playbook-import-from-eb.r.any-editor-imports-into-the-playbook · Anyone who may edit the playbook may bring the agent's changes into it
**When** a person who may edit the playbook (obj-lb-playbook.c.may-edit) runs a later import, **the system shall** write the agent's copy into that playbook; **if** the person may not edit it, **then it shall** skip it, write nothing for it, and give the reason.

```rule
id: obj-lb-playbook.lb-playbook-import-from-eb.r.any-editor-imports-into-the-playbook
ears: complex
uses: [obj-lb-playbook.c.may-edit]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-31.playbook-publish-follows-chargepoint
questions: [q.playbook-publish-who-edits]
examples: [obj-lb-playbook.lb-playbook-import-from-eb.x.an-editor-is-skipped]
proofs: []
sources:
  - pm:answers.md "besides its owner, anyone who can open the chat behind a playbook may edit it"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "can import into it. Nothing was written for it."
```

**Today the import is the owner's alone**: it skips anyone else with "Only the owner of playbook <key>
can import into it." So an editor who is not the owner works in the chat and the sheet never gets
the change. That is a code gap, f.playbook-import-owner-only. A playbook's chat can already be shared, so
such an editor can exist today.

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-skipped-import-says-why · An import that brings nothing in says why
**If** nothing is brought in, or the call fails, **then the system shall** show "Clavia's playbook could not be brought in", with the skip reason in brackets when there is one, and shall not try again until the agent sends a new canvas.

```rule
id: obj-lb-playbook.lb-playbook-import-from-eb.r.a-skipped-import-says-why
ears: unwanted
uses: []
cases: [not-found, call-fails]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-import-from-eb.x.an-editor-is-skipped]
proofs: []
sources:
  - fe:clavia/playbooks/ImportAgentPlaybook.tsx "could not be brought in"
  - fe:clavia/playbooks/ImportAgentPlaybook.tsx "not retried on the next refresh: the next canvas the agent sends is"
```

Why an agent playbook is skipped (gone, empty, no clause ids) is e-playbook.r.a-gone-agent-playbook-is-skipped.

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-failed-step-leaves-a-part-import · A step that fails after the first write leaves a part import
**If** a later step of the import fails after the playbook row is written, **then the system shall**, today, stop there and leave what it wrote: a new draft with no clauses, or an updated name with the old clauses.

```rule
id: obj-lb-playbook.lb-playbook-import-from-eb.r.a-failed-step-leaves-a-part-import
ears: unwanted
uses: []
cases: [part-done, call-fails]
states: [obj-lb-playbook.s.draft]
status: today
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-import-from-eb.x.the-clause-step-fails]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "Create the new playbook drafts"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "Write the clause rows"
```

The import reads at most 500 playbooks, and says so in its message when there are more
(be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "More than 500 playbooks exist, so a generated key may collide."). Since v7 it reads the
clause rows of the playbooks it imports into page by page, so the old 500 clause row cap is gone
(be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "While more clause rows of these playbooks remain").

## 3. Examples

```example
id: obj-lb-playbook.lb-playbook-import-from-eb.x.the-agent-adds-a-clause
rules: [obj-lb-playbook.lb-playbook-import-from-eb.r.the-newer-one-wins-with-no-warning, obj-lb-playbook.lb-playbook-import-from-eb.r.the-browser-tags-our-row-first, obj-lb-playbook.lb-playbook-import-from-eb.r.a-later-import-updates-the-same-playbook]
case: update
states: [obj-lb-playbook.s.draft]
given:
  - Ana's draft "Vendor MSA" has 12 clauses and was built by hand, so it holds no agent id
when: in its chat Ana asks the agent to add a clause on audit rights, and the reply ends
then:
  - the browser writes "Vendor MSA" with the agent playbook's id, then calls the import
  - "Vendor MSA" now has 13 clauses, the new one on audit rights, and is still a draft at version 1
  - no warning is shown
  - read back: the sheet beside the chat, read again, shows the audit rights clause
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-import-from-eb.x.an-older-canvas-is-left
rules: [obj-lb-playbook.lb-playbook-import-from-eb.r.the-newer-one-wins-with-no-warning]
case: same-time
states: [obj-lb-playbook.s.draft]
given:
  - the agent's last canvas for "Vendor MSA" is from 10:00
  - Ana edited a clause on the sheet at 10:05
when: Ana opens the chat again at 10:10
then:
  - nothing is brought in, and Ana's edit of 10:05 stays
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-import-from-eb.x.build-with-ai-makes-a-draft
rules: [obj-lb-playbook.lb-playbook-import-from-eb.r.a-new-agent-playbook-makes-a-new-draft]
case: create
states: [obj-lb-playbook.s.draft]
given:
  - Ana starts Build with AI and asks for a SaaS reseller playbook
when: the agent's reply ends with a playbook named "SaaS Reseller" of 9 clauses in 3 sections
then:
  - a new draft with key eb-saas-reseller exists, owned by Ana, at version 1, with 9 clauses
  - the chat moves onto it and docks it beside the conversation
  - read back: the Playbooks list, read again, shows "SaaS Reseller" under Yours as a Draft with 9 clauses
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-import-from-eb.x.an-archived-playbook-is-skipped
rules: [obj-lb-playbook.lb-playbook-import-from-eb.r.an-archived-playbook-takes-no-import]
case: locked
states: [obj-lb-playbook.s.archived]
given:
  - Ana's "SaaS Reseller" is archived, and its chat is still open
when: the agent replies with a change, which runs obj-lb-playbook.lb-playbook-import-from-eb
then:
  - the import is skipped with the reason that it must be restored to a draft first
  - read back: the sheet, read again, is unchanged
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-import-from-eb.x.the-agent-picks-a-taken-name
rules: [obj-lb-playbook.lb-playbook-import-from-eb.r.a-taken-live-name-is-not-brought-in]
case: bad-input
states: [obj-lb-playbook.s.live]
given:
  - "NDA" and Ana's "SaaS Reseller" are both published
when: the agent renames its copy of "SaaS Reseller" to "NDA" and changes a clause, and the reply ends
then:
  - the clause change is brought in, and the name stays "SaaS Reseller"
  - the screen says the name "NDA" is taken by another published playbook
  - read back: the Playbooks list, read again, still shows "SaaS Reseller"
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-import-from-eb.x.a-cited-clause-is-dropped
rules: [obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed]
case: cascade
states: [obj-lb-playbook.s.live]
given:
  - "SaaS Reseller" is published, and a contract review cites its clause "Liability cap"
when: Ana asks the agent to drop "Liability cap", and the reply ends
then:
  - the clause row "Liability cap" is deleted
  - the review goes on, and shows "Liability cap" as worded in the version it pinned
  - read back: the sheet, read again, has no "Liability cap"
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-import-from-eb.x.an-editor-is-skipped
rules: [obj-lb-playbook.lb-playbook-import-from-eb.r.any-editor-imports-into-the-playbook, obj-lb-playbook.lb-playbook-import-from-eb.r.a-skipped-import-says-why]
case: who-may
states: [obj-lb-playbook.s.draft]
given:
  - "SaaS Reseller" is Ana's, made by an import
  - Ben may open its chat, so he may edit it; Sam may see it and may not open its chat
when: Ben asks the agent for a change and the reply ends; then Sam's direct call runs the import
then:
  - Ben's change is brought into "SaaS Reseller"
  - Sam's import is skipped with a reason, and Sam sees "Clavia's playbook could not be brought in" with it
  - read back: the sheet, read again, has Ben's change and nothing from Sam
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-import-from-eb.x.the-clause-step-fails
rules: [obj-lb-playbook.lb-playbook-import-from-eb.r.a-failed-step-leaves-a-part-import]
case: part-done
states: [obj-lb-playbook.s.draft]
given:
  - Ana starts Build with AI, and the agent's playbook has 9 clauses
when: the new draft row is written and the clause step fails
then:
  - today a draft with no clauses exists, and the screen says Clavia's playbook could not be brought in
  - read back: the Playbooks list, read again, shows the draft with 0 clauses
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-import-from-eb.x.a-first-import-meets-a-taken-name
rules: [obj-lb-playbook.lb-playbook-import-from-eb.r.a-first-import-with-a-taken-name]
case: bad-input
states: [obj-lb-playbook.s.draft]
given:
  - a playbook of ours is already named "Mutual NDA"
when: Ana starts Build with AI, and the agent's new playbook is also named "Mutual NDA"
then:
  - today a new draft named "Mutual NDA" is made, and the message notes that its name is shared with the other playbook
  - read back: the Playbooks list, read again, shows two playbooks named "Mutual NDA"
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-import-from-eb.x.new-chat-builds-a-playbook
rules: [obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in]
case: create
states: [obj-lb-playbook.s.draft]
given:
  - Ana, a lawyer, is in New Chat, and no playbook of ours holds a Buy-Side Mutual NDA
when: Ana asks Clavia to create a buy-side Mutual NDA playbook, and the reply ends with its playbook card
then:
  - a new draft "Buy-Side Mutual NDA Negotiation Playbook" is made, owned by Ana
  - the conversation stays where it is, and the playbook docks beside it with Publish in its header
  - the copilot's own canvas on the agent's copy is never shown: our playbook's frame stands in its place until the import lands
  - read back: the Playbooks list shows "Buy-Side Mutual NDA Negotiation Playbook" as a draft
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-import-from-eb.x.submit-with-ai-builds-a-playbook
rules: [obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays]
case: create
states: [obj-lb-playbook.s.draft]
given:
  - Ana, a lawyer, is in Submit with AI with a new request beside the chat, and no playbook of ours holds a Software License Agreement playbook
when: Ana asks Clavia to create a licensee-side software license playbook, and the reply ends with its playbook card
then:
  - a new draft "Software License Agreement Playbook (Licensee)" is made, owned by Ana
  - the copilot's own canvas closes, the conversation stays in Submit with AI, and the request is still beside it
  - a toast says "Software License Agreement Playbook (Licensee) is saved in Playbooks." with Open
  - read back: the Playbooks list shows "Software License Agreement Playbook (Licensee)" as a draft
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-playbook.l.source-eb-playbook | obj-lb-playbook.l.source-eb-playbook | keep | set by the first import and kept after it; a later import finds our playbook by it | obj-lb-playbook.lb-playbook-import-from-eb.r.a-later-import-updates-the-same-playbook | today | see obj-lb-playbook.lb-playbook-import-from-eb.r.a-later-import-updates-the-same-playbook |
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-playbook-clause.l.playbook | obj-lb-playbook-clause.l.playbook | cascade | our clause rows follow the agent's copy: new ones are written, changed ones written over, and dropped ones removed | obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed | decided | see obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed |
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-contract-review-clause.l.playbook-clause | obj-lb-contract-review-clause.l.playbook-clause | keep | The review clause keeps the removed clause's key and reads its wording from the version it pinned. The store holds that key with a foreign key, so the foreign key must let the clause row go (f.review-clause-fk-blocks-clause-delete) | obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed | decided | see obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed |

## 5. People part way through
None: a playbook has no part-way state (obj-lb-playbook, section 4). A review under way uses its
pinned published version, which the import never changes.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook.lb-playbook-import-from-eb.k.same-time | same-time | obj-lb-playbook.lb-playbook-import-from-eb.x.an-older-canvas-is-left |
| obj-lb-playbook.lb-playbook-import-from-eb.k.copy | copy | n/a: a copy holds no agent id, so no import ever writes into it (obj-lb-playbook.lb-playbook-duplicate) |
| obj-lb-playbook.lb-playbook-import-from-eb.k.outside | outside | n/a: the agent's playbook is read inside the same tenant, and nothing is sent anywhere |
| obj-lb-playbook.lb-playbook-import-from-eb.k.who-may | who-may | obj-lb-playbook.create.r.only-the-legal-team-creates |
| obj-lb-playbook.lb-playbook-import-from-eb.k.time | time | obj-lb-playbook.lb-playbook-import-from-eb.r.the-newer-one-wins-with-no-warning |
| obj-lb-playbook.lb-playbook-import-from-eb.k.part-done | part-done | obj-lb-playbook.lb-playbook-import-from-eb.r.a-failed-step-leaves-a-part-import |
| obj-lb-playbook.lb-playbook-import-from-eb.k.call-fails | call-fails | obj-lb-playbook.lb-playbook-import-from-eb.r.a-skipped-import-says-why |
| obj-lb-playbook.lb-playbook-import-from-eb.k.changed-while-open | changed-while-open | obj-lb-playbook.lb-playbook-import-from-eb.r.the-browser-tags-our-row-first |
| obj-lb-playbook.lb-playbook-import-from-eb.k.empty-input | empty-input | e-playbook.r.a-gone-agent-playbook-is-skipped |
| obj-lb-playbook.lb-playbook-import-from-eb.k.deleted-link | deleted-link | e-playbook.r.a-gone-agent-playbook-is-skipped |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-import-from-eb.t.not-brought-in | screen.playbook-chat.reply-done | Clavia's playbook could not be brought in (<reason>). | nothing was written for it; it is not tried again until the agent sends a new canvas | obj-lb-playbook.lb-playbook-import-from-eb.r.a-skipped-import-says-why | yes |
| obj-lb-playbook.lb-playbook-import-from-eb.t.silent-overwrite | screen.playbook-chat.reply-done | (nothing) | the agent's copy is written over ours with no word on screen, which the PM chose | obj-lb-playbook.lb-playbook-import-from-eb.r.the-newer-one-wins-with-no-warning | yes |

## 8. Open questions

```question
id: q.e-playbook-import-wins-when-newer
blocks: [obj-lb-playbook.lb-playbook-import-from-eb.r.the-newer-one-wins-with-no-warning]
ask: When the agent's playbook and ours both changed, which one wins, and is the person warned?
options: [as today: the agent's is brought in only when its canvas is newer than our last save, and the newer one wins, with no warning (recommended); ask the person each time]
recommended: as today: the agent's is brought in only when its canvas is newer than our last save, and the newer one wins, with no warning (recommended)
default_if_no_answer: as today: the agent's is brought in only when its canvas is newer than our last save, and the newer one wins, with no warning (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "the agent's playbook is brought in only when its canvas is newer than our last save, and the newer one wins, with no warning". dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.obj-lb-playbook-import-taken-name
blocks: [obj-lb-playbook.lb-playbook-import-from-eb.r.a-taken-live-name-is-not-brought-in]
ask: A later import sets a published playbook's name from the agent's copy. If that name is another published playbook's, what happens?
options: [bring the rest in, keep our name, and say the name is taken (recommended); refuse the whole import]
recommended: bring the rest in, keep our name, and say the name is taken (recommended)
default_if_no_answer: bring the rest in, keep our name, and say the name is taken (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the recommended option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.obj-lb-playbook-import-first-taken-name
blocks: [obj-lb-playbook.lb-playbook-import-from-eb.r.a-first-import-with-a-taken-name]
ask: A first import makes a new draft. If another playbook of ours already has the agent's name, what happens? Today the draft takes the agent's name, and the import's message notes the clash.
options: [make the draft under the agent's name and note the clash, as today (recommended); make the draft under the agent's name with no note; add a number to the new draft's name]
recommended: make the draft under the agent's name and note the clash, as today (recommended)
default_if_no_answer: make the draft under the agent's name and note the clash, as today (recommended)
door: two-way
who: the PM team
status: open
answer: none
```

```question
id: q.obj-lb-playbook-import-from-new-chat
blocks: [obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in]
ask: When the agent builds a playbook in New Chat, is it brought into ours, and does the chat move onto the playbook's chat or keep the playbook docked beside it?
options: [bring it in and dock it beside the same chat, which stays where it is (recommended); bring it in and move the conversation onto that playbook's chat, as Build with AI's chat does; leave it in the copilot's own canvas, not in Playbooks and with no Publish]
recommended: bring it in and dock it beside the same chat, which stays where it is
default_if_no_answer: bring it in and dock it beside the same chat, which stays where it is
door: two-way
level: edge
who: [product]
status: answered
answer: bring it in and dock it beside the chat, the recommended option — pm:answers.md "the main flicker is when the url changes". First decided as a move onto the playbook's chat (pm:answers.md "run the import in every chat (New Chat too)", Atlas LB-633); Sujal Aggarwal changed it on 2026-11-13 after the move remounted the chat and flickered.
```

```question
id: q.obj-lb-playbook-import-from-request-chats
blocks: [obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays]
ask: When the agent builds a playbook in a chat about a request (Submit with AI, a request's Ask Clavia), is it brought into ours, and does the chat move onto the playbook's chat as New Chat's does?
options: [bring it in, keep the chat beside its request, and offer the playbook in a toast; its card opens the playbook's chat (recommended); bring it in and move the chat onto the playbook's chat, as New Chat does; leave it in the copilot's own canvas]
recommended: bring it in, keep the chat beside its request, and offer the playbook in a toast; its card opens the playbook's chat
default_if_no_answer: bring it in, keep the chat beside its request, and offer the playbook in a toast; its card opens the playbook's chat
door: two-way
level: edge
who: [product]
status: answered
answer: bring it in and keep the chat beside its request, the recommended option — pm:answers.md "fix the similar gap also". Sujal Aggarwal asked for it on 2026-11-13 after LB-633, for the chats that showed the same miss as New Chat.
```
