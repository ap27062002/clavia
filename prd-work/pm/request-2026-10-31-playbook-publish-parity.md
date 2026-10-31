---
who: Harshal Kotti
date: 2026-10-31
kind: request
part: part-2-playbooks
source: said in chat
---

# Request: publishing a playbook behaves exactly as the enterprise chat (ChargePoint) does

The words, as given.

in playbook, I'm not sure currently whether the published behavior is completely similar to charge point or not, please check once that. Do complete parity and make the published behavior completely similar. Also, check for the in publishing, the playbook URL, I think that doesn't correctly opens currently. For the legal brain app case, that is Clavia, while it works correctly for the charge point, thoroughly check how charge point have implemented that. And implement in the similar manner in our case too. And also check for the restricted the view and view who all can view that playbook. And correct it. Another agent is also simultaneously making some changes. So make sure that your changes don't interfere with it.

## What the enterprise chat does, and what changed here (decided_by: Harshal Kotti)

Read from the enterprise chat's code (www PublishArtifact, ArtifactsHelper.buildArtifactUrl,
ArtifactsManager) and its app config (ua-enterprise-chat.json, "Playbook Details" page).

- **The link keeps the app's mount path.** The enterprise chat builds it as the domain, the
  tenant's base path, then `/playbooks/<name>/details`. Ours left the mount path out
  (`location.origin` + `/playbooks/…`), so on a path-hosted app (`/c/<appId>/`) the copied
  link landed outside the app. It now carries the same base the router uses.
- **The owner opening the link reads the published page.** The details page's redirect of a
  user with EDIT into the chat is switched off there (`disabled: true`); ours redirected the
  owner into the chat. Now everyone who may see it gets the published, read-only page.
- **The link opens a page of its own.** Asked next, with a screenshot of the enterprise chat's
  link page (chargepoint…/a/ua-enterprise-chat/artifacts/<name>/details): "in my case, when I
  am copying that link, and opening, the published playbook, it is once again opening the same
  chat or the same page, which have the sidebar and everything same. While in case of
  ChargePoint, I think they have a separate route where they just show the that artifact.
  Shouldn't I also follow same behavior?" — Yes: /playbooks/<name>/details is now a route
  outside the app's frame, with no rail: a bar of Home, the playbook's mark and its name
  (menu: Clone), and the published version under it.
- **Someone else's published playbook opens on its details page from the list**
  (ArtifactsManager: the owner's opens in its chat).
- **Who can view, by name.** The people a playbook is shared with were looked up by key,
  which answers only for the signed-in user; everyone else came back nameless (blank faces,
  no name in "Who has access", "Unknown user" as owner). They are now read with a query
  (`id IN …`), which answers for every user of the app.
- **The people list is not cut off.** The "Add people" list floats over the dialog's edge,
  as the enterprise chat's popper does, instead of being clipped by it.

Left as they are, on purpose: the list chip says Shared or Private (the enterprise chat has no
Private only because every artifact there carries inherited grants); the blocked pages' button
says "Back to playbooks" (the enterprise chat's says "artifacts" only because its playbook
page passes no list name).
