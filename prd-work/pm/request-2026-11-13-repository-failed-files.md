---
who: Hitansh Chandra
date: 2026-11-13
---

I think whichever files fail we should also add a summary saying, these files cannot be upload due to xyz reasons, do you want to retry or skip and import the res, something of this sort for a btter user experience

## Answers in chat, 2026-11-13 (Hitansh Chandra, for the PM team)

- While the batch is being checked, are the files that pass added straight away, or do they wait for the person to choose 'Skip and import the rest'? "Added as they pass"
- Which failed files get a Retry option? "Only 'Could not be read'"
- Where does the summary appear? "On the progress card"
- Once a batch has finished and its summary shows the failed files, what does closing the card do? "Drops the failed files"
- Someone closes the card while files are still being checked, and one of them fails afterwards. What happens? "The card should appear only after all the files are processed and evaluated"
- When a retried file passes, what does the card show? "Updates in place"
- Retry on a 'Could not be read' file: does it run every check again, including the signature check? "Every check again"
- What should the failed-files summary on the upload card say? "N files couldn't be uploaded"
- How many times can a file that couldn't be read be retried? "Once only"
- When more than one file couldn't be read, should the summary have a 'Retry all' button? "Yes"
- After someone presses Retry with the keyboard, where does the cursor go? "Next Retry, then Close"
- Under the heading "2 files couldn't be uploaded", how should each failed file's line read? "<file name>: <reason>"

## Grouped summary, in chat, 2026-11-13 (Hitansh Chandra, for the PM team)

For the same reason just show X files couldn't be uploaded for abc reason and then a drop down to see the files that failed, and retry would be at the reason level and then bottom right we would have retry all and skip

- With failures grouped by reason, should the 'Not signed by all parties' group have a Retry? "No Retry"
- What does 'Skip' (bottom right) do? "Drop failed files, close card"
- When should Retry all show? "Always, if anything can retry"

## After a retry, in chat, 2026-11-13 (Hitansh Chandra, for the PM team)

After retry it should not again open the cars, just tell these many files failed on retry again

- When someone presses Retry (or Retry all), what happens to the card? "Card closes, message after"
- What does the message after a retry say? "1st option but on success tell x files uploaded successfully in the message"
