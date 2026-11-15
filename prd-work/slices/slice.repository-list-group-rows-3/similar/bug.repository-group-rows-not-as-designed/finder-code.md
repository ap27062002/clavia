---
slice: slice.repository-list-group-rows-3
bug: bug.repository-group-rows-not-as-designed
finder: finder-code
angle: by code
kind_of_miss: a screen look QA checks against the design was built from words and the prototype, never measured beside the design
---

| place | why it may be the same miss |
|---|---|
| legal-repository-document.r.a-group-header-says-its-name-and-count | the header itself is still guessed numbers in a comment, not measured: fe:clavia/repository/repository.css "a 20px building or layers picture in light grey" with a raw colour fe:clavia/repository/repository.css "color: #B5B0A7;" and a 46px child indent fe:clavia/repository/repository.css "is indented 46px: its icon sits under" |
| legal-repository-document.r.one-level-of-grouping | the in-group dividers are hand-placed offsets (fe:clavia/repository/repository.css ".pb-row.is-in-grp + .pb-row.is-in-grp::before { left: 58px; }") and the group's loading line copies the same guessed indent (fe:clavia/repository/repository.css "padding: 10px 46px; font-size: 13px;"); nothing ties them to the design's measures |
| legal-repository-document.r.the-group-button-shows-it-is-on | the Group button's stack picture is a guessed size and colour: fe:clavia/repository/repository.css ".rp-group-ic { display: grid; width: 15px; height: 15px; color: var(--text-faint); }" |
| screen.repository-list.group-download-zip | the group header's ⋯ sits in fe:clavia/repository/repository.css ".rp-grp-act { margin-left: auto; }" with no size or colour of its own, so it inherits whatever the row has; never checked beside the design |
| screen.repository-upload-details.reason | the same group-header shape (chevron, title, child list indented) in the failed-files summary, with a faint chevron and a guessed 30px indent: fe:clavia/repository/repository.css ".rp-wc-grp-chev { display: grid; flex: none; color: var(--text-faint);" and fe:clavia/repository/repository.css "padding: 2px 0 4px 30px; list-style: none;" |
| screen.playbooks-list-screen.row | the shared list divider the Repository rows also use is drawn three times over with different rules (border-bottom, then box-shadow, then ::before 12px in): fe:clavia/clavia.css ".pb-row + .pb-row { box-shadow: inset 0 1px 0 var(--line-soft); }" and fe:clavia/clavia.css ".pb-row + .pb-row::before { content: ''; position: absolute; top: 0; left: 12px;" — layered by prototype edits, not measured |
| screen.intake-list | Intake's list rows are the same pb-row table (fe:clavia/intake/IntakeListScreen.tsx "label: 'Request', render: (r) => <span className=") so they carry the same unmeasured divider, row height and name weight: fe:clavia/clavia.css "font-size: 13.5px; font-weight: 500; color: var(--text);" |
| chat-thread.r.history-puts-the-agents-conversations-first | the History page groups rows under section headers whose weight and spacing are typed by hand: fe:clavia/clavia.css ".hx-section-t { margin: 0 0 8px; font-size: 14px; font-weight: 500; color: var(--text); }" over the same pb-row table, no divider under the header |
| chat-thread.r.the-history-head-folds-the-list | the rail's section heads (a folding group header) are small faint words with a guessed padding: fe:clavia/clavia.css "padding: 0 var(--item-pad) 7px;" then "color: var(--rail-text-faint);" |
| obj-lb-playbook-clause.r.a-section-is-the-name-its-clauses-share | the playbook view's section header row is a serif 19px heading with a 13px chevron and a raw hover colour: fe:clavia/clavia.css ".pbv-sec-fold svg { width: 13px; height: 13px; transform: rotate(90deg);" and fe:clavia/clavia.css ".pbv-idx-fold:hover, .pbv-idx-ren:hover { color: var(--text); background: #E9E5DD; }" |
| screen.playbook-view.index-toggle | the playbook index is a grouped list (section rows with clause rows under them) with guessed gaps and a 12px chevron: fe:clavia/clavia.css ".pbv-idx-group + .pbv-idx-group { margin-top: 6px; }" and fe:clavia/clavia.css ".pbv-idx-fold svg { width: 12px; height: 12px; display: block;" |
| screen.request-page.tab-documents | the request's document list redraws its row dividers three ways with a raw colour, last as an inset ::before line: fe:clavia/clavia.css ".rqp-docs--flat .rqp-dc + .rqp-dc::before { content: ''; position: absolute; top: 0; left: 10px; right: 10px; height: 1px; background: #F0EDE8;" |
| screen.playbook-artifact.versions | the versions list rows: a guessed padding and a weight of 550 on the chosen row: fe:clavia/clavia.css ".ver-row.is-on .ver-row-when { font-weight: 550; }" |
| screen.request-page.say-reply | reply rows nested under a comment are joined by a hand-placed hook line with a fractional offset and raw colour: fe:clavia/clavia.css "left: -23.75px; width: 18px;" and fe:clavia/clavia.css "border-left: 1.5px solid #DAD5CC;" |
| screen.settings | settings section titles switch weight by a class with no design measure behind it: fe:clavia/settings/settings.css ".sm-sec-t.is-strong { font-weight: 600; }" |
