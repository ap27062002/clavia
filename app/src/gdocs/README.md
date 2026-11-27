<!--
Book ids this serves (prd/part-7-contracts, on branch feat/lb-1077 until merged):
  feat.contract-review-in-editor
    .scope.google-docs-playbook, .scope.google-docs-apply, .scope.google-docs-their-suggestions,
    .scope.google-docs-word-extras (Add for a missing clause; Add comment on an applied clause)
  google-docs-add-on.run-playbook (r.go-to-clause; the document text and section numbers a run reads)
  google-docs-add-on.apply-suggestion (r.three-ways-to-apply, r.where-a-suggestion-is-not-allowed)
  google-docs-add-on.undo-suggestion (r.undo-takes-the-apply-back, r.after-an-accept)
  google-docs-add-on.settle-their-suggestion (r.accept-or-reject-in-the-doc,
    r.a-suggestion-already-gone, r.undo-an-accept)

PM answers this follows (relayed on 2026-11-26, all the recommended options; to be carried into
prd-work/pm/answers.md and the book before the work is called done):
  q.google-docs-add-on-apply-suggestion-three-ways: suggestion / suggestion + anchored comment / plain edit
  q.google-docs-add-on-apply-suggestion-under-whose-name: the signed-in Google user (the API acts as them)
  q.google-docs-add-on-apply-suggestion-where-suggest-is-not-allowed: tracked and with-comment refused
    with a reason ('suggest-not-allowed'), untracked stays
  q.google-docs-add-on-undo-suggestion-same-as-word: as Word (no Undo after an untracked apply)
  q.google-docs-add-on-undo-suggestion-after-an-accept: hide Undo once accepted
  q.google-docs-add-on-settle-their-suggestion-same-as-word: Accept changes only, turning into Undo
  q.google-docs-add-on-settle-their-suggestion-undo-copy: a copy in memory only
  q.contract-review-in-editor-word-extras: in, as the Word pane has them

Still open and NOT decided here: what is stored or sent (q.google-docs-add-on-run-playbook-where-a-run-is-kept,
-document-text, -history-row, -what-erases-a-run), which documents the sidebar may run on
(q.google-docs-add-on-which-documents), scopes, install and framing
(q.google-docs-add-on-which-google-scopes, -install-route, -google-may-frame-the-app). Sign-in is
by pop-up and token (dec.2026-11-26.the-google-docs-sidebar-signs-in-by-pop-up-and-token, see "The
token" below): the token is sent only after a hello from a listed sidebar origin (config.ts).
-->

# Google Docs engine

The Clavia sidebar's document host for Google Docs (Atlas LB-1077): the same `DocumentHost` the
Word pane and the request document have (`src/documentHost/types.ts`), so `PlaybookReviewScreen`
runs on an open Google Doc unchanged. It answers the Word host's codes and record shapes.

| folder | what it is |
|---|---|
| `googleDocsHost.ts`, `useGoogleDocsHost.ts` | the host (`kind: 'google'`) and its hook |
| `bridge/transport.ts` | `DocsTransport`: `get`, `batchUpdate`, `select`, `selectionText`. The one seam to Google |
| `bridge/googleDocsBridge.ts` | the Word bridge's reads and moves (document text, tracked changes, paragraphs, go to) |
| `engine/` | pure TypeScript, no network: the document model, locate, plan, the request builders, apply, undo, accept |
| `ask/` | Ask Clavia on the Google Doc: the request document's Ask tools read from a SUGGESTIONS_INLINE `get` (`googleWebDoc.ts` maps it to the tools' `WebDoc`, suggestions as `<ins>`/`<del>` by author), handed to the tab's copilot while it is open (`GoogleAsk.tsx`); a card's Apply goes through the host and lands as a suggestion. `/gdocs` is Ask, `/gdocs/playbook` the review, with the Word pane's tab bar |
| `dev/fakeDocs/` | an in-memory Google Doc that answers the requests the engine sends; the tests run on it |

The real transport is `bridge/postMessageTransport.ts`: the app's page is a frame inside the
add-on's sidebar page (`gdocs-addon/Sidebar.html`), which relays each call to `Code.gs` through
`google.script.run`. Only the window that framed the page, from an origin listed exactly in
`config.ts`, is heard. With no hello from a listed origin (not framed, an unlisted parent, or no
origin listed) the pane shows its "not connected" state, never Ask or the playbook review.

## How it maps to the Word engine

The Word engine's host-free parts are imported, not copied: the clause inputs, the line locator,
the alignment and span pinning, the tie-breaks, the plan (`planEdits`, `diffOps`), the text
normalisation, the outcome codes and the accept/undo-accept record exits. What is Google's own:

- **The model** (`engine/model/`): paragraphs of every tab, header and footer from the
  `SUGGESTIONS_INLINE` read, with each character's UTF-16 index, the suggestion ids on it, and three
  views (now = suggestions accepted, display = struck words in, original). Cleaned exactly as the
  Word engine cleans a paragraph, with the index of every character kept (`views.ts`).
