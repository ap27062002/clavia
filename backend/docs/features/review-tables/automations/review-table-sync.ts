import { automation, callable, op, RUN, TRIGGER, and, each, eq, isIn } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Sync",
    description: "Review Tables: the toolbar Sync (legal-review-row.add-from-watched-folders, legal-review-reading.update-changed-files). op counts: how many new and changed files the table's watched folders hold, for its owner, Edit people and Legal Admins only (others get 0 and mayRun false). op plan: checks the folders now (LB | Review Table Check Folders; a SharePoint folder's listing comes from the browser in listings) and answers each folder's new files and changed rows, for the browser to fetch. op apply: the fetched files go in: new files become rows at the end through LB | Review Table Add Documents (one call per folder, a file already a live row of that folder is skipped, so two presses add it once), changed rows take the newer file and version and are read again as a re-run keeping verified answers (Reading Start kind update-changed-files), and the synced ids leave the folder's newFiles/changedFiles. Archived tables, Review and View people: NOT_ALLOWED.",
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
          },
          message: {
            type: "string",
          },
          newCount: {
            type: "number",
          },
          changedCount: {
            type: "number",
          },
          mayRun: {
            type: "boolean",
          },
          folders: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          added: {
            type: "number",
          },
          updated: {
            type: "number",
          },
          skipped: {
            type: "number",
          },
          rowIds: {
            type: "array",
            items: {
              type: "string",
            },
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
          op: {
            type: "string",
            title: "counts | plan | apply",
          },
          listings: {
            type: "string",
            title: "plan: JSON {folderId: [{id,name,isFolder,modifiedAt,driveId}]} read in the browser (SharePoint)",
          },
          files: {
            type: "array",
            title: "apply: the fetched files",
            items: {
              type: "object",
              additionalProperties: true,
              properties: {
                folderId: {
                  type: "string",
                },
                id: {
                  type: "string",
                },
                name: {
                  type: "string",
                },
                fileKind: {
                  type: "string",
                },
                version: {
                  type: "string",
                },
                file: {
                  type: "string",
                },
                rowId: {
                  type: "string",
                },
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
    // The file ids sent
    const theFileIdsSent = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
      code: "def f = binding.hasVariable('files') ? binding.getVariable('files') : []\nList ids = ((f instanceof Collection) ? f : []).findAll { it instanceof Map && it.id }.collect { it.id.toString() }.unique()\nreturn [ids: ids ?: ['-']]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        files: t.files.map((v) => v),
      },
    }, { disableLogging: false });
    // The rows of those files
    const theRowsOfThose = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
        isIn("properties_folderItemId", theFileIdsSent.result.ids),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_row",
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
        "properties.tableId",
        "properties.watchedFolderId",
        "properties.folderItemId",
        "properties.fileVersion",
        "properties.folderVersion",
        "properties.file",
        "properties.deleted",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Decide
    const decide = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          done: {
            type: "boolean",
          },
          out: {
            type: "object",
            additionalProperties: true,
          },
          adds: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          hasAdds: {
            type: "boolean",
          },
          rowUps: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          hasRowUps: {
            type: "boolean",
          },
          changedRowIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          folderUps: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          skipped: {
            type: "number",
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
          op: {
            type: "string",
          },
          tables: {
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
          rows: {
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
        },
      },
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- LB | Review Table Sync (legal-review-row.add-from-watched-folders + legal-review-reading.update-changed-files) ----\n// op counts: Sync's words; op plan: check the folders now and say which files to fetch; op apply: the fetched files go in\nif (who) return who\nString op = str(v('op'))\nif (!(op in ['counts', 'plan', 'apply'])) return fail('BAD_INPUT', 'Say counts, plan or apply.')\ndef folderOf = { Object f -> String s = str(f); if (!s.startsWith('{')) return [id: s]; try { return asMap(new groovy.json.JsonSlurper().parseText(s)) } catch (Exception e) { return [:] } }\nList folders = recsOf(v('folders')).findAll { it.watching == true || str(it.watching) == 'true' }\nint nNew = folders.sum(0) { asList(it.newFiles).size() } as int\nint nChanged = folders.sum(0) { asList(it.changedFiles).size() } as int\n// legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents: Review and View people see no counts and no Sync\nif (op == 'counts') {\n  if (!mayChange) return [ok: true, done: true, out: [success: true, newCount: 0, changedCount: 0, mayRun: false]]\n  return [ok: true, done: true, out: [success: true, newCount: nNew, changedCount: nChanged, mayRun: true,\n          folders: folders.collect { Map f -> Map fo = folderOf(f.folder); [folderId: str(f.id), provider: str(f.provider), name: str(fo.name), id: str(fo.id), driveId: str(fo.driveId), endpoint: str(fo.endpoint)] }]]\n}\n// legal-review-row.add-from-watched-folders.r.only-who-may-add-documents-sees-sync (archived: nothing changes)\nif (readOnly) return fail('NOT_ALLOWED', 'This table is archived, so nothing in it changes.')\nif (!mayChange) return fail('NOT_ALLOWED', 'Only the owner, Edit people and Legal Admins sync documents.')\nif (op == 'plan') return [ok: true, done: false]\n// apply: [{folderId, id, name, fileKind, version, file, rowId?}] — the files the browser fetched; one it could not fetch is not sent\nList files = asList(v('files')).collect { asMap(it) }\nif (!files) return fail('BAD_INPUT', 'Nothing to sync.')\nif (files.size() > 10000) return fail('TOO_MANY', 'A table holds at most 10,000 documents.')\nif (files.any { !str(it.folderId) || !str(it.id) || !str(it.file) }) return fail('BAD_INPUT', 'Each file names its folder, its id and its stored copy.')\nif (files.any { !(str(it.fileKind) in ['pdf', 'doc', 'docx']) }) return fail('BAD_INPUT', 'Only PDF, DOC and DOCX files can be added.')\nMap byFolder = [:]\nfolders.each { byFolder[str(it.id)] = it }\nif (files.any { !byFolder.containsKey(str(it.folderId)) }) return fail('NOT_FOUND', 'That folder is no longer watched by this table.')\nList rows = recsOf(v('rows')).findAll { it.deleted != true && str(it.tableId) == str(table.id) }\nMap liveByItem = [:]\nrows.each { if (str(it.folderItemId)) liveByItem[str(it.watchedFolderId) + '|' + str(it.folderItemId)] = it }\nMap rowById = [:]\nrows.each { rowById[str(it.id)] = it }\nList adds = []\nList rowUps = []\nList changedRowIds = []\nMap doneIds = [:] // folderId -> ids synced\nint skipped = 0\n// new files, by folder; a file that is already a live row of that folder is not added again\n// (legal-review-row.add-from-watched-folders.r.two-presses-add-each-file-once: the later press finds nothing new)\nfiles.findAll { !str(it.rowId) }.groupBy { str(it.folderId) }.each { String fid, List fs ->\n  Map fr = byFolder[fid]\n  Map fo = folderOf(fr.folder)\n  Set seen = [] as Set\n  List mine = fs.findAll { Map f -> String k = fid + '|' + str(f.id); boolean fresh = !liveByItem.containsKey(k) && seen.add(k); if (!fresh) skipped++; fresh }\n  (doneIds[fid] = (doneIds[fid] ?: [])).addAll(fs.collect { str(it.id) })\n  if (mine) adds << [folder: [provider: str(fr.provider), id: str(fo.id), driveId: str(fo.driveId), name: str(fo.name)],\n                     files: mine.collect { Map f -> [name: str(f.name), fileKind: str(f.fileKind), source: str(fr.provider), file: str(f.file), folderItemId: str(f.id), fileVersion: str(f.version)] }]\n}\n// changed files: the row takes the newer version; answers, name, position and assignee stay\n// (legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun)\nfiles.findAll { str(it.rowId) }.each { Map f ->\n  Map r = rowById[str(f.rowId)]\n  String fid = str(f.folderId)\n  (doneIds[fid] = (doneIds[fid] ?: [])) << str(f.id)\n  if (r == null || str(r.watchedFolderId) != fid || str(r.folderItemId) != str(f.id)) { skipped++; return }\n  if ((str(r.folderVersion) ?: str(r.fileVersion)) == str(f.version) && str(r.file) == str(f.file)) { skipped++; return }\n  rowUps << [id: str(r.id), updateFields: [setF('file', str(f.file)), setF('fileKind', str(f.fileKind)), setF('fileVersion', str(f.version)),\n                                           setF('noLongerInFolder', false), setF('unreadable', false), setF('updatedAt', now)]]\n  changedRowIds << str(r.id)\n}\n// the counts go for what was synced; a file not fetched stays counted (r.a-new-file-gone-is-left-out leaves it out, no row)\nList folderUps = doneIds.collect { String fid, List ids ->\n  Map fr = byFolder[fid]\n  [id: fid, updateFields: [setF('newFiles', asList(fr.newFiles).findAll { !(str(it) in ids) }), setF('changedFiles', asList(fr.changedFiles).findAll { !(str(it) in ids) })]]\n}\nreturn [ok: true, done: false, adds: adds, hasAdds: !adds.isEmpty(), rowUps: rowUps, hasRowUps: !rowUps.isEmpty(), changedRowIds: changedRowIds,\n        folderUps: folderUps, skipped: skipped]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        op: t.op,
        tables: readTheTable.objects.map((v) => v),
        folders: theFoldersThisTable.objects.map((v) => v),
        rows: theRowsOfThose.objects.map((v) => v),
        files: t.files.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(decide.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: decide.result.reason,
        message: decide.result.message,
      };
    }
    // The counts
    if (and(
      eq(decide.result.done, true),
    )) {
      // Callable
      return {
        success: true,
        newCount: decide.result.out.newCount,
        changedCount: decide.result.out.changedCount,
        mayRun: decide.result.out.mayRun,
        folders: decide.result.out.folders.map((v) => v),
      };
    }
    // Condition
    if (and(
      eq(t.op, "plan"),
    )) {
      // Check the folders now (LB | Review Table Check Folders)
      const checkTheFoldersNow = op("callables", "callables_call_automation", {
        automationId: "6b11a17211d71a1b67b187d7",
        inheritParentRuntimeConnections: false,
        synchronous: true,
        version: "-1",
        parameters: {
          tableId: t.tableId,
          listings: t.listings,
        },
        executeOnSameVM: false,
      }, { disableLogging: false });
      // The counts after the check
      const theCountsAfterThe = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          type: "object",
          additionalProperties: true,
          properties: {
            n: {
              type: "number",
            },
            m: {
              type: "number",
            },
          },
        },
        input: {
          type: "object",
          additionalProperties: true,
          properties: {
            folders: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
          },
        },
        code: "def l = binding.hasVariable('folders') ? binding.getVariable('folders') : []\nList fs = (l instanceof Collection) ? l : []\nreturn [n: fs.sum(0) { (it instanceof Map && it.newFiles instanceof Collection) ? it.newFiles.size() : 0 }, m: fs.sum(0) { (it instanceof Map && it.changed instanceof Collection) ? it.changed.size() : 0 }]",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          folders: checkTheFoldersNow.folders.map((v) => v),
        },
      }, { disableLogging: false });
      // Callable
      return {
        success: true,
        newCount: theCountsAfterThe.result.n,
        changedCount: theCountsAfterThe.result.m,
        mayRun: true,
        folders: checkTheFoldersNow.folders.map((v) => v),
      };
    }
    // The new files, one Add Documents per folder
    const theNewFilesOne = op("variable_by_unifyapps", "variable_by_unifyapps_create_list", {
      createList: {
        "ua:type": "mappedArray",
      },
      "ua:title": "made",
      "ua:list_type": "STRING",
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(decide.result.hasAdds, true),
    )) {
      // Loop
      for (const loop of each(decide.result.adds, {
        repeatMode: "SINGLE",
        captureIterations: true,
      })) {
        // Add this folder's new files (LB | Review Table Add Documents)
        const addThisFolderS = op("callables", "callables_call_automation", {
          automationId: "6b113ad0537a650a23715833",
          inheritParentRuntimeConnections: false,
          synchronous: true,
          version: "-1",
          parameters: {
            tableId: t.tableId,
            files: loop.files.map((v) => v),
            folder: loop.folder,
          },
          executeOnSameVM: false,
        }, { onError: "CONTINUE", disableLogging: false });
        // Variable by UnifyApps
        op("variable_by_unifyapps", "variable_by_unifyapps_add_items_to_list", {
          captureAddedItems: false,
          insertLocation: "END",
          itemsToAdd: addThisFolderS.rowIds,
          listName: theNewFilesOne.items[0],
        }, { disableLogging: false });
      }
    }
    // Condition
    if (and(
      eq(decide.result.hasRowUps, true),
    )) {
      // The changed rows take the newer file
      for (const theChangedRowsTake of each(decide.result.rowUps, {
        repeatMode: "BATCH",
        captureIterations: true,
        batchSize: 200,
      })) {
        // Storage by UnifyApps
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
          object_type: "legal_review_row",
          skipIfBlank: false,
          skipSchemaValidation: true,
          updates: theChangedRowsTake.map((v) => ({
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
          count: 2,
          enabled: true,
          initialDelay: 300,
        }, disableLogging: false });
      }
      // Read them again as a re-run, keeping verified answers (LB | Review Table Reading Start)
      op("callables", "callables_call_automation", {
        automationId: "6b11582775f0d76534d0b99d",
        inheritParentRuntimeConnections: false,
        synchronous: true,
        version: "-1",
        parameters: {
          tableId: t.tableId,
          kind: "update-changed-files",
          rowIds: decide.result.changedRowIds.map((v) => v),
        },
        executeOnSameVM: false,
      }, { onError: "CONTINUE", disableLogging: false });
    }
    // The synced files leave the counts
    op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
      object_type: "legal_review_watched_folder",
      skipIfBlank: false,
      skipSchemaValidation: true,
      updates: decide.result.folderUps.map((v) => ({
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
      count: 2,
      enabled: true,
      initialDelay: 300,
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
        rows: decide.result.changedRowIds.map((v) => v),
        cols: [],
        kind: "table",
      },
    }, { onError: "CONTINUE", disableLogging: false });
    // How many
    const howMany = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          a: {
            type: "number",
          },
          u: {
            type: "number",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          made: {
            type: "array",
            items: {
              type: "string",
            },
          },
          changed: {
            type: "array",
            items: {
              type: "string",
            },
          },
        },
      },
      code: "def m = binding.hasVariable('made') ? binding.getVariable('made') : []\ndef c = binding.hasVariable('changed') ? binding.getVariable('changed') : []\nreturn [a: (m instanceof Collection) ? m.findAll { it }.size() : 0, u: (c instanceof Collection) ? c.size() : 0]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        made: theNewFilesOne.items.map((v) => v),
        changed: decide.result.changedRowIds.map((v) => v),
      },
    }, { disableLogging: false });
    // Callable
    return {
      success: true,
      added: howMany.result.a,
      updated: howMany.result.u,
      skipped: decide.result.skipped,
      rowIds: theNewFilesOne.items.map((v) => v),
    };
  },
);
