---
id: dec.2026-11-29.improve-prompt-while-dictating-shakes-and-says-to-finish
kind: decision
title: While dictation is listening, Improve Prompt shakes and says to finish dictating first; during an upload or Repository fetch it rewrites as usual
status: agreed
---

# While dictation is listening, Improve Prompt shakes and says to finish dictating first; during an upload or Repository fetch it rewrites as usual

## 1. Question
While dictation is listening, the build's Improve Prompt does nothing at all. The rule says it is never dead and says why. What does it do then?

## 2. Choice

```decision
id: dec.2026-11-29.improve-prompt-while-dictating-shakes-and-says-to-finish
slice: slice.chat-thread-improve-an-ask
question: While the box is busy (dictation listening, a file uploading, a Repository fetch running), what do Improve Prompt and Cmd+J do?
options: [it shakes and says to finish dictating first, and runs nothing; while a file upload or a Repository fetch is still running it rewrites as usual, because the file lands as a chip above the box and not in the words, and Send waits for it as today | it does nothing while dictating, as built, and rewrites during an upload or fetch | it stops the dictation and rewrites what was heard, and waits for an upload or fetch to end]
chosen: it shakes and says to finish dictating first, and runs nothing; while a file upload or a Repository fetch is still running it rewrites as usual, because the file lands as a chip above the box and not in the words, and Send waits for it as today
reason: the PRD makes Improve Prompt never disabled, so each press it cannot act on must shake and say why, and running it under a live take would splice the next heard words into the wrong place
door: two-way
decided_by: make-decisions agent
date: 2026-11-29
answers: [q.chat-thread-improve-an-ask-while-the-box-is-busy]
cases: [chat-thread.improve-an-ask.k.while-the-box-is-busy, hp.while-the-box-is-busy]
changes: [chat-thread.improve-an-ask.k.while-the-box-is-busy]
row_answer: keep
reference: pm:request-2026-11-28-chat-composer-and-prompts.md "Never disabled."
reference_option: it shakes and says to finish dictating first, and runs nothing; while a file upload or a Repository fetch is still running it rewrites as usual, because the file lands as a chip above the box and not in the words, and Send waits for it as today
door_tests:
- stored data: no, nothing is stored; the third option's word "rewrites" means the box's own unsent words, never a stored record, and it is not the pick
- people part way: no, the person mid-dictation keeps listening exactly as today, and an upload or Repository fetch in flight goes on and lands its chip as today; only a press on Improve Prompt during dictation now shakes and speaks instead of doing nothing
- deletes data: no, nothing is removed; the heard words stay as they are
- sends to real people: no, nothing leaves the app; the toast is shown only to the person in their own box
- money: no, nothing is charged
- law or privacy: no, the microphone keeps the state the person set; the pick neither starts nor stops it
- permissions: no, the same people get the control as before
may_change_if: dictation lands its words only on Stop, so a rewrite under a live take no longer misplaces them; or a fetched file starts to write words into the box, which would make a rewrite during a fetch misplace them
```

## 3. Why

### 1. Restate the case
Grace presses Dictate; the box shows "Listening..." and her heard words land at the caret as she speaks. Mid-sentence she presses Improve Prompt, or Cmd+J. Today the pencil is greyed and nothing happens; Cmd+J is silent. Or she has picked a 4 MB PDF that is still uploading, or a Repository contract still being fetched, and presses Improve Prompt then. Row chat-thread.improve-an-ask.k.while-the-box-is-busy (other end chat-thread.improve-an-ask.k.input-while-busy); hard part hp.while-the-box-is-busy.

### 2. Who is hurt, and how many
Every person who dictates and reaches for Improve Prompt before pressing Stop. Count: unknown: count dictation use on the tenant. Records: 0. Presses affected: 2 ways in, the pencil and Cmd+J.

### 3. What the reference product does
The PM team is the reference. pm:request-2026-11-28-chat-composer-and-prompts.md "Never disabled." and for each case it cannot act on, a shake with a reason (empty box, already improved). The PRD does not name dictation in Improve Prompt's list, but its dictation line, pm:request-2026-11-28-chat-composer-and-prompts.md "Each press shows a toast", shows the bar speaks through toasts. So the reference's way is a shake with words, not a grey button.

### 4. What our code does today
When this was decided, the build greyed the pencil while listening, against screen.composer.improve's "never disabled", and Cmd+J returned with no shake and no word. PR #1042 built this decision: fe:clavia/chat/Composer.tsx "if (dictation.listening) return say(IMPROVE_DICTATING, 'dictating')". The comment beside it gives the reason: fe:clavia/chat/Composer.tsx "a rewrite under live dictation would leave". An upload or a fetch does not stop it: only Send waits, fe:clavia/chat/Composer.tsx "disabled={!canSend || dictation.listening || improving || fetchingRepo > 0", and the file lands as a chip, fe:clavia/chat/Composer.tsx "every origin lands as the same chip".

### 5. Options
1. It shakes and says to finish dictating first, and runs nothing; during an upload or fetch it rewrites as usual. Grace sees why, presses Stop or ✓, then improves; her PDF chip lands above the rewritten words. The reference's way.
2. It does nothing, as built. Grace sees a grey pencil and a silent Cmd+J.
3. It stops the dictation and rewrites what was heard. Grace's take ends early; a word half-heard may be lost.

### 6. Cost to people part way through
Grace is mid-dictation. Option 1: she keeps listening, sees a shake and a toast, and nothing in the box moves. Option 2: she keeps listening and gets no word. Option 3: her take ends on the press and the words not yet landed are lost. An upload or fetch in flight runs on under every option; only option 3 makes Improve Prompt wait for it.

### 7. Data shape and undo
Nothing is stored under any option; the box's own unsent text is all that is touched, and option 1 does not touch it. Going back is a code change with no loss. Two-way.

### 8. Law and privacy
GDPR: n/a, the microphone stays as the person set it and nothing is stored or erased.

### 9. Pick and why
Option 1, the reference's: never disabled, and every press it cannot act on says why. It differs from what is built (a greyed pencil and a silent Cmd+J); the build task stays open. The toast's exact words are screen text and follow the screens page. An upload or fetch is not a busy box for the rewrite: the file is a chip, never words, so the rewrite cannot leave it pointing into old text, and Send already waits for it. Pre-mortem: three months later people complain the pencil seems to work while dictating and then just wobbles. Guard: the toast names the way out (finish dictating, or press Stop), and the press puts the focus back in the box so ✓ or Enter is one key away.

### 10. Proof that it works
Given Grace has pressed Dictate and the box shows "Listening..." with her heard words "check the acme nda"; and, after she stops, she picks a 4 MB PDF from her computer and it is still uploading
When she presses Improve Prompt, then Cmd+J, while dictation listens; and presses Improve Prompt again while the PDF uploads
Then each press while listening shakes the pencil and shows a toast saying to finish dictating first; the pencil was never greyed, the box still holds "check the acme nda", and dictation is still listening; and the press during the upload rewrites the words, the PDF's chip stays above the box and finishes uploading, and Send stays unpressable until it has
