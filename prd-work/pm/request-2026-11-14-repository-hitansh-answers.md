---
who: Hitansh Chandra
date: 2026-11-14
---

Hitansh Chandra's replies on Atlas, 14 Nov 2026, to the 20 Repository questions filed for him (LB-781 to LB-800). Each section gives the ticket's question and options as filed, then his reply word for word.

## LB-781: Does a request delete also remove its signed copy in the Repository?

When someone deletes an Intake request whose document was signed, what happens to its signed copy in the Repository?
A. The signed copy stays, and the delete dialog says so. A Legal Admin deletes it in the Repository by hand when a person asks for their data to go (recommended)
B. The signed copy is deleted with the request
C. The request cannot be deleted while it has a signed copy

**Reply (LB-781, Hitansh Chandra):**

B, with a warning: the signed copy is deleted with the request. Before the delete, the dialog warns that this also removes the saved copy from the Repository, and suggests downloading it first (or exporting it to a connector, or something similar).

## LB-782: Does the 7-year erase also remove copies on the request and DocuSign?

When the 7-year erase removes a Repository document, should it also remove the same signed file on the request and in DocuSign?
A. Only the Repository copy for now, and the request keeping its own copy is written down as a known gap (recommended)
B. Remove the copy on the request too
C. Remove it on the request and in DocuSign too

**Reply (LB-782, Hitansh Chandra):**

A

## LB-783: Can a Legal Admin put a document on hold so the erase skips it?

Should a Legal Admin be able to put a Repository document on hold, so the 7-year erase skips it until the hold is taken off?
A. Yes. A Legal Admin only switch, Legal hold, on the details page, and the erase skips held documents (recommended)
B. No hold for now

**Reply (LB-783, Hitansh Chandra):**

B: no hold for now. Documents are erased strictly when their 7 years end (same as LB-744).

## LB-784: Should anyone be told before the timer erases documents?

Should someone be told before the timer erases documents that became due as time passed?
A. Email the Legal Admins 30 days ahead with the list of documents (recommended)
B. Show it inside the Repository only
C. No warning

**Reply (LB-784, Hitansh Chandra):**

C

## LB-785: Is every auto renewal 12 months long?

For a document whose renewal is Auto, should the Repository take every renewal as 12 months long?
A. Yes for now, and the field says it takes 12 months. A Renewal term field comes later (recommended)
B. Add a Renewal term field now

**Reply (LB-785, Hitansh Chandra):**

Neither option as written. Keep the renewal term inside the existing **Renewal** field, which then holds two things:
1. Auto, Manual or None
2. The renewal term
For example: "Auto, 12 months", "Manual, 15 months", "None" (no term).
Last renewal, the In the next 90 days filter and the 7-year clock should use this term instead of assuming 12 months.

## LB-786: Should the notice period be a fixed field with its own last day?

Should Notice period be a fixed field? Then the last day to give notice, the End date less the notice period, can be shown and filtered.
A. Keep it as a custom field for now. A last day to give notice field comes later (recommended)
B. Make it a fixed field now, with a filter

**Reply (LB-786, Hitansh Chandra):**

A

## LB-787: Are reminders before an end date or renewal out for now?

Should Clavia remind anyone before a document's End date or renewal, or is that out for now?
A. Out for now, written down as out so it is a decision and not something we missed (recommended)
B. Remind the document's owner by email
C. Remind all Legal Admins

**Reply (LB-787, Hitansh Chandra):**

A: nothing here for now. Reminders before an End date or renewal will be covered by a future feature called Obligation.

## LB-788: Is one Counterparty enough for a contract signed by several companies?

For a contract with more than one other company, what does the Repository keep as its Counterparty?
A. The first company named is the Counterparty, and the others go in a custom field (recommended)
B. Allow several Counterparty names on one document

**Reply (LB-788, Hitansh Chandra):**

B: allow several Counterparty names on one document (same as LB-772).

## LB-789: Should every Legal role see every signed contract?

