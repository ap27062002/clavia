---
id: legal-template.upload-sort-out-other-files
kind: action
thing: legal-template
verb: domain
title: Leave out, join or keep apart the uploaded files that are not one plain template
feature: feat.template-upload.scope.dialog
who_may: [actor.legal-admin, actor.lawyer]
started_from: []
started_by: [legal-template.upload-read-template-files]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.upload.r.file-not-a-contract -> legal-template.upload-sort-out-other-files.r.file-not-a-contract, legal-template.upload.r.file-password-protected -> legal-template.upload-sort-out-other-files.r.file-password-protected, legal-template.upload.r.file-cannot-be-opened -> legal-template.upload-sort-out-other-files.r.file-cannot-be-opened, legal-template.upload.r.file-the-same-document-twice -> legal-template.upload-sort-out-other-files.r.file-the-same-document-twice, legal-template.upload.r.file-in-another-language -> legal-template.upload-sort-out-other-files.r.file-in-another-language, legal-template.upload.x.a-memo-and-a-locked-file -> legal-template.upload-sort-out-other-files.x.a-memo-and-a-locked-file, legal-template.upload.x.a-german-dpa-among-english-files -> legal-template.upload-sort-out-other-files.x.a-german-dpa-among-english-files, legal-template.upload.t.same-document-twice -> legal-template.upload-sort-out-other-files.t.same-document-twice, legal-template.upload.t.not-a-contract -> legal-template.upload-sort-out-other-files.t.not-a-contract, legal-template.upload.t.password-protected -> legal-template.upload-sort-out-other-files.t.password-protected, legal-template.upload.t.could-not-be-read -> legal-template.upload-sort-out-other-files.t.could-not-be-read]
---

