import { automation, callable, op, RUN, TRIGGER, USER, and, eq, exists } from "@ua/automations";

export default automation(
  {
    name: "Legal Document | Compare",
    description: "A read-only redline between any two versions, kept as a new document or a new version with its PDF.",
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
        additionalProperties: false,
        properties: {
          documentId: {
            type: "string",
          },
          error: {
            type: "string",
          },
          ok: {
            type: "boolean",
          },
          summary: {
            type: "string",
          },
          title: {
            type: "string",
          },
          versionN: {
            type: "integer",
          },
        },
        required: [],
        type: "object",
      },
      setup: {
        additionalProperties: false,
        properties: {
          caseId: {
            description: "Filled in by the platform for the agent; leave it out",
            title: "Chat",
            type: "string",
          },
          fromDocumentId: {
            title: "Old document",
            type: "string",
          },
          fromVersion: {
            title: "Old version",
            type: "integer",
          },
          name: {
            title: "Name",
            type: "string",
          },
          saveAs: {
            description: "document (default) | version",
            title: "Save as",
            type: "string",
          },
          toDocumentId: {
            title: "New document",
            type: "string",
          },
          toVersion: {
            title: "New version",
            type: "integer",
          },
        },
        required: [
          "fromDocumentId",
          "toDocumentId",
        ],
        type: "object",
      },
    }),
  },
  (t) => {
    let callable3;
    let callable4;
    let storage5;

    // Storage
    const storage = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_key", "default"),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_intake_settings",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        limit: 1,
        paginateBy: "OFFSET",
      },
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Storage
    const storage2 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", t.fromDocumentId),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_document",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        limit: 1,
        paginateBy: "OFFSET",
      },
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Storage
    const storage3 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("id", t.toDocumentId),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_document",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        limit: 1,
        paginateBy: "OFFSET",
      },
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Groovy
    const groovy = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          error: {
            type: "string",
          },
          fromN: {
            type: "integer",
          },
          fromPath: {
            type: "string",
          },
          ok: {
            type: "boolean",
          },
          syncFirst: {
            type: "boolean",
          },
          toN: {
            type: "integer",
          },
          toPath: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          fromDoc: {
            additionalProperties: true,
            type: "object",
          },
          params: {
            additionalProperties: true,
            type: "object",
          },
          toDoc: {
            additionalProperties: true,
            type: "object",
          },
          teams: {
            items: {
              type: "string",
            },
            type: "array",
          },
          legalAccess: {
            additionalProperties: true,
            type: "object",
          },
        },
        required: [],
        type: "object",
      },
      code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\ndef esc = { String t -> (t ?: '').replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;') }\ndef unesc = { String t -> (t ?: '').replaceAll(/\\\\([\\\\`*_{}\\[\\]()#+\\-.!>|~])/, '$1') }\ndef bare = { String t -> unesc(t).replaceAll(/\\*\\*(.+?)\\*\\*/, '$1').replaceAll(/__(.+?)__/, '$1').replaceAll(/(?<![*\\w])\\*(?!\\s)(.+?)(?<!\\s)\\*(?!\\w)/, '$1').replaceAll(/`([^`]+)`/, '$1') }\ndef inline = { String t -> esc(unesc(t)).replaceAll(/\\*\\*(.+?)\\*\\*/, '<strong>$1</strong>').replaceAll(/__(.+?)__/, '<strong>$1</strong>')\n    .replaceAll(/(?<![*\\w])\\*(?!\\s)(.+?)(?<!\\s)\\*(?!\\w)/, '<em>$1</em>').replaceAll(/`([^`]+)`/, '<code>$1</code>') }\n// one markdown text as typed lines: t is h1-h3, p, ol, li, th or tr (a table row, its cells in `cells`)\ndef mdLines = { String md ->\n    List out = [], buf = []\n    def flush = { if (buf) { out << [t: 'p', v: buf.join(' ').trim()]; buf = [] } }\n    (md ?: '').split(/\\r?\\n/).each { String line ->\n        String s = line.trim()\n        def m\n        if (!s) { flush(); return }\n        if ((m = s =~ /^(#{1,6})\\s+(.*)$/)) { flush(); out << [t: 'h' + Math.min(m[0][1].length(), 3), v: m[0][2].trim()]; return }\n        if (s.startsWith('|')) {\n            flush()\n            List cells = s.replaceAll(/^\\|/, '').replaceAll(/\\|$/, '').split(/\\|/).collect { it.trim() }\n            if (cells && cells.every { it ==~ /:?-{2,}:?/ }) { if (out && out[-1].t == 'tr') out[-1].t = 'th'; return }\n            out << [t: 'tr', v: cells.join(' | '), cells: cells]; return\n        }\n        if ((m = s =~ /^(\\d+)[.)]\\s+(.*)$/)) { flush(); out << [t: 'ol', v: m[0][2], n: m[0][1]]; return }\n        if ((m = s =~ /^[-*+]\\s+(.*)$/)) { flush(); out << [t: 'li', v: m[0][1]]; return }\n        buf << s\n    }\n    flush()\n    out\n}\ndef blockText = { Object b -> Map m = asMap(b); m.content instanceof String ? (String) m.content : str(m.text) }\ndef docLines = { List blocks -> List out = []; blocks.each { out.addAll(mdLines(blockText(it))) }; out }\n// a document's text as paragraphs to compare: a list item keeps its number, a table row reads as its cells\ndef docParas = { List blocks -> docLines(blocks).collect { Map l ->\n    String t = str(l.t) ==~ /h[1-3]/ ? str(l.t) : 'p'\n    String v = str(l.t) == 'ol' ? (str(l.n) + '. ' + bare(str(l.v))) : str(l.t) == 'li' ? ('• ' + bare(str(l.v))) : bare(str(l.v))\n    [t: t, v: v] } }\nString CELL = 'border:1px solid #9a9a9a;padding:4px 8px;vertical-align:top'\ndef linesHtml = { List lines ->\n    StringBuilder sb = new StringBuilder(); String open = ''\n    def close = { if (open) { sb.append('</' + open + '>'); open = '' } }\n    lines.each { Map l ->\n        String t = str(l.t)\n        String want = t == 'ol' ? 'ol' : t == 'li' ? 'ul' : (t == 'tr' || t == 'th') ? 'table' : ''\n        if (want != open) { close(); if (want) { sb.append(want == 'table' ? '<table style=\"border-collapse:collapse;margin:6px 0\">' : ('<' + want + '>')); open = want } }\n        if (t == 'tr' || t == 'th') { String tag = t == 'th' ? 'th' : 'td'\n            sb.append('<tr>' + asList(l.cells).collect { '<' + tag + ' style=\"' + CELL + '\">' + inline(str(it)) + '</' + tag + '>' }.join('') + '</tr>') }\n        else if (t == 'ol' || t == 'li') sb.append('<li>' + inline(str(l.v)) + '</li>')\n        else if (t ==~ /h[1-3]/) sb.append('<' + t + '>' + inline(str(l.v)) + '</' + t + '>')\n        else sb.append('<p>' + inline(str(l.v)) + '</p>')\n    }\n    close()\n    sb.toString()\n}\n// a page Word and the PDF converter both read: the colours of a redline sit on each mark, the only styling they keep\ndef page = { String title, String body -> '<!DOCTYPE html><html><head><meta charset=\"utf-8\"><title>' + esc(title) + '</title><style>' +\n    'body{font-family:Calibri,Arial,sans-serif;font-size:11pt;line-height:1.45;color:#1d1d1f}h1{font-size:18pt}h2{font-size:13pt}h3{font-size:11.5pt}</style></head><body>' +\n    body.replaceAll(/<ins(?=[\\s>])/, '<ins style=\"color:#1e7a4f;text-decoration:underline\"').replaceAll(/<del(?=[\\s>])/, '<del style=\"color:#b3261e;text-decoration:line-through\"') +\n    '</body></html>' }\n\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef pickVersion = { Map d, Object nRaw ->\n    List vs = asList(d.versions).collect { asMap(it) }\n    if (!vs) return [ok: false, error: (str(d.title) ?: 'the document') + ' has no versions yet']\n    int latest = vs.size()\n    int n = num(nRaw) != null ? (num(nRaw) as int) : latest\n    if (n < 1 || n > latest) return [ok: false, error: 'no version ' + n + ' of ' + str(d.title) + ' (it has ' + latest + ')']\n    Map v = vs[n - 1]\n    // RQ-1542: the newest version whose naming was refused (an app-only legal user before the legal-access fix) is the doc as it\n    // is now: not a PDF, a signed copy, a comparison kept only as its list, or words kept because the doc could not be written\n    def unnamedAt = { int k -> Map w = asMap(vs[k - 1]); k == latest && num(w.docVersion) == null && !str(w.text) && !asList(w.redline) && w.pdf != true && !str(w.signedCopy) }\n    // LB-561: a version added once every version is editable keeps its own editable doc (artifactId on its entry) and is\n    // read from it as it stands now, edits included. A version stored before keeps today's rule on the doc the versions\n    // stored before share: the one the last of them keeps as its own handle, else the row's; the newest with words there is\n    // that doc as it is now, an older one its snapshot as it was named\n    String ownAid = str(v.artifactId)\n    // a later version's own doc is the shared older doc only when it is the handle Add gave the last version stored before: its\n    // named revision there is later than this version's; a later version with a brand-new doc is never this version's words\n    Map laterOwn = ((n..<latest).collect { int k -> asMap(vs[k]) }.find { str(it.artifactId) }) ?: [:]\n    String oldAid = laterOwn ? ((num(laterOwn.docVersion) != null && num(v.docVersion) != null && num(laterOwn.docVersion) > num(v.docVersion)) ? str(laterOwn.artifactId) : '') : str(d.artifactId)\n    boolean text = ownAid ? true : ((num(v.docVersion) != null || unnamedAt(n)) && oldAid as boolean)\n    boolean newestText = ownAid ? true : (text && !(n < latest && ((n..<latest).any { int k -> num(asMap(vs[k]).docVersion) != null || unnamedAt(k + 1) || str(asMap(vs[k]).artifactId) })))\n    // LB-590 (QA): an older version typed into before the next upload reads as its typed words, the snapshot Legal Document | Add\n    // kept on it (versions[n].edits, LB-459), as the page shows it; a version with its own doc (LB-561) is that doc as it stands\n    Object typedAt = num(asMap(v.edits).docVersion)\n    String path = !text ? '' : ownAid ? ('/api/doc/' + ownAid) : ('/api/doc/' + oldAid + (newestText ? '' : ('/snapshot?entityVersion=' + ((typedAt != null ? typedAt : num(v.docVersion)) as long))))\n    [ok: true, n: n, version: v, isText: text, path: path, isRedline: asList(v.redline) as boolean]\n}\ndef tabBlocks = { Object body -> List tabs = asList(asMap(asMap(body).doc).tabs); tabs ? asList(asMap(tabs[0]).blocks) : [] }\n\nMap p = asMap(binding.hasVariable('params') ? params : null)\nMap fd = row(binding.hasVariable('fromDoc') ? fromDoc : null), td = row(binding.hasVariable('toDoc') ? toDoc : null)\ndef fail = { String e -> [ok: false, error: e, fromPath: '', toPath: '', fromN: 0, toN: 0] }\n// a comparison is a new document, so only legal makes one (legal-document.add.r.who-may-add)\nif (!asList(binding.hasVariable('teams') ? teams : null).collect { str(it) }.contains(str(asMap(binding.hasVariable('legalAccess') ? legalAccess : null).legalTeamId) ?: '6ae6e719bb03e47586493e1c'))\n    return fail('Only legal can compare versions. Nothing was made.')\nif (!fd.id || !td.id) return fail('both documents are needed')\n// a removed document is not compared or written to (LB-194)\nfor (Map d : [fd, td]) { if (d.removed == true) return fail((str(d.title) ?: 'that document') + ' was removed') }\n// refused before either text is read (LB-194): it used to be found only after both reads\nif (str(p.saveAs) == 'version' && fd.id != td.id) return fail('a comparison is saved as a new version only within one document')\nMap a = pickVersion(fd, p.fromVersion), b = pickVersion(td, p.toVersion)\nif (!a.ok) return fail('old: ' + a.error)\nif (!b.ok) return fail('new: ' + b.error)\nif (fd.id == td.id && a.n == b.n) return fail('pick two different versions to compare')\n// a comparison is compared like any version once it has text (LB-480); one made before that has none, and a PDF has none\nfor (Map s : [a, b]) { if (!s.isText) return fail('v' + s.n + (s.isRedline ? ' is a comparison saved before comparisons could be edited: it has no text to compare' : ' is a file with no text (compare works on Word documents and text)')) }\n// LB-492 B1: a comparison saved as a new version writes over the document's text, so Word's words not taken in yet come in\n// first (Sync Now, as Open in Word does) when the document has a Word file\nMap tef = asMap(td.editorFile)\nboolean syncFirst = str(p.saveAs) == 'version' && str(tef.uniqueId) != '' && str(tef.gone).toLowerCase() != 'true'\nreturn [ok: true, error: '', fromPath: a.path, toPath: b.path, fromN: a.n, toN: b.n, syncFirst: syncFirst]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        fromDoc: storage2.objects[0],
        params: t,
        toDoc: storage3.objects[0],
        teams: USER.userGroups.map((v) => v),
        legalAccess: storage.objects[0].properties.legalAccess,
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(groovy.result.ok, "true"),
    )) {
      // Callable
      const callable = op("callables", "callables_call_automation", {
        automationId: `=IF(ISBLANK(${storage.objects[0].properties.automationIds.doc_api}), "6adf4d01dc9159704c386e3d", ${storage.objects[0].properties.automationIds.doc_api})`,
        runtimeConnections: {},
        synchronous: true,
        parameters: {
          body: {},
          method: "GET",
          path: groovy.result.fromPath,
        },
        version: "-1",
        executeOnSameVM: false,
      }, { disableLogging: false });
      // Callable
      const callable2 = op("callables", "callables_call_automation", {
        automationId: `=IF(ISBLANK(${storage.objects[0].properties.automationIds.doc_api}), "6adf4d01dc9159704c386e3d", ${storage.objects[0].properties.automationIds.doc_api})`,
        runtimeConnections: {},
        synchronous: true,
        parameters: {
          body: {},
          method: "GET",
          path: groovy.result.toPath,
        },
        version: "-1",
        executeOnSameVM: false,
      }, { disableLogging: false });
      // Groovy
      const groovy2 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          additionalProperties: false,
          properties: {
            at: {
              type: "string",
            },
            author: {
              type: "string",
            },
            cmp: {
              additionalProperties: true,
              type: "object",
            },
            documentId: {
              type: "string",
            },
            error: {
              type: "string",
            },
            fileName: {
              type: "string",
            },
            html: {
              type: "string",
            },
            isNew: {
              type: "boolean",
            },
            markedMarkdown: {
              type: "string",
            },
            name: {
              type: "string",
            },
            newMarkdown: {
              type: "string",
            },
            ok: {
              type: "boolean",
            },
            redline: {
              items: {
                additionalProperties: true,
                type: "object",
              },
              type: "array",
            },
            requestId: {
              type: "string",
            },
            summary: {
              type: "string",
            },
            title: {
              type: "string",
            },
          },
          required: [],
          type: "object",
        },
        input: {
          additionalProperties: false,
          properties: {
            fromDoc: {
              additionalProperties: true,
              type: "object",
            },
            fromN: {
              type: "integer",
            },
            fromRead: {
              additionalProperties: true,
              type: "object",
            },
            params: {
              additionalProperties: true,
              type: "object",
            },
            toDoc: {
              additionalProperties: true,
              type: "object",
            },
            toN: {
              type: "integer",
            },
            toRead: {
              additionalProperties: true,
              type: "object",
            },
          },
          required: [],
          type: "object",
        },
        code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\ndef esc = { String t -> (t ?: '').replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;') }\ndef unesc = { String t -> (t ?: '').replaceAll(/\\\\([\\\\`*_{}\\[\\]()#+\\-.!>|~])/, '$1') }\ndef bare = { String t -> unesc(t).replaceAll(/\\*\\*(.+?)\\*\\*/, '$1').replaceAll(/__(.+?)__/, '$1').replaceAll(/(?<![*\\w])\\*(?!\\s)(.+?)(?<!\\s)\\*(?!\\w)/, '$1').replaceAll(/`([^`]+)`/, '$1') }\ndef inline = { String t -> esc(unesc(t)).replaceAll(/\\*\\*(.+?)\\*\\*/, '<strong>$1</strong>').replaceAll(/__(.+?)__/, '<strong>$1</strong>')\n    .replaceAll(/(?<![*\\w])\\*(?!\\s)(.+?)(?<!\\s)\\*(?!\\w)/, '<em>$1</em>').replaceAll(/`([^`]+)`/, '<code>$1</code>') }\n// one markdown text as typed lines: t is h1-h3, p, ol, li, th or tr (a table row, its cells in `cells`)\ndef mdLines = { String md ->\n    List out = [], buf = []\n    def flush = { if (buf) { out << [t: 'p', v: buf.join(' ').trim()]; buf = [] } }\n    (md ?: '').split(/\\r?\\n/).each { String line ->\n        String s = line.trim()\n        def m\n        if (!s) { flush(); return }\n        if ((m = s =~ /^(#{1,6})\\s+(.*)$/)) { flush(); out << [t: 'h' + Math.min(m[0][1].length(), 3), v: m[0][2].trim()]; return }\n        if (s.startsWith('|')) {\n            flush()\n            List cells = s.replaceAll(/^\\|/, '').replaceAll(/\\|$/, '').split(/\\|/).collect { it.trim() }\n            if (cells && cells.every { it ==~ /:?-{2,}:?/ }) { if (out && out[-1].t == 'tr') out[-1].t = 'th'; return }\n            out << [t: 'tr', v: cells.join(' | '), cells: cells]; return\n        }\n        if ((m = s =~ /^(\\d+)[.)]\\s+(.*)$/)) { flush(); out << [t: 'ol', v: m[0][2], n: m[0][1]]; return }\n        if ((m = s =~ /^[-*+]\\s+(.*)$/)) { flush(); out << [t: 'li', v: m[0][1]]; return }\n        buf << s\n    }\n    flush()\n    out\n}\ndef blockText = { Object b -> Map m = asMap(b); m.content instanceof String ? (String) m.content : str(m.text) }\ndef docLines = { List blocks -> List out = []; blocks.each { out.addAll(mdLines(blockText(it))) }; out }\n// a document's text as paragraphs to compare: a list item keeps its number, a table row reads as its cells\n// what a reader sees of a markdown line, for comparing (LB-194): an image is not text, a link reads as\n// its words (a link with no words is a space, never its address), a <br> as a space, Word's hard break (a trailing backslash) as nothing; a table row reads\n// as its filled cells, and a row with none is left out\n// a version reads with its open tracked changes made: a deletion's words go, an insertion's stay, no mark is a word (LB-492)\ndef plain = { String t -> bare((t ?: '').replaceAll(/(?s)<del\\b[^>]*>.*?<\\/del>/, '').replaceAll(/<\\/?(?:ins|u|mark|span|p)\\b[^>]*>/, '')\n    .replaceAll(/!\\[[^\\]]*\\]\\([^)]*\\)/, '')\n    // Word keeps a hyperlink twice, as its address and then its words ([url](url)[here](url)): the address copy goes\n    .replaceAll(/\\[[^\\]]*\\]\\(([^)]*)\\)(?=\\[[^\\]]*\\]\\(\\1\\))/, ' ').replaceAll(/\\[([^\\]]*)\\]\\(([^)]*)\\)/) { all, txt, url -> txt ? txt : ' ' }\n    .replaceAll(/(?i)<br\\s*\\/?>/, ' ').replaceAll(/\\\\\\s*$/, '')).replaceAll(/\\s+/, ' ').trim() }\ndef docParas = { List blocks -> docLines(blocks).collect { Map l ->\n    String t = str(l.t) ==~ /h[1-3]/ ? str(l.t) : 'p'\n    String lt = str(l.t)\n    String v = lt == 'ol' ? (str(l.n) + '. ' + plain(str(l.v))) : lt == 'li' ? ('• ' + plain(str(l.v)))\n        : (lt == 'tr' || lt == 'th') ? asList(l.cells).collect { plain(str(it)) }.findAll { it }.join(' | ') : plain(str(l.v))\n    [t: t, v: v, line: l] }.findAll { str(it.v) && str(it.v) != '•' } }\nString CELL = 'border:1px solid #9a9a9a;padding:4px 8px;vertical-align:top'\ndef linesHtml = { List lines ->\n    StringBuilder sb = new StringBuilder(); String open = ''\n    def close = { if (open) { sb.append('</' + open + '>'); open = '' } }\n    lines.each { Map l ->\n        String t = str(l.t)\n        String want = t == 'ol' ? 'ol' : t == 'li' ? 'ul' : (t == 'tr' || t == 'th') ? 'table' : ''\n        if (want != open) { close(); if (want) { sb.append(want == 'table' ? '<table style=\"border-collapse:collapse;margin:6px 0\">' : ('<' + want + '>')); open = want } }\n        if (t == 'tr' || t == 'th') { String tag = t == 'th' ? 'th' : 'td'\n            sb.append('<tr>' + asList(l.cells).collect { '<' + tag + ' style=\"' + CELL + '\">' + inline(str(it)) + '</' + tag + '>' }.join('') + '</tr>') }\n        else if (t == 'ol' || t == 'li') sb.append('<li>' + inline(str(l.v)) + '</li>')\n        else if (t ==~ /h[1-3]/) sb.append('<' + t + '>' + inline(str(l.v)) + '</' + t + '>')\n        else sb.append('<p>' + inline(str(l.v)) + '</p>')\n    }\n    close()\n    sb.toString()\n}\n// a page Word and the PDF converter both read: the colours of a redline sit on each mark, the only styling they keep\ndef page = { String title, String body -> '<!DOCTYPE html><html><head><meta charset=\"utf-8\"><title>' + esc(title) + '</title><style>' +\n    'body{font-family:Calibri,Arial,sans-serif;font-size:11pt;line-height:1.45;color:#1d1d1f}h1{font-size:18pt}h2{font-size:13pt}h3{font-size:11.5pt}</style></head><body>' +\n    body.replaceAll(/<ins(?=[\\s>])/, '<ins style=\"color:#1e7a4f;text-decoration:underline\"').replaceAll(/<del(?=[\\s>])/, '<del style=\"color:#b3261e;text-decoration:line-through\"') +\n    '</body></html>' }\n\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef pickVersion = { Map d, Object nRaw ->\n    List vs = asList(d.versions).collect { asMap(it) }\n    if (!vs) return [ok: false, error: (str(d.title) ?: 'the document') + ' has no versions yet']\n    int latest = vs.size()\n    int n = num(nRaw) != null ? (num(nRaw) as int) : latest\n    if (n < 1 || n > latest) return [ok: false, error: 'no version ' + n + ' of ' + str(d.title) + ' (it has ' + latest + ')']\n    Map v = vs[n - 1]\n    // LB-561: a version added once every version is editable keeps its own editable doc (artifactId on its entry) and is\n    // read from it as it stands now, edits included. A version stored before keeps today's rule on the doc the versions\n    // stored before share: the one the last of them keeps as its own handle, else the row's; the newest with words there is\n    // that doc as it is now, an older one its snapshot as it was named\n    String ownAid = str(v.artifactId)\n    // a later version's own doc is the shared older doc only when it is the handle Add gave the last version stored before: its\n    // named revision there is later than this version's; a later version with a brand-new doc is never this version's words\n    Map laterOwn = ((n..<latest).collect { int k -> asMap(vs[k]) }.find { str(it.artifactId) }) ?: [:]\n    String oldAid = laterOwn ? ((num(laterOwn.docVersion) != null && num(v.docVersion) != null && num(laterOwn.docVersion) > num(v.docVersion)) ? str(laterOwn.artifactId) : '') : str(d.artifactId)\n    boolean text = ownAid ? true : (num(v.docVersion) != null && oldAid as boolean)\n    boolean newestText = ownAid ? true : (text && !(n < latest && ((n..<latest).any { int k -> num(asMap(vs[k]).docVersion) != null || str(asMap(vs[k]).artifactId) })))\n    String path = !text ? '' : ownAid ? ('/api/doc/' + ownAid) : ('/api/doc/' + oldAid + (newestText ? '' : ('/snapshot?entityVersion=' + (num(v.docVersion) as long))))\n    [ok: true, n: n, version: v, isText: text, path: path, isRedline: asList(v.redline) as boolean]\n}\ndef tabBlocks = { Object body -> List tabs = asList(asMap(asMap(body).doc).tabs); tabs ? asList(asMap(tabs[0]).blocks) : [] }\n\nMap p = asMap(binding.hasVariable('params') ? params : null)\nMap fd = row(binding.hasVariable('fromDoc') ? fromDoc : null), td = row(binding.hasVariable('toDoc') ? toDoc : null)\nint fromN = num(binding.hasVariable('fromN') ? fromN : null) as int, toN = num(binding.hasVariable('toN') ? toN : null) as int\nMap out = [ok: false, error: '', title: '', name: '', isNew: true, requestId: str(td.requestId), documentId: '', html: '', redline: [], cmp: [:], summary: '', fileName: '']\nMap fa = asMap(binding.hasVariable('fromRead') ? fromRead : null), ta = asMap(binding.hasVariable('toRead') ? toRead : null)\nif (fa.ok != true) { out.error = 'old: ' + str(fa.error); return out }\nif (ta.ok != true) { out.error = 'new: ' + str(ta.error); return out }\nList A = docParas(tabBlocks(fa.body)), Bl = docParas(tabBlocks(ta.body))\n// paragraphs lined up first (one that did not change is matched to itself), then each changed one word by word\ndef lcs = { List x, List y, Closure eq ->\n    int[][] t = new int[x.size() + 1][y.size() + 1]\n    for (int i = x.size() - 1; i >= 0; i--) for (int j = y.size() - 1; j >= 0; j--) t[i][j] = eq(x[i], y[j]) ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1])\n    List ops = []; int i = 0, j = 0\n    while (i < x.size() && j < y.size()) { if (eq(x[i], y[j])) { ops << ['=', i, j]; i++; j++ } else if (t[i + 1][j] >= t[i][j + 1]) { ops << ['-', i, -1]; i++ } else { ops << ['+', -1, j]; j++ } }\n    while (i < x.size()) { ops << ['-', i, -1]; i++ }\n    while (j < y.size()) { ops << ['+', -1, j]; j++ }\n    ops\n}\ndef words = { String t -> (t ?: '').split(/(?<=\\s)|(?=\\s)|(?=[.,;:!?])/).findAll { it != '' } as List }\n// two paragraphs word by word: a phrase replaced reads as the old phrase struck, then the new one (\"thirty (30)\" for\n// \"forty-five (45)\", not the words interleaved), so changes kept apart only by spaces are joined. Runs are [kind, characters],\n// each character [ch, look]; the old side of a joined group is its removed runs and the spaces between them, the new side its\n// added runs and the same spaces\ndef joinRuns = { List runs ->\n    List grps = []\n    for (int n = 0; n < runs.size(); n++) {\n        String k = runs[n][0]\n        boolean joinable = k == 'eq' && runs[n][1].collect { it[0] }.join('') ==~ /\\s+/ && grps && grps[-1][0] == 'grp' && n + 1 < runs.size() && runs[n + 1][0] != 'eq'\n        if (k != 'eq' || joinable) {\n            if (!grps || grps[-1][0] != 'grp') grps << ['grp', []]\n            grps[-1][1] << runs[n]\n        } else grps << runs[n]\n    }\n    grps }\n// a joined group written so that taking its insertions and dropping its deletions gives the new side exactly, and the reverse\n// the old side (UI note, LB-492: \"for <del>two</del> <ins>three</ins> years\" accepted to two spaces): the deletion and the\n// insertion stand side by side as Word writes a replacement, a space both sides share at an edge stays outside them, and a\n// group with words on one side only is written run by run where it stands. r renders characters, dOpen / iOpen open the marks\ndef markGroup = { List runs, Closure r, String dOpen, String iOpen ->\n    List d = [], i = []\n    runs.each { List x -> if (x[0] != 'ins') d.addAll(x[1]); if (x[0] != 'del') i.addAll(x[1]) }\n    def ws = { List c -> c[0] ==~ /\\s/ }\n    def txt = { List l -> l.collect { it[0] }.join('') }\n    if (!(txt(d) =~ /\\S/) || !(txt(i) =~ /\\S/))\n        return runs.collect { List x -> x[0] == 'eq' ? r(x[1]) : (x[0] == 'del' ? dOpen + r(x[1]) + '</del>' : iOpen + r(x[1]) + '</ins>') }.join('')\n    int a = 0, z = 0\n    while (a < d.size() && a < i.size() && ws(d[a]) && d[a][0] == i[a][0]) a++\n    while (z < d.size() - a && z < i.size() - a && ws(d[d.size() - 1 - z]) && d[d.size() - 1 - z][0] == i[i.size() - 1 - z][0]) z++\n    List dd = d.subList(a, d.size() - z), ii = i.subList(a, i.size() - z)\n    // a space the old side ends on and the new side starts with stands between the two marks: each side still reads it\n    int m = 0\n    while (m < dd.size() && ws(dd[dd.size() - 1 - m])) m++\n    if (m == 0 || m >= dd.size() || m >= ii.size() || txt(dd.subList(dd.size() - m, dd.size())) != txt(ii.subList(0, m))) m = 0\n    r(i.subList(0, a)) + dOpen + r(dd.subList(0, dd.size() - m)) + '</del>' + r(ii.subList(0, m)) + iOpen + r(ii.subList(m, ii.size())) + '</ins>' + r(i.subList(i.size() - z, i.size())) }\ndef wordGroups = { String o, String nw -> List x = words(o), y = words(nw)\n    List runs = []\n    lcs(x, y, { u, v -> u == v }).each { op ->\n        String k = op[0] == '=' ? 'eq' : (op[0] == '-' ? 'del' : 'ins')\n        List t = (op[0] == '+' ? y[op[2]] : x[op[1]]).toList().collect { [it, null] }\n        if (runs && runs[-1][0] == k) runs[-1][1].addAll(t) else runs << [k, t]\n    }\n    joinRuns(runs) }\n// e escapes the words, dOpen / iOpen open the marks\ndef groupsText = { List grps, Closure e, String dOpen, String iOpen ->\n    def r = { List l -> e(l.collect { it[0] }.join('')) }\n    grps.collect { List g -> g[0] == 'grp' ? markGroup(g[1], r, dOpen, iOpen) : r(g[1]) }.join('') }\ndef wordDiff = { String o, String nw -> groupsText(wordGroups(o, nw), esc, '<del>', '<ins>') }\n// LB-492 B1: the comparison's own doc holds the newer side's words with every difference as a tracked change, in the live\n// doc's markdown (app liveDocMd.ts) and signed by the newer version's author and date, so the app shows the redline Word shows.\n// A version reads with its open tracked changes made (as the redline does): its own marks are not carried over\nMap mv = asMap(asList(td.versions).size() >= toN && toN > 0 ? asList(td.versions)[toN - 1] : null)\nString mBy = str(asMap(mv.by).userId), mName = str(asMap(mv.by).name) ?: 'Clavia'\nlong mAt = num(mv.at) != null ? (num(mv.at) as long) : System.currentTimeMillis()\ndef attrEsc = { String t -> (t ?: '').replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('\"', '&quot;').replace('\\\\', '&#92;').replace('`', '&#96;') }\nString MA = (mBy ==~ /\\d{1,20}/ ? ' data-by=\"' + mBy + '\"' : '') + ' data-name=\"' + attrEsc(mName) + '\" data-at=\"' + mAt + '\" data-kind=\"person\"'\nString INS = '<ins' + MA + '>', DEL = '<del' + MA + '>'\n// words as the page writes them (liveDocMd escMd), a table cell's bar too; a paragraph that would read as a heading, list or quote\ndef mdEsc = { String t -> (t ?: '').replaceAll(/([\\\\`*_\\[\\]~<])/, '\\\\\\\\$1') }\ndef mdEscCell = { String t -> mdEsc(t).replace('|', '\\\\|') }\ndef leadEsc = { String s -> s.replaceAll(/^(\\d+)([.)]\\s)/, '$1\\\\\\\\$2').replaceAll(/^(#{1,6}\\s|[-*+]\\s|\\d+[.)]\\s|>)/, '\\\\\\\\$1') }\ndef taken = { String s -> (s ?: '').replaceAll(/(?s)<del\\b[^>]*>.*?<\\/del>/, '').replaceAll(/<\\/?ins\\b[^>]*>/, '') }\n// a paragraph's alignment (<p style>) stays outside its marks\ndef pWrap = { String raw -> def pm = (raw =~ /^(<p style=\"[^\"]*\">)(.*)(<\\/p>)$/); pm.find() ? [pm.group(1), pm.group(2), pm.group(3)] : ['', raw, ''] }\ndef wrapMark = { String raw, String open, String tag -> List w = pWrap(raw); w[1] ? (w[0] + open + w[1] + '</' + tag + '>' + w[2]) : '' }\ndef isRow = { Map l -> str(l.t) == 'tr' || str(l.t) == 'th' }\ndef mdSame = { Map l -> isRow(l) ? [k: str(l.t), cells: asList(l.cells).collect { taken(str(it)) }] : [k: str(l.t), n: str(l.n), md: taken(str(l.v))] }\ndef mdWhole = { Map l, String open, String tag -> isRow(l) ? [k: str(l.t), cells: asList(l.cells).collect { wrapMark(taken(str(it)), open, tag) }]\n    : [k: str(l.t), n: str(l.n), md: wrapMark(taken(str(l.v)), open, tag)] }\n// the look that wraps a whole line (alignment, size, underline, bold, italic), kept around its marked words\ndef peel = { String raw ->\n    String s = raw, pre = '', post = ''\n    boolean more = true\n    while (more && s) {\n        more = false\n        def wm = (s =~ /^<(p|span) style=\"[^\"]*\">(.*)<\\/(p|span)>$/)\n        if (wm.find() && wm.group(1) == wm.group(3) && !wm.group(2).contains('</' + wm.group(1) + '>')) {\n            String open = s.substring(0, s.indexOf('>') + 1), close = '</' + wm.group(1) + '>'\n            pre += open; post = close + post; s = wm.group(2); more = true; continue\n        }\n        if (s.startsWith('<u>') && s.endsWith('</u>') && !s.substring(3, s.length() - 4).contains('</u>')) { pre += '<u>'; post = '</u>' + post; s = s.substring(3, s.length() - 4); more = true; continue }\n        for (String k : ['**', '__', '*']) {\n            String inner = s.length() > 2 * k.length() ? s.substring(k.length(), s.length() - k.length()) : ''\n            if (inner && s.startsWith(k) && s.endsWith(k) && !inner.contains(k) && !inner.startsWith(' ') && !inner.endsWith(' ')) { pre += k; post = k + post; s = inner; more = true; break }\n        }\n    }\n    [pre, s, post] }\n// how much of two lines' words they share (punctuation not counted), 0 to 1\ndef realWords = { String t -> words(t).findAll { it =~ /[\\p{L}\\p{N}]/ } }\ndef shared = { String a, String b -> List x = realWords(a), y = realWords(b)\n    if (!x || !y) return 0d\n    2d * lcs(x, y, { u, v -> u == v }).count { it[0] == '=' } / (x.size() + y.size()) }\ndef kindOf = { Map l -> isRow(l) ? 'row' : str(l.t) }\n// a changed line's words keep their own look (bold, italic, underline, a link, a run's size): each character is read\n// with its look in the steps plain() takes, and a line whose reading differs from plain() is marked from its plain words\ndef fmtRx = { List cs, String re, Closure f ->\n    def m = (cs.collect { it[0] }.join('') =~ re)\n    List res = []\n    int at = 0\n    while (m.find()) { res.addAll(cs.subList(at, m.start())); res.addAll(f(m, cs.subList(m.start(), m.end()))); at = m.end() }\n    res.addAll(cs.subList(at, cs.size()))\n    res }\ndef fmtTags = { List cs ->\n    def m = (cs.collect { it[0] }.join('') =~ /<\\/?(?:ins|u|mark|span|p)\\b[^>]*>/)\n    List res = [], sp = []\n    int at = 0, u = 0\n    def take = { int a, int b -> for (int k = a; k < b; k++) res << [cs[k][0], [u: u > 0, sp: sp.join('')]] }\n    while (m.find()) {\n        take(at, m.start())\n        String t = m.group().toLowerCase()\n        if (t ==~ /<u\\b.*/) u++ else if (t.startsWith('</u')) u = Math.max(0, u - 1)\n        else if (t.startsWith('<span')) sp << m.group() else if (t.startsWith('</span') && sp) sp.remove(sp.size() - 1)\n        at = m.end()\n    }\n    take(at, cs.size())\n    res }\ndef fmtRead = { String raw ->\n    List cs = fmtRx((raw ?: '').toList().collect { [it, [:]] }, /(?s)<del\\b[^>]*>.*?<\\/del>/, { m, seg -> [] })\n    cs = fmtRx(fmtTags(cs), /!\\[[^\\]]*\\]\\([^)]*\\)/, { m, seg -> [] })\n    cs = fmtRx(cs, /\\[[^\\]]*\\]\\(([^)]*)\\)(?=\\[[^\\]]*\\]\\(\\1\\))/, { m, seg -> [[' ', seg[0][1]]] })\n    cs = fmtRx(cs, /\\[([^\\]]*)\\]\\(([^)]*)\\)/, { m, seg -> m.group(1) ? seg.subList(1, 1 + m.group(1).length()).collect { [it[0], it[1] + [a: m.group(2)]] } : [[' ', seg[0][1]]] })\n    cs = fmtRx(cs, /(?i)<br\\s*\\/?>/, { m, seg -> [[' ', seg[0][1]]] })\n    cs = fmtRx(cs, /\\\\\\s*$/, { m, seg -> [] })\n    cs = fmtRx(cs, /\\\\([\\\\`*_{}\\[\\]()#+\\-.!>|~])/, { m, seg -> [seg[1]] })\n    def mark = { String key, int w -> { m, seg -> seg.subList(w, seg.size() - w).collect { key ? [it[0], it[1] + [(key): true]] : it } } }\n    cs = fmtRx(cs, /\\*\\*(.+?)\\*\\*/, mark('b', 2))\n    cs = fmtRx(cs, /__(.+?)__/, mark('b', 2))\n    cs = fmtRx(cs, /(?<![*\\w])\\*(?!\\s)(.+?)(?<!\\s)\\*(?!\\w)/, mark('i', 1))\n    cs = fmtRx(cs, /`([^`]+)`/, mark('', 1))\n    List res = []\n    cs.each { c -> if (c[0] ==~ /\\s/) { if (res && res[-1][0] != ' ') res << [' ', c[1]] } else res << c }\n    if (res && res[-1][0] == ' ') res.remove(res.size() - 1)\n    [p: res.collect { it[0] }.join(''), f: res.collect { List c -> Map l = c[1]; [b: l.b == true, i: l.i == true, u: l.u == true, a: str(l.a), sp: str(l.sp)] }] }\n// a stretch of one look as markdown, its spaces outside the marks; bold and italic together read as bold, and bold sits\n// outside a link (Export reads a link's words as plain text)\ndef fmtWrap = { String t, Map f, Closure e ->\n    String core = t.trim()\n    if (!core) return t\n    String x = e(core)\n    if (f.a) x = '[' + x + '](' + f.a + ')'\n    if (f.b) x = '**' + x + '**' else if (f.i) x = '*' + x + '*'\n    if (f.u) x = '<u>' + x + '</u>'\n    if (f.sp) x = f.sp + x + ('</span>' * (f.sp =~ /<span\\b/).count)\n    (t =~ /^\\s*/)[0] + x + (t =~ /\\s*$/)[0] }\ndef fmtText = { List cs, Closure e ->\n    StringBuilder sb = new StringBuilder()\n    int k = 0\n    while (k < cs.size()) {\n        int j = k + 1\n        while (j < cs.size() && cs[j][1] == cs[k][1]) j++\n        sb.append(fmtWrap(cs.subList(k, j).collect { it[0] }.join(''), cs[k][1], e))\n        k = j\n    }\n    sb.toString() }\n// wordGroups and groupsText over characters that carry their look: a kept or added word from the newer line, a struck one from the older\ndef fmtGroups = { Map O, Map N, Closure e ->\n    List x = words(O.p), y = words(N.p), xs = [0], ys = [0]\n    x.each { xs << xs[-1] + it.length() }\n    y.each { ys << ys[-1] + it.length() }\n    def cs = { Map S, int a, int b -> (a..<b).collect { [S.p.substring(it, it + 1), S.f[it]] } }\n    List runs = []\n    lcs(x, y, { u, v -> u == v }).each { op ->\n        String k = op[0] == '=' ? 'eq' : (op[0] == '-' ? 'del' : 'ins')\n        List t = op[0] == '-' ? cs(O, xs[op[1]], xs[op[1] + 1]) : cs(N, ys[op[2]], ys[op[2] + 1])\n        if (runs && runs[-1][0] == k) runs[-1][1].addAll(t) else runs << [k, t]\n    }\n    def r = { List l -> fmtText(l, e) }\n    joinRuns(runs).collect { List g -> g[0] == 'grp' ? markGroup(g[1], r, DEL, INS) : r(g[1]) }.join('') }\n// pre is the look the newer line wraps around itself, already outside its marks: an older word does not carry it again\ndef fmtMarked = { String oRaw, String ot, String nRaw, String nt, String pre, Closure e ->\n    Map O = null, N = null\n    try { O = fmtRead(oRaw); N = fmtRead(nRaw) } catch (Exception ignored) { }\n    if (O == null || N == null || O.p != ot || N.p != nt) return groupsText(wordGroups(ot, nt), e, DEL, INS)\n    boolean wb = pre.contains('**') || pre.contains('__'), wi = pre.replace('**', '').contains('*'), wu = pre.contains('<u')\n    List wsp = (pre =~ /<span\\b[^>]*>/).collect { it }\n    O.f = O.f.collect { Map l -> String sp = l.sp; wsp.each { sp = sp.replace(it, '') }; [b: l.b && !wb, i: l.i && !wi, u: l.u && !wu, a: l.a, sp: sp] }\n    fmtGroups(O, N, e) }\n// a changed line in the newer line's kind: its words compared as the redline compares them, a table row cell by cell\ndef mdPair = { Map o, Map nw ->\n    if (isRow(nw)) {\n        List orw = isRow(o) ? asList(o.cells).collect { str(it) } : [str(o.v)], oc = orw.collect { plain(it) }\n        List raw = asList(nw.cells).collect { str(it) }, nc = raw.collect { plain(it) }\n        List cells = []\n        for (int k = 0; k < nc.size(); k++) cells << (k < oc.size() ? (oc[k] == nc[k] ? taken(raw[k]) : fmtMarked(taken(orw[k]), oc[k], taken(raw[k]), nc[k], '', mdEscCell)) : wrapMark(taken(raw[k]), INS, 'ins'))\n        String extra = oc.size() > nc.size() ? oc[nc.size()..-1].findAll { it }.join(' ') : ''\n        if (extra && cells) cells[-1] = cells[-1] + DEL + (cells[-1] ? ' ' : '') + mdEscCell(extra) + '</del>'\n        return [k: str(nw.t), cells: cells]\n    }\n    String ot = isRow(o) ? asList(o.cells).collect { plain(str(it)) }.findAll { it }.join(' ') : plain(str(o.v))\n    String oRaw = isRow(o) ? asList(o.cells).collect { str(it) }.findAll { plain(it) }.join(' ') : str(o.v)\n    List w = peel(taken(str(nw.v)))\n    [k: str(nw.t), n: str(nw.n), md: w[0] + fmtMarked(taken(oRaw), ot, w[1], plain(str(nw.v)), w[0], mdEsc) + w[2]] }\n// a run of lines gone and lines come in their place: each new line is matched, in order, to the nearest old one (within six)\n// of its kind that shares at least 40% of its words (or is as short), and marked word by word against it; the rest read removed or added where\n// they stand, each in its own kind and look (a paragraph struck inside a new heading drew at heading size)\ndef alike = { Map o, Map nw -> String a = plain(str(o.v)), b = plain(str(nw.v))\n    // two short lines (three words or fewer each: a heading, a number) are marked word by word whatever they share\n    kindOf(o) == kindOf(nw) && (isRow(nw) || (realWords(a).size() <= 3 && realWords(b).size() <= 3) || shared(a, b) >= 0.4d) }\ndef mdRun = { List G, List C ->\n    List res = [], pend = []\n    int gi = 0\n    C.each { Map c ->\n        int hit = -1\n        for (int k = gi; k < Math.min(G.size(), gi + 6) && hit < 0; k++) if (alike(G[k], c)) hit = k\n        if (hit < 0) { pend << mdWhole(c, INS, 'ins'); return }\n        // what was removed reads before what was added in its place\n        for (int k = gi; k < hit; k++) res << mdWhole(G[k], DEL, 'del')\n        res.addAll(pend)\n        pend = []\n        res << mdPair(G[hit], c)\n        gi = hit + 1\n    }\n    for (int k = gi; k < G.size(); k++) res << mdWhole(G[k], DEL, 'del')\n    res.addAll(pend)\n    res }\n// the lines as the doc's blocks: a heading or paragraph each, a run of list items one list, a run of rows one table\ndef renderMd = { List L ->\n    List outB = [], cur = []\n    String curKind = ''\n    def flushB = {\n        if (cur) {\n            if (curKind == 'table') {\n                int hi = cur.findIndexOf { it.k == 'th' }\n                if (hi < 0) hi = 0\n                int nc = asList(cur[hi].cells).size() ?: 1\n                List rows = []\n                cur.eachWithIndex { Map r, int k -> rows << ('| ' + asList(r.cells).join(' | ') + ' |'); if (k == hi) rows << ('| ' + (['---'] * nc).join(' | ') + ' |') }\n                outB << rows.join('\\n')\n            } else outB << cur.collect { Map r -> (r.k == 'ol' ? ((str(r.n) ?: '1') + '. ') : '- ') + str(r.md) }.join('\\n')\n        }\n        cur = []; curKind = ''\n    }\n    L.each { Map r ->\n        String g = (r.k == 'tr' || r.k == 'th') ? 'table' : ((r.k == 'ol' || r.k == 'li') ? 'list' : '')\n        if (g != curKind) flushB()\n        if (g) { cur << r; curKind = g; return }\n        String md = str(r.md)\n        if (!md) return\n        outB << (str(r.k) ==~ /h[1-3]/ ? (('#' * (str(r.k).substring(1) as int)) + ' ' + md) : leadEsc(md))\n    }\n    flushB()\n    outB.join('\\n\\n') }\nList mdl = []\nList ops = lcs(A, Bl, { u, v -> str(u.v) == str(v.v) })\nList blocks = []; int changes = 0, ins = 0, del = 0\n// a run of removed paragraphs and the new ones beside it are paired in order, each word by word,\n// and only what is left over is a whole paragraph removed or added (LB-194: [a,b]->[c,d] read a\n// gone, b->c, d new). `insertions` / `deletions` count the paragraphs that gained / lost words.\nint q = 0\nwhile (q < ops.size()) {\n    def op = ops[q]\n    if (op[0] == '=') { blocks << [t: str(Bl[op[2]].t), v: esc(str(Bl[op[2]].v))]; mdl << mdSame(asMap(Bl[op[2]].line)); q++; continue }\n    List gone = [], came = []\n    while (q < ops.size() && ops[q][0] != '=') { if (ops[q][0] == '-') gone << ops[q][1] else came << ops[q][2]; q++ }\n    int m = Math.min(gone.size(), came.size())\n    mdl.addAll(mdRun(gone.collect { asMap(A[it].line) }, came.collect { asMap(Bl[it].line) }))\n    for (int r = 0; r < m; r++) {\n        String wd = wordDiff(str(A[gone[r]].v), str(Bl[came[r]].v))\n        blocks << [t: str(Bl[came[r]].t), v: wd]; changes++\n        if (wd.contains('<ins>')) ins++\n        if (wd.contains('<del>')) del++\n    }\n    for (int r = m; r < gone.size(); r++) { blocks << [t: str(A[gone[r]].t), v: '<del>' + esc(str(A[gone[r]].v)) + '</del>']; del++; changes++ }\n    for (int r = m; r < came.size(); r++) { blocks << [t: str(Bl[came[r]].t), v: '<ins>' + esc(str(Bl[came[r]].v)) + '</ins>']; ins++; changes++ }\n}\nif (!blocks) blocks << [t: 'p', v: 'No differences.']\nString base = str(td.title) ?: 'Document'\nboolean asVersion = str(p.saveAs) == 'version'\nif (asVersion && fd.id != td.id) { out.error = 'a comparison is saved as a new version only within one document'; return out }\nout.ok = true\n// a new document takes the name typed in the dialog as its title (LB-194: it was dropped for the default)\nout.title = asVersion ? base : (str(p.name) ?: (base + ' — v' + fromN + ' vs v' + toN))\nout.name = asVersion ? (str(p.name) ?: ('Redline of v' + fromN + ' and v' + toN)) : 'Comparison'\nout.isNew = !asVersion\nout.documentId = asVersion ? td.id : 'none'\nout.redline = blocks\nout.cmp = [from: [documentId: fd.id, v: fromN], to: [documentId: td.id, v: toN], changes: changes, insertions: ins, deletions: del]\nout.summary = changes + ' change' + (changes == 1 ? '' : 's') + ' between v' + fromN + ' and v' + toN\n// the file keeps its exact name in storage, so the name is made unique: two compares with one title\n// overwrote each other's PDF (LB-194)\nout.fileName = base + ' — v' + fromN + ' vs v' + toN + ' ' + Long.toString(System.currentTimeMillis(), 36) + '.docx'\n// the newer side's words, the text a comparison saved as a new document is edited from (LB-480)\nout.newMarkdown = tabBlocks(ta.body).collect { blockText(it) }.findAll { it }.join('\\n\\n')\n// LB-492 B1: the comparison's doc, its differences as tracked changes\nout.markedMarkdown = renderMd(mdl)\nout.html = page(out.title, '<h1>' + esc(out.title) + '</h1>' + blocks.collect { Map bl -> String t = str(bl.t) ==~ /h[1-3]/ ? str(bl.t) : 'p'; '<' + t + '>' + bl.v + '</' + t + '>' }.join(''))\n// the newer version's author and date sign every tracked change in the comparison's Word file (LB-492)\nMap tv = asMap(asList(td.versions).size() >= toN && toN > 0 ? asList(td.versions)[toN - 1] : null)\nout.author = str(asMap(tv.by).name) ?: 'Clavia'\nlong tat = num(tv.at) != null ? (num(tv.at) as long) : System.currentTimeMillis()\nout.at = java.time.Instant.ofEpochMilli(tat).toString().replaceAll(/\\.\\d+Z$/, 'Z')\nreturn out\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          fromDoc: storage2.objects[0],
          fromN: groovy.result.fromN,
          fromRead: callable,
          params: t,
          toDoc: storage3.objects[0],
          toN: groovy.result.toN,
          toRead: callable2,
        },
      }, { disableLogging: false });
      // Condition
      if (and(
        eq(groovy2.result.ok, "true"),
      )) {
        // Python
        const python = op("code_by_unifyapps", "code_by_unifyapps_python", {
          output: {
            additionalProperties: false,
            properties: {
              b64: {
                type: "string",
              },
              changes: {
                type: "integer",
              },
              error: {
                type: "string",
              },
              ok: {
                type: "boolean",
              },
            },
            required: [],
            type: "object",
          },
          configurationMode: "DEFAULT",
          input: {
            additionalProperties: false,
            properties: {
              at: {
                type: "string",
              },
              author: {
                type: "string",
              },
              redline: {
                items: {
                  additionalProperties: true,
                  type: "object",
                },
                type: "array",
              },
              title: {
                type: "string",
              },
            },
            required: [],
            type: "object",
          },
          code: "# A Word file made from the live doc's markdown, or from a comparison's redline, with every <ins>/<del> as a real\n# Word tracked change (w:ins / w:del, author and date) that Review › Accept / Reject works on (LB-492, LB-518).\nimport html as _html\nimport io as _io\nimport itertools as _it\nimport re as _re\nfrom datetime import datetime as _dt, timezone as _tz\n\n_WW_TAG = (r'(<ins\\b[^>]*>|</ins>|<del\\b[^>]*>|</del>|<u>|</u>|<br\\s*/?>|<span\\b[^>]*>|</span>|<mark>|</mark>'\n                   r'|\\*\\*|__|\\\\[\\\\`*_{}\\[\\]()#+\\-.!~<>|]|`[^`]*`|\\[[^\\]]*\\]\\([^)\\s]*\\)|\\*)')\n_WW_TAG_ONLY = (r'(<ins\\b[^>]*>|</ins>|<del\\b[^>]*>|</del>|<u>|</u>|<br\\s*/?>|<span\\b[^>]*>|</span>|<mark>|</mark>)')\n\n\ndef _ww_attr(tag, name):\n    m = _re.search(r'\\b%s=\"([^\"]*)\"' % name, tag)\n    return _html.unescape(m.group(1)) if m else ''\n\n\ndef _ww_iso(ms):\n    try:\n        return _dt.fromtimestamp(int(ms) / 1000, _tz.utc).strftime('%Y-%m-%dT%H:%M:%SZ')\n    except Exception:\n        return _dt.now(_tz.utc).strftime('%Y-%m-%dT%H:%M:%SZ')\n\n\ndef _ww_pieces(text, markdown=True, author='', at=None):\n    \"\"\"The inline text as (words, bold, italic, underline, mark) pieces; a line break is the words '\\\\n'.\"\"\"\n    out, b, i, u, mark = [], False, False, False, None\n    for tok in _re.split(_WW_TAG if markdown else _WW_TAG_ONLY, text or '', flags=_re.I):\n        if not tok:\n            continue\n        low = tok.lower()\n        if low.startswith('<ins') or low.startswith('<del'):\n            mark = ('ins' if low.startswith('<ins') else 'del', _ww_attr(tok, 'data-name') or author or 'Clavia',\n                    _ww_iso(_ww_attr(tok, 'data-at')) if _ww_attr(tok, 'data-at').isdigit() else (at or _ww_iso(None)))\n        elif low in ('</ins>', '</del>'):\n            mark = None\n        elif low == '<u>' or low == '</u>':\n            u = low == '<u>'\n        elif low.startswith('<br'):\n            out.append(('\\n', b, i, u, mark))\n        elif low.startswith('<span') or low in ('</span>', '<mark>', '</mark>'):\n            continue\n        elif markdown and tok in ('**', '__'):\n            b = not b\n        elif markdown and tok == '*':\n            i = not i\n        elif markdown and tok.startswith('\\\\') and len(tok) == 2:\n            out.append((tok[1], b, i, u, mark))\n        elif markdown and tok.startswith('`') and tok.endswith('`') and len(tok) >= 2:\n            out.append((tok[1:-1], b, i, u, mark))\n        elif markdown and tok.startswith('[') and '](' in tok:\n            out.append((tok[1:tok.index('](')], b, i, u, mark))\n        else:\n            out.append((_html.unescape(tok), b, i, u, mark))\n    return out\n\n\nclass _WWriter:\n    def __init__(self, author='', at=None):\n        import docx\n        from docx.oxml import OxmlElement\n        from docx.oxml.ns import qn\n        self.docx, self.E, self.qn = docx, OxmlElement, qn\n        self.doc = docx.Document()\n        self.ids = _it.count(1)\n        self.author, self.at = author or 'Clavia', at\n        self.changes = 0\n\n    def _run(self, words, b, i, u, deleted):\n        E, qn = self.E, self.qn\n        r = E('w:r')\n        if b or i or u:\n            rpr = E('w:rPr')\n            if b:\n                rpr.append(E('w:b'))\n            if i:\n                rpr.append(E('w:i'))\n            if u:\n                ul = E('w:u')\n                ul.set(qn('w:val'), 'single')\n                rpr.append(ul)\n            r.append(rpr)\n        parts = words.split('\\n')\n        for k, part in enumerate(parts):\n            if k:\n                r.append(E('w:br'))\n            if part:\n                t = E('w:delText' if deleted else 'w:t')\n                t.set(qn('xml:space'), 'preserve')\n                t.text = part\n                r.append(t)\n        return r\n\n    def fill(self, par_el, pieces):\n        \"\"\"Each piece as a run; a marked piece inside w:ins / w:del with its author and date.\"\"\"\n        E, qn = self.E, self.qn\n        group, gkey = None, None\n        for words, b, i, u, mark in pieces:\n            if mark:\n                if group is None or gkey != mark:\n                    group = E('w:' + mark[0])\n                    group.set(qn('w:id'), str(next(self.ids)))\n                    group.set(qn('w:author'), mark[1])\n                    group.set(qn('w:date'), mark[2])\n                    par_el.append(group)\n                    gkey = mark\n                    self.changes += 1\n                group.append(self._run(words, b, i, u, mark[0] == 'del'))\n            else:\n                group, gkey = None, None\n                par_el.append(self._run(words, b, i, u, False))\n\n    def para(self, text, style=None, markdown=True, look=''):\n        p = self.doc.add_paragraph(style=style) if style else self.doc.add_paragraph()\n        if look:\n            from docx.enum.text import WD_ALIGN_PARAGRAPH\n            from docx.shared import Pt\n            al = _re.search(r'text-align:\\s*(left|center|right|justify)', look)\n            if al:\n                p.paragraph_format.alignment = {'left': WD_ALIGN_PARAGRAPH.LEFT, 'center': WD_ALIGN_PARAGRAPH.CENTER,\n                                                'right': WD_ALIGN_PARAGRAPH.RIGHT, 'justify': WD_ALIGN_PARAGRAPH.JUSTIFY}[al.group(1)]\n            ml = _re.search(r'margin-left:\\s*([\\d.]+)(pt|px)', look)\n            if ml:\n                p.paragraph_format.left_indent = Pt(float(ml.group(1)) * (0.75 if ml.group(2) == 'px' else 1))\n        pieces = _ww_pieces(text, markdown, self.author, self.at)\n        self.fill(p._p, pieces)\n        self.whole(p._p, pieces)\n        return p\n\n    def heading(self, text, level, markdown=True):\n        p = self.doc.add_heading('', level=max(1, min(int(level), 6)))\n        pieces = _ww_pieces(text, markdown, self.author, self.at)\n        self.fill(p._p, pieces)\n        self.whole(p._p, pieces)\n\n    def table(self, rows, markdown=True):\n        width = max(len(r) for r in rows)\n        t = self.doc.add_table(rows=len(rows), cols=width)\n        try:\n            t.style = 'Table Grid'\n        except Exception:\n            pass\n        for ri, r in enumerate(rows):\n            row = []\n            for ci in range(width):\n                pieces = _ww_pieces(r[ci] if ci < len(r) else '', markdown, self.author, self.at)\n                self.fill(t.cell(ri, ci).paragraphs[0]._p, pieces)\n                row += pieces\n            self.whole(t.rows[ri]._tr, row)\n\n    def whole(self, el, pieces):\n        \"\"\"A paragraph (or table row) whose every word is in one kind of mark, all added or all removed, has its paragraph\n        mark (or the row) marked too: Word's Reject of an added one, or Accept of a removed one, then takes it away whole\n        instead of leaving an empty line (LB-492).\"\"\"\n        marks = [mark for words, b, i, u, mark in pieces if words.strip()]\n        if not marks or None in marks or len({m[0] for m in marks}) != 1:\n            return\n        E, qn = self.E, self.qn\n        ch = E('w:' + marks[0][0])\n        ch.set(qn('w:id'), str(next(self.ids)))\n        ch.set(qn('w:author'), marks[0][1])\n        ch.set(qn('w:date'), marks[0][2])\n        if el.tag == qn('w:tr'):\n            el.get_or_add_trPr().insert_element_before(ch, 'w:trPrChange')\n            return\n        ppr = el.get_or_add_pPr()\n        rpr = ppr.find(qn('w:rPr'))\n        if rpr is None:\n            rpr = E('w:rPr')\n            ppr.insert_element_before(rpr, 'w:sectPr', 'w:pPrChange')\n        rpr.insert(0, ch)\n\n    def bytes(self):\n        out = _io.BytesIO()\n        self.doc.save(out)\n        return out.getvalue()\n\n\ndef _ww_cells(line):\n    s = line.strip()\n    s = s[1:] if s.startswith('|') else s\n    s = s[:-1] if s.endswith('|') and not s.endswith('\\\\|') else s\n    return [c.strip() for c in _re.split(r'(?<!\\\\)\\|', s)]\n\n\ndef docx_from_markdown(md, title='', author='', at=None):\n    \"\"\"The live doc's markdown (blocks split by a blank line) as a Word file: headings, paragraphs (their alignment and\n    left indent from <p style>), lists, tables, bold, italic, underline, line breaks, and tracked changes.\"\"\"\n    w = _WWriter(author, at)\n    for block in _re.split(r'\\n\\s*\\n', (md or '').replace('\\r\\n', '\\n')):\n        block = block.strip('\\n')\n        if not block.strip():\n            continue\n        lines = block.split('\\n')\n        look = ''\n        m = _re.match(r'^<p\\s+style=\"([^\"]*)\">([\\s\\S]*)</p>$', block.strip())\n        if m:\n            look, block = m.group(1), m.group(2)\n            lines = block.split('\\n')\n        h = _re.match(r'^(#{1,6})\\s+([\\s\\S]*)$', block.strip())\n        if h and len(lines) == 1:\n            w.heading(h.group(2), len(h.group(1)))\n        elif len(lines) > 1 and all(l.strip().startswith('|') for l in lines) and _re.match(r'^\\|?\\s*:?-{2,}', lines[1].strip()):\n            w.table([_ww_cells(l) for k, l in enumerate(lines) if k != 1])\n        elif all(_re.match(r'^\\s*[-*+]\\s+', l) for l in lines):\n            for l in lines:\n                w.para(_re.sub(r'^\\s*[-*+]\\s+', '', l), style='List Bullet')\n        elif all(_re.match(r'^\\s*\\d+[.)]\\s+', l) for l in lines):\n            for l in lines:\n                w.para(_re.sub(r'^\\s*\\d+[.)]\\s+', '', l), style='List Number')\n        else:\n            w.para('<br>'.join(l.strip() for l in lines), look=look)\n    return w.bytes()\n\n\ndef docx_from_redline(blocks, title='', author='', at=None):\n    \"\"\"A comparison's redline ([{t: h1-h3 | p, v: words with <ins>/<del>, HTML-escaped}]) as a Word file whose every\n    difference is a tracked change by `author` at `at` (ISO), under the comparison's title.\"\"\"\n    w = _WWriter(author, at)\n    if title:\n        w.heading(_html.escape(title), 1, markdown=False)\n    for bl in blocks or []:\n        t, v = str((bl or {}).get('t') or 'p'), str((bl or {}).get('v') or '')\n        if _re.match(r'^h[1-6]$', t):\n            w.heading(v, int(t[1]), markdown=False)\n        else:\n            w.para(v, markdown=False)\n    return w.bytes(), w.changes\n\n\nimport base64 as _b64\n\n\ndef _run():\n    rl = globals().get('redline') or []\n    if isinstance(rl, str):\n        import json as _json\n        rl = _json.loads(rl or '[]')\n    data, n = docx_from_redline(rl, globals().get('title') or '', globals().get('author') or '', globals().get('at') or None)\n    return {\"ok\": True, \"error\": \"\", \"b64\": _b64.b64encode(data).decode('ascii'), \"changes\": n}\n\n\ntry:\n    result = _run()\nexcept Exception as e:\n    result = {\"ok\": False, \"error\": \"could not write the comparison's Word file: %s\" % str(e)[:300], \"b64\": \"\", \"changes\": 0}\n",
          isAsync: false,
          python_version: "3.12",
          outputFilesGlob: "",
          captureStdOutput: false,
          parameters: {
            at: groovy2.result.at,
            author: groovy2.result.author,
            redline: groovy2.result.redline.map((v) => v),
            title: groovy2.result.title,
          },
        }, { disableLogging: false });
        // Utility
        const utility = op("utility_by_unifyapps", "utility_by_unifyapps_upload_base_64_content", {
          fileName: groovy2.result.fileName,
          base64ContentFormat: "STANDARD",
          uniqueFilePath: true,
          mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          content: python.result.b64,
        }, { onError: "CONTINUE", disableLogging: false });
        // Code
        const code = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            additionalProperties: false,
            properties: {
              error: {
                type: "string",
              },
              file: {
                additionalProperties: true,
                type: "object",
              },
              ok: {
                type: "boolean",
              },
            },
            required: [],
            type: "object",
          },
          input: {
            additionalProperties: false,
            properties: {
              up: {
                additionalProperties: true,
                type: "object",
              },
              written: {
                additionalProperties: true,
                type: "object",
              },
            },
            required: [],
            type: "object",
          },
          code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    try { return Double.parseDouble(v.toString().replaceAll(/[^0-9.]/, '')) } catch (Exception e) { return null } }\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef tabBlocks = { Object body -> List tabs = asList(asMap(asMap(body).doc).tabs); tabs ? asList(asMap(tabs[0]).blocks) : [] }\n// a version's words, as Legal Document | Compare reads them: the newest text version is the live doc as it is now,\n// an older one the live doc as it was when that version was named\ndef pickVersion = { Map d, Object nRaw ->\n    List vs = asList(d.versions).collect { asMap(it) }\n    int latest = vs.size()\n    int n = num(nRaw) != null ? (num(nRaw) as int) : latest\n    if (n < 1 || n > latest) return [ok: false]\n    Map v = vs[n - 1]\n    // LB-561: a version added once every version is editable keeps its own editable doc (artifactId on its entry) and is\n    // read from it as it stands now, edits included. A version stored before keeps today's rule on the doc the versions\n    // stored before share: the one the last of them keeps as its own handle, else the row's; the newest with words there is\n    // that doc as it is now, an older one its snapshot as it was named\n    String ownAid = str(v.artifactId)\n    // a later version's own doc is the shared older doc only when it is the handle Add gave the last version stored before: its\n    // named revision there is later than this version's; a later version with a brand-new doc is never this version's words\n    Map laterOwn = ((n..<latest).collect { int k -> asMap(vs[k]) }.find { str(it.artifactId) }) ?: [:]\n    String oldAid = laterOwn ? ((num(laterOwn.docVersion) != null && num(v.docVersion) != null && num(laterOwn.docVersion) > num(v.docVersion)) ? str(laterOwn.artifactId) : '') : str(d.artifactId)\n    boolean text = ownAid ? true : (num(v.docVersion) != null && oldAid as boolean)\n    boolean newestText = ownAid ? true : (text && !(n < latest && ((n..<latest).any { int k -> num(asMap(vs[k]).docVersion) != null || str(asMap(vs[k]).artifactId) })))\n    String path = !text ? '' : ownAid ? ('/api/doc/' + ownAid) : ('/api/doc/' + oldAid + (newestText ? '' : ('/snapshot?entityVersion=' + (num(v.docVersion) as long))))\n    [ok: true, n: n, isText: text, path: path]\n}\n\n// the stored Word file, or why there is none\nMap w = asMap(binding.hasVariable('written') ? written : null)\nMap f = asMap(asMap(binding.hasVariable('up') ? up : null).fileDetails)\nif (w.ok != true) return [ok: false, error: str(w.error) ?: 'the Word file could not be written', file: [:]]\nif (!str(f.source)) return [ok: false, error: 'the Word file could not be stored', file: [:]]\nreturn [ok: true, error: '', file: [name: str(f.name), source: str(f.source), sourceType: str(f.sourceType) ?: 'CLOUD_STORAGE', fileType: 'docx',\n        mimeType: str(f.mimeType) ?: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']]",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            up: utility,
            written: python.result,
          },
        }, { disableLogging: false });
        // an asset, so the app has a link to download it by, like an uploaded version's
        const anAssetSoThe = op("utility_by_unifyapps", "utility_by_unifyapps_create_unifyapps_asset_from_file", {
          file: code.result.file,
          accessScope: "ALL_USERS",
          name: groovy2.result.fileName,
          isBuilderAsset: false,
        }, { onError: "CONTINUE", disableLogging: false });
        // Groovy
        const groovy3 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            additionalProperties: false,
            properties: {
              artifactId: {
                type: "string",
              },
              isNew: {
                type: "boolean",
              },
              make: {
                type: "boolean",
              },
              markdown: {
                type: "string",
              },
              marks: {
                type: "boolean",
              },
              replace: {
                type: "boolean",
              },
              title: {
                type: "string",
              },
            },
            required: [],
            type: "object",
          },
          input: {
            additionalProperties: false,
            properties: {
              fn: {
                additionalProperties: true,
                type: "object",
              },
              toDoc: {
                additionalProperties: true,
                type: "object",
              },
            },
            required: [],
            type: "object",
          },
          code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\n// a comparison is edited like any document (LB-480), and its doc holds its differences as tracked changes (LB-492 B1).\n// LB-561 (Sujal, 12 Nov, on Naman's QA code): saved as a new document OR as a new version it gets a doc of its own, made from\n// the marked text the same way Legal Document | Add makes a new version's doc (POST /api/doc). The version before keeps its own\n// doc and words untouched: nothing is written over the document's text any more (the old n_rp* overwrite and its Word sync\n// first, n_syIf/n_sync, are gone)\nMap fn = asMap(binding.hasVariable('fn') ? fn : null)\nboolean isNew = fn.isNew == true || str(fn.isNew) == 'true'\nString marked = str(fn.markedMarkdown)\nString md = marked ?: str(fn.newMarkdown)\nreturn [make: md as boolean, artifactId: '', title: str(fn.title) ?: 'Comparison', markdown: md,\n        replace: false, marks: marked != '', isNew: isNew]\n",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            fn: groovy2.result,
            toDoc: storage3.objects[0],
          },
        }, { disableLogging: false });
        // Condition
        if (and(
          eq(groovy3.result.make, "true"),
        )) {
          // Callable
          callable3 = op("callables", "callables_call_automation", {
            automationId: `=IF(ISBLANK(${storage.objects[0].properties.automationIds.doc_api}), "6adf4d01dc9159704c386e3d", ${storage.objects[0].properties.automationIds.doc_api})`,
            runtimeConnections: {},
            synchronous: true,
            parameters: {
              body: {
                markdown: groovy3.result.markdown,
                title: groovy3.result.title,
              },
              method: "POST",
              path: "/api/doc",
            },
            version: "-1",
            executeOnSameVM: false,
          }, { onError: "CONTINUE", disableLogging: false });
        }
        // Groovy
        const groovy4 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            additionalProperties: false,
            properties: {
              artifactId: {
                type: "string",
              },
              bad: {
                type: "boolean",
              },
              error: {
                type: "string",
              },
              has: {
                type: "boolean",
              },
            },
            required: [],
            type: "object",
          },
          input: {
            additionalProperties: false,
            properties: {
              asked: {
                type: "boolean",
              },
              existing: {
                type: "string",
              },
              isNew: {
                type: "boolean",
              },
              made: {
                additionalProperties: true,
                type: "object",
              },
            },
            required: [],
            type: "object",
          },
          code: "def asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\n// the doc just made for the comparison (a new document or, LB-561, a new version); a refused or failed call leaves a new\n// document without one, as before, but a new version is never added without its own doc (PM answer 1A, as Add)\nMap made = asMap(binding.hasVariable('made') ? made : null)\nboolean isNew = binding.hasVariable('isNew') && (isNew == true || str(isNew) == 'true')\nboolean asked = binding.hasVariable('asked') && (asked == true || str(asked) == 'true')\nString aid = (made.containsKey('ok') && made.ok != true) ? '' : str(asMap(made.body).artifactId)\nString why = (made.containsKey('ok') && made.ok != true) ? (str(made.error) ?: 'the doc could not be made') : 'the doc could not be made'\nboolean bad = !isNew && asked && !aid\nreturn [artifactId: aid, has: aid as boolean, bad: bad,\n        error: bad ? ('The comparison could not be saved as a new version: ' + why + '. Nothing was added; try again.') : '']\n",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            asked: groovy3.result.make,
            isNew: groovy3.result.isNew,
            made: callable3,
          },
        }, { disableLogging: false });
        // LB-561: a new version whose own doc could not be made is not added
        if (and(
          eq(groovy4.result.bad, "true"),
        )) {
          // Callable
          return {
            error: groovy4.result.error,
            ok: false,
          };
        }
        // Condition
        if (and(
          eq(groovy4.result.has, "true"),
        )) {
          // Callable
          callable4 = op("callables", "callables_call_automation", {
            automationId: `=IF(ISBLANK(${storage.objects[0].properties.automationIds.doc_api}), "6adf4d01dc9159704c386e3d", ${storage.objects[0].properties.automationIds.doc_api})`,
            runtimeConnections: {},
            synchronous: true,
            parameters: {
              body: {
                by: "person",
              },
              method: "POST",
              path: `/api/doc/${groovy4.result.artifactId}/versions`,
            },
            version: "-1",
            executeOnSameVM: false,
          }, { onError: "CONTINUE", disableLogging: false });
        }
        // Storage
        const storage4 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
          triggerInputCondition: and(
            eq("id", groovy2.result.documentId),
          ),
          shouldSearchInAnalyticsStore: false,
          object_type: "legal_document",
          includeRoleMappings: false,
          includeCurrentUserPermissions: false,
          translationsOption: "DEFAULT",
          page: {
            limit: 1,
            paginateBy: "OFFSET",
          },
          includeTotalCount: false,
          numberOfRecordsToFetch: "MULTIPLE",
          readThroughSessionVariables: false,
        }, { disableLogging: false });
        // Groovy
        const groovy5 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            additionalProperties: false,
            properties: {
              action: {
                type: "string",
              },
              activities: {
                items: {
                  additionalProperties: true,
                  type: "object",
                },
                type: "array",
              },
              create: {
                additionalProperties: true,
                type: "object",
              },
              documentId: {
                type: "string",
              },
              updates: {
                items: {
                  additionalProperties: true,
                  type: "object",
                },
                type: "array",
              },
              versionN: {
                type: "integer",
              },
            },
            required: [],
            type: "object",
          },
          input: {
            additionalProperties: false,
            properties: {
              docs: {
                items: {
                  additionalProperties: true,
                  type: "object",
                },
                type: "array",
              },
              edits: {
                additionalProperties: true,
                type: "object",
              },
              editsSnap: {
                additionalProperties: true,
                type: "object",
              },
              named: {
                additionalProperties: true,
                type: "object",
              },
              params: {
                additionalProperties: true,
                type: "object",
              },
              userId: {
                type: "string",
              },
              userName: {
                type: "string",
              },
            },
            required: [],
            type: "object",
          },
          code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\n// the request's document gets this as its next version, or is created with it; one Activity line says so\nMap p = asMap(binding.hasVariable('params') ? params : null)\nList found = asList(binding.hasVariable('docs') ? docs : null).collect { asMap(it) }\nMap named = asMap(asMap(binding.hasVariable('named') ? named : null).body)\nString userId = str(binding.hasVariable('userId') ? userId : null)\nString userName = str(binding.hasVariable('userName') ? userName : null)\nlong now = nowMs()\nString whose = str(p.whose) ?: 'clavia'\nString vname = str(p.name) ?: (whose == 'theirs' ? 'Their version' : whose == 'ours' ? 'Our version' : 'Clavia’s draft')\nMap by = whose == 'clavia' ? [name: 'Clavia'] : [userId: userId, name: userName]\nif (whose == 'clavia' && str(p.agentCase) && userId) by = [name: 'Clavia', agent: true, onBehalfOf: [userId: userId, name: userName]]\nMap doc = found ? found[0] : null\nMap dp = doc ? asMap(doc.properties) : [:]\nList vs = doc ? asList(dp.versions).collect { asMap(it) } : []\nint n = vs.size() + 1\nMap version = [n: n, name: vname, whose: whose, by: by, at: now]\nif (num(named.entityVersion) != null) { version.docVersion = num(named.entityVersion) as long; version.revision = num(named.revision) != null ? (num(named.revision) as long) : null }\n['file', 'changes', 'cmp', 'redline', 'note', 'signedCopy'].each { String k -> Object v = p[k]; if (v instanceof Map ? !((Map) v).isEmpty() : (v instanceof List ? !((List) v).isEmpty() : str(v))) version[k] = v }\nif (p.pdf == true || str(p.pdf) == 'true') version.pdf = true\n// LB-492 B1: its differences are tracked changes in its doc, so Word Comments and Export make its Word file from the doc\nif ((p.docMarks == true || str(p.docMarks) == 'true') && version.docVersion != null) version.docMarks = true\n// LB-459: saved as a new version it wrote over the document's text; what was typed into the newest version since it was named\n// was named first and is kept on it, as an upload's is (Legal Document | Add n_vrec)\nMap ke = asMap(binding.hasVariable('edits') ? edits : null)\nMap es = asMap(binding.hasVariable('editsSnap') ? editsSnap : null)\nif (doc && vs && ke && num(ke.n) != null && num(vs[-1].n) == num(ke.n)) {\n    if (num(es.entityVersion) != null) {\n        Map prev = asMap(vs[-1].edits)\n        if (prev) vs[-1].editsEarlier = asList(vs[-1].editsEarlier) + [prev]\n        vs[-1].edits = [docVersion: num(es.entityVersion) as long, revision: num(es.revision) != null ? (num(es.revision) as long) : null, by: asMap(ke.by), at: num(ke.at) as long]\n    } else version.note = (str(version.note) ? (str(version.note) + '; ') : '') + 'the words typed into v' + ((num(ke.n) as long) as String) + ' could not be kept'\n}\n// LB-561 (legal-document.add.r.each-new-version-gets-its-own-editable-doc, as Legal Document | Add): the comparison saved as a\n// new version keeps the handle of its own doc; the version that held the row's live doc before (the newest stored before every\n// version was editable, not a PDF or a kept comparison) keeps that live doc as its own handle, and the row moves to the new doc\nif (doc && str(p.artifactId)) {\n    version.artifactId = str(p.artifactId)\n    if (str(dp.artifactId) && !vs.any { str(it.artifactId) == str(dp.artifactId) }) {\n        Map last = vs.reverse().find { !str(it.artifactId) && !(it.pdf == true) && !(asMap(it.cmp) && it.docMarks != true) && !asMap(it.signedCopy) } as Map\n        if (last) last.artifactId = str(dp.artifactId)\n    }\n}\n// the Word file's asset link, so the app downloads and previews it like an upload (LB-194)\nif (version.file instanceof Map && str(p.fileUrl)) version.file = ((Map) version.file) + [url: str(p.fileUrl)]\nString title = str(p.title) ?: str(dp.title) ?: 'Document'\nString action = doc ? 'update' : (str(p.requestId) ? 'create' : 'none')\nList updates = doc ? [[actionType: 'SET', fieldName: 'properties.versions', setValue: vs + [version]],\n                      [actionType: 'SET', fieldName: 'properties.currentVersion', setValue: n]] : []\nif (doc && str(p.artifactId) && str(p.artifactId) != str(dp.artifactId)) updates << [actionType: 'SET', fieldName: 'properties.artifactId', setValue: str(p.artifactId)]\n// a comparison saved as a new document keeps its own doc on its v1 too, so a later version never takes it away\nif (!doc && str(p.artifactId)) version.artifactId = str(p.artifactId)\nMap create = doc ? [:] : [requestId: str(p.requestId), title: title, kind: str(p.kind) == 'comparison' ? 'comparison' : 'document',\n                          source: whose, shared: false, currentVersion: 1, locked: false, removed: false, versions: [version]]\n// a comparison or a PDF has no doc\nif (create && str(p.artifactId)) create.artifactId = str(p.artifactId)\nString requestId = doc ? str(dp.requestId) : str(p.requestId)\nString what = (whose == 'clavia' ? 'published' : 'added') + ' v' + n + ' of ' + title + (vname ? (': ' + vname) : '') + (str(p.note) ? (' (' + str(p.note) + ')') : '')\nList acts = requestId ? [[requestId: requestId, who: by, ev: 'version', at: now, what: what, ref: [docId: doc ? str(doc.id) : null, v: n]]] : []\nreturn [action: action, updates: updates, create: create, activities: acts, documentId: doc ? str(doc.id) : '', versionN: n]",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            docs: storage4.objects.map((v) => v),
            named: callable4,
            params: {
              artifactId: groovy4.result.artifactId,
              cmp: groovy2.result.cmp,
              docMarks: groovy3.result.marks,
              file: code.result.file,
              fileUrl: anAssetSoThe.assetUrl,
              kind: "comparison",
              name: groovy2.result.name,
              note: groovy2.result.summary,
              redline: groovy2.result.redline,
              requestId: groovy2.result.requestId,
              title: groovy2.result.title,
              whose: "clavia",
            },
            userId: RUN.userId,
            userName: USER.name,
          },
        }, { disableLogging: false });
        // Condition
        if (and(
          eq(groovy5.result.action, "update"),
        )) {
          // Storage
          op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
            recordId: groovy5.result.documentId,
            writeThroughSessionVariables: false,
            object_type: "legal_document",
            skipIfBlank: false,
            skipPermissionCheck: false,
            updateFields: groovy5.result.updates.map((v) => ({
              actionType: v.actionType,
              fieldName: v.fieldName,
              setValue: v.setValue,
            })),
            skipSchemaValidation: true,
            unsetIfNull: false,
          }, { disableLogging: false });
        } else {
          // Storage
          storage5 = op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
            useRawPayload: true,
            rawPayload: groovy5.result.create,
            writeThroughSessionVariables: false,
            inlineRefresh: false,
            object_type: "legal_document",
            skipIfBlank: false,
            skipSchemaValidation: false,
            useUuid: false,
            batching: false,
          }, { disableLogging: false });
        }
        // Storage
        op("storage_by_unifyapps", "storage_by_unifyapps_bulk_create_records", {
          useRawPayload: false,
          object_type: "legal_activity",
          records: groovy5.result.activities.map((v) => ({
            at: v.at,
            attachments: {
              items: v.attachments[0],
              source: v.attachments,
              "ua:type": "mappedArray",
            },
            contractId: v.contractId,
            ev: v.ev,
            internal: v.internal,
            mentions: {
              items: v.mentions[0],
              source: v.mentions,
              "ua:type": "mappedArray",
            },
            msg: v.msg,
            ref: v.ref,
            replyTo: v.replyTo,
            requestId: v.requestId,
            rule: v.rule,
            to: v.to,
            via: v.via,
            what: v.what,
            who: v.who,
          })),
          skipIfBlank: false,
          skipUpdate: false,
          skipSchemaValidation: false,
        }, { disableLogging: false });
        // Groovy
        const groovy6 = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
          output: {
            additionalProperties: false,
            properties: {
              documentId: {
                type: "string",
              },
            },
            required: [],
            type: "object",
          },
          input: {
            additionalProperties: false,
            properties: {
              created: {
                type: "string",
              },
              existing: {
                type: "string",
              },
            },
            required: [],
            type: "object",
          },
          code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\nString a = str(binding.hasVariable('existing') ? existing : null)\nString b = str(binding.hasVariable('created') ? created : null)\nreturn [documentId: a ?: b]",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            created: storage5.id,
            existing: groovy5.result.documentId,
          },
        }, { disableLogging: false });
        // Variable by UnifyApps
        const variableByUnifyapps = op("variable_by_unifyapps", "variable_by_unifyapps_get_session_variables", {
          variableSchema: {
            additionalProperties: false,
            properties: {
              aiAgentId: {
                title: "Ai Agent Id",
                type: "string",
              },
              caseId: {
                title: "Case Id",
                type: "string",
              },
              routineId: {
                title: "Routine Id",
                type: "string",
              },
            },
            required: [],
            type: "object",
          },
        }, { disableLogging: false });
        // Condition
        if (and(
          exists(variableByUnifyapps.caseId),
        )) {
          // Trigger Preview Interface (Canvas)
          op("callables", "callables_call_automation", {
            automationId: "6aedb32703a4380110785a44",
            runtimeConnections: {},
            synchronous: true,
            parameters: {
              action: "compared",
              caseId: variableByUnifyapps.caseId,
              documentId: groovy6.result.documentId,
            },
            version: "-1",
            executeOnSameVM: false,
          }, { onError: "CONTINUE", disableLogging: false });
        }
        // Callable
        return {
          documentId: groovy6.result.documentId,
          error: "",
          ok: true,
          summary: groovy2.result.summary,
          title: groovy2.result.title,
          versionN: groovy5.result.versionN,
        };
      } else {
        // Callable
        return {
          error: groovy2.result.error,
          ok: false,
        };
      }
    } else {
      // Callable
      return {
        error: groovy.result.error,
        ok: false,
      };
    }
  },
);
