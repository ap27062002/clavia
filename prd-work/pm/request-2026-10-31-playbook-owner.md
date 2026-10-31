---
who: Harshal Kotti
date: 2026-10-31
kind: request
part: part-2-playbooks
source: said in chat after comparing ChargePoint's playbooks with Legal Brain's
---

# Request: a playbook's owner is the signed-in user

The words, as given, in order.

For the first point, the owner should just be signed in user. I have nothing that member record should not be even used, and there shouldn't be any fallback. The owner created should purely be dependent upon who have actually created it. Who was logged in, when that was actually created. I don't want any member dependency.

yes go ahead, same for last updated by too

The owner should be the signed-in user. Today the `owner` field points to a member record, and falls back to Ana when there isn't one. ChargePoint uses the platform's own owner field, filled in automatically from whoever is signed in. Drop the member lookup and the Ana fallback.

"Last updated by" should come from the platform too. ChargePoint uses the platform's `lastModifiedBy` and looks the name up when the screen loads. Nothing is stored for this today.

Publish and restore should record the user, not a member. Today they refuse when you have no member record, which is why you can't publish.

The owner column should show a name, not an email. ChargePoint looks the name up from the user id.

Duplicate should give the copy to the person duplicating. Today it keeps the original owner (Ana).

make all fixes

## What was asked when this was written

The last five paragraphs were a list Claude wrote from the ChargePoint comparison; Harshal pasted it back and answered "make all fixes", so it is recorded here as what was asked for.
