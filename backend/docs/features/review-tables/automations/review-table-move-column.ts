import { automation, callable, op, RUN, TRIGGER, and, each, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Move Column",
    description: "Review Tables: moves a column to a new place (legal-review-column.move): owner, Edit and Legal Admins; the order is the same for everyone, so the other columns shift and positions become 0..n-1; a reading still running goes on. Live event.",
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
          columns: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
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
          columnId: {
            type: "string",
          },
          toIndex: {
            type: "number",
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
    // Work out the new order
    const workOutTheNew = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          colUpserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          any: {
            type: "boolean",
          },
          columns: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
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
          columnId: {
            type: "string",
          },
          toIndex: {
            type: "number",
          },
          cols: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- columns: names, options and the shape the browser reads (ReviewColumn) ----\nList COLOURS = ['grey', 'blue', 'green', 'amber', 'red', 'purple', 'teal', 'sky', 'rose', 'olive', 'brown', 'slate']\nList TYPES = ['free-text', 'pick-one', 'pick-many', 'yes-no', 'date', 'number', 'currency']\n// names compare without capitals, without spaces at either end and with doubled spaces inside taken as one\ndef normName = { Object n -> str(n).toLowerCase().replaceAll(/\\s+/, ' ') }\nList QUESTION_WORDS = ['what', 'which', 'who', 'whom', 'whose', 'when', 'where', 'why', 'how', 'is', 'are', 'was', 'were', 'does', 'do', 'did', 'can', 'could', 'should', 'would', 'will',\n  'the', 'a', 'an', 'of', 'in', 'on', 'for', 'to', 'and', 'or', 'this', 'that', 'there', 'any', 'it', 'its', 'be', 'has', 'have', 'had', 'by', 'with', 'under', 'agreement', 'document', 'contract', 'not', 'no']\n// r.a-blank-name-is-made-from-the-prompt: up to three words with the question words left out, or Untitled column\ndef nameFromPrompt = { String prompt ->\n  List w = prompt.replaceAll(/@\\S+/, ' ').replaceAll(/[^A-Za-z0-9\\- ]/, ' ').split(/\\s+/).findAll { it && !(it.toLowerCase() in QUESTION_WORDS) }\n  if (!w) return 'Untitled column'\n  String n = w.take(3).join(' ')\n  return n.substring(0, 1).toUpperCase() + n.substring(1)\n}\n// options of a pick list: each has a key (never changes), a label and one of the 12 colours, in turn\ndef cleanOptions = { Object raw, List keep ->\n  List out = []; Set labels = [] as Set; Set keys = (keep ?: []).collect { str(asMap(it).key) } as Set\n  int n = 0\n  for (Object o in asList(raw)) {\n    Map m = asMap(o); String label = str(m.label)\n    if (!label || labels.contains(label.toLowerCase())) continue // an option typed a second time is ignored\n    labels << label.toLowerCase()\n    String key = str(m.key)\n    if (!key) { int i = 1; while (keys.contains('o' + i)) i++; key = 'o' + i }\n    keys << key\n    String colour = str(m.colour) in COLOURS ? str(m.colour) : COLOURS[n % 12]\n    out << [key: key, label: label, colour: colour]; n++\n  }\n  out\n}\ndef colOut = { Map c -> [id: str(c.id), name: str(c.name), prompt: c.prompt == null ? '' : c.prompt.toString(), answerType: str(c.answerType) ?: 'free-text', options: asList(c.options),\n  position: c.position instanceof Number ? c.position : numOr(c.position, 0L), preview: isOn(c.preview), mentionedColumns: idsIn(c.mentionedColumns), madeBy: str(c.madeBy) ?: 'person',\n  fromTemplateId: str(c.fromTemplateId) ?: null].findAll { k, x -> x != null } }\n// c.may-mention: no column may mention itself or a column that mentions it, directly or through others\ndef mentionLoop = { String selfId, List mentions, Map byId ->\n  Set seen = [] as Set; List todo = new ArrayList(mentions)\n  while (todo) { String c = todo.remove(0); if (c == selfId) return true; if (seen.contains(c)) continue; seen << c; todo.addAll(idsIn(asMap(byId[c]).mentionedColumns)) }\n  return false\n}\n// ---- end of columns part ----\n\n// ---- LB | Review Table Move Column (legal-review-column.move) ----\nif (who) return who\nString colId = str(v('columnId'))\nList all = recsOf(v('cols')).findAll { !isOn(it.deleted) }.sort { a, b -> numOr(a.position, 0L) <=> numOr(b.position, 0L) ?: str(a.id) <=> str(b.id) }\nMap col = all.find { it.id == colId }\nif (!colId) return fail('BAD_INPUT', 'Say which column to move.')\nif (col == null) return fail('NOT_FOUND', 'This column is no longer in the table.')\nif (readOnly) return fail('NOT_ALLOWED', 'This table is archived, so nothing in it changes.')\nif (!mayChange) return fail('NOT_ALLOWED', 'Only the owner, Edit people and Legal Admins move columns.')\ndef ti = v('toIndex')\nif (!(ti instanceof Number) && !(str(ti) ==~ /^-?\\d+$/)) return fail('BAD_INPUT', 'Say where the column goes.')\nint to = Math.max(0, Math.min(all.size() - 1, (ti instanceof Number ? ((Number) ti).intValue() : Integer.parseInt(str(ti)))))\nList order = all.findAll { it.id != colId }\norder.add(to, col)\n// r.the-order-is-the-same-for-everyone: positions 0..n-1 in the new order; only the changed ones are written\nList ups = []\norder.eachWithIndex { Map c, int i -> if (numOr(c.position, -1L) != i) { ups << [id: c.id, updateFields: [setF('position', i), setF('updatedAt', now)]]; c.position = i } }\nreturn [ok: true, colUpserts: ups, any: !ups.isEmpty(), columns: order.collect { colOut(it) }, rows: [], cols: ups.collect { it.id }]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        columnId: t.columnId,
        toIndex: t.toIndex,
        cols: readTheColumns.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(workOutTheNew.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: workOutTheNew.result.reason,
        message: workOutTheNew.result.message,
      };
    }
    // Save the positions
    for (const saveThePosition of each(workOutTheNew.result.colUpserts, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_column",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: saveThePosition.map((v) => ({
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
    // Condition
    if (and(
      eq(workOutTheNew.result.any, true),
    )) {
      // Last updated
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_table",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: [
          {
            id: t.tableId,
            updateFields: [
              {
                fieldName: "properties.lastUpdated",
                actionType: "SET",
                setValue: RUN.currentTime,
              },
            ],
          },
        ],
        unsetIfNull: false,
      }, { onError: "CONTINUE", disableLogging: false });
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
          rows: [],
          cols: workOutTheNew.result.cols.map((v) => v),
          kind: "columns",
        },
      }, { onError: "CONTINUE", disableLogging: false });
    }
    // Callable
    return {
      success: true,
      columns: workOutTheNew.result.columns.map((v) => v),
    };
  },
);
