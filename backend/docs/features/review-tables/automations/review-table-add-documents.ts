import { automation, callable, op, RUN, TRIGGER, and, breakIf, each, eq, isIn, range } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Add Documents",
    description: "Review Tables: adds documents as rows (legal-review-row.add-as-rows, add-from-the-computer, add-from-the-repository, add-from-a-folder-service): owner, Edit and Legal Admins; PDF, DOC and DOCX, each with its stored file (a Repository document names its id); a Repository document deleted or no longer the caller's to open is left out and counted (leftOut); at most 10,000 rows in all or none is added (TOO_MANY). Positions are reserved on table.nextPosition with a guarded write (update_records SINGLE on the old value, re-read and retried up to 8 times), so two adds at once never share a position and both land in the order the server takes them. A picked folder (folder {provider,id,driveId,name}) is watched once per table (legal_review_watched_folder, watching true) and its rows keep watchedFolderId/folderItemId/fileVersion. Bulk create 500 per batch; rowCount recounted; sources kept; live event; then a new-rows reading (LB | Review Table Reading Start).",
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
        type: "object",
        additionalProperties: false,
        properties: {
          success: {
            type: "boolean",
          },
          reason: {
            type: "string",
            title: "NOT_ALLOWED|NOT_FOUND|BAD_INPUT|TOO_MANY|CONFLICT|FAILED",
          },
          message: {
            type: "string",
          },
          rowIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          leftOut: {
            type: "number",
          },
          watchedFolderId: {
            type: "string",
          },
        },
        required: [],
      },
      setup: {
        type: "object",
        additionalProperties: false,
        properties: {
          tableId: {
            type: "string",
          },
          files: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
              properties: {
                name: {
                  type: "string",
                },
                fileKind: {
                  type: "string",
                },
                source: {
                  type: "string",
                },
                repositoryDocumentId: {
                  type: "string",
                },
                file: {
                  type: "string",
                },
                folderItemId: {
                  type: "string",
                },
                fileVersion: {
                  type: "string",
                },
              },
            },
          },
          folder: {
            type: "object",
            additionalProperties: true,
            title: "a picked folder: {provider, id, driveId, name, endpoint (SharePoint)}",
            properties: {
              provider: {
                type: "string",
              },
              id: {
                type: "string",
              },
              driveId: {
                type: "string",
              },
              name: {
                type: "string",
              },
              endpoint: {
                type: "string",
              },
            },
          },
        },
        required: [],
      },
    }),
  },
  (t) => {
    // Who the caller is on this table (LB | Review Table Access)
    const whoTheCallerIs = op("callables", "callables_call_automation", {
      automationId: "6b1136de28436a28f766d612",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: t.tableId,
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Read the table
    const readTheTable = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_table",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 1,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    }, { disableLogging: false });
    // Count the rows the table has (removed ones are not counted)
    const countTheRowsThe = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
        eq("properties_deleted", false),
      ),
      object_type: "legal_review_row",
    }, { disableLogging: false });
    // Read the last position
    const readTheLastPosition = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_row",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_position",
          order: "DESC",
        },
      ],
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 1,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.position",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // The Repository documents named (gone or not the caller's to open: left out)
    const theRepositoryDocumentsNamed = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          ids: {
            type: "array",
            items: {
              type: "string",
            },
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          files: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "def f = binding.hasVariable('files') ? binding.getVariable('files') : []\nList ids = ((f instanceof Collection) ? f : []).findAll { it instanceof Map && it.repositoryDocumentId }.collect { it.repositoryDocumentId.toString() }.unique()\nreturn [ids: ids ?: ['-']]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        files: t.files.map((v) => v),
      },
    }, { disableLogging: false });
    // Storage by UnifyApps
    const storageByUnifyapps = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        isIn("id", theRepositoryDocumentsNamed.result.ids),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_repository_document",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 10000,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.owner",
        "properties.generalAccess",
        "properties.sharedWith",
      ],
      includeTotalCount: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // The folders this table watches
    const theFoldersThisTable = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_watched_folder",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 200,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    }, { disableLogging: false });
    // Check the documents
    const checkTheDocuments = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          ok: {
            type: "boolean",
          },
          reason: {
            type: "string",
          },
          message: {
            type: "string",
          },
          files: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          n: {
            type: "number",
          },
          leftOut: {
            type: "number",
          },
          hasNext: {
            type: "boolean",
          },
          oldNext: {
            type: "number",
          },
          initNext: {
            type: "number",
          },
          maxPos: {
            type: "number",
          },
          hasFolder: {
            type: "boolean",
          },
          needFolder: {
            type: "boolean",
          },
          folderExisting: {
            type: "string",
          },
          folderCreate: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          tableUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          gate: {
            type: "object",
            additionalProperties: true,
          },
          callerId: {
            type: "string",
          },
          tableId: {
            type: "string",
          },
          tables: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          files: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          rowCount: {
            type: "number",
          },
          maxPosition: {
            type: "number",
          },
          repoDocs: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          folders: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          folder: {
            type: "object",
            additionalProperties: true,
          },
        },
      },
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- LB | Review Table Add Documents (legal-review-row.add-as-rows and its add-from-* actions: the row part) ----\nif (who) return who\nif (readOnly) return fail('NOT_ALLOWED', 'This table is archived, so nothing in it changes.')\nif (!mayChange) return fail('NOT_ALLOWED', 'Only the owner, Edit people and Legal Admins add documents.')\nList files = asList(v('files')).collect { asMap(it) }\nif (!files) return fail('BAD_INPUT', 'Choose at least one document.')\nList SOURCES = ['upload', 'repository', 'sharepoint', 'google-drive', 'onedrive', 'dropbox']\n// legal-review-row.add-from-the-computer.r.only-pdf-doc-and-docx (refused before upload in the browser; the server says it too)\nList bad = files.findAll { !str(it.name) || !(str(it.fileKind) in ['pdf', 'doc', 'docx']) }\nif (bad) return fail('BAD_INPUT', 'Only PDF, DOC and DOCX files can be added.')\nif (files.any { !(str(it.source) in SOURCES) }) return fail('BAD_INPUT', 'A document comes from upload, repository, sharepoint, google-drive, onedrive or dropbox.')\n// a file from the computer or a drive must name its stored copy; a Repository document names its id\nif (files.any { str(it.source) == 'repository' ? !str(it.repositoryDocumentId) : !str(it.file) }) return fail('BAD_INPUT', 'Each document needs its file.')\n// legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out: a ticked document deleted,\n// or no longer the caller's to open, is refused here and the others are added\nMap repo = [:]\nrecsOf(v('repoDocs')).each { repo[it.id] = it }\ndef mayOpenDoc = { Map d ->\n  if (d == null) return false\n  if (legalAdmin || str(d.owner) == me || str(d.generalAccess) == 'everyone') return true\n  List sw = asList(d.sharedWith).collect { Object x -> x instanceof Map ? str(((Map) x).personId ?: ((Map) x).id ?: ((Map) x).userId) : str(x) }\n  return sw.contains(me) || str(d.generalAccess) != 'restricted'\n}\nList kept = files.findAll { str(it.source) != 'repository' || mayOpenDoc(repo[str(it.repositoryDocumentId)]) }\nint leftOut = files.size() - kept.size()\nif (!kept) return fail('NOT_FOUND', leftOut == 1 ? 'That document is no longer in the Repository, or you can no longer open it.' : 'Those documents are no longer in the Repository, or you can no longer open them.')\nlong have = numOr(v('rowCount'), 0L)\n// legal-review-table.r.at-most-10000-documents: over the limit, none is added\nif (have + kept.size() > 10000L) return fail('TOO_MANY', 'That would take the table over 10,000 documents.')\n// a picked folder (legal-review-row.add-from-a-folder-service.r.what-a-folder-holds): its rows keep their folder, and the\n// table watches it (legal-review-watched-folder), once: an add of a folder the table already watches uses that record\nMap folder = asMap(v('folder'))\nString fProvider = str(folder.provider)\nString fId = str(folder.id)\nMap folderPlan = [:]\nif (fProvider || fId) {\n  if (!(fProvider in ['sharepoint', 'google-drive', 'onedrive', 'dropbox']) || !fId) return fail('BAD_INPUT', 'A folder names its service and its id.')\n  def folderIdOf = { Object f -> String s = str(f); if (!s.startsWith('{')) return s; try { return str(asMap(new groovy.json.JsonSlurper().parseText(s)).id) } catch (Exception e) { return '' } }\n  Map have1 = recsOf(v('folders')).find { str(it.provider) == fProvider && folderIdOf(it.folder) == fId }\n  Map fj = [id: fId, driveId: str(folder.driveId), name: str(folder.name) ?: 'Folder']\n  // SharePoint is listed in the browser later, so its folder keeps the drive's endpoint too\n  if (str(folder.endpoint) ==~ /^https:\\/\\/[A-Za-z0-9.-]+\\.sharepoint\\.com\\/.*/) fj.endpoint = str(folder.endpoint)\n  String folderJson = groovy.json.JsonOutput.toJson(fj)\n  folderPlan = have1 ? [existingId: str(have1.id), create: []] : [existingId: '', create: [[tableId: str(table.id), provider: fProvider, folder: folderJson, newFiles: [], changedFiles: [], watching: true]]]\n}\nList newSources = kept.collect { str(it.source) }.unique().findAll { !(it in asList(table.sources)) }\nList tf = [setF('lastUpdated', now)]\nif (newSources) tf << setF('sources', asList(table.sources) + newSources)\n// positions: reserved on the table's nextPosition with a guarded write (two adds at once both land, in the order the server\n// takes them, never on the same position: legal-review-row.add-as-rows.r.two-adds-at-once-both-land)\nboolean hasNext = table.nextPosition != null && str(table.nextPosition) != ''\nreturn [ok: true, files: kept, n: kept.size(), leftOut: leftOut, hasNext: hasNext, oldNext: numOr(table.nextPosition, -1L),\n        initNext: numOr(v('maxPosition'), -1L) + 1L, maxPos: numOr(v('maxPosition'), -1L),\n        hasFolder: !folderPlan.isEmpty(), folderExisting: str(folderPlan.existingId), folderCreate: folderPlan.create ?: [], needFolder: !!(folderPlan.create),\n        tableUpserts: [[id: str(table.id), updateFields: tf]]]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        files: t.files.map((v) => v),
        rowCount: countTheRowsThe.count,
        maxPosition: readTheLastPosition.objects[0].properties.position,
        repoDocs: storageByUnifyapps.objects.map((v) => v),
        folders: theFoldersThisTable.objects.map((v) => v),
        folder: t.folder,
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(checkTheDocuments.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: checkTheDocuments.result.reason,
        message: checkTheDocuments.result.message,
      };
    }
    // An old table with no nextPosition yet: set it from its last row
    if (and(
      eq(checkTheDocuments.result.hasNext, false),
    )) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_table",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: [
          {
            id: t.tableId,
            updateFields: [
              {
                fieldName: "properties.nextPosition",
                actionType: "SET",
                setValue: checkTheDocuments.result.initNext,
              },
            ],
          },
        ],
        unsetIfNull: false,
      }, { disableLogging: false });
    }
    // Reserve the positions (guarded: only if nobody took them since the read)
    const reserveThePositionsGuarded = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      old: `=IF(${checkTheDocuments.result.hasNext}, ${checkTheDocuments.result.oldNext}, ${checkTheDocuments.result.initNext})`,
      start: -1,
      done: false,
    }, { disableLogging: false });
    // Loop
    for (const loop of range({
      start: 0,
      limit: 8,
      step: 1,
      captureIterations: true,
    })) {
      // Break
      breakIf(and(
        eq(reserveThePositionsGuarded.done, true),
      ));
      // Positions from the read
      const positionsFromTheRead = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          type: "object",
          additionalProperties: true,
          properties: {
            old: {
              type: "number",
            },
            start: {
              type: "number",
            },
            to: {
              type: "number",
            },
          },
        },
        input: {
          type: "object",
          additionalProperties: true,
          properties: {
            old: {
              type: "number",
            },
            maxPos: {
              type: "number",
            },
            n: {
              type: "number",
            },
          },
        },
        code: "// the positions this add takes: from the table's nextPosition (never below the last row's), n of them\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(x == null ? '' : x.toString().trim().replaceAll(/\\.0+$/, '')) } catch (Exception e) { return d } }\nlong old = numOr(v('old'), 0L)\nlong start = Math.max(old, numOr(v('maxPos'), -1L) + 1L)\nlong n = numOr(v('n'), 0L)\nreturn [old: old, start: start, to: start + n]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          old: reserveThePositionsGuarded.old,
          maxPos: checkTheDocuments.result.maxPos,
          n: checkTheDocuments.result.n,
        },
      }, { disableLogging: false });
      // Take them only if nextPosition is still what was read
      const takeThemOnlyIf = op("storage_by_unifyapps", "storage_by_unifyapps_update_records", {
        numberOfRecordsToUpdate: "SINGLE",
        triggerInputCondition: and(
          eq("id", t.tableId),
          eq("properties_nextPosition", positionsFromTheRead.result.old),
        ),
        object_type: "legal_review_table",
        skipIfBlank: false,
        skipVersionCapture: false,
        updateFields: [
          {
            fieldName: "properties.nextPosition",
            actionType: "SET",
            setValue: positionsFromTheRead.result.to,
          },
        ],
        skipSchemaValidation: true,
        unsetIfNull: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // Read nextPosition again for the next try
      const readNextpositionAgainFor = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          eq("id", t.tableId),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_review_table",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          paginateBy: "OFFSET",
          limit: 1,
        },
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
        fields: [
          "id",
          "properties.nextPosition",
        ],
        includeTotalCount: false,
      }, { disableLogging: false });
      // Variable by UnifyApps
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [
          {
            source: reserveThePositionsGuarded.done,
            value: takeThemOnlyIf.result,
          },
          {
            source: reserveThePositionsGuarded.start,
            value: positionsFromTheRead.result.start,
          },
        ],
      }, { disableLogging: false });
      // Variable by UnifyApps
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [
          {
            source: reserveThePositionsGuarded.old,
            value: readNextpositionAgainFor.objects[0].properties.nextPosition,
          },
        ],
      }, { disableLogging: false });
    }
    // No positions after 8 tries: nothing added
    if (and(
      eq(reserveThePositionsGuarded.done, false),
    )) {
      // Callable
      return {
        success: false,
        reason: "CONFLICT",
        message: "Many documents are being added to this table right now. Try again.",
      };
    }
    // Watch the picked folder (once per table)
    const watchThePickedFolder = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      id: checkTheDocuments.result.folderExisting,
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(checkTheDocuments.result.needFolder, true),
    )) {
      // Storage by UnifyApps
      const storageByUnifyapps2 = op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
        useRawPayload: true,
        rawPayload: checkTheDocuments.result.folderCreate,
        object_type: "legal_review_watched_folder",
        skipIfBlank: false,
        skipUpdate: false,
        skipSchemaValidation: false,
      }, { disableLogging: false });
      // Variable by UnifyApps
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [
          {
            source: watchThePickedFolder.id,
            value: storageByUnifyapps2.insertedIds[0],
          },
        ],
      }, { disableLogging: false });
    }
    // The rows, at the positions taken
    const theRowsAtThe = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          records: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          files: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          start: {
            type: "number",
          },
          tableId: {
            type: "string",
          },
          folderId: {
            type: "string",
          },
        },
      },
      code: "// the rows of this add, at the reserved positions, in the order picked (legal-review-row.add-as-rows.r.new-rows-at-the-end)\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef asList = { Object x -> (x instanceof Collection) ? (x as List) : [] }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x).replaceAll(/\\.0+$/, '')) } catch (Exception e) { return d } }\nlong start = numOr(v('start'), 0L)\nlong now = System.currentTimeMillis()\nString tableId = str(v('tableId'))\nString folderId = str(v('folderId'))\nList records = []\nasList(v('files')).collect { asMap(it) }.eachWithIndex { Map f, int i ->\n  // new rows start Not yet verified, with no assignee (legal-review-row.add-as-rows); the same file twice is two rows\n  Map r = [tableId: tableId, position: start + i, name: str(f.name), fileKind: str(f.fileKind), source: str(f.source), file: str(f.file),\n           unreadable: false, deleted: false, cs: [:], cm: [:], updatedAt: now]\n  if (str(f.repositoryDocumentId)) r.repositoryDocumentId = str(f.repositoryDocumentId)\n  if (folderId && str(f.folderItemId)) { r.watchedFolderId = folderId; r.folderItemId = str(f.folderItemId) }\n  if (str(f.fileVersion)) r.fileVersion = str(f.fileVersion)\n  records << r\n}\nreturn [records: records]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        files: checkTheDocuments.result.files.map((v) => v),
        start: reserveThePositionsGuarded.start,
        tableId: t.tableId,
        folderId: watchThePickedFolder.id,
      },
    }, { disableLogging: false });
    // Ids of the rows made
    const idsOfTheRows = op("variable_by_unifyapps", "variable_by_unifyapps_create_list", {
      createList: {
        "ua:type": "mappedArray",
      },
      "ua:title": "made",
      "ua:list_type": "STRING",
    }, { disableLogging: false });
    // Loop
    for (const loop2 of each(theRowsAtThe.result.records, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 500,
    })) {
      // Create one batch of rows
      const createOneBatchOf = op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
        useRawPayload: true,
        rawPayload: loop2,
        object_type: "legal_review_row",
        skipIfBlank: false,
        skipUpdate: false,
        skipSchemaValidation: false,
      }, { disableLogging: false });
      // Variable by UnifyApps
      op("variable_by_unifyapps", "variable_by_unifyapps_add_items_to_list", {
        captureAddedItems: false,
        insertLocation: "END",
        itemsToAdd: createOneBatchOf.insertedIds,
        listName: idsOfTheRows.items[0],
      }, { disableLogging: false });
    }
    // Sources and last updated
    op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
      object_type: "legal_review_table",
      skipIfBlank: false,
      skipSchemaValidation: true,
      updates: checkTheDocuments.result.tableUpserts.map((v) => ({
        id: v.id,
        updateFields: {
          "ua:type": "mappedArray",
          source: v.updateFields,
          items: {
            fieldName: v.updateFields[0].fieldName,
            actionType: v.updateFields[0].actionType,
            setValue: v.updateFields[0].setValue,
          },
        },
      })),
      unsetIfNull: false,
    }, { retryConfig: {
      captureRetries: false,
      count: 1,
      enabled: true,
      initialDelay: 300,
    }, disableLogging: false });
    // follows the rows themselves, so two adds or removes at the same time cannot leave it wrong
    const followsTheRowsThemselves = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
        eq("properties_deleted", false),
      ),
      object_type: "legal_review_row",
    }, { retryConfig: {
      backOffFactor: 2,
      captureRetries: false,
      count: 3,
      enabled: true,
      initialDelay: 500,
    }, disableLogging: false });
    // Keep the count on the table
    op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
      object_type: "legal_review_table",
      skipIfBlank: false,
      skipSchemaValidation: true,
      updates: [
        {
          id: t.tableId,
          updateFields: [
            {
              fieldName: "properties.rowCount",
              actionType: "SET",
              setValue: followsTheRowsThemselves.count,
            },
          ],
        },
      ],
      unsetIfNull: false,
    }, { onError: "CONTINUE", retryConfig: {
      backOffFactor: 2,
      captureRetries: false,
      count: 3,
      enabled: true,
      initialDelay: 500,
    }, disableLogging: false });
    // Tell open tables (live event)
    op("utility_by_unifyapps", "utility_by_unifyapps_send_mqtt_request", {
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          tableId: {
            type: "string",
          },
          rows: {
            type: "array",
            items: {
              type: "string",
            },
          },
          cols: {
            type: "array",
            items: {
              type: "string",
            },
          },
          kind: {
            type: "string",
          },
        },
        required: [],
      },
      topicName: `legal_review_table_${t.tableId}`,
      applicationId: "app-7d0745e1e831",
      parameters: {
        tableId: t.tableId,
        rows: idsOfTheRows.items.map((v) => v),
        cols: [],
        kind: "rows",
      },
    }, { onError: "CONTINUE", disableLogging: false });
    // Read the new rows for every column: a new-rows reading (LB | Review Table Reading Start)
    op("callables", "callables_call_automation", {
      automationId: "6b11582775f0d76534d0b99d",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: t.tableId,
        kind: "new-rows",
        rowIds: idsOfTheRows.items.map((v) => v),
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Callable
    return {
      success: true,
      rowIds: idsOfTheRows.items.map((v) => v),
      leftOut: checkTheDocuments.result.leftOut,
      watchedFolderId: watchThePickedFolder.id,
    };
  },
);