- **Section numbers** (`sections.ts`): Google gives a list level's pattern (`%0.%1.`) and glyph
  type, never the number; they are counted here.
- **The write** (`requests/`): the Word ops mapped to index ranges (`mapOps.ts`, never splitting an
  emoji), each op written as insert-at-the-end-then-strike, last in the document first, one batch
  with `writeMode: SUGGEST` (or none for a plain edit) and `requiredRevisionId`. A comment is its
  own batch after the read-back, anchored to the clause as it then reads.
- **Undo** deletes this pane's own suggestions and comments by the ids the apply kept
  (`deleteSuggestion`, which Google allows only their author). It refuses when someone wrote inside
  them since (a hash per suggestion), or the revision moved.
- **Accept changes** accepts the other side's suggestions wholly inside the clause by id, and hands
  back a copy (`SettleCopy`) the host keeps in memory. Its Undo writes their words back and suggests
  their change again: under the signed-in name, without their formatting, so it answers `restored-warn`.

Codes only Google has: `suggest-not-allowed` (apply, worded in `word/unapplied`); the engine's undo
`accepted` and `read-only`, which the host answers as Word's `untracked` (record marked untracked,
so the card hides Undo) and `error`.

Behind flags, off (`engine/flags.ts`), built and tested: Undo after an untracked apply, and Undo of
an accepted apply from a saved copy. The PM's answers keep both off.

## Not confirmed against Google

Read on Google's pages (how-tos/suggestions, the batchUpdate and Document references), not run:
the refusal wording for `requiredRevisionId` (documented only as a 400) and for suggest mode;
whether a header's or footer's words take a suggestion (the engine does not try); whether
`Document.suggestions[]` is filled on every read; whether comments come with an inline read;
whether `deleteSuggestion` differs from reject; whether Google merges an insert and a strike into
one suggestion id; the index a table takes for its start, rows, cells and end. The spike's checks
2 to 6 settle them.

## Sidebar origins

Only our own add-on deployments may frame this app and drive the document. Google serves an
add-on's sidebar page from `https://n-<hash>-<n>-script.googleusercontent.com`, but every Apps
Script project, an attacker's too, gets an origin of that shape, so no pattern is trusted: the app
hears a hello only from an origin listed exactly (`config.ts`, `bridge/protocol.ts`).

- **Where the list comes from:** `VITE_GDOCS_SIDEBAR_ORIGINS` on the build, comma separated, joined
  with `SIDEBAR_ORIGINS_BY_MODE` in `config.ts`, one list per build mode. Both are empty by default.
- **With an empty list**, every hello is refused at once and the pane shows its "not connected"
  state. `/gdocs/dev` (DEV only) uses the in-memory transport and needs no origin.
- **How to find the real origin:** open the document with the add-on, open the sidebar, then
  DevTools > Sources (or the console's context picker) > the sidebar's frame: its origin is the
  `https://n-…-script.googleusercontent.com` one that frames `/gdocs`. This is the value recorded at
  the spike's check 1b (spike/gdocs-addon/README.md).
- **One per deployment:** each Apps Script deployment (test, production, a new version deployed as
  a new deployment) has its own origin. Add each one to the list of the build that serves it.

## Sign-in when the pop-up cannot answer

The sidebar signs in by pop-up (`signIn/sidebarSignIn.ts`), and the pop-up's `/gdocs/signed-in`
page posts back through `window.opener`. An identity provider's Cross-Origin-Opener-Policy can cut
`window.opener`, so a finished sign-in never reaches the sidebar. Today the sidebar then re-checks
the session with the app's own session check (`/api/user-context`): if the cookie works in the
frame, the person is signed in; if not, it shows "Sign-in finished in the other window but did not
reach the sidebar…" with Try again.

**Needed later (server):** a one-time-code fallback. The pop-up asks the server for a short-lived
one-time code bound to the sign-in; the sidebar, which started the sign-in, polls or redeems that
code for its token, so no message between the windows is needed. Not built: it needs a server
endpoint (see gdocs-addon/README.md, "What the server must provide").

## The token

The sidebar sends the session as the `x-ua-at` header, never the cookie, which Chrome withholds
inside Google's frame. The token comes from the sign-in pop-up (the platform's `GET /api/session/get-session-token`), and is
kept twice: in the page's own storage (partitioned by the framing site), and in the add-on for
the Google user (`saveToken`), which hands it back with every hello. Neither copy is sent until a
hello comes from a listed sidebar origin: that partition is Google Docs', shared by every add-on's
frame, so the storage alone proves nothing about who framed the page. When the module loads
(`resumeKeptToken`), a framed sidebar page holds its platform calls until the hello settles or
times out, so the first call after a sign-in reload (the SDK's user-context) still carries the
token; framed by anyone else, or not framed (the sign-in pop-up at `/gdocs/signed-in`), no token
is sent, and the sign-in screen offers no sign-in either. A hello with no token never
wipes the page's copy; the page gives it to the add-on instead. When the login page opens in the
sidebar, a kept token is tried once more before it is dropped. When the platform answers 401 to
a call that carried it, the page stops sending it and forgets it, here and in the add-on.
