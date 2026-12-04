import { automation, callable, op, RUN, TRIGGER, and, each, eq, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Add Columns",
    description: "Review Tables: adds one or several columns after the last one (legal-review-column.add, add-several): owner, Edit and Legal Admins; a prompt each; a blank name is made from the prompt; names unique in the table; at most 100 columns, previews counted (TOO_MANY); pick lists get option keys and the 12 colours in turn; mentions only of this table's columns; live event. The reading of the new columns is started by LB | Review Table Reading Start 6b11582775f0d76534d0b99d: a new-column reading of every row for full columns, a preview reading of the first 5 rows in position order for preview columns.",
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
          columns: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
              properties: {
                name: {
                  type: "string",
                },
                prompt: {
                  type: "string",
                },
                answerType: {
                  type: "string",
                },
                options: {
                  type: "array",
                  items: {
                    type: "object",
                    additionalProperties: true,
                  },
                },
                preview: {
                  type: "boolean",
                },
                mentionedColumns: {
                  type: "array",
                  items: {
                    type: "string",
                  },
                },
                madeBy: {
                  type: "string",
                },
                fromTemplateId: {
                  type: "string",
                },
              },
            },
          },
          previewRowIds: {
            type: "array",
            items: {
              type: "string",
            },
            title: "the rows a preview reads: the first 5 in the order the person sees (legal-review-table.r.preview-reads-the-first-5-in-the-current-order); left out = the first 5 by position",
          },
          templateIds: {
            type: "array",
            items: {
              type: "string",
            },
            title: "the templates these columns come from (legal-review-column.add-from-templates): added to the table's templatesUsed",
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
      fields: [
        "id",
        "properties.name",
        "properties.position",
        "properties.deleted",
        "properties.mentionedColumns",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Check the new columns
    const checkTheNewColumns = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          records: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          templatesUsed: {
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
          columns: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          templateIds: {
            type: "array",
            items: {
              type: "string",
            },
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
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- columns: names, options and the shape the browser reads (ReviewColumn) ----\nList COLOURS = ['grey', 'blue', 'green', 'amber', 'red', 'purple', 'teal', 'sky', 'rose', 'olive', 'brown', 'slate']\nList TYPES = ['free-text', 'pick-one', 'pick-many', 'yes-no', 'date', 'number', 'currency']\n// names compare without capitals, without spaces at either end and with doubled spaces inside taken as one\ndef normName = { Object n -> str(n).toLowerCase().replaceAll(/\\s+/, ' ') }\nList QUESTION_WORDS = ['what', 'which', 'who', 'whom', 'whose', 'when', 'where', 'why', 'how', 'is', 'are', 'was', 'were', 'does', 'do', 'did', 'can', 'could', 'should', 'would', 'will',\n  'the', 'a', 'an', 'of', 'in', 'on', 'for', 'to', 'and', 'or', 'this', 'that', 'there', 'any', 'it', 'its', 'be', 'has', 'have', 'had', 'by', 'with', 'under', 'agreement', 'document', 'contract', 'not', 'no']\n// r.a-blank-name-is-made-from-the-prompt: up to three words with the question words left out, or Untitled column\ndef nameFromPrompt = { String prompt ->\n  List w = prompt.replaceAll(/@\\S+/, ' ').replaceAll(/[^A-Za-z0-9\\- ]/, ' ').split(/\\s+/).findAll { it && !(it.toLowerCase() in QUESTION_WORDS) }\n  if (!w) return 'Untitled column'\n  String n = w.take(3).join(' ')\n  return n.substring(0, 1).toUpperCase() + n.substring(1)\n}\n// options of a pick list: each has a key (never changes), a label and one of the 12 colours, in turn\ndef cleanOptions = { Object raw, List keep ->\n  List out = []; Set labels = [] as Set; Set keys = (keep ?: []).collect { str(asMap(it).key) } as Set\n  int n = 0\n  for (Object o in asList(raw)) {\n    Map m = asMap(o); String label = str(m.label)\n    if (!label || labels.contains(label.toLowerCase())) continue // an option typed a second time is ignored\n    labels << label.toLowerCase()\n    String key = str(m.key)\n    if (!key) { int i = 1; while (keys.contains('o' + i)) i++; key = 'o' + i }\n    keys << key\n    String colour = str(m.colour) in COLOURS ? str(m.colour) : COLOURS[n % 12]\n    out << [key: key, label: label, colour: colour]; n++\n  }\n  out\n}\ndef colOut = { Map c -> [id: str(c.id), name: str(c.name), prompt: c.prompt == null ? '' : c.prompt.toString(), answerType: str(c.answerType) ?: 'free-text', options: asList(c.options),\n  position: c.position instanceof Number ? c.position : numOr(c.position, 0L), preview: isOn(c.preview), mentionedColumns: idsIn(c.mentionedColumns), madeBy: str(c.madeBy) ?: 'person',\n  fromTemplateId: str(c.fromTemplateId) ?: null].findAll { k, x -> x != null } }\n// c.may-mention: no column may mention itself or a column that mentions it, directly or through others\ndef mentionLoop = { String selfId, List mentions, Map byId ->\n  Set seen = [] as Set; List todo = new ArrayList(mentions)\n  while (todo) { String c = todo.remove(0); if (c == selfId) return true; if (seen.contains(c)) continue; seen << c; todo.addAll(idsIn(asMap(byId[c]).mentionedColumns)) }\n  return false\n}\n// ---- end of columns part ----\n\n// ---- LB | Review Table Add Columns (legal-review-column.add, add-several) ----\nif (who) return who\nif (readOnly) return fail('NOT_ALLOWED', 'This table is archived, so nothing in it changes.')\nif (!mayChange) return fail('NOT_ALLOWED', 'Only the owner, Edit people and Legal Admins add columns.')\nList asked = asList(v('columns')).collect { asMap(it) }\nif (!asked) return fail('BAD_INPUT', 'Add at least one column.')\nList have = recsOf(v('cols')).findAll { !isOn(it.deleted) }\n// r.at-100-columns-it-is-refused (columns still in preview counted with the rest)\nif (have.size() + asked.size() > 100) return fail('TOO_MANY', 'A table can have up to 100 columns. Remove one first.')\nMap byId = have.collectEntries { [(it.id): it] }\nSet names = have.collect { normName(it.name) } as Set\nlong pos = (have.collect { numOr(it.position, 0L) }.max() ?: -1L) + 1L\nList records = []\nfor (Map c in asked) {\n  int at = records.size()\n  String prompt = c.prompt == null ? '' : c.prompt.toString().trim()\n  if (!prompt) return fail('BAD_INPUT', 'A column needs a prompt.')\n  String name = str(c.name).replaceAll(/\\s+/, ' ') ?: nameFromPrompt(prompt)\n  if (names.contains(normName(name))) return fail('CONFLICT', name + ' is already a column in this table. Give this one another name.')\n  names << normName(name)\n  String type = str(c.answerType) ?: 'free-text'\n  if (!(type in TYPES)) return fail('BAD_INPUT', 'That answer type is not one of the seven.')\n  List opts = type in ['pick-one', 'pick-many'] ? cleanOptions(c.options, []) : []\n  if (type in ['pick-one', 'pick-many'] && !opts) return fail('BAD_INPUT', 'Add at least one option for a pick list.')\n  List mentions = idsIn(c.mentionedColumns)\n  // a column of the same call is named '#n' (its place in the call), never itself (contract.ts addColumns)\n  if (mentions.any { String m -> !byId.containsKey(m) && !(m ==~ /#\\d+/ && (m.substring(1) as int) < asked.size() && (m.substring(1) as int) != at) }) return fail('BAD_INPUT', 'A column can only use columns of this table.')\n  Map r = [tableId: str(table.id), name: name, prompt: prompt, answerType: type, options: opts, position: pos++, preview: isOn(c.preview),\n           mentionedColumns: mentions, madeBy: str(c.madeBy) == 'clavia' ? 'clavia' : 'person', deleted: false, updatedAt: now]\n  if (str(c.fromTemplateId)) r.fromTemplateId = str(c.fromTemplateId)\n  records << r\n}\n// c.may-mention: no loop among the call's own columns (an existing column never names a new one)\nMap calls = [:]\nrecords.eachWithIndex { Map r, int i -> calls[i] = idsIn(r.mentionedColumns).findAll { it ==~ /#\\d+/ }.collect { it.substring(1) as int } }\nfor (int i = 0; i < records.size(); i++) {\n  Set seen = [] as Set; List todo = new ArrayList(calls[i])\n  while (todo) { int k = todo.remove(0); if (k == i) return fail('BAD_INPUT', 'A column can not use itself, or a column that uses it.'); if (seen.contains(k)) continue; seen << k; todo.addAll(calls[k] ?: []) }\n}\n// f.templatesUsed: the templates that fed columns, kept once each\nList templatesUsed = (idsIn(table.templatesUsed) + idsIn(v('templateIds')) + asked.collect { str(it.fromTemplateId) }.findAll { it }).unique().take(500)\nreturn [ok: true, records: records, templatesUsed: templatesUsed]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        columns: t.columns.map((v) => v),
        cols: readTheColumns.objects.map((v) => v),
        templateIds: t.templateIds.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(checkTheNewColumns.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: checkTheNewColumns.result.reason,
        message: checkTheNewColumns.result.message,
      };
    }
    // Save the columns
    const saveTheColumns = op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
      useRawPayload: true,
      rawPayload: checkTheNewColumns.result.records,
      object_type: "legal_review_column",
      skipIfBlank: false,
      skipUpdate: false,
      skipSchemaValidation: false,
    }, { disableLogging: false });
    // The columns as the browser reads them
    const theColumnsAsThe = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          columns: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          ids: {
            type: "array",
            items: {
              type: "string",
            },
          },
          fixes: {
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
          v_ids: {
            type: "array",
            items: {
              type: "string",
            },
          },
          v_records: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// the columns made, with their ids, as the browser reads them; a '#n' of the call names the n-th column made\nList ids = (v_ids instanceof Collection ? v_ids : []).collect { it.toString() }\nList recs = (v_records instanceof Collection ? v_records : []) as List\ndef refOf = { String x -> int k = x.substring(1) as int; k < ids.size() ? ids[k] : '' }\nList cols = []\nList fixes = []\nrecs.eachWithIndex { Object r, int i ->\n  Map m = (Map) r\n  String id = i < ids.size() ? ids[i] : ''\n  String was = m.prompt == null ? '' : m.prompt.toString()\n  String prompt = was.replaceAll(/@\\{#(\\d+)\\}/) { all, n -> String x = refOf('#' + n); x ? '@{' + x + '}' : '' }\n  List before = (m.mentionedColumns ?: []).collect { it.toString() }\n  List men = before.collect { it ==~ /#\\d+/ ? refOf(it) : it }.findAll { it }.unique()\n  if (id && (prompt != was || men != before)) fixes << [id: id, updateFields: [[fieldName: 'properties.prompt', actionType: 'SET', setValue: prompt], [fieldName: 'properties.mentionedColumns', actionType: 'SET', setValue: men]]]\n  cols << [id: id, name: m.name, prompt: prompt, answerType: m.answerType, options: m.options ?: [], position: m.position,\n    preview: m.preview == true, mentionedColumns: men, madeBy: m.madeBy] + (m.fromTemplateId ? [fromTemplateId: m.fromTemplateId] : [:])\n}\nresult = [columns: cols, ids: ids, fixes: fixes]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        v_ids: saveTheColumns.insertedIds.map((v) => v),
        v_records: checkTheNewColumns.result.records.map((v) => v),
      },
    }, { disableLogging: false });
    // Mentions of the call's own columns, now with their ids
    for (const mentionsOfTheCall of each(theColumnsAsThe.result.fixes, {
      repeatMode: "BATCH",
      captureIterations: true,
      batchSize: 200,
    })) {
      // Storage by UnifyApps
      op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
        object_type: "legal_review_column",
        skipIfBlank: false,
        skipSchemaValidation: true,
        updates: mentionsOfTheCall.map((v) => ({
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
      }, { disableLogging: false });
    }
    // Last updated, and the templates that fed columns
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
            {
              fieldName: "properties.templatesUsed",
              actionType: "SET",
              setValue: checkTheNewColumns.result.templatesUsed,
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
        cols: theColumnsAsThe.result.ids.map((v) => v),
        kind: "columns",
      },
    }, { onError: "CONTINUE", disableLogging: false });
    // Which new columns read every row, which preview only the first 5 (legal-review-column.preview)
    const whichNewColumnsRead = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          full: {
            type: "array",
            items: {
              type: "string",
            },
          },
          preview: {
            type: "array",
            items: {
              type: "string",
            },
          },
          nFull: {
            type: "number",
          },
          nPreview: {
            type: "number",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          cols: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      compile_static: false,
      code: "def cols = binding.hasVariable('cols') && binding.getVariable('cols') instanceof List ? binding.getVariable('cols') : []\nList full = []\nList preview = []\ncols.each { c -> if (!(c instanceof Map) || !c.id) return; boolean p = c.preview == true || c.preview?.toString() == 'true'; (p ? preview : full) << c.id.toString() }\nreturn [full: full, preview: preview, nFull: full.size(), nPreview: preview.size()]\n",
      captureStdOutput: false,
      parameters: {
        cols: theColumnsAsThe.result.columns.map((v) => v),
      },
    }, { disableLogging: false });
    // The first 5 rows in position order (what a preview reads)
    const theFirst5Rows = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
        ne("properties_deleted", true),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_row",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_position",
          order: "ASC",
        },
      ],
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 5,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // The rows a preview reads: the caller's first 5 in its order, else the first 5 by position
    const theRowsAPreview = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          rowIds: {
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
          asked: {
            type: "array",
            items: {
              type: "string",
            },
          },
          cols: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          first: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "def asList = { Object x -> (x instanceof Collection) ? (x as List) : [] }\nObject fromCols = asList(binding.hasVariable('cols') ? cols : null).collect { (it instanceof Map) ? it.previewRowIds : null }.find { it instanceof Collection && !it.isEmpty() }\nList wanted = asList((binding.hasVariable('asked') && asked instanceof Collection && !asked.isEmpty()) ? asked : fromCols).collect { it == null ? '' : it.toString().trim() }.findAll { it && !(it in ['null', 'undefined']) }.unique().take(5)\nList firstIds = asList(binding.hasVariable('first') ? first : null).collect { (it instanceof Map) ? (it.id ?: '').toString() : '' }.findAll { it }\nresult = [rowIds: wanted ?: firstIds]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        asked: t.previewRowIds.map((v) => v),
        cols: t.columns.map((v) => v),
        first: theFirst5Rows.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Only full columns
    if (and(
      ne(whichNewColumnsRead.result.nFull, 0),
      eq(whichNewColumnsRead.result.nPreview, 0),
    )) {
      // Read the full columns for every row (LB | Review Table Reading Start)
      const readTheFullColumns = op("callables", "callables_call_automation", {
        automationId: "6b11582775f0d76534d0b99d",
        inheritParentRuntimeConnections: false,
        synchronous: true,
        version: "-1",
        parameters: {
          tableId: t.tableId,
          kind: "new-column",
          columnIds: whichNewColumnsRead.result.full.map((v) => v),
        },
        executeOnSameVM: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // Callable
      return {
        success: true,
        columns: theColumnsAsThe.result.columns.map((v) => v),
        reading: readTheFullColumns.reading,
      };
    }
    // Only preview columns
    if (and(
      eq(whichNewColumnsRead.result.nFull, 0),
      ne(whichNewColumnsRead.result.nPreview, 0),
    )) {
      // Preview the preview columns on the first 5 rows (LB | Review Table Reading Start)
      const previewThePreviewColumns = op("callables", "callables_call_automation", {
        automationId: "6b11582775f0d76534d0b99d",
        inheritParentRuntimeConnections: false,
        synchronous: true,
        version: "-1",
        parameters: {
          tableId: t.tableId,
          kind: "preview",
          columnIds: whichNewColumnsRead.result.preview.map((v) => v),
          rowIds: theRowsAPreview.result.rowIds.map((v) => v),
        },
        executeOnSameVM: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // Callable
      return {
        success: true,
        columns: theColumnsAsThe.result.columns.map((v) => v),
        reading: previewThePreviewColumns.reading,
      };
    }
    // Both: the full reading is the one shown
    if (and(
      ne(whichNewColumnsRead.result.nFull, 0),
      ne(whichNewColumnsRead.result.nPreview, 0),
    )) {
      // Read the full columns for every row (LB | Review Table Reading Start)
      const readTheFullColumns2 = op("callables", "callables_call_automation", {
        automationId: "6b11582775f0d76534d0b99d",
        inheritParentRuntimeConnections: false,
        synchronous: true,
        version: "-1",
        parameters: {
          tableId: t.tableId,
          kind: "new-column",
          columnIds: whichNewColumnsRead.result.full.map((v) => v),
        },
        executeOnSameVM: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // Preview the preview columns on the first 5 rows (LB | Review Table Reading Start)
      op("callables", "callables_call_automation", {
        automationId: "6b11582775f0d76534d0b99d",
        inheritParentRuntimeConnections: false,
        synchronous: true,
        version: "-1",
        parameters: {
          tableId: t.tableId,
          kind: "preview",
          columnIds: whichNewColumnsRead.result.preview.map((v) => v),
          rowIds: theRowsAPreview.result.rowIds.map((v) => v),
        },
        executeOnSameVM: false,
      }, { onError: "CONTINUE", disableLogging: false });
      // Callable
      return {
        success: true,
        columns: theColumnsAsThe.result.columns.map((v) => v),
        reading: readTheFullColumns2.reading,
      };
    }
    // Callable
    return {
      success: true,
      columns: theColumnsAsThe.result.columns.map((v) => v),
    };
  },
);
