---
finder: scale
slice: slice.send-to-clavia-open-chat
status: done
---
<!-- One finder agent writes it, alone.
     id: scale.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: scale

`limits.md` found 0 candidate rows ("no limit found in the cited files"). Read the 3 cited code
files myself for any read of a list, `sessionStorage` or array with a real limit, as instructed.

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The "already sent this navigation" sessionStorage list is capped at 20 keys and silently drops the oldest once a tab passes that many distinct navigations — so a person who opens (or is sent to Clavia from) more than 20 different comment threads/playbooks in one browser tab will have their earliest `navKey`s evicted. If the browser's back/forward history ever revisits one of those evicted keys with the same `brief` still in `location.state` (a long browsing session, not a fresh page load), `wasSent` would read `false` for a key that really was already sent, and the brief would be sent again. This is a real, if narrow, scale ceiling the rule's own words ("a reload never resends") do not mention, because it only breaks after enough *different* navigations, not a plain reload. | fe:clavia/playbooks/PlaybookAgentThread.tsx "sessionStorage.setItem(SENT_BRIEFS, JSON.stringify([...keys, key].slice(-20)))" |
| scale.2 | `useLatestCase`, which decides whether an existing chat is "already open" for this playbook, reads only the 20 most-recently-touched conversations in the tab (`useRecentCases(20, ...)`) plus up to 12 more untagged ones, and `pickPlaybookChat` only inspects the ids it was handed. A playbook whose chat has fallen out of that recency window (the owner has since opened or sent messages in 20+ other conversations without reopening this one) and whose `chat_id` row read is itself momentarily unavailable (`stored === undefined` while `rowLoading`) is not a case this read traces to a crash, but it is the one way the "else a new one" fallback in the new rule could trigger for a chat that, in fact, still exists and is simply outside the read window — not because it was deleted. Not shown as a limit by `find_limits.py` because the number (20) sits in `useRecentCases`, a shared hook the cited files call rather than define. | fe:clavia/playbooks/PlaybookAgentThread.tsx "const { cases, isLoading } = useRecentCases(20, { newChat: false })" |
