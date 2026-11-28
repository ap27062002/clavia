---
finder: code
slice: slice.lb-1279-a-refused-publish-says-why
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | "landed" must be set only after the publish call itself answers, before the link-name and audience edits | an edit refused after a landed publish (a taken link name) still has a new version written, so it must read the playbook again; a refusal before it wrote nothing and must not, or a deleted playbook unmounts the dialog | fe:clavia/playbooks/PublishPlaybookDialog.tsx "if (contentChanged) await publish({ playbookKey: pb.id })" |
| code.2 | an unsaved draft throws before the publish (saveNow's words), so it also takes the no-re-read path and shows its words in the dialog | the dialog's notice line now shows a save failure too; the re-read it used to do after a failed save is gone, and the editor's own save state still shows the save error | fe:clavia/playbooks/PublishPlaybookDialog.tsx "if (unsaved) throw new Error(unsaved)" |
| code.3 | failureMessage returns the automation's sentence with its "Refused:" tag for a stopped run, and the fallback "Something went wrong. Please try again" for a crash | the dialog line strips only a leading Refused: tag; the toast keeps the full words; a crash still shows the fallback sentence in the dialog | fe:data/callable.ts "return refusal \|\| payload.message" |
| code.4 | the two lines are exclusive: a refusal with a clause list keeps "Finish these N clauses", one without keeps its own sentence | both are reset at the start of run(), so a second press after fixing the cause clears the old message | fe:clavia/playbooks/PublishPlaybookDialog.tsx "setProblem(problems.length > 0 ? refusedClauseNames(problems) : null)" |
