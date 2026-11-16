---
who: Hitansh Chandra
date: 2026-11-17
---

Hitansh Chandra's request in chat, 16 and 17 Nov 2026. On 16 Nov he asked to push the newest
version of the PM's Repository board (claude.ai/artifact/GfeqU2oHL3dD9dk2T2Jesz, version of 16 Nov)
to the prototype, then to "prepare a small brief, which i can update in the PRD". Claude wrote the
brief below from the board; Hitansh read it, asked why the upload is one by one, and answered, word
for word:

Okay understood, let it be 1 by 1 and write to PRD

The brief he approved, word for word:

# Repository upload: changes from the 16 Nov board

1. Files are added one by one, and there are no In process rows
Files finish a few at a time. Each file that passes becomes a normal row at once. A file still being checked shows nowhere in the list, only in the card and in Upload details.

2. The card shows the time left and "Show progress", not the step number
Under the title, "Less than a minute left · We'll notify you when it's done", or "About N min left · We'll notify you when it's done". Then the bar, then the current step's name with a Show progress link that opens Upload details.

3. Upload details can be opened while the upload runs
Show progress opens it while the upload runs. The subtitle reads "N files upload in process", and a list "Files in process" shows each file still being checked with a spinner. Failed files appear under their reason as they fail. View details after the end stays as it is.

4. No Retry on a reason, only on each file
The reason headings have no Retry. Each file that could not be read keeps its own retry icon.

5. "Retry all" becomes "Retry", is off while uploading, and explains signing errors
The button is called Retry and works as Retry all did. It is also off while the upload is still running. When any file failed for "Not signed by all parties", pointing at the button shows "Documents with signing errors cannot be retried. Re-upload with all signs."

6. Cancel takes back what was already added
Since files are now added as they pass, Cancel also removes the documents this upload had already added. "Upload cancelled. Nothing was added." stays true.

The brief's one open question, the start message "Uploading N files. They show as In process until
done.", needed no answer: the book had already removed it on 2026-11-15
(dec.2026-11-15.upload-in-the-corner-with-upload-details).
