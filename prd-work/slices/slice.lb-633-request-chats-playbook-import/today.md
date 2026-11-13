---
slice: slice.lb-633-request-chats-playbook-import
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-633-request-chats
made_at: 2026-11-13T10:30:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-13.request-chats-playbook-import
skill_version: git:0454eecc files:53bcda81
---

# Today: in a chat about a request, the agent's playbook is brought in too

Read on branch fix/lb-633-request-chats-playbook-import. LB-633 (#561) made New Chat bring the agent's playbook into ours.
Submit with AI and a request's Ask Clavia chat run the same agent and mounted the playbook cards with no import, so a
playbook built there stayed the agent's copy (e-playbook) in the copilot's own canvas: not in Playbooks, no Publish. This
branch mounts the same import there with onReply toast: the playbook is brought in, the copilot's canvas is closed (a
closeCanvas action added to useCopilotActions in the SDK patch), the chat stays beside its request, and a toast offers it.

## 1. The ask
> fix the similar gap also

(Sujal Aggarwal in chat, 13 Nov 2026, after LB-633 named Submit with AI and Ask Clavia as the same miss.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays.left-in-the-copilot-canvas | rule-differs | obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays | the chats about a request leave the agent's playbook in the copilot's own canvas |

Seeds given to find_touched.py: the gap row's own book id, obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas.close | part-1-chat/canvas/close.md | not touched | changes a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| canvas.close~canvas.l.playbook | part-1-chat/canvas/close.md | not touched | ripple on a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| canvas.l.playbook | part-1-chat/canvas/00-about.md | not touched | points at obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| canvas.open-playbook | part-1-chat/canvas/open-playbook.md | not touched | changes a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| canvas.open-playbook~canvas.l.playbook | part-1-chat/canvas/open-playbook.md | not touched | ripple on a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| canvas.set-version | part-1-chat/canvas/set-version.md | not touched | changes a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| canvas.set-version~canvas.l.playbook | part-1-chat/canvas/set-version.md | not touched | ripple on a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| chat-thread.l.playbook | part-1-chat/chat-thread/00-about.md | not touched | points at obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| chat-thread.playbook-thread | part-1-chat/chat-thread/playbook-thread.md | not touched | changes a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| chat-thread.playbook-thread~chat-thread.l.playbook | part-1-chat/chat-thread/playbook-thread.md | not touched | ripple on a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| legal-request.l.playbook | part-4-requests/legal-request/00-about.md | not touched | points at obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | thing of a seed; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook-clause.add | part-2-playbooks/obj-lb-playbook-clause/add.md | not touched | changes a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook-clause.add~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook-clause/add.md | not touched | ripple on a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook-clause/00-about.md | not touched | points at obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook-version/00-about.md | not touched | points at obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook-version.lb-playbook-publish | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | changes a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | ripple on a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.c.delete-is-real | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.c.may-create | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.c.may-edit | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.c.may-see | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.c.sharing-is-on | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.history.playbook-events | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | history rule of obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.keep.until-deleted | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | keep rule of obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.l.chat | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.l.last-editor | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.l.old-member-owner | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.l.owner | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.l.shared-with | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.l.source-eb-artifact | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.l.source-eb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-archive-archive | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | changes a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple on a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple on a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-archive-archive~legal-request.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple on a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple on a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple on a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-archive-delete | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | changes a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple on a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-archive-delete~chat-thread.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple on a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-archive-delete~legal-request.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple on a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple on a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple on a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-duplicate | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | changes a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | ripple on a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | ripple on a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | seed action; changes a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.k.call-fails | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.k.changed-while-open | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.k.copy | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.k.deleted-link | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.k.empty-input | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.k.outside | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.k.part-done | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.k.same-time | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.k.time | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.k.who-may | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.r.a-failed-step-leaves-a-part-import | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.r.a-first-import-with-a-taken-name | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.r.a-later-import-updates-the-same-playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.r.a-new-agent-playbook-makes-a-new-draft | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | changes | New Chat now docks the playbook beside the chat instead of moving onto the playbook's chat | t.04 |
| obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | changes | the seed rule: the chats about a request now bring the agent's playbook in and stay | t.01, t.02, t.03 |
| obj-lb-playbook.lb-playbook-import-from-eb.r.a-skipped-import-says-why | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.r.a-taken-live-name-is-not-brought-in | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.r.an-archived-playbook-takes-no-import | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.r.any-editor-imports-into-the-playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.r.the-browser-tags-our-row-first | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.r.the-newer-one-wins-with-no-warning | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.t.not-brought-in | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb.t.silent-overwrite | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-contract-review-clause.l.playbook-clause | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; ripple on a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-playbook.l.source-eb-playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | row of obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-restore-version | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | changes a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | ripple on a link to obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.s.archived | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.s.draft | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| obj-lb-playbook.s.live | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| screen.playbook-chat.reply-card | screens/part-2-playbooks.md | not touched | control calls obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| screen.playbook-chat.reply-done | screens/part-2-playbooks.md | not touched | control calls obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |
| screen.playbook-create-screen.ask | screens/part-2-playbooks.md | not touched | control calls obj-lb-playbook.lb-playbook-import-from-eb; the change only adds two more chats the existing import runs from, with the import automation unchanged | n/a: not touched |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/assistant/AssistantScreen.tsx | n/a | n/a | yes | Submit with AI; now mounts the import with onReply toast and hands it the playbook card click |
| fe:clavia/assistant/AskAboutRequest.tsx | n/a | n/a | yes | a request's Ask Clavia chat, asked and resumed; both now mount the import with onReply toast |
| fe:clavia/playbooks/ImportAgentPlaybook.tsx | n/a | n/a | yes | the import; with onReply toast it brings the playbook in, closes the copilot's canvas and toasts, and imports a later change asked for here |
| fe:clavia/chat/PlaybookCards.tsx | n/a | n/a | yes | catches a playbook card click before the copilot's when given onOpen; unchanged |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, legal_request; the import automation and the stores it writes are the same |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_1.json | 1 | 1 | no | skipped: not changed by this slice; names table OBJ_lb_playbook_clause; the import automation and the stores it writes are the same |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_4.json | 4 | 4 | no | skipped: not changed by this slice; names table OBJ_lb_playbook; the import automation and the stores it writes are the same |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json | 2 | 2 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause; the import automation and the stores it writes are the same |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_1.json | 1 | 1 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_version; the import automation and the stores it writes are the same |
| be:entities/ENTITY_TYPE/legal_activity_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, legal_request; the import automation and the stores it writes are the same |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/ENTITY_TYPE/legal_email_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/ENTITY_TYPE/legal_request_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ab4da6257877b064e8fe265_71.json | 71 | 71 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_version; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json | 6 | 6 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json | 1 | 4 | no | skipped: not changed by this slice; writes OBJ_lb_playbook, OBJ_lb_playbook_clause, which a seed or called automation reads (inventory version 1); the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_4.json | 4 | 4 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_2.json | 2 | 8 | no | skipped: not changed by this slice; writes OBJ_lb_playbook, which a seed or called automation reads (inventory version 2); the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_8.json | 8 | 8 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json | 1 | 5 | no | skipped: not changed by this slice; writes OBJ_lb_playbook, OBJ_lb_playbook_clause, which a seed or called automation reads (inventory version 1); the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_5.json | 5 | 5 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_1.json | 1 | 1 | no | skipped: not changed by this slice; writes OBJ_lb_playbook, OBJ_lb_playbook_clause, which a seed or called automation reads (inventory version 1); names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_1.json | 1 | 1 | no | skipped: not changed by this slice; writes OBJ_lb_playbook, which a seed or called automation reads (inventory version 1); names table OBJ_lb_playbook, OBJ_lb_playbook_clause; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version, legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_1.json | 1 | 7 | no | skipped: not changed by this slice; holds obj-lb-playbook.lb-playbook-import-from-eb; runs obj-lb-playbook.lb-playbook-import-from-eb (inventory version 1); the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_7.json | 7 | 7 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; names automation 6ae1a3d90b29da15b98ab40e; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_6.json | 6 | 10 | no | skipped: not changed by this slice; writes e_artifact_detail, which a seed or called automation reads (inventory version 6); the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | 25 | 25 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_9.json | 9 | 9 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_version; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json | 15 | 15 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | 6 | 6 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json | 4 | 4 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json | 3 | 3 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_2.json | 2 | 2 | no | skipped: not changed by this slice; names table OBJ_lb_playbook; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_2.json | 2 | 2 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json | 3 | 3 | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json | 9 | 9 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_1.json | 1 | 1 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| fe:App.tsx | n/a | n/a | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| fe:clavia/data/playbooks.ts | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; the import automation and the stores it writes are the same |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| fe:clavia/playbooks/PlaybookComments.tsx | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook; the import automation and the stores it writes are the same |
| fe:clavia/playbooks/PlaybookView.tsx | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook_clause; the import automation and the stores it writes are the same |
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook; the import automation and the stores it writes are the same |
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; the import automation and the stores it writes are the same |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| fe:data/bindings.ts | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version, legal_request; the import automation and the stores it writes are the same |
| fe:data/callables.ts | n/a | n/a | no | skipped: not changed by this slice; names automation 6ae1a3d90b29da15b98ab40e; the import automation and the stores it writes are the same |
| fe:data/contracts.ts | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook_clause, legal_request; the import automation and the stores it writes are the same |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook_clause; the import automation and the stores it writes are the same |
| fe:data/playbooks.ts | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version; the import automation and the stores it writes are the same |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| fe:data/signing.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| fe:data/wordPlaybooks.ts | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook; the import automation and the stores it writes are the same |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: not changed by this slice; names table legal_request; the import automation and the stores it writes are the same |
| fe:review/logic/livePlaybooks.ts | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook; the import automation and the stores it writes are the same |
| fe:review/logic/reviewClauses.ts | n/a | n/a | no | skipped: not changed by this slice; names table OBJ_lb_playbook_clause; the import automation and the stores it writes are the same |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Submit with AI mounts the import with onReply toast, so a reply that ends with the agent's playbook brings it in and the chat stays. | obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays | fe:clavia/assistant/AssistantScreen.tsx "<ImportAgentPlaybook playbookKey={NEW_PLAYBOOK} mountedOn={chatId} generating={generating} openCard={openCard} onReply=" | yes |
| t.02 | A resumed Ask Clavia chat on a request mounts the same import with onReply toast. | obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays | fe:clavia/assistant/AskAboutRequest.tsx "<ImportAgentPlaybook playbookKey={NEW_PLAYBOOK} mountedOn={resuming} generating={generating} openCard={openCard} onReply=" | yes |
| t.03 | With onReply toast, a playbook already brought in is updated only by a change asked for here and newer than our last save. | obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays | fe:clavia/playbooks/ImportAgentPlaybook.tsx "if (made && !(askedHere && agent.at > (made.updated_at ?? 0))) return" | yes |
| t.04 | New Chat docks the playbook it brought in beside the same chat, which stays where it is. | obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in | fe:clavia/playbooks/ImportAgentPlaybook.tsx "else if (mode === 'dock') dock(landed.playbook_key)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON paths; the change reads the conversation and calls the existing import | 0 |
| used-by | grep for ImportAgentPlaybook in app/src: PlaybookAgentThread.tsx, ClaviaCopilot.tsx, AssistantScreen.tsx, AskAboutRequest.tsx; onReply defaults on, so the first two are unchanged | 0 |
| history | the import writes no history row; unchanged | 0 |
| timer | the reply read-back retries a few times after a reply ends; unchanged | 0 |
| shared-code | closeCanvas is added to useCopilotActions in the SDK patch; only ImportAgentPlaybook calls it, and only with onReply toast after an import | 0 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main the chats about a request mount no import and New Chat moves onto the playbook's chat; t.01 to t.04 hold only on this branch.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
