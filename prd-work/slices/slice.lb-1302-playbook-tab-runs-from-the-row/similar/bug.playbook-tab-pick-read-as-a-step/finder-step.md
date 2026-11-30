---
slice: slice.lb-1302-playbook-tab-runs-from-the-row
bug: bug.playbook-tab-pick-read-as-a-step
finder: finder-step-lb1302
angle: by step kind
kind_of_miss: a state rule or screen row promises a pick step before the action, where the screen's own row control starts it
---

| place | why it may be the same miss |
|---|---|
| google-docs-add-on.run-playbook.r.a-run-checks-the-document-as-word-does | it says the sidebar shows the Word pane's Playbook tab "in its states, words and behaviour" and that "a person who may run picks a playbook in the sidebar and presses Run"; the Word pane's rule for those states no longer has a step before Run, and the sidebar's own screens rows still name one, so the rule carries the same miss through the pane it copies |
| feat.request-doc-playbook-ask.step.run | the journey step reads "pick a playbook, or the suggested one, and run it" with screen.request-doc-playbook.run; the pane's first state is the playbook list and the row's own Run is both the pick and the run, so the step may read as a pick step before the run |
