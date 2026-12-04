import { automation, callable, op, RUN, TRIGGER, and, eq, isIn } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Create",
    description: "Review Tables: makes a new table (legal-review-table.r.a-new-table-is-active-and-there-is-no-draft, the start-from-* actions): Legal people only; owned by the caller, Active, restricted, shared with nobody; name 1-100 characters; sources as the ways in; chatId kept; a template's columns first (it must be the caller's, shared with all Legal, or the caller a Legal Admin), then the given columns (at most 100, unique names, the seven answer types). Answers the table and its columns as the browser reads them. No reading starts: a new table has no documents.",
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
          name: {
            type: "string",
          },
          sources: {
            type: "array",
            items: {
              type: "string",
            },
          },
          chatId: {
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
                madeBy: {
                  type: "string",
                },
              },
            },
          },
          templateId: {
            type: "string",
          },
        },
        required: [],
      },
    }),
  },
  (t) => {
    let saveTheColumns;

    // Who is asking: a Legal person (LB | Review Table Access, legalOnly)
    const whoIsAskingA = op("callables", "callables_call_automation", {
      automationId: "6b1136de28436a28f766d612",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: "-",
        legalOnly: true,
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Which templates the call names: templateId, and the fromTemplateId of each column picked from a template
    const whichTemplatesTheCall = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          templateId: {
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
      },
      code: "// the templates a start names (legal-review-table.start-from-a-template.r.fields-of-several-templates); '-' when none\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\nObject cs = v('columns')\nList cols = (cs instanceof Collection) ? (cs as List) : []\nList ids = ([str(v('templateId'))] + cols.collect { (it instanceof Map) ? str(((Map) it).fromTemplateId) : '' }).findAll { it && !(it in ['null', 'undefined']) }.unique()\nresult = [ids: ids ?: ['-']]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        templateId: t.templateId,
        columns: t.columns.map((v) => v),
      },
    }, { disableLogging: false });
    // Read the templates
    const readTheTemplates = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        isIn("id", whichTemplatesTheCall.result.ids),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_template",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 100,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    }, { disableLogging: false });
    // Check the new table
    const checkTheNewTable = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          records: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          hasColumns: {
            type: "boolean",
          },
          myId: {
            type: "string",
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
          name: {
            type: "string",
          },
          sources: {
            type: "array",
            items: {
              type: "string",
            },
          },
          chatId: {
            type: "string",
          },
          columns: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          templateId: {
            type: "string",
          },
          templates: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- columns: names, options and the shape the browser reads (ReviewColumn) ----\nList COLOURS = ['grey', 'blue', 'green', 'amber', 'red', 'purple', 'teal', 'sky', 'rose', 'olive', 'brown', 'slate']\nList TYPES = ['free-text', 'pick-one', 'pick-many', 'yes-no', 'date', 'number', 'currency']\n// names compare without capitals, without spaces at either end and with doubled spaces inside taken as one\ndef normName = { Object n -> str(n).toLowerCase().replaceAll(/\\s+/, ' ') }\nList QUESTION_WORDS = ['what', 'which', 'who', 'whom', 'whose', 'when', 'where', 'why', 'how', 'is', 'are', 'was', 'were', 'does', 'do', 'did', 'can', 'could', 'should', 'would', 'will',\n  'the', 'a', 'an', 'of', 'in', 'on', 'for', 'to', 'and', 'or', 'this', 'that', 'there', 'any', 'it', 'its', 'be', 'has', 'have', 'had', 'by', 'with', 'under', 'agreement', 'document', 'contract', 'not', 'no']\n// r.a-blank-name-is-made-from-the-prompt: up to three words with the question words left out, or Untitled column\ndef nameFromPrompt = { String prompt ->\n  List w = prompt.replaceAll(/@\\S+/, ' ').replaceAll(/[^A-Za-z0-9\\- ]/, ' ').split(/\\s+/).findAll { it && !(it.toLowerCase() in QUESTION_WORDS) }\n  if (!w) return 'Untitled column'\n  String n = w.take(3).join(' ')\n  return n.substring(0, 1).toUpperCase() + n.substring(1)\n}\n// options of a pick list: each has a key (never changes), a label and one of the 12 colours, in turn\ndef cleanOptions = { Object raw, List keep ->\n  List out = []; Set labels = [] as Set; Set keys = (keep ?: []).collect { str(asMap(it).key) } as Set\n  int n = 0\n  for (Object o in asList(raw)) {\n    Map m = asMap(o); String label = str(m.label)\n    if (!label || labels.contains(label.toLowerCase())) continue // an option typed a second time is ignored\n    labels << label.toLowerCase()\n    String key = str(m.key)\n    if (!key) { int i = 1; while (keys.contains('o' + i)) i++; key = 'o' + i }\n    keys << key\n    String colour = str(m.colour) in COLOURS ? str(m.colour) : COLOURS[n % 12]\n    out << [key: key, label: label, colour: colour]; n++\n  }\n  out\n}\ndef colOut = { Map c -> [id: str(c.id), name: str(c.name), prompt: c.prompt == null ? '' : c.prompt.toString(), answerType: str(c.answerType) ?: 'free-text', options: asList(c.options),\n  position: c.position instanceof Number ? c.position : numOr(c.position, 0L), preview: isOn(c.preview), mentionedColumns: idsIn(c.mentionedColumns), madeBy: str(c.madeBy) ?: 'person',\n  fromTemplateId: str(c.fromTemplateId) ?: null].findAll { k, x -> x != null } }\n// c.may-mention: no column may mention itself or a column that mentions it, directly or through others\ndef mentionLoop = { String selfId, List mentions, Map byId ->\n  Set seen = [] as Set; List todo = new ArrayList(mentions)\n  while (todo) { String c = todo.remove(0); if (c == selfId) return true; if (seen.contains(c)) continue; seen << c; todo.addAll(idsIn(asMap(byId[c]).mentionedColumns)) }\n  return false\n}\n// ---- end of columns part ----\n\n// ---- LB | Review Table Create (legal-review-table.r.a-new-table-is-active-and-there-is-no-draft, r.table-name-100-characters-empty-name,\n// start-from-a-question.r.the-table-is-made-from-what-is-kept, start-from-a-template.r.start-template-templates-columns-added-first) ----\n// Legal people only (legal-review-table.r.for-the-legal-team-only): LB | Review Table Access answers it with legalOnly\nString uid = ''\nboolean admin = false\nif (!isOn(gate.success)) return fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check who you are.')\nuid = str(gate.myId); admin = isOn(gate.isLegalAdmin)\nif (!uid) return fail('NOT_ALLOWED', 'Sign in to use Review Tables.')\nString name = v('name') == null ? '' : v('name').toString().trim().replaceAll(/\\s+/, ' ')\nif (!name) return fail('BAD_INPUT', 'Give the table a name.')\nif (name.length() > 100) return fail('BAD_INPUT', 'A table name is at most 100 characters.')\n// the ways in (kind.legal-review-source), as the list's words or as keys\nMap WAYS = [uploaded: 'upload', upload: 'upload', computer: 'upload', repository: 'repository', sharepoint: 'sharepoint', 'google drive': 'google-drive',\n            'google-drive': 'google-drive', googledrive: 'google-drive', onedrive: 'onedrive', dropbox: 'dropbox']\nList sources = []\nfor (Object s in asList(v('sources'))) {\n  String k = WAYS[str(s).toLowerCase()]\n  if (!k) return fail('BAD_INPUT', str(s) + ' is not a way documents come into a table.')\n  if (!(k in sources)) sources << k\n}\n// the template's columns come first, then the request's own (start-from-a-template.r.start-template-templates-columns-added-first)\nString tplId = str(v('templateId'))\nList asked = []\nList used = []\nMap tpls = recsOf(v('templates')).collectEntries { [(it.id): it] }\n// a template the caller may use: their own, one made available to all Legal, or any for a Legal Admin\n// (legal-review-template.r.which-templates-a-person-sees)\ndef tplRefusal = { String id ->\n  Map tpl = tpls[id]\n  if (tpl == null) return fail('NOT_FOUND', 'That template no longer exists.')\n  if (str(tpl.ownerId) != uid && !isOn(tpl.allLegal) && !admin) return fail('NOT_ALLOWED', 'That template is not shared with you.')\n  return null\n}\nif (tplId) {\n  Map no = tplRefusal(tplId)\n  if (no) return no\n  asList(tpls[tplId].columns).each { Object c -> asked << (asMap(c) + [fromTemplateId: tplId, madeBy: 'person']) }\n  used << tplId\n}\n// fields picked one by one, from one or more templates (legal-review-table.start-from-a-template.r.the-picked-fields-become-a-chip,\n// .r.fields-of-several-templates): a column naming fromTemplateId is that template's field of the same name, as the\n// template keeps it, so the browser cannot change what a template asks\nfor (Map c in asList(v('columns')).collect { asMap(it) }) {\n  String from = str(c.fromTemplateId)\n  if (!from) { asked << c; continue }\n  Map no = tplRefusal(from)\n  if (no) return no\n  Map field = asList(tpls[from].columns).collect { asMap(it) }.find { normName(it.name) == normName(c.name) }\n  if (field == null) return fail('NOT_FOUND', str(c.name) + ' is no longer in the template ' + str(tpls[from].name) + '.')\n  asked << (field + [fromTemplateId: from, madeBy: 'person'])\n  if (!(from in used)) used << from\n}\nif (asked.size() > 100) return fail('TOO_MANY', 'A table can have up to 100 columns.')\nSet names = [] as Set\nlong pos = 0\nList records = []\nfor (Map c in asked) {\n  String prompt = c.prompt == null ? '' : c.prompt.toString().trim()\n  if (!prompt) return fail('BAD_INPUT', 'A column needs a prompt.')\n  String cname = str(c.name).replaceAll(/\\s+/, ' ') ?: nameFromPrompt(prompt)\n  if (names.contains(normName(cname))) return fail('CONFLICT', cname + ' is in the table twice. Give one of them another name.')\n  names << normName(cname)\n  String type = str(c.answerType) ?: 'free-text'\n  if (!(type in TYPES)) return fail('BAD_INPUT', 'That answer type is not one of the seven.')\n  List opts = type in ['pick-one', 'pick-many'] ? cleanOptions(c.options, []) : []\n  if (type in ['pick-one', 'pick-many'] && !opts) return fail('BAD_INPUT', 'Add at least one option for a pick list.')\n  // mentions name columns of this table by id, which a new table does not have yet: none are kept\n  Map r = [name: cname, prompt: prompt, answerType: type, options: opts, position: pos++, preview: false, mentionedColumns: [],\n           madeBy: str(c.madeBy) == 'clavia' ? 'clavia' : 'person', deleted: false, updatedAt: now]\n  if (str(c.fromTemplateId)) r.fromTemplateId = str(c.fromTemplateId)\n  records << r\n}\n// Active, restricted, shared with nobody, owned by the person who asked (legal-review-table.r.the-person-who-asked-owns-it)\nMap tb = [name: name, ownerId: uid, status: 'active', people: [], generalAccess: 'restricted', templatesUsed: used, sources: sources,\n          createdOn: now, lastUpdated: now, rowCount: 0, nextPosition: 0]\nif (str(v('chatId'))) tb.chatId = str(v('chatId'))\nreturn [ok: true, table: tb, records: records, hasColumns: !records.isEmpty(), myId: uid, tableList: [tb]]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoIsAskingA,
        callerId: RUN.userId,
        name: t.name,
        sources: t.sources.map((v) => v),
        chatId: t.chatId,
        columns: t.columns.map((v) => v),
        templateId: t.templateId,
        templates: readTheTemplates.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(checkTheNewTable.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: checkTheNewTable.result.reason,
        message: checkTheNewTable.result.message,
      };
    }
    // Save the table
    const saveTheTable = op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
      useRawPayload: true,
      rawPayload: checkTheNewTable.result.tableList,
      object_type: "legal_review_table",
      skipIfBlank: false,
      skipUpdate: false,
      skipSchemaValidation: false,
    }, { disableLogging: false });
    // The table id on each column
    const theTableIdOn = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          n: {
            type: "number",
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
          v_records: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// put the new table's id on each record\nString tid = v_tableId == null ? '' : v_tableId.toString()\nList out = ((v_records instanceof Collection) ? v_records : []).collect { Object r -> ((Map) r) + [tableId: tid] }\nresult = [records: out, n: out.size()]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        v_tableId: saveTheTable.insertedIds[0],
        v_records: checkTheNewTable.result.records.map((v) => v),
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(checkTheNewTable.result.hasColumns, true),
    )) {
      // Save the columns
      saveTheColumns = op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
        useRawPayload: true,
        rawPayload: theTableIdOn.result.records,
        object_type: "legal_review_column",
        skipIfBlank: false,
        skipUpdate: false,
        skipSchemaValidation: false,
      }, { disableLogging: false });
    }
    // The table as the browser reads it
    const theTableAsThe = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          table: {
            type: "object",
            additionalProperties: true,
          },
          columns: {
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
          v_id: {
            type: "string",
          },
          v_table: {
            type: "object",
            additionalProperties: true,
          },
          v_colIds: {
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
      code: "// the new table and its columns, as the browser reads them (ReviewTableMeta, ReviewColumn)\ndef l = { Object x -> (x instanceof Collection) ? (x as List) : [] }\ndef m = { Object x -> (x instanceof Map) ? (Map) x : [:] }\nString id = v_id == null ? '' : v_id.toString()\nMap tb = m(v_table)\nList ids = l((binding.hasVariable('v_colIds') ? binding.getVariable('v_colIds') : null)).collect { it.toString() }\nList cols = []\nl(v_records).eachWithIndex { Object r, int i -> Map c = m(r); cols << [id: i < ids.size() ? ids[i] : '', name: c.name, prompt: c.prompt, answerType: c.answerType, options: c.options ?: [],\n  position: c.position, preview: c.preview == true, mentionedColumns: c.mentionedColumns ?: [], madeBy: c.madeBy] + (c.fromTemplateId ? [fromTemplateId: c.fromTemplateId] : [:]) }\nMap table = [id: id, name: tb.name, ownerId: tb.ownerId, status: tb.status, generalAccess: tb.generalAccess, people: [], sources: l(tb.sources),\n             templatesUsed: l(tb.templatesUsed), lastUpdated: tb.lastUpdated, createdOn: tb.createdOn, rowCount: tb.rowCount ?: 0, myRole: 'owner', myId: tb.ownerId] + (tb.chatId ? [chatId: tb.chatId] : [:])\nresult = [table: table, columns: cols]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        v_id: saveTheTable.insertedIds[0],
        v_table: checkTheNewTable.result.table,
        v_colIds: saveTheColumns.insertedIds.map((v) => v),
        v_records: checkTheNewTable.result.records.map((v) => v),
      },
    }, { disableLogging: false });
    // Callable
    return {
      success: true,
      table: theTableAsThe.result.table,
      columns: theTableAsThe.result.columns.map((v) => v),
    };
  },
);
