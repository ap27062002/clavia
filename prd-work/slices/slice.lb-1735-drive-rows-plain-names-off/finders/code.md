---
finder: code
slice: slice.lb-1735-drive-rows-plain-names-off
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The SharePoint row and the three cloud rows are drawn by two different components with two different state functions. | The change must turn off all four rows, and only one of the two places draws the SharePoint row: a change made only in `CloudMenuRows` leaves SharePoint choosable. | fe:clavia/chat/Composer.tsx "const hasSub = newChat && !disabled && sharePointRowHasSub(sp.row)" · fe:clavia/chat/CloudFilePicker.tsx "export function CloudMenuRows({" | confirmed: both places must change |
| code.2 | `useSharePoint` and `SHAREPOINT_ROW_TEXT` are shared with the Repository's Upload menu. | Turning the Add menu's SharePoint row off must not turn the Repository's "Add from" row off, which still reads SharePoint or Connect SharePoint. | fe:clavia/repository/RepositoryListScreen.tsx "const label: sp.row === 'add'" | confirmed: the Repository keeps its row |
| code.3 | The Added menu's keyboard walk only visits `button:not(:disabled)`. | Disabling the four rows also takes them out of the arrow walk, which the book's keyboard rule allows only because they are not choosable. | fe:clavia/chat/Composer.tsx "querySelectorAll<HTMLButtonElement>('button:not(:disabled)')" | closed: the walk skips them, as it should |
| code.4 | A disabled `<button>` gives a hovered title no tooltip, so the reason cannot reach the person through the disabled control. | `screen.composer.drive-row` says hovering a row shows why it is not supported; a `title` on a disabled button is not shown by most browsers, so the reason would be invisible unless it lives on a wrapper. | fe:clavia/chat/CloudFilePicker.tsx "title={state === 'unavailable' ? reason : undefined}" | confirmed: the reason needs a wrapper or aria, not a title on the disabled button |
| code.5 | `driveSub` and the `opensSub` branch key off `aria-haspopup` and `data-drive`, which today only a row with a submenu has. | With every row off, those attributes go, so the Right-arrow branch must not fire for a drive row again; leaving `opensSub` as it is is safe only while no drive row carries `data-drive`. | fe:clavia/chat/Composer.tsx "if (opensSub(e.key) && on.getAttribute('aria-haspopup') === 'menu' && on.dataset.drive)" | closed: no row carries either attribute once the rows are off |
