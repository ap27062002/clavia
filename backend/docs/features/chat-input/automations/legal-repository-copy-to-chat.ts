import { automation, callable, op, RUN, TRIGGER, and, each, eq } from "@ua/automations";

export default automation(
  {
    name: "Legal Repository | Copy To Chat",
    description: "The chat composer's Add from Repository picker: for each of up to 30 Repository documents the caller may see (as Legal Repository | Download decides), makes a platform file of its stored file (USER access scope) that the chat attaches by URL, in place of a browser download and re-upload. Legal roles only.",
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
          files: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: true,
            },
          },
          failed: {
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
        additionalProperties: true,
        properties: {
          docIds: {
            type: "array",
            items: {
              type: "string",
            },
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
        files: [],
        failed: [],
      };
    } else {
      // Groovy: check the ids
      const groovyCheckTheIds = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          type: "object",
          additionalProperties: false,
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
            ids: {
              type: "array",
              items: {
                type: "string",
              },
            },
            bad: {
              type: "array",
              items: {
                type: "string",
              },
            },
          },
          required: [],
        },
        input: {
          type: "object",
          additionalProperties: false,
          properties: {
            docIds: {
              type: "array",
              items: {
                type: "string",
              },
            },
          },
          required: [],
        },
        code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\ndef isOn = { Object o -> o == true || (o instanceof Number && ((Number) o).doubleValue() != 0) || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef TYPES = [mutual_nda: 'Mutual NDA', one_way_nda: 'One-way NDA', msa: 'MSA', dpa: 'DPA', sow: 'SoW', order_form: 'Order Form',\n             notice_of_non_renewal: 'Notice of Non-renewal', other: 'Other']\ndef SOURCES = ['device-upload': 'Device upload', sharepoint: 'SharePoint', 'google-drive': 'Google Drive', clavia: 'Clavia']\ndef STATUS = [active: 'Active', expired: 'Expired', terminated: 'Terminated']\ndef STEPS = [reading: 'Reading files', 'recognising-text': 'Recognising text in scans', 'checking-signatures': 'Checking signatures',\n             'checking-duplicates': 'Checking for duplicates', matching: 'Matching type and counterparty', extracting: 'Extracting fields']\ndef REASONS = ['not-signed': 'Not signed by all parties', unreadable: 'Could not be read']\ndef DOC_FIELD_NAMES = ['counterparty', 'type', 'status', 'end date', 'signed date', 'last updated', 'source']\ndef day = { Object x -> String t = str(x); if (!(t ==~ /\\d{4}-\\d{2}-\\d{2}/)) return null; try { return LocalDate.parse(t) } catch (Exception e) { return null } }\n// \"today\" is the person's own date (the browser sends it); a run with none uses UTC's\ndef todayOf = { Object x -> day(x) ?: LocalDate.now(ZoneOffset.UTC) }\ndef MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']\ndef shown = { Object x -> LocalDate d = (x instanceof LocalDate) ? (LocalDate) x : day(x); d == null ? '' : (d.dayOfMonth + ' ' + MON[d.monthValue - 1] + ' ' + d.year) }\n// in force on its End date itself, Expired from the day after\ndef isExpired = { Map d, LocalDate today -> LocalDate e = day(d.endDate); e != null && e.isBefore(today) && day(d.terminatedOn) == null }\n// LB-871: the status worked out from the dates alone\ndef workedOutOf = { Map d, LocalDate today -> day(d.terminatedOn) != null ? 'terminated' : (isExpired(d, today) ? 'expired' : 'active') }\n// LB-871: a Status set by hand (Active or Expired) wins over the worked-out one, Terminated over both; an Active set on or before the\n// End date still ends the day after it, as a worked-out one does; set after it, it stays Active\ndef statusOf = { Map d, LocalDate today ->\n    if (day(d.terminatedOn) != null) return 'terminated'\n    String hs = str(d.statusSet)\n    if (hs == 'expired') return 'expired'\n    if (hs == 'active') {\n        LocalDate on = day(d.statusSetOn), e = day(d.endDate)\n        if (on != null && e != null && !on.isAfter(e) && isExpired(d, today)) return 'expired'\n        return 'active'\n    }\n    workedOutOf(d, today)\n}\n// the day a document's 7 years start: the day after its End date, or the day it was terminated while still in force\ndef endDayOf = { Map d, LocalDate today ->\n    LocalDate t = day(d.terminatedOn), e = day(d.endDate)\n    // LB-871 (U1): none while an Active set by hand is in force; a hand-set Expired never starts them (the dates alone do)\n    if (t == null && str(d.statusSet) == 'active') {\n        LocalDate on = day(d.statusSetOn)\n        if (!(on != null && e != null && !on.isAfter(e) && e.isBefore(today))) return null\n    }\n    if (t != null && (isOn(d.terminatedWhileInForce) || e == null)) return t\n    e != null ? e.plusDays(1) : null\n}\ndef pastSeven = { Map d, LocalDate today -> LocalDate s = endDayOf(d, today); s != null && !today.isBefore(s.plusYears(7)) }\ndef pastRetention = { Map d, LocalDate today, long now -> pastSeven(d, today) && !(num(d.eraseNotBefore) != null && ((num(d.eraseNotBefore) as long) > now)) }\n// a document's counterparty names, free text in the order kept (a row from before the list holds its one name); a name with no\n// letter or digit (\"-\") is no name\ndef cpNames = { Map d ->\n    def ok = { String x -> (x =~ /[\\p{L}\\p{N}]/).find() }\n    List l = asList(d.counterpartyNames).collect { str(it).replaceAll(/\\s+/, ' ').trim() }.findAll { ok(it) }\n    String one = str(d.counterpartyName).replaceAll(/\\s+/, ' ').trim()\n    (l || !ok(one)) ? l : [one]\n}\n// who may see a document and how: Legal Admins and its owner edit it (fields, Delete, Share); its Viewers, and every Legal user while\n// General access is Everyone, only view it (open, read, download); nobody else sees it. No General access stored is Restricted.\ndef idsIn = { Object o ->\n    if (o instanceof String && str(o).startsWith('[')) {\n        try { o = new groovy.json.JsonSlurper().parseText(str(o)) } catch (Exception e) { o = str(o).replaceAll(/^\\[|\\]$/, '').split(',').collect { it.trim() } }\n    }\n    (o instanceof Collection ? (o as List) : []).collect { str(it) }.findAll { it }\n}\ndef accessOf = { Map d, String uid, Object admin ->\n    if (str(admin) == 'yes' || isOn(admin)) return 'editor'\n    if (uid && str(d.owner) == uid) return 'editor'\n    if (uid && asList(d.sharedWith).collect { str(it) }.contains(uid)) return 'viewer'\n    str(d.generalAccess) == 'everyone' ? 'viewer' : ''\n}\ndef view = { Map d, LocalDate today ->\n    String st = statusOf(d, today); List cps = cpNames(d)\n    [id: str(d.id), name: str(d.name), counterparty: cps ? cps[0] : '', counterparties: cps, type: str(d.documentType) ?: 'other',\n     typeLabel: TYPES[str(d.documentType)] ?: 'Other', status: st, statusLabel: STATUS[st], terminatedOn: str(d.terminatedOn),\n     endDate: str(d.endDate), signedDate: str(d.signedDate),\n     lastUpdated: num(d.lastUpdated) != null ? (num(d.lastUpdated) as long) : null, createdOn: num(d.createdOn) != null ? (num(d.createdOn) as long) : null,\n     source: str(d.source), sourceLabel: SOURCES[str(d.source)] ?: '', fileFormat: str(d.fileFormat),\n     statusSet: str(d.statusSet), statusSetOn: str(d.statusSetOn), statusWorkedOut: workedOutOf(d, today)]\n}\n// counterparty names: case and spaces aside (exact), and punctuation and legal-form endings aside (approximate)\ndef norm = { Object x -> str(x).replaceAll(/\\s+/, ' ').toLowerCase() }\n// legal-form endings, by family: two names whose endings are of different families (Corp and GmbH) are different entities\ndef FORMS = [ltd: 'ltd', limited: 'ltd', inc: 'inc', incorporated: 'inc', llc: 'llc', llp: 'llp', lp: 'lp', plc: 'plc', gmbh: 'gmbh', ag: 'ag',\n             sa: 'sa', sas: 'sas', sarl: 'sarl', bv: 'bv', nv: 'nv', pvt: 'pvt', private: 'pvt', pte: 'pte', pty: 'pty', corp: 'corp', corporation: 'corp',\n             co: 'co', company: 'co', kk: 'kk', oy: 'oy', oyj: 'oy', ab: 'ab', as: 'as', aps: 'aps', spa: 'spa', srl: 'srl', sl: 'sl', ug: 'ug', kg: 'kg',\n             se: 'se', lda: 'lda', sro: 'sro']\ndef words = { Object x -> (norm(x).replace('&', ' and ').replaceAll(/[^\\p{L}\\p{N}]+/, ' ').trim().split(/\\s+/) as List).findAll { it } }\ndef core = { Object x -> List w = words(x); while (w.size() > 1 && FORMS.containsKey(w[-1])) w = w[0..-2]; w.join(' ') }\ndef formsOf = { Object x -> List w = words(x); Set f = [] as Set; while (w.size() > 1 && FORMS.containsKey(w[-1])) { f << FORMS[w[-1]]; w = w[0..-2] }; f }\ndef lev = { String a, String b ->\n    int[] prev = new int[b.length() + 1]; int[] cur = new int[b.length() + 1]\n    for (int j = 0; j <= b.length(); j++) prev[j] = j\n    for (int i = 1; i <= a.length(); i++) {\n        cur[0] = i\n        for (int j = 1; j <= b.length(); j++) cur[j] = Math.min(Math.min(cur[j - 1] + 1, prev[j] + 1), prev[j - 1] + (a.charAt(i - 1) == b.charAt(j - 1) ? 0 : 1))\n        int[] t = prev; prev = cur; cur = t\n    }\n    prev[b.length()]\n}\n// approximately the same name: equal once case, punctuation, spaces and endings like Ltd or Inc are left aside, or at most\n// 1 letter apart at any length (2 for 8 letters or more) with the same numbers in both; endings of two different families never match\ndef digitRuns = { String s -> (s =~ /\\d+/).collect { it.toString() } }\ndef nearName = { Object x, Object y ->\n    String a = core(x).replace(' ', ''), b = core(y).replace(' ', '')\n    if (!a || !b) return false\n    Set fa = formsOf(x), fb = formsOf(y)\n    if (fa && fb && fa != fb) return false\n    if (a == b) return true\n    // a letter in a one-character name is no typo; numbers never differ (\"Globex QA0010\" is not \"Globex QA0103\")\n    int n = Math.min(a.length(), b.length())\n    if (n < 2 || Math.abs(a.length() - b.length()) > 2 || digitRuns(a) != digitRuns(b)) return false\n    lev(a, b) <= (n >= 8 ? 2 : 1)\n}\n// a value still close to what was read: at least 70% alike once case and spaces are aside (letters changed at most 30% of the longer)\ndef closeTo = { Object a, Object b -> String x = norm(a), y = norm(b); x == y || (x && y && lev(x, y) * 10 <= Math.max(x.length(), y.length()) * 3) }\ndef fileOut = { Object f -> Map m = asMap(f); m.findAll { k, x -> k in ['name', 'source', 'sourceType', 'fileType', 'fileFormat', 'mimeType', 'size', 'url'] } }\n// one set of counterparty names, as kept and whatever their order: what a duplicate shares with the document it copies (no two\n// spellings are matched, so \"Acme Corp\" and \"ACME Corp.\" are two counterparties)\ndef namesKey = { List ns -> (ns.unique(false).sort(false) as List).join('\\u0001') }\n// a file's name without its extension, as a document is named\ndef stem = { Object f -> String n = str(f); n.contains('.') ? n.substring(0, n.lastIndexOf('.')) : n }\n// each person's Delete is a hold of its own, {id, by, until}; a document held under the single deleteHoldId has one, by nobody known\ndef holdsOf = { Map d -> List hs = asList(d.deleteHolds).collect { asMap(it) }.findAll { str(it.id) }\n    (!hs && str(d.deleteHoldId)) ? [[id: str(d.deleteHoldId), by: '', until: 0]] : hs }\n// a held document is gone at once for whoever pressed Delete, and for everyone once that person's Undo time is over; marked for the\n// retention erase (held with no hold), or held by nobody known, it is gone for everyone\ndef heldFor = { Map d, String uid, long now ->\n    // a document waiting for its upload to end is on no list yet, for anyone\n    if (isOn(d.waiting)) return true\n    if (num(d.deleteHeldAt) == null) return false\n    List hs = holdsOf(d)\n    !hs || hs.any { Map h -> !str(h.by) || str(h.by) == uid || now >= ((num(h.until) ?: 0) as long) }\n}\n\n\ndef ID = /e_[0-9a-fA-F]{24}/\nObject raw = v('docIds')\nif (!(raw instanceof List)) return [ok: 'no', reason: 'BAD_INPUT', message: 'docIds must be a list of document ids.', ids: [], bad: []]\nList given = (raw as List).collect { str(it) }.findAll { it }\nif (!given) return [ok: 'no', reason: 'BAD_INPUT', message: 'Pick at least one document.', ids: [], bad: []]\nif (given.size() > 30) return [ok: 'no', reason: 'TOO_MANY', message: 'You can add up to 30 documents at a time.', ids: [], bad: []]\nList uniq = given.unique(false)\nreturn [ok: 'yes', reason: '', message: '', ids: uniq.findAll { it ==~ ID }, bad: uniq.findAll { !(it ==~ ID) }]\n",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          docIds: t.docIds.map((v) => v),
        },
      }, { disableLogging: false });
      // Condition: bad input or too many
      if (and(
        eq(groovyCheckTheIds.result.ok, "no"),
      )) {
        // Callable
        return {
          success: false,
          reason: groovyCheckTheIds.result.reason,
          message: groovyCheckTheIds.result.message,
          files: [],
          failed: [],
        };
      } else {
        // Variable
        const variable = op("variable_by_unifyapps", "variable_by_unifyapps_create_list", {
          createList: {
            "ua:type": "mappedArray",
          },
          "ua:title": "results",
          "ua:list_type": "OBJECT",
        }, { disableLogging: false });
        // Loop: each document
        for (const loopEachDocument of each(groovyCheckTheIds.result.ids, {
          repeatMode: "SINGLE",
          captureIterations: true,
        })) {
          // Storage
          const storage = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
            object_type: "legal_repository_document",
            includeRoleMappings: false,
            includeCurrentUserPermissions: false,
            translationsOption: "DEFAULT",
            id: loopEachDocument,
            readThroughSessionVariables: false,
          }, { onError: "CONTINUE", disableLogging: true });
          // Groovy: may the caller see it, and its file
          const groovyMayTheCaller = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
            output: {
              type: "object",
              additionalProperties: false,
              properties: {
                go: {
                  type: "string",
                },
                docId: {
                  type: "string",
                },
                reason: {
                  type: "string",
                },
                message: {
                  type: "string",
                },
                file: {
                  type: "object",
                  additionalProperties: true,
                },
                name: {
                  type: "string",
                },
                mimeType: {
                  type: "string",
                },
                size: {
                  type: "integer",
                },
                fileType: {
                  type: "string",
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
                doc: {
                  type: "object",
                  additionalProperties: true,
                },
                id: {
                  type: "string",
                },
                uid: {
                  type: "string",
                },
              },
              required: [],
            },
            code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\ndef isOn = { Object o -> o == true || (o instanceof Number && ((Number) o).doubleValue() != 0) || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef TYPES = [mutual_nda: 'Mutual NDA', one_way_nda: 'One-way NDA', msa: 'MSA', dpa: 'DPA', sow: 'SoW', order_form: 'Order Form',\n             notice_of_non_renewal: 'Notice of Non-renewal', other: 'Other']\ndef SOURCES = ['device-upload': 'Device upload', sharepoint: 'SharePoint', 'google-drive': 'Google Drive', clavia: 'Clavia']\ndef STATUS = [active: 'Active', expired: 'Expired', terminated: 'Terminated']\ndef STEPS = [reading: 'Reading files', 'recognising-text': 'Recognising text in scans', 'checking-signatures': 'Checking signatures',\n             'checking-duplicates': 'Checking for duplicates', matching: 'Matching type and counterparty', extracting: 'Extracting fields']\ndef REASONS = ['not-signed': 'Not signed by all parties', unreadable: 'Could not be read']\ndef DOC_FIELD_NAMES = ['counterparty', 'type', 'status', 'end date', 'signed date', 'last updated', 'source']\ndef day = { Object x -> String t = str(x); if (!(t ==~ /\\d{4}-\\d{2}-\\d{2}/)) return null; try { return LocalDate.parse(t) } catch (Exception e) { return null } }\n// \"today\" is the person's own date (the browser sends it); a run with none uses UTC's\ndef todayOf = { Object x -> day(x) ?: LocalDate.now(ZoneOffset.UTC) }\ndef MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']\ndef shown = { Object x -> LocalDate d = (x instanceof LocalDate) ? (LocalDate) x : day(x); d == null ? '' : (d.dayOfMonth + ' ' + MON[d.monthValue - 1] + ' ' + d.year) }\n// in force on its End date itself, Expired from the day after\ndef isExpired = { Map d, LocalDate today -> LocalDate e = day(d.endDate); e != null && e.isBefore(today) && day(d.terminatedOn) == null }\n// LB-871: the status worked out from the dates alone\ndef workedOutOf = { Map d, LocalDate today -> day(d.terminatedOn) != null ? 'terminated' : (isExpired(d, today) ? 'expired' : 'active') }\n// LB-871: a Status set by hand (Active or Expired) wins over the worked-out one, Terminated over both; an Active set on or before the\n// End date still ends the day after it, as a worked-out one does; set after it, it stays Active\ndef statusOf = { Map d, LocalDate today ->\n    if (day(d.terminatedOn) != null) return 'terminated'\n    String hs = str(d.statusSet)\n    if (hs == 'expired') return 'expired'\n    if (hs == 'active') {\n        LocalDate on = day(d.statusSetOn), e = day(d.endDate)\n        if (on != null && e != null && !on.isAfter(e) && isExpired(d, today)) return 'expired'\n        return 'active'\n    }\n    workedOutOf(d, today)\n}\n// the day a document's 7 years start: the day after its End date, or the day it was terminated while still in force\ndef endDayOf = { Map d, LocalDate today ->\n    LocalDate t = day(d.terminatedOn), e = day(d.endDate)\n    // LB-871 (U1): none while an Active set by hand is in force; a hand-set Expired never starts them (the dates alone do)\n    if (t == null && str(d.statusSet) == 'active') {\n        LocalDate on = day(d.statusSetOn)\n        if (!(on != null && e != null && !on.isAfter(e) && e.isBefore(today))) return null\n    }\n    if (t != null && (isOn(d.terminatedWhileInForce) || e == null)) return t\n    e != null ? e.plusDays(1) : null\n}\ndef pastSeven = { Map d, LocalDate today -> LocalDate s = endDayOf(d, today); s != null && !today.isBefore(s.plusYears(7)) }\ndef pastRetention = { Map d, LocalDate today, long now -> pastSeven(d, today) && !(num(d.eraseNotBefore) != null && ((num(d.eraseNotBefore) as long) > now)) }\n// a document's counterparty names, free text in the order kept (a row from before the list holds its one name); a name with no\n// letter or digit (\"-\") is no name\ndef cpNames = { Map d ->\n    def ok = { String x -> (x =~ /[\\p{L}\\p{N}]/).find() }\n    List l = asList(d.counterpartyNames).collect { str(it).replaceAll(/\\s+/, ' ').trim() }.findAll { ok(it) }\n    String one = str(d.counterpartyName).replaceAll(/\\s+/, ' ').trim()\n    (l || !ok(one)) ? l : [one]\n}\n// who may see a document and how: Legal Admins and its owner edit it (fields, Delete, Share); its Viewers, and every Legal user while\n// General access is Everyone, only view it (open, read, download); nobody else sees it. No General access stored is Restricted.\ndef idsIn = { Object o ->\n    if (o instanceof String && str(o).startsWith('[')) {\n        try { o = new groovy.json.JsonSlurper().parseText(str(o)) } catch (Exception e) { o = str(o).replaceAll(/^\\[|\\]$/, '').split(',').collect { it.trim() } }\n    }\n    (o instanceof Collection ? (o as List) : []).collect { str(it) }.findAll { it }\n}\ndef accessOf = { Map d, String uid, Object admin ->\n    if (str(admin) == 'yes' || isOn(admin)) return 'editor'\n    if (uid && str(d.owner) == uid) return 'editor'\n    if (uid && asList(d.sharedWith).collect { str(it) }.contains(uid)) return 'viewer'\n    str(d.generalAccess) == 'everyone' ? 'viewer' : ''\n}\ndef view = { Map d, LocalDate today ->\n    String st = statusOf(d, today); List cps = cpNames(d)\n    [id: str(d.id), name: str(d.name), counterparty: cps ? cps[0] : '', counterparties: cps, type: str(d.documentType) ?: 'other',\n     typeLabel: TYPES[str(d.documentType)] ?: 'Other', status: st, statusLabel: STATUS[st], terminatedOn: str(d.terminatedOn),\n     endDate: str(d.endDate), signedDate: str(d.signedDate),\n     lastUpdated: num(d.lastUpdated) != null ? (num(d.lastUpdated) as long) : null, createdOn: num(d.createdOn) != null ? (num(d.createdOn) as long) : null,\n     source: str(d.source), sourceLabel: SOURCES[str(d.source)] ?: '', fileFormat: str(d.fileFormat),\n     statusSet: str(d.statusSet), statusSetOn: str(d.statusSetOn), statusWorkedOut: workedOutOf(d, today)]\n}\n// counterparty names: case and spaces aside (exact), and punctuation and legal-form endings aside (approximate)\ndef norm = { Object x -> str(x).replaceAll(/\\s+/, ' ').toLowerCase() }\n// legal-form endings, by family: two names whose endings are of different families (Corp and GmbH) are different entities\ndef FORMS = [ltd: 'ltd', limited: 'ltd', inc: 'inc', incorporated: 'inc', llc: 'llc', llp: 'llp', lp: 'lp', plc: 'plc', gmbh: 'gmbh', ag: 'ag',\n             sa: 'sa', sas: 'sas', sarl: 'sarl', bv: 'bv', nv: 'nv', pvt: 'pvt', private: 'pvt', pte: 'pte', pty: 'pty', corp: 'corp', corporation: 'corp',\n             co: 'co', company: 'co', kk: 'kk', oy: 'oy', oyj: 'oy', ab: 'ab', as: 'as', aps: 'aps', spa: 'spa', srl: 'srl', sl: 'sl', ug: 'ug', kg: 'kg',\n             se: 'se', lda: 'lda', sro: 'sro']\ndef words = { Object x -> (norm(x).replace('&', ' and ').replaceAll(/[^\\p{L}\\p{N}]+/, ' ').trim().split(/\\s+/) as List).findAll { it } }\ndef core = { Object x -> List w = words(x); while (w.size() > 1 && FORMS.containsKey(w[-1])) w = w[0..-2]; w.join(' ') }\ndef formsOf = { Object x -> List w = words(x); Set f = [] as Set; while (w.size() > 1 && FORMS.containsKey(w[-1])) { f << FORMS[w[-1]]; w = w[0..-2] }; f }\ndef lev = { String a, String b ->\n    int[] prev = new int[b.length() + 1]; int[] cur = new int[b.length() + 1]\n    for (int j = 0; j <= b.length(); j++) prev[j] = j\n    for (int i = 1; i <= a.length(); i++) {\n        cur[0] = i\n        for (int j = 1; j <= b.length(); j++) cur[j] = Math.min(Math.min(cur[j - 1] + 1, prev[j] + 1), prev[j - 1] + (a.charAt(i - 1) == b.charAt(j - 1) ? 0 : 1))\n        int[] t = prev; prev = cur; cur = t\n    }\n    prev[b.length()]\n}\n// approximately the same name: equal once case, punctuation, spaces and endings like Ltd or Inc are left aside, or at most\n// 1 letter apart at any length (2 for 8 letters or more) with the same numbers in both; endings of two different families never match\ndef digitRuns = { String s -> (s =~ /\\d+/).collect { it.toString() } }\ndef nearName = { Object x, Object y ->\n    String a = core(x).replace(' ', ''), b = core(y).replace(' ', '')\n    if (!a || !b) return false\n    Set fa = formsOf(x), fb = formsOf(y)\n    if (fa && fb && fa != fb) return false\n    if (a == b) return true\n    // a letter in a one-character name is no typo; numbers never differ (\"Globex QA0010\" is not \"Globex QA0103\")\n    int n = Math.min(a.length(), b.length())\n    if (n < 2 || Math.abs(a.length() - b.length()) > 2 || digitRuns(a) != digitRuns(b)) return false\n    lev(a, b) <= (n >= 8 ? 2 : 1)\n}\n// a value still close to what was read: at least 70% alike once case and spaces are aside (letters changed at most 30% of the longer)\ndef closeTo = { Object a, Object b -> String x = norm(a), y = norm(b); x == y || (x && y && lev(x, y) * 10 <= Math.max(x.length(), y.length()) * 3) }\ndef fileOut = { Object f -> Map m = asMap(f); m.findAll { k, x -> k in ['name', 'source', 'sourceType', 'fileType', 'fileFormat', 'mimeType', 'size', 'url'] } }\n// one set of counterparty names, as kept and whatever their order: what a duplicate shares with the document it copies (no two\n// spellings are matched, so \"Acme Corp\" and \"ACME Corp.\" are two counterparties)\ndef namesKey = { List ns -> (ns.unique(false).sort(false) as List).join('\\u0001') }\n// a file's name without its extension, as a document is named\ndef stem = { Object f -> String n = str(f); n.contains('.') ? n.substring(0, n.lastIndexOf('.')) : n }\n// each person's Delete is a hold of its own, {id, by, until}; a document held under the single deleteHoldId has one, by nobody known\ndef holdsOf = { Map d -> List hs = asList(d.deleteHolds).collect { asMap(it) }.findAll { str(it.id) }\n    (!hs && str(d.deleteHoldId)) ? [[id: str(d.deleteHoldId), by: '', until: 0]] : hs }\n// a held document is gone at once for whoever pressed Delete, and for everyone once that person's Undo time is over; marked for the\n// retention erase (held with no hold), or held by nobody known, it is gone for everyone\ndef heldFor = { Map d, String uid, long now ->\n    // a document waiting for its upload to end is on no list yet, for anyone\n    if (isOn(d.waiting)) return true\n    if (num(d.deleteHeldAt) == null) return false\n    List hs = holdsOf(d)\n    !hs || hs.any { Map h -> !str(h.by) || str(h.by) == uid || now >= ((num(h.until) ?: 0) as long) }\n}\n\n\nMap d = row(v('doc'))\nString uid = str(v('uid')), want = str(v('id'))\ndef no = { String r, String m -> [go: 'no', docId: want, reason: r, message: m, file: [:], name: '', mimeType: '', size: 0, fileType: ''] }\nif (!d.id || d.id != want || heldFor(d, uid, nowMs())) return no('NOT_FOUND', 'This document is not in the Repository.')\nif (!accessOf(d, uid, v('admin'))) return no('NOT_ALLOWED', 'You do not have access to this document.')\nMap f = fileOut(d.file)\nif (!str(f.source) && !str(f.url)) return no('FAILED', 'This document has no file.')\n// named as Download names it: the document's name and its stored format\nString ext = str(d.fileFormat) ?: (str(f.fileType) ?: 'pdf')\nString fn = str(d.name) + '.' + ext\nMap MIME = [pdf: 'application/pdf', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', doc: 'application/msword']\nreturn [go: 'yes', docId: want, reason: '', message: '', file: f, name: fn, mimeType: str(f.mimeType) ?: (MIME[ext.toLowerCase()] ?: 'application/octet-stream'),\n        size: num(f.size) != null ? (num(f.size) as long) : 0L, fileType: ext]\n",
            compile_static: false,
            captureStdOutput: false,
            parameters: {
              admin: groovyTheLegalSide.result.admin,
              doc: storage,
              id: loopEachDocument,
              uid: groovyTheLegalSide.result.uid,
            },
          }, { disableLogging: true });
          // Condition: copy it
          if (and(
            eq(groovyMayTheCaller.result.go, "yes"),
          )) {
            // Utility: a platform file of the document's file, for the caller only
            const utilityAPlatformFile = op("utility_by_unifyapps", "utility_by_unifyapps_create_unifyapps_asset_from_file", {
              file: groovyMayTheCaller.result.file,
              accessScope: "USER",
              name: groovyMayTheCaller.result.name,
              isBuilderAsset: false,
            }, { onError: "CONTINUE", disableLogging: true });
            // Variable
            op("variable_by_unifyapps", "variable_by_unifyapps_add_item_to_list", {
              itemToAdd: {
                docId: loopEachDocument,
                decide: groovyMayTheCaller.result,
                assetUrl: utilityAPlatformFile.assetUrl,
              },
              insertLocation: "END",
              captureAddedItem: false,
              listName: variable.items[0],
            }, { disableLogging: true });
          } else {
            // Variable
            op("variable_by_unifyapps", "variable_by_unifyapps_add_item_to_list", {
              itemToAdd: {
                docId: loopEachDocument,
                decide: groovyMayTheCaller.result,
              },
              insertLocation: "END",
              captureAddedItem: false,
              listName: variable.items[0],
            }, { disableLogging: true });
          }
        }
        // Groovy: the files and the failures
        const groovyTheFilesAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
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
              files: {
                type: "array",
                items: {
                  type: "object",
                  additionalProperties: true,
                },
              },
              failed: {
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
              results: {
                type: "array",
                items: {
                  type: "object",
                  additionalProperties: true,
                },
              },
              bad: {
                type: "array",
                items: {
                  type: "string",
                },
              },
            },
            required: [],
          },
          code: "import java.time.*\nimport java.time.format.DateTimeFormatter\n\ndef nowMs = { System.currentTimeMillis() }\ndef zoneOf = { String tz -> try { ZoneId.of(tz ?: 'UTC') } catch (Exception e) { ZoneId.of('UTC') } }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef num = { Object v -> if (v == null) return null; if (v instanceof Number) return ((Number) v).doubleValue()\n    String t = v.toString().replaceAll(/[^0-9.kKmM]/, ''); if (!t) return null\n    double mul = t.endsWith('k') || t.endsWith('K') ? 1e3 : (t.endsWith('m') || t.endsWith('M') ? 1e6 : 1)\n    try { return Double.parseDouble(t.replaceAll(/[kKmM]/, '')) * mul } catch (Exception e) { return null } }\ndef DAYS = ['mon','tue','wed','thu','fri','sat','sun']\n// working-day arithmetic: n working days after `from`, starting the next working day when `from` is after the cutoff\n// or on a non-working day; the result is at 17:00 in the settings timezone\ndef dueAfter = { long fromMs, int n, Map st ->\n    ZoneId z = zoneOf(str(st.timezone) ?: 'Asia/Kolkata')\n    List wd = asList(st.workingDays).collect { str(it).toLowerCase().take(3) } ?: ['mon','tue','wed','thu','fri']\n    Set hol = asList(st.holidays).collect { str(it) } as Set\n    ZonedDateTime t = Instant.ofEpochMilli(fromMs).atZone(z)\n    String cutoff = str(st.cutoff) ?: '17:00'\n    int ch = 17, cm = 0; try { ch = cutoff.split(':')[0] as int; cm = cutoff.split(':')[1] as int } catch (Exception e) {}\n    def isWork = { ZonedDateTime d -> wd.contains(DAYS[d.dayOfWeek.value - 1]) && !hol.contains(d.toLocalDate().toString()) }\n    LocalDate day = t.toLocalDate()\n    boolean afterCutoff = t.toLocalTime().isAfter(LocalTime.of(ch, cm))\n    if (!isWork(t) || afterCutoff) { day = day.plusDays(1); while (!isWork(day.atStartOfDay(z))) { day = day.plusDays(1) } }\n    int left = n\n    while (left > 0) { day = day.plusDays(1); if (isWork(day.atStartOfDay(z))) { left-- } }\n    return day.atTime(17, 0).atZone(z).toInstant().toEpochMilli()\n}\n\ndef isOn = { Object o -> o == true || (o instanceof Number && ((Number) o).doubleValue() != 0) || str(o) == 'true' }\ndef v = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef row = { Object o -> Map m = asMap(o); [id: str(m.id)] + asMap(m.properties) }\ndef TYPES = [mutual_nda: 'Mutual NDA', one_way_nda: 'One-way NDA', msa: 'MSA', dpa: 'DPA', sow: 'SoW', order_form: 'Order Form',\n             notice_of_non_renewal: 'Notice of Non-renewal', other: 'Other']\ndef SOURCES = ['device-upload': 'Device upload', sharepoint: 'SharePoint', 'google-drive': 'Google Drive', clavia: 'Clavia']\ndef STATUS = [active: 'Active', expired: 'Expired', terminated: 'Terminated']\ndef STEPS = [reading: 'Reading files', 'recognising-text': 'Recognising text in scans', 'checking-signatures': 'Checking signatures',\n             'checking-duplicates': 'Checking for duplicates', matching: 'Matching type and counterparty', extracting: 'Extracting fields']\ndef REASONS = ['not-signed': 'Not signed by all parties', unreadable: 'Could not be read']\ndef DOC_FIELD_NAMES = ['counterparty', 'type', 'status', 'end date', 'signed date', 'last updated', 'source']\ndef day = { Object x -> String t = str(x); if (!(t ==~ /\\d{4}-\\d{2}-\\d{2}/)) return null; try { return LocalDate.parse(t) } catch (Exception e) { return null } }\n// \"today\" is the person's own date (the browser sends it); a run with none uses UTC's\ndef todayOf = { Object x -> day(x) ?: LocalDate.now(ZoneOffset.UTC) }\ndef MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']\ndef shown = { Object x -> LocalDate d = (x instanceof LocalDate) ? (LocalDate) x : day(x); d == null ? '' : (d.dayOfMonth + ' ' + MON[d.monthValue - 1] + ' ' + d.year) }\n// in force on its End date itself, Expired from the day after\ndef isExpired = { Map d, LocalDate today -> LocalDate e = day(d.endDate); e != null && e.isBefore(today) && day(d.terminatedOn) == null }\n// LB-871: the status worked out from the dates alone\ndef workedOutOf = { Map d, LocalDate today -> day(d.terminatedOn) != null ? 'terminated' : (isExpired(d, today) ? 'expired' : 'active') }\n// LB-871: a Status set by hand (Active or Expired) wins over the worked-out one, Terminated over both; an Active set on or before the\n// End date still ends the day after it, as a worked-out one does; set after it, it stays Active\ndef statusOf = { Map d, LocalDate today ->\n    if (day(d.terminatedOn) != null) return 'terminated'\n    String hs = str(d.statusSet)\n    if (hs == 'expired') return 'expired'\n    if (hs == 'active') {\n        LocalDate on = day(d.statusSetOn), e = day(d.endDate)\n        if (on != null && e != null && !on.isAfter(e) && isExpired(d, today)) return 'expired'\n        return 'active'\n    }\n    workedOutOf(d, today)\n}\n// the day a document's 7 years start: the day after its End date, or the day it was terminated while still in force\ndef endDayOf = { Map d, LocalDate today ->\n    LocalDate t = day(d.terminatedOn), e = day(d.endDate)\n    // LB-871 (U1): none while an Active set by hand is in force; a hand-set Expired never starts them (the dates alone do)\n    if (t == null && str(d.statusSet) == 'active') {\n        LocalDate on = day(d.statusSetOn)\n        if (!(on != null && e != null && !on.isAfter(e) && e.isBefore(today))) return null\n    }\n    if (t != null && (isOn(d.terminatedWhileInForce) || e == null)) return t\n    e != null ? e.plusDays(1) : null\n}\ndef pastSeven = { Map d, LocalDate today -> LocalDate s = endDayOf(d, today); s != null && !today.isBefore(s.plusYears(7)) }\ndef pastRetention = { Map d, LocalDate today, long now -> pastSeven(d, today) && !(num(d.eraseNotBefore) != null && ((num(d.eraseNotBefore) as long) > now)) }\n// a document's counterparty names, free text in the order kept (a row from before the list holds its one name); a name with no\n// letter or digit (\"-\") is no name\ndef cpNames = { Map d ->\n    def ok = { String x -> (x =~ /[\\p{L}\\p{N}]/).find() }\n    List l = asList(d.counterpartyNames).collect { str(it).replaceAll(/\\s+/, ' ').trim() }.findAll { ok(it) }\n    String one = str(d.counterpartyName).replaceAll(/\\s+/, ' ').trim()\n    (l || !ok(one)) ? l : [one]\n}\n// who may see a document and how: Legal Admins and its owner edit it (fields, Delete, Share); its Viewers, and every Legal user while\n// General access is Everyone, only view it (open, read, download); nobody else sees it. No General access stored is Restricted.\ndef idsIn = { Object o ->\n    if (o instanceof String && str(o).startsWith('[')) {\n        try { o = new groovy.json.JsonSlurper().parseText(str(o)) } catch (Exception e) { o = str(o).replaceAll(/^\\[|\\]$/, '').split(',').collect { it.trim() } }\n    }\n    (o instanceof Collection ? (o as List) : []).collect { str(it) }.findAll { it }\n}\ndef accessOf = { Map d, String uid, Object admin ->\n    if (str(admin) == 'yes' || isOn(admin)) return 'editor'\n    if (uid && str(d.owner) == uid) return 'editor'\n    if (uid && asList(d.sharedWith).collect { str(it) }.contains(uid)) return 'viewer'\n    str(d.generalAccess) == 'everyone' ? 'viewer' : ''\n}\ndef view = { Map d, LocalDate today ->\n    String st = statusOf(d, today); List cps = cpNames(d)\n    [id: str(d.id), name: str(d.name), counterparty: cps ? cps[0] : '', counterparties: cps, type: str(d.documentType) ?: 'other',\n     typeLabel: TYPES[str(d.documentType)] ?: 'Other', status: st, statusLabel: STATUS[st], terminatedOn: str(d.terminatedOn),\n     endDate: str(d.endDate), signedDate: str(d.signedDate),\n     lastUpdated: num(d.lastUpdated) != null ? (num(d.lastUpdated) as long) : null, createdOn: num(d.createdOn) != null ? (num(d.createdOn) as long) : null,\n     source: str(d.source), sourceLabel: SOURCES[str(d.source)] ?: '', fileFormat: str(d.fileFormat),\n     statusSet: str(d.statusSet), statusSetOn: str(d.statusSetOn), statusWorkedOut: workedOutOf(d, today)]\n}\n// counterparty names: case and spaces aside (exact), and punctuation and legal-form endings aside (approximate)\ndef norm = { Object x -> str(x).replaceAll(/\\s+/, ' ').toLowerCase() }\n// legal-form endings, by family: two names whose endings are of different families (Corp and GmbH) are different entities\ndef FORMS = [ltd: 'ltd', limited: 'ltd', inc: 'inc', incorporated: 'inc', llc: 'llc', llp: 'llp', lp: 'lp', plc: 'plc', gmbh: 'gmbh', ag: 'ag',\n             sa: 'sa', sas: 'sas', sarl: 'sarl', bv: 'bv', nv: 'nv', pvt: 'pvt', private: 'pvt', pte: 'pte', pty: 'pty', corp: 'corp', corporation: 'corp',\n             co: 'co', company: 'co', kk: 'kk', oy: 'oy', oyj: 'oy', ab: 'ab', as: 'as', aps: 'aps', spa: 'spa', srl: 'srl', sl: 'sl', ug: 'ug', kg: 'kg',\n             se: 'se', lda: 'lda', sro: 'sro']\ndef words = { Object x -> (norm(x).replace('&', ' and ').replaceAll(/[^\\p{L}\\p{N}]+/, ' ').trim().split(/\\s+/) as List).findAll { it } }\ndef core = { Object x -> List w = words(x); while (w.size() > 1 && FORMS.containsKey(w[-1])) w = w[0..-2]; w.join(' ') }\ndef formsOf = { Object x -> List w = words(x); Set f = [] as Set; while (w.size() > 1 && FORMS.containsKey(w[-1])) { f << FORMS[w[-1]]; w = w[0..-2] }; f }\ndef lev = { String a, String b ->\n    int[] prev = new int[b.length() + 1]; int[] cur = new int[b.length() + 1]\n    for (int j = 0; j <= b.length(); j++) prev[j] = j\n    for (int i = 1; i <= a.length(); i++) {\n        cur[0] = i\n        for (int j = 1; j <= b.length(); j++) cur[j] = Math.min(Math.min(cur[j - 1] + 1, prev[j] + 1), prev[j - 1] + (a.charAt(i - 1) == b.charAt(j - 1) ? 0 : 1))\n        int[] t = prev; prev = cur; cur = t\n    }\n    prev[b.length()]\n}\n// approximately the same name: equal once case, punctuation, spaces and endings like Ltd or Inc are left aside, or at most\n// 1 letter apart at any length (2 for 8 letters or more) with the same numbers in both; endings of two different families never match\ndef digitRuns = { String s -> (s =~ /\\d+/).collect { it.toString() } }\ndef nearName = { Object x, Object y ->\n    String a = core(x).replace(' ', ''), b = core(y).replace(' ', '')\n    if (!a || !b) return false\n    Set fa = formsOf(x), fb = formsOf(y)\n    if (fa && fb && fa != fb) return false\n    if (a == b) return true\n    // a letter in a one-character name is no typo; numbers never differ (\"Globex QA0010\" is not \"Globex QA0103\")\n    int n = Math.min(a.length(), b.length())\n    if (n < 2 || Math.abs(a.length() - b.length()) > 2 || digitRuns(a) != digitRuns(b)) return false\n    lev(a, b) <= (n >= 8 ? 2 : 1)\n}\n// a value still close to what was read: at least 70% alike once case and spaces are aside (letters changed at most 30% of the longer)\ndef closeTo = { Object a, Object b -> String x = norm(a), y = norm(b); x == y || (x && y && lev(x, y) * 10 <= Math.max(x.length(), y.length()) * 3) }\ndef fileOut = { Object f -> Map m = asMap(f); m.findAll { k, x -> k in ['name', 'source', 'sourceType', 'fileType', 'fileFormat', 'mimeType', 'size', 'url'] } }\n// one set of counterparty names, as kept and whatever their order: what a duplicate shares with the document it copies (no two\n// spellings are matched, so \"Acme Corp\" and \"ACME Corp.\" are two counterparties)\ndef namesKey = { List ns -> (ns.unique(false).sort(false) as List).join('\\u0001') }\n// a file's name without its extension, as a document is named\ndef stem = { Object f -> String n = str(f); n.contains('.') ? n.substring(0, n.lastIndexOf('.')) : n }\n// each person's Delete is a hold of its own, {id, by, until}; a document held under the single deleteHoldId has one, by nobody known\ndef holdsOf = { Map d -> List hs = asList(d.deleteHolds).collect { asMap(it) }.findAll { str(it.id) }\n    (!hs && str(d.deleteHoldId)) ? [[id: str(d.deleteHoldId), by: '', until: 0]] : hs }\n// a held document is gone at once for whoever pressed Delete, and for everyone once that person's Undo time is over; marked for the\n// retention erase (held with no hold), or held by nobody known, it is gone for everyone\ndef heldFor = { Map d, String uid, long now ->\n    // a document waiting for its upload to end is on no list yet, for anyone\n    if (isOn(d.waiting)) return true\n    if (num(d.deleteHeldAt) == null) return false\n    List hs = holdsOf(d)\n    !hs || hs.any { Map h -> !str(h.by) || str(h.by) == uid || now >= ((num(h.until) ?: 0) as long) }\n}\n\n\nList files = [], failed = []\nasList(v('bad')).each { failed << [docId: str(it), reason: 'NOT_FOUND', message: 'This document is not in the Repository.'] }\nasList(v('results')).each { Object o -> Map r = asMap(o); Map dc = asMap(r.decide)\n    String url = str(r.assetUrl)\n    if (str(dc.go) != 'yes') { failed << [docId: str(dc.docId) ?: str(r.docId), reason: str(dc.reason) ?: 'FAILED', message: str(dc.message)]; return }\n    if (!url) { failed << [docId: str(dc.docId), reason: 'FAILED', message: 'The file could not be copied into the chat.']; return }\n    String aid = url.substring(url.lastIndexOf('/') + 1)\n    files << [id: aid, name: str(dc.name), url: url, source: url, sourceType: 'URL', type: 'FILE', fileType: str(dc.fileType), mimeType: str(dc.mimeType),\n              size: num(dc.size) != null ? (num(dc.size) as long) : 0L, docId: str(dc.docId)]\n}\nreturn [success: true, reason: '', message: '', files: files, failed: failed]\n",
          compile_static: false,
          captureStdOutput: false,
          parameters: {
            results: variable.items.map((v) => v),
            bad: groovyCheckTheIds.result.bad.map((v) => v),
          },
        }, { disableLogging: true });
        // Callable
        return {
          success: groovyTheFilesAnd.result.success,
          reason: groovyTheFilesAnd.result.reason,
          message: groovyTheFilesAnd.result.message,
          files: groovyTheFilesAnd.result.files.map((v) => v),
          failed: groovyTheFilesAnd.result.failed.map((v) => v),
        };
      }
    }
  },
);
