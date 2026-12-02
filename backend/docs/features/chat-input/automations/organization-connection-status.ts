import { automation, callable, op, ENV, RUN, TRIGGER, and, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Organization connection status",
    description: "Legal Brain's Settings > Connectors: whether the organization's DocuSign, SharePoint and Outlook connections, the ones the settings row legal_intake_settings (key default) names at signing.docusign.connectionId, sharepoint.connectionId (the one SharePoint connection the whole app uses) and outlook.connectionId, exist and are active; and, since 2026-12-01 (LB-1562), the organization's Google Drive, OneDrive and Dropbox connections at googleDrive.connectionId, oneDrive.connectionId and dropbox.connectionId (answered as googleDrive, oneDrive, dropbox). SharePoint, DocuSign and the three drives are organization connections an admin sets (PM 2026-11-16, 2026-12-01); outlook is still answered for older callers, though Email with Outlook now uses each person's own connection. It reads each connection on this environment's own admin API (QA: qa.unifyapps.com, tenant 1, ENV.admin_token_2909, as Get Connection Auth More Details does) and answers only true or false for each; it never returns a token, a connection id or any detail of the connection. It refuses an anonymous caller. Variable and node logging are off so the admin API's answer is not kept in run logs.",
    settings: {
      enableNodeLevelLogging: false,
      enableRunLogging: true,
      enableVariableLogging: false,
      route: {
        default: false,
        tierName: "global",
      },
    },
    trigger: callable({
      result: {
        additionalProperties: false,
        type: "object",
        required: [],
        properties: {
          success: {
            title: "Success",
            type: "boolean",
          },
          message: {
            title: "Message",
            type: "string",
          },
          docusign: {
            title: "DocuSign connected",
            type: "boolean",
          },
          outlook: {
            title: "Outlook connected",
            type: "boolean",
          },
          sharepoint: {
            title: "SharePoint connected",
            type: "boolean",
          },
          googleDrive: {
            title: "Google Drive connected",
            type: "boolean",
          },
          oneDrive: {
            title: "OneDrive connected",
            type: "boolean",
          },
          dropbox: {
            title: "Dropbox connected",
            type: "boolean",
          },
        },
      },
      setup: {
        additionalProperties: false,
        type: "object",
        properties: {},
      },
    }),
  },
  () => {
    // The settings row: the ids of the organization's connections
    const theSettingsRowThe = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_key", "default"),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_intake_settings",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        limit: 1,
        paginateBy: "OFFSET",
      },
      numberOfRecordsToFetch: "SINGLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    }, { disableLogging: false });
    // The two connection ids, or none
    const theTwoConnectionIds = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          docusignId: {
            title: "DocuSign connection id",
            type: "string",
          },
          outlookId: {
            title: "Outlook connection id",
            type: "string",
          },
          sharepointId: {
            title: "SharePoint connection id",
            type: "string",
          },
          googleDriveId: {
            title: "Google Drive connection id",
            type: "string",
          },
          oneDriveId: {
            title: "OneDrive connection id",
            type: "string",
          },
          dropboxId: {
            title: "Dropbox connection id",
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          row: {
            additionalProperties: false,
            properties: {},
            title: "Row",
            type: "object",
          },
        },
        required: [],
        type: "object",
      },
      code: "def v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\ndef ok = { String s -> s ==~ /^[A-Za-z0-9_-]{6,64}$/ ? s : 'none' }\ndef row = v('row')\ndef p = (row instanceof Map) ? (row.properties instanceof Map ? row.properties : row) : [:]\ndef signing = (p.signing instanceof Map) ? p.signing : [:]\ndef ds = (signing.docusign instanceof Map) ? signing.docusign : [:]\ndef ol = (p.outlook instanceof Map) ? p.outlook : [:]\n// the app's one SharePoint connection, the one Open in Word uses (PM 2026-11-17: one org-level connection across the app)\ndef spc = (p.sharepoint instanceof Map) ? p.sharepoint : [:]\n// the organization's one Google Drive, OneDrive and Dropbox connections (Harshal Kotti 2026-12-01, LB-1562)\ndef cid = { String k -> def m = (p[k] instanceof Map) ? p[k] : [:]; ok(str(m.connectionId)) }\nreturn [docusignId: ok(str(ds.connectionId)), outlookId: ok(str(ol.connectionId)), sharepointId: ok(str(spc.connectionId)), googleDriveId: cid('googleDrive'), oneDriveId: cid('oneDrive'), dropboxId: cid('dropbox')]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        row: theSettingsRowThe.properties,
      },
    }, { disableLogging: false });
    // The DocuSign connection, from orbit's own admin API
    const theDocusignConnectionFrom = op("custom_http_endpoint", "custom_http_endpoint_execute", {
      isAsync: false,
      enableProxy: false,
      requestTimeoutInSecs: -1,
      httpMethod: "POST",
      connectionType: "DIRECT",
      sslVerify: true,
      path: `/api-endpoint/admin/connection/1/${theTwoConnectionIds.result.docusignId}`,
      baseUrl: "https://qa.unifyapps.com",
      httpVersion: "HTTP_2",
      responseContentType: "HEADER_BASED",
      followRedirects: "NORMAL",
      headersList: [
        {
          key: "x-admin-authorization",
          value: ENV.admin_token_2909,
        },
      ],
      usePfxFileDetails: true,
      authType: "CUSTOM",
      requestContentType: "application/json",
      ignoreTrailingSlashes: false,
      certificateType: "CERT_STRING",
    }, { onError: "CONTINUE", disableLogging: false });
    // The Outlook connection, from orbit's own admin API
    const theOutlookConnectionFrom = op("custom_http_endpoint", "custom_http_endpoint_execute", {
      isAsync: false,
      enableProxy: false,
      requestTimeoutInSecs: -1,
      httpMethod: "POST",
      connectionType: "DIRECT",
      sslVerify: true,
      path: `/api-endpoint/admin/connection/1/${theTwoConnectionIds.result.outlookId}`,
      baseUrl: "https://qa.unifyapps.com",
      httpVersion: "HTTP_2",
      responseContentType: "HEADER_BASED",
      followRedirects: "NORMAL",
      headersList: [
        {
          key: "x-admin-authorization",
          value: ENV.admin_token_2909,
        },
      ],
      usePfxFileDetails: true,
      authType: "CUSTOM",
      requestContentType: "application/json",
      ignoreTrailingSlashes: false,
      certificateType: "CERT_STRING",
    }, { onError: "CONTINUE", disableLogging: false });
    // The SharePoint connection, from orbit's own admin API
    const theSharepointConnectionFrom = op("custom_http_endpoint", "custom_http_endpoint_execute", {
      isAsync: false,
      enableProxy: false,
      requestTimeoutInSecs: -1,
      httpMethod: "POST",
      connectionType: "DIRECT",
      sslVerify: true,
      path: `/api-endpoint/admin/connection/1/${theTwoConnectionIds.result.sharepointId}`,
      baseUrl: "https://qa.unifyapps.com",
      httpVersion: "HTTP_2",
      responseContentType: "HEADER_BASED",
      followRedirects: "NORMAL",
      headersList: [
        {
          key: "x-admin-authorization",
          value: ENV.admin_token_2909,
        },
      ],
      usePfxFileDetails: true,
      authType: "CUSTOM",
      requestContentType: "application/json",
      ignoreTrailingSlashes: false,
      certificateType: "CERT_STRING",
    }, { onError: "CONTINUE", disableLogging: false });
    // The Google Drive connection, from orbit's own admin API
    const theGoogleDriveConnection = op("custom_http_endpoint", "custom_http_endpoint_execute", {
      isAsync: false,
      enableProxy: false,
      requestTimeoutInSecs: -1,
      httpMethod: "POST",
      connectionType: "DIRECT",
      sslVerify: true,
      path: `/api-endpoint/admin/connection/1/${theTwoConnectionIds.result.googleDriveId}`,
      baseUrl: "https://qa.unifyapps.com",
      httpVersion: "HTTP_2",
      responseContentType: "HEADER_BASED",
      followRedirects: "NORMAL",
      headersList: [
        {
          key: "x-admin-authorization",
          value: ENV.admin_token_2909,
        },
      ],
      usePfxFileDetails: true,
      authType: "CUSTOM",
      requestContentType: "application/json",
      ignoreTrailingSlashes: false,
      certificateType: "CERT_STRING",
    }, { onError: "CONTINUE", disableLogging: false });
    // The OneDrive connection, from orbit's own admin API
    const theOnedriveConnectionFrom = op("custom_http_endpoint", "custom_http_endpoint_execute", {
      isAsync: false,
      enableProxy: false,
      requestTimeoutInSecs: -1,
      httpMethod: "POST",
      connectionType: "DIRECT",
      sslVerify: true,
      path: `/api-endpoint/admin/connection/1/${theTwoConnectionIds.result.oneDriveId}`,
      baseUrl: "https://qa.unifyapps.com",
      httpVersion: "HTTP_2",
      responseContentType: "HEADER_BASED",
      followRedirects: "NORMAL",
      headersList: [
        {
          key: "x-admin-authorization",
          value: ENV.admin_token_2909,
        },
      ],
      usePfxFileDetails: true,
      authType: "CUSTOM",
      requestContentType: "application/json",
      ignoreTrailingSlashes: false,
      certificateType: "CERT_STRING",
    }, { onError: "CONTINUE", disableLogging: false });
    // The Dropbox connection, from orbit's own admin API
    const theDropboxConnectionFrom = op("custom_http_endpoint", "custom_http_endpoint_execute", {
      isAsync: false,
      enableProxy: false,
      requestTimeoutInSecs: -1,
      httpMethod: "POST",
      connectionType: "DIRECT",
      sslVerify: true,
      path: `/api-endpoint/admin/connection/1/${theTwoConnectionIds.result.dropboxId}`,
      baseUrl: "https://qa.unifyapps.com",
      httpVersion: "HTTP_2",
      responseContentType: "HEADER_BASED",
      followRedirects: "NORMAL",
      headersList: [
        {
          key: "x-admin-authorization",
          value: ENV.admin_token_2909,
        },
      ],
      usePfxFileDetails: true,
      authType: "CUSTOM",
      requestContentType: "application/json",
      ignoreTrailingSlashes: false,
      certificateType: "CERT_STRING",
    }, { onError: "CONTINUE", disableLogging: false });
    // Only yes or no for each, and only for a signed-in caller
    const onlyYesOrNo = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          ok: {
            title: "Ok",
            type: "string",
          },
          message: {
            title: "Message",
            type: "string",
          },
          docusign: {
            title: "DocuSign",
            type: "boolean",
          },
          outlook: {
            title: "Outlook",
            type: "boolean",
          },
          sharepoint: {
            title: "SharePoint",
            type: "boolean",
          },
          googleDrive: {
            title: "Google Drive",
            type: "boolean",
          },
          oneDrive: {
            title: "OneDrive",
            type: "boolean",
          },
          dropbox: {
            title: "Dropbox",
            type: "boolean",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          ds: {
            additionalProperties: false,
            properties: {},
            title: "DocuSign answer",
            type: "object",
          },
          ol: {
            additionalProperties: false,
            properties: {},
            title: "Outlook answer",
            type: "object",
          },
          dsId: {
            title: "DocuSign id",
            type: "string",
          },
          olId: {
            title: "Outlook id",
            type: "string",
          },
          sp: {
            additionalProperties: false,
            properties: {},
            title: "SharePoint answer",
            type: "object",
          },
          spId: {
            title: "SharePoint id",
            type: "string",
          },
          gd: {
            additionalProperties: false,
            properties: {},
            title: "Google Drive answer",
            type: "object",
          },
          gdId: {
            title: "Google Drive id",
            type: "string",
          },
          od: {
            additionalProperties: false,
            properties: {},
            title: "OneDrive answer",
            type: "object",
          },
          odId: {
            title: "OneDrive id",
            type: "string",
          },
          db: {
            additionalProperties: false,
            properties: {},
            title: "Dropbox answer",
            type: "object",
          },
          dbId: {
            title: "Dropbox id",
            type: "string",
          },
          runCaller: {
            title: "Run caller",
            type: "string",
          },
          isAnonymous: {
            title: "Is anonymous",
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      code: "def v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\nString me = str(v('runCaller'))\nif (str(v('isAnonymous')).toLowerCase() == 'true' || !me || me == '0' || me == '-1') {\n  return [ok: 'no', message: 'Only a signed-in person can see the connections.', docusign: false, outlook: false, sharepoint: false, googleDrive: false, oneDrive: false, dropbox: false]\n}\ndef active = { Object answer, String id ->\n  if (id == 'none' || !(answer instanceof Map)) return false\n  if (answer.deleted == true || str(answer.deleted).toLowerCase() == 'true') return false\n  def c = answer\n  if (c.connection instanceof Map) c = c.connection\n  if (str(c.id) && str(c.id) != id) return false\n  return c.active == true || str(c.active).toLowerCase() == 'true'\n}\nreturn [ok: 'yes', message: '', docusign: active(v('ds'), str(v('dsId'))), outlook: active(v('ol'), str(v('olId'))), sharepoint: active(v('sp'), str(v('spId'))), googleDrive: active(v('gd'), str(v('gdId'))), oneDrive: active(v('od'), str(v('odId'))), dropbox: active(v('db'), str(v('dbId')))]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        ds: theDocusignConnectionFrom.result,
        ol: theOutlookConnectionFrom.result,
        dsId: theTwoConnectionIds.result.docusignId,
        olId: theTwoConnectionIds.result.outlookId,
        sp: theSharepointConnectionFrom.result,
        spId: theTwoConnectionIds.result.sharepointId,
        gd: theGoogleDriveConnection.result,
        gdId: theTwoConnectionIds.result.googleDriveId,
        od: theOnedriveConnectionFrom.result,
        odId: theTwoConnectionIds.result.oneDriveId,
        db: theDropboxConnectionFrom.result,
        dbId: theTwoConnectionIds.result.dropboxId,
        runCaller: RUN.userId,
        isAnonymous: RUN.isAnonymousUser,
      },
    }, { disableLogging: false });
    // Not signed in
    if (and(
      eq(onlyYesOrNo.result.ok, "no"),
    )) {
      // Callable
      return {
        success: false,
        message: onlyYesOrNo.result.message,
      };
    }
    // Callable
    return {
      success: true,
      message: "",
      docusign: onlyYesOrNo.result.docusign,
      outlook: onlyYesOrNo.result.outlook,
      sharepoint: onlyYesOrNo.result.sharepoint,
      googleDrive: onlyYesOrNo.result.googleDrive,
      oneDrive: onlyYesOrNo.result.oneDrive,
      dropbox: onlyYesOrNo.result.dropbox,
    };
  },
);
