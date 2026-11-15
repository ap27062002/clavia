---
who: Hitansh Chandra
date: 2026-11-15
---

Hitansh Chandra's request in chat, 15 Nov 2026, word for word:

Before you push need some changes in the upload flow as well:

1. Starting an upload
Upload → Upload Files opens the computer’s file chooser. One or many files can be chosen (bulk upload).
Accepted types: PDF, DOC and DOCX.
On choosing files: the progress card appears straight away and the list returns to its default order. No separate notification is shown.
Other sources: adding from SharePoint or Google Drive uses the same card, window and rules.
2. Progress card (while processing)
Position: bottom-right corner of the Repository list, floating over it. It doesn’t move the list.
Where it shows: on the Repository list only. If the person leaves the Repository, processing carries on, and the card shows again when they return to the list.
Content:
Clavia icon and the title “Uploading N files” (from SharePoint or Google Drive: “Importing N files from <source>“).
Cancel button on the title line.
A progress bar for overall progress.
Only the current step, with a spinning indicator, and “Step X of 6” beside it.
Steps, in order:
Reading files
Recognising text in scans
Checking signatures
Checking for duplicates
Matching type and counterparty
Extracting fields
Cancel: stops processing, closes the card and shows “Upload cancelled. Nothing was added.” Nothing from that upload is added.
3. Progress card (when processing ends)
Title: “Processing completed”.
Summary line:
Some failed: “X of N files added · Y failed”.
None failed: “All N files added”.
Status icon: a tick when everything was added, a warning mark when something failed.
Buttons:
View details opens the Upload details window. It is shown only when at least one file failed.
Close dismisses the card.
Live update: the summary updates while files are retried. For example, “3 of 5 added · 2 failed” becomes “4 of 5 added · 1 failed” after a successful retry.
Added files: every file that is added appears as a normal row in the Repository list. This includes files added on retry.
4. Upload details window
Placement: a centred dialog over a dimmed page.
Header: the title “Upload details”, then the subtitle “Y of N files could not be added.” Once every failed file has been added it reads “Every file that failed has now been added.”
Reason sections: one per failure reason, shown as a plain list. There are no cards, and there are no dividers between sections or between files.
Heading: “<Reason> · n document(s) failed”, followed by a chevron.
Collapsed by default. Clicking the heading shows that reason’s files; clicking again hides them. The chevron points down when closed and up when open.
File rows: each failed file shows its name, greyed out.
Failure reasons:
Reason	Meaning	Can it be retried?
Not signed by all parties	A party that needs to sign has not signed. Unsigned or partly signed files are not added.	No. No retry on the section, no retry on its files, and it is never included in Retry all.
Could not be read	The file is damaged, empty or password-protected.	Yes
5. Retrying
One file: each retryable file has a retry icon at the end of its row. It looks muted but works.
Clicking it shows a short spinner, then a tick (“Added”) or a cross (“Failed again”).
A file can be retried only once. The icon is replaced by the result.
One reason: a Retry button on the heading of a retryable reason.
It opens that reason’s list and retries every file in it not yet retried. Each row then shows its tick or cross.
The section’s Retry button is then disabled. It is also disabled once every file in that section has been retried one by one.
Results stay in the window. The outcome of each retry is shown on the file’s row inside Upload details, and the card’s summary line updates to match.
Retry all, in the window’s footer:
It retries every retryable file not yet retried. Files not signed by all parties are always left out.
It closes the window and runs those files through the progress card again, from step 1. When that run ends, the card shows a new summary covering only the retried files.
Files that failed because they are not signed by all parties are not carried into that new summary. Their failure was already reported in the first run.
It is disabled when there is nothing left to retry, including when every failure is a signature failure.
6. Closing the window
The Upload details window closes only through Close or Retry all.
Pressing Escape or clicking outside the window does nothing.
After Close, the progress card stays in the corner with its updated summary, until the person closes it.

I have updated the upload as well as share flow in the design prototype, so they can be referred as well, while the PRD is being read.

Once this is done we can raise the PR

## Question cards in chat, 2026-11-15

### Today the card warns when an added file is already past its 7-year keep ('…was added, but it is past its 7 years and will be erased in 24 hours'). The new card has no file lines. Where does that warning go?

- Line on the finished card (Recommended): Under the summary: 'N added files are past their 7 years and will be erased in 24 hours.' View details lists which.
- Only in Upload details: A third section in Upload details lists those files; the card says nothing extra.
- Drop the warning: No warning; the files are erased 24 hours later as now.

**Answer:** Drop the warning

### When a retry inside Upload details finishes, should a short message also show (the prototype shows '1 file uploaded successfully' / '…failed again on retry')?

- No message (Recommended): The tick or cross on the row and the card's updated summary are enough, as your spec says.
- Show the message too: Keep the prototype's message after each retry.

**Answer:** No message (Recommended)

### A second upload is started while the first is still processing. What does the corner show?

- Newest replaces it (Recommended): As in the prototype: the corner shows the newest upload; the first keeps running and its files are added when it ends, with no card of its own.
- One card per upload: Cards stack in the corner, one per upload, each with its own Cancel, summary and View details.
- Upload is blocked: Upload is off until the current one finishes.

**Answer:** Upload is blocked
