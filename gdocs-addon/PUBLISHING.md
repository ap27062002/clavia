# Publishing Clavia for Google Docs

How to get the Clavia Editor add-on (this folder) from a pasted script into people's Google Docs.
Researched 2026-11-27 against Google's own pages (sources at the end). Where Google does not say,
it is marked *not confirmed*.

## The short answer

| Who should use it | Marketplace visibility | Consent screen audience | Google review | How they get it |
|---|---|---|---|---|
| UnifyApps staff (testing, internal) | **Private** | **Internal** | **none**; live at once, no "unverified app" warning | Marketplace › Internal apps, or an admin installs it for a group |
| Customers on their own Google Workspace | **Unlisted** (not searchable; reached by our link) | **External**, In production | **OAuth sensitive-scope verification** (~10 business days) + **Marketplace review** (several days) | their Workspace admin installs it for the org, an OU or a group |

- Private works **only inside the publisher's own organisation** (unifyapps.com). A customer cannot install a Private app.
- Visibility is **locked once saved**, so internal and customer use are best kept as **two listings, each with its own Cloud project**: one Private, one Unlisted. Google doesn't say this directly; it follows from the lock rule.
- **Nothing to buy.** No Marketplace fee, no verification fee, the Docs API is free (per project: 3,000 reads and 600 writes a minute; per user: 300 reads and 60 writes a minute), and no page says a billing account is needed.

## What our permissions trigger

| Scope | Class | Needed because |
|---|---|---|
| `auth/documents` | **sensitive** (not restricted) | the Advanced Docs service (suggestions, comments, accept) does not work with `documents.currentonly`, which "does not include Apps Script Advanced Services" |
| `auth/script.container.ui` | not labelled on Google's pages | the menu and the sidebar |

The manifest asks for these two only, as decided. `documents` also covers DocumentApp on the open Doc (the selection), so `documents.currentonly` and `drive.file` are not asked for.

- Sensitive means a one-time **OAuth verification** for an External app. **No CASA security assessment**: that applies only to restricted scopes (such as full Drive).
- An app that isn't yet verified shows users an **"unverified app" warning** and is capped at **100 new users** for the life of the project. Testing mode allows 100 test users whose sign-ins expire after 7 days.
- If the writes could be done with the built-in `DocumentApp` instead of the Advanced Docs service, `documents` might not be needed. That is an inference only, and `DocumentApp` can't make suggestions, so it doesn't fit Clavia.
- The `documents` scope is decided (Vinay Khatri, 2026-11-27, `dec.2026-11-27.the-google-docs-add-on-asks-for-the-documents-scope`). The install for testing is Private in `unifyapps.com` (`dec.2026-11-27.the-google-docs-add-on-is-private-to-unifyapps-for-testing`); customers' domains wait on `q.google-docs-add-on-install-for-customers`.

## Steps: internal (Private), about half a day

1. **Standalone script.** script.google.com › New project (or `clasp create --type standalone`, then `clasp push`). Add `appsscript.json`, `Code.gs` and `Sidebar` (`Sidebar.html`). Set `APP_URLS` to the **deployed** app's `/gdocs` (QA or production), never localhost.
2. **Standard Cloud project.** Project Settings › Google Cloud Platform project › Change project, then the project number. This is one-way, and users must authorize again. In that Cloud project, turn on the **Google Docs API** and the **Google Workspace Marketplace SDK**.
3. **Consent screen** (Google Auth Platform): app name **Clavia** (it must match the listing), logo, support email, audience **Internal**, and the two scopes.
4. **Deployment.** Apps Script › Deploy › New deployment › type **Add-on** (Editor add-on). Note the version.
5. **Marketplace SDK › App configuration:**
   - visibility **Private**;
   - installation settings: individual and admin install;
   - app integration **Google Workspace add-on › Editor add-on › Docs**;
   - the script ID and deployment version;
   - the same two scopes;
   - developer name, website and email.
6. **Marketplace SDK › Store listing:**

   | Item | Requirement |
   |---|---|
   | Name | ≤ 50 characters, same as the consent screen |
   | Short description | ≤ 200 characters |
   | Detailed description | ≤ 16,000 characters |
   | Icons | 32×32 and 128×128 px |
   | Card banner | 220×140 px |
   | Screenshots | 1–10, 1280×800 recommended |
   | Links | terms of service, privacy policy, support (all required) |
   | Also | category, languages, regions |

   Then **Publish**. A Private app is live immediately.
7. **App side:**
   - Open the add-on once and read the **sidebar address** the pane shows ("not on Clavia's allowed list yet …").
   - Add it to the build's allowed list (`app/src/gdocs/config.ts` or `VITE_GDOCS_SIDEBAR_ORIGINS`).
   - The deployed app's CSP `frame-ancestors` must allow `https://*.googleusercontent.com` and `https://docs.google.com`.
   - Publish the app.
8. **People install it:**
   - each person: Marketplace › Internal apps › Clavia › Install;
   - or an admin: admin.google.com › Apps › Google Workspace Marketplace apps › Install app › Admin install, for everyone or chosen OUs or groups (may take up to 24 hours).
