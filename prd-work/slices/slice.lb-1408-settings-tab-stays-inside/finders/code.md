---
finder: code
slice: slice.lb-1408-settings-tab-stays-inside
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | ClaviaDialog is the one window for every dialog in the app, and it marks the box aria-modal="true" while handling Escape only. | A trap put on the shared dialog itself would change Tab for every dialog at once, including the ones whose own menus and lists already take the keys; the trap belongs on the Settings window, as the six pickers have it. | fe:clavia/shared/ClaviaDialog.tsx "if (e.key !== 'Escape') return" · fe:clavia/shared/ClaviaDialog.tsx "aria-modal=\"true\"" |
| code.2 | The window moves the focus to the open tab as it opens (autoFocus), so what opened Settings is already behind the focus when the trap reads its opener. | The trap reads its opener once on its first run and keeps a trail of the last focused controls, so an autoFocus inside the window does not lose the opener; a second read would take a control inside the window for it. | fe:clavia/settings/SettingsModal.tsx "autoFocus={key === tab}" · fe:clavia/shared/useFocusTrap.ts "the last few controls that took the focus, newest last" |
| code.3 | The trap has to be mounted on an element that holds the window's own controls, and the dialog hands its children a render function rather than an element. | The six pickers put the ref on their own root inside the dialog's render function; Settings must do the same, or the trap would sit on the portal host and count the page behind it as inside. | fe:clavia/chat/RepositoryPicker.tsx "useFocusTrap(innerRef)" |
