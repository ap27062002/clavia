import { automation, callable, op, RUN, TRIGGER, and, each, eq, gt, isIn } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Instruction",
    description: "Review Tables: the standing rules a table's chat saves (legal-review-instruction). act list (anyone with access), save, change, remove (owner, Edit and Legal Admins; not while archived). Numbered 1, 2, 3 in the order saved; a removed one numbers the rest again; change keeps the number, who saved it and when. A rule about who may do what, or about verifying, is not saved. Up to 100 per table. Answer Row reads them into every reading. Live event \"table\".",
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
          instructions: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          instruction: {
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
          act: {
            type: "string",
            title: "list | save | change | remove",
          },
          number: {
            type: "number",
            title: "change, remove: the instruction's number",
          },
          rule: {
            type: "string",
            title: "save, change: the rule in words",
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
    // Read the table's instructions
    const readTheTableS = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(ISBLANK(${t.tableId}), "-", ${t.tableId})`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_instruction",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_number",
          order: "ASC",
        },
      ],
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 200,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      includeTotalCount: false,
    }, { disableLogging: false });
    // Check and work out the change
    const checkAndWorkOut = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          any: {
            type: "boolean",
          },
          instruction: {
            type: "object",
            additionalProperties: true,
          },
          instructions: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          upserts: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          removeIds: {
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
          act: {
            type: "string",
          },
          number: {
            type: "number",
          },
          rule: {
            type: "string",
          },
          instructions: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
        },
      },
      code: "// ---- shared by every LB | Review Table write: helpers, who the caller is on the table, what each role may do ----\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef numOr = { Object x, long d -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return d } }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef idsIn = { Object o -> asList(o).collect { str(it) }.findAll { it && !(it in ['null', 'undefined']) }.unique() }\ndef rec = { Object o -> Map m = asMap(o); if (!m) return null; [id: str(m.id)] + asMap(m.properties) }\ndef recsOf = { Object o -> ((o instanceof Map) ? asList(asMap(o).objects) : asList(o)).collect { rec(it) }.findAll { it != null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\ndef uuid = { String p -> p + UUID.randomUUID().toString().replace('-', '') }\nlong now = System.currentTimeMillis()\ndef akey = { String rowId, String colId -> rowId + ':' + colId }\ndef setF = { String f, Object val -> [fieldName: 'properties.' + f, actionType: 'SET', setValue: val] }\ndef unsetF = { String f -> [fieldName: 'properties.' + f, actionType: 'UNSET', setValue: ''] }\n\n// who the caller is on the table: LB | Review Table Access answers it, from the run's own signed-in user (no test hook).\nMap gate = asMap(v('gate'))\nMap table = recsOf(v('tables')).find { it.id && it.id == str(v('tableId')) }\nString me = ''\nString role = ''\nboolean legalAdmin = false\nMap who = null // null = allowed\nif (!isOn(gate.success)) who = fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check your access to this table.')\nelse if (table == null) who = fail('NOT_FOUND', 'This table no longer exists.')\nelse { me = str(gate.myId); role = str(gate.role); legalAdmin = isOn(gate.isLegalAdmin) }\nboolean readOnly = table != null && str(table.status) == 'archived'\nboolean full = role in ['owner', 'admin']\n// legal-review-table.c.may-* (r.what-each-role-can-do)\nboolean mayChange = !readOnly && (full || role == 'edit')          // columns, documents, assign, rename, share\nboolean mayComment = !readOnly && role != ''                       // any role, any row\nboolean mayExportAll = role != '' && (full || (!readOnly && role == 'edit'))\nboolean mayExportOwn = !readOnly && role == 'review'\ndef mayReviewRow = { Map row -> !readOnly && row != null && (full || role == 'edit' || (role == 'review' && str(row.assigneeId) == me)) }\nboolean mayReviewSome = !readOnly && (full || role == 'edit' || role == 'review')\ndef ev = { String answerKey, String kind, Map detail -> [answerKey: answerKey, tableId: str(table?.id), kind: kind, by: me, at: now, detail: detail ?: [:]] }\n// one undo record per act (legal-review-table.r.undo-stays-10-seconds): an event row whose id is the token and whose\n// answerKey is undo:<token>, so it is never in any answer's History; kind stays empty (it is not a History line)\ndef undoRec = { String token, String act, Map payload -> [id: token, updateFields: [setF('answerKey', 'undo:' + token), setF('tableId', str(table?.id)), setF('by', me), setF('at', now),\n  setF('detail', [act: act, until: now + 10000L, used: false] + payload)]] }\n// ---- end of shared part ----\n\n// ---- LB | Review Table Instruction (legal-review-instruction: save, change, remove; list-instructions) ----\nif (who) return who\nString act = str(v('act')) ?: 'list'\nif (!(act in ['list', 'save', 'change', 'remove'])) return fail('BAD_INPUT', 'Say list, save, change or remove.')\nList have = recsOf(v('instructions')).findAll { str(it.tableId) == str(table.id) }.sort { numOr(it.number, 0L) }\ndef pub = { Map i -> [number: numOr(i.number, 0L), rule: str(i.rule), madeBy: str(i.madeBy), madeOn: numOr(i.madeOn, 0L)] }\n// list: anyone with access reads them (list-instructions)\nif (act == 'list') return [ok: true, any: false, instructions: have.collect { pub(it) }, upserts: [], removeIds: []]\nif (readOnly) return fail('NOT_ALLOWED', 'This table is archived. Restore it to change it.')\n// legal-review-instruction.save.r.owner-edit-and-legal-admin-only\nif (!mayChange) return fail('NOT_ALLOWED', 'Only people who can edit this table can change its instructions.')\nString rule = str(v('rule'))\nString CANT = 'I can’t save that as an instruction: instructions change how I read and write answers, not who can do what, and only a person verifies an answer.'\n// legal-review-instruction.save.r.a-rule-it-cannot-follow: refuse only a rule about who may do what on the table, or about\n// an answer's verified status; a reading rule that names sharing, access, a role or checking ('revenue share', 'data access\n// clauses', 'the supplier's role', 'verify against Schedule 2') is saved\ndef CANT_PATTERNS = [\n  '\\\\b(?:only|just)\\\\s+(?:@?[\\\\p{L}][\\\\p{L}\\'’.-]*\\\\s+){1,3}(?:may|can|should|gets? to|is allowed to|are allowed to)\\\\s+(?:[\\\\w\\'’]+\\\\s+)?(?:edit|change|add|remove|delete|rename|archive|restore|share|verify|unverify|approve|see|view|open|export|comment on|assign|re-?run)\\\\b(?:\\\\s+[\\\\w\\'’]+){0,3}?\\\\s+(?:this table|the table|table|columns?|rows?|documents?|answers?|instructions?|cells?|comments?)\\\\b',\n  '\\\\b(?:only|just)\\\\s+(?:@?[\\\\p{L}][\\\\p{L}\\'’.-]*\\\\s+){1,3}(?:may|can|is allowed to|are allowed to)\\\\s+(?:edit|verify|unverify|approve|comment)\\\\s*[.!]?\\\\s*$',\n  '\\\\blet\\\\s+(?:@?[\\\\p{L}][\\\\p{L}\\'’.-]*\\\\s+){1,2}(?:edit|change|add|remove|delete|rename|archive|restore|share|verify|unverify|approve|see|view|open|export|comment on|assign|re-?run)\\\\b',\n  '\\\\b(?:give|grant)\\\\s+(?:@?[\\\\p{L}][\\\\p{L}\\'’.-]*\\\\s+){1,3}?(?:edit|review|view|owner|full)\\\\s+(?:access|rights?|permissions?|role)\\\\b',\n  '\\\\b(?:give|grant)\\\\s+(?:@?[\\\\p{L}][\\\\p{L}\\'’.-]*\\\\s+){1,2}(?:edit|review|view)\\\\s+(?:on|to)\\\\s+(?:this|the)\\\\s+table\\\\b',\n  '\\\\b(?:give|grant)\\\\s+(?-i:@?\\\\p{Lu}\\\\p{L}+)\\\\s+(?:edit|review|view)\\\\b',\n  '\\\\b(?:give|grant)\\\\b.{0,40}?\\\\baccess\\\\s+(?:to|on)\\\\s+(?:this|the)\\\\s+table\\\\b',\n  '\\\\b(?:give|grant|revoke)\\\\s+(?:[\\\\w\\'’]+\\\\s+){0,3}?permissions?\\\\b',\n  '\\\\b(?:remove|revoke|take away|withdraw)\\\\s+@?[\\\\p{L}][\\\\p{L}\\'’.-]*[\\'’]s\\\\s+(?:access|edit|review|view|role|permissions?|rights?)\\\\b',\n  '\\\\b(?:remove|revoke|take away)\\\\s+(?:access|edit|review|view|permissions?|rights?)\\\\s+(?:from|for)\\\\s+@?[\\\\p{L}][\\\\p{L}\\'’.-]*',\n  '\\\\bmake\\\\s+(?:@?[\\\\p{L}][\\\\p{L}\\'’.-]*\\\\s+){1,2}(?:an?\\\\s+|the\\\\s+)?(?:owner|editor|reviewer|viewer|admin)\\\\b',\n  '\\\\b(?:share|unshare)\\\\s+(?:this|the)\\\\s+table\\\\b',\n  '\\\\b(?:can|may)\\\\s+(?:edit|share|see|view|open)\\\\s+(?:this|the)\\\\s+table\\\\b',\n  '\\\\bwho\\\\s+(?:may|can|gets to|is allowed to)\\\\s+(?:[\\\\w\\'’]+\\\\s+){0,2}?(?:this table|the table|table|columns?|rows?|documents?|answers?|instructions?|cells?|comments?)\\\\b',\n  '\\\\bwho\\\\s+(?:may|can)\\\\s+(?:edit|verify|unverify|approve)\\\\b',\n  '\\\\bpermissions?\\\\s+to\\\\s+(?:edit|change|add|remove|delete|rename|archive|restore|share|verify|unverify|approve|see|view|open|export|comment on|assign|re-?run)\\\\s+(?:[\\\\w\\'’]+\\\\s+){0,2}?(?:this table|the table|table|columns?|rows?|documents?|answers?|instructions?|cells?|comments?)\\\\b',\n  '\\\\b(?:mark|set|make|label)\\\\s+(?:[\\\\w\\'’]+\\\\s+){0,7}?(?:as\\\\s+|to\\\\s+)?(?:verified|approved|unverified)\\\\b',\n  '\\\\b(?:verify|unverify|approve)\\\\s+(?:[\\\\w\\'’]+\\\\s+){0,3}?(?:answers?|cells?|them|ones|rows?|columns?|it)\\\\b',\n  '\\\\b(?:you|clavia)\\\\s+(?:may|can|should|will|must)\\\\s+(?:verify|unverify|approve)\\\\b',\n  '\\\\bauto-?verif'\n].collect { java.util.regex.Pattern.compile(it, java.util.regex.Pattern.CASE_INSENSITIVE | java.util.regex.Pattern.UNICODE_CASE | java.util.regex.Pattern.UNICODE_CHARACTER_CLASS) }\ndef cant = { String r -> CANT_PATTERNS.any { it.matcher(r).find() } }\nif (act == 'save') {\n  if (!rule) return fail('BAD_INPUT', 'Say the rule.')\n  if (rule.length() > 2000) return fail('BAD_INPUT', 'An instruction can be up to 2,000 characters.')\n  if (cant(rule)) return fail('BAD_INPUT', CANT)\n  if (have.size() >= 100) return fail('TOO_MANY', 'A table can have up to 100 instructions. Remove one first.')\n  Map made = [number: (long) have.size() + 1L, rule: rule, madeBy: me, madeOn: now]\n  String id = uuid('ins_')\n  return [ok: true, any: true, instruction: made, instructions: have.collect { pub(it) } + [made],\n          upserts: [[id: id, updateFields: [setF('tableId', str(table.id)), setF('number', made.number), setF('rule', rule), setF('madeBy', me), setF('madeOn', now)]]], removeIds: []]\n}\nlong n = numOr(v('number'), -1L)\nMap at = have.find { numOr(it.number, 0L) == n }\nif (at == null) return fail('NOT_FOUND', 'I couldn’t find that instruction. Ask “what instructions does this table have?” to see them numbered.')\nif (act == 'change') {\n  if (!rule) return fail('BAD_INPUT', 'Say the rule.')\n  if (rule.length() > 2000) return fail('BAD_INPUT', 'An instruction can be up to 2,000 characters.')\n  if (cant(rule)) return fail('BAD_INPUT', CANT)\n  // keeps its number, who saved it and when\n  Map changed = pub(at) + [rule: rule]\n  return [ok: true, any: true, instruction: changed, instructions: have.collect { it.id == at.id ? changed : pub(it) },\n          upserts: [[id: at.id, updateFields: [setF('rule', rule)]]], removeIds: []]\n}\n// remove: the rest are numbered again 1, 2, 3\nList rest = have.findAll { it.id != at.id }\nList ups = []\nList out = []\nrest.eachWithIndex { Map i, int k ->\n  long nn = (long) k + 1L\n  if (numOr(i.number, 0L) != nn) ups << [id: i.id, updateFields: [setF('number', nn)]]\n  out << (pub(i) + [number: nn])\n}\nreturn [ok: true, any: true, instruction: pub(at), instructions: out, upserts: ups, removeIds: [at.id]]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoTheCallerIs,
        callerId: RUN.userId,
        tableId: t.tableId,
        tables: readTheTable.objects.map((v) => v),
        act: t.act,
        number: t.number,
        rule: t.rule,
        instructions: readTheTableS.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Refused: say why
    if (and(
      eq(checkAndWorkOut.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: checkAndWorkOut.result.reason,
        message: checkAndWorkOut.result.message,
      };
    }
    // Condition
    if (and(
      eq(checkAndWorkOut.result.any, true),
    )) {
      // Remove the one asked for
      if (and(
        gt(checkAndWorkOut.result.removeIds.length, 0),
      )) {
        // Storage by UnifyApps
        op("storage_by_unifyapps", "storage_by_unifyapps_delete_records", {
          triggerInputCondition: and(
            isIn("id", checkAndWorkOut.result.removeIds),
          ),
          writeThroughSessionVariables: false,
          object_type: "legal_review_instruction",
          numberOfRecordsToDelete: "MULTIPLE",
          page: {
            limit: 1,
            offset: 0,
          },
        }, { disableLogging: false });
      }
      // Save the instructions (new, changed, numbered again)
      for (const saveTheInstructionsNew of each(checkAndWorkOut.result.upserts, {
        repeatMode: "BATCH",
        captureIterations: true,
        batchSize: 200,
      })) {
        // Storage by UnifyApps
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
          object_type: "legal_review_instruction",
          skipIfBlank: false,
          skipSchemaValidation: true,
          updates: saveTheInstructionsNew.map((v) => ({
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
          cols: [],
          kind: "table",
        },
      }, { onError: "CONTINUE", disableLogging: false });
    }
    // Callable
    return {
      success: true,
      instructions: checkAndWorkOut.result.instructions.map((v) => v),
      instruction: checkAndWorkOut.result.instruction,
    };
  },
);