Is it fine that every Legal role, the lowest Legal role included, sees every document in the Repository?
A. Yes for now, and the difference from Intake is accepted on purpose (recommended)
B. A Repository document follows the same rule as its request in Intake
C. The lowest Legal role does not see the Repository

**Reply (LB-789, Hitansh Chandra):**

None of the options as written. Access to a Repository document:
- **Legal Admin** can see every document.
- **Document from Intake:** by default, Legal Admin, the assignee, the request's deal team members (Legal roles only), the request owner (if Legal), and everyone the request is shared with (Legal roles only).
- **Document from any other source:** the person who uploaded it, Legal Admin, and whoever they share it with.
- **Share:** add a Share option in the three-dot menu of each row in the Repository list. A document can be shared from the Repository with other Legal roles, but they do not automatically get access to the Intake request.
- **No non-Legal member can ever access the Repository** for now.

## LB-790: How does Legal change a document's file without losing edited fields?

How should Legal replace a Repository document's file and keep the fields people already corrected?
A. Not for now: delete it, upload the new file and correct the fields again (recommended)
B. Add a Replace file action on the details page

**Reply (LB-790, Hitansh Chandra):**

A

## LB-791: Is Signed date enough, or do we need a Start date?

Should the Repository keep a Start date as well as the Signed date?
A. No new fixed field. The AI reads a start date as a custom field when the document gives one (recommended)
B. Add Start date as a fixed field

**Reply (LB-791, Hitansh Chandra):**

No new fixed field. The AI reads a start date as a custom field when the document gives one.

## LB-792: Should we record which of our own companies signed?

Should the Repository record which of our own companies signed each document?
A. Not for now. The AI may read it as a custom field (recommended)
B. Add it as a fixed field with a filter

**Reply (LB-792, Hitansh Chandra):**

A

## LB-793: Should people search or filter by custom field values?

Should people be able to search or filter by custom field values such as governing law or contract value?
A. Not for now, planned for later (recommended)
B. Add search across custom field values now

**Reply (LB-793, Hitansh Chandra):**

A

## LB-794: Does contract value need an amount and currency field?

Should contract value be kept as an amount and a currency?
A. Text in a custom field for now, looked at again with the question on filters (recommended)
B. Add an amount and currency field now

**Reply (LB-794, Hitansh Chandra):**

A

## LB-795: Should Legal be able to export the list as a file?

Should the Repository list, as filtered, export to a CSV file?
A. Not for now, written down as out (recommended)
B. Add Export to the list now

**Reply (LB-795, Hitansh Chandra):**

A: not for now. Keep it in the plan for later.

## LB-796: Should Legal be able to act on many documents at once?

Should people be able to pick several rows and delete, download, or set type or counterparty on all of them?
A. Not for now; a group's .zip covers downloading many (recommended)
B. Add picking several rows now

**Reply (LB-796, Hitansh Chandra):**

A

## LB-797: Should Clavia record who opened or downloaded a contract?

Should the Repository keep a record of who opened or downloaded each signed contract?
A. Not for now, added to the planned history feature (recommended)
B. Record opens and downloads now

**Reply (LB-797, Hitansh Chandra):**

A

## LB-798: Should signed DocuSign envelopes sent outside Clavia come in?

Should the Repository bring in signed DocuSign envelopes that were not sent from Clavia?
A. Not for now; upload them as files (recommended)
B. Add a one-time bring-in from DocuSign

**Reply (LB-798, Hitansh Chandra):**

A

## LB-799: Is the Repository for computer screens only?

Is the Repository meant for computer screens only, not phones?
A. Computer screens only, like Intake, written down as a scope row (recommended)
B. It must work on a phone too

**Reply (LB-799, Hitansh Chandra):**

A

## LB-800: Should the exact same file be added again?

When a file is exactly the same as one already stored, should it still be added?
A. Add it, as decided, but its progress line says Same file as the stored document's name (recommended)
B. Refuse it with a message

**Reply (LB-800, Hitansh Chandra):**

Add it as a numbered copy for now. We will decide later exactly how duplicates are handled.
