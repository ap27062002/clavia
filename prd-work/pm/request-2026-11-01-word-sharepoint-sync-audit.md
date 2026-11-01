---
who: Vinay Khatri
date: 2026-11-01
kind: request
part: part-4-requests
source: pasted in chat, from a Claude Code audit of the Word and SharePoint comment sync
---

# Request: Word and SharePoint comment sync — audit findings needing PM decisions

Where: the Word and SharePoint comment sync (`Legal Document | Word Comments`, `Legal Document | SharePoint` on orbit). These are one-way doors, so a person on the PM team decides each one.

1. Timing: the book says a change reaches the other side "within a minute". The live code waits until the file has been idle for 10 minutes, and holds Clavia's changes while Word is being edited. Which is right?
2. SharePoint library access: the shared .docx holds every thread, including the ones legal keeps to itself. Anyone with access to the library can read them, and they show under the service account's name. Should the library be limited to legal, or the file hold fewer threads? (privacy)
3. Google Docs: dec.2026-10-31.comment-word-sync-in-full says "both editors", but nothing is built for Google. Build it now, or put it off?
4. Download files: every `write` makes a new per-person `e_asset` that is never deleted. How long should they be kept?

Expected: each answer goes in prd-work/pm/answers.md, and the book rule moves to decided.
Book ids: legal-comment.sync-comment, legal-document.open-in-editor, dec.2026-10-31.comment-word-sync-in-full.
Reported by Vinay Khatri (2026-11-01), from a Claude Code audit.

More one-way doors from the LB-226 build and review (PR #166). Each is held back from that PR until the PM decides it:

5. Matching a Word author by name: when a Word comment's author has no email match, may we match a member by an exact full name that only one member has? The risk: an outside person with the same name is stored as that member, and that member can then edit or delete the comment. Until decided, we match by email only.
6. What closes an editor session: today `reclaimedAt` is set only when the text changed. A session where someone only commented, or changed nothing, never closes. Refusing to send for signature while a session is open (reclaim-as-version) cannot ship until this is decided: is it an idle timeout, closing the file in SharePoint, or a person ending it?
7. Who may start sync and read: the book's `who_may` names only `actor.editor-connector`, but people's own sessions call these (Document Add, Change Comment push). Written up as `f.editor-sync-who-may-has-no-platform-caller` in prd-work/findings.md.
8. Push waits while Word has unsaved changes: this conflicts with "within a minute". It goes together with item 1 (timing).
9. Reclaim keeps the session: the book says reclaim clears the session, but the code only stamps `reclaimedAt`.
