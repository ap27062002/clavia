import { automation, callable, op, RUN, TRIGGER, and, each, eq } from "@ua/automations";

export default automation(
  {
    name: "Legal Repository | Groups",
    description: "The chat composer's Add from Repository picker: the counts, groups and search over every Repository document the caller may see (as Legal Repository | List shows them). groupBy counterparty/type pages groups; groupBy empty with sample gives the All tab's top groups of each kind; search or neither gives a flat items page; filters gives the flat, filtered list, most recently changed first, with facets. Legal roles only.",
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
        additionalProperties: true,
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
          totals: {
            type: "object",
            additionalProperties: true,
          },
          groups: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          items: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          cursor: {
            type: "string",
          },
          facets: {
            type: "object",
            additionalProperties: true,
          },
        },
        required: [],
      },
      setup: {
        type: "object",
        additionalProperties: true,
        properties: {
          search: {
            type: "string",
          },
          groupBy: {
            type: "string",
            title: "counterparty, type, or empty/null",
          },
          sample: {
            type: "object",
            additionalProperties: true,
            title: "{groups, rows}: All tab sample",
          },
          cursor: {
            type: "string",
          },
          limit: {
            type: "integer",
          },
          filters: {
            type: "object",
            additionalProperties: true,
            title: "{counterparty[], type[], format[], owner[], modifiedDays 0/7/30/365}: the picker's flat, filtered list",
          },
        },
        required: [],
      },
    }),
  },
  (t) => {
    // Storage: the Legal access settings
    const storageTheLegalAccess = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
    // Standard entities: the caller's app roles
    const standardEntitiesTheCaller = op("standard_entities", "standard_entities_fetch_users_roles", {
      applicationId: `=IF(ISBLANK(${storageTheLegalAccess.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${storageTheLegalAccess.objects[0].properties.legalAccess.applicationId})`,
      user: RUN.userId,
    }, { onError: "CONTINUE", disableLogging: false });
    // Groovy: the Legal side gate, as Legal Repository | List
    const groovyTheLegalSide = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: false,
        properties: {
          admin: {
            type: "string",
          },
          deny: {
            type: "string",
          },
          error: {
            type: "string",
          },
          uid: {
            type: "string",
          },
        },
        required: [],
      },
      input: {
        type: "object",
        additionalProperties: false,
        properties: {
          anon: {
            type: "string",
          },
          legalAccess: {
            type: "object",
            additionalProperties: true,
          },
          roles: {
            type: "object",
            additionalProperties: true,
          },
          userId: {
            type: "string",
          },
        },
        required: [],
      },
      code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\ndef isOn = { Object o -> o == true || (o instanceof Number && ((Number) o).doubleValue() != 0) || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef TYPES = [mutual_nda: 'Mutual NDA', one_way_nda: 'One-way NDA', msa: 'MSA', dpa: 'DPA', sow: 'SoW', order_form: 'Order Form',\n             notice_of_non_renewal: 'Notice of Non-renewal', other: 'Other']\ndef SOURCES = ['device-upload': 'Device upload', sharepoint: 'SharePoint', 'google-drive': 'Google Drive', clavia: 'Clavia']\ndef STATUS = [active: 'Active', expired: 'Expired', terminated: 'Terminated']\ndef STEPS = [reading: 'Reading files', 'recognising-text': 'Recognising text in scans', 'checking-signatures': 'Checking signatures',\n             'checking-duplicates': 'Checking for duplicates', matching: 'Matching type and counterparty', extracting: 'Extracting fields']\ndef REASONS = ['not-signed': 'Not signed by all parties', unreadable: 'Could not be read']\ndef DOC_FIELD_NAMES = ['counterparty', 'type', 'status', 'end date', 'signed date', 'last updated', 'source']\ndef day = { Object x -> String t = str(x); if (!(t ==~ /\\d{4}-\\d{2}-\\d{2}/)) return null; try { return LocalDate.parse(t) } catch (Exception e) { return null } }\n// \"today\" is the person's own date (the browser sends it); a run with none uses UTC's\ndef todayOf = { Object x -> day(x) ?: LocalDate.now(ZoneOffset.UTC) }\ndef MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']\ndef shown = { Object x -> LocalDate d = (x instanceof LocalDate) ? (LocalDate) x : day(x); d == null ? '' : (d.dayOfMonth + ' ' + MON[d.monthValue - 1] + ' ' + d.year) }\n// in force on its End date itself, Expired from the day after\ndef isExpired = { Map d, LocalDate today -> LocalDate e = day(d.endDate); e != null && e.isBefore(today) && day(d.terminatedOn) == null }\n// LB-871: the status worked out from the dates alone\ndef workedOutOf = { Map d, LocalDate today -> day(d.terminatedOn) != null ? 'terminated' : (isExpired(d, today) ? 'expired' : 'active') }\n// LB-871: a Status set by hand (Active or Expired) wins over the worked-out one, Terminated over both; an Active set on or before the\n// End date still ends the day after it, as a worked-out one does; set after it, it stays Active\ndef statusOf = { Map d, LocalDate today ->\n    if (day(d.terminatedOn) != null) return 'terminated'\n    String hs = str(d.statusSet)\n    if (hs == 'expired') return 'expired'\n    if (hs == 'active') {\n        LocalDate on = day(d.statusSetOn), e = day(d.endDate)\n        if (on != null && e != null && !on.isAfter(e) && isExpired(d, today)) return 'expired'\n        return 'active'\n    }\n    workedOutOf(d, today)\n}\n// the day a document's 7 years start: the day after its End date, or the day it was terminated while still in force\ndef endDayOf = { Map d, LocalDate today ->\n    LocalDate t = day(d.terminatedOn), e = day(d.endDate)\n    // LB-871 (U1): none while an Active set by hand is in force; a hand-set Expired never starts them (the dates alone do)\n    if (t == null && str(d.statusSet) == 'active') {\n        LocalDate on = day(d.statusSetOn)\n        if (!(on != null && e != null && !on.isAfter(e) && e.isBefore(today))) return null\n    }\n    if (t != null && (isOn(d.terminatedWhileInForce) || e == null)) return t\n    e != null ? e.plusDays(1) : null\n}\ndef pastSeven = { Map d, LocalDate today -> LocalDate s = endDayOf(d, today); s != null && !today.isBefore(s.plusYears(7)) }\ndef pastRetention = { Map d, LocalDate today, long now -> pastSeven(d, today) && !(num(d.eraseNotBefore) != null && ((num(d.eraseNotBefore) as long) > now)) }\n// a document's counterparty names, free text in the order kept (a row from before the list holds its one name); a name with no\n// letter or digit (\"-\") is no name\ndef cpNames = { Map d ->\n    def ok = { String x -> (x =~ /[\\p{L}\\p{N}]/).find() }\n    List l = asList(d.counterpartyNames).collect { str(it).replaceAll(/\\s+/, ' ').trim() }.findAll { ok(it) }\n    String one = str(d.counterpartyName).replaceAll(/\\s+/, ' ').trim()\n    (l || !ok(one)) ? l : [one]\n}\n// who may see a document and how: Legal Admins and its owner edit it (fields, Delete, Share); its Viewers, and every Legal user while\n// General access is Everyone, only view it (open, read, download); nobody else sees it. No General access stored is Restricted.\ndef idsIn = { Object o ->\n    if (o instanceof String && str(o).startsWith('[')) {\n        try { o = new groovy.json.JsonSlurper().parseText(str(o)) } catch (Exception e) { o = str(o).replaceAll(/^\\[|\\]$/, '').split(',').collect { it.trim() } }\n    }\n    (o instanceof Collection ? (o as List) : []).collect { str(it) }.findAll { it }\n}\ndef accessOf = { Map d, String uid, Object admin ->\n    if (str(admin) == 'yes' || isOn(admin)) return 'editor'\n    if (uid && str(d.owner) == uid) return 'editor'\n    if (uid && asList(d.sharedWith).collect { str(it) }.contains(uid)) return 'viewer'\n    str(d.generalAccess) == 'everyone' ? 'viewer' : ''\n}\ndef view = { Map d, LocalDate today ->\n    String st = statusOf(d, today); List cps = cpNames(d)\n    [id: str(d.id), name: str(d.name), counterparty: cps ? cps[0] : '', counterparties: cps, type: str(d.documentType) ?: 'other',\n     typeLabel: TYPES[str(d.documentType)] ?: 'Other', status: st, statusLabel: STATUS[st], terminatedOn: str(d.terminatedOn),\n     endDate: str(d.endDate), signedDate: str(d.signedDate),\n     lastUpdated: num(d.lastUpdated) != null ? (num(d.lastUpdated) as long) : null, createdOn: num(d.createdOn) != null ? (num(d.createdOn) as long) : null,\n     source: str(d.source), sourceLabel: SOURCES[str(d.source)] ?: '', fileFormat: str(d.fileFormat),\n     statusSet: str(d.statusSet), statusSetOn: str(d.statusSetOn), statusWorkedOut: workedOutOf(d, today)]\n}\n// counterparty names: case and spaces aside (exact), and punctuation and legal-form endings aside (approximate)\ndef norm = { Object x -> str(x).replaceAll(/\\s+/, ' ').toLowerCase() }\n// legal-form endings, by family: two names whose endings are of different families (Corp and GmbH) are different entities\ndef FORMS = [ltd: 'ltd', limited: 'ltd', inc: 'inc', incorporated: 'inc', llc: 'llc', llp: 'llp', lp: 'lp', plc: 'plc', gmbh: 'gmbh', ag: 'ag',\n             sa: 'sa', sas: 'sas', sarl: 'sarl', bv: 'bv', nv: 'nv', pvt: 'pvt', private: 'pvt', pte: 'pte', pty: 'pty', corp: 'corp', corporation: 'corp',\n             co: 'co', company: 'co', kk: 'kk', oy: 'oy', oyj: 'oy', ab: 'ab', as: 'as', aps: 'aps', spa: 'spa', srl: 'srl', sl: 'sl', ug: 'ug', kg: 'kg',\n             se: 'se', lda: 'lda', sro: 'sro']\ndef words = { Object x -> (norm(x).replace('&', ' and ').replaceAll(/[^\\p{L}\\p{N}]+/, ' ').trim().split(/\\s+/) as List).findAll { it } }\ndef core = { Object x -> List w = words(x); while (w.size() > 1 && FORMS.containsKey(w[-1])) w = w[0..-2]; w.join(' ') }\ndef formsOf = { Object x -> List w = words(x); Set f = [] as Set; while (w.size() > 1 && FORMS.containsKey(w[-1])) { f << FORMS[w[-1]]; w = w[0..-2] }; f }\ndef lev = { String a, String b ->\n    int[] prev = new int[b.length() + 1]; int[] cur = new int[b.length() + 1]\n    for (int j = 0; j <= b.length(); j++) prev[j] = j\n    for (int i = 1; i <= a.length(); i++) {\n        cur[0] = i\n        for (int j = 1; j <= b.length(); j++) cur[j] = Math.min(Math.min(cur[j - 1] + 1, prev[j] + 1), prev[j - 1] + (a.charAt(i - 1) == b.charAt(j - 1) ? 0 : 1))\n        int[] t = prev; prev = cur; cur = t\n    }\n    prev[b.length()]\n}\n// approximately the same name: equal once case, punctuation, spaces and endings like Ltd or Inc are left aside, or at most\n// 1 letter apart at any length (2 for 8 letters or more) with the same numbers in both; endings of two different families never match\ndef digitRuns = { String s -> (s =~ /\\d+/).collect { it.toString() } }\ndef nearName = { Object x, Object y ->\n    String a = core(x).replace(' ', ''), b = core(y).replace(' ', '')\n    if (!a || !b) return false\n    Set fa = formsOf(x), fb = formsOf(y)\n    if (fa && fb && fa != fb) return false\n    if (a == b) return true\n    // a letter in a one-character name is no typo; numbers never differ (\"Globex QA0010\" is not \"Globex QA0103\")\n    int n = Math.min(a.length(), b.length())\n    if (n < 2 || Math.abs(a.length() - b.length()) > 2 || digitRuns(a) != digitRuns(b)) return false\n    lev(a, b) <= (n >= 8 ? 2 : 1)\n}\n// a value still close to what was read: at least 70% alike once case and spaces are aside (letters changed at most 30% of the longer)\ndef closeTo = { Object a, Object b -> String x = norm(a), y = norm(b); x == y || (x && y && lev(x, y) * 10 <= Math.max(x.length(), y.length()) * 3) }\ndef fileOut = { Object f -> Map m = asMap(f); m.findAll { k, x -> k in ['name', 'source', 'sourceType', 'fileType', 'fileFormat', 'mimeType', 'size', 'url'] } }\n// one set of counterparty names, as kept and whatever their order: what a duplicate shares with the document it copies (no two\n// spellings are matched, so \"Acme Corp\" and \"ACME Corp.\" are two counterparties)\ndef namesKey = { List ns -> (ns.unique(false).sort(false) as List).join('\\u0001') }\n// a file's name without its extension, as a document is named\ndef stem = { Object f -> String n = str(f); n.contains('.') ? n.substring(0, n.lastIndexOf('.')) : n }\n// each person's Delete is a hold of its own, {id, by, until}; a document held under the single deleteHoldId has one, by nobody known\ndef holdsOf = { Map d -> List hs = asList(d.deleteHolds).collect { asMap(it) }.findAll { str(it.id) }\n    (!hs && str(d.deleteHoldId)) ? [[id: str(d.deleteHoldId), by: '', until: 0]] : hs }\n// a held document is gone at once for whoever pressed Delete, and for everyone once that person's Undo time is over; marked for the\n// retention erase (held with no hold), or held by nobody known, it is gone for everyone\ndef heldFor = { Map d, String uid, long now ->\n    // a document waiting for its upload to end is on no list yet, for anyone\n    if (isOn(d.waiting)) return true\n    if (num(d.deleteHeldAt) == null) return false\n    List hs = holdsOf(d)\n    !hs || hs.any { Map h -> !str(h.by) || str(h.by) == uid || now >= ((num(h.until) ?: 0) as long) }\n}\n\n// a Legal user holds the Legal access side role, a Legal Admin also the Admin level role: the role ids in legal_intake_settings.legalAccess,\n// with no id in code and no fallback (legal-request.r.a-person-is-one-team-and-one-role, dec.2026-11-19.side-and-level-roles-given-by-six-teams)\nMap acc = asMap(v('legalAccess'))\n// in a run the roles step answers a Set, which asList would drop\nList mine = idsIn(asMap(v('roles')).userRoles)\nString uid = str(v('userId'))\nboolean signedIn = !isOn(v('anon')) && uid && !(uid in ['0', '-1', 'null', 'undefined'])\nList legalSide = idsIn(acc.legalSideRoleIds), nonLegalSide = idsIn(acc.nonLegalSideRoleIds), adminLevel = idsIn(acc.adminRoleIds)\nList seniorLevel = idsIn(acc.seniorRoleIds), juniorLevel = idsIn(acc.juniorRoleIds)\n// an empty or unreadable setting refuses: nobody gets in by default\nboolean accessSet = legalSide && nonLegalSide && adminLevel && seniorLevel && juniorLevel\nboolean legal = signedIn && accessSet && mine.any { it in legalSide }\n// a Legal Admin holds the Legal access side role and the Admin level role (the app's isLegalAdmin); a Non-Legal Admin is not one\nboolean admin = legal && mine.any { it in adminLevel }\nreturn [deny: legal ? 'no' : 'yes', uid: uid, admin: admin ? 'yes' : 'no',\n        error: !signedIn ? 'Sign in to use the Repository.' : (!accessSet ? 'Who counts as Legal is not set up on this tenant (Settings, legalAccess), so the Repository cannot be used.' : (legal ? '' : 'Only the legal team can use the Repository.'))]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        anon: RUN.isAnonymousUser,
        legalAccess: storageTheLegalAccess.objects[0].properties.legalAccess,
        roles: standardEntitiesTheCaller,
        userId: RUN.userId,
      },
    }, { disableLogging: false });
    // Condition: not on the Legal side
    if (and(
      eq(groovyTheLegalSide.result.deny, "yes"),
    )) {
      // Callable
      return {
        success: false,
        reason: "NOT_ALLOWED",
        message: groovyTheLegalSide.result.error,
        totals: {},
        groups: [],
        items: [],
      };
    } else {
      // Storage: how many documents
      const storageHowManyDocuments = op("storage_by_unifyapps", "storage_by_unifyapps_count_records", {
        object_type: "legal_repository_document",
      }, { disableLogging: false });
      // Groovy: the page offsets
      const groovyThePageOffsets = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          type: "object",
          additionalProperties: false,
          properties: {
            offsets: {
              type: "array",
              items: {
                type: "integer",
              },
            },
          },
          required: [],
        },
        input: {
          type: "object",
          additionalProperties: false,
          properties: {
            count: {
              type: "integer",
            },
          },
          required: [],
        },
        code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\nint n = (int) (num(v('count')) ?: 0), size = 5000\nList offsets = []\nfor (int o = 0; o < n; o += size) offsets << o\nreturn [offsets: offsets ?: [0]]",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          count: storageHowManyDocuments.count,
        },
      }, { disableLogging: false });
      // Variable
      const variable = op("variable_by_unifyapps", "variable_by_unifyapps_create_list", {
        createList: {
          "ua:type": "mappedArray",
        },
        "ua:title": "pages",
        "ua:list_type": "OBJECT",
      }, { disableLogging: false });
      // Loop: every page of documents
      for (const loopEveryPageOf of each(groovyThePageOffsets.result.offsets, {
        repeatMode: "SINGLE",
        captureIterations: true,
      })) {
        // Storage
        const storage = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
            offset: loopEveryPageOf,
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
            "properties.lastUpdated",
            "properties.createdOn",
            "properties.fileFormat",
            "properties.deleteHeldAt",
            "properties.deleteHoldId",
            "properties.deleteHolds",
            "properties.waiting",
          ],
          includeTotalCount: false,
          numberOfRecordsToFetch: "MULTIPLE",
          readThroughSessionVariables: false,
        }, { disableLogging: true });
        // Variable
        op("variable_by_unifyapps", "variable_by_unifyapps_add_item_to_list", {
          itemToAdd: {
            rows: storage.objects.map((v) => v),
          },
          insertLocation: "END",
          captureAddedItem: false,
          listName: variable.items[0],
        }, { disableLogging: true });
      }
      // Groovy: join the pages, each document once
      const groovyJoinThePages = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          type: "object",
          additionalProperties: false,
          properties: {
            count: {
              type: "integer",
            },
            docs: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
          },
          required: [],
        },
        input: {
          type: "object",
          additionalProperties: false,
          properties: {
            pages: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
          },
          required: [],
        },
        code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\nList docs = []\nasList(v('pages')).each { Object p -> asList(asMap(p).rows).each { if (it instanceof Map) docs << it } }\n// a document read twice (pages shift while a delete lands mid-read) counts once\nSet seen = [] as Set\ndocs = docs.findAll { Map d -> String id = str(d.id); boolean ok = id && !seen.contains(id); if (ok) seen << id; ok }\nreturn [docs: docs, count: docs.size()]",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          pages: variable.items.map((v) => v),
        },
      }, { disableLogging: true });
      // Groovy: counts, groups and search
      const groovyCountsGroupsAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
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
            totals: {
              type: "object",
              additionalProperties: true,
            },
            groups: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
            items: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
            cursor: {
              type: "string",
            },
            withItems: {
              type: "string",
            },
            facets: {
              type: "object",
              additionalProperties: true,
            },
          },
          required: [],
        },
        input: {
          type: "object",
          additionalProperties: false,
          properties: {
            admin: {
              type: "string",
            },
            docs: {
              type: "array",
              items: {
                type: "object",
                additionalProperties: true,
              },
            },
            params: {
              type: "object",
              additionalProperties: true,
            },
            uid: {
              type: "string",
            },
          },
          required: [],
        },
        code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\ndef isOn = { Object o -> o == true || (o instanceof Number && ((Number) o).doubleValue() != 0) || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef TYPES = [mutual_nda: 'Mutual NDA', one_way_nda: 'One-way NDA', msa: 'MSA', dpa: 'DPA', sow: 'SoW', order_form: 'Order Form',\n             notice_of_non_renewal: 'Notice of Non-renewal', other: 'Other']\ndef SOURCES = ['device-upload': 'Device upload', sharepoint: 'SharePoint', 'google-drive': 'Google Drive', clavia: 'Clavia']\ndef STATUS = [active: 'Active', expired: 'Expired', terminated: 'Terminated']\ndef STEPS = [reading: 'Reading files', 'recognising-text': 'Recognising text in scans', 'checking-signatures': 'Checking signatures',\n             'checking-duplicates': 'Checking for duplicates', matching: 'Matching type and counterparty', extracting: 'Extracting fields']\ndef REASONS = ['not-signed': 'Not signed by all parties', unreadable: 'Could not be read']\ndef DOC_FIELD_NAMES = ['counterparty', 'type', 'status', 'end date', 'signed date', 'last updated', 'source']\ndef day = { Object x -> String t = str(x); if (!(t ==~ /\\d{4}-\\d{2}-\\d{2}/)) return null; try { return LocalDate.parse(t) } catch (Exception e) { return null } }\n// \"today\" is the person's own date (the browser sends it); a run with none uses UTC's\ndef todayOf = { Object x -> day(x) ?: LocalDate.now(ZoneOffset.UTC) }\ndef MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']\ndef shown = { Object x -> LocalDate d = (x instanceof LocalDate) ? (LocalDate) x : day(x); d == null ? '' : (d.dayOfMonth + ' ' + MON[d.monthValue - 1] + ' ' + d.year) }\n// in force on its End date itself, Expired from the day after\ndef isExpired = { Map d, LocalDate today -> LocalDate e = day(d.endDate); e != null && e.isBefore(today) && day(d.terminatedOn) == null }\n// LB-871: the status worked out from the dates alone\ndef workedOutOf = { Map d, LocalDate today -> day(d.terminatedOn) != null ? 'terminated' : (isExpired(d, today) ? 'expired' : 'active') }\n// LB-871: a Status set by hand (Active or Expired) wins over the worked-out one, Terminated over both; an Active set on or before the\n// End date still ends the day after it, as a worked-out one does; set after it, it stays Active\ndef statusOf = { Map d, LocalDate today ->\n    if (day(d.terminatedOn) != null) return 'terminated'\n    String hs = str(d.statusSet)\n    if (hs == 'expired') return 'expired'\n    if (hs == 'active') {\n        LocalDate on = day(d.statusSetOn), e = day(d.endDate)\n        if (on != null && e != null && !on.isAfter(e) && isExpired(d, today)) return 'expired'\n        return 'active'\n    }\n    workedOutOf(d, today)\n}\n// the day a document's 7 years start: the day after its End date, or the day it was terminated while still in force\ndef endDayOf = { Map d, LocalDate today ->\n    LocalDate t = day(d.terminatedOn), e = day(d.endDate)\n    // LB-871 (U1): none while an Active set by hand is in force; a hand-set Expired never starts them (the dates alone do)\n    if (t == null && str(d.statusSet) == 'active') {\n        LocalDate on = day(d.statusSetOn)\n        if (!(on != null && e != null && !on.isAfter(e) && e.isBefore(today))) return null\n    }\n    if (t != null && (isOn(d.terminatedWhileInForce) || e == null)) return t\n    e != null ? e.plusDays(1) : null\n}\ndef pastSeven = { Map d, LocalDate today -> LocalDate s = endDayOf(d, today); s != null && !today.isBefore(s.plusYears(7)) }\ndef pastRetention = { Map d, LocalDate today, long now -> pastSeven(d, today) && !(num(d.eraseNotBefore) != null && ((num(d.eraseNotBefore) as long) > now)) }\n// a document's counterparty names, free text in the order kept (a row from before the list holds its one name); a name with no\n// letter or digit (\"-\") is no name\ndef cpNames = { Map d ->\n    def ok = { String x -> (x =~ /[\\p{L}\\p{N}]/).find() }\n    List l = asList(d.counterpartyNames).collect { str(it).replaceAll(/\\s+/, ' ').trim() }.findAll { ok(it) }\n    String one = str(d.counterpartyName).replaceAll(/\\s+/, ' ').trim()\n    (l || !ok(one)) ? l : [one]\n}\n// who may see a document and how: Legal Admins and its owner edit it (fields, Delete, Share); its Viewers, and every Legal user while\n// General access is Everyone, only view it (open, read, download); nobody else sees it. No General access stored is Restricted.\ndef idsIn = { Object o ->\n    if (o instanceof String && str(o).startsWith('[')) {\n        try { o = new groovy.json.JsonSlurper().parseText(str(o)) } catch (Exception e) { o = str(o).replaceAll(/^\\[|\\]$/, '').split(',').collect { it.trim() } }\n    }\n    (o instanceof Collection ? (o as List) : []).collect { str(it) }.findAll { it }\n}\ndef accessOf = { Map d, String uid, Object admin ->\n    if (str(admin) == 'yes' || isOn(admin)) return 'editor'\n    if (uid && str(d.owner) == uid) return 'editor'\n    if (uid && asList(d.sharedWith).collect { str(it) }.contains(uid)) return 'viewer'\n    str(d.generalAccess) == 'everyone' ? 'viewer' : ''\n}\ndef view = { Map d, LocalDate today ->\n    String st = statusOf(d, today); List cps = cpNames(d)\n    [id: str(d.id), name: str(d.name), counterparty: cps ? cps[0] : '', counterparties: cps, type: str(d.documentType) ?: 'other',\n     typeLabel: TYPES[str(d.documentType)] ?: 'Other', status: st, statusLabel: STATUS[st], terminatedOn: str(d.terminatedOn),\n     endDate: str(d.endDate), signedDate: str(d.signedDate),\n     lastUpdated: num(d.lastUpdated) != null ? (num(d.lastUpdated) as long) : null, createdOn: num(d.createdOn) != null ? (num(d.createdOn) as long) : null,\n     source: str(d.source), sourceLabel: SOURCES[str(d.source)] ?: '', fileFormat: str(d.fileFormat),\n     statusSet: str(d.statusSet), statusSetOn: str(d.statusSetOn), statusWorkedOut: workedOutOf(d, today)]\n}\n// counterparty names: case and spaces aside (exact), and punctuation and legal-form endings aside (approximate)\ndef norm = { Object x -> str(x).replaceAll(/\\s+/, ' ').toLowerCase() }\n// legal-form endings, by family: two names whose endings are of different families (Corp and GmbH) are different entities\ndef FORMS = [ltd: 'ltd', limited: 'ltd', inc: 'inc', incorporated: 'inc', llc: 'llc', llp: 'llp', lp: 'lp', plc: 'plc', gmbh: 'gmbh', ag: 'ag',\n             sa: 'sa', sas: 'sas', sarl: 'sarl', bv: 'bv', nv: 'nv', pvt: 'pvt', private: 'pvt', pte: 'pte', pty: 'pty', corp: 'corp', corporation: 'corp',\n             co: 'co', company: 'co', kk: 'kk', oy: 'oy', oyj: 'oy', ab: 'ab', as: 'as', aps: 'aps', spa: 'spa', srl: 'srl', sl: 'sl', ug: 'ug', kg: 'kg',\n             se: 'se', lda: 'lda', sro: 'sro']\ndef words = { Object x -> (norm(x).replace('&', ' and ').replaceAll(/[^\\p{L}\\p{N}]+/, ' ').trim().split(/\\s+/) as List).findAll { it } }\ndef core = { Object x -> List w = words(x); while (w.size() > 1 && FORMS.containsKey(w[-1])) w = w[0..-2]; w.join(' ') }\ndef formsOf = { Object x -> List w = words(x); Set f = [] as Set; while (w.size() > 1 && FORMS.containsKey(w[-1])) { f << FORMS[w[-1]]; w = w[0..-2] }; f }\ndef lev = { String a, String b ->\n    int[] prev = new int[b.length() + 1]; int[] cur = new int[b.length() + 1]\n    for (int j = 0; j <= b.length(); j++) prev[j] = j\n    for (int i = 1; i <= a.length(); i++) {\n        cur[0] = i\n        for (int j = 1; j <= b.length(); j++) cur[j] = Math.min(Math.min(cur[j - 1] + 1, prev[j] + 1), prev[j - 1] + (a.charAt(i - 1) == b.charAt(j - 1) ? 0 : 1))\n        int[] t = prev; prev = cur; cur = t\n    }\n    prev[b.length()]\n}\n// approximately the same name: equal once case, punctuation, spaces and endings like Ltd or Inc are left aside, or at most\n// 1 letter apart at any length (2 for 8 letters or more) with the same numbers in both; endings of two different families never match\ndef digitRuns = { String s -> (s =~ /\\d+/).collect { it.toString() } }\ndef nearName = { Object x, Object y ->\n    String a = core(x).replace(' ', ''), b = core(y).replace(' ', '')\n    if (!a || !b) return false\n    Set fa = formsOf(x), fb = formsOf(y)\n    if (fa && fb && fa != fb) return false\n    if (a == b) return true\n    // a letter in a one-character name is no typo; numbers never differ (\"Globex QA0010\" is not \"Globex QA0103\")\n    int n = Math.min(a.length(), b.length())\n    if (n < 2 || Math.abs(a.length() - b.length()) > 2 || digitRuns(a) != digitRuns(b)) return false\n    lev(a, b) <= (n >= 8 ? 2 : 1)\n}\n// a value still close to what was read: at least 70% alike once case and spaces are aside (letters changed at most 30% of the longer)\ndef closeTo = { Object a, Object b -> String x = norm(a), y = norm(b); x == y || (x && y && lev(x, y) * 10 <= Math.max(x.length(), y.length()) * 3) }\ndef fileOut = { Object f -> Map m = asMap(f); m.findAll { k, x -> k in ['name', 'source', 'sourceType', 'fileType', 'fileFormat', 'mimeType', 'size', 'url'] } }\n// one set of counterparty names, as kept and whatever their order: what a duplicate shares with the document it copies (no two\n// spellings are matched, so \"Acme Corp\" and \"ACME Corp.\" are two counterparties)\ndef namesKey = { List ns -> (ns.unique(false).sort(false) as List).join('\\u0001') }\n// a file's name without its extension, as a document is named\ndef stem = { Object f -> String n = str(f); n.contains('.') ? n.substring(0, n.lastIndexOf('.')) : n }\n// each person's Delete is a hold of its own, {id, by, until}; a document held under the single deleteHoldId has one, by nobody known\ndef holdsOf = { Map d -> List hs = asList(d.deleteHolds).collect { asMap(it) }.findAll { str(it.id) }\n    (!hs && str(d.deleteHoldId)) ? [[id: str(d.deleteHoldId), by: '', until: 0]] : hs }\n// a held document is gone at once for whoever pressed Delete, and for everyone once that person's Undo time is over; marked for the\n// retention erase (held with no hold), or held by nobody known, it is gone for everyone\ndef heldFor = { Map d, String uid, long now ->\n    // a document waiting for its upload to end is on no list yet, for anyone\n    if (isOn(d.waiting)) return true\n    if (num(d.deleteHeldAt) == null) return false\n    List hs = holdsOf(d)\n    !hs || hs.any { Map h -> !str(h.by) || str(h.by) == uid || now >= ((num(h.until) ?: 0) as long) }\n}\n\n\nMap p = asMap(v('params'))\nString uid = str(v('uid')); long now = nowMs()\nObject admin = v('admin')\ndef intOf = { Object x -> x instanceof Number ? ((Number) x).intValue() : (str(x) ==~ /-?\\d+/ ? (str(x) as int) : null) }\ndef bad = { String m -> [success: false, reason: 'BAD_INPUT', message: m, totals: [:], groups: [], items: [], cursor: '', withItems: 'no'] }\nString gb = str(p.groupBy)\nif (gb == 'null') gb = ''\nif (!(gb in ['', 'counterparty', 'type'])) return bad('groupBy must be counterparty, type or empty.')\n// the same documents the Repository list shows this person: not held for delete, not waiting, and theirs to see\nList raw = asList(v('docs')).collect { row(it) }.findAll { it.id && !heldFor(it, uid, now) && accessOf(it, uid, admin) }\n// the file's format as the picker's Format filter names it: PDF, DOC (Word, old or new), or the extension in capitals; a\n// document that states none is a PDF, as the Repository page opens it\ndef formatOf = { Object x -> String f = str(x).toLowerCase().replaceAll(/^\\./, ''); !f || f == 'pdf' ? 'PDF' : (f in ['doc', 'docx'] ? 'DOC' : f.toUpperCase()) }\ndef itemOf = { Map d -> List cps = cpNames(d); String ty = str(d.documentType) ?: 'other'\n    Long up = num(d.lastUpdated) != null ? (num(d.lastUpdated) as long) : null\n    long made = num(d.createdOn) != null ? (num(d.createdOn) as long) : 0L\n    [id: str(d.id), name: str(d.name), counterparty: cps ? cps[0] : '', counterparties: cps, type: ty, typeLabel: TYPES[ty] ?: 'Other',\n     updatedAt: up, createdOn: made,\n     // the picker's list: who owns it (a user id; the browser shows the name), its format, and when it last changed\n     owner: str(d.owner), format: formatOf(d.fileFormat), modifiedAt: up != null ? up : made] }\n// newest first, as the Repository list's default order\nList items = raw.collect { itemOf(it) }.sort(false) { Map a, Map b -> ((b.createdOn as long) <=> (a.createdOn as long)) ?: (a.id <=> b.id) }\ndef pub = { Map r -> r.findAll { k, x -> k != 'createdOn' } }\n// grouped by counterparty, a document with several names sits under each of them (as the Repository list groups); '' is No counterparty\ndef keysOf = { Map r, String by -> by == 'type' ? [r.type] : ((r.counterparties as List).unique() ?: ['']) }\ndef groupsBy = { String by ->\n    Map m = new LinkedHashMap()\n    items.each { Map r -> keysOf(r, by).each { String k -> if (!m.containsKey(k)) m[k] = []; m[k] << r } }\n    m.collect { k, l -> [by: by, key: k, label: by == 'type' ? (TYPES[k] ?: 'Other') : (k ?: 'No counterparty'), rows: l] }\n     .sort(false) { Map a, Map b -> (b.rows.size() <=> a.rows.size()) ?: (a.label.toLowerCase() <=> b.label.toLowerCase()) ?: (a.key <=> b.key) }\n}\nList byCp = groupsBy('counterparty'), byType = groupsBy('type')\nMap totals = [all: items.size(), counterparty: byCp.size(), type: byType.size()]\ndef out = { Map g, int n -> [by: g.by, key: g.key, label: g.label, count: g.rows.size(), docIds: g.rows.take(1000).collect { it.id },\n                            items: g.rows.take(n).collect { pub(it) }] }\nInteger limIn = intOf(p.limit); int lim = limIn == null ? 50 : limIn\nif (lim < 1 || lim > 200) return bad('limit must be 1 to 200.')\nString cur = str(p.cursor)\nif (cur && !(cur ==~ /\\d{1,7}/)) return bad('cursor is not one this automation gave.')\nint off = cur ? (cur as int) : 0\nMap s = asMap(p.sample)\nInteger sgIn = intOf(s.groups), srIn = intOf(s.rows)\nif ((sgIn != null && (sgIn < 1 || sgIn > 20)) || (srIn != null && (srIn < 1 || srIn > 200))) return bad('sample.groups must be 1 to 20 and sample.rows 1 to 200.')\ndef pageOf = { List l -> [l.drop(off).take(lim), off + lim < l.size() ? String.valueOf(off + lim) : ''] }\n// the picker's filters (proto:chat-input-v1/chat-input.html \"Counterparty\", \"Type\", \"Format\", \"Owner\", \"Modified\"): one flat\n// list, most recently changed first, and for each filter every value any visible document has, counted over the documents the\n// search and the OTHER filters leave (a value they leave none of is still listed, with 0)\nMap fIn = (p.filters instanceof Map) ? (Map) p.filters : null\nif (fIn != null) {\n    def valuesIn = { Object o -> asList(o).collect { str(it) } as Set }\n    Set fCp = valuesIn(fIn.counterparty), fTy = valuesIn(fIn.type), fFm = valuesIn(fIn.format), fOw = valuesIn(fIn.owner)\n    Integer mdIn = intOf(fIn.modifiedDays); int mdays = mdIn == null ? 0 : mdIn\n    if (!(mdays in [0, 7, 30, 365])) return bad('filters.modifiedDays must be 0, 7, 30 or 365.')\n    String fq = str(p.search).toLowerCase()\n    def hit = { Map r, String skip ->\n        if (fq && !([r.name, r.typeLabel, r.type, r.format] + (r.counterparties as List)).any { str(it).toLowerCase().contains(fq) }) return false\n        if (skip != 'counterparty' && fCp && !keysOf(r, 'counterparty').any { fCp.contains(it) }) return false\n        if (skip != 'type' && fTy && !fTy.contains(r.type)) return false\n        if (skip != 'format' && fFm && !fFm.contains(r.format)) return false\n        if (skip != 'owner' && fOw && !fOw.contains(r.owner)) return false\n        if (skip != 'modified' && mdays && (now - (r.modifiedAt as long)) > mdays * 86400000L) return false\n        true\n    }\n    def facet = { String key, Closure valsOf, Closure labelOf ->\n        Map counts = new LinkedHashMap()\n        items.each { Map r -> valsOf(r).each { k -> if (!counts.containsKey(k)) counts[k] = 0 } }\n        items.findAll { hit(it, key) }.each { Map r -> (valsOf(r) as List).unique().each { k -> counts[k] = (counts[k] as int) + 1 } }\n        counts.collect { k, n -> [value: k, label: labelOf(k), count: n] }\n              .sort(false) { Map a, Map b -> (b.count <=> a.count) ?: (str(a.label).toLowerCase() <=> str(b.label).toLowerCase()) }\n    }\n    Map facets = [counterparty: facet('counterparty', { Map r -> keysOf(r, 'counterparty') }, { k -> k ?: 'No counterparty' }),\n                  type        : facet('type', { Map r -> [r.type] }, { k -> TYPES[k] ?: 'Other' }),\n                  format      : facet('format', { Map r -> [r.format] }, { k -> k }),\n                  owner       : facet('owner', { Map r -> r.owner ? [r.owner] : [] }, { k -> k })]\n    List hits = items.findAll { hit(it, '') }.sort(false) { Map a, Map b -> ((b.modifiedAt as long) <=> (a.modifiedAt as long)) ?: (a.id <=> b.id) }\n    def pg = pageOf(hits)\n    return [success: true, reason: '', message: '', totals: totals + [matched: hits.size()], groups: [], items: pg[0].collect { pub(it) },\n            cursor: pg[1], withItems: 'yes', facets: facets]\n}\nString q = str(p.search).toLowerCase()\nif (q) {\n    // the words typed, as one piece, inside the name, any counterparty or the type, whatever the case\n    List m = items.findAll { Map r -> ([r.name, r.typeLabel, r.type] + (r.counterparties as List)).any { str(it).toLowerCase().contains(q) } }\n    def pg = pageOf(m)\n    return [success: true, reason: '', message: '', totals: totals + [matched: m.size()], groups: [], items: pg[0].collect { pub(it) }, cursor: pg[1], withItems: 'yes']\n}\nif (gb) {\n    def pg = pageOf(gb == 'type' ? byType : byCp)\n    int n = srIn == null ? 50 : srIn\n    return [success: true, reason: '', message: '', totals: totals, groups: pg[0].collect { out(it, n) }, items: [], cursor: pg[1], withItems: 'no']\n}\nif (p.sample != null) {\n    int ng = sgIn == null ? 3 : sgIn, nr = srIn == null ? 3 : srIn\n    return [success: true, reason: '', message: '', totals: totals, groups: byCp.take(ng).collect { out(it, nr) } + byType.take(ng).collect { out(it, nr) },\n            items: [], cursor: '', withItems: 'no']\n}\ndef pg = pageOf(items)\nreturn [success: true, reason: '', message: '', totals: totals, groups: [], items: pg[0].collect { pub(it) }, cursor: pg[1], withItems: 'yes']\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          admin: groovyTheLegalSide.result.admin,
          docs: groovyJoinThePages.result.docs.map((v) => v),
          params: t,
          uid: groovyTheLegalSide.result.uid,
        },
      }, { disableLogging: true });
      // Callable
      return {
        success: groovyCountsGroupsAnd.result.success,
        reason: groovyCountsGroupsAnd.result.reason,
        message: groovyCountsGroupsAnd.result.message,
        totals: groovyCountsGroupsAnd.result.totals,
        groups: groovyCountsGroupsAnd.result.groups.map((v) => v),
        items: groovyCountsGroupsAnd.result.items.map((v) => v),
        cursor: groovyCountsGroupsAnd.result.cursor,
        facets: groovyCountsGroupsAnd.result.facets,
      };
    }
  },
);
