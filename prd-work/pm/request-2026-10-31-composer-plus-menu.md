---
who: Harshal Kotti
date: 2026-10-31
kind: request
part: part-2-playbooks
source: said in chat
---

# Request: the chat box's + menu works as the enterprise chat's (ChargePoint) does

The words, as given, with a screenshot of the enterprise chat's Create a new Playbook page
(chargepoint…/a/ua-enterprise-chat/homepage?createPlaybook=true) and its + menu open:

https://chargepoint.matrix-uat.unifyapps.com/a/ua-enterprise-chat/homepage?createPlaybook=true&b_WCebk-chatId=new
The when creating a playbook, the proper options when the plus icon is clicked should be
completely similar to charge point, and also their working should be also be similar. I think
skills and connectors, I am not sure if they make sense or not, but remaining all, please add
functionality for them.

Asked next: "continue, build it same as ChargePoint".

## What the enterprise chat's + menu holds (seen on 2026-10-31)

Add photos & files · Upload folder · Add from SharePoint — Deep Research · Create Image —
Skills › (search, the tenant's skills, Manage Skills) · Connectors › (Manage Connectors) —
Enhance prompt (greyed while the box is empty). Deep Research puts a "Research" chip beside +,
removed with its ×.

## Ours before this request

The prototype's menu: Upload file (a toast, "comes with the Vault"), Web search and Deep
research ticks that send nothing, Apps, Skills, Agents and Projects of sample data, and five
Create items that add a chip and send nothing.

## Narrowed the same day (decided_by: Harshal Kotti)

"I only want the first 4 options present in this charge point popper. To be supported here."
So the menu holds Add photos & files, Upload folder, Add from SharePoint and Deep Research;
Create Image, Skills, Connectors and Enhance prompt are not offered. And: "also open the
popover at top" — it opens above +, as the enterprise chat's does.

## SharePoint and the sent message (same day)

"yes, go ahead with SharePoint and fix the attachment display", then "Match the exact behavior
same as chargepoint". So Add from SharePoint follows the enterprise chat's useConnection,
SharePointMenuItem and SharePointPickerModal: hidden without the connection-auth automation,
"Connect SharePoint" without the person's own connection, greyed "SharePoint connection is
misconfigured" for a domain that is not a SharePoint tenant, otherwise Microsoft's picker on that
tenant. A sent message shows the files it carried above its bubble.

On the look, with screenshots of both: "why this UI different from chargepoiut UI" and "still the
Ui different after adding attachment". So the 15-day warning is a grey tab behind the box's top
edge, an image is a bare tile with × on its corner, and a file is a compact card.

Then, with a screenshot of the enterprise chat's page: "add description too same as image and
also match the title create new playbook same as image". So the heading reads "Create a new
*Playbook*" with the line "Define playbooks with baselines, fallbacks, and negotiation guidelines
for contract reviews" under it.

And: "also match the complete UI of title description and copilot input same as chargepoint".
So the page takes the enterprise chat's sizes, read off its computed styles: glyph 70px, heading
Spectral 36/44, line Spectral 17/20, a 640px box with radius 24 and a soft shadow, Geist 15/24
text, the placeholder "Upload sample contracts and define what kind of playbook you want", a round
+ and a round dark send that shows only once there is something to send. Its Dictate (mic) button
is not added: it is not among the four options asked for.

Then, with a screenshot of the enterprise chat's box: "why this send button missing , keep
complete UI same as chargepoint". So the dark round send is always shown, and Dictate (mic) sits
beside it; it types what is said into the box with the browser's own speech recognition, and is
not shown in a browser that has none.

And: "when adding attchmnet , the loading state is not same as chargepoint". So while a file goes
up, a 20px spinner ring stands where its picture or icon will be (the enterprise chat's
Spacious/CompactMediaItem with Loader xs), and a file card keeps its type under its name.

A failed upload now looks as there: a red border, a red "!" badge on the corner that gives way
to × on hover, the name in red with "File upload failed" under it, the reason in the tooltip,
and no retry button (a failed picture shows a grey picture icon).

Then: "yourself taste the complete behavior of all the drop down menu options. Check thoroughly
for each and every case." Every row was tried. Two things were fixed: removing the Deep
Research pill no longer takes focus off the text box (ToolPill prevents the mousedown), and
Dictate no longer reads a ref while drawing.
