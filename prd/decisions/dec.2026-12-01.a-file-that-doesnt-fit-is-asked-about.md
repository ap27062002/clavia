---
id: dec.2026-12-01.a-file-that-doesnt-fit-is-asked-about
kind: decision
title: A file that doesn't read like a contract, or doesn't match its name, is asked about before anything is built
status: agreed
---

# A file that doesn't read like a contract, or doesn't match its name, is asked about before anything is built

## 1. Question
In QA, Upload made a residential tenancy agreement named "Mutual NDA - standard.docx" into a Mutual NDA template with no warning (Atlas LB-1612), and the book said a file that doesn't read like a contract template is left out with no way back. Should Clavia use or drop such a file on its own, or ask the person?

## 2. Choice

```decision
id: dec.2026-12-01.a-file-that-doesnt-fit-is-asked-about
question: A file given to Upload or Extract doesn't read like a contract template (Upload) or a contract (Extract), or its content doesn't match its name. Does Clavia use it, leave it out, or ask?
options: [Clavia asks with a card before building, naming what it thinks the file is ("<file> reads like a <what it is>, not a <type>. Leave it out, or use it anyway?"); Leave it out puts it under Left out with its reason, Use it anyway uses it as given; Upload and Extract alike | Upload leaves it out with no way back, as the book said (B8.4) | Clavia uses it as its name says]
chosen: Clavia asks with a card before building, naming what it thinks the file is ("<file> reads like a <what it is>, not a <type>. Leave it out, or use it anyway?"); Leave it out puts it under Left out with its reason, Use it anyway uses it as given; Upload and Extract alike
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-01, on the B8.4 line: pm:request-2026-12-01-templates-ask-about-files-that-dont-fit.md "This is fine, ideally it should have asked the user", then, asked "Confirm LB-1612, and change the PRD to 'ask' too?": pm:request-2026-12-01-templates-ask-about-files-that-dont-fit.md "Confirm + change PRD". Extract follows because pm:request-2026-12-01-templates-ask-about-files-that-dont-fit.md "Clavia is one agent and must behave the same in every flow".
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-01
answers: []
changes: [conv.template-drafting.r.a-file-that-doesnt-fit-is-asked-about, conv.template-drafting.r.left-out-files-say-why, conv.template-drafting.r.upload-asks-nothing-about-content, conv.template-drafting.r.what-the-grouping-cards-file-count-counts, legal-template.upload-sort-out-other-files.r.file-not-a-contract, legal-template.upload-sort-out-other-files.r.file-not-what-its-name-says, legal-template.extract-check-the-contracts.r.file-that-doesnt-fit-is-asked-about, legal-template.start-uploading.r.runs-four-steps-and-asks-nothing-about-content, kind.template-card.does-not-fit, legal-template.upload-sort-out-other-files.t.does-not-fit, legal-template.upload-sort-out-other-files.t.not-a-contract, legal-template.upload-sort-out-other-files.t.not-what-its-name-says, legal-template.extract-check-the-contracts.t.does-not-fit]
may_change_if: people find the card asked too often for files that are plainly not contracts
```

## 3. Why
Clavia is one agent and behaves the same in every flow; whenever it is unsure what something is, it asks rather than guessing or skipping (the same day's related decisions in the request). A file whose content and name disagree is exactly such a doubt, and so is a file that does not read like what the flow makes. What the book decides around his words, and why:

- **Where the card comes:** after Clavia has read the files and before the grouping card (or, with one file in Upload, before anything else is asked or built), because the answer changes what the grouping card proposes.
- **One question per file,** at most four to a card, as every card (chat-turn.r.question-card-at-most-four-at-a-time).
- **Its options:** Leave it out (Recommended) · Use it anyway, plus Something else as on every card that is not a fixed choice. No third "Use it as a <what it is>" button: the words he confirmed name two options, and a person who wants the file used as the other type says so under Something else.
- **Not asked:** a file Clavia cannot read (cannot be opened, password protected): nothing says what it is, so its message stays. Extract's unsigned contracts, the other side's paper and amendments keep their own Left out rows and buttons: Clavia knows what each of those is.
