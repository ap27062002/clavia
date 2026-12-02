---
finder: code
slice: slice.lb-1368-submit-stays-off-until-closed
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the sent mark is set only after a submit that landed, so a failed submit still turns the button back on for the person to try again | setting it before the call would leave a failed form stuck on Submitting… | fe:clavia/intake/RequestForm.tsx "setSent(true)" |
| code.2 | the form is never reopened with the same state, since the dialog unmounts on close | the sent mark needs no reset | fe:clavia/intake/RequestForm.tsx "const [sent, setSent] = useState(false)" |
