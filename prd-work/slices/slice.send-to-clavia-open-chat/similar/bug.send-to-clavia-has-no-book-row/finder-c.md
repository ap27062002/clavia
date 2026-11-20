---
slice: slice.send-to-clavia-open-chat
bug: bug.send-to-clavia-has-no-book-row
finder: finder-c
angle: by code
kind_of_miss: "a control or action shipped from a ticket with no book id, so no book row exists to check it against"
---

# How I walked this

Send to Clavia was a control added straight from LB-267's ticket description, with zero book
page, zero screen row and zero rule anywhere for it. My angle is "by code": walk the code roots
the brief names — `app/src/clavia/playbooks/`, `app/src/clavia/chat/`, `app/src/clavia/intake/`,
`app/src/clavia/repository/`, `app/src/clavia/requests/` — and grep for the same shape: a button,
menu entry, toast action or snackbar action that a code comment ties to an `LB-####` ticket, then
check whether the book (`prd/screens/*.md`, the thing's `00-about.md`, its action pages) names
that control anywhere.

I grepped every `label:`, `onClick`, `<button`, `action: {` and `MenuEntry` across the five
folders, collected every distinct control label, and for each one not obviously a prototype
look-alike I grepped `prd/` for its exact words. Most of this codebase is extremely
well-documented — almost every menu item, toast and dialog in `playbookListRules.ts`,
`playbookTitleMenu.ts`, `repositoryRowMenu.ts`, `commentWays.ts`, `envelopeCard.ts` and the
signing menus in `RequestPage.tsx`/`SigningDialogs.tsx` carries a book id in the same comment
block, and I confirmed each one I checked (Pin/Unpin, Mark as unread, Archive, Move to project,
Change signer, Remind signers, Send again, Download certificate, Void and Edit, Reopen, Clone,
rename-Undo, clause-delete-Undo, repository-delete-Undo, Email with Outlook's "Connect" snackbar)
does have a matching rule row, decision page or an already-open question.

One control stood out as having none of that: the retry action on a DocuSign handoff toast.

| place | why it may be the same miss |
|---|---|
| screen.request-page.send-signature-send | `app/src/clavia/intake/RequestPage.tsx` (~line 1489) shows a toast with an action button `label: 'Open DocuSign again'` after a DocuSign tab was closed before the handoff finished, which re-opens a new tab and re-runs `handToDocuSign` against the same draft envelope. `screen.request-page.send-signature-send` (prd/screens/part-4-requests.md) and `legal-document.legal-intake-signing` describe "Open in DocuSign" / "Open 2 in DocuSign", the dialog's own Send button, in full — but neither that row nor any other screen or rule row names "Open DocuSign again", the reopen-without-a-second-envelope behaviour, or what happens if it is pressed twice while the first reopen is still in flight. I found no `prd/` hit at all for the literal words "Open DocuSign again". |
| screen.request-page.send-signature-send | The same toast's retry path reads the envelope's stored `handoff.docs` to decide whether to reopen a draft rather than start a fresh send (`const draft = (r.envelopes ?? []).find((e) => e.id === dsEnv && e.state === 'draft')`), a one-way-door question (does a reopen ever create a second envelope, and what happens if the handoff's documents have since changed version) that no rule row answers — the nearest book coverage is the happy-path Send dialog only. |
| obj-lb-playbook | Confirmed as the seed bug itself, named here only to anchor the walk: before this slice's own `chg.md`, `screen.playbook-comments-pane`'s rule row (screens/part-2-playbooks.md "each thread has Reply, Resolve, and Edit and Delete for its author") named four controls and silently left out the fifth — Send to Clavia — that the code (`app/src/clavia/playbooks/PlaybookComments.tsx` line 259, `onSend={canComment && isOwner ? () => onSendToClavia(brief(t)) : undefined}`) had been drawing on the thread's ⋯ since LB-267. This slice's own chg note already fixes this; listed for completeness of the walk, not as a new finding. |
