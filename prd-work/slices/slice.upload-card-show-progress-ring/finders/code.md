---
finder: code
slice: slice.upload-card-show-progress-ring
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | `.rp-up-link` is a text link inside the card's step line, which is a tight flex row. | A box-shadow or border ring would push or clip the line. | fe:clavia/repository/UploadCornerCard.tsx "<button ref={viewRef} type=\"button\" className=\"rp-up-link\" onClick={() => setDetails(true)}>" | closed: the ring is an outline, which takes no room; offset 2px as `.rp-note-link` does |
| code.2 | Focus comes back to Show progress when Upload details closes (viewRef). | A ring on every `:focus` would show after a mouse click too. | fe:clavia/repository/UploadCornerCard.tsx "// View details, or Show progress while the batch runs: focus goes back to it on Close" | closed: the ring is on `:focus-visible` only, as the × and the Repository's other links do |