# Leave out, join or keep apart the uploaded files that are not one plain template

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-upload-sort-out-other-files.md](../../answers/legal-template-upload-sort-out-other-files.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-29.split-upload, what Upload does with a file that is not a contract, is password-protected, cannot be opened, is the same document twice, or is in another language is an action of its own, started in the same run by legal-template.upload-read-template-files. Since chg.2026-12-01.templates-ask-about-files-that-dont-fit, a file that doesn't read like a contract template, or whose content doesn't match its name, is asked about before anything is built, never left out or used silently (dec.2026-12-01.a-file-that-doesnt-fit-is-asked-about); a file that cannot be opened or is password protected is still left out with its message, since nothing says what it is.

## 2. Rules

### What happens with each kind of file

#### legal-template.upload-sort-out-other-files.r.file-not-a-contract · A file that doesn't read like a contract template is asked about, then left out or used
**If** a file doesn't read like a contract template (a memo, a policy, a guide), **then the system shall** ask about it before the grouping card, as conv.template-drafting.r.a-file-that-doesnt-fit-is-asked-about says ("Pricing memo.docx reads like a pricing memo, not a contract template. Leave it out, or use it anyway?", legal-template.upload-sort-out-other-files.t.does-not-fit); on Leave it out, list it under Left out on the grouping card with "it doesn't read like a contract", with no button, and say "<file> was not used: it doesn't read like a contract template." (legal-template.upload-sort-out-other-files.t.not-a-contract); on Use it anyway, make it as Upload makes every file, kept as it is. It is never left out, or used, without being asked.

```rule
id: legal-template.upload-sort-out-other-files.r.file-not-a-contract
ears: unwanted
uses: [legal-template.f.blocks, conv.template-drafting.r.a-file-that-doesnt-fit-is-asked-about, kind.template-card.does-not-fit]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-12-01.a-file-that-doesnt-fit-is-asked-about
questions: []
examples: [legal-template.upload-sort-out-other-files.x.a-memo-and-a-locked-file, legal-template.start-uploading.x.three-files-one-match]
sources:
  - pm:request-2026-11-26-templates.md "it doesn't read like a contract"
  - pm:request-2026-11-26-templates.md "was not used: it doesn't read like a contract template."
  - pm:request-2026-12-01-templates-ask-about-files-that-dont-fit.md "This is fine, ideally it should have asked the user"
  - pm:request-2026-12-01-templates-ask-about-files-that-dont-fit.md "Confirm + change PRD"
```

#### legal-template.upload-sort-out-other-files.r.file-not-what-its-name-says · A file whose content doesn't match its name is asked about, then left out or used
**If** a file reads like a contract, but its content doesn't match the type its name, or the note, gives it (a tenancy agreement named "Mutual NDA - standard.docx"), **then the system shall** ask about it before the grouping card, or with one file before anything else is asked or built, as conv.template-drafting.r.a-file-that-doesnt-fit-is-asked-about says: "<file> reads like a <what it is>, not a <type>. Leave it out, or use it anyway?" (legal-template.upload-sort-out-other-files.t.does-not-fit); on Leave it out, list it under Left out with "it reads like a <what it is>, not a <type>", with no button, and say "<file> was not used: it reads like a <what it is>, not a <type>." (legal-template.upload-sort-out-other-files.t.not-what-its-name-says); on Use it anyway, make it as Upload makes every file: named from its file name (legal-template.upload-group-and-name.r.how-upload-names-a-template) and kept as it is. It is never made under its name's type without being asked.

```rule
id: legal-template.upload-sort-out-other-files.r.file-not-what-its-name-says
ears: unwanted
uses: [legal-template.f.blocks, legal-template.f.type, legal-template.f.title, conv.template-drafting.r.a-file-that-doesnt-fit-is-asked-about, kind.template-card.does-not-fit]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-12-01.a-file-that-doesnt-fit-is-asked-about
questions: []
examples: [legal-template.upload-sort-out-other-files.x.a-tenancy-agreement-named-mutual-nda]
sources:
  - pm:request-2026-12-01-templates-ask-about-files-that-dont-fit.md "Mutual NDA template with no warning (Atlas LB-1612)"
  - pm:request-2026-12-01-templates-ask-about-files-that-dont-fit.md "or doesn't match its name (a tenancy agreement called 'Mutual NDA'), Clavia asks the user instead of silently using or dropping it"
  - pm:request-2026-12-01-templates-ask-about-files-that-dont-fit.md "reads like a tenancy agreement, not a Mutual NDA. Leave it out, or use it anyway?"
  - pm:request-2026-12-01-templates-ask-about-files-that-dont-fit.md "Confirm + change PRD"
```

#### legal-template.upload-sort-out-other-files.r.file-password-protected · A password-protected file is left out
**If** a file is password protected, **then the system shall** leave it out, list it under Left out with "it is password protected. Remove the password and add it again.", say "<file> was not used: it is password protected. Remove the password and add it again." (legal-template.upload-sort-out-other-files.t.password-protected), and offer no way to bring it back in this chat.

```rule
id: legal-template.upload-sort-out-other-files.r.file-password-protected
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload-sort-out-other-files.x.a-memo-and-a-locked-file]
sources:
  - pm:request-2026-11-26-templates.md "it is password protected. Remove the password and add it again."
  - pm:request-2026-11-26-templates.md "Files that cannot be read, are password protected or are not contracts cannot be brought back."
```

#### legal-template.upload-sort-out-other-files.r.file-cannot-be-opened · A file that cannot be opened is left out
**If** a file cannot be opened, **then the system shall** leave it out, list it under Left out with "it could not be read", say "<file> could not be read." (legal-template.upload-sort-out-other-files.t.could-not-be-read), and offer no way to bring it back.

```rule
id: legal-template.upload-sort-out-other-files.r.file-cannot-be-opened
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload-sort-out-other-files.x.a-memo-and-a-locked-file]
sources:
  - pm:request-2026-11-26-templates.md "it could not be read"
  - pm:request-2026-11-26-templates.md "Files that cannot be read, are password protected or are not contracts cannot be brought back."
```

#### legal-template.upload-sort-out-other-files.r.file-the-same-document-twice · The same document twice, under two names, makes one template
**When** two files hold the same document under different names, **the system shall** make one template from them, and say on the grouping card "<file B> is the same as <file A>" (legal-template.upload-sort-out-other-files.t.same-document-twice).

```rule
id: legal-template.upload-sort-out-other-files.r.file-the-same-document-twice
ears: event
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload-group-and-name.x.two-versions-of-one-msa]
sources:
  - pm:request-2026-11-26-templates.md "under different names · One template · On the card:"
  - pm:request-2026-11-26-templates.md "is the same as <file A>"
```

#### legal-template.upload-sort-out-other-files.r.file-in-another-language · A file in another language keeps its wording and makes its own template
**When** a file is in another language than the rest, **the system shall** keep its wording, set the template's Language to that language (conv.template-drafting.r.how-the-language-is-set), and make it its own template.

```rule
id: legal-template.upload-sort-out-other-files.r.file-in-another-language
ears: event
uses: [legal-template.f.language, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.upload-sort-out-other-files.x.a-german-dpa-among-english-files]
sources:
  - pm:request-2026-11-26-templates.md "Wording kept; Language set; its own template"
```

## 3. Examples

```example
id: legal-template.upload-sort-out-other-files.x.a-memo-and-a-locked-file
rules: [legal-template.upload-sort-out-other-files.r.file-not-a-contract, conv.template-drafting.r.a-file-that-doesnt-fit-is-asked-about, legal-template.upload-sort-out-other-files.r.file-password-protected, legal-template.upload-sort-out-other-files.r.file-cannot-be-opened, legal-template.upload-build-and-reply.r.nothing-usable-makes-nothing]
case: bad-input
states: []
given:
  - Grace uploads "Pricing memo.docx" (a memo), "Board NDA.docx" (password protected) and "Old MSA.doc" (damaged)
when: Clavia reads them
then:
  - one card asks "Pricing memo.docx reads like a pricing memo, not a contract template. Leave it out, or use it anyway?", Leave it out (Recommended) · Use it anyway; Board NDA and Old MSA are not asked about, since they cannot be read
  - Grace picks Leave it out
  - all three are left out, none with a button to bring it back, and nothing is made
  - Clavia says "None of the files could be used:" with "Pricing memo was not used: it doesn't read like a contract template.", "Board NDA was not used: it is password protected. Remove the password and add it again." and "Old MSA could not be read."
proof: none
```

```example
id: legal-template.upload-sort-out-other-files.x.a-tenancy-agreement-named-mutual-nda
rules: [legal-template.upload-sort-out-other-files.r.file-not-what-its-name-says, conv.template-drafting.r.a-file-that-doesnt-fit-is-asked-about, legal-template.upload-build-and-reply.r.nothing-usable-makes-nothing]
case: bad-input
states: []
given:
  - Grace uploads one file, "Mutual NDA - standard.docx", which holds a residential tenancy agreement (Atlas LB-1612)
when: Clavia reads it
then:
  - before anything else is asked or built, one card asks "Mutual NDA - standard.docx reads like a tenancy agreement, not a Mutual NDA. Leave it out, or use it anyway?", with Leave it out (Recommended), Use it anyway and Something else
  - no Mutual NDA template is made while the card waits
  - Grace picks Leave it out; nothing is made, and Clavia says "None of the files could be used:" with "Mutual NDA - standard was not used: it reads like a tenancy agreement, not a Mutual NDA."
  - read back: after a reload, the Templates list shows no new Mutual NDA
proof: none
```

```example
id: legal-template.upload-sort-out-other-files.x.a-german-dpa-among-english-files
rules: [legal-template.upload-sort-out-other-files.r.file-in-another-language]
case: happy
states: [legal-template.s.draft]
given:
  - Grace uploads an English MSA and "Auftragsverarbeitung.docx", a DPA in German
when: Clavia groups them
then:
  - the DPA is its own template, its German wording kept
  - read back: its Details after a reload show Language German
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The flow's ripple rows are on its starter, legal-template.start-uploading.

## 5. People part way through
None: it is a part of the run its starter, legal-template.start-uploading, begins, and that page answers for people part way through.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.upload-sort-out-other-files.k.same-time | same-time | legal-template.upload-group-and-name.x.two-people-upload-the-same-msa |
| legal-template.upload-sort-out-other-files.k.copy | copy | n/a: Upload makes templates from files; copying a template is legal-template.clone |
| legal-template.upload-sort-out-other-files.k.outside | outside | legal-template.upload-read-template-files.r.file-scan |
| legal-template.upload-sort-out-other-files.k.who-may | who-may | legal-template.start-uploading.r.who-may |
| legal-template.upload-sort-out-other-files.k.time | time | n/a: each template is made when its blanks card is applied; nothing waits on a clock |
| legal-template.upload-sort-out-other-files.k.deleted-link | deleted-link | legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved |
| legal-template.upload-sort-out-other-files.k.empty-input | empty-input | legal-template.start-uploading.r.upload-opens-a-chat |
| legal-template.upload-sort-out-other-files.k.server-check | server-check | legal-template.start-uploading.r.who-may |
| legal-template.upload-sort-out-other-files.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.upload-sort-out-other-files.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.upload-sort-out-other-files.t.same-document-twice | screen.template-grouping-card | <file B> is the same as <file A> | the two files make one template | legal-template.upload-sort-out-other-files.r.file-the-same-document-twice | yes |
| legal-template.upload-sort-out-other-files.t.does-not-fit | screen.question-card | <file> reads like a <what it is>, not a <type>. Leave it out, or use it anyway? | asked before the grouping card, one question per file that doesn't read like a contract template or doesn't match its name; <type> is the type its name or the note gives it, else "contract template"; Leave it out (Recommended) · Use it anyway · Something else; nothing is built until it is answered | conv.template-drafting.r.a-file-that-doesnt-fit-is-asked-about | yes |
| legal-template.upload-sort-out-other-files.t.not-a-contract | screen.bot-turn | <file> was not used: it doesn't read like a contract template. | the person picked Leave it out on the file's card; the file is left out, with no button, and comes back only if the person says so in the chat | legal-template.upload-sort-out-other-files.r.file-not-a-contract | yes |
| legal-template.upload-sort-out-other-files.t.not-what-its-name-says | screen.bot-turn | <file> was not used: it reads like a <what it is>, not a <type>. | the person picked Leave it out on the file's card; the file is left out, with no button, and comes back only if the person says so in the chat | legal-template.upload-sort-out-other-files.r.file-not-what-its-name-says | yes |
| legal-template.upload-sort-out-other-files.t.password-protected | screen.bot-turn | <file> was not used: it is password protected. Remove the password and add it again. | the file is left out; adding it again means a new Upload with the password removed, from the dialog's Choose Files (screen.upload-templates-dialog.choose-files) | legal-template.upload-sort-out-other-files.r.file-password-protected | yes |
| legal-template.upload-sort-out-other-files.t.could-not-be-read | screen.bot-turn | <file> could not be read. | the file is left out and cannot be brought back | legal-template.upload-sort-out-other-files.r.file-cannot-be-opened | yes |

## 8. Open questions
None of its own.
