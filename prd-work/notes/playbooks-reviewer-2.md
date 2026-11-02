# playbooks-reviewer-2 notes (2026-11-02)

Findings are in prd-work/review/playbooks-round-2.md. This page holds what did not fit there.

## How I worked
- Built the book in a scratch copy (build.py exit 0). The repo's generated files were not touched.
- Checked 934 `fe:`/`be:`/`live:`/`pm:` quotes in scope by script: 0 off their line.
- Checked the 47 `started_from` refs of the 20 action pages by script against the screens index, then
  read 16 of them in the code.
- Read the owners' notes only after my own pass, to re-check round 1.

## r2.06: the decided rules whose only PM source is pm:answers.md:200
Each is `decided`, cites dec.2026-11-02.who-may-see-and-change-a-playbook, and its PM quote says only
that the write goes through a checked automation. What each rule decides comes from today's code.
- obj-lb-playbook.create.r.build-manually-makes-a-blank-draft
- obj-lb-playbook.create.r.a-second-press-does-nothing
- obj-lb-playbook.edit-description.r.the-description-is-saved-when-typing-stops
- obj-lb-playbook.rename.r.rename-writes-the-name
- obj-lb-playbook.rename.r.an-unchanged-name-writes-nothing (a refusal: covered by the lead's reading of the checks)
- obj-lb-playbook.rename.r.the-dialog-offers-undo
- obj-lb-playbook.rename.r.a-failed-rename-says-so
- obj-lb-playbook.set-audience.r.restricted-keeps-people-and-workspace-drops-them
- obj-lb-playbook.set-audience.r.an-audience-change-alone-takes-no-version
- obj-lb-playbook.set-audience.r.a-failed-publish-takes-the-audience-back
- obj-lb-playbook.set-link-name.r.the-link-name-is-set-once
- obj-lb-playbook.set-link-name.r.the-link-name-shape (a number: 40)
- obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link
- obj-lb-playbook-clause.add.r.a-new-clause-lands-where-asked (`questions: []`)
- obj-lb-playbook-clause.add.r.a-new-section-is-one-blank-clause (`questions: []`)
- obj-lb-playbook-clause.add.r.undo-writes-the-deleted-clauses-again (`questions: []`)
- obj-lb-playbook-clause.edit.r.only-the-edited-fields-are-written (`questions: []`)
- obj-lb-playbook-clause.edit.r.words-are-kept-as-typed (`questions: []`)
- obj-lb-playbook-clause.edit.r.add-fallback-adds-an-empty-card (`questions: []`)
- obj-lb-playbook-clause.edit.r.deleting-a-fallback-moves-the-later-ones-up (`questions: []`)
- obj-lb-playbook-clause.remove.r.a-confirmed-delete-removes-the-rows (`questions: []`)
- obj-lb-playbook-clause.rename-section.r.typing-renames-every-clause-in-it (a number: 700 ms; `questions: []`)
- obj-lb-playbook-clause.rename-section.r.escape-puts-the-name-back (`questions: []`)
- obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down (`questions: []`)
- obj-lb-playbook-clause.reorder.r.a-carried-section-moves-whole (`questions: []`)
- obj-lb-playbook-clause.reorder.r.a-move-to-the-same-place-writes-nothing (`questions: []`)
- obj-lb-playbook-clause.reorder.r.nothing-is-carried-while-searching (`questions: []`)

The decision's own "Why" (dec.2026-11-02.who-may-see-and-change-a-playbook.md:30) covers the checks:
a blank name, a clashing section name, the 4-fallback limit. It does not cover where a clause lands,
"New section 2", Undo, Escape or the link name's shape. Round 1 let these pass as "code-based details
that 'as today' covers". I think a reader needs one answered "keep today's behaviour" question, as
restore already has (q.obj-lb-playbook-restore-keeps-the-automations-checks), or these rows should be
`today`.

## The 20 cases I tried (one per action)
| action | Given / When / Then I could not answer, or the answer I found |
|---|---|
| create | Nora (Non-Legal) on the list: is New Playbook drawn? No rule; the journey has her press it and be refused (r2.20) |
| rename | a draft renamed to a live playbook's name: allowed; the check comes at publish (rename r.how-a-live-name-is-compared states live). Answered |
| edit-description | an Admin who is not an editor types: read only (r.an-admin-reads-drafts-too). Answered |
| set-audience | an editor calls it directly: refused (r.only-the-owner-sets-who-can-view). Answered, decision pointer off (r2.11) |
| set-link-name | two owners pick one name at once: r.unique-across-every-kind-of-artifact. Answered |
| save-chat-id | the chat is deleted: r.a-deleted-chat-clears-the-id. Answered; part 1's one-conversation rule clashes (r2.17) |
| change-owner | an Admin hands a playbook to its own owner, or to himself: no rule. Small; not filed |
| archive | Ben has typing waiting when Ana archives: the waiting save is refused by the read-only rule, but the k row says n/a (r2.09) |
| unarchive | the restored draft keeps its audience; the audience loses sight until the next publish. Answered |
| delete | a real delete: each clause delete starts the stamp after the playbook row is gone (r2.08) |
| duplicate | the owner clones an archived playbook: allowed, the copy is a draft (unarchive k.copy). Answered |
| import | the agent replies in an archived playbook's chat: skipped (r.an-archived-playbook-takes-no-import). Answered |
| on-clause-change | the playbook row is already gone when the stamp runs (r2.08) |
| restore-version | Ben typed into a clause the restore removes (r2.09) |
| publish | a playbook with no clauses: decided only by the two-way delegation (r2.07) |
| clause add | Undo after another editor deleted the same clause: the Undo writes it again as a new row (add r.undo-writes-the-deleted-clauses-again). Answered |
| clause edit | an edit to a clause another writer removed while this sheet was dirty: the save updates a row id that is gone (usePlaybookEditor.ts:219). Folded into r2.09 |
| clause remove | the clause a review cites: removed, FK finding f.review-clause-fk-blocks-clause-delete. Answered |
| rename-section | two editors rename one section at once: field by field, last write wins (clause r.the-browser-writes-clause-rows-itself; for the new automation not decided, r2.06) |
| reorder | a move while another editor adds a clause: r.another-writer-shows-once-nothing-is-unsaved. Answered |

## Small things I did not file
- obj-lb-playbook.r.live-names-are-unique says "refuse to publish or rename a playbook"; read with its
  `states: [live]` and the rename and import pages it means a published one. The sentence could say so.
- r.the-agent-reads-the-current-name-and-description's example covers `get_playbook_by_name` (exact
  name). `Clavia | Read playbooks` matches words (live:clavia.read_playbooks.v7.ts "every word in
  the name or description"), so it would still find "Mutual NDA" for "NDA". The example could name the tool.
- q.obj-lb-playbook-applies-to-has-no-editor and q.obj-lb-playbook-clause-covers-and-drafting-hidden
  are still open. They block `check.py --done` (Ready item 7) for the pages they sit on.

## For the skill (general words)
- A reviewer card could say: a decided rule whose only PM quote decides *who checks* a write does not
  decide *what the write does*. Check the quote against the rule's own words, not only its topic.
- A delegation to "two-way questions" should not cover a follow-up question whose options were part of
  an earlier one-way question. A check could compare a new question's options with answered one-way
  questions on the same rule.
