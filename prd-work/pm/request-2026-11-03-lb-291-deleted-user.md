---
who: Sujal Aggarwal
date: 2026-11-03
kind: request
part: part-2-playbooks
source: decided in chat on 2026-11-03 for LB-291 (slice.conv-deleted-link-gone-person), relayed word for word by the dev-loop lead session
---

Decision by Sujal Aggarwal (2026-11-03, in chat): match the platform — an id with no name from the users lookup reads "Deleted user" (as www Table/cells/old/User.tsx does); while names are still loading show no name text (a skeleton/blank, not "Unknown user").

This changes book rule conv.deleted-link.r.a-person-not-named-reads-unknown-user.

## Changed later the same day (2026-11-03, in chat)

who: Sujal Aggarwal · relayed word for word by the dev-loop lead session

Decision by Sujal Aggarwal (2026-11-03, chat): "Unknown user for everyone". Any id the users lookup gives no name keeps reading "Unknown user", builder accounts and deleted people alike — drop the "Deleted user" label. Keep only the safe parts: blank (not "Unknown user") while names are still loading, never show a raw id, no-name people stay listed (as "Unknown user") in the Share dialog so they can be removed, stored placeholder label "Unknown user" not treated as a real name.

This replaces the first decision above, and changes book rules conv.deleted-link.r.a-gone-person-reads-deleted-user and conv.deleted-link.r.a-person-whose-name-read-failed-reads-unknown-user.
