---
finder: findings
slice: slice.chat-thread-attach-context
status: done
---
<!-- TEMPLATE for finders/findings.md. One finder agent writes it, alone.
     id: findings.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: findings

Read: every line of prd-work/findings/ that names the composer, the + menu, attachments, SharePoint, the Repository picker or the Repository's access (part-1-chat.md, part-6-vault.md, before-2026-11-15.md).

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | The book does not say what the Repository picker does when a group is bigger than one read, or when its read fails or comes back empty | the composer page is owed full depth, and this change is the one that makes the Repository picker read for real; its group heading, its failure line and its empty line are built with no book row behind them | findings:part-1-chat.md "a group is larger than one read returns" · findings:part-1-chat.md "what each picker does when its read fails" |
| findings.2 | For a box docked at the foot of the window, nothing tells a pinned menu from a flipped one | the decided menu rule is a gap row of this slice; in a conversation the Add control sits at the foot, so every menu opened there is a case the proof review already said a test cannot tell apart | findings:part-1-chat.md "for a box docked at the foot" |
| findings.3 | The undocked composer, the Repository picker and the @ menu have no screen ids, so which boxes get this build is not written | the bar rule's example starts on the home screen, but the screens page lists the composer only as the box docked under a thread; the build changes one component shared by five boxes with no screen row saying which of them the rows bind | findings:part-1-chat.md "the Repository picker, the @ menu" |
| findings.4 | The SharePoint row was built from a request with no book row, and its connection reading has gone wrong before | Add from SharePoint copied the enterprise chat; its lookup once never found a person's connection and made a new one on every Connect click. This slice keeps that row live while k.outside says no picker reads an account | findings:before-2026-11-15.md "Add from SharePoint had no book row" |
| findings.5 | What the SharePoint row says when no token comes back is still the developers' words, waiting on the PM | the row's greyed "SharePoint isn't available" state stands in the same menu this slice rebuilds, and the PM question on it was never answered | findings:before-2026-11-15.md "connection gives no token are the developers'," |
| findings.6 | Repository Download files are saved for the one user, and the composer uploads the same file again for every user | Download saves its file with a USER scope; Add from Repository fetches that file and re-uploads it through the chat's ALL_USERS upload, widening who may read a signed contract | findings:before-2026-11-15.md "may not see other users' USER-scoped Download files" · fe:data/composerAttachments.ts "export const ATTACHMENT_SCOPE = 'ALL_USERS' as const" |
| findings.7 | Only Legal roles use the Repository, yet the box with the Repository row also serves Submit with AI | the Repository's own proof work rests on "only Legal roles use the Repository"; the attach-context build draws the Repository origin in every box an agent answers, the requester's intake chat among them | findings:part-6-vault.md "only Legal roles use the Repository" · legal-repository-document.r.only-legal-roles-use-the-repository |
