---
who: Abhishek Singh
date: 2026-10-30
kind: ruling
authority: overrides Apoorva Ankit's answers where they differ, and is final
source: Slack group DM C0CDGGJSQKB, 2026-10-30 11:36 IST
---

# Senior lead's ruling on the Intake PRD conflicts

Apoorva set the authority order on 2026-10-30: where the senior lead's answer differs from hers,
his overrides and is final. Fifteen conflicts between the new Intake PRD
(`../spec/requests-prd-2026-10-30.md`) and her recorded answers were put to him with a recommended
default on each. **He upheld her on ten of the fifteen** and overrode or newly settled five.

## His words, verbatim

> 1 -> this is what we are building. ok with your recommendation
>
> 2-> Stick with Apoorva's verdict
>
> 3-> Stick with Apoorva's verdict
>
> 4-> Stick with Apoorva's verdict
>
> 5-> Stick with Apoorva's verdict
>
> 6-> Stick with Apoorva's verdict
>
> 7-> Stick with Apoorva's verdict
>
> 8 -> Yes for Routing rules. for Templates -> Stick with Apoorva's verdict
>
> 9-> Stick with Apoorva's verdict
> 10-> Stick with Apoorva's verdict
> 11-> Stick with Apoorva's verdict
> 12-> Stick with Apoorva's verdict
> 13-> Use Docusign as default
> 14-> Object is the library
> 15> Use Docusign as default
> 16  -> we need to build legal approvals but that would be part of phase 2. Current setup wlill be with all approvals, routings,signing lflows switched off so that we can achieve the happy path
> 17

Four items were put back to him because his numbering and the question list had drifted apart. He
answered them at 11:42 IST, and **this later message governs where it differs from the one above**:

> accept apoorva's stance in all except for docusign one...that is docusign should be default one

## What is settled

| # | the call | outcome |
|---|---|---|
| 1 | Is the spec what we are building, and does its "Works today" mean the prototype? | **Yes to both.** The spec is the target. Its "Works today" describes the prototype; the book's `status: today` stays code-verified against the deployed automations only |
| 2 | Delete: permanent or undoable | **Apoorva's stands** — permanent, no undo, and the soft-delete flag in the code is a defect. The 10-second-window compromise was declined |
| 3 | Documents shared, or all visible | **Apoorva's stands** — sharing is dropped; everyone on a request sees every document on it |
| 4 | One message asking two things | **Apoorva's stands** — one request, not two linked ones. IN-3 does not apply |
| 5 | Due date when the requester and the rule disagree | **Apoorva's stands** — the date the requester asked for always wins |
| 6 | Can a requester see a comment they are mentioned in | **Apoorva's stands** — yes, and they may reply; a mention grants sight of that comment |
| 7 | Retention | **Apoorva's stands** — kept for ever, nothing masked, nothing erased |
| 8 | Routing rules, of the two places they live | **The routing-rule object is the rules.** The copy inside the settings record goes. This settles a question Apoorva had deferred to the Settings chapter |
| 9 | Whose move is it | **Apoorva's stands** — a waiting-on side only where the status is actually Waiting |
| 10 | Can the requester see a status move | **Apoorva's stands** — yes for the move, no for the note |
| 11 | The backwards-move warning | **Apoorva's stands, which means the warning stays.** Her own answer requires it: "any move backwards, of a stage or of a status, warns the person first that they are moving it back". **This was put to him on a wrong framing of mine** — my message said her answer did not allow for the warning, which was false. The outcome is unaffected, but the status Undo half was never covered by her answer and is still open |
| 12 | Write order on submit | **Apoorva's stands** — the request is written **last**, after the documents and the thread entry, so a half-failed submit leaves nothing behind. The deployed code writes it first, so this is a code change |
| 14 | Templates, of the two places they live | ~~The stored object is the library.~~ **REVERSED by his 11:42 message: the deferral stands.** His 14 said "Object is the library"; his later message says accept Apoorva's stance, and her stance was to defer it to the Templates chapter. The later word governs, and it is also the more conservative — a deferral asserts nothing, whereas naming the library would close a one-way door on a point his own two answers disagreed about. He was told plainly that this reverses his 14 and asked to say "14 stands" if he meant it to. **So `q.legal-template-who-writes-one` stays deferred** — but as a deferral two people have now examined, not an unexamined gap |
| A | Reopening a closed request | **Apoorva's stands: no.** "Done is the end, and Reopen is taken off the row menu." He had skipped this in his first message; the 11:42 message settles it. The book already said this, so nothing changes — but it is now ruled rather than merely unanswered |
| 15 | Signing service | **DocuSign is the default.** The baseline is the target; the deployed send defaulting to Clavia e-sign with no connection check is the gap. His 13 repeated this |
| 16 | Approvals | **Phase 2.** Legal approvals are to be built, but not now. **Part 1 runs with approvals, routing and signing rules all switched off, to get the happy path working.** This confirms the spec's §3 baseline as the shipping configuration |

## What is still not settled

> **Annotation, later on 2026-10-30: the item below has since been closed.** Apoorva gave a stance
> on the status Undo when it was put to her directly — there is no Undo for Cancelled or Signed —
> and it is carried as `legal-activity.legal-intake-update-field.r.a-move-to-cancelled-or-signed-is-not-offered-an-undo`
> under `dec.2026-10-27.pm-is-the-reference`, not under this ruling. The section below is left as
> written because it is the dated record of what the senior lead said and of what was true when this
> file was made; only his bare "13" remains unaccounted for.

**One item, and only one.** His 11:42 message closed three of the four that were outstanding —
reopening a closed request, templates, and his duplicated 13 — leaving this:

- **The Undo on a Signed or Cancelled status change.** He said to accept Apoorva's stance, and
  **she has no stance on it**: her no-undo ruling was about *delete*, and `pm:answers.md:20` covers
  only the backwards-move warning. So his instruction has no content for this item. **The book
  asserts no rule about the status Undo**; it is left as the code's current behaviour and recorded
  as open. Do not reason across from the delete ruling — a delete and a status change are different
  operations and nobody has joined them. It was put to him twice and is low stakes; it blocks
  nothing.

His first message also ended on a bare "17". He did not return to it, so nothing is read into it.

## Two consequences recorded rather than left implicit

- **His call on 3 keeps "no sharing, every document visible" — and the requester view has no
  sign-in check at all.** So "reaching the request is the protection" rests on a boundary that does
  not exist, and his ruling widens what sits behind it from internal notes to every draft document.
  See `f.requester-view-leaks-every-request`. This is a code defect, not a book problem, and it is
  now the most serious open item in `../findings.md`.
- **His call on 12 is a code change, not a book row.** The deployed `Legal Intake | Create Request`
  writes the request before the documents and the thread entry; see `f.create-writes-the-request-first`.
