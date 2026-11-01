---
id: dec.2026-11-01.session-close-trigger-is-the-developers-call
kind: decision
title: What exactly closes an editor session is the developers' call
status: agreed
---

# What exactly closes an editor session is the developers' call

## 1. Question
legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version already decided a
session closes on the file being closed or on a 10-minute idle timeout. A 2026-11-01 Claude Code
audit (reported by Vinay Khatri) found the live code sets `reclaimedAt` only when the document's
text changed — a session where somebody only left a comment, or changed nothing at all, never
closes, which blocks `legal-document.reclaim-as-version.r.sending-for-signature-is-refused-while-a-session-is-open`
from shipping: there is no way to tell a truly-closed session from one that is merely comment-only
or untouched. Is the already-decided idle timeout alone the fix, should SharePoint's own
file-closed signal be added, or should a person explicitly end their own session?

## 2. Choice

```decision
id: dec.2026-11-01.session-close-trigger-is-the-developers-call
question: What should actually close an editor session: the idle timeout alone, SharePoint reporting the file closed, or a person ending it explicitly?
options: [fix the code to match the already-decided idle timeout: fire reclaimedAt on idle regardless of whether text changed (recommended); add SharePoint file-closed detection too; add a person-facing "I'm done" control; leave it for devs]
chosen: leave it for devs
reason: pm:answers.md:180 "leave it for devs"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-01
answers: [q.legal-document-reclaim-session-close-trigger]
changes: [q.legal-document-reclaim-session-close-trigger]
may_change_if: the gap this leaves open — send-for-signature never actually refusing a comment-only or untouched open session — is found to matter in practice, at which point a firm trigger is chosen rather than left to the fix
```

## 3. Why

**Not the recommended option, and left to whoever closes the gap.** The idle timeout itself is not
reopened: `q.legal-document-reclaim-idle-minutes` already settled 10 minutes, the same for both
editors. What is left to the developers is the narrower, code-level question the audit raised —
why `reclaimedAt` only fires on a text change today, and what the smallest fix is that makes it
fire on idle and on close the way the rule already says, without this book guessing at
implementation detail it cannot see from outside the code.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
