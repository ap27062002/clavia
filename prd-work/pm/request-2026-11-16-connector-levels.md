---
who: Harshal Kotti
date: 2026-11-16
kind: request
part: part-9-settings
source: said in a Claude Code session on 2026-11-16, for Settings › Connectors, Add from SharePoint and Email with Outlook (Atlas LB-902)
---

# Request: SharePoint and DocuSign are the organization's, Outlook is each person's own

Harshal Kotti, on the PM team, said on 2026-11-16 that the connector levels written earlier that
day were the wrong way round. His words, as given:

something wrongly in the current settings connectors flow, the SharePoint and DocuSign connector will be orged over. So on UI, there wouldn't be any support to open that connection form or connect them. Whenever I click on connect SharePoint, I should be instead navigated to that settings page, and that settings page will for the connector will show that only admin can set this. You ask your admin whatever text you currently have. So this should be the flow for SharePoint and DocuSign, and Outlook will be user level. User can come into settings and connect that connector, and also there we have email with Outlook button in the input. When I click on email with Outlook and I do not have any active connection, then I should be navigated to the settings page. Or instead of that, disable email with Outlook button if connection is not connected. And on hover, show a tooltip that first enable, that first connect to Outlook using from the settings.

## His answers, in a question dialog the same day

1. Email with Outlook with no active Outlook connection of the person's own: "Disable + tooltip".
   The button is greyed, and on hover a tooltip like "Connect Outlook in Settings first."
2. Whose Outlook a draft goes through: "Own mailbox". Send, read and attach go through the
   signed-in person's own Outlook connection.
3. SharePoint at organization level: "One org connection". Everyone browses and imports (the
   chat's + menu and Repository Upload › SharePoint) through the organization's SharePoint
   connection, set by an admin.
4. What an admin sees on an organization row: "Same for everyone". The organization rows show the
   same "Not connected" and "Ask your admin to set this up." to an admin too; Settings only shows
   the state.

## How the words were read

- "orged over" was read as "organization level": one connection each for SharePoint and DocuSign,
  made by an admin on the platform, never from the app.
- "there wouldn't be any support to open that connection form" was read as: no Connect button for
  SharePoint or DocuSign anywhere, and the platform's connect page is never opened for them.
- "connect SharePoint" is the + menu's Connect SharePoint row (Atlas LB-478) and the Repository's
  Upload › SharePoint row when nothing is connected (Atlas LB-731); both now open Settings ›
  Connectors on the SharePoint row.
- "Outlook will be user level" was read as each signed-in person's own active Outlook connection,
  made from Settings › Connectors' Connect on the platform's connect page.
- "email with Outlook button in the input" is the Email with Outlook button on the request
  page's document toolbar and in the chat's side panel; he chose the second way he gave, the
  disabled button with a tooltip, in answer 1.
