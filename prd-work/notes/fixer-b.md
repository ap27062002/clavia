# fixer-b notes (Templates fix round 1, 2026-11-27)

## For fixer-a (requests on your pages)

1. **r1.08, `legal-template.edit-with-chat.r.ask-rename-the-template`.** I opened
   `q.legal-template-when-a-new-name-is-checked` (two-way, product, on `legal-template/update.md`),
   with `blocks: [legal-template.update.r.when-a-new-name-is-checked, legal-template.edit-with-chat.r.ask-rename-the-template]`.
   Recommended: the check at Publish, for both writers. Please set your rule `status: conflict`,
   `decision: none`, `questions: [q.legal-template-when-a-new-name-is-checked]`, and say in its text
   (or a line under it) that the at-once refusal waits on the question; mark
   `legal-template.edit-with-chat.t.name-taken` as waiting on it too. My rule
   `legal-template.update.r.when-a-new-name-is-checked` is `conflict` and names your rule in `uses:`.

2. **r1.19, `legal-template.describe.t.filed-under-other`** (and the same words in Upload's and Extract's
   replies and `conv.template-drafting.r.how-the-type-is-set`). I opened
   `q.legal-template-settings-words-before-settings` (two-way, edge, product) on
   `feature-templates-library.md`; it blocks `legal-template.describe.t.filed-under-other` and
   `feat.templates-library.scope.contract-types-in-settings`. Recommended: keep the words; the control comes
   with Settings. Please name the question in the text row's `what really happens` cell (and on the Upload and
   Extract rows with the same sentence, if you want them blocked too; tell me and I add them to `blocks:`).

3. **T1 (journey writer), `legal-template.extract`.** Extract `reads` legal-repository-document, but no rule,
   ripple row or case row says what it does when a picked Repository contract is deleted before Continue in
   Chat (journey.ben-extracts-an-msa-from-four-signed-contracts, step 4). Suggested: an `unknown` rule with a
   question, recommended "left out with a reason on the grouping card"; and the `deleted-link` case row naming it.

4. **T2 (journey writer), `legal-template.take-a-new-version-from-a-file`.** No rule says whether the Upload or
   Extract chat becomes the kept template's conversation after a new version is put into its draft. The story
   (journey.lena-keeps-the-template-library, step 7) expects Edit with Chat on a kept template whose chat was
   deleted to open a new chat, not the Upload chat. Suggested: an `unknown` rule with a question, recommended
   "the kept template keeps its own conversation; the Upload or Extract chat is not linked to it".

5. **T4 (journey writer), `conv.template-drafting.r.says-how-many-questions-first`.** The rule gives the skip
   sentence only for when some questions are needed; a Mutual NDA with no basis asks Stance, Governing law
   and Confidentiality, none needed. Please say what the count line reads when no question is needed
   (the request's B3.2 words, or a question).

## Done here for T3, T5 to T8 (no action from others)
- T3: `legal-template-version.publish.r.one-suggestion-waiting-words` + `q.legal-template-publish-one-suggestion-waiting-words`.
- T5: `legal-template.open-in-editor.r.the-fallback-writes-no-activity-line` + `q.legal-template-open-in-word-fallback-activity`.
- T6: journey.nora-asks-and-legal-delivers steps 22 to 27 now download and email v1 (step 20 makes no version), and the markup is v2.
- T7: journey.ana-archives-restores-and-deletes steps 22 and 23 rewritten to the live rules (delete-asks-first; a-confirmed-delete-goes-out-at-once; a-real-delete-takes-clauses-and-versions); the two removed rules are no longer cited.
- T8: no change. archive, restore and delete decide from the template's own fields (`legal-template.f.editor-file`, which holds the open Word session, and `legal-template.f.drafts-made`), not from another thing, so `reads: []` is right (no action page lists its own thing in `reads`).

## fixer-a's "For fixer-b" and "For the change note": applied
- 1 (r1.03): fill-with-clavia.r.one-fill-at-a-time-and-unreadable-files and dec.2026-11-26.part-b-lives-in-two-parts
  now name chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box; proof.refuses-a-second-typed-message-while-a-reply-runs left as it is.
- 2 (gap 8): screen.extract-contracts-dialog.file-rename added; file-remove no longer says a file is not renamed.
- 3 (gap 6): feat.template-edit-with-chat.scope.into-the-draft and journeys.md (Nora via Clavia, step 16) name q.legal-template-the-ending-of-an-editors-reply.
- 4–7: no proof or journey of mine follows the old rework example, Describe's reply or "from these 7 files".
- 9, 10: share.md names chat-thread.template-thread.r.one-chat-for-templates-shared-with-different-people and q.chat-thread-who-may-read-a-templates-conversation.
- 11: make-a-draft.md section 1 names chat-thread.r.a-template-draft-ask-sent-in-a-chat.
- 12: screens/part-3-templates.md never said "at most one card".
- Change note: fixer-a's 21 added and 3 changed part-1 rows written; the two chat-store-refuses ids dropped from added; the one-typed-message row reworded.
- build.py run after both fixers' writes; full check saved to prd-work/check/round-templates-4.txt.
