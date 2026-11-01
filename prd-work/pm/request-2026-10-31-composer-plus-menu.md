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

2026-11-01, on http://localhost:5178/playbooks/new, word for word: "Here, the chat behavior should be
completely similar to that of ChargePoint. Like currently, you can see that the mic functionality
works differently than the ChargePoint. I want the complete same behavior. If you want to keep the
code base or library for the dictation completely similar to that of www, you can do that. Then also
check for all the proper functions, that is add photos and files works correctly, correctly
attachment git edits in the similar manner with similar UI, do everything works correctly for it.
Then upload folder should also work correctly same as the charge point. Also the loading state of
attachment is currently wrong and all. After this is done, check how does the also check if
something needs to be done for the deep research thing. After this is done, we have only SharePoint
left, and in SharePoint what I want to do is check how it is done in ChargePoint, because here do I
need to connect SharePoint first, and how does it happen in ChargePoint? Is the connection already
made? And also once this is fixed, when some attachment is added, I type some message and then just
hit, the attachment is not shown here in the chat even when I have added it in the main message."

What changed, each read off the enterprise chat live and its www source:

- Dictate works as there: what is heard lands at the caret as a grey, italic draft; typing keeps it
  recording; a 16-bar waveform and outlined ✕ (Cancel) and ✓ (Done) stand in place of mic and send;
  ✕ or Esc drops the words since the last keystroke, ✓ or Enter keeps them and sends nothing;
  leaving the tab is Done; "Listening..." in the empty box; its start, stop and disconnected sounds;
  a popover when the mic is blocked, missing, busy or cannot connect.
- So send shows only once there is something to send, and not while recording, as there. This
  undoes the earlier "send always shown" (2026-10-31), which the request for "complete same
  behavior" overrides.
- Attachment cards as there: 264x48 file cards with the type's glyph and "Microsoft Word", "PDF",
  "CSV"; a folder reads "ZIP · 2 files · 1 skipped"; images first; 12px apart.
- A sent message shows its files at once, above its bubble, two 264px cards to a row, as there.
  Files alone can be sent.

2026-11-01, with screenshots of a picture sent alone in each app, word for word: "And in a
attachment, like image attachment, in charge point appears as this in the chat, while in my case
it appears completely different. Why this thing was missed, haven't I added you to ask you to
match the complete behavior? Match for multiple media types. I want each and every behavior to be
same."

So a sent message's files follow the enterprise chat's sent Media block (www generateMediaBlock,
Media, MediaViewer), read off its source and its live page:

- Pictures alone are 88px tiles in a row that wraps, four as a 2x2, five at most with "+N" over
  the fifth. Any other mix is 264x48 file cards, two to a row, an odd last card under the right
  column, ten at most with "+N more" on the tenth. HEIC and TIFF count as files.
- A click opens the file by itself in the media viewer: a blurred page, a dark bar with Download
  and Close, the file at 90% of a dark stage. Pictures and videos are fitted; a PDF has its own
  bar (zoom, pages, rotate); CSV, Word, PowerPoint and text or code files read in a white panel.
  Excel, legacy Office, Markdown, HTML, XML, zips and audio download instead.
- The files read back in the order the box showed them, pictures first.
- A chat started with files alone is named Untitled until it is renamed.
