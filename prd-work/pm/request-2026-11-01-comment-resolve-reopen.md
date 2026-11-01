---
who: Apoorva Ankit
date: 2026-11-01
kind: request
part: part-4-requests
source: pasted in chat, a live walkthrough of the prototype's comment-thread Resolve/Reopen/Delete menu on the Marcus Lee thread in RQ-1049
---

# Request: Resolve/Reopen/Delete on a request's comment threads (prototype walkthrough)

I saw the Resolve and Reopen menu items in the side panel, but I didn't click them or check the request-level Comments tab. Checking that now on your link.
This is the live Vercel build, which may differ from the artifact. Opening the Comments tab.
Expanded resolved thread has no reply box. Now testing Reopen, then Resolve, putting it back as it was.
Also checking whether the green tick itself is clickable (hover state).
Reopen worked: the tick went away, a reply box appeared, the toast said "Thread reopened · Undo", and the badge went from 7 to 8. Now I'm checking the status counts, then testing Undo.
The reopened thread was counted as Open (Open 6, Resolved 0, greyed out), even though it already has replies. Now I'm resolving it again to put it back.
No. Last time I only opened the "…" menus. I never clicked Resolve or Reopen, and I didn't look at them in the request's Comments tab. I've now tested both on the live build, on the Marcus Lee thread in RQ‑1049. I reopened it, then resolved it again, so the data is back the way it was.

## How resolved threads work in the request's Comments tab

### What a resolved thread looks like

- It has a green tick on the right.
- When you expand it, all the replies show, but there is no reply box. Resolved threads can be read but not replied to.
- Hovering shows a "…" menu with two options: Reopen thread and Delete thread (in red).
- The green tick itself does nothing when clicked. Resolving and reopening only work through the menu.

### Reopen ("…" → Reopen thread)

- The green tick disappears.
- The reply box ("@mention or reply") appears straight away under the last reply.
- A message pops up at the bottom: "Thread reopened · Undo".
- The 💬 badge in the document header goes up by one (7 → 8), because it counts threads that aren't resolved.
- The status counts change: Open 5 → 6. Resolved goes to 0 and is greyed out, so you can't pick it.
- The thread stays where it was in the list; it doesn't jump to the top.

### Resolve ("…" → Resolve thread, on an open or replied thread)

- The green tick comes back and the reply box disappears.
- A message pops up: "Thread resolved · Undo".
- The badge goes down by one (8 → 7).
- The yellow highlight on the linked text in the document is removed. While the thread was open, "These obligations survive for five (5) years…" was highlighted; after resolving, the highlight was gone.

### Undo

Both pop-ups have an Undo button. I didn't click it, so I haven't confirmed it puts things back.

## Points to settle for scope

1. A reopened thread goes to Open, not Replied. It already had two replies, yet it was counted as Open. Decide whether reopening sends a thread back to Open, or to Replied when it already has replies. Whichever you choose, the icon should match: right now a reopened thread shows no status icon at all.
2. There's no record of who resolved or reopened a thread, or when. Nothing is shown inside the thread. The minimum is a line such as "Resolved by Grace · 24 Oct" in the thread and an entry in the Activity tab.
3. Nobody is notified. Decide whether the person who wrote the comment, or the person it's assigned to, should be told when their thread is resolved or reopened.
4. Permissions. Decide who can resolve or reopen someone else's thread: anyone, only the author and assignee, or only the deal team. The counterparty most likely shouldn't be able to.
5. Assigned threads. Decide whether resolving a thread also ticks off its assigned task, and the reverse.
6. Delete asks for no confirmation in the menu. Decide whether it should confirm first or offer Undo like resolve does. I didn't click Delete.
7. The highlight disappearing on resolve. Confirm that's intended. Resolved threads can still be opened from the list, so clicking one should probably still jump to and briefly highlight its text.
8. Should resolved threads be hidden by default? At the moment they sit in "All statuses" mixed in with open ones. A common pattern is to hide resolved threads unless you filter for them, or to group them at the bottom.

This is for requests.
