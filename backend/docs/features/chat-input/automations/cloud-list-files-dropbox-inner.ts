import { automation, callable, op, TRIGGER, and, eq, missing, or } from "@ua/automations";

export default automation(
  {
    name: "LB | Cloud List Files | Dropbox | Inner",
    description: "Called only by LB | Cloud List Files with the caller's own connection as a runtime connection. mode browse lists one folder (path, '' = root) or continues a cursor; mode search searches file names; mode recent = newest files first: one page of a recursive root listing, files only, sorted by modified time here (Dropbox has no recent-files call and files/search_v2 refuses an empty query). No ES original: Dropbox is new for Legal Brain.",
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
    let recentOnePageOf;
    let searchFirstPage;
    let searchNextPage;
    let listOneFolder;
    let listNextPage;

    // Condition
    if (and(
      eq(t.mode, "recent"),
    )) {
      // Recent: one page of the whole Dropbox (newest picked in Normalise)
      recentOnePageOf = op("dropbox", "dropbox_list_files_and_folders", {
        path: "",
        recursive: true,
      }, { connectionId: "6aeac7f3c8047352c36c79dd", disableLogging: false });
    } else {
      // Condition
      if (and(
        eq(t.mode, "search"),
      )) {
        // Condition
        if (or(
          missing(t.pageToken),
          eq(t.pageToken, ""),
        )) {
          // Search, first page
          searchFirstPage = op("dropbox", "dropbox_search_files", {
            query: t.query,
            options: {
              path: t.path,
              max_results: t.pageSize,
              file_status: "active",
              filename_only: true,
            },
          }, { connectionId: "6aeac7f3c8047352c36c79dd", disableLogging: false });
        } else {
          // Search, next page
          searchNextPage = op("dropbox", "dropbox_search_files", {
            cursor: t.pageToken,
            query: t.query,
            options: {
              max_results: 100,
              file_status: "active",
              filename_only: true,
            },
          }, { connectionId: "6aeac7f3c8047352c36c79dd", disableLogging: false });
        }
      } else {
        // Condition
        if (or(
          missing(t.pageToken),
          eq(t.pageToken, ""),
        )) {
          // List one folder
          listOneFolder = op("dropbox", "dropbox_list_files_and_folders", {
            path: t.path,
            recursive: false,
          }, { connectionId: "6aeac7f3c8047352c36c79dd", disableLogging: false });
        } else {
          // List, next page
          listNextPage = op("dropbox", "dropbox_list_continue", {
            cursor: t.pageToken,
          }, { connectionId: "6aeac7f3c8047352c36c79dd", disableLogging: false });
        }
      }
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
          s1: {
            type: "object",
          },
          s2: {
            type: "object",
          },
          l1: {
            type: "object",
          },
          l2: {
            type: "object",
          },
          r2: {
            type: "object",
          },
          pageSize: {
            type: "integer",
          },
          allow: {
            type: "string",
          },
        },
      },
      code: "def v = { k -> binding.hasVariable(k) ? binding.getVariable(k) : null }\ndef ALLOW = (v('allow') ?: '').toString().split(',').collect { it.trim().toLowerCase() }.findAll { it }\ndef allowed = { nm, mt ->\n  if (ALLOW.isEmpty()) return true\n  def n = (nm ?: '').toString().toLowerCase(); def m = (mt ?: '').toString().toLowerCase()\n  ALLOW.any { t -> t.startsWith('.') ? n.endsWith(t) : (t.endsWith('/') ? m.startsWith(t) : m == t) }\n}\ndef num = { x -> try { x != null && x.toString().trim() ? (x.toString() as BigDecimal).longValue() : null } catch (Exception e) { null } }\ndef mode = (v('mode') ?: 'browse').toString()\ndef resp = v('s1') ?: v('s2') ?: v('l1') ?: v('l2')\nif (mode == 'recent') {\n  resp = v('r2')\n}\ndef rows = []\nif (resp instanceof Map) rows = resp.entries ?: resp.files ?: resp.matches ?: []\ndef MIME = [pdf: 'application/pdf', doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',\n  xls: 'application/vnd.ms-excel', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',\n  ppt: 'application/vnd.ms-powerpoint', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',\n  txt: 'text/plain', csv: 'text/csv', md: 'text/markdown', html: 'text/html', htm: 'text/html', json: 'application/json', xml: 'application/xml',\n  rtf: 'application/rtf', odt: 'application/vnd.oasis.opendocument.text', eml: 'message/rfc822', zip: 'application/zip',\n  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml', heic: 'image/heic',\n  mp3: 'audio/mpeg', wav: 'audio/wav', m4a: 'audio/mp4', mp4: 'video/mp4', mov: 'video/quicktime', webm: 'video/webm']\ndef files = []\nrows.each { e ->\n  def r = (e instanceof Map && e.metadata instanceof Map) ? (e.metadata.metadata instanceof Map ? e.metadata.metadata : e.metadata) : e\n  if (!(r instanceof Map) || !r.id) return\n  def tag = (r['.tag'] ?: '').toString()\n  def isDir = tag == 'folder' || r.is_dir == true\n  def mod = (r.server_modified ?: r.client_modified ?: r.server_modified_time ?: r.client_modified_time)\n  mod = mod ? mod.toString() : null\n  if (isDir) {\n    files << [id: r.id.toString(), name: r.name, mimeType: 'folder', size: null, driveId: null, modifiedAt: mod, isFolder: true, exportMimeType: null]\n    return\n  }\n  if (r.is_downloadable == false) return\n  def nm = (r.name ?: '').toString()\n  def i = nm.lastIndexOf('.')\n  def mt = i >= 0 ? (MIME[nm.substring(i + 1).toLowerCase()] ?: 'application/octet-stream') : 'application/octet-stream'\n  if (!allowed(nm, mt)) return\n  files << [id: r.id.toString(), name: nm, mimeType: mt, size: num(r.size != null ? r.size : r.bytes), driveId: null, modifiedAt: mod, isFolder: false, exportMimeType: null]\n}\nif (mode == 'recent') {\n  def lim = ((num(v('pageSize')) ?: 3L) as Integer)\n  def ms = { f -> def t = (f.modifiedAt ?: '').toString(); try { java.time.OffsetDateTime.parse(t).toInstant().toEpochMilli() } catch (Exception e) { try { java.time.Instant.parse(t).toEpochMilli() } catch (Exception e2) { 0L } } }\n  files = files.findAll { f -> f.isFolder != true }.sort { x, y -> ms(y) <=> ms(x) }.take(Math.max(1, Math.min(20, lim)))\n  return [files: files, hasMore: false, cursor: null, account: null]\n}\ndef cur = (resp instanceof Map) ? (resp.cursor ?: '').toString() : ''\ndef more = false\nif (resp instanceof Map && resp.has_more != null) more = resp.has_more.toString() == 'true'\nelse if (mode == 'search') more = cur && rows.size() >= ((num(v('pageSize')) ?: 30L) as Integer)\nreturn [files: files, hasMore: more, cursor: more ? cur : null, account: null]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        mode: t.mode,
        s1: searchFirstPage,
        s2: searchNextPage,
        l1: listOneFolder,
        l2: listNextPage,
        r2: recentOnePageOf,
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
