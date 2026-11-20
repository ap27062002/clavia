import { automation, callable, op, RUN, TRIGGER, USER, and, eq, missing, or } from "@ua/automations";

export default automation(
  {
    name: "Legal Intake | Check Details",
    description: "Request page > What legal still needs: reads the checklist the workspace holds for this request's type, tests the request against the labels it knows how to test, and stores the labels it still does not have on the request. A date label counts as given only when the due source is the requester. A label it has no test for is reported as not checked, never as missing. A run that could test nothing leaves the stored list exactly as it found it and says nothing was checked. Gated: the caller gate is the signed-in platform user (RUN.userId and the session's name and email): no OBJ_lb_member record is read for it and no role is checked; roles come later (dec.2026-10-31).",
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
          checked: {
            description: "The labels this run was able to test",
            items: {
              type: "string",
            },
            title: "Checked",
            type: "array",
          },
          checkedNothing: {
            description: "true when the run could test nothing, so the stored list was left alone",
            title: "Nothing was checked",
            type: "boolean",
          },
          errors: {
            items: {
              type: "string",
            },
            title: "Errors",
            type: "array",
          },
          message: {
            title: "Message",
            type: "string",
          },
          missing: {
            description: "The workspace's own labels for what is still missing, word for word",
            items: {
              type: "string",
            },
            title: "Still missing",
            type: "array",
          },
          notChecked: {
            description: "Checklist labels this run has no test for; a lawyer must look at these",
            items: {
              type: "string",
            },
            title: "Not checked",
            type: "array",
          },
          ok: {
            type: "boolean",
          },
          ready: {
            title: "Ready",
            type: "boolean",
          },
          requestId: {
            title: "Request",
            type: "string",
          },
          stored: {
            description: "true when this run wrote the result onto the request",
            title: "Stored",
            type: "boolean",
          },
          type: {
            title: "Type",
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      setup: {
        additionalProperties: false,
        properties: {
          id: {
            title: "Request",
            type: "string",
          },
        },
        required: [
          "id",
        ],
        type: "object",
      },
    }),
  },
  (t) => {
    // Reject a blank request id
    if (or(
      missing(t.id),
      eq(t.id, ""),
    )) {
      // Report the missing input
      return {
        checked: [],
        checkedNothing: true,
        errors: [
          "id is required",
        ],
        message: "No request was named, so nothing was checked.",
        missing: [],
        notChecked: [],
        ok: false,
        ready: false,
        requestId: "",
        stored: false,
        type: "",
      };
    }
    // Read the request being acted on
    const readTheRequestBeing = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_request",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: t.id,
      readThroughSessionVariables: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Resolve the acting member and decide whether they may act on this request
    const resolveTheActingMember = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          full_name: {
            type: "string",
          },
          may_act: {
            type: "boolean",
          },
          member_key: {
            type: "string",
          },
          message: {
            type: "string",
          },
          resolved_by: {
            type: "string",
          },
          role: {
            type: "string",
          },
          verdict: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          need_request: {
            type: "string",
          },
          request: {
            additionalProperties: true,
            type: "object",
          },
          user_email: {
            type: "string",
          },
          user_id: {
            type: "string",
          },
          user_name: {
            type: "string",
          },
          teams: {
            items: {
              type: "string",
            },
            type: "array",
          },
        },
        required: [],
        type: "object",
      },
      code: "// The caller is the signed-in platform user (dec.2026-10-31): no member record is read and no role is checked; roles come later.\ndef value = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef text = { v -> v == null ? '' : v.toString().trim() }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\n\ndef uid = text(value('user_id'))\ndef email = text(value('user_email'))\ndef name = text(value('user_name'))\nboolean needRequest = text(value('need_request')) == 'true'\nMap req = asMap(value('request'))\nString reqId = text(req.id)\n\nboolean hasId = uid != '' && uid != '0' && uid != '-1'\nboolean signedIn = hasId || email != ''\nString who = name != '' ? name : (email != '' ? email : uid)\n\n// legal does this (who_may: lawyer, legal admin, Clavia; no automation calls it)\nboolean legalOrRun = value('teams') instanceof Collection && ((Collection) value('teams')).collect { text(it) }.contains('6ae6e719bb03e47586493e1c')\nboolean mayAct = false\nString message = ''\n\nif (!signedIn) {\n  message = 'You are not signed in, so nothing was recorded.'\n} else if (needRequest && reqId == '') {\n  message = 'That request could not be read, so nothing was done.'\n} else if (!legalOrRun) {\n  message = 'Only legal can check a request\\'s details, so nothing was done.'\n} else {\n  mayAct = true\n  message = 'Acting as ' + who + '.'\n}\n\nresult = [\n  may_act: mayAct,\n  verdict: mayAct ? 'allow' : 'deny',\n  message: message.toString(),\n  member_key: '',\n  full_name: (signedIn ? who : '').toString(),\n  role: '',\n  resolved_by: (signedIn ? 'session' : '').toString()\n]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        need_request: "true",
        request: readTheRequestBeing,
        user_email: USER.contactDetails.email,
        user_id: RUN.userId,
        user_name: USER.name,
        teams: USER.userGroups.map((v) => v),
      },
    }, { disableLogging: false });
    // Not allowed to act?
    if (and(
      eq(resolveTheActingMember.result.verdict, "deny"),
    )) {
      // Refuse without writing anything
      return {
        checked: [],
        checkedNothing: true,
        errors: [
          resolveTheActingMember.result.message,
        ],
        message: resolveTheActingMember.result.message,
        missing: [],
        notChecked: [],
        ok: false,
        ready: false,
        requestId: t.id,
        stored: false,
        type: "",
      };
    }
    // Read the workspace request detail settings
    const readTheWorkspaceRequest = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
        offset: 0,
        paginateBy: "OFFSET",
      },
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Read the documents already on the request
    const readTheDocumentsAlready = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_requestId", t.id),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_document",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        limit: 100,
        offset: 0,
        paginateBy: "OFFSET",
      },
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Work out which of the type's required details are still missing
    const workOutWhichOf = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          checked: {
            items: {
              type: "string",
            },
            type: "array",
          },
          checked_nothing: {
            type: "boolean",
          },
          did_check: {
            type: "boolean",
          },
          message: {
            type: "string",
          },
          missing: {
            items: {
              type: "string",
            },
            type: "array",
          },
          not_checked: {
            items: {
              type: "string",
            },
            type: "array",
          },
          note: {
            type: "string",
          },
          ready: {
            type: "boolean",
          },
          type: {
            type: "string",
          },
          write_missing: {
            items: {
              type: "string",
            },
            type: "array",
          },
          write_ready: {
            type: "boolean",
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
          request: {
            additionalProperties: true,
            type: "object",
          },
          settings_rows: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
        },
        required: [],
        type: "object",
      },
      code: "def value = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef text = { v -> v == null ? '' : v.toString().trim() }\ndef asMap = { Object v -> (v instanceof Map) ? (Map) v : [:] }\ndef asList = { Object v -> (v instanceof List) ? (List) v : [] }\ndef CURLY = String.valueOf((char) 8217)\n// labels are compared case-insensitively, with a curly apostrophe read as a straight one,\n// so the stored and returned labels stay word for word what the workspace wrote\ndef key = { v -> text(v).replace(CURLY, \"'\").toLowerCase().replace('_', ' ').replaceAll(/\\s+/, ' ') }\n// ready means nothing BLOCKING is still missing - legal-request.f.ready: 'true when nothing blocking is\n// still missing from the draft'. This list and the two-line blocking test below are word for word the ones\n// Legal Intake | Update Draft runs (set.ready = n.blocking.isEmpty()); the two automations cannot share\n// code, so they are kept textually identical instead. missing is unaffected: it stays every unmet label.\ndef BLOCKING_LABELS = ['Their document', 'The final document', 'Their DPA or questions']\n\nMap req = asMap(value('request'))\nMap p = asMap(req.properties)\nString typeRaw = text(p.type)\nList settingsRows = asList(value('settings_rows'))\nList docs = asList(value('docs'))\n\n// ---- the checklist the workspace holds for this request's type\nList wanted = []\nString note = ''\nString typeLabel = typeRaw\nif (typeRaw == '') {\n  note = 'This request has no type, so there is no detail list for it and nothing was checked.'\n} else if (settingsRows.isEmpty()) {\n  note = 'The workspace has no request detail settings, so nothing was checked.'\n} else {\n  def byType = asMap(settingsRows[0]).detailsByType\n  if (!(byType instanceof List)) {\n    note = 'The workspace request detail settings could not be read, so nothing was checked.'\n  } else {\n    def row = asList(byType).find { it instanceof Map && key(asMap(it).type) == key(typeRaw) }\n    if (row == null) {\n      note = 'The workspace settings list no details for ' + typeRaw + ', so nothing was checked.'\n    } else {\n      typeLabel = text(asMap(row).type) ?: typeRaw\n      def fields = asMap(row).fields\n      if (!(fields instanceof List)) {\n        note = 'The workspace settings list no details for ' + typeLabel + ', so nothing was checked.'\n      } else {\n        wanted = asList(fields).collect { text(it) }.findAll { it != '' }\n        if (wanted.isEmpty()) {\n          note = 'The workspace settings list no details for ' + typeLabel + ', so nothing was checked.'\n        }\n      }\n    }\n  }\n}\n\n// ---- what the request itself says\ndef liveDocs = docs.findAll { it != null && asMap(it).removed != true }\nboolean anyDoc = text(p.mainDocumentId) != '' || !liveDocs.isEmpty()\nboolean theirDoc = liveDocs.any { d ->\n  asList(asMap(d).versions).any { v -> ['theirs', 'their', 'them'].contains(key(asMap(v).whose)) }\n}\n// a date detail counts as given only when the due source is the requester, because every\n// request carries a provisional date the run worked out for itself\nboolean dueByRequester = key(p.dueSource) == 'requester' && (text(p.neededBy) != '' || text(p.due) != '')\ndef dealValue = asMap(p.deal).value\nboolean hasDealValue = dealValue != null && text(dealValue) != ''\nboolean hasCounterparty = text(p.counterpartyName) != '' || text(asMap(p.counterparty).name) != ''\n\ndef satisfied = [:]\nsatisfied['counterparty'] = hasCounterparty\nsatisfied['their document'] = theirDoc\nsatisfied['deal value'] = hasDealValue\nsatisfied[\"when it's needed\"] = dueByRequester\nsatisfied['notice deadline'] = dueByRequester\nsatisfied['the question'] = text(p.detail) != ''\nsatisfied['the final document'] = anyDoc\nsatisfied[\"what it's for\"] = text(p.purpose) != ''\n\n// ---- test each label the run knows how to test; the rest are reported as not checked, never as missing\ndef missingList = []\ndef checkedList = []\ndef notCheckedList = []\nwanted.each { lbl ->\n  def k = key(lbl)\n  if (satisfied.containsKey(k)) {\n    checkedList << lbl\n    if (!satisfied[k]) { missingList << lbl }\n  } else {\n    notCheckedList << lbl\n  }\n}\n\n// ---- which of the unmet labels actually block a submission: the same two lines Update Draft runs.\n// anyDoc is this run's reading of Update Draft's has(d, 'files') (any file at all): that run sees a draft's\n// untyped draftFiles, this one sees real legal_document rows. The checklist label 'Their document' keeps its\n// own stricter test above (a version marked theirs), which feeds missing and is left exactly as it was.\ndef blockingList = missingList.findAll { BLOCKING_LABELS.contains(it) }\nif (text(p.paper) == 'theirs' && !anyDoc && !blockingList.contains('Their document')) blockingList << 'Their document'\n\n// a run that tested nothing leaves the stored list alone\nboolean didCheck = !checkedList.isEmpty()\nif (!didCheck && note == '') {\n  note = 'None of the ' + wanted.size() + ' detail(s) the workspace lists for ' + typeLabel + ' is one this run can test, so nothing was checked.'\n}\n\ndef msg\nif (!didCheck) {\n  msg = note\n} else if (missingList.isEmpty()) {\n  msg = 'Nothing missing. Checked ' + checkedList.size() + ' of ' + wanted.size() + ' details for ' + typeLabel + '.'\n} else {\n  msg = missingList.size() + ' detail(s) still missing for ' + typeLabel + ': ' + missingList.join(', ') + '.'\n}\nif (!notCheckedList.isEmpty()) {\n  msg = msg + ' Not checked automatically: ' + notCheckedList.join(', ') + '.'\n}\n\n// when nothing was checked the stored list is left alone, so the reply echoes what is\n// still stored: the panel shows those labels and says nothing was checked\nList storedMissing = asList(p.missing).collect { text(it) }.findAll { it != '' }\nboolean storedReady = (p.ready == true)\n\nresult = [\n  did_check: didCheck,\n  checked_nothing: !didCheck,\n  missing: (didCheck ? missingList : storedMissing).collect { it.toString() },\n  checked: checkedList.collect { it.toString() },\n  not_checked: notCheckedList.collect { it.toString() },\n  write_missing: missingList.collect { it.toString() },\n  write_ready: didCheck && blockingList.isEmpty(),\n  ready: didCheck ? (blockingList.isEmpty()) : storedReady,\n  message: msg.toString(),\n  type: typeLabel.toString(),\n  note: note.toString()\n]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        docs: readTheDocumentsAlready.objects.map((v) => ({
          id: v.id,
          removed: v.properties.removed,
          versions: v.properties.versions,
        })),
        request: readTheRequestBeing,
        settings_rows: readTheWorkspaceRequest.objects.map((v) => ({
          detailsByType: v.properties.detailsByType,
          key: v.properties.key,
        })),
      },
    }, { disableLogging: false });
    // Did the run actually check anything?
    if (and(
      eq(workOutWhichOf.result.did_check, "true"),
    )) {
      // Store what is still missing on the request
      op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
        recordId: t.id,
        writeThroughSessionVariables: false,
        object_type: "legal_request",
        skipIfBlank: false,
        skipPermissionCheck: false,
        updateFields: [
          {
            actionType: "SET",
            fieldName: "properties.missing",
            setValue: workOutWhichOf.result.write_missing,
          },
          {
            actionType: "SET",
            fieldName: "properties.ready",
            setValue: workOutWhichOf.result.write_ready,
          },
        ],
        skipSchemaValidation: true,
        unsetIfNull: false,
      }, { disableLogging: false });
    }
    // Return what is missing, or say nothing was checked
    return {
      checked: workOutWhichOf.result.checked.map((v) => v),
      checkedNothing: workOutWhichOf.result.checked_nothing,
      errors: [],
      message: workOutWhichOf.result.message,
      missing: workOutWhichOf.result.missing.map((v) => v),
      notChecked: workOutWhichOf.result.not_checked.map((v) => v),
      ok: true,
      ready: workOutWhichOf.result.ready,
      requestId: t.id,
      stored: workOutWhichOf.result.did_check,
      type: workOutWhichOf.result.type,
    };
  },
);
