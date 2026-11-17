# Evidence: the Word view, loop round 3, font size, page width, form fields and lists

Drawn by `renderDocxToHtml` in Chromium (the loop 3 harness), before (origin/main 7d1cf1e2) and after (this branch).
Each image is before on the left, after on the right, and Word's own PDF third where there is one.

| file | what to see |
|---|---|
| uk-lambert6-p3.jpg | UK Lambert 6 template: no font size in the file. Before, 16px text wrapped far earlier than Word; after, 10pt, and the lines break where Word's PDF breaks them ("…any Background / disclosed by that Party…") |
| dstl-p21.jpg | DSTL ACC template, also no font size: before, page 21 grew past A4 to hold its text (12 of 21 pages grew so); after, the text fits and the pages are A4 (3 grow) |
| n16-orient-scroll.jpg, uk-msc-scroll.jpg | review of #770, panels of 900px and 400px: before (scale 1.00 / 0.49, landscape page cut off at -152px), the first push (scale 0.78 / 0.35: every portrait page shrunk for one landscape page) and this push (scale 1.00 / 0.49 as before; the landscape page starts at 12px and its right edge is reached by scrolling sideways). Left image at scroll 0, right image scrolled to the landscape page's right edge |
| uk-msc-checkboxes-p573.jpg | UK MSC schedules, Schedule 26: 62 legacy check boxes (FORMCHECKBOX) drew nothing before; after, each draws ☐ |
| n10-sdt-p1.jpg | crafted: a legacy check box ticked by default draws ☒, a legacy drop-down draws its chosen entry "OPTION ONE SELECTED"; the legacy text field keeps its text |
| or-mediation-p5.jpg | Oregon mediation contract: a FORMCHECKBOX with no field data draws an empty box |
| n01-legalnum-p1.jpg | crafted: a list taking its levels from a numbering style (w:numStyleLink) drew no numbers; after "Part A", "A-1", "[i]", "A-2", "Part B", "B-1"; a paragraph style naming list 4 with no level drew none; after "Part C", "Part D" |
| short-form-p12.jpg | UK Short Form Contract (public): its "Audit" definition list uses w:numStyleLink and drew no "(a)" to "(i)" before; after, it does |
