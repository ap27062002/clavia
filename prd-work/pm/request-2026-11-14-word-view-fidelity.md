---
who: Vinay Khatri
date: 2026-11-14
kind: request
part: part-4-requests
source: said in chat (Claude Code session), 2026-11-14, for the Monday ChargePoint delivery (Phase 1, PR B)
---

# Request: the document view looks exactly like the uploaded file, its tracked changes drawn as tracked changes

Vinay Khatri's words, as given:

The document preview is non-negotiable , the uploaded doc should look exactly same to same in the preview with tracked changes if any

the tracked changes if any in the uploaded doc should be as tracked change in the doc

## What this says, read plainly

1. A version's Word file, drawn in the view-only pane (dec.2026-11-13.the-request-document-is-view-only), looks as the
   file does in Word.
2. Every tracked change the file holds is drawn as a tracked change: inserted and deleted words, and also words moved
   from one place to another, formatting changed, and table rows added or taken out.

## What the PM said

The same day Apoorva Ankit answered "yes" on Atlas LB-506 to: "The document view is close to Word but not exact. Moved
text is lost, page numbers repeat and some files get empty pages. For Monday, fix these, and test Microsoft's own view
in parallel?" (q.legal-document-word-view-close-to-word, dec.2026-11-14.the-word-view-draws-moves-and-page-numbers).

## What this does not decide, and must not be read into it

- Who sees a version's tracked changes stays open (q.legal-document-view-only-tracked-changes-for-everyone).
- Testing Microsoft's own viewer in parallel is separate work; this request does not choose it over docx-preview.
- "Exactly" is the aim; what docx-preview still cannot draw is written down in prd-work/findings.md
  (f.2026-11-14-the-word-view-cannot-lay-out-pages-itself).
