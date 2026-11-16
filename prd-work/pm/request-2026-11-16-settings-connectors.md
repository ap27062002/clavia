---
who: Harshal Kotti
date: 2026-11-16
kind: request
part: part-9-settings
source: said in a Claude Code session on 2026-11-16, for Settings › Connectors
---

# Request: Settings › Connectors shows each connection as it really is

Harshal Kotti, on the PM team, said on 2026-11-16 what the Connectors tab of Settings must show.
His words, as given:

I will have an organization level connections for DocuSign and Outlook, so if that is connected here it should come as connected, if it is not connected then it should show not connected, with a small description that ask admin to set this, something like this text, and for user level like SharePoint, if it is connected then it should show connected or it should show an button to connect. And remove the Microsoft SharePoint graph I think only SharePoint is required. Check in PRD whichever is.

## How the words were read

- "organization level connections for DocuSign and Outlook" are the one connection each that the
  settings row names (legal_intake_settings key default: `signing.docusign.connectionId` and
  `outlook.connectionId`), the ones signing and Email with Outlook already use.
- "if that is connected" was read as: that connection exists on the platform and is active.
- "user level like SharePoint" is the signed-in person's own active SharePoint connection, the
  one Add from SharePoint already looks for (Atlas LB-478).
- "an button to connect" is the same connect page Connect SharePoint opens from the + menu
  (LB-478); no second connect flow.
- "only SharePoint is required" answers the book's open question on which connectors stay:
  SharePoint, Outlook and DocuSign stay, Microsoft SharePoint Graph and the eight never named go.

## Follow-up, 2026-11-16 (Harshal Kotti)

> Rather than showing that checking text, shouldn't I just show an loader there?

Each Connectors row shows a small spinner in place of the "Checking…" text while its state is read.
