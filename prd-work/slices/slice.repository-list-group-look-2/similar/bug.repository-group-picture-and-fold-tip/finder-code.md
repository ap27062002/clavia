---
slice: slice.repository-list-group-look-2
bug: bug.repository-group-picture-and-fold-tip
finder: finder-code
angle: by code
kind_of_miss: a look rule names a picture or an icon button without its shape or its hover text
---

| place | why it may be the same miss |
|---|---|
| screen.repository-list.group-remove | the × beside the current Group choice is icon-only and names itself with the browser title, not Tip, on the same screen as the bug: fe:clavia/repository/RepositoryListScreen.tsx "title=\"Remove grouping\"" |
| screen.repository-upload-progress.close | the finished upload card's close is an icon-only X with a native title and no Tip (RepositoryUploads.tsx does not import Tip): fe:clavia/repository/RepositoryUploads.tsx "aria-label=\"Close\" title=\"Close\"" |
| screen.request-page.more | the request page's kebab is icon-only and names itself with a native title, though RequestPage.tsx already imports Tip for other buttons; the screen row gives only the aria-label, no hover text: fe:clavia/intake/RequestPage.tsx "title=\"More Actions\"" |
| screen.request-page.show-document | the header's icon button to unhide the document pane uses a native title, not Tip; the screen row names only the aria-label: fe:clavia/intake/RequestPage.tsx "aria-label=\"Show document\" title=\"Show document\"" |
| screen.playbook-view.fold | the twin of the bug: the section fold button switches a native title between Collapse and Expand, and no Playbooks file uses Tip: fe:clavia/playbooks/PlaybookView.tsx "title={open ? 'Collapse Section' : 'Expand Section'}" |
| screen.playbook-view.index-toggle | Hide Clause List is an icon-only button with a native title, no Tip; the row names the words but not the hover text's look: fe:clavia/playbooks/PlaybookView.tsx "title=\"Hide Clause List\"" |
