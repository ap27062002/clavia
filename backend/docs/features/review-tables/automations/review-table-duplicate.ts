import { automation, callable, op, RUN, TRIGGER, and, each, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Duplicate",
    description: "Review Tables: Duplicate (legal-review-table.duplicate): the owner, Edit and Legal Admins, Active tables only (an archived one is restored first). A new Active table named \"<name> (copy)\" (\"(copy) (2)\", ... among the duplicator's own tables), owned by the duplicator, restricted, shared with nobody; it copies the documents as rows (same order, no assignee, no answers), the columns in order (a preview column becomes an ordinary one; mentions point at the copy's own columns), the instructions, the ways in, the templates used and the watched folders (watched, marks at zero); no view, comment, History, verification or sharing. Then a duplicate reading reads every answer (LB | Review Table Reading Start). A copy that did not land whole is taken away (FAILED).",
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
          table: {
            type: "object",
            additionalProperties: true,
          },
          reading: {
            type: "object",
            additionalProperties: true,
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
        },
        required: [],
      },
    }),
  },
  (t) => {
    let itsWatchedFolders2;
    let itsColumns2;
    let itsInstructions2;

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
    // Its columns
    const itsColumns = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_column",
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
    // Its rows
    const itsRows = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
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
        "properties.position",
        "properties.name",
        "properties.fileKind",
        "properties.source",
        "properties.file",
        "properties.repositoryDocumentId",
        "properties.watchedFolderId",
        "properties.folderItemId",
        "properties.fileVersion",
        "properties.noLongerInFolder",
        "properties.noLongerInRepository",
        "properties.unreadable",
        "properties.deleted",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Its instructions
    const itsInstructions = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_instruction",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 1000,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    }, { disableLogging: false });
    // Its watched folders
    const itsWatchedFolders = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
    // The duplicator's own tables (for the copy's number)
    const theDuplicatorSOwn = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_ownerId", `=IF(ISBLANK(${whoTheCallerIs.myId}), "-", ${whoTheCallerIs.myId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_table",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 5000,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.name",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // What the copy holds
    const whatTheCopyHolds = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          table: {
            type: "object",
            additionalProperties: true,
          },
          tableList: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          name: {
            type: "string",
          },
          folderRecs: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          hasFolders: {
            type: "boolean",
          },
          oldFolderIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          colRecs: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          hasCols: {
            type: "boolean",
          },
          oldColIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          mentions: {
            type: "array",
            items: {
              type: "array",
              items: {
                type: "string",
              },
            },
          },
          rowRecs: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          hasRows: {
            type: "boolean",
          },
          nRows: {
            type: "number",
          },
          instrRecs: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          hasInstrs: {
            type: "boolean",
          },
          nInstrs: {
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
          tables: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          cols: {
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
          instrs: {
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
          mine: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- LB | Review Table Duplicate (legal-review-table.duplicate) ----\nif (who) return who\n// r.an-archived-table-is-restored-first: no copy of an archived table\nif (readOnly) return fail('NOT_ALLOWED', 'This table is archived. Restore it first, then duplicate it.')\n// r.list-row-owner-edit-legal-admin\nif (!(role in ['owner', 'admin', 'edit'])) return fail('NOT_ALLOWED', 'Only the owner, Edit people and Legal Admins duplicate this table.')\n// r.named-name-copy-person-duplicates-owns + r.each-press-makes-its-own-numbered-copy: \"<name> (copy)\", then \"(copy) (2)\", ... among the duplicator's own tables\nString base = str(table.name)\nString suffix = ' (copy)'\nSet mine = recsOf(v('mine')).collect { str(it.name).toLowerCase() } as Set\ndef fit = { String b, String s -> (b + s).length() <= 100 ? b + s : b.substring(0, Math.max(0, 100 - s.length())).trim() + s }\nString name = fit(base, suffix)\nint n = 2\nwhile (mine.contains(name.toLowerCase()) && n < 1000) { name = fit(base, suffix + ' (' + n + ')'); n++ }\nList cols = recsOf(v('cols')).findAll { !isOn(it.deleted) }.sort { a, b -> numOr(a.position, 0L) <=> numOr(b.position, 0L) }\nList rows = recsOf(v('rows')).findAll { !isOn(it.deleted) }.sort { a, b -> numOr(a.position, 0L) <=> numOr(b.position, 0L) }\nList instrs = recsOf(v('instrs')).sort { a, b -> numOr(a.number, 0L) <=> numOr(b.number, 0L) }\nList folders = recsOf(v('folders'))\nif (rows.size() > 10000) return fail('TOO_MANY', 'A table has at most 10,000 documents.')\n// r.what-is-copied-and-what-is-not / r.not-copied-verifications-edits-flags-comments: no people, no assignment, no review, no view\nMap tb = [name: name, ownerId: me, status: 'active', people: [], generalAccess: 'restricted', templatesUsed: asList(table.templatesUsed),\n          sources: asList(table.sources), createdOn: now, lastUpdated: now, rowCount: rows.size(),\n          nextPosition: Math.max(numOr(table.nextPosition, 0L), rows ? numOr(rows[-1].position, 0L) + 1L : 0L)]\n// r.the-copy-keeps-its-templates-and-watches-its-folders: the same folders, watched, marks at zero\nList folderRecs = folders.collect { Map f -> [provider: str(f.provider), folder: str(f.folder), newFiles: [], changedFiles: [], watching: true] }\n// a preview column becomes an ordinary column; mentions are set once the copy's column ids are known\nList colRecs = cols.collect { Map c ->\n  Map r = [name: str(c.name), prompt: c.prompt == null ? '' : c.prompt.toString(), answerType: str(c.answerType) ?: 'free-text', options: asList(c.options),\n           position: numOr(c.position, 0L), preview: false, mentionedColumns: [], madeBy: str(c.madeBy) ?: 'person', deleted: false, updatedAt: now]\n  if (str(c.fromTemplateId)) r.fromTemplateId = str(c.fromTemplateId)\n  r\n}\nList mentions = cols.collect { Map c -> idsIn(c.mentionedColumns) }\nList rowRecs = rows.collect { Map r ->\n  Map o = [position: numOr(r.position, 0L), name: str(r.name), fileKind: str(r.fileKind) ?: 'pdf', source: str(r.source), deleted: false, unreadable: isOn(r.unreadable),\n           noLongerInFolder: isOn(r.noLongerInFolder), noLongerInRepository: isOn(r.noLongerInRepository), cs: [:], cm: [:], updatedAt: now]\n  ['file', 'repositoryDocumentId', 'watchedFolderId', 'folderItemId', 'fileVersion'].each { k -> if (str(r[k])) o[k] = str(r[k]) }\n  o\n}\nList instrRecs = instrs.collect { Map i -> [number: numOr(i.number, 0L), rule: i.rule == null ? '' : i.rule.toString(), madeBy: str(i.madeBy), madeOn: numOr(i.madeOn, now)] }\nreturn [ok: true, table: tb, tableList: [tb], name: name, folderRecs: folderRecs, hasFolders: !folderRecs.isEmpty(), oldFolderIds: folders.collect { it.id },\n        colRecs: colRecs, hasCols: !colRecs.isEmpty(), oldColIds: cols.collect { it.id }, mentions: mentions,\n        rowRecs: rowRecs, hasRows: !rowRecs.isEmpty(), nRows: rowRecs.size(), instrRecs: instrRecs, hasInstrs: !instrRecs.isEmpty(), nInstrs: instrRecs.size()]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        cols: itsColumns.objects.map((v) => v),
        rows: itsRows.objects.map((v) => v),
        instrs: itsInstructions.objects.map((v) => v),
        folders: itsWatchedFolders.objects.map((v) => v),
        mine: theDuplicatorSOwn.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(whatTheCopyHolds.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: whatTheCopyHolds.result.reason,
        message: whatTheCopyHolds.result.message,
      };
    }
    // Save the copy
    const saveTheCopy = op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
      useRawPayload: true,
      rawPayload: whatTheCopyHolds.result.tableList,
      object_type: "legal_review_table",
      skipIfBlank: false,
      skipUpdate: false,
      skipSchemaValidation: false,
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(whatTheCopyHolds.result.hasFolders, true),
    )) {
      // Its watched folders
      itsWatchedFolders2 = op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
        useRawPayload: true,
        rawPayload: whatTheCopyHolds.result.folderRecs,
        object_type: "legal_review_watched_folder",
        skipIfBlank: false,
        skipUpdate: false,
        skipSchemaValidation: false,
      }, { disableLogging: false });
    }
    // The copy's id on its records
    const theCopySId = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          rows: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          cols: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          instrs: {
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
          v_tableId: {
            type: "string",
          },
          v_oldFolderIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          v_newFolderIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          v_rows: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          v_cols: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          v_instrs: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// the copy's own records: its table id on each, folder ids mapped to the copy's folders\ndef l = { Object x -> (x instanceof Collection) ? (x as List) : [] }\nString tid = v_tableId == null ? '' : v_tableId.toString()\nList oldF = l(v_oldFolderIds).collect { it.toString() }\nList newF = l((binding.hasVariable('v_newFolderIds') ? binding.getVariable('v_newFolderIds') : null)).collect { it.toString() }\nMap fmap = [:]\noldF.eachWithIndex { String o, int i -> if (i < newF.size()) fmap[o] = newF[i] }\nList rows = l(v_rows).collect { Object r -> Map m = ((Map) r) + [tableId: tid]; if (m.watchedFolderId) { if (fmap[m.watchedFolderId.toString()]) m.watchedFolderId = fmap[m.watchedFolderId.toString()]; else m.remove('watchedFolderId') }; m }\nList cols = l(v_cols).collect { Object r -> ((Map) r) + [tableId: tid] }\nList instrs = l(v_instrs).collect { Object r -> ((Map) r) + [tableId: tid] }\nresult = [rows: rows, cols: cols, instrs: instrs]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        v_tableId: saveTheCopy.insertedIds[0],
        v_oldFolderIds: whatTheCopyHolds.result.oldFolderIds.map((v) => v),
        v_newFolderIds: itsWatchedFolders2.insertedIds.map((v) => v),
        v_rows: whatTheCopyHolds.result.rowRecs.map((v) => v),
        v_cols: whatTheCopyHolds.result.colRecs.map((v) => v),
        v_instrs: whatTheCopyHolds.result.instrRecs.map((v) => v),
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(whatTheCopyHolds.result.hasCols, true),
    )) {
      // Its columns
      itsColumns2 = op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
        useRawPayload: true,
        rawPayload: theCopySId.result.cols,
        object_type: "legal_review_column",
        skipIfBlank: false,
        skipUpdate: false,
        skipSchemaValidation: false,
      }, { disableLogging: false });
    }
    // Condition
    if (and(
      eq(whatTheCopyHolds.result.hasRows, true),
    )) {
      // Its rows, 500 at a time
      for (const itsRows500At of each(theCopySId.result.rows, {
        repeatMode: "BATCH",
        captureIterations: true,
        batchSize: 500,
      })) {
        // Storage by UnifyApps
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
          useRawPayload: true,
          rawPayload: itsRows500At,
          object_type: "legal_review_row",
          skipIfBlank: false,
          skipUpdate: false,
          skipSchemaValidation: false,
        }, { disableLogging: false });
      }
    }
    // Condition
    if (and(
      eq(whatTheCopyHolds.result.hasInstrs, true),
    )) {
      // Its instructions
      itsInstructions2 = op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
        useRawPayload: true,
        rawPayload: theCopySId.result.instrs,
        object_type: "legal_review_instruction",
        skipIfBlank: false,
        skipUpdate: false,
        skipSchemaValidation: false,
      }, { disableLogging: false });
    }
    // How many rows landed
    const howManyRowsLanded = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_tableId", saveTheCopy.insertedIds[0]),
      ),
      object_type: "legal_review_row",
    }, { disableLogging: false });
    // Mentions, and did the copy land whole?
    const mentionsAndDidThe = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          ups: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          hasUps: {
            type: "boolean",
          },
          whole: {
            type: "boolean",
          },
          why: {
            type: "string",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          v_oldColIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          v_newColIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          v_mentions: {
            type: "array",
            items: {
              type: "array",
              items: {
                type: "string",
              },
            },
          },
          v_nRows: {
            type: "number",
          },
          v_gotRows: {
            type: "number",
          },
          v_newInstrIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          v_nInstrs: {
            type: "number",
          },
        },
      },
      code: "// r.the-copy-points-at-its-own-columns: each copied mention names the copy's column; then check the copy landed whole\ndef l = { Object x -> (x instanceof Collection) ? (x as List) : [] }\nList oldC = l(v_oldColIds).collect { it.toString() }\nList newC = l((binding.hasVariable('v_newColIds') ? binding.getVariable('v_newColIds') : null)).collect { it.toString() }\nMap cmap = [:]\noldC.eachWithIndex { String o, int i -> if (i < newC.size()) cmap[o] = newC[i] }\nList ups = []\nl(v_mentions).eachWithIndex { Object ms, int i ->\n  List mapped = l(ms).collect { cmap[it.toString()] }.findAll { it }\n  if (mapped && i < newC.size()) ups << [id: newC[i], updateFields: [[fieldName: 'properties.mentionedColumns', actionType: 'SET', setValue: mapped]]]\n}\nlong wantRows = (v_nRows ?: 0) as long\nlong gotRows = (v_gotRows ?: 0) as long\nboolean whole = newC.size() == oldC.size() && gotRows == wantRows && l((binding.hasVariable('v_newInstrIds') ? binding.getVariable('v_newInstrIds') : null)).size() == ((v_nInstrs ?: 0) as int)\nresult = [ups: ups, hasUps: !ups.isEmpty(), whole: whole, why: 'columns ' + newC.size() + '/' + oldC.size() + ', rows ' + gotRows + '/' + wantRows]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        v_oldColIds: whatTheCopyHolds.result.oldColIds.map((v) => v),
        v_newColIds: itsColumns2.insertedIds.map((v) => v),
        v_mentions: whatTheCopyHolds.result.mentions.map((v) => v),
        v_nRows: whatTheCopyHolds.result.nRows,
        v_gotRows: howManyRowsLanded.count,
        v_newInstrIds: itsInstructions2.insertedIds.map((v) => v),
        v_nInstrs: whatTheCopyHolds.result.nInstrs,
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(mentionsAndDidThe.result.whole, false),
    )) {
      // r.a-copy-that-fails-part-way-is-taken-away: the half-made copy goes, the original is untouched
      op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
        triggerInputCondition: and(
          eq("id", saveTheCopy.insertedIds[0]),
        ),
        writeThroughSessionVariables: false,
        object_type: "legal_review_table",
        numberOfRecordsToDelete: "SINGLE",
      }, { onError: "CONTINUE", disableLogging: false });
      // Callable
      op("callables", "callables_call_automation", {
        automationId: "undefined",
        distributeLoad: false,
        inheritParentRuntimeConnections: false,
        synchronous: false,
        version: "-1",
        parameters: {
          tableId: saveTheCopy.insertedIds[0],
          settle: false,
        },
        executeOnSameVM: false,
      }, { onError: "CONTINUE", retryConfig: {
        captureRetries: false,
        count: 3,
        enabled: true,
        initialDelay: 2000,
      }, disableLogging: false });
      // Callable
      return {
        success: false,
        reason: "FAILED",
        message: `Couldn’t duplicate “${readTheTable.objects[0].properties.name}”. Try again.`,
      };
    }
    // Condition
    if (and(
      eq(mentionsAndDidThe.result.hasUps, true),
    )) {
      // Point mentions at the copy's columns
      for (const pointMentionsAtThe of each(mentionsAndDidThe.result.ups, {
        repeatMode: "BATCH",
        captureIterations: true,
        batchSize: 200,
      })) {
        // Storage by UnifyApps
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
          object_type: "legal_review_column",
          skipIfBlank: false,
          skipSchemaValidation: true,
          updates: pointMentionsAtThe.map((v) => ({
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
      }
    }
    // Read every answer of the copy from the start (LB | Review Table Reading Start)
    const readEveryAnswerOf = op("callables", "callables_call_automation", {
      automationId: "6b11582775f0d76534d0b99d",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: saveTheCopy.insertedIds[0],
        kind: "duplicate",
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Callable
    return {
      success: true,
      table: {
        id: saveTheCopy.insertedIds[0],
        name: whatTheCopyHolds.result.name,
        ownerId: whatTheCopyHolds.result.table.ownerId,
        status: "active",
        rowCount: whatTheCopyHolds.result.nRows,
        sources: whatTheCopyHolds.result.table.sources,
      },
      reading: readEveryAnswerOf.reading,
    };
  },
);
