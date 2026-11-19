# Gap confirmer recheck, 2026-11-19

Rechecked 6 old candidate rows (G7) and 5 old chat-flows rows against today's code.

## Book work (the target row is silent, so these are book questions, not code gaps)

The code shows in-between words that these book rows do not name. The book must name them (or say they are free) before a gap can be judged.

- screen.repository-list.upload: no tip words for the starting state ("Upload is starting…", "Upload is not available yet.", "Wait until your upload finishes, or cancel it.").
- screen.repository-upload-menu.sharepoint: no words for the misconfigured state ("SharePoint connection is misconfigured").
- screen.request-page.email-outlook: no tooltip words while the connection is read ("Checking your Outlook connection…").
- screen.request-page.reconnect-editor: no in-between label for Check again ("Checking…").
- screen.settings.skills-add: no busy label ("Adding…").
- screen.share-playbook-dialog.k.before-first-answer: no quoted loading words ("Loading…"), and no failed words ("Couldn’t load who has access").
- chat-turn.f.text: no rule says how a reply is rated (copy, Good response, Bad response); owed since LB-911.

## Still open

- rule-differs:screen.template-page.create-draft.place stays confirmed: Create Draft is still in mx-tpl-bar at the top of the template page; the book says the foot. A person must pick whether the book or the code moves. No Atlas ticket covers it (LB-769 is the Share dialog's Copy Link).
