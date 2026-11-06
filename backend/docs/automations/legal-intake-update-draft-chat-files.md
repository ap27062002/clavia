# Files already in the chat, and several files at once (Legal Intake | Update Draft, LB-499)

`Legal Intake | Update Draft` (`6adcfd7f230de622dde3affc`), draft v30, deployed as v31 on orbit on 2026-11-06.
Export: `backend/entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json`.

## Why

LB-499: in a Submit with AI chat, Hitansh Chandra sent four redlined contracts (MSA, NDA, DPA, SOW) with no words.
Later, after he said he wanted four requests, Clavia made the MSA draft and asked him to attach the MSA, which was
already in the chat. The intake skill already said a file sent anywhere in the chat goes in `fields.files`, but the
model sent none. Nothing in Update Draft could see the chat's files. In a second test, when four files arrived
at once, the draft took all four before anyone had said whether they wanted one request or four, and a file on a
draft cannot be taken off in the chat.

## What changed

1. **New step `n_chatF` "Files in this chat"** (Fetch records, `service_hub_attachment`, `properties_caseId` = the
   chat, 50 rows, continues on failure), between `n_tpls` and `n_merge`.
2. **`n_merge` answers `inChat`.** While the draft holds no file and the call is not from the New Request form, it
   lists the person's own files in this chat that the draft neither holds nor has on hold: `{name, source,
   sourceType, fileType}`. Hidden rows and `thumbnails/` are left out. When the draft has a file, the list is empty.
   `n_stop` returns it, and the trigger's result schema declares it.
3. **Several files at once on a draft with none, from the chat, are held.** They go to `heldFiles` marked
   `several: true`, and each gets a `rejected` line: "holding <name> until the person says whether all these files go
   on this one request or each on its own request; in the next turn send only the files that go on this request (or
   discard: true on one); the others are released for requests of their own". In a later turn (a different `turn` than the hold's):
   - a held file sent again goes on the draft, no flag needed;
   - `discard: true` drops it;
   - once any of them is kept, the held files of that set the call did not send are released (taken off hold) for requests
     of their own.

   A held file sent again in the same turn it arrived stays held, because a decision made in that turn is only a guess.
   One file on an empty draft still goes straight on, and the New Request form is unchanged.
4. **The LB-446 hold is unchanged.** A file that arrives when the draft already has one is still held until a later
   turn's `replaces`, `another: true` or `discard: true`. Sent again with no flag, it stays held.

## What the agent does with it

`clavia_intake_drafting_skill` (record v20, tenant only) says:
- When update_draft answers `inChat`, put the files this request is about in `fields.files` on the next call, and
  never ask for a file the chat already has.
- With several files on hold, say in one line what was received and ask whether they want one request for all of
  them or one each. Next turn, send only the files that go on this request. This chat builds one request, so each of
  the others is started from New Request in Intake.

See `backend/docs/agents/clavia-agent.md` for the rest of the LB-499 change.

## Proof (orbit, 2026-11-06)

`n_merge` was run on its own with the real LB-499 chat's attachments (11 cases). Each case and its result:

| Case | Result |
|---|---|
| Four files at once | All four held, each marked several |
| A later turn sending only the MSA | MSA kept, the other three released |
| A later turn sending all four | All four kept |
| A later turn sending the MSA as kept and three as discarded | MSA only |
| Same-turn resend | Still held |
| One file on an empty draft | Added |
| The form sending four | All four added |
| LB-446: a second file | Held |
| LB-446: a later turn with `another: true` | Added |
| LB-446: a later turn with no flag | Still held |
| LB-446: a later turn with `replaces` | Swapped |

`inChat` named the four contracts, left out the thumbnails, and was empty once the draft had a file and on the form
path.

Live chats through the app's create_case path, four files and no words:
- Clavia asked "Should all four documents go on one request, or would you like a separate request for each?"
- "One request for each document" left only the MSA on the draft, and Clavia said the others start from New Request in
  Intake.
- "One request for all four" put all four on.

Two files with words ("Here are their MSA and SOW, please review them") were held, and Clavia asked one request or
one each. LB-446's second file was held, and Clavia asked whether it goes on the same request.