9. People open any Doc, pick **Extensions › Clavia › Open Clavia**, allow access once, and sign in to Clavia once. Sign-in uses the platform's existing session endpoint; no platform change is needed.

## Steps: customers (Unlisted), 2–4 weeks with reviews

Steps 1–2 and 4–7 as above, in a **separate Cloud project and listing**, with these differences:

1. **Consent screen:** audience **External**, publishing status **In production**, and **authorized domains** verified in Google Search Console (e.g. unifyapps.com).
2. **Brand verification** (name and logo on the consent screen): 2–3 business days.
3. **Sensitive-scope verification** for `auth/documents`. Submit:
   - a written reason for each scope;
   - an **unlisted YouTube demo** showing the consent flow, the OAuth client ID in the address bar, and each scope in use: reading the Doc, writing a suggestion and a comment;
   - a public **homepage** and a **privacy policy on the same domain**.

   About 10 business days.
4. **Privacy policy:** it must follow Google's **Limited Use** rules (Google API Services User Data Policy and the Workspace API user-data policy). Google data may not be used to train general AI models, and there is a set Limited Use sentence to include. The policy must say plainly that the document's text is sent to Clavia for the review or chat, and what is kept. The book already decides: the text is not kept; review rows keep clause words until the next run.
5. **Marketplace listing visibility: Unlisted, Admin Only Install.** Marketplace review takes "several days". Common rejections: consent screen still Internal or Testing, broken links, poor screenshots, an app that isn't finished.
6. **Each customer:**
   - their admin opens our **install link** (Unlisted apps aren't searchable), then Admin install for the org, OUs or groups;
   - admins can also mark Clavia **Trusted** in Security › API Controls › App access control by its OAuth client ID.
   - Their lawyers then see Extensions › Clavia.

## Updates

- Change the files, then **edit the existing deployment › New version** (never a new deployment: that breaks installs and triggers). Then set the new version number in Marketplace SDK › App configuration.
- People don't reinstall. If the **scopes change**, everyone is asked to approve again.
- Changing the listing's name, descriptions or languages sends it back to review.
- Google documents no rollback: re-point the Marketplace SDK to the previous version number.
- Changes to the panel itself (`app/src/gdocs`) ship with the normal app release, not through Google.

## Sidebar width

- An Editor add-on's **sidebar is fixed at 300 px**. `HtmlOutput.setWidth` cannot change it, and users can't drag it wider.
- A **modeless dialog** (`showModelessDialog`, sized with `setWidth`/`setHeight`, resizable later with `google.script.host.setWidth/setHeight`) can be much wider and lets the person keep editing the Doc behind it. But it floats over the Doc instead of sitting beside it.
- A **modal dialog** blocks the Doc.
- The newer card-based Workspace add-ons can't show our web app at all (no HTML), so they're no option.
- Option for the PM: keep the 300 px sidebar and add an **"Open wider"** button that shows the same panel in a modeless dialog.

## Not confirmed by Google's pages

- Whether Unlisted gets exactly the same review as Public.
- Whether customer admins can find an Unlisted app by search.
- The sensitivity of `script.container.ui`.
- Whether the audience can be switched between Internal and External later.
- The maximum dialog size.
- Whether a billing account is ever needed.
- Rollback steps.
- Whether an admin install skips each user's consent prompt.

## Sources (opened 2026-11-27)

- Publishing Editor add-ons: https://developers.google.com/workspace/add-ons/how-tos/publish-add-on-overview · https://developers.google.com/gsuite/add-ons/how-tos/publishing-editor-addons
- Marketplace SDK and listing: https://developers.google.com/workspace/marketplace/enable-configure-sdk · https://developers.google.com/workspace/marketplace/create-listing · https://developers.google.com/workspace/marketplace/how-to-publish · https://developers.google.com/workspace/marketplace/manage-app-listing · https://developers.google.com/workspace/marketplace/about-app-review
- Cloud projects for Apps Script: https://developers.google.com/apps-script/guides/cloud-platform-projects · https://developers.google.com/apps-script/guides/client-verification
- Consent screen and verification: https://developers.google.com/workspace/guides/configure-oauth-consent · https://developers.google.com/identity/protocols/oauth2/production-readiness/brand-verification · https://developers.google.com/identity/protocols/oauth2/production-readiness/sensitive-scope-verification · https://support.google.com/cloud/answer/13463073 · https://support.google.com/cloud/answer/7454865
- Scopes: https://developers.google.com/workspace/add-ons/concepts/workspace-scopes · https://developers.google.com/workspace/docs/api/auth
- Docs API limits: https://developers.google.com/workspace/docs/api/limits
- Admin install and trust: https://knowledge.workspace.google.com/admin/apps/install-marketplace-apps-for-your-organization · https://knowledge.workspace.google.com/admin/apps/control-which-apps-access-google-workspace-data · https://knowledge.workspace.google.com/admin/apps/authorize-unverified-third-party-apps
- User data policy: https://developers.google.com/workspace/workspace-api-user-data-developer-policy
- Updates: https://developers.google.com/workspace/add-ons/how-tos/update-published-add-on
- Dialogs and sidebars: https://developers.google.com/apps-script/reference/base/ui
