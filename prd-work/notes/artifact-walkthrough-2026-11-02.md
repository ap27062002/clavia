# Walkthrough: Abhishek's "Clavia Abhishek" artifact — requests flow, 2026-11-02

Walked live in the PM's browser (claude.ai/artifact/JSZ5L9MEHETiXkD1oH2Vab), signed in as the demo
persona (comment composer identifies as TF / Tom Fisher; the requester view as Roger Bennett).
Stops: Intake list → RQ-1056 → all five tabs → Send-for-signature dialog → document menu and status
icon → More menu → Requester View → doc comments (posted one with an @mention). Artifact state is
per-viewer and in-browser, so the test comment wrote nothing shared.

**Why this walk**: the PM asked to go through the artifact for the requests flow, saying "i think
both are same" (this artifact vs her prototype). The walk says: same product, same spec lineage,
**not the same build** — the artifact is ahead on the send flow and behind on envelope management,
and it breaks three of the PM's own rulings. `dec.2026-10-28.prototype-is-the-target` still points
at HER prototype; nothing here changes that without her word.

## What the artifact HAS that neither her prototype framing nor the repo app shows

1. **The Send-for-signature dialog, spec §10.1–10.2 shape, working**: document with version picker;
   counterparty as level 1 (editable signer + "+ Signer"); our side as level 2 **locked by a signing
   rule** — "Signing rule: Big deals", Grace Coleman *then* Tom Fisher (the worked example of spec
   §16.3) — with "To change who signs for Clavia Analytics Ltd, change the rule in Settings."
2. **Select-to-comment on the document** with @mention and an **Assign-to chip** from the mention
   (spec §8.8), a filter bar (All / open / replied / resolved with counts), threaded reply box, and
   a comment-count badge on the doc bar.
3. The spec's **seven request statuses** in the status menu (incl. Waiting and Cancelled).
4. Details tab built to §8.9 including the subtle type resolution: request type NDA but the details
   section reads "MSA details", because the contract type comes from the document's name first.
5. The More menu exactly as §8.1: Message {requester}, Open Requester View, Copy Link, Delete.
6. Activity to §8.11: day-grouped, routing-rule line with its sub-explanation, compare line, deal
   team add/remove, emailed-version line.

## Where it breaks the PM's rulings (the three that matter)

1. **"Sent with Clavia e-sign"** — the Send dialog's own footer. The senior lead ruled DocuSign is
   the default (2026-10-30). No DocuSign anywhere in the artifact either.
2. **A mention of someone OUTSIDE the deal team posts with no alert.** Tested live: deal team =
   Roger Bennett only; the @ picker offered six people; picking Elena Petrova (not on the team) and
   sending posted cleanly, with the assign chip, and **no offer to add her to the deal team**. The
   PM's 2026-11-01 ruling: non-legal cannot tag outside the team at all, and legal tagging outside
   gets an alert to add the person first. Neither branch exists.
3. **Signing rules are ON** ("Big deals" matched and locked the signers) — the senior lead's own
   Part-1 baseline ruling has all routing/approval/signing rules OFF for the happy path. The
   artifact demonstrates Part-2 behaviour. (Also visible on the list: My Approvals view and an
   Approval filter, which the spec hides while approvals are off.)

## Divergences from the spec (candidate bugs or gaps in the artifact)

- **Request status is hand-set, not document-driven.** RQ-1056 reads "Out for signature" while its
  only document's status icon tooltips **Draft**. Spec §4.4 derives the request's status from the
  documents; §8.7 says a document already out is not offered Send — here Send is still offered,
  consistent with nothing actually being out.
- **No envelope management surface**: no status card opens from the doc-bar or row icon (Draft has
  none by spec, but there is no Out state to card either); the doc menu has no Remind Signers, no
  Void and Edit; the Deal Team tab shows no Signer tags; the live signers (Grace, Tom) are not on
  the deal team list.
- **Requester View**: renders a literal **"nullnull"** under the step path (bug); the **Messages
  section is completely empty** — no list, no composer, no signing line, no empty-state — despite an
  emailed-v2 activity entry existing; the document is listed (consistent with the PM's
  everyone-sees-every-document ruling) with no chip (consistent with Draft).
- **Documents tab rows carry no status icon and no open-comment count** (spec §8.7 wants both; the
  status icon exists but only in the doc bar area, and the count appears only as a badge there).
- **Activity composer is a single "Add a comment" with @** — no Reply / Internal-note split (the
  spec's §8.3 + RP-1; the repo app has the switch).
- Doc menu lacks Email with Outlook (spec §8.7 list).

## Same-or-not, called per surface

| surface | her prototype | this artifact | verdict |
|---|---|---|---|
| Send dialog + signing rules | recorded signatures, rich signer cards | spec-shaped dialog, rules on, Clavia e-sign | artifact ahead on send; behind on live-envelope management (no Remind/Void/signer card) |
| Comments on a doc | panel + filters | select-to-comment, assign-from-mention, filters | roughly same, artifact slightly ahead |
| Requester view | messages + answer box + signing line | stepper + docs; Messages EMPTY, nullnull bug | her prototype ahead |
| Status model | five UI statuses | spec's seven | artifact ahead |
| Mention gating | n/a | none — outside-team mention posts freely | both behind her 2026-11-01 ruling |

## What this changes in the book

Nothing yet, by design. The artifact is a second prototype, not the decided target. Three things
needed a human word before any rule moves; **the PM answered two of them on 2026-11-02**, in chat:

> for now there is no rule to be followed docusign is default

2. **Settled — DocuSign is the default.** Reaffirms `dec.2026-10-30.docusign-is-the-default-signing-service`;
   the artifact's "Sent with Clavia e-sign" footer is a divergence for its author to correct, not a
   direction change.
3. **Settled — no signing rule is to be followed for now.** Reaffirms
   `dec.2026-10-30.part-1-ships-with-the-rules-switched-off`; the artifact's "Signing rule: Big
   deals" lock demonstrates Part-2 behaviour ahead of its time, and the Part-1 send should name the
   default signer with no rule matching.

1. **Settled on 2026-11-02 — "the artifact for signing flow"** (pm:answers.md:190). Where the two
   prototypes differ, the artifact is the signing-flow reference; the envelope management of spec
   §10.4–10.5, which exists only in her prototype, stays owed with the rest. Carried on
   legal-request.r.the-app-carries-the-prototypes-signing-surface. Nothing remains open from this
   walk.

The three artifact bugs (nullnull, empty Messages, hand-set status) are its author's to fix and are
listed here rather than in `findings.md`, which records the repo's code, not the artifact's.
