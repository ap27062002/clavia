import { automation, callable, op, RUN, TRIGGER, and, eq, isIn, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Sum Up",
    description: "Review Tables, internal (started by LB | Review Table Reading Run when a reading is Done): posts Clavia's one sum-up message in the table's chat (legal-review-chat.sum-up-after-reading) after the table's first columns are read, or after a large reading (50 documents or more, or 3 columns or more at once). The message names the columns set up and how many documents were read, answers the question the table was started with when it asked one (legal-review-column.add-first-columns-from-the-request, PM answer on LB-1800), says what stands out as Clavia's readings (every figure counted from the answers), and ends with how many answers are verified and how many need review. It is kept on the reading (properties.sumUp, a JSON string) and read by LB | Review Table Chat Posts; one per reading. Not for the browser.",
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
          posted: {
            type: "boolean",
          },
          why: {
            type: "string",
          },
          text: {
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
          readingId: {
            type: "string",
          },
        },
        required: [
          "tableId",
          "readingId",
        ],
      },
    }),
  },
  (t) => {
    // Internal only: a run with no parent run is refused (eq(parentExecutionId, "") never matches an empty id; LEN does)
    const internalOnlyARun = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      parentLen: `=LEN(${RUN.parentExecutionId})`,
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(internalOnlyARun.parentLen, 0),
    )) {
      // Callable
      return {
        success: false,
        reason: "NOT_ALLOWED",
        message: "Internal step of a reading.",
      };
    }
    // The reading
    const theReading = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", `=IF(LEN(${t.readingId})>0, ${t.readingId}, "-")`),
        eq("properties_tableId", `=IF(LEN(${t.tableId})>0, ${t.tableId}, "-")`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_reading",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 1,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.tableId",
        "properties.kind",
        "properties.state",
        "properties.columns",
        "properties.total",
        "properties.readRows",
        "properties.sumUp",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // The table
    const theTable = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_review_table",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: `=IF(LEN(${t.tableId})>0, ${t.tableId}, "-")`,
      readThroughSessionVariables: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // How many of the table's readings have ended (the first one is its first columns' reading)
    const howManyOfThe = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(LEN(${t.tableId})>0, ${t.tableId}, "-")`),
        eq("properties_state", "done"),
      ),
      object_type: "legal_review_reading",
    }, { onError: "CONTINUE", disableLogging: false });
    // The table's columns
    const theTableSColumns = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", `=IF(LEN(${t.tableId})>0, ${t.tableId}, "-")`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_column",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 200,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.name",
        "properties.answerType",
        "properties.deleted",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // Is it summed up?
    const isItSummedUp = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          go: {
            type: "string",
          },
          why: {
            type: "string",
          },
          columnIds: {
            type: "array",
            items: {
              type: "string",
            },
          },
          names: {
            type: "array",
            items: {
              type: "string",
            },
          },
          types: {
            type: "array",
            items: {
              type: "string",
            },
          },
          first: {
            type: "boolean",
          },
          read: {
            type: "number",
          },
          question: {
            type: "string",
          },
          firstBy: {
            type: "string",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          reading: {
            type: "object",
            additionalProperties: true,
          },
          table: {
            type: "object",
            additionalProperties: true,
          },
          cols: {
            type: "object",
            additionalProperties: true,
          },
          doneCount: {
            type: "number",
          },
          tableId: {
            type: "string",
          },
        },
      },
      code: "// Should this reading be summed up in the table's chat (legal-review-chat.sum-up-after-reading.r.after-first-columns-read-after-large)?\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef asList = { Object o -> (o instanceof List) ? (List) o : [] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\nMap rd = asMap(asList(asMap(v('reading')).objects)[0])\nMap rp = asMap(rd.properties)\nMap tb = asMap(v('table'))\nMap tp = asMap(tb.properties)\nString tableId = str(v('tableId'))\nList cols = asList(asMap(v('cols')).objects).collect { [id: str(it.id)] + asMap(it.properties) }.findAll { it.deleted != true }\nMap byId = [:]\ncols.each { byId[it.id] = it }\nList want = asList(rp.columns).collect { str(it) }.findAll { byId.containsKey(it) }\nlong doneCount = (v('doneCount') ?: 0) as long\ndef no = { String why -> [go: 'no', why: why, columnIds: [], names: [], first: false, read: 0, question: '', firstBy: ''] }\nif (!str(rd.id) || str(rp.tableId) != tableId) return no('reading not found')\nif (str(rp.state) != 'done') return no('reading is ' + str(rp.state))\nif (str(rp.sumUp)) return no('already summed up')\nif (!str(tb.id) || str(tp.status) == 'deleted') return no('table gone')\nif (!want) return no('no column left')\nint read = ((rp.readRows ?: rp.total ?: 0) as int)\nif (read <= 0) return no('nothing read')\n// the first reading of the table that ended is its first columns' reading\nboolean first = doneCount <= 1\nboolean large = read >= 50 || want.size() >= 3\nif (!first && !large) return no('a small reading')\n// the person's words that started the table, when they ask a question (legal-review-column.add-first-columns-from-the-request)\nMap fm = [:]\ntry { fm = asMap(new groovy.json.JsonSlurper().parseText(str(tp.firstMessage) ?: '{}')) } catch (Exception e) { fm = [:] }\nString q = first ? str(fm.text) : ''\nreturn [go: 'yes', why: '', columnIds: want, names: want.collect { str(byId[it].name) }, types: want.collect { str(byId[it].answerType) ?: 'free-text' },\n        first: first, read: read, question: q, firstBy: str(fm.by)]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        reading: theReading,
        table: theTable,
        cols: theTableSColumns,
        doneCount: howManyOfThe.count,
        tableId: t.tableId,
      },
    }, { disableLogging: false });
    // Not one to sum up
    if (and(
      ne(isItSummedUp.result.go, "yes"),
    )) {
      // Callable
      return {
        success: true,
        posted: false,
        why: isItSummedUp.result.why,
      };
    }
    // The answers of its columns
    const theAnswersOfIts = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        isIn("properties_columnId", isItSummedUp.result.columnIds),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_review_answer",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        paginateBy: "OFFSET",
        limit: 10000,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.rowId",
        "properties.columnId",
        "properties.value",
        "properties.emptyKind",
        "properties.date",
        "properties.yn",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // The table's documents
    const theTableSDocuments = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        eq("properties_deleted", false),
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
        limit: 10000,
        offset: 0,
      },
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
      fields: [
        "id",
        "properties.name",
        "properties.deleted",
      ],
      includeTotalCount: false,
    }, { disableLogging: false });
    // How many are verified
    const howManyAreVerified = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        isIn("properties_columnId", isItSummedUp.result.columnIds),
        eq("properties_reviewState", "verified"),
      ),
      object_type: "legal_review_answer",
    }, { onError: "CONTINUE", disableLogging: false });
    // How many are marked needs review
    const howManyAreMarked = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        isIn("properties_columnId", isItSummedUp.result.columnIds),
        eq("properties_needsReview", true),
      ),
      object_type: "legal_review_answer",
    }, { onError: "CONTINUE", disableLogging: false });
    // Of those, verified already (they need no review)
    const ofThoseVerifiedAlready = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      triggerInputCondition: and(
        eq("properties_tableId", t.tableId),
        isIn("properties_columnId", isItSummedUp.result.columnIds),
        eq("properties_needsReview", true),
        eq("properties_reviewState", "verified"),
      ),
      object_type: "legal_review_answer",
    }, { onError: "CONTINUE", disableLogging: false });
    // What Clavia is told
    const whatClaviaIsTold = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          message: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          hasQuestion: {
            type: "string",
          },
          answers: {
            type: "number",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          decide: {
            type: "object",
            additionalProperties: true,
          },
          answers: {
            type: "object",
            additionalProperties: true,
          },
          rows: {
            type: "object",
            additionalProperties: true,
          },
          now: {
            type: "number",
          },
        },
      },
      code: "// What the reading found, counted from the answers, for Clavia to say what stands out (every figure is counted here)\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef asList = { Object o -> (o instanceof List) ? (List) o : [] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\nMap d = asMap(v('decide'))\nList ids = asList(d.columnIds).collect { str(it) }\nList names = asList(d.names).collect { str(it) }\nList types = asList(d.types).collect { str(it) }\nList answers = asList(asMap(v('answers')).objects).collect { [id: str(it.id)] + asMap(it.properties) }\nMap rowName = [:]\nasList(asMap(v('rows')).objects).each { r -> Map p = asMap(r.properties); if (p.deleted != true) rowName[str(r.id)] = str(p.name) }\nlong now = (v('now') ?: System.currentTimeMillis()) as long\nlong DAY = 86400000L\nint rowsRead = (d.read ?: 0) as int\nMap byCol = [:]\nanswers.each { a -> if (rowName.containsKey(str(a.rowId))) { byCol.get(str(a.columnId), []) << a } }\nStringBuilder facts = new StringBuilder()\nStringBuilder samples = new StringBuilder()\nint sampleLines = 0\nids.eachWithIndex { id, i ->\n  List as = asList(byCol[id])\n  String type = types[i]\n  int found = as.count { str(it.emptyKind) in ['', 'none'] && str(it.value) } as int\n  int notFound = as.count { str(it.emptyKind) == 'not-found' } as int\n  int na = as.count { str(it.emptyKind) == 'not-applicable' } as int\n  facts.append('- ').append(names[i]).append(' (').append(type).append('): ').append(as.size()).append(' answers; ')\n       .append(found).append(' with a value, ').append(notFound).append(' not found, ').append(na).append(' not applicable')\n  if (type == 'yes-no') {\n    facts.append('; Yes ').append(as.count { str(it.yn) == 'yes' }).append(', No ').append(as.count { str(it.yn) == 'no' })\n  } else if (type == 'date') {\n    List ds = as.findAll { it.date != null }.collect { (it.date as long) }\n    facts.append('; past ').append(ds.count { it < now }).append(', next 30 days ').append(ds.count { it >= now && it < now + 30 * DAY })\n         .append(', next 90 days ').append(ds.count { it >= now && it < now + 90 * DAY }).append(', later ').append(ds.count { it >= now + 90 * DAY })\n  } else if (type in ['pick-one', 'pick-many', 'free-text', 'currency', 'number']) {\n    Map tally = [:]\n    as.findAll { str(it.value) }.each { a -> String k = str(a.value).length() > 60 ? str(a.value).substring(0, 60) + '…' : str(a.value); tally[k] = ((tally[k] ?: 0) as int) + 1 }\n    List top = tally.entrySet().sort { -it.value }.take(8)\n    if (top) facts.append('; most common: ').append(top.collect { '\"' + it.key + '\" ' + it.value }.join(', '))\n  }\n  facts.append('\\n')\n}\n// one line per document, at most 300 lines, so Clavia can see the answers behind the counts\nList rowsOrder = rowName.keySet().toList()\nMap ansAt = [:]\nanswers.each { a -> ansAt[str(a.rowId) + '|' + str(a.columnId)] = a }\nfor (String rid : rowsOrder) {\n  if (sampleLines >= 300) break\n  List parts = []\n  ids.eachWithIndex { id, i -> Map a = asMap(ansAt[rid + '|' + id]); String val = str(a.value); parts << (names[i] + ': ' + (val ? (val.length() > 120 ? val.substring(0, 120) + '…' : val) : (str(a.emptyKind) ?: 'not read'))) }\n  samples.append(rowName[rid]).append(' | ').append(parts.join(' | ')).append('\\n')\n  sampleLines++\n}\nString today = new java.text.SimpleDateFormat('d MMMM yyyy').format(new Date(now))\nString q = str(d.question)\nStringBuilder sb = new StringBuilder()\nsb.append('TODAY: ').append(today).append('\\n')\nsb.append('DOCUMENTS READ: ').append(rowsRead).append('\\n')\nsb.append('COLUMNS AND COUNTS (counted from every answer; use only these figures):\\n').append(facts)\nsb.append('\\nANSWERS, ONE DOCUMENT A LINE').append(rowName.size() > 300 ? ' (the first 300 of ' + rowName.size() + ')' : '').append(':\\n').append(samples)\nif (q) sb.append('\\nTHE PERSON ASKED: ').append(q).append('\\n')\nreturn [message: [[role: 'user', content: [[type: 'text', text: sb.toString()]]]], hasQuestion: q ? 'yes' : 'no', answers: answers.size()]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        decide: isItSummedUp.result,
        answers: theAnswersOfIts,
        rows: theTableSDocuments,
        now: RUN.currentTime,
      },
    }, { disableLogging: false });
    // Clavia says what stands out
    const claviaSaysWhatStands = op("callables", "callables_call_automation", {
      automationId: "66ac70650f725f5b425d12d8",
      runtimeConnections: {},
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        logProbs: false,
        maxTokens: 1500,
        temperature: 0,
        message: whatClaviaIsTold.result.message.map((v) => ({
          content: {
            "ua:type": "mappedArray",
            source: v.content,
            items: v.content[0],
          },
          role: v.role,
        })),
        modelId: "e_69b9900c5739ad5159baa133",
        parentExecutionId: RUN.executionId,
        parentType: "LB | Review Table Sum Up",
        parentWorkflowId: RUN.workflowId,
        responseFormat: {
          type: "json_object",
        },
        systemPrompt: "You are Clavia, a legal team's assistant. A review table was just read: each column is a question asked of every document, and you are given the counts of the answers and the answers themselves.\nAnswer with ONE JSON object and nothing else: {\"standsOut\": \"...\", \"answer\": \"...\"}.\nstandsOut: start with \"From my readings, \" and say in two to four plain sentences what stands out across the documents, most important first, for a lawyer deciding what to do next. Name how many things stand out (\"three things stand out.\"). Use ONLY the figures in COLUMNS AND COUNTS, or counts you take from the listed answers when every document is listed; never guess a number. Say what each finding means in practice in a few words. No headings, no lists, no markdown.\nanswer: only when THE PERSON ASKED is given: answer that question in one to three plain sentences from the answers, with the counts that support it; otherwise \"\".\nNever say an answer is verified or checked: these are your readings, which a person still reviews.\n",
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // The message
    const theMessage = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          post: {
            type: "string",
          },
          text: {
            type: "string",
          },
          modelOk: {
            type: "string",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          decide: {
            type: "object",
            additionalProperties: true,
          },
          llm: {
            type: "object",
            additionalProperties: true,
          },
          verified: {
            type: "number",
          },
          needsAll: {
            type: "number",
          },
          needsVerified: {
            type: "number",
          },
          now: {
            type: "number",
          },
        },
      },
      code: "// The one message (legal-review-chat.sum-up-after-reading): what was set up and read, the answer to the person's\n// question, what stands out as Clavia's readings, then how many are verified and need review (Start review is the app's)\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asMap = { Object o -> (o instanceof Map) ? (Map) o : [:] }\ndef asList = { Object o -> (o instanceof List) ? (List) o : [] }\ndef str = { Object o -> o == null ? '' : o.toString().trim() }\nMap d = asMap(v('decide'))\nMap llm = asMap(v('llm'))\nList names = asList(d.names).collect { str(it) }\nint read = (d.read ?: 0) as int\nboolean first = d.first == true || str(d.first) == 'true'\nlong verified = (v('verified') ?: 0) as long\nlong needs = Math.max(0L, ((v('needsAll') ?: 0) as long) - ((v('needsVerified') ?: 0) as long))\nList WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']\ndef count = { int n -> n < WORDS.size() ? WORDS[n] : String.format('%,d', n) }\ndef listOf = { List xs -> xs.size() <= 1 ? (xs ? xs[0] : '') : xs[0..-2].join(', ') + ' and ' + xs[-1] }\ndef docs = { int n -> n == 1 ? 'the document' : (n == 2 ? 'both documents' : 'all ' + String.format('%,d', n) + ' documents') }\nString setUp = first\n  ? 'I’ve set up ' + count(names.size()) + (names.size() == 1 ? ' column' : ' columns') + ' for the review: ' + listOf(names) + ', and read ' + docs(read) + '.'\n  : 'I’ve read ' + listOf(names) + ' for ' + docs(read) + '.'\nMap parsed = [:]\ntry {\n  String s = str(llm.llmResponse).replaceAll(/(?s)^```(?:json)?\\s*/, '').replaceAll(/(?s)\\s*```\\s*$/, '')\n  int a = s.indexOf('{'); int b = s.lastIndexOf('}')\n  if (a >= 0 && b > a) parsed = asMap(new groovy.json.JsonSlurper().parseText(s.substring(a, b + 1)))\n} catch (Exception e) { parsed = [:] }\nString answer = str(d.question) ? str(parsed.answer) : ''\nString stands = str(parsed.standsOut)\n// every figure is the model's from our counts; it always speaks of its readings\nif (stands && !stands.startsWith('From my readings')) stands = 'From my readings, ' + stands.substring(0, 1).toLowerCase() + stands.substring(1)\nString end = verified == 0\n  ? 'None of these answers is verified yet, and ' + String.format('%,d', needs) + ' need review.'\n  : String.format('%,d', verified) + ' of these answers ' + (verified == 1 ? 'is' : 'are') + ' verified, and ' + String.format('%,d', needs) + ' need review.'\nList parts = [setUp]\nif (answer) parts << answer\nif (stands) parts << stands\nparts << end\nString text = parts.join('\\n\\n')\nMap post = [text: text, setUp: setUp, answer: answer, standsOut: stands, end: end, verified: verified, needsReview: needs,\n            columns: names, read: read, first: first, question: str(d.question), at: (v('now') ?: 0) as long]\nreturn [post: groovy.json.JsonOutput.toJson(post), text: text, modelOk: stands ? 'yes' : 'no']\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        decide: isItSummedUp.result,
        llm: claviaSaysWhatStands,
        verified: howManyAreVerified.count,
        needsAll: howManyAreMarked.count,
        needsVerified: ofThoseVerifiedAlready.count,
        now: RUN.currentTime,
      },
    }, { disableLogging: false });
    // Post it in the table's chat: kept on the reading, once
    op("storage_by_unifyapps", "storage_by_unifyapps_bulk_upsert_records_by_id", {
      object_type: "legal_review_reading",
      skipIfBlank: false,
      skipSchemaValidation: true,
      updates: [
        {
          id: t.readingId,
          updateFields: [
            {
              fieldName: "properties.sumUp",
              actionType: "SET",
              setValue: theMessage.result.post,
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
    // Tell everyone with the table open
    op("utility_by_unifyapps", "utility_by_unifyapps_send_mqtt_request", {
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          tableId: {
            type: "string",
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
        kind: "reading",
      },
    }, { onError: "CONTINUE", disableLogging: false });
    // Callable
    return {
      success: true,
      posted: true,
      text: theMessage.result.text,
    };
  },
);
