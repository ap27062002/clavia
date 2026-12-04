import { automation, callable, op, RUN, TRIGGER, and, eq, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Chat Posts",
    description: "Review Tables: the table chat's posts that every person on the table sees (legal-review-chat.r.a-review-tables-chat-is-read-by-its-tables-people; PM answers on LB-1929, LB-1930: one shared chat per table). op list: the words that started the table (its first message, with who asked) and Clavia's sum-ups after readings (written by LB | Review Table Sum Up), oldest first; the table card is drawn by the app from the table. op start: keeps the owner's words as the table's first message, once (legal-review-chat.send-from-the-question-page.r.where-the-question-goes, send-from-the-create-page.r.send-opens-new-chat-person-words); a second call keeps the first words. Gated by LB | Review Table Access: owner, Edit, Review and Legal Admins; View has no chat (legal-review-chat.r.view-opens-table-without-chat-cant). Answers success:false with NOT_ALLOWED, NOT_FOUND or BAD_INPUT.",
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
          posts: {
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
          op: {
            type: "string",
            title: "list (default) or start",
          },
          text: {
            type: "string",
            title: "op start: the first message",
          },
        },
        required: [],
      },
    }),
  },
  (t) => {
    // Check who the caller is on this table
    const checkWhoTheCaller = op("callables", "callables_call_automation", {
      automationId: "6b1136de28436a28f766d612",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: t.tableId,
      },
      executeOnSameVM: false,
    }, { disableLogging: false });
    // Refuse a caller with no access
    if (and(
      ne(checkWhoTheCaller.success, true),
    )) {
      // Callable
      return {
        success: false,
        reason: checkWhoTheCaller.reason,
        message: checkWhoTheCaller.message,
      };
    }
    // View has no chat
    if (and(
      eq(checkWhoTheCaller.role, "view"),
    )) {
      // Callable
      return {
        success: false,
        reason: "NOT_ALLOWED",
        message: "View has no chat.",
      };
    }
    // The table
    const theTable = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_review_table",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: t.tableId,
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // op start: the first message
    if (and(
      eq(t.op, "start"),
    )) {
      // Check the words and who sends them
      const checkTheWordsAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          type: "object",
          additionalProperties: true,
          properties: {
            ok: {
              type: "string",
            },
            reason: {
              type: "string",
            },
            message: {
              type: "string",
            },
            post: {
              type: "string",
            },
          },
        },
        input: {
          type: "object",
          additionalProperties: true,
          properties: {
            table: {
              type: "object",
              additionalProperties: true,
            },
            text: {
              type: "string",
            },
            role: {
              type: "string",
            },
            me: {
              type: "string",
            },
            now: {
              type: "number",
            },
          },
        },
        code: "// The first message: the owner's words that started the table, kept once (legal-review-chat.send-from-the-question-page.r.where-the-question-goes)\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\nMap tb = asMap(v('table'))\nMap tp = asMap(tb.properties)\nString text = str(v('text'))\nString role = str(v('role'))\nString me = str(v('me'))\nif (!text) return [ok: 'no', reason: 'BAD_INPUT', message: 'Say what the table is for.', post: '']\nif (text.length() > 4000) return [ok: 'no', reason: 'BAD_INPUT', message: 'That message is too long.', post: '']\nif (role != 'owner') return [ok: 'no', reason: 'NOT_ALLOWED', message: 'Only the table’s owner starts its chat.', post: '']\n// kept once: a second call (a retry) leaves the first words as they are\nif (str(tp.firstMessage)) return [ok: 'kept', reason: '', message: '', post: str(tp.firstMessage)]\nreturn [ok: 'yes', reason: '', message: '', post: groovy.json.JsonOutput.toJson([text: text, by: me, at: (v('now') ?: 0) as long])]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          table: theTable,
          text: t.text,
          role: checkWhoTheCaller.role,
          me: checkWhoTheCaller.myId,
          now: RUN.currentTime,
        },
      }, { disableLogging: false });
      // Refused
      if (and(
        eq(checkTheWordsAnd.result.ok, "no"),
      )) {
        // Callable
        return {
          success: false,
          reason: checkTheWordsAnd.result.reason,
          message: checkTheWordsAnd.result.message,
        };
      }
      // Keep it on the table, once
      if (and(
        eq(checkTheWordsAnd.result.ok, "yes"),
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
                  fieldName: "properties.firstMessage",
                  actionType: "SET",
                  setValue: checkTheWordsAnd.result.post,
                },
              ],
            },
          ],
          unsetIfNull: false,
        }, { retryConfig: {
          backOffFactor: 2,
          captureRetries: false,
          count: 3,
          enabled: true,
          initialDelay: 500,
        }, disableLogging: false });
      }
    }
    // The table again, with the first message as kept
    const theTableAgainWith = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_review_table",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: t.tableId,
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // The readings that ended (their sum-ups): the newest 500, put back in time order below
    const theReadingsThatEnded = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        eq("properties_state", "done"),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_reading",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      sortBy: [
        {
          field: "properties_startedOn",
          order: "DESC",
        },
      ],
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 500,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.sumUp",
        "properties.updatedAt",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // The posts
    const thePosts = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          posts: {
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
          table: {
            type: "object",
            additionalProperties: true,
          },
          readings: {
            type: "object",
            additionalProperties: true,
          },
        },
      },
      code: "// The table chat's posts everyone on the table sees (legal-review-chat.r.a-review-tables-chat-is-read-by-its-tables-people):\n// the person's words that started it, then the table card, then Clavia's sum-ups (legal-review-chat.sum-up-after-reading)\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef asList = { Object o -> (o instanceof List) ? (List) o : [] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\ndef json = { String s -> try { asMap(new groovy.json.JsonSlurper().parseText(s ?: '{}')) } catch (Exception e) { [:] } }\nMap tb = asMap(v('table'))\nMap tp = asMap(tb.properties)\nList posts = []\nMap fm = json(str(tp.firstMessage))\nif (str(fm.text)) posts << [kind: 'asked', id: 'first', text: str(fm.text), by: str(fm.by), at: (fm.at ?: 0) as long]\nasList(asMap(v('readings')).objects).each { r ->\n  Map p = asMap(r.properties)\n  Map s = json(str(p.sumUp))\n  if (!str(s.text)) return\n  posts << [kind: 'sum-up', id: str(r.id), text: str(s.text), setUp: str(s.setUp), answer: str(s.answer), standsOut: str(s.standsOut), end: str(s.end),\n            verified: (s.verified ?: 0) as long, needsReview: (s.needsReview ?: 0) as long, columns: asList(s.columns).collect { str(it) },\n            read: (s.read ?: 0) as int, at: (s.at ?: p.updatedAt ?: 0) as long]\n}\nposts = posts.sort { a, b -> ((a.kind == 'asked') ? 0 : 1) <=> ((b.kind == 'asked') ? 0 : 1) ?: ((a.at ?: 0) as long) <=> ((b.at ?: 0) as long) }\nreturn [posts: posts]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        table: theTableAgainWith,
        readings: theReadingsThatEnded,
      },
    }, { disableLogging: false });
    // Callable
    return {
      success: true,
      posts: thePosts.result.posts.map((v) => v),
    };
  },
);
