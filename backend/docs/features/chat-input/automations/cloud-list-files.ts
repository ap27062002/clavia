import { automation, callable, op, RUN, TRIGGER, and, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Cloud List Files",
    description: "Chat composer cloud picker: one page of the organization's Google Drive, OneDrive or Dropbox. No search = browse a folder (folderId, root when empty), folders first; search = file-name search. cursor pages. recent=true = the account's most recently modified files (no folders, newest first, at most limit, default 3, 1..20), ignoring folderId/search/cursor. Since 2026-12-01 (LB-1562) only the organization's one connection for the drive is used, the one the settings row legal_intake_settings (key default) names at googleDrive / oneDrive / dropbox .connectionId; connectionId is ignored; none named = NOT_FOUND CONNECTION_NOT_FOUND; an anonymous caller is refused. LB copy of Connection | List Files | ES with folders, cursors and Dropbox.",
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
          success: {
            type: "boolean",
          },
          reason: {
            type: "string",
          },
          errorCode: {
            type: "string",
          },
          message: {
            type: "string",
          },
          account: {
            type: "string",
          },
          files: {
            type: "array",
            items: {
              additionalProperties: false,
              required: [],
              type: "object",
              properties: {
                id: {
                  type: "string",
                },
                name: {
                  type: "string",
                },
                mimeType: {
                  type: "string",
                },
                driveId: {
                  type: "string",
                },
                size: {
                  type: "integer",
                },
                modifiedAt: {
                  type: "string",
                },
                isFolder: {
                  type: "boolean",
                },
                exportMimeType: {
                  type: "string",
                },
              },
            },
          },
          hasMore: {
            type: "boolean",
          },
          cursor: {
            type: "string",
          },
        },
      },
      setup: {
        additionalProperties: false,
        required: [],
        type: "object",
        properties: {
          appName: {
            type: "string",
          },
          connectionId: {
            type: "string",
          },
          search: {
            type: "string",
          },
          folderId: {
            type: "string",
          },
          cursor: {
            type: "string",
          },
          pageSize: {
            type: "integer",
            description: "1..50, default 30",
          },
          allowedTypes: {
            type: "array",
            items: {
              type: "string",
            },
            description: "Extensions ('.pdf','docx') and MIME types ('application/pdf','image/*'). Folders are always listed. Google Docs/Sheets/Slides match as .docx/.xlsx/.pptx.",
          },
          recent: {
            type: "boolean",
            description: "true = most recently modified files across the whole account (no folders, newest first). Ignores folderId, search and cursor; hasMore is false.",
          },
          limit: {
            type: "integer",
            description: "With recent: how many files, 1..20, default 3",
          },
        },
      },
    }),
  },
  (t) => {
    let listOnePageWith;

    // The settings row: the organization's one connection for each drive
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
    // Check the connection and build the app query
    const checkTheConnectionAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        required: [],
        type: "object",
        properties: {
          ok: {
            type: "string",
          },
          recent: {
            type: "string",
          },
          reason: {
            type: "string",
          },
          errorCode: {
            type: "string",
          },
          message: {
            type: "string",
          },
          connectionId: {
            type: "string",
          },
          account: {
            type: "string",
          },
          allow: {
            type: "string",
          },
          mode: {
            type: "string",
          },
          q: {
            type: "string",
          },
          orderBy: {
            type: "string",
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
          query: {
            type: "string",
          },
          innerId: {
            type: "string",
          },
          pageSize: {
            type: "integer",
          },
          from: {
            type: "integer",
          },
        },
      },
      input: {
        additionalProperties: false,
        required: [],
        type: "object",
        properties: {
          appName: {
            type: "string",
          },
          connectionId: {
            type: "string",
          },
          search: {
            type: "string",
          },
          folderId: {
            type: "string",
          },
          cursor: {
            type: "string",
          },
          pageSize: {
            type: "integer",
          },
          allowedTypes: {
            type: "array",
            items: {
              type: "string",
            },
          },
          row: {
            type: "object",
          },
          runCaller: {
            type: "string",
          },
          isAnonymous: {
            type: "string",
          },
          recent: {
            type: "boolean",
          },
          limit: {
            type: "integer",
          },
        },
      },
      code: "def v = { k -> binding.hasVariable(k) ? binding.getVariable(k) : null }\ndef app = (v('appName') ?: '').toString().trim()\ndef fail = { reason, code, msg -> [ok: 'false', reason: reason, errorCode: code, message: msg] }\ndef me = (v('runCaller') ?: '').toString().trim()\nif ((v('isAnonymous') ?: '').toString().trim().toLowerCase() == 'true' || !me || me == '0' || me == '-1') return fail('NOT_ALLOWED', 'NOT_ALLOWED', 'Only a signed-in person can read a drive.')\nif (!['gdrive', 'microsoft_onedrive', 'dropbox'].contains(app)) return fail('BAD_INPUT', 'NOT_SUPPORTED', 'appName must be gdrive, microsoft_onedrive or dropbox')\n// the organization's one connection for this drive, named on the settings row (Harshal Kotti 2026-12-01, LB-1562); a connectionId the caller sends is ignored\ndef row = v('row')\ndef p = (row instanceof Map) ? (row.properties instanceof Map ? row.properties : row) : [:]\ndef KEY = [gdrive: 'googleDrive', microsoft_onedrive: 'oneDrive', dropbox: 'dropbox']\ndef org = (p[KEY[app]] instanceof Map) ? p[KEY[app]] : [:]\ndef connId = (org.connectionId ?: '').toString().trim()\nif (!(connId ==~ /^[A-Za-z0-9_-]{6,64}$/)) return fail('NOT_FOUND', 'CONNECTION_NOT_FOUND', 'Your organization has not connected this service yet')\ndef connName = ''\ndef recent = ['true', '1', 'yes'].contains((v('recent') ?: '').toString().trim().toLowerCase())\ndef s = recent ? '' : (v('search') ?: '').toString().trim()\ndef folder = recent ? '' : (v('folderId') ?: '').toString().trim()\ndef cursor = recent ? '' : (v('cursor') ?: '').toString().trim()\ndef ps = 30\ntry { if (v('pageSize') != null && v('pageSize').toString().trim()) ps = (v('pageSize').toString() as BigDecimal).intValue() } catch (Exception e) { ps = 30 }\nps = Math.max(1, Math.min(50, ps))\nif (recent) {\n  def lim = 3\n  try { if (v('limit') != null && v('limit').toString().trim()) lim = (v('limit').toString() as BigDecimal).intValue() } catch (Exception e) { lim = 3 }\n  ps = Math.max(1, Math.min(20, lim))\n}\ndef MIME = [pdf: 'application/pdf', doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',\n  xls: 'application/vnd.ms-excel', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',\n  ppt: 'application/vnd.ms-powerpoint', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',\n  txt: 'text/plain', csv: 'text/csv', md: 'text/markdown', html: 'text/html', htm: 'text/html', json: 'application/json', xml: 'application/xml',\n  rtf: 'application/rtf', odt: 'application/vnd.oasis.opendocument.text', ods: 'application/vnd.oasis.opendocument.spreadsheet',\n  odp: 'application/vnd.oasis.opendocument.presentation', epub: 'application/epub+zip', eml: 'message/rfc822', zip: 'application/zip',\n  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml', bmp: 'image/bmp',\n  tif: 'image/tiff', tiff: 'image/tiff', heic: 'image/heic', mp3: 'audio/mpeg', wav: 'audio/wav', m4a: 'audio/mp4',\n  mp4: 'video/mp4', mov: 'video/quicktime', webm: 'video/webm']\ndef GAPPS = [docx: 'application/vnd.google-apps.document', xlsx: 'application/vnd.google-apps.spreadsheet', pptx: 'application/vnd.google-apps.presentation']\ndef PREFIX_EXTS = ['image/': ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'bmp', 'tif', 'tiff', 'heic'], 'audio/': ['mp3', 'wav', 'm4a'],\n  'video/': ['mp4', 'mov', 'webm', 'avi', 'mkv'], 'text/': ['txt', 'csv', 'md', 'html', 'htm', 'xml']]\ndef at = v('allowedTypes')\ndef raw = (at instanceof Collection) ? at : ((at != null && at.toString().trim()) ? at.toString().split(',') as List : [])\ndef tokens = new LinkedHashSet()\ndef all = false\nraw.each { e ->\n  def t = (e ?: '').toString().trim().toLowerCase()\n  if (!t) return\n  if (t == '*' || t == '*/*' || t == '.*') { all = true; return }\n  if (t.endsWith('/*')) t = t.substring(0, t.length() - 1)\n  else if (!t.contains('/') && !t.startsWith('.')) t = '.' + t\n  if (t.contains(',')) return\n  tokens << t\n}\nif (all) tokens.clear()\ndef exts = new LinkedHashSet(); def mimes = new LinkedHashSet(); def prefixes = new LinkedHashSet(); def kqlExts = new LinkedHashSet()\ndef kqlOk = true\ntokens.each { t ->\n  if (t.startsWith('.')) {\n    def e = t.substring(1); exts << t; kqlExts << e\n    if (MIME[e]) mimes << MIME[e]\n  } else if (t.endsWith('/')) {\n    prefixes << t\n    if (PREFIX_EXTS[t]) kqlExts.addAll(PREFIX_EXTS[t]) else kqlOk = false\n  } else {\n    mimes << t\n    def e = MIME.find { it.value == t }?.key\n    if (e) MIME.findAll { it.value == t }.each { kqlExts << it.key } else kqlOk = false\n  }\n}\nmimes.addAll(GAPPS.findAll { mimes.contains(MIME[it.key]) }.collect { it.value })\ndef allow = (exts + mimes + prefixes).join(',')\ndef out = [ok: 'true', reason: '', errorCode: '', message: '', recent: recent ? 'true' : 'false', connectionId: connId, account: connName, allow: allow, pageSize: ps,\n           mode: recent ? 'recent' : (s ? 'search' : 'browse'), q: null, orderBy: null, pageToken: cursor ?: null, path: null, kql: null, from: 0, query: null]\nif (app == 'gdrive' && recent) {\n  def FOLDER = 'application/vnd.google-apps.folder'\n  def q = \"trashed = false and mimeType != '\" + FOLDER + \"' and (not mimeType contains 'application/vnd.google-apps.' or mimeType = 'application/vnd.google-apps.document' or mimeType = 'application/vnd.google-apps.spreadsheet' or mimeType = 'application/vnd.google-apps.presentation')\"\n  def ors = mimes.collect { \"mimeType = '\" + it.replace(\"'\", \"\") + \"'\" } + prefixes.collect { \"mimeType contains '\" + it.replace(\"'\", \"\") + \"'\" }\n  if (tokens && ors && exts.every { MIME[it.substring(1)] }) q = q + ' and (' + ors.join(' or ') + ')'\n  out.q = q\n  out.orderBy = 'modifiedTime desc'\n  out.innerId = '6b0d2be89e14ed1e16e3a2cb'\n} else if (app == 'microsoft_onedrive' && recent) {\n  def kql = '(*) AND IsDocument:true'\n  if (tokens && kqlOk && kqlExts) kql = kql + ' AND (' + kqlExts.collect { 'filetype:' + it.replaceAll('[^a-z0-9]', '') }.join(' OR ') + ')'\n  out.mode = 'search'\n  out.kql = kql\n  out.from = 0\n  out.pageToken = null\n  out.innerId = '6b0d2bf29077941300d7f037'\n} else if (app == 'gdrive') {\n  def FOLDER = 'application/vnd.google-apps.folder'\n  def q = \"trashed = false and (mimeType = '\" + FOLDER + \"' or not mimeType contains 'application/vnd.google-apps.' or mimeType = 'application/vnd.google-apps.document' or mimeType = 'application/vnd.google-apps.spreadsheet' or mimeType = 'application/vnd.google-apps.presentation')\"\n  if (s) q = q + \" and name contains '\" + s.replace('\\\\', '\\\\\\\\').replace(\"'\", \"\\\\'\") + \"'\"\n  if (folder || !s) q = q + \" and '\" + (folder ?: 'root').replace('\\\\', '\\\\\\\\').replace(\"'\", \"\\\\'\") + \"' in parents\"\n  def driveOk = exts.every { MIME[it.substring(1)] }\n  if (tokens && driveOk) {\n    def ors = [\"mimeType = '\" + FOLDER + \"'\"] + mimes.collect { \"mimeType = '\" + it.replace(\"'\", \"\") + \"'\" } + prefixes.collect { \"mimeType contains '\" + it.replace(\"'\", \"\") + \"'\" }\n    q = q + ' and (' + ors.join(' or ') + ')'\n  }\n  out.q = q\n  out.orderBy = s ? 'modifiedTime desc' : 'folder,name'\n  out.innerId = '6b0d2be89e14ed1e16e3a2cb'\n} else if (app == 'microsoft_onedrive') {\n  if (s) {\n    def k = s.replace('\"', ' ').trim()\n    def kql = '(' + k + ') AND IsDocument:true'\n    if (tokens && kqlOk && kqlExts) kql = kql + ' AND (' + kqlExts.collect { 'filetype:' + it.replaceAll('[^a-z0-9]', '') }.join(' OR ') + ')'\n    out.kql = kql\n    def from = 0\n    try { from = cursor ? (cursor as Integer) : 0 } catch (Exception e) { return fail('BAD_INPUT', 'BAD_CURSOR', 'cursor is not valid for this search') }\n    out.from = Math.max(0, Math.min(900, from))\n    out.pageToken = null\n  } else {\n    out.path = folder ?: ''\n  }\n  out.innerId = '6b0d2bf29077941300d7f037'\n} else {\n  out.path = folder ?: ''\n  out.query = recent ? '' : (s ?: null)\n  out.pageToken = cursor ?: ''\n  out.innerId = '6b0d2bf39e14ed1e16e3a660'\n}\nreturn out\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        appName: t.appName,
        connectionId: "",
        search: t.search,
        folderId: t.folderId,
        cursor: t.cursor,
        pageSize: t.pageSize,
        allowedTypes: t.allowedTypes.map((v) => v),
        row: theSettingsRowThe.properties,
        runCaller: RUN.userId,
        isAnonymous: RUN.isAnonymousUser,
        recent: t.recent,
        limit: t.limit,
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(checkTheConnectionAnd.result.ok, "true"),
    )) {
      try {
        // List one page with the organization's connection
        listOnePageWith = op("callables", "callables_call_automation", {
          automationId: checkTheConnectionAnd.result.innerId,
          distributeLoad: false,
          runtimeConnections: {
            gdrive: checkTheConnectionAnd.result.connectionId,
            microsoft_onedrive: checkTheConnectionAnd.result.connectionId,
            dropbox: checkTheConnectionAnd.result.connectionId,
          },
          inheritParentRuntimeConnections: false,
          synchronous: true,
          version: "-1",
          parameters: {
            mode: checkTheConnectionAnd.result.mode,
            q: checkTheConnectionAnd.result.q,
            orderBy: checkTheConnectionAnd.result.orderBy,
            pageSize: checkTheConnectionAnd.result.pageSize,
            pageToken: checkTheConnectionAnd.result.pageToken,
            path: checkTheConnectionAnd.result.path,
            kql: checkTheConnectionAnd.result.kql,
            from: checkTheConnectionAnd.result.from,
            query: checkTheConnectionAnd.result.query,
            allow: checkTheConnectionAnd.result.allow,
          },
          executeOnSameVM: false,
        }, { disableLogging: false });
        // Account label and recent files
        const accountLabelAndRecent = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            additionalProperties: false,
            required: [],
            type: "object",
            properties: {
              account: {
                type: "string",
              },
              files: {
                type: "array",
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
            },
          },
          input: {
            additionalProperties: false,
            required: [],
            type: "object",
            properties: {
              a: {
                type: "string",
              },
              b: {
                type: "string",
              },
              files: {
                type: "array",
              },
              hasMore: {
                type: "boolean",
              },
              cursor: {
                type: "string",
              },
              recent: {
                type: "string",
              },
              limit: {
                type: "integer",
              },
            },
          },
          code: "def v = { k -> binding.hasVariable(k) ? binding.getVariable(k) : null }\ndef a = (v('a') ?: '').toString().trim()\ndef account = a ?: (v('b') ?: '').toString()\ndef files = v('files')\nfiles = (files instanceof Collection) ? files.findAll { it instanceof Map } : []\ndef hasMore = v('hasMore')\ndef cursor = v('cursor')\nif ((v('recent') ?: '').toString() == 'true') {\n  def lim = 3\n  try { lim = (v('limit').toString() as BigDecimal).intValue() } catch (Exception e) { lim = 3 }\n  lim = Math.max(1, Math.min(20, lim))\n  files = files.findAll { f -> !(f.isFolder == true || f.isFolder?.toString() == 'true') }\n  def ms = { f -> def t = (f.modifiedAt ?: '').toString(); try { java.time.OffsetDateTime.parse(t).toInstant().toEpochMilli() } catch (Exception e) { try { java.time.Instant.parse(t).toEpochMilli() } catch (Exception e2) { 0L } } }\n  files = files.sort { x, y -> ms(y) <=> ms(x) }\n  files = files.take(lim)\n  hasMore = false\n  cursor = ''\n}\nreturn [account: account, files: files, hasMore: (hasMore == true || hasMore?.toString() == 'true'), cursor: cursor == null ? null : cursor.toString()]",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            a: listOnePageWith.account,
            b: checkTheConnectionAnd.result.account,
            files: listOnePageWith.files.map((v) => v),
            hasMore: listOnePageWith.hasMore,
            cursor: listOnePageWith.cursor,
            recent: checkTheConnectionAnd.result.recent,
            limit: checkTheConnectionAnd.result.pageSize,
          },
        }, { disableLogging: false });
        // Callable
        return {
          success: true,
          reason: "",
          errorCode: "",
          message: "",
          account: accountLabelAndRecent.result.account,
          files: accountLabelAndRecent.result.files.map((v) => ({
            id: v.id,
            name: v.name,
            mimeType: v.mimeType,
            driveId: v.driveId,
            size: v.size,
            modifiedAt: v.modifiedAt,
            isFolder: v.isFolder,
            exportMimeType: v.exportMimeType,
          })),
          hasMore: accountLabelAndRecent.result.hasMore,
          cursor: accountLabelAndRecent.result.cursor,
        };
      } catch {
        // Map the app error
        const mapTheAppError = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            additionalProperties: false,
            required: [],
            type: "object",
            properties: {
              reason: {
                type: "string",
              },
              errorCode: {
                type: "string",
              },
              message: {
                type: "string",
              },
            },
          },
          input: {
            additionalProperties: false,
            required: [],
            type: "object",
            properties: {
              err: {
                type: "object",
              },
              op: {
                type: "string",
              },
            },
          },
          code: "def v = { k -> binding.hasVariable(k) ? binding.getVariable(k) : null }\ndef e = v('err')\ndef s = (e == null ? '' : e.toString())\ndef low = s.toLowerCase()\ndef op = (v('op') ?: 'COPY').toString()\nif (low.contains('exportsizelimitexceeded') || low.contains('too large to be exported')) return [reason: 'TOO_MANY', errorCode: 'EXPORT_TOO_LARGE', message: 'Google cannot export this file because it is too large']\nif (low.contains('statuscode=404') || low.contains('\"statuscode\":404') || low.contains('notfound') || low.contains('itemnotfound') || low.contains('file not found') || low.contains('path/not_found') || low.contains('not_found')) return [reason: 'NOT_FOUND', errorCode: 'NOT_FOUND', message: 'The file or folder was not found']\nif (low.contains('statuscode=401') || low.contains('\"statuscode\":401') || low.contains('invalid_grant') || low.contains('expired_access_token') || low.contains('invalid_access_token') || low.contains('unauthorized')) return [reason: 'FAILED', errorCode: 'RECONNECT_NEEDED', message: 'The connection needs to be signed in again']\ndef code = null\ndef m = (s =~ /(?i)statusCode[\"=:\\s]+(\\d{3})/)\nif (m.find()) code = m.group(1)\nreturn [reason: 'FAILED', errorCode: op + '_FAILED', message: 'The app returned an error' + (code ? ' (HTTP ' + code + ')' : '')]\n",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            err: listOnePageWith,
            op: "LIST",
          },
        }, { disableLogging: false });
        // Callable
        return {
          success: false,
          reason: mapTheAppError.result.reason,
          errorCode: mapTheAppError.result.errorCode,
          message: mapTheAppError.result.message,
          files: [],
          hasMore: false,
          cursor: "",
        };
      }
    } else {
      // Callable
      return {
        success: false,
        reason: checkTheConnectionAnd.result.reason,
        errorCode: checkTheConnectionAnd.result.errorCode,
        message: checkTheConnectionAnd.result.message,
        files: [],
        hasMore: false,
        cursor: "",
      };
    }
  },
);
