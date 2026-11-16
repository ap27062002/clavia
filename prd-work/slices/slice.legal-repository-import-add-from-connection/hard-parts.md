---
slice: slice.legal-repository-import-add-from-connection
kind: hard-parts
status: draft
---

# Hard parts

## h.01 — reusing the chat composer's SharePoint code without duplicating or changing it
The chat composer already has a working Microsoft file picker (SharePointPicker.tsx), its own
connection lookup and token read (useSharePoint.ts), and its own attachment checks (checkFiles).
The Repository needs the same picker protocol but its own filtering (a folder one level in,
PDF/DOC/DOCX only, a failed download named apart) and its own destination (the Repository's
uploader, not the chat's attachments).

Resolved: `useSharePoint.ts`'s token-reading half is now the shared `useSharePointToken.ts` hook
(by connection id, not by whose connection it is) — unchanged behaviour, `useSharePoint` just
calls it. `SharePointPicker.tsx` takes two new optional props (`mode`, `pickItems`); with neither
given it behaves exactly as the chat uses it today (unit-tested: chat behaviour identical, all
existing tests pass unmoved). The Repository supplies its own `pickItems`
(`repositorySharePoint.ts`, pure, its own test file) and its own `mode="all"` so a folder can be
picked.

## h.02 — one upload engine for three sources without three copies of the state machine
`RepositoryUploads.tsx`'s `choose` (device) built the card, the parts, the sending and the
add-files call inline, hardcoded to `source: 'device-upload'`. Resolved: factored into `start`
(source, files, skipped, preFailed), with `choose` and the new `importFrom` as its two thin
callers. `preFailed` (names that passed the type filter but failed to download) draws as
Not-added lines from the start, reusing the exact `localLine(..., SEND_FAILED)` device uploads
already use when the uppy send itself fails a file — so "Could not be read" means the same thing
and looks the same regardless of where the file came from.

## h.03 — telling a folder from a file with only the picker's own v8 protocol
The v8 file picker's `pick` items carry only `id`/`parentReference`/`@sharePoint.endpoint`; a
folder is not distinguished from a file in that message. Resolved: `fetchPickedItem` reads the
item's own driveItem record and checks the Graph `folder` facet before treating it as a file (or
calling `fetchFolderChildren`, one level, on the same endpoint pattern `fetchPickedItemMetadata`
already uses for a single item).
