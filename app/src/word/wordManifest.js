// The Office manifest of the Word add-in, the one copy. Plain JavaScript so that both read it:
// scripts/word-manifest.mjs runs it with plain `node`, and Settings › Get App & Extension
// downloads it (wordManifestDownload.ts). Its types are in wordManifest.d.ts.
//
// The manifest names only the /word pages, and only the Word host: Excel and PowerPoint are not
// part of this add-in. The Id stays the same for every deployment of THIS add-in, so an update
// replaces the installed one instead of adding a second. It is not the old no-code add-in's Id on
// purpose: the two can be installed side by side while people move over.

export const ADDIN_ID = '3f6c2d8e-5b1a-4c7e-9d2f-8a4b6e1c0d97'
// 1.0.1.0 (LB-535): the pane opens by itself with a Clavia document (Office.AutoShowTaskpaneWithDocument)
export const VERSION = '1.0.1.0'
const ICON = 'https://assets.unifyapps.com/images/platform/enterprise-search/ms-addIn-logo.png'

export const NOT_A_URL = 'not-a-url'
export const NOT_HTTPS = 'not-https'

const escape = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * The manifest for the app served at `appUrl` (its domain, plus the base path when it is
 * path-hosted). Answers { ok: true, xml } or { ok: false, reason }: Office loads add-ins over
 * https only, so any other address is refused.
 */
export function buildWordManifest(appUrl) {
  let url
  try {
    url = new URL(appUrl)
  } catch {
    return { ok: false, reason: NOT_A_URL }
  }
  if (url.protocol !== 'https:') return { ok: false, reason: NOT_HTTPS }

  const base = `${url.origin}${url.pathname.replace(/\/+$/, '')}`
  const paneUrl = `${base}/word`

  return {
    ok: true,
    xml: `<?xml version="1.0" encoding="UTF-8"?>
<OfficeApp
  xmlns="http://schemas.microsoft.com/office/appforoffice/1.1"
  xmlns:bt="http://schemas.microsoft.com/office/officeappbasictypes/1.0"
  xmlns:ov="http://schemas.microsoft.com/office/taskpaneappversionoverrides"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:type="TaskPaneApp">

  <Id>${ADDIN_ID}</Id>
  <Version>${VERSION}</Version>
  <ProviderName>UnifyApps</ProviderName>
  <DefaultLocale>en-US</DefaultLocale>
  <DisplayName DefaultValue="Legal Brain"/>
  <Description DefaultValue="Ask about the open document and review it against your playbooks."/>
  <IconUrl DefaultValue="${ICON}"/>
  <HighResolutionIconUrl DefaultValue="${ICON}"/>
  <SupportUrl DefaultValue="https://www.unifyapps.com"/>

  <!-- the sign-in dialog opens the app's own /login page, so it must be on this list -->
  <AppDomains>
    <AppDomain>${escape(url.origin)}</AppDomain>
    <AppDomain>https://assets.unifyapps.com</AppDomain>
    <AppDomain>https://appsforoffice.microsoft.com</AppDomain>
  </AppDomains>

  <Hosts>
    <Host Name="Document"/>
  </Hosts>

  <DefaultSettings>
    <SourceLocation DefaultValue="${escape(paneUrl)}"/>
  </DefaultSettings>

  <Permissions>ReadWriteDocument</Permissions>

  <VersionOverrides xmlns="http://schemas.microsoft.com/office/taskpaneappversionoverrides" xsi:type="VersionOverridesV1_0">
    <Hosts>
      <Host xsi:type="Document">
        <DesktopFormFactor>
          <ExtensionPoint xsi:type="PrimaryCommandSurface">
            <OfficeTab id="TabHome">
              <Group id="LegalBrain.Group">
                <Label resid="LegalBrain.GroupLabel"/>
                <Icon>
                  <bt:Image size="16" resid="LegalBrain.Icon"/>
                  <bt:Image size="32" resid="LegalBrain.Icon"/>
                  <bt:Image size="80" resid="LegalBrain.Icon"/>
                </Icon>
                <Control xsi:type="Button" id="LegalBrain.Open">
                  <Label resid="LegalBrain.ButtonLabel"/>
                  <Supertip>
                    <Title resid="LegalBrain.ButtonLabel"/>
                    <Description resid="LegalBrain.ButtonTooltip"/>
                  </Supertip>
                  <Icon>
                    <bt:Image size="16" resid="LegalBrain.Icon"/>
                    <bt:Image size="32" resid="LegalBrain.Icon"/>
                    <bt:Image size="80" resid="LegalBrain.Icon"/>
                  </Icon>
                  <Action xsi:type="ShowTaskpane">
                    <!-- this id lets a document open the pane by itself: a Clavia document's file
                         carries the Office.AutoShowTaskpaneWithDocument setting (written by
                         Legal Document | SharePoint), so the live sync (src/word/live) starts
                         when it is opened in Word (LB-535) -->
                    <TaskpaneId>Office.AutoShowTaskpaneWithDocument</TaskpaneId>
                    <SourceLocation resid="LegalBrain.PaneUrl"/>
                  </Action>
                </Control>
              </Group>
            </OfficeTab>
          </ExtensionPoint>
        </DesktopFormFactor>
      </Host>
    </Hosts>
    <Resources>
      <bt:Images>
        <bt:Image id="LegalBrain.Icon" DefaultValue="${ICON}"/>
      </bt:Images>
      <bt:Urls>
        <bt:Url id="LegalBrain.PaneUrl" DefaultValue="${escape(paneUrl)}"/>
      </bt:Urls>
      <bt:ShortStrings>
        <bt:String id="LegalBrain.GroupLabel" DefaultValue="Legal Brain"/>
        <bt:String id="LegalBrain.ButtonLabel" DefaultValue="Legal Brain"/>
      </bt:ShortStrings>
      <bt:LongStrings>
        <bt:String id="LegalBrain.ButtonTooltip" DefaultValue="Open Legal Brain beside this document."/>
      </bt:LongStrings>
    </Resources>
  </VersionOverrides>
</OfficeApp>
`,
  }
}
