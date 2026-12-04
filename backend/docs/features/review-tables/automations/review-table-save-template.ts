import { automation, callable, op, RUN, TRIGGER, and, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Save Template",
    description: "Review Tables: Save > Save as template (legal-review-template.create): keeps the table's columns, in its order, as a template owned by the caller; Available to all Legal only for a Legal Admin; the same save sent again within 15 s answers the first template (one press makes one template). op take-back: the Undo of the save, by its owner within the Undo time, deletes it. Owner, Edit and Legal Admins of the table.",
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
          template: {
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
          op: {
            type: "string",
            title: "save (default) or take-back",
          },
          name: {
            type: "string",
          },
          allLegal: {
            type: "boolean",
          },
          templateId: {
            type: "string",
            title: "take-back: the template saved",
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
    // Read the columns
    const readTheColumns = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
    // Templates of this name (one press makes one template)
    const templatesOfThisName = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_name", `=IF(ISBLANK(${t.name}), "-", TRIM(${t.name}))`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_template",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      sortBy: [
        {
          field: "properties_madeOn",
          order: "DESC",
        },
      ],
      page: {
        paginateBy: "OFFSET",
        limit: 20,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    }, { disableLogging: false });
    // The template to take back
    const theTemplateToTake = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", `=IF(ISBLANK(${t.templateId}), "-", ${t.templateId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_template",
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
    // Check the save
    const checkTheSave = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          act: {
            type: "string",
          },
          again: {
            type: "boolean",
          },
          deleteId: {
            type: "string",
          },
          record: {
            type: "object",
            additionalProperties: true,
          },
          template: {
            type: "object",
            additionalProperties: true,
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
          op: {
            type: "string",
          },
          name: {
            type: "string",
          },
          allLegal: {
            type: "boolean",
          },
          templateId: {
            type: "string",
          },
          cols: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          named: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          byId: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- LB | Review Table Save Template (legal-review-template.create, Undo) ----\nif (who) return who\nString act = str(v('op')) ?: 'save'\ndef tplOut = { Map t -> [id: str(t.id), name: str(t.name), ownerId: str(t.ownerId), allLegal: isOn(t.allLegal), madeOn: numOr(t.madeOn, 0L), columns: asList(t.columns)] }\nif (act == 'take-back') {\n  // r.undo-takes-the-template-back: only the person who saved it, only within the Undo time\n  String tid = str(v('templateId'))\n  if (!tid) return fail('BAD_INPUT', 'Say which template.')\n  Map tpl = recsOf(v('byId')).find { it.id == tid }\n  if (tpl == null) return fail('NOT_FOUND', 'This template is no longer there.')\n  if (str(tpl.ownerId) != me) return fail('NOT_ALLOWED', 'Only the person who saved a template can take it back.')\n  if (numOr(tpl.madeOn, 0L) < now - 15000L) return fail('CONFLICT', 'It is too late to undo that.')\n  return [ok: true, act: 'take-back', deleteId: tid, again: false]\n}\nif (act != 'save') return fail('BAD_INPUT', 'Say save or take-back.')\nif (readOnly) return fail('NOT_ALLOWED', 'This table is archived, so nothing in it changes.')\n// r.who-saves: who may change the table's columns\nif (!mayChange) return fail('NOT_ALLOWED', 'Only the owner, Edit people and Legal Admins save a template.')\nString name = str(v('name')).replaceAll(/\\s+/, ' ')\nif (!name) return fail('BAD_INPUT', 'Give the template a name.')\nif (name.length() > 100) return fail('BAD_INPUT', 'A template name can be up to 100 characters.')\nList cols = recsOf(v('cols')).findAll { !isOn(it.deleted) }.sort { numOr(it.position, 0L) }\nif (!cols) return fail('BAD_INPUT', 'This table has no columns to save.')\nMap byId = cols.collectEntries { [(it.id): it] }\n// the table's columns in its order; a mention names its field by name (f.columns)\nList fields = cols.collect { Map c ->\n  String p = c.prompt == null ? '' : c.prompt.toString()\n  [name: str(c.name), prompt: p.replaceAll(/@\\{([^}]+)\\}/) { all, id -> byId[id] ? '@{' + str(byId[id].name) + '}' : all }, answerType: str(c.answerType) ?: 'free-text', options: asList(c.options)]\n}\n// r.the-name-and-available-to-all-legal: only a Legal Admin may share it with all Legal\nboolean allLegal = legalAdmin && isOn(v('allLegal'))\n// r.one-press-makes-one-template: the same save again within 15 s answers the template made the first time\nMap same = recsOf(v('named')).find { str(it.ownerId) == me && str(it.name) == name && numOr(it.madeOn, 0L) >= now - 15000L &&\n  asList(it.columns).collect { str(asMap(it).name) } == fields.collect { it.name } }\nif (same) return [ok: true, act: 'save', again: true, template: tplOut(same)]\nMap made = [name: name, ownerId: me, allLegal: allLegal, columns: fields, madeOn: now]\nreturn [ok: true, act: 'save', again: false, record: made, template: made]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        op: t.op,
        name: t.name,
        allLegal: t.allLegal,
        templateId: t.templateId,
        cols: readTheColumns.objects.map((v) => v),
        named: templatesOfThisName.objects.map((v) => v),
        byId: theTemplateToTake.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(checkTheSave.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: checkTheSave.result.reason,
        message: checkTheSave.result.message,
      };
    }
    // Undo: take the template back
    if (and(
      eq(checkTheSave.result.act, "take-back"),
    )) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
        triggerInputCondition: and(
          eq("id", checkTheSave.result.deleteId),
        ),
        writeThroughSessionVariables: false,
        object_type: "legal_review_template",
        numberOfRecordsToDelete: "MULTIPLE",
        page: {
          limit: 1,
          offset: 0,
        },
      }, { disableLogging: false });
      // Callable
      return {
        success: true,
      };
    }
    // The same save again: the template made the first time
    if (and(
      eq(checkTheSave.result.again, true),
    )) {
      // Callable
      return {
        success: true,
        template: checkTheSave.result.template,
      };
    }
    // Save the template
    const saveTheTemplate = op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
      useRawPayload: true,
      writeThroughSessionVariables: false,
      rawPayload: checkTheSave.result.record,
      object_type: "legal_review_template",
      skipIfBlank: false,
      inlineRefresh: false,
      skipSchemaValidation: false,
      useUuid: false,
      batching: false,
    }, { disableLogging: false });
    // Callable
    return {
      success: true,
      template: {
        id: saveTheTemplate.id,
        name: checkTheSave.result.template.name,
        ownerId: checkTheSave.result.template.ownerId,
        allLegal: checkTheSave.result.template.allLegal,
        madeOn: checkTheSave.result.template.madeOn,
        columns: checkTheSave.result.template.columns,
      },
    };
  },
);
