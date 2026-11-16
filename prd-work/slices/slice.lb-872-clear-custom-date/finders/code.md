---
finder: code
slice: slice.lb-872-clear-custom-date
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The date has no box to empty, so the text fix (#688, `FieldText allowEmpty`) could not reach it. | A clear for a date needs its own control; copying End date's keeps one calendar for both. | fe:clavia/shared/DatePicker.tsx "{onClear && value && (" | answered in code: `CustomDateField` passes `onClear={() => onSave('')}` to the shared `DateField` |
| code.2 | The `field` op's date shape: the page's own note (hp.date-shape-for-field-save) says Update refuses anything but YYYY-MM-DD. | An empty value must be accepted as a clear, not refused as a bad date. | fe:clavia/repository/RepositoryDocumentPage.tsx "take this exact shape and refuse anything else" | answered on QA: Update v18 clears a date on an empty value (Pranshu, LB-872, 16 Nov); checked again in the browser run of this slice |
| code.3 | Clear must not show on an already-blank date, or it would send a no-op clear. | A clear of a blank value would move Last updated for nothing. | fe:clavia/shared/DatePicker.tsx "{onClear && value && (" | answered in code: the shared picker already hides Clear while the value is blank; the DOM test checks it |
