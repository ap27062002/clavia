---
finder: code
slice: slice.lb-1373-retry-saves-the-renamed-header
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The save's `flush` returns at `if (!dirtyRef.current) return` before it ever reaches `persistOnce`, so a retry that only calls `saveNow` again sends nothing when the failed save already cleared the flag. | The whole fix is about what makes that flag true again: pressing Retry must itself be an edit, or no `rename` op is sent. | fe:clavia/playbooks/usePlaybookEditor.ts "if (!dirtyRef.current) return" | closed: Retry calls `change`, which sets `dirtyRef.current = true` and schedules the save, and then calls `saveRename` |
| code.2 | A failed save already sets `dirtyRef.current = true` in its catch, and then the `rename` op that failed is the one it had already laid on `savedRef`… except that it did not land, so the draft still differs from `savedRef`. | A retry that put the typed name back in the draft would work even without the dirty flag; a fix that only sets the flag, leaving the draft holding the stored name, would send nothing at all. | fe:clavia/playbooks/usePlaybookEditor.ts "dirtyRef.current = true" | closed: Retry puts the typed name back in the draft, so the diff is real and the op is the `rename` one |
| code.3 | The header's name is drawn from the draft (`pb.name`), not from the playbook row, so a failed rename shows the typed name until something changes the draft back. | Showing the stored name until the save succeeds means writing the old name back into the draft, which is itself an edit that would be saved if the retry path did not keep the typed name aside. | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "<span className=\"deck-title-name\">{pb.name || PLACEHOLDER}</span>" | closed: the failure puts the name the playbook had back in the draft, and the typed name is kept in a ref for Retry |
| code.4 | `saveRename` is also reached by the sheet's own name field and by the title menu's Rename, and `rename` is the only caller that knows what was typed. | A fix inside `saveRename` alone would have nothing to retry with, since after the failure the draft no longer holds the typed name. | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const rename = (v: string) => {" | closed: `rename` records what was typed and the name it replaced, and Retry reads that record |
| code.5 | The rename field itself keeps the typed text on screen (`el.current.textContent = name`) even after a failed save. | The header must show the stored name once the save fails, so the field cannot keep what was typed. | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (el.current) el.current.textContent = name || PLACEHOLDER" | closed: `settle` already writes the name it kept back into the field before it calls `onRename`, and the header redraws from the draft, which now holds the stored name |
