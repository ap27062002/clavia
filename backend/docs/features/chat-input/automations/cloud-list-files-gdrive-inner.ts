import { automation, callable, op, TRIGGER } from "@ua/automations";

export default automation(
  {
    name: "LB | Cloud List Files | Google Drive | Inner",
    description: "Called only by LB | Cloud List Files with the caller's own connection as a runtime connection. One page of Google Drive search (q built by the caller). LB copy of Connection | List Files | Google Drive | Inner (ES), with folders and page tokens.",
    settings: {
      enableNodeLevelLogging: true,
      enableRunLogging: true,
      enableVariableLogging: true,
      route: {
        default: false,
        tierName: "global",
      },
    },
    trigger: callable({
      result: {
        additionalProperties: false,
        required: [],
        type: "object",
        properties: {
          files: {
            type: "array",
            title: "Files",
            items: {
              type: "object",
            },
          },
          hasMore: {
            type: "boolean",
          },
          cursor: {
            type: "string",
          },
          account: {
            type: "string",
          },
        },
      },
      setup: {
        additionalProperties: false,
        required: [],
        type: "object",
        properties: {
          mode: {
            type: "string",
          },
          q: {
            type: "string",
          },
          orderBy: {
            type: "string",
          },
          pageSize: {
            type: "integer",
          },
          pageToken: {
            type: "string",
          },
          path: {
            type: "string",
          },
          kql: {
            type: "string",
          },
          from: {
            type: "integer",
          },
          query: {
            type: "string",
          },
          allow: {
            type: "string",
          },
        },
      },
    }),
  },
  (t) => {
    // Google Drive search, one page
    const googleDriveSearchOne = op("gdrive", "gdrive_search_file", {
      q: t.q,
      orderBy: t.orderBy,
      pageSize: t.pageSize,
      pageToken: t.pageToken,
    }, { connectionId: "6a977047d9259c1b28754b4d", disableLogging: false });
    // Normalise rows
    const normaliseRows = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        required: [],
        type: "object",
        properties: {
          files: {
            type: "array",
            title: "Files",
            items: {
              type: "object",
            },
          },
          hasMore: {
            type: "boolean",
          },
          cursor: {
            type: "string",
          },
          account: {
            type: "string",
          },
        },
      },
      input: {
        additionalProperties: false,
        required: [],
        type: "object",
        properties: {
          resp: {
            type: "object",
          },
          allow: {
            type: "string",
          },
        },
      },
      code: "def v = { k -> binding.hasVariable(k) ? binding.getVariable(k) : null }\ndef ALLOW = (v('allow') ?: '').toString().split(',').collect { it.trim().toLowerCase() }.findAll { it }\ndef allowed = { nm, mt ->\n  if (ALLOW.isEmpty()) return true\n  def n = (nm ?: '').toString().toLowerCase(); def m = (mt ?: '').toString().toLowerCase()\n  ALLOW.any { t -> t.startsWith('.') ? n.endsWith(t) : (t.endsWith('/') ? m.startsWith(t) : m == t) }\n}\ndef num = { x -> try { x != null && x.toString().trim() ? (x.toString() as BigDecimal).longValue() : null } catch (Exception e) { null } }\ndef resp = v('resp')\ndef rows = (resp instanceof Map) ? (resp.files ?: []) : []\ndef FOLDER = 'application/vnd.google-apps.folder'\ndef EXPORTS = [\n  'application/vnd.google-apps.document'    : ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', '.docx'],\n  'application/vnd.google-apps.spreadsheet' : ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', '.xlsx'],\n  'application/vnd.google-apps.presentation': ['application/vnd.openxmlformats-officedocument.presentationml.presentation', '.pptx']]\ndef files = []\ndef account = null\nrows.each { f ->\n  if (!(f instanceof Map) || !f.id) return\n  if (!account) {\n    def me = (f.owners instanceof Collection) ? f.owners.find { o -> (o instanceof Map) && o.me == true } : null\n    if (!me && (f.lastModifyingUser instanceof Map) && f.lastModifyingUser.me == true) me = f.lastModifyingUser\n    if (me && me.emailAddress) account = me.emailAddress.toString()\n  }\n  def mt = (f.mimeType ?: '').toString()\n  def base = [id: f.id.toString(), driveId: f.driveId ? f.driveId.toString() : null, modifiedAt: f.modifiedTime ? f.modifiedTime.toString() : null]\n  if (mt == FOLDER) {\n    files << base + [name: f.name, mimeType: mt, size: null, isFolder: true, exportMimeType: null]\n    return\n  }\n  def ex = EXPORTS[mt]\n  if (ex != null) {\n    def nm = (f.name ?: '').toString()\n    if (!nm.toLowerCase().endsWith(ex[1])) nm = nm + ex[1]\n    if (!allowed(nm, ex[0])) return\n    files << base + [name: nm, mimeType: ex[0], size: null, isFolder: false, exportMimeType: ex[0]]\n  } else if (!mt.startsWith('application/vnd.google-apps.')) {\n    if (!allowed(f.name, mt)) return\n    files << base + [name: f.name, mimeType: mt, size: num(f.size), isFolder: false, exportMimeType: null]\n  }\n}\ndef tok = (resp instanceof Map) ? (resp.nextPageToken ?: '').toString() : ''\nreturn [files: files, hasMore: tok ? true : false, cursor: tok ?: null, account: account]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        resp: googleDriveSearchOne,
        allow: t.allow,
      },
    }, { disableLogging: false });
    // Callable
    return {
      files: normaliseRows.result.files.map((v) => v),
      hasMore: normaliseRows.result.hasMore,
      cursor: normaliseRows.result.cursor,
      account: normaliseRows.result.account,
    };
  },
);
