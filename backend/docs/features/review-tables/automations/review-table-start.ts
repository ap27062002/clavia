import { automation, callable, op, TRIGGER, and, each, eq, ne } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Start",
    description: "Review Tables: reads a question as a Repository search and proposes the columns that answer it (legal-review-table.start-from-a-question, search-for-documents, kind.review-column-topic): Legal people only (r.legal-people-only); the documents the caller may see in the Repository, by the type, counterparty and date window the words name, sorted by renewal date when there is a window; over 10,000 is TOO_MANY with the limit words; nothing found says so; one column per topic matched from the words plus one column holding the question. mode=columns reads only the columns (no search); mode=ids reads the Repository documents picked on the Create page, by id, as rows. Reads only: the table is made by LB | Review Table Create and its rows by Add Documents.",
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
          mode: {
            type: "string",
          },
          found: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          total: {
            type: "number",
          },
          title: {
            type: "string",
          },
          words: {
            type: "string",
          },
          columns: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          questionColumn: {
            type: "object",
            additionalProperties: true,
          },
          topics: {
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
          question: {
            type: "string",
            title: "the person's question or words",
          },
          mode: {
            type: "string",
            title: "find (default): search and columns; columns: the columns only",
          },
          today: {
            type: "string",
            title: "the asker's own day, yyyy-mm-dd, for date windows",
          },
          ids: {
            type: "array",
            items: {
              type: "string",
            },
            title: "mode ids: the Repository document ids picked on the Create page",
          },
        },
        required: [],
      },
    }),
  },
  (t) => {
    // Who is asking: a Legal person (LB | Review Table Access, legalOnly)
    const whoIsAskingA = op("callables", "callables_call_automation", {
      automationId: "6b1136de28436a28f766d612",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: "",
        legalOnly: true,
      },
      executeOnSameVM: false,
    }, { disableLogging: false });
    // Refuse a caller who is not Legal (legal-review-table.start-from-a-question.r.legal-people-only)
    if (and(
      ne(whoIsAskingA.success, true),
    )) {
      // Callable
      return {
        success: false,
        reason: whoIsAskingA.reason,
        message: whoIsAskingA.message,
      };
    }
    // Condition
    if (and(
      eq(t.mode, "columns"),
    )) {
      // The columns the words need
      const theColumnsTheWords = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
            mode: {
              type: "string",
            },
            found: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
            total: {
              type: "number",
            },
            title: {
              type: "string",
            },
            words: {
              type: "string",
            },
            columns: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
            questionColumn: {
              type: "object",
              additionalProperties: true,
            },
            topics: {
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
            question: {
              type: "string",
            },
            mode: {
              type: "string",
            },
            today: {
              type: "string",
            },
            pages: {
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
          },
        },
        code: "// ---- LB | Review Table Start: a question read as a Repository search, and the columns that answer it\n// (legal-review-table.start-from-a-question, legal-review-table.search-for-documents, kind.review-column-topic) ----\nimport java.time.*\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef num = { Object x -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\nMap gate = asMap(v('gate'))\nif (!isOn(gate.success)) return fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check who you are.')\nString uid = str(gate.myId)\nboolean admin = isOn(gate.isLegalAdmin)\nString question = str(v('question')).replaceAll(/\\s+/, ' ')\nif (!question) return fail('BAD_INPUT', 'Ask a question first.')\nString mode = str(v('mode')) ?: 'find'\nif (mode != 'ids' && question.length() > 2000) return fail('BAD_INPUT', 'A question is at most 2,000 characters.')\nString low = question.toLowerCase()\nLocalDate today\ntry { today = LocalDate.parse(str(v('today'))) } catch (Exception e) { today = LocalDate.now(ZoneOffset.UTC) }\n\n// ---- the columns a topic or question needs (kind.review-column-topic, matched from the words) ----\ndef col = { String name, String type, String prompt, List opts = [] -> [name: name, answerType: type, prompt: prompt, options: opts.collect { [label: it] }] }\nList TOPICS = [\n  [key: 'renewal-notice-deadlines', re: /renew|notice|deadline|expir/, cols: [\n    col('Renewal date', 'date', 'When does the agreement next renew or end?'),\n    col('Notice period', 'number', 'How many days’ notice stops it renewing?'),\n    col('Notice deadline', 'date', 'The last day we can give notice to stop it renewing: @Renewal date minus @Notice period')]],\n  [key: 'auto-renews', re: /automatic|auto-?renew|renews? (by )?itself|evergreen/, cols: [col('Auto-renews', 'yes-no', 'Does the agreement renew automatically?')]],\n  [key: 'end-date', re: /end date|term end|when (does|do) .* end|expiry date|ends? (on|in|before|after)/, cols: [col('End date', 'date', 'When does the term end?')]],\n  [key: 'liability-caps', re: /liabilit|\\bcaps?\\b/, cols: [col('Liability cap', 'free-text', 'What is the cap on liability?')], amount: [col('Cap amount', 'currency', 'What is the amount of the liability cap?')]],\n  [key: 'change-of-control', re: /change of control|acqui|merger/, cols: [col('Change of control', 'pick-one', 'What does the agreement say about a change of control?', ['Consent needed', 'Notice only', 'Not addressed'])]],\n  [key: 'assignment', re: /assign|transfer(ring)? the (contract|agreement)/, cols: [col('Assignment', 'free-text', 'Can the agreement be assigned or transferred, and on what terms?')]],\n  [key: 'termination', re: /terminat|end(ing)? early|\\bexit|walk(ing)? away/, cols: [\n    col('Termination rights', 'free-text', 'What rights does each side have to end the agreement early?'),\n    col('Exit without cause', 'pick-one', 'Who may end the agreement without cause?', ['Us only', 'Either party', 'Neither'])]],\n  [key: 'governing-law', re: /governing law|jurisdiction|what law|which law/, cols: [col('Governing law', 'free-text', 'Which law governs the agreement?')]],\n  [key: 'payment', re: /payment|invoic/, cols: [col('Payment terms', 'free-text', 'What are the payment terms?')]],\n  [key: 'fees-value-spend', re: /\\bfees?\\b|\\bvalue\\b|\\bspend/, cols: [col('Annual value', 'currency', 'What is the annual value of the agreement?')]],\n  [key: 'insurance', re: /insurance/, cols: [col('Insurance', 'free-text', 'What insurance must each side hold?')]],\n  [key: 'audit', re: /\\baudit/, cols: [col('Audit rights', 'free-text', 'What audit rights does the agreement give?')]],\n  [key: 'service-levels', re: /service level|\\bslas?\\b/, cols: [col('Service levels', 'free-text', 'What service levels does the agreement set?')]],\n  [key: 'parties', re: /counterpart|\\bparties\\b/, cols: [col('Counterparty', 'free-text', 'Who is the other party to the agreement?'), col('Parties', 'free-text', 'Who are the parties to the agreement?')]],\n  [key: 'our-side', re: /our side|\\bbuyer\\b|\\bseller\\b/, cols: [col('Our side', 'pick-one', 'Are we the buyer or the seller?', ['Buyer', 'Seller'])]],\n  [key: 'start-date-initial-term', re: /start date|initial term|effective date|commence/, cols: [col('Start date', 'date', 'When does the agreement start?'), col('Initial term', 'number', 'How long is the initial term, in months?')]],\n  [key: 'signed-by-both', re: /signed by both|countersign|fully signed|both parties signed/, cols: [col('Signed by both', 'yes-no', 'Is the agreement signed by both parties?')]],\n  [key: 'sub-processors', re: /sub-?processor/, cols: [col('Sub-processors', 'free-text', 'What does the agreement say about sub-processors?')]],\n  [key: 'breach-notice', re: /breach notice|notif\\w* .*breach|breach notif/, cols: [col('Breach notice', 'free-text', 'How soon must a data breach be notified?')]],\n  [key: 'data-location', re: /data location|where .*data|data (is )?(stored|held|kept)/, cols: [col('Data location', 'free-text', 'Where may the data be stored?')]],\n  [key: 'deletion-on-exit', re: /delet\\w* .*(exit|end|termination)|return or delet/, cols: [col('Deletion on exit', 'free-text', 'What happens to the data when the agreement ends?')]],\n  [key: 'international-transfers', re: /international transfer|transfers? (of data )?(outside|abroad)|cross-border/, cols: [col('International transfers', 'free-text', 'What does the agreement say about transferring data abroad?')]],\n  [key: 'summary', re: /summar/, cols: [col('Summary', 'free-text', 'Summarise the agreement in one line.')]],\n]\nList proposed = []\nList topicsFound = []\nTOPICS.each { Map tp ->\n  if (!(low =~ tp.re).find()) return\n  topicsFound << tp.key\n  List cs = asList(tp.cols) + ((tp.amount && (low =~ /amount|how much|what is the cap/).find()) ? asList(tp.amount) : [])\n  cs.each { Map c -> if (!proposed.any { str(it.name).toLowerCase() == str(c.name).toLowerCase() }) proposed << (c + [key: 'k' + proposed.size()]) }\n}\n// the column that holds the person's own question (kind.review-column-topic.anything-else): a short name from the question,\n// up to three words with the question words left out, and the question as its prompt\nList QUESTION_WORDS = ['what', 'which', 'who', 'whom', 'whose', 'when', 'where', 'why', 'how', 'is', 'are', 'was', 'were', 'does', 'do', 'did', 'can', 'could', 'should', 'would', 'will',\n  'the', 'a', 'an', 'of', 'in', 'on', 'for', 'to', 'and', 'or', 'this', 'that', 'there', 'any', 'it', 'its', 'be', 'has', 'have', 'had', 'by', 'with', 'under', 'our', 'we', 'us', 'me', 'my',\n  'agreement', 'agreements', 'document', 'documents', 'contract', 'contracts', 'not', 'no', 'them', 'they', 'their', 'all', 'every', 'each']\nList qw = question.replaceAll(/[^A-Za-z0-9\\- ]/, ' ').split(/\\s+/).findAll { it && !(it.toLowerCase() in QUESTION_WORDS) }\nString qName = qw ? qw.take(3).join(' ') : 'Your question'\nqName = qName.substring(0, 1).toUpperCase() + qName.substring(1)\nif (proposed.any { str(it.name).toLowerCase() == qName.toLowerCase() }) qName = qName + ' (question)'\nMap questionColumn = [key: 'question', name: qName, answerType: 'free-text', prompt: question, options: [], answersTheQuestion: true]\n\nif (mode == 'columns') return [ok: true, mode: 'columns', columns: proposed, topics: topicsFound, questionColumn: questionColumn]\n\n// ---- the search: a type, counterparties and a date window read from the words (legal-review-table.search-for-documents) ----\nMap TYPE_WORDS = [\n  one_way_nda: /one[- ]way (nda|non-disclosure|confidentiality)/, mutual_nda: /mutual (nda|non-disclosure|confidentiality)/,\n  nda: /\\bndas?\\b|non-disclosure|confidentiality agreement/, dpa: /\\bdpas?\\b|data processing (agreement|addend)/,\n  msa: /\\bmsas?\\b|master (services )?agreement/, sow: /\\bsows?\\b|statements? of work/, order_form: /order forms?/,\n  notice_of_non_renewal: /notices? of non-renewal/]\nMap TYPE_PLURAL = [one_way_nda: 'one-way NDAs', mutual_nda: 'mutual NDAs', nda: 'NDAs', dpa: 'DPAs', msa: 'master agreements', sow: 'statements of work', order_form: 'order forms',\n  notice_of_non_renewal: 'notices of non-renewal']\nList typeKeys = TYPE_WORDS.findAll { k, re -> (low =~ re).find() }.collect { it.key }\nif ('one_way_nda' in typeKeys || 'mutual_nda' in typeKeys) typeKeys -= ['nda']\nSet wantTypes = [] as Set\ntypeKeys.each { String k -> if (k == 'nda') wantTypes.addAll(['mutual_nda', 'one_way_nda']) else wantTypes << k }\n\n// who may see a document (as the Repository list: Legal Admins, its owner, its viewers, everyone when General access is Everyone)\ndef rowOf = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\nList docs = asList(v('pages')).collectMany { asList(asMap(it).rows) }.collect { rowOf(it) }.findAll { Map d ->\n  d.id && !isOn(d.waiting) && num(d.deleteHeldAt) == null &&\n    (admin || (uid && str(d.owner) == uid) || asList(d.sharedWith).collect { str(it) }.contains(uid) || str(d.generalAccess) == 'everyone')\n}\ndef cpNames = { Map d ->\n  List l = asList(d.counterpartyNames).collect { str(it) }.findAll { it }\n  l ?: (str(d.counterpartyName) ? [str(d.counterpartyName)] : [])\n}\n// a counterparty named in full, or by a word that starts exactly one counterparty's name\nSet allCps = docs.collectMany { cpNames(it) } as Set\nList qWords = (low.replaceAll(/[^\\p{L}\\p{N}]+/, ' ').trim().split(/\\s+/) as List).findAll { it.length() >= 3 && !(it in QUESTION_WORDS) }\nSet wantCps = allCps.findAll { String c -> String n = c.toLowerCase().replaceAll(/[^\\p{L}\\p{N}]+/, ' ').trim(); n && low.contains(n) } as Set\nif (!wantCps) {\n  qWords.each { String w ->\n    List starts = allCps.findAll { String c -> c.toLowerCase().startsWith(w) } as List\n    if (starts.size() == 1) wantCps << starts[0]\n  }\n}\n// the date window, counted from the asker's own day\nLocalDate from = null, to = null\nString windowWords = ''\nboolean aboutDates = (low =~ /renew|expir|\\bend(s|ing)?\\b|\\bdue\\b/).find()\ndef m1 = (low =~ /(?:next|within|coming)\\s+(\\d+)\\s+(day|week|month|year)s?/)\nList MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december']\nif (aboutDates) {\n  if (m1.find()) {\n    int n = m1.group(1) as int; String u = m1.group(2)\n    from = today; to = u == 'day' ? today.plusDays(n) : u == 'week' ? today.plusWeeks(n) : u == 'month' ? today.plusMonths(n) : today.plusYears(n)\n    windowWords = 'in the next ' + n + ' ' + u + (n == 1 ? '' : 's')\n  } else if ((low =~ /this year/).find()) { from = today; to = LocalDate.of(today.year, 12, 31); windowWords = 'this year' }\n  else if ((low =~ /next year/).find()) { from = LocalDate.of(today.year + 1, 1, 1); to = LocalDate.of(today.year + 1, 12, 31); windowWords = 'next year' }\n  else if ((low =~ /next month/).find()) { LocalDate f = today.plusMonths(1).withDayOfMonth(1); from = f; to = f.plusMonths(1).minusDays(1); windowWords = 'next month' }\n  else if ((low =~ /next quarter/).find()) { int q = (int) ((today.monthValue - 1) / 3); LocalDate f = LocalDate.of(today.year, q * 3 + 1, 1).plusMonths(3); from = f; to = f.plusMonths(3).minusDays(1); windowWords = 'next quarter' }\n  else if ((low =~ /\\bin (20\\d\\d)\\b/).find()) { int y = ((low =~ /\\bin (20\\d\\d)\\b/)[0][1]) as int; from = LocalDate.of(y, 1, 1); to = LocalDate.of(y, 12, 31); windowWords = 'in ' + y }\n  else {\n    def mm = (low =~ /\\bin (january|february|march|april|may|june|july|august|september|october|november|december)(?:\\s+(20\\d\\d))?/)\n    if (mm.find()) {\n      int mo = MONTHS.indexOf(mm.group(1)) + 1; int y = mm.group(2) ? (mm.group(2) as int) : (mo >= today.monthValue ? today.year : today.year + 1)\n      from = LocalDate.of(y, mo, 1); to = from.plusMonths(1).minusDays(1); windowWords = 'in ' + mm.group(1).capitalize() + ' ' + y\n    } else if ((low =~ /\\bsoon\\b|renewals|expiring|renewing|coming up/).find()) { from = today; to = today.plusDays(90); windowWords = 'in the next 90 days' }\n  }\n}\ndef dayOf = { Object x -> try { return LocalDate.parse(str(x)) } catch (Exception e) { return null } }\nList askedIds = asList(v('ids')).collect { str(it) }.findAll { it }.unique()\n// the ids may come as the question's words too (comma separated), for a data source that does not pass ids\nif (mode == 'ids' && !askedIds) askedIds = (question.split(/[,\\s]+/) as List).collect { str(it) }.findAll { it ==~ /e_[0-9a-f]+/ }.unique()\nif (mode == 'ids' && askedIds.size() > 10000) return fail('TOO_MANY', 'A table holds at most 10,000 documents.')\n// mode ids: the Repository documents picked on the Create page, by id, in the order picked; one the caller may not see is left out\nMap byId = docs.collectEntries { [(it.id): it] }\nList found = mode == 'ids' ? askedIds.collect { byId[it] }.findAll { it != null } : docs.findAll { Map d ->\n  (!wantTypes || (str(d.documentType) in wantTypes)) &&\n  (!wantCps || cpNames(d).any { it in wantCps }) &&\n  (from == null || { LocalDate e = dayOf(d.endDate); e != null && !e.isBefore(from) && !e.isAfter(to) }())\n}\n// with a window, soonest renewal first; else newest first\nfound = mode == 'ids' ? found : from != null ? found.sort { a, b -> (dayOf(a.endDate) <=> dayOf(b.endDate)) ?: (str(a.name) <=> str(b.name)) }\n                     : found.sort { a, b -> ((num(b.createdOn) ?: 0L) <=> (num(a.createdOn) ?: 0L)) ?: (str(a.name) <=> str(b.name)) }\nString kindWords = typeKeys.size() == 1 ? TYPE_PLURAL[typeKeys[0]] : (low.contains('contract') ? 'contracts' : 'documents')\nString cpWords = wantCps.size() == 1 ? (' with ' + wantCps[0]) : ''\nString what = kindWords + cpWords + (windowWords ? ' that end or renew ' + windowWords : '')\n// the table's name: the search's name, one counterparty, one type, else the request (legal-review-table.r.clavia-names-the-table-in-this-order)\nString title = windowWords ? (kindWords.capitalize() + ' renewing ' + windowWords) : wantCps.size() == 1 ? (wantCps[0] + ' ' + (typeKeys.size() == 1 ? kindWords : 'contracts'))\n  : typeKeys.size() == 1 ? ('Signed ' + kindWords) : question.replaceAll(/[?.!]+$/, '')\nif (title.length() > 100) title = title.substring(0, 100)\nif (!found) return [ok: true, mode: mode, found: [], total: 0, title: title, words: 'I couldn’t find any ' + what + ' in the Repository.', columns: proposed, questionColumn: questionColumn, topics: topicsFound]\nif (found.size() > 10000) return [ok: false, reason: 'TOO_MANY', message: 'I found ' + String.format('%,d', found.size()) + ' documents, more than a table can hold (10,000). Narrow it by type, counterparty or dates.', total: found.size()]\nMap FMT = [pdf: 'pdf', doc: 'doc', docx: 'docx']\nList out = found.collect { Map d ->\n  String f = str(d.fileFormat).toLowerCase().replace('.', '')\n  String n = str(d.name)\n  if (!FMT[f]) { def x = (n =~ /\\.(pdf|docx?)$/); f = x.find() ? x.group(1).toLowerCase() : 'pdf' }\n  Map file = asMap(d.file)\n  [id: d.id, name: n, fileKind: f, counterparty: cpNames(d) ? cpNames(d)[0] : '', type: str(d.documentType), signedDate: str(d.signedDate), endDate: str(d.endDate),\n   file: str(file.key) ?: str(file.url) ?: str(file.name)]\n}\nString n = String.format('%,d', out.size())\nString foundWords = 'Found ' + n + ' ' + (out.size() == 1 ? kindWords.replaceAll(/s$/, '') : kindWords) + cpWords + (windowWords ? ' that end or renew ' + windowWords : '') + ' in the Repository' +\n  (from != null ? '. Sorted them by renewal date, soonest first.' : '')\nreturn [ok: true, mode: mode, found: out, total: out.size(), title: title, words: foundWords, columns: proposed, questionColumn: questionColumn, topics: topicsFound]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          gate: whoIsAskingA,
          question: t.question,
          mode: t.mode,
          today: t.today,
          ids: t.ids.map((v) => v),
          pages: [],
        },
      }, { disableLogging: false });
      // Condition
      if (and(
        eq(theColumnsTheWords.result.ok, false),
      )) {
        // Callable
        return {
          success: false,
          reason: theColumnsTheWords.result.reason,
          message: theColumnsTheWords.result.message,
          total: theColumnsTheWords.result.total,
        };
      }
      // Callable
      return {
        success: true,
        mode: theColumnsTheWords.result.mode,
        found: theColumnsTheWords.result.found.map((v) => v),
        total: theColumnsTheWords.result.total,
        title: theColumnsTheWords.result.title,
        words: theColumnsTheWords.result.words,
        columns: theColumnsTheWords.result.columns.map((v) => v),
        questionColumn: theColumnsTheWords.result.questionColumn,
        topics: theColumnsTheWords.result.topics.map((v) => v),
      };
    }
    // How many documents the Repository holds
    const howManyDocumentsThe = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
      object_type: "legal_repository_document",
    }, { disableLogging: false });
    // The pages to read, 5,000 at a time (at most 15,000: past 10,000 a search is refused anyway)
    const thePagesToRead = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: true,
        properties: {
          offsets: {
            type: "array",
            items: {
              type: "integer",
            },
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        properties: {
          count: {
            type: "integer",
          },
        },
      },
      code: "int c = 0\ntry { c = (binding.hasVariable('count') && count != null) ? (count as int) : 0 } catch (Exception e) { c = 0 }\nList o = []\nfor (int i = 0; i < Math.min(Math.max(c, 1), 15000); i += 5000) o << i\nresult = [offsets: o]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        count: howManyDocumentsThe.count,
      },
    }, { disableLogging: false });
    // Read the Repository
    const readTheRepository = op("variable_by_unifyapps", "variable_by_unifyapps_create_list", {
      createList: {
        "ua:type": "mappedArray",
      },
      "ua:title": "pages",
      "ua:list_type": "OBJECT",
    }, { disableLogging: false });
    // Loop
    for (const loop of each(thePagesToRead.result.offsets, {
      repeatMode: "SINGLE",
      captureIterations: true,
    })) {
      // One page of the Repository
      const onePageOfThe = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        shouldSearchInAnalyticsStore: false,
        object_type: "legal_repository_document",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        sortBy: [
          {
            field: "id",
            order: "ASC",
          },
        ],
        translationsOption: "DEFAULT",
        page: {
          limit: 5000,
          offset: loop,
          paginateBy: "OFFSET",
        },
        fields: [
          "id",
          "properties.name",
          "properties.counterpartyName",
          "properties.counterpartyNames",
          "properties.owner",
          "properties.sharedWith",
          "properties.generalAccess",
          "properties.documentType",
          "properties.endDate",
          "properties.signedDate",
          "properties.createdOn",
          "properties.fileFormat",
          "properties.deleteHeldAt",
          "properties.waiting",
          "properties.file",
        ],
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: true });
      // Variable by UnifyApps
      op("variable_by_unifyapps", "variable_by_unifyapps_add_item_to_list", {
        itemToAdd: {
          rows: onePageOfThe.objects.map((v) => v),
        },
        insertLocation: "END",
        captureAddedItem: false,
        listName: readTheRepository.items[0],
      }, { disableLogging: true });
    }
    // What was found, and the columns
    const whatWasFoundAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
          mode: {
            type: "string",
          },
          found: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          total: {
            type: "number",
          },
          title: {
            type: "string",
          },
          words: {
            type: "string",
          },
          columns: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          questionColumn: {
            type: "object",
            additionalProperties: true,
          },
          topics: {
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
          question: {
            type: "string",
          },
          mode: {
            type: "string",
          },
          today: {
            type: "string",
          },
          pages: {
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
        },
      },
      code: "// ---- LB | Review Table Start: a question read as a Repository search, and the columns that answer it\n// (legal-review-table.start-from-a-question, legal-review-table.search-for-documents, kind.review-column-topic) ----\nimport java.time.*\ndef asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\ndef str = { Object x -> x == null ? '' : x.toString().trim() }\ndef isOn = { Object o -> o == true || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef asList = { Object x ->\n  if (x instanceof String && str(x).startsWith('[')) { try { x = new groovy.json.JsonSlurper().parseText(str(x)) } catch (Exception e) { x = [] } }\n  (x instanceof Collection) ? (x as List) : []\n}\ndef num = { Object x -> if (x instanceof Number) return ((Number) x).longValue(); try { return Long.parseLong(str(x)) } catch (Exception e) { return null } }\ndef fail = { String reason, String message -> [ok: false, reason: reason, message: message] }\nMap gate = asMap(v('gate'))\nif (!isOn(gate.success)) return fail(str(gate.reason) ?: 'FAILED', str(gate.message) ?: 'Could not check who you are.')\nString uid = str(gate.myId)\nboolean admin = isOn(gate.isLegalAdmin)\nString question = str(v('question')).replaceAll(/\\s+/, ' ')\nif (!question) return fail('BAD_INPUT', 'Ask a question first.')\nString mode = str(v('mode')) ?: 'find'\nif (mode != 'ids' && question.length() > 2000) return fail('BAD_INPUT', 'A question is at most 2,000 characters.')\nString low = question.toLowerCase()\nLocalDate today\ntry { today = LocalDate.parse(str(v('today'))) } catch (Exception e) { today = LocalDate.now(ZoneOffset.UTC) }\n\n// ---- the columns a topic or question needs (kind.review-column-topic, matched from the words) ----\ndef col = { String name, String type, String prompt, List opts = [] -> [name: name, answerType: type, prompt: prompt, options: opts.collect { [label: it] }] }\nList TOPICS = [\n  [key: 'renewal-notice-deadlines', re: /renew|notice|deadline|expir/, cols: [\n    col('Renewal date', 'date', 'When does the agreement next renew or end?'),\n    col('Notice period', 'number', 'How many days’ notice stops it renewing?'),\n    col('Notice deadline', 'date', 'The last day we can give notice to stop it renewing: @Renewal date minus @Notice period')]],\n  [key: 'auto-renews', re: /automatic|auto-?renew|renews? (by )?itself|evergreen/, cols: [col('Auto-renews', 'yes-no', 'Does the agreement renew automatically?')]],\n  [key: 'end-date', re: /end date|term end|when (does|do) .* end|expiry date|ends? (on|in|before|after)/, cols: [col('End date', 'date', 'When does the term end?')]],\n  [key: 'liability-caps', re: /liabilit|\\bcaps?\\b/, cols: [col('Liability cap', 'free-text', 'What is the cap on liability?')], amount: [col('Cap amount', 'currency', 'What is the amount of the liability cap?')]],\n  [key: 'change-of-control', re: /change of control|acqui|merger/, cols: [col('Change of control', 'pick-one', 'What does the agreement say about a change of control?', ['Consent needed', 'Notice only', 'Not addressed'])]],\n  [key: 'assignment', re: /assign|transfer(ring)? the (contract|agreement)/, cols: [col('Assignment', 'free-text', 'Can the agreement be assigned or transferred, and on what terms?')]],\n  [key: 'termination', re: /terminat|end(ing)? early|\\bexit|walk(ing)? away/, cols: [\n    col('Termination rights', 'free-text', 'What rights does each side have to end the agreement early?'),\n    col('Exit without cause', 'pick-one', 'Who may end the agreement without cause?', ['Us only', 'Either party', 'Neither'])]],\n  [key: 'governing-law', re: /governing law|jurisdiction|what law|which law/, cols: [col('Governing law', 'free-text', 'Which law governs the agreement?')]],\n  [key: 'payment', re: /payment|invoic/, cols: [col('Payment terms', 'free-text', 'What are the payment terms?')]],\n  [key: 'fees-value-spend', re: /\\bfees?\\b|\\bvalue\\b|\\bspend/, cols: [col('Annual value', 'currency', 'What is the annual value of the agreement?')]],\n  [key: 'insurance', re: /insurance/, cols: [col('Insurance', 'free-text', 'What insurance must each side hold?')]],\n  [key: 'audit', re: /\\baudit/, cols: [col('Audit rights', 'free-text', 'What audit rights does the agreement give?')]],\n  [key: 'service-levels', re: /service level|\\bslas?\\b/, cols: [col('Service levels', 'free-text', 'What service levels does the agreement set?')]],\n  [key: 'parties', re: /counterpart|\\bparties\\b/, cols: [col('Counterparty', 'free-text', 'Who is the other party to the agreement?'), col('Parties', 'free-text', 'Who are the parties to the agreement?')]],\n  [key: 'our-side', re: /our side|\\bbuyer\\b|\\bseller\\b/, cols: [col('Our side', 'pick-one', 'Are we the buyer or the seller?', ['Buyer', 'Seller'])]],\n  [key: 'start-date-initial-term', re: /start date|initial term|effective date|commence/, cols: [col('Start date', 'date', 'When does the agreement start?'), col('Initial term', 'number', 'How long is the initial term, in months?')]],\n  [key: 'signed-by-both', re: /signed by both|countersign|fully signed|both parties signed/, cols: [col('Signed by both', 'yes-no', 'Is the agreement signed by both parties?')]],\n  [key: 'sub-processors', re: /sub-?processor/, cols: [col('Sub-processors', 'free-text', 'What does the agreement say about sub-processors?')]],\n  [key: 'breach-notice', re: /breach notice|notif\\w* .*breach|breach notif/, cols: [col('Breach notice', 'free-text', 'How soon must a data breach be notified?')]],\n  [key: 'data-location', re: /data location|where .*data|data (is )?(stored|held|kept)/, cols: [col('Data location', 'free-text', 'Where may the data be stored?')]],\n  [key: 'deletion-on-exit', re: /delet\\w* .*(exit|end|termination)|return or delet/, cols: [col('Deletion on exit', 'free-text', 'What happens to the data when the agreement ends?')]],\n  [key: 'international-transfers', re: /international transfer|transfers? (of data )?(outside|abroad)|cross-border/, cols: [col('International transfers', 'free-text', 'What does the agreement say about transferring data abroad?')]],\n  [key: 'summary', re: /summar/, cols: [col('Summary', 'free-text', 'Summarise the agreement in one line.')]],\n]\nList proposed = []\nList topicsFound = []\nTOPICS.each { Map tp ->\n  if (!(low =~ tp.re).find()) return\n  topicsFound << tp.key\n  List cs = asList(tp.cols) + ((tp.amount && (low =~ /amount|how much|what is the cap/).find()) ? asList(tp.amount) : [])\n  cs.each { Map c -> if (!proposed.any { str(it.name).toLowerCase() == str(c.name).toLowerCase() }) proposed << (c + [key: 'k' + proposed.size()]) }\n}\n// the column that holds the person's own question (kind.review-column-topic.anything-else): a short name from the question,\n// up to three words with the question words left out, and the question as its prompt\nList QUESTION_WORDS = ['what', 'which', 'who', 'whom', 'whose', 'when', 'where', 'why', 'how', 'is', 'are', 'was', 'were', 'does', 'do', 'did', 'can', 'could', 'should', 'would', 'will',\n  'the', 'a', 'an', 'of', 'in', 'on', 'for', 'to', 'and', 'or', 'this', 'that', 'there', 'any', 'it', 'its', 'be', 'has', 'have', 'had', 'by', 'with', 'under', 'our', 'we', 'us', 'me', 'my',\n  'agreement', 'agreements', 'document', 'documents', 'contract', 'contracts', 'not', 'no', 'them', 'they', 'their', 'all', 'every', 'each']\nList qw = question.replaceAll(/[^A-Za-z0-9\\- ]/, ' ').split(/\\s+/).findAll { it && !(it.toLowerCase() in QUESTION_WORDS) }\nString qName = qw ? qw.take(3).join(' ') : 'Your question'\nqName = qName.substring(0, 1).toUpperCase() + qName.substring(1)\nif (proposed.any { str(it.name).toLowerCase() == qName.toLowerCase() }) qName = qName + ' (question)'\nMap questionColumn = [key: 'question', name: qName, answerType: 'free-text', prompt: question, options: [], answersTheQuestion: true]\n\nif (mode == 'columns') return [ok: true, mode: 'columns', columns: proposed, topics: topicsFound, questionColumn: questionColumn]\n\n// ---- the search: a type, counterparties and a date window read from the words (legal-review-table.search-for-documents) ----\nMap TYPE_WORDS = [\n  one_way_nda: /one[- ]way (nda|non-disclosure|confidentiality)/, mutual_nda: /mutual (nda|non-disclosure|confidentiality)/,\n  nda: /\\bndas?\\b|non-disclosure|confidentiality agreement/, dpa: /\\bdpas?\\b|data processing (agreement|addend)/,\n  msa: /\\bmsas?\\b|master (services )?agreement/, sow: /\\bsows?\\b|statements? of work/, order_form: /order forms?/,\n  notice_of_non_renewal: /notices? of non-renewal/]\nMap TYPE_PLURAL = [one_way_nda: 'one-way NDAs', mutual_nda: 'mutual NDAs', nda: 'NDAs', dpa: 'DPAs', msa: 'master agreements', sow: 'statements of work', order_form: 'order forms',\n  notice_of_non_renewal: 'notices of non-renewal']\nList typeKeys = TYPE_WORDS.findAll { k, re -> (low =~ re).find() }.collect { it.key }\nif ('one_way_nda' in typeKeys || 'mutual_nda' in typeKeys) typeKeys -= ['nda']\nSet wantTypes = [] as Set\ntypeKeys.each { String k -> if (k == 'nda') wantTypes.addAll(['mutual_nda', 'one_way_nda']) else wantTypes << k }\n\n// who may see a document (as the Repository list: Legal Admins, its owner, its viewers, everyone when General access is Everyone)\ndef rowOf = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\nList docs = asList(v('pages')).collectMany { asList(asMap(it).rows) }.collect { rowOf(it) }.findAll { Map d ->\n  d.id && !isOn(d.waiting) && num(d.deleteHeldAt) == null &&\n    (admin || (uid && str(d.owner) == uid) || asList(d.sharedWith).collect { str(it) }.contains(uid) || str(d.generalAccess) == 'everyone')\n}\ndef cpNames = { Map d ->\n  List l = asList(d.counterpartyNames).collect { str(it) }.findAll { it }\n  l ?: (str(d.counterpartyName) ? [str(d.counterpartyName)] : [])\n}\n// a counterparty named in full, or by a word that starts exactly one counterparty's name\nSet allCps = docs.collectMany { cpNames(it) } as Set\nList qWords = (low.replaceAll(/[^\\p{L}\\p{N}]+/, ' ').trim().split(/\\s+/) as List).findAll { it.length() >= 3 && !(it in QUESTION_WORDS) }\nSet wantCps = allCps.findAll { String c -> String n = c.toLowerCase().replaceAll(/[^\\p{L}\\p{N}]+/, ' ').trim(); n && low.contains(n) } as Set\nif (!wantCps) {\n  qWords.each { String w ->\n    List starts = allCps.findAll { String c -> c.toLowerCase().startsWith(w) } as List\n    if (starts.size() == 1) wantCps << starts[0]\n  }\n}\n// the date window, counted from the asker's own day\nLocalDate from = null, to = null\nString windowWords = ''\nboolean aboutDates = (low =~ /renew|expir|\\bend(s|ing)?\\b|\\bdue\\b/).find()\ndef m1 = (low =~ /(?:next|within|coming)\\s+(\\d+)\\s+(day|week|month|year)s?/)\nList MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december']\nif (aboutDates) {\n  if (m1.find()) {\n    int n = m1.group(1) as int; String u = m1.group(2)\n    from = today; to = u == 'day' ? today.plusDays(n) : u == 'week' ? today.plusWeeks(n) : u == 'month' ? today.plusMonths(n) : today.plusYears(n)\n    windowWords = 'in the next ' + n + ' ' + u + (n == 1 ? '' : 's')\n  } else if ((low =~ /this year/).find()) { from = today; to = LocalDate.of(today.year, 12, 31); windowWords = 'this year' }\n  else if ((low =~ /next year/).find()) { from = LocalDate.of(today.year + 1, 1, 1); to = LocalDate.of(today.year + 1, 12, 31); windowWords = 'next year' }\n  else if ((low =~ /next month/).find()) { LocalDate f = today.plusMonths(1).withDayOfMonth(1); from = f; to = f.plusMonths(1).minusDays(1); windowWords = 'next month' }\n  else if ((low =~ /next quarter/).find()) { int q = (int) ((today.monthValue - 1) / 3); LocalDate f = LocalDate.of(today.year, q * 3 + 1, 1).plusMonths(3); from = f; to = f.plusMonths(3).minusDays(1); windowWords = 'next quarter' }\n  else if ((low =~ /\\bin (20\\d\\d)\\b/).find()) { int y = ((low =~ /\\bin (20\\d\\d)\\b/)[0][1]) as int; from = LocalDate.of(y, 1, 1); to = LocalDate.of(y, 12, 31); windowWords = 'in ' + y }\n  else {\n    def mm = (low =~ /\\bin (january|february|march|april|may|june|july|august|september|october|november|december)(?:\\s+(20\\d\\d))?/)\n    if (mm.find()) {\n      int mo = MONTHS.indexOf(mm.group(1)) + 1; int y = mm.group(2) ? (mm.group(2) as int) : (mo >= today.monthValue ? today.year : today.year + 1)\n      from = LocalDate.of(y, mo, 1); to = from.plusMonths(1).minusDays(1); windowWords = 'in ' + mm.group(1).capitalize() + ' ' + y\n    } else if ((low =~ /\\bsoon\\b|renewals|expiring|renewing|coming up/).find()) { from = today; to = today.plusDays(90); windowWords = 'in the next 90 days' }\n  }\n}\ndef dayOf = { Object x -> try { return LocalDate.parse(str(x)) } catch (Exception e) { return null } }\nList askedIds = asList(v('ids')).collect { str(it) }.findAll { it }.unique()\n// the ids may come as the question's words too (comma separated), for a data source that does not pass ids\nif (mode == 'ids' && !askedIds) askedIds = (question.split(/[,\\s]+/) as List).collect { str(it) }.findAll { it ==~ /e_[0-9a-f]+/ }.unique()\nif (mode == 'ids' && askedIds.size() > 10000) return fail('TOO_MANY', 'A table holds at most 10,000 documents.')\n// mode ids: the Repository documents picked on the Create page, by id, in the order picked; one the caller may not see is left out\nMap byId = docs.collectEntries { [(it.id): it] }\nList found = mode == 'ids' ? askedIds.collect { byId[it] }.findAll { it != null } : docs.findAll { Map d ->\n  (!wantTypes || (str(d.documentType) in wantTypes)) &&\n  (!wantCps || cpNames(d).any { it in wantCps }) &&\n  (from == null || { LocalDate e = dayOf(d.endDate); e != null && !e.isBefore(from) && !e.isAfter(to) }())\n}\n// with a window, soonest renewal first; else newest first\nfound = mode == 'ids' ? found : from != null ? found.sort { a, b -> (dayOf(a.endDate) <=> dayOf(b.endDate)) ?: (str(a.name) <=> str(b.name)) }\n                     : found.sort { a, b -> ((num(b.createdOn) ?: 0L) <=> (num(a.createdOn) ?: 0L)) ?: (str(a.name) <=> str(b.name)) }\nString kindWords = typeKeys.size() == 1 ? TYPE_PLURAL[typeKeys[0]] : (low.contains('contract') ? 'contracts' : 'documents')\nString cpWords = wantCps.size() == 1 ? (' with ' + wantCps[0]) : ''\nString what = kindWords + cpWords + (windowWords ? ' that end or renew ' + windowWords : '')\n// the table's name: the search's name, one counterparty, one type, else the request (legal-review-table.r.clavia-names-the-table-in-this-order)\nString title = windowWords ? (kindWords.capitalize() + ' renewing ' + windowWords) : wantCps.size() == 1 ? (wantCps[0] + ' ' + (typeKeys.size() == 1 ? kindWords : 'contracts'))\n  : typeKeys.size() == 1 ? ('Signed ' + kindWords) : question.replaceAll(/[?.!]+$/, '')\nif (title.length() > 100) title = title.substring(0, 100)\nif (!found) return [ok: true, mode: mode, found: [], total: 0, title: title, words: 'I couldn’t find any ' + what + ' in the Repository.', columns: proposed, questionColumn: questionColumn, topics: topicsFound]\nif (found.size() > 10000) return [ok: false, reason: 'TOO_MANY', message: 'I found ' + String.format('%,d', found.size()) + ' documents, more than a table can hold (10,000). Narrow it by type, counterparty or dates.', total: found.size()]\nMap FMT = [pdf: 'pdf', doc: 'doc', docx: 'docx']\nList out = found.collect { Map d ->\n  String f = str(d.fileFormat).toLowerCase().replace('.', '')\n  String n = str(d.name)\n  if (!FMT[f]) { def x = (n =~ /\\.(pdf|docx?)$/); f = x.find() ? x.group(1).toLowerCase() : 'pdf' }\n  Map file = asMap(d.file)\n  [id: d.id, name: n, fileKind: f, counterparty: cpNames(d) ? cpNames(d)[0] : '', type: str(d.documentType), signedDate: str(d.signedDate), endDate: str(d.endDate),\n   file: str(file.key) ?: str(file.url) ?: str(file.name)]\n}\nString n = String.format('%,d', out.size())\nString foundWords = 'Found ' + n + ' ' + (out.size() == 1 ? kindWords.replaceAll(/s$/, '') : kindWords) + cpWords + (windowWords ? ' that end or renew ' + windowWords : '') + ' in the Repository' +\n  (from != null ? '. Sorted them by renewal date, soonest first.' : '')\nreturn [ok: true, mode: mode, found: out, total: out.size(), title: title, words: foundWords, columns: proposed, questionColumn: questionColumn, topics: topicsFound]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        gate: whoIsAskingA,
        question: t.question,
        mode: t.mode,
        today: t.today,
        ids: t.ids.map((v) => v),
        pages: readTheRepository.items.map((v) => v),
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(whatWasFoundAnd.result.ok, false),
    )) {
      // Callable
      return {
        success: false,
        reason: whatWasFoundAnd.result.reason,
        message: whatWasFoundAnd.result.message,
        total: whatWasFoundAnd.result.total,
      };
    }
    // Callable
    return {
      success: true,
      mode: whatWasFoundAnd.result.mode,
      found: whatWasFoundAnd.result.found.map((v) => v),
      total: whatWasFoundAnd.result.total,
      title: whatWasFoundAnd.result.title,
      words: whatWasFoundAnd.result.words,
      columns: whatWasFoundAnd.result.columns.map((v) => v),
      questionColumn: whatWasFoundAnd.result.questionColumn,
      topics: whatWasFoundAnd.result.topics.map((v) => v),
    };
  },
);
