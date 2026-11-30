import { automation, callable, op, TRIGGER, and, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Cloud List Files | OneDrive | Inner",
    description: "Called only by LB | Cloud List Files with the caller's own connection as a runtime connection. mode browse lists one folder (path) page by page; mode search runs a KQL search in the caller's own OneDrive. LB copy of Connection | List Files | OneDrive | Inner (ES), with folders.",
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
    let search;
    let listOneFolder;

    // The caller's own drive (account + search scope)
    const theCallerSOwn = op("microsoft_onedrive", "microsoft_onedrive_get_drive_for_user", {}, { connectionId: "6a9748f7d9259c1b2874856a", disableLogging: false });
    // Condition
    if (and(
      eq(t.mode, "search"),
    )) {
      // Scope KQL to this drive (as ES)
      const scopeKqlToThis = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          additionalProperties: false,
          required: [],
          type: "object",
          properties: {
            kql: {
              type: "string",
            },
          },
        },
        input: {
          additionalProperties: false,
          required: [],
          type: "object",
          properties: {
            drive: {
              type: "object",
            },
            kql: {
              type: "string",
            },
          },
        },
        code: "def v = { k -> binding.hasVariable(k) ? binding.getVariable(k) : null }\ndef d = v('drive')\ndef kql = (v('kql') ?: '(*) AND IsDocument:true').toString()\ndef url = (d instanceof Map) ? d.webUrl : null\nif (!url) return [kql: kql]\ndef base = url.toString()\ndef i = base.indexOf('/Documents')\nif (i > 0) base = base.substring(0, i)\nreturn [kql: kql + ' AND path:\"' + base.replace('\"', '') + '\"']",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          drive: theCallerSOwn,
          kql: t.kql,
        },
      }, { disableLogging: false });
      // Search
      search = op("microsoft_onedrive", "microsoft_onedrive_search_file_folder", {
        size: t.pageSize,
        sortOrder: "desc",
        from: t.from,
        sortBy: "lastModifiedDateTime",
        queryString: scopeKqlToThis.result.kql,
      }, { connectionId: "6a9748f7d9259c1b2874856a", disableLogging: false });
    } else {
      // List one folder
      listOneFolder = op("microsoft_onedrive", "microsoft_onedrive_list_drive_items", {
        path: {
          path: t.path,
        },
        skipToken: t.pageToken,
        orderBy: "name",
        pageSize: t.pageSize,
        FilesOrFolders: "FilesAndFolders",
        operator: "asc",
      }, { connectionId: "6a9748f7d9259c1b2874856a", disableLogging: false });
    }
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
          mode: {
            type: "string",
          },
          drive: {
            type: "object",
          },
          search: {
            type: "object",
          },
          list: {
            type: "object",
          },
          from: {
            type: "integer",
          },
          pageSize: {
            type: "integer",
          },
          allow: {
            type: "string",
          },
        },
      },
      code: "def v = { k -> binding.hasVariable(k) ? binding.getVariable(k) : null }\ndef ALLOW = (v('allow') ?: '').toString().split(',').collect { it.trim().toLowerCase() }.findAll { it }\ndef allowed = { nm, mt ->\n  if (ALLOW.isEmpty()) return true\n  def n = (nm ?: '').toString().toLowerCase(); def m = (mt ?: '').toString().toLowerCase()\n  ALLOW.any { t -> t.startsWith('.') ? n.endsWith(t) : (t.endsWith('/') ? m.startsWith(t) : m == t) }\n}\ndef num = { x -> try { x != null && x.toString().trim() ? (x.toString() as BigDecimal).longValue() : null } catch (Exception e) { null } }\ndef mode = (v('mode') ?: 'browse').toString()\ndef drive = v('drive')\ndef account = null\ntry { account = drive.owner.user.email ?: drive.owner.user.displayName } catch (Exception e) { account = null }\ndef files = []\ndef hasMore = false\ndef cursor = null\ndef relPath = { r ->\n  def p = (r.parentReference instanceof Map) ? (r.parentReference.path ?: '').toString() : ''\n  def i = p.indexOf('root:')\n  def rel = i >= 0 ? p.substring(i + 5) : ''\n  try { rel = java.net.URLDecoder.decode(rel.replace('+', '%2B'), 'UTF-8') } catch (Exception e) { }\n  (rel.endsWith('/') ? rel : rel + '/') + r.name\n}\ndef push = { r, allowFolders ->\n  if (!(r instanceof Map) || !r.id) return\n  def driveId = (r.parentReference instanceof Map) ? r.parentReference.driveId : null\n  def mod = r.lastModifiedDateTime ? r.lastModifiedDateTime.toString() : null\n  if (r.folder != null) {\n    if (!allowFolders) return\n    files << [id: relPath(r), name: r.name, mimeType: 'folder', size: null, driveId: driveId, modifiedAt: mod, isFolder: true, exportMimeType: null]\n    return\n  }\n  if (!driveId) return\n  def mt = (r.file instanceof Map) ? r.file.mimeType : null\n  if (!allowed(r.name, mt)) return\n  files << [id: r.id.toString(), name: r.name, mimeType: mt, size: num(r.size), driveId: driveId.toString(), modifiedAt: mod, isFolder: false, exportMimeType: null]\n}\nif (mode == 'search') {\n  def resp = v('search')\n  def hits = []\n  try { hits = resp.value[0].hitsContainers[0].hits ?: [] } catch (Exception e) { hits = [] }\n  try { hasMore = resp.value[0].hitsContainers[0].moreResultsAvailable ? true : false } catch (Exception e) { hasMore = false }\n  def onlyDriveId = (drive instanceof Map) ? (drive.id ?: '').toString() : ''\n  hits.each { h ->\n    def r = (h instanceof Map) ? h.resource : null\n    if ((r instanceof Map) && onlyDriveId && (r.parentReference instanceof Map) && r.parentReference.driveId && r.parentReference.driveId.toString() != onlyDriveId) return\n    push(r, false)\n  }\n  def from = num(v('from')) ?: 0L\n  def size = num(v('pageSize')) ?: 30L\n  if (hasMore) cursor = (from + size).toString()\n} else {\n  def resp = v('list')\n  def rows = (resp instanceof Map) ? (resp.value ?: []) : []\n  rows.each { r -> push(r, true) }\n  def next = (resp instanceof Map) ? (resp['@odata_nextLink'] ?: resp['@odata.nextLink'] ?: resp.nextLink ?: resp.skipToken) : null\n  if (next) {\n    def s = next.toString()\n    def m = (s =~ /(?i)[?&]\\$?skiptoken=([^&]+)/)\n    cursor = m.find() ? java.net.URLDecoder.decode(m.group(1), 'UTF-8') : s\n    hasMore = true\n  }\n}\nreturn [files: files, hasMore: hasMore, cursor: cursor, account: account]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        mode: t.mode,
        drive: theCallerSOwn,
        search: search,
        list: listOneFolder,
        from: t.from,
        pageSize: t.pageSize,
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
