---
slice: slice.playbook-details-page-loading
kind: decision-review
round: 1
reviewer: decision-reviewer-lb571
judged: 5ff94f82c14109da610e0184ae6936e116ce8710e98392593600abf45a70f487
---

# Decision review, round 1: slice.playbook-details-page-loading

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 0 |
| two-way doors re-tested | 0 |
| pre-mortems written | 3 |

The one outcome is the line in questions.md, "None: no one-way doors". The slice has no decision page, so there is no two-way decision to re-test and `blind-doors/` is empty. Legal Brain copies no product, so there are no reference quotes. The six code and book quotes that cases.md and hard-parts.md rest on were opened instead; all six exist. Everything below comes from reading the code at 895b03c7. No browser was run.

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| questions.md "None: no one-way doors" (the whole of PR #471; not a decision page) | no: the diff adds no call and no write; `playbookIsGone` and `PageLoader` only choose what is drawn | no: a wait lives on one screen; the book says a playbook has no part-way state (lb-playbook-archive-archive.md section 5) | no: nothing is removed | no: no message and no outside call | no: none | no: the wait draws no field of the row, and a person without access still reaches the same blocked page after it | no: `canSee` and `linkPageState` are unchanged and still run after the wait; the blocked page is still chosen first on the link page |

Result: no part of this change is a one-way door. questions.md is right.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | screen.request-page.ask-clavia (chg row, t.06, d.06) | quote-does-not-say-it | The row says of the ask bar's own path: "While that screen's code and the request are read it draws one circular loader in its middle, under the way back to the request". Its source is fe:clavia/assistant/AskAboutRequest.tsx "<PageLoader label=". That line is not reached on this path. The ask bar goes to `/ask?q=` (fe:clavia/intake/RequestPage.tsx "/ask?q=${encodeURIComponent(t)}", the only link to /ask in app/src), `asking` starts from `?q=`, and `if (asking)` returns before `if (loading \|\| !r)`. So while the request is read the person sees the way back and their question, with no ring. `?case=` also returns before it. The ring is drawn only on a bare typed /ask address. While the code loads, the ring comes from App.tsx's Suspense, which has no way back. PR step 4 ("a request's Ask box. A ring turns") will not pass as written. Fix the row, t.06 and step 4, or draw the ring on the `?q=` path. | yes | open |
| rv1.02 | hp.one-wait-one-voice | pick-lands-nowhere | The hard part promises that both routes read "Opening the playbook…", and the book says the same: obj-lb-playbook.r.a-link-opens-one-playbook "until the page knows which, it says "Opening the playbook…"", and screen.playbook-details-page.k.loads-in-pieces "until the link name is read and the playbook has opened". Between the two waits, fe:clavia/artifact/ArtifactViewer.tsx "<Suspense fallback={<div className="pbv-gone">Opening…</div>}>" says other words while the lazy `PlaybookArtifactLazy` chunk loads. Nothing prefetches that chunk, so a cold link reads Opening the playbook…, Opening…, Opening the playbook…. No task covers it, and PR step 1 under Slow 4G will show it. | yes | open |
| rv1.03 | hp.failure-says-broken | pick-lands-nowhere | `becomes` is "out of slice: slice.playbook-details-page-read-failure". No such slice exists: the id appears only in this hard-parts.md, and `prd-work/slices/` has no folder for it. The finding f.2026-11-11-link-page-read-failure-says-broken says "nothing today". So a failed read still tells the person the link is broken, and nothing will take it. Its brother is written nowhere: PlaybookDetailsPage, PlaybookArtifactLive and PlaybookChatGate never read `me.error`, so a failed session read gives `canSee(row, undefined)` false and a false "You need access to this artifact" (fe:data/playbookAccess.ts "if (!clean(me)) return false"). Make the slice or a ticket, and write the brother down. | yes | open |
| rv1.04 | obj-lb-playbook.r.a-link-opens-one-playbook (new words "when its reads have answered with no row"); hp.opening-must-end | part-way-missed | `playbookIsGone` treats `!loading` as "answered", and it is not always. `loading` is `query.isLoading` (fe:lib/data.ts "loading: query.isLoading ?? false"). In react-query 5.105.3 that is `isPending && isFetching`. The default network mode pauses a read when the browser is offline, so `isFetching` is false, with no data and no error, and I found no `networkMode` in app/src or the SDK. A person whose connection has dropped gets "This playbook no longer exists." at /playbooks/<key>, "This artifact link is broken" on the link page, and "Request not found" on the ask screen. The code did this before the PR, but the new rule text and the comment on `playbookIsGone` now say it cannot happen. Read from the library source, not run. Either treat a paused read as still opening or failed, or narrow the rule's words and add a finding. | yes | open |
| rv1.05 | screen.playbook-details-page | unclear | Leaving by Home or Back runs fe:clavia/artifact/viewers/PlaybookArtifact.tsx "close()" and then navigate. The store update can commit before the router's transition, with `open` null on the old route. The page's last branch then says "Opening the playbook…" as the person leaves; before the PR that frame was blank. It should last about a frame. It needs a browser to confirm. | no | open |
| rv1.06 | chg.2026-11-11.lb-571-page-loading | unclear | The PR changes screen.playbook-details-page.k.loads-in-pieces (prd/screens/part-2-playbooks.md), and the PR body names it, but chg.md's `changed:` list and section 2 do not. Add it. | no | open |
| rv1.07 | hp.opening-must-end | unclear | The promised proof has two halves. Vitest covers only the predicate; no test reaches `usePlaybookEditor` or the seed effect. Only PR step 2 would catch a seed that never runs, and "Browser verification: pending (lead)". The changed rule has `proofs: []` and tasks.md says "Proofs are 0". That is for write-proofs and prove, but the rule is not done until it has one. | no | open |

## Pre-mortems
- It is 3 months later and "None: no one-way doors" failed. The likely reason: a later change uses `playbookIsGone` or the wait to decide something kept or shown to others. Guarded for this PR: both only choose what is drawn, and the door tests above are all no. yes.
- It is 3 months later and a playbook sat on "Opening the playbook…" for ever. The likely reason: a row was read and the draft never seeded. The only new wait is row, not loading, no draft. `server` is built once the clauses and versions answer, the seed effect always seeds on the first answer of a key (`switched`), a failed read goes to the error line first, and `draft.id` is `row.playbook_key`, the key the read filtered on. It would hang only if the store's equals were not exact, and nothing shows that. hp.opening-must-end's reason is true. yes, apart from rv1.07 (the test).
- It is 3 months later and the link page sat on "Opening the playbook…" for ever with state shown. The likely reason: the artifact never opened or was closed under it. `playbook_key` is a required field (obj-lb-playbook.f.playbook-key), so the effect runs. The only close on that page is followed by a navigate. Every other `openArtifact` in the viewer is behind `owner` or `mine`, both false on a published page, so Delete and its Undo are not offered there. No hang found. yes, apart from rv1.05 (the flash on leaving).

The other reasons in cases.md and hard-parts.md were checked and are true: the six ripple rows say keep in lb-playbook-archive-archive.md, both touched actions have `writes_history: []` and no part-way state, each touched page points at the rule, `.view` and the ask Frame are flex columns so the ring is centred, and the blocked pages still come after the wait. No stale code quote is left in the book for the lines this PR replaced.
