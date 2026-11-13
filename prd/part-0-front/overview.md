---
id: book.overview
kind: front
title: What Legal Brain is
status: draft
---

# What Legal Brain is

## In one paragraph
Legal Brain is the legal team's front door and workbench. Anyone in the company asks legal for something from wherever they already work — Slack, Teams, Outlook, Salesforce, or Legal Brain itself — and every ask becomes one tracked **request** with an owner, a due date and a status. Clavia, the product's AI, does the first pass on each one: it reads the ask, fills in the details, chases the ones still missing, routes it to the right person and often drafts the first document. Legal works the request on its own page, and the person who asked follows it on a page of their own that needs no seat.

Two lines of that paragraph are promises the code has still to keep: an ask raised in the conversation is not stored anywhere yet, and the drafts on a request wait on file storage. Both are written where they belong, on the feature pages of part-4-requests, rather than smoothed over here.

## What this release ships with
**Intake reads how it behaves out of Settings — which rule routes a request, whether a version needs an approval, who signs for our side — and in this release every one of those rules is switched off.** Only the fallback applies to each: a new request arrives with nobody on it and three working days to run, no approval is ever asked for, and an envelope goes to the fallback signer through DocuSign. Legal approvals are being built, in phase 2 and not now. This is the configuration that ships and not a simplification for writing it down, under [dec.2026-10-30.part-1-ships-with-the-rules-switched-off](../decisions/dec.2026-10-30.part-1-ships-with-the-rules-switched-off.md), and it is said here because it frames every page that follows: read any of them as describing a workspace with its rules off.

What it does not mean is that the decisions are hard-coded. Each one is still asked of Settings, so the day a rule is switched on the behaviour changes and the flow does not.

## The main flow
An ask arrives on a **channel** and becomes a **request**; a **routing rule** decides who owns it, how much Clavia does alone and the soonest it may be due; legal works it through its **activity** thread and its **documents**; and the person who asked watches it on the **requester view**.

```mermaid
flowchart LR
  ask[Ask on a channel] --> request[Request]
  rule[Routing rule] --> request
  request --> activity[Activity thread]
  request --> doc[Request document]
  doc --> version[Document version]
  request --> portal[Requester view]
```

## Features
| feature | one line | depth | in or out |
|---|---|---|---|
| feat.intake-list | find the request you need among all of them | medium | in |
| feat.intake-submit | turn an ask into a tracked request, in a conversation or on a form | full | in |
| feat.intake-triage | decide who owns a request and chase what is missing | full | in |
| feat.intake-work | move a request along and keep everyone told | full | in |
| feat.intake-requester-view | show the person who asked where their request stands | medium | in |
| feat.intake-documents | keep the request's drafts and their versions | small | in |
| feat.playbooks-list | find a playbook by its status, name or owner, and open it | full | in |
| feat.playbooks-build | write a playbook clause by clause, by hand or with Clavia | full | in |
| feat.playbooks-publish | publish a fixed version, choose who can view it, and go back to an older one | full | in |
| feat.playbooks-archive-and-delete | copy, put away, delete or give away a playbook without breaking reviews | full | in |
| feat.repository-list | find a signed document among all of them by its counterparty, type, status, End date, source or a word of its name | full | in |
| feat.repository-add | bring signed documents in from a computer, SharePoint, Google Drive or a DocuSign envelope from Intake, and keep out anything not fully signed | full | in |
| feat.repository-details | read one signed document beside its fields, correct a field, and mark it terminated | full | in |
| feat.repository-download-and-delete | download one document or a whole group, delete a document, and erase it when its retention ends | full | in |

The full list, with the parts left out, is on [features.md](features.md).

## What it is not
| not doing | reason |
|---|---|
| routing rules and intake channels | they are Settings, and part-9-settings writes them; this run writes only the action that routes a request |
| side-by-side version compare | out of scope: the compare dialog and its redline are in the code and nothing imports either one |
| Agents and Projects | out of scope: no page is written for either of them. The Vault left this row on 2026-11-12, when the Repository replaced it (dec.2026-11-12.repository-replaces-vault) |
| the Repository's later items: change history, related documents, cancelled renewals detected by themselves, Terminate from the row menu, a settings screen for each type's fields, the types themselves in settings, ongoing sync, manual renewals, image scans, counterparty parent groups, and a trace of erased documents | planned for later, each an out row on its feature page in part-6-vault. Two were settled out by a decision: the types in settings (dec.2026-11-12.type-is-one-of-seven-or-other) and a trace of erased documents (dec.2026-11-12.an-erase-leaves-no-trace). The rest are the request's own list: pm:request-2026-11-12-repository.md "Not in this version, but expected:" |

**Documents came back into scope on 2026-10-30** and are no longer in the table above. `dec.2026-10-30.intake-documents-back-in` reversed `dec.2026-10-28.intake-documents-out` and sets out why; it is not restated here. What a reader of this page needs is the consequence: the seven document action pages are **owed and not yet written**, which is a gap rather than a scope decision.

**Chat, Templates and Settings are no longer out either.** `part-1-chat` holds the Chat part in full, and `part-3-templates` and `part-9-settings` were opened by the re-point with a thing page, a kinds page and a feature page each. `part-2-playbooks` holds the Playbooks part in full since 2026-11-02, and `part-7-contracts` holds some pages. `part-6-vault` holds the Repository since 2026-11-12, which replaced the Vault (dec.2026-11-12.repository-replaces-vault): where the company keeps its fully signed documents, for Legal roles only. `part-5-agents` and `part-8-projects` hold no pages.
