---
id: hard-parts.slice.chat-thread-tag-in-an-ask
kind: hard-parts
slice: slice.chat-thread-tag-in-an-ask
change: chg.2026-11-29.tag-in-an-ask
status: done
skill_version: git:37cdd11a5 files:882d9a07
---
<!-- TEMPLATE for <book>-work/slices/slice.chat-thread-tag-in-an-ask/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.chat-thread-tag-in-an-ask

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 10 |
| code | the code of the touched actions, at the newest version | finders/code.md | 12 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 5 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 3 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.what-a-tag-becomes | A tag is sent as a name joined into the message's text, with no id, no notice and no access for the person tagged | everywhere else in the app a tag reaches the person (intake mentions, Word tags, the actionables inbox), and a name or email lands in a stored message | book.1, book.2, book.3, code.1, code.2, code.4, findings.3 | chat-thread.ask.r.pills-are-flattened-into-the-text | chat-thread.tag-in-an-ask.k.what-a-tag-becomes; q.chat-thread-tag-in-an-ask-what-a-tag-becomes | kept |
| hp.who-may-the-bar | The pages disagree on who may tag: lawyer and legal admin, anybody who may chat, or requesters too | the same box serves Submit with AI's requesters | book.6 | chat-thread.tag-in-an-ask.k.who-may | chat-thread.tag-in-an-ask.k.who-may-the-bar; q.chat-composer-who-may-use-the-bar-controls | kept |
| hp.who-the-people-are | The people in the thread are owner plus by-name grants, the person typing included, and a Contributor sees the owner alone | the rule never defines the people, the example leaves the typer out, and who holds a grant is not who can read a chat | book.4, book.5, code.5, code.6, findings.4, scale.2 | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | chat-thread.tag-in-an-ask.k.who-the-people-are; q.chat-thread-tag-in-an-ask-who-the-people-are | kept |
| hp.which-resource-kinds | Only Playbooks have a read; the other named kinds never fill | the rule names two items per kind and a View all with no kinds and no order | book.7, book.8, code.8 | chat-thread.tag-in-an-ask.x.a-tag-replaces-what-was-typed | chat-thread.tag-in-an-ask.k.which-resource-kinds; q.chat-thread-tag-in-an-ask-which-resource-kinds | kept |
| hp.playbook-read-cap | The @ menu reads the newest 200 playbooks of the workspace and filters them in the browser | an older playbook the person may see can never be found | scale.1 | fe:clavia/chat/tagSources.ts "limit: PLAYBOOKS_LIMIT," | chat-thread.tag-in-an-ask.k.playbook-read-cap; q.chat-composer-load-in-numbers | kept |
| hp.a-read-fails | A failed read of people, names or playbooks reads as "Nothing matches." | the action says it reads nothing, and the build ignores errors in loading | book.9, code.9, findings.1, scale.3 | chat-thread.tag-in-an-ask.k.empty-input | chat-thread.tag-in-an-ask.k.a-read-fails | kept |
| hp.same-name-tags | A second tag with the same label replaces the first | the pill list drops any pill of the same kind and label, so two people named alike, or a person and a playbook, collapse | code.3 | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | proof: tagging two people with the same name, then a playbook with that name, leaves three tags in the box | kept |
| hp.which-boxes | Only New Chat's box knows its conversation, so other boxes draw Tag with no people | Tag sits in the shared composer, and a tag lands in the text that starts a playbook | code.7 | screen.composer.tag | chat-thread.tag-in-an-ask.k.which-boxes; q.chat-thread-tag-in-an-ask-which-boxes | kept |
| hp.search-past-a-space | The @ search ends at a space or at 24 characters | "@Mutual NDA" closes the menu, though the rule mirrors what was typed as a search line | code.10 | chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out | proof: typing "@Mutual NDA" keeps the menu open with "Mutual NDA" mirrored as its search line and the Mutual NDA playbook listed | kept |
| hp.while-the-box-is-busy | Tag writes an @ while Improve Prompt runs or dictation records | the improved text then lands over it, or the heard words land at stale places | code.11 | chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why | chat-thread.tag-in-an-ask.k.while-the-box-is-busy; q.chat-thread-tag-in-an-ask-while-the-box-is-busy | kept |
| hp.enter-on-a-bare-at | A bare @ marks the first row, so @ then Enter tags the first person | a proof for the / menu expects no mark on a bare trigger, and the @ menu shares its scan | code.12, findings.5 | chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard | chat-thread.tag-in-an-ask.k.enter-on-a-bare-at | kept |
| hp.screen-rows | The @ menu has no screen id, and two token rows still describe an agent picker | proofs name the menu by its words only | book.10, findings.2 | screen.composer.tag | out of slice: slice.chat-thread-composer-screen-rows | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.what-a-tag-becomes |
| Scale and read limits | hp.playbook-read-cap; hp.who-the-people-are |
| Abuse | does not apply: a tag sends nothing and grants nothing as built; a reach to the person would be a new send, asked in q.chat-thread-tag-in-an-ask-what-a-tag-becomes |
| Who may do it | hp.who-may-the-bar; hp.who-the-people-are |
| How it reaches people | hp.what-a-tag-becomes; hp.which-boxes |
| Links to other things | hp.which-resource-kinds; hp.screen-rows |
| History that must survive a delete | does not apply: tagging writes no history row; a name flattened into a sent message is the send's, asked in hp.what-a-tag-becomes |
| People part way through | does not apply: a running reply is untouched, answered in cases.md row chat-thread.tag-in-an-ask~chat-turn.s.running |
| Different behaviour per kind | hp.same-name-tags; hp.which-resource-kinds |
| Two things at the same time | hp.while-the-box-is-busy |
| A trigger or timer that runs twice | hp.enter-on-a-bare-at; hp.search-past-a-space |
| Old data and the move to the new rule | does not apply: no tag was stored before this change |
