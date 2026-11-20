import { automation, callable, op, RUN, TRIGGER, USER, and, each, eq, or, startsWith } from "@ua/automations";

export default automation(
  {
    name: "LB | contract.open_from_request",
    description: "Opens a contract from an intake request (legal_request, by request_id or by its number as request_key): refuses an unknown request or one whose contractId is already set, maps the request type to a contract type, creates contract REQ-nnn (next free number) linked by legalRequestId, writes the key back to the request's contractId, logs one legal_activity row, copies the request's legal_document rows into OBJ_lb_request_document / OBJ_lb_document_version (keys <contract>-d<k>, -v<n>; existing keys skipped), then calls LB | playbook.match_contract and returns that result.",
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
        properties: {
          candidates: {
            items: {
              type: "object",
            },
            title: "Candidates",
            type: "array",
          },
          contract_key: {
            title: "Contract key",
            type: "string",
          },
          message: {
            title: "Message",
            type: "string",
          },
          playbook_key: {
            title: "Playbook key",
            type: "string",
          },
          success: {
            title: "Success",
            type: "boolean",
          },
        },
        required: [
          "success",
          "message",
        ],
        type: "object",
      },
      setup: {
        properties: {
          request_id: {
            title: "Request id (legal_request record id)",
            type: "string",
          },
          request_key: {
            title: "Request number (RQ-nnnn), alias when request_id is not given",
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
    }),
  },
  (t) => {
    // Check the inputs
    const checkTheInputs = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        properties: {
          id_query: {
            title: "Id query",
            type: "string",
          },
          key_query: {
            title: "Key query",
            type: "string",
          },
          message: {
            title: "Message",
            type: "string",
          },
          ok: {
            title: "Ok",
            type: "string",
          },
          request_key: {
            title: "Request key",
            type: "string",
          },
        },
        required: [
          "ok",
          "message",
          "request_key",
          "id_query",
          "key_query",
        ],
        type: "object",
      },
      input: {
        properties: {
          request_id: {
            title: "Request id",
            type: "string",
          },
          request_key: {
            title: "Request key",
            type: "string",
          },
        },
        type: "object",
      },
      code: "def val = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef txt = { v -> v == null ? '' : v.toString().trim() }\ndef rid = txt(val('request_id'))\ndef rk = txt(val('request_key'))\ndef ok = 'yes'\ndef message = 'Inputs accepted.'\nif (rid.isEmpty() && rk.isEmpty()) {\n  ok = 'no'\n  message = 'request_id or request_key is required.'\n} else if (rid.length() > 120) {\n  ok = 'no'\n  message = 'request_id must be at most 120 characters.'\n} else if (rk.length() > 120) {\n  ok = 'no'\n  message = 'request_key must be at most 120 characters.'\n}\ndef idQuery = rid.isEmpty() ? '__no_request_id__' : rid\ndef keyQuery = rid.isEmpty() ? rk : '__no_request_key__'\nresult = [ok: ok.toString(), message: message.toString(), request_key: (rid.isEmpty() ? rk : rid).toString(),\n  id_query: idQuery.toString(), key_query: keyQuery.toString()]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        request_id: t.request_id,
        request_key: t.request_key,
      },
    }, { disableLogging: false });
    // Inputs refused?
    if (and(
      eq(checkTheInputs.result.ok, "no"),
    )) {
      // Report the bad input
      return {
        candidates: [],
        contract_key: "",
        message: checkTheInputs.result.message,
        playbook_key: "",
        success: false,
      };
    }
    // Read the request
    const readTheRequest = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: or(
        eq("id", checkTheInputs.result.id_query),
        eq("properties_number", checkTheInputs.result.key_query),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_request",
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
    // Read the counterparties, to match by name
    const readTheCounterpartiesTo = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      shouldSearchInAnalyticsStore: false,
      object_type: "OBJ_lb_counterparty",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        limit: 1000,
        offset: 0,
        paginateBy: "OFFSET",
      },
      fields: [
        "properties.counterparty_key",
        "properties.name",
      ],
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Read the REQ- contract keys, to find the highest number
    const readTheReqContract = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        startsWith("properties_contract_key", "REQ-"),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "OBJ_lb_contract",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        limit: 1000,
        offset: 0,
        paginateBy: "OFFSET",
      },
      fields: [
        "properties.contract_key",
      ],
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Read who counts as legal on this tenant (Settings legalAccess)
    const readWhoCountsAs = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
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
      fields: [
        "properties.legalAccess",
      ],
    }, { onError: "CONTINUE", disableLogging: false });
    // Read the caller's roles (a failed read counts as not a Legal Admin)
    const readTheCallerS = op("standard_entities", "standard_entities_fetch_users_roles", {
      applicationId: `=IF(ISBLANK(${readWhoCountsAs.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${readWhoCountsAs.objects[0].properties.legalAccess.applicationId})`,
      user: RUN.userId,
    }, { onError: "CONTINUE", disableLogging: false });
    // Check the request and plan the contract
    const checkTheRequestAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        properties: {
          contract_key: {
            title: "Contract key",
            type: "string",
          },
          contract_type: {
            title: "Contract type",
            type: "string",
          },
          counterparty: {
            title: "Counterparty",
            type: "string",
          },
          detail: {
            title: "Detail",
            type: "string",
          },
          due: {
            title: "Due",
            type: "integer",
          },
          message: {
            title: "Message",
            type: "string",
          },
          now: {
            title: "Now",
            type: "integer",
          },
          ok: {
            title: "Ok",
            type: "string",
          },
          request_id: {
            title: "Request id",
            type: "string",
          },
          request_number: {
            title: "Request number",
            type: "string",
          },
          requester: {
            title: "Requester",
            type: "string",
          },
          title: {
            title: "Title",
            type: "string",
          },
          type_note: {
            title: "Type note",
            type: "string",
          },
          what_suffix: {
            title: "What suffix",
            type: "string",
          },
          who_email: {
            title: "Who email",
            type: "string",
          },
          who_name: {
            title: "Who name",
            type: "string",
          },
        },
        required: [
          "ok",
          "message",
          "contract_key",
          "contract_type",
          "type_note",
          "requester",
          "counterparty",
          "title",
          "detail",
          "now",
          "request_id",
          "request_number",
          "what_suffix",
          "who_name",
          "who_email",
        ],
        type: "object",
      },
      input: {
        properties: {
          caller_email: {
            title: "Caller email",
            type: "string",
          },
          caller_name: {
            title: "Caller name",
            type: "string",
          },
          counterparties: {
            items: {
              type: "object",
            },
            title: "Counterparties",
            type: "array",
          },
          req_keys: {
            items: {
              type: "object",
            },
            title: "REQ keys",
            type: "array",
          },
          request_key: {
            title: "Request key",
            type: "string",
          },
          requests: {
            items: {
              type: "object",
            },
            title: "Requests",
            type: "array",
          },
          teams: {
            items: {
              type: "string",
            },
            type: "array",
          },
          roles: {
            items: {
              type: "string",
            },
            type: "array",
          },
          legal_access: {
            additionalProperties: true,
            type: "object",
          },
          caller: {
            type: "string",
          },
        },
        type: "object",
      },
      code: "def val = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef txt = { v -> v == null ? '' : v.toString().trim() }\ndef props = { r -> (r instanceof Map && r['properties'] instanceof Map) ? r['properties'] : [:] }\ndef now = System.currentTimeMillis()\ndef asked = txt(val('request_key'))\ndef requests = (val('requests') ?: []) as List\ndef cps = (val('counterparties') ?: []) as List\ndef keys = (val('req_keys') ?: []) as List\n// a contract is opened from a request by the Legal team's Admin or the request's assignee (PM 18 Nov)\n// a Legal user is on the Legal team; a Legal Admin is on it and holds its Admin role (legalAccess ids, else the QA ids)\ndef idsOf = { v -> (v instanceof Collection || v instanceof Object[]) ? v.collect { it == null ? '' : it.toString().trim() } : [] }\ndef la = (val('legal_access') instanceof Map) ? val('legal_access') : [:]\ndef legalTeam = txt(la['legalTeamId']) ?: '6ae6e719bb03e47586493e1c'\ndef teamAdmin = txt(la['teamAdminRoleId']) ?: '6ae6e7c19bb47a32e2e9219a'\ndef isLegal = idsOf(val('teams')).contains(legalTeam)\ndef isAdmin = isLegal && idsOf(val('roles')).contains(teamAdmin)\ndef me = txt(val('caller')).replaceAll(/\\.0+$/, '')\ndef cn = val('caller_name')\ndef callerName = ''\nif (cn instanceof Map) {\n  callerName = [txt(cn['firstName']), txt(cn['lastName'])].findAll { !it.isEmpty() }.join(' ')\n  if (callerName.isEmpty()) callerName = txt(cn['name'] ?: cn['fullName'] ?: cn['displayName'])\n} else {\n  callerName = txt(cn)\n}\ndef callerEmail = txt(val('caller_email'))\ndef ok = 'yes'\ndef message = ''\ndef ck = ''\ndef ctype = ''\ndef note = ''\ndef requester = ''\ndef counterparty = ''\ndef title = ''\ndef detail = ''\ndef due = null\ndef rid = ''\ndef number = ''\ndef whatSuffix = ''\nif (requests.isEmpty()) {\n  ok = 'no'\n  message = 'No request found with ' + asked + '.'\n} else {\n  def row = requests[0]\n  rid = txt(row instanceof Map ? row['id'] : '')\n  def r = props(row)\n  number = txt(r['number'])\n  def label = number.isEmpty() ? rid : number\n  def existing = txt(r['contractId'])\n  if (rid.isEmpty()) {\n    ok = 'no'\n    message = 'Request ' + label + ' came back without a record id.'\n  } else if (!(isAdmin || (!me.isEmpty() && txt(r['assignee']).replaceAll(/\\.0+$/, '') == me))) {\n    ok = 'no'\n    message = 'Only the Legal Admin or the assignee of request ' + label + ' can open a contract from it. Nothing was written.'\n  } else if (!existing.isEmpty()) {\n    ok = 'no'\n    message = 'Request ' + label + ' already has contract ' + existing + '.'\n  } else {\n    def rtype = txt(r['type'])\n    def paper = txt(r['paper'])\n    if (rtype == 'Contract review') {\n      ctype = 'contract_review'\n    } else if (rtype == 'NDA' || rtype == 'Drafting') {\n      if (paper == 'theirs') {\n        ctype = 'contract_review'\n      } else {\n        ctype = 'new_contract'\n        if (paper != 'ours') note = ' The request has no paper, so it was opened as new_contract.'\n      }\n    } else if (rtype == 'Signature') {\n      ctype = 'signature'\n    } else if (rtype == 'Advice' || rtype == 'Privacy' || rtype == 'Termination') {\n      ctype = 'legal_question'\n    }\n    def sub = (r['submitter'] instanceof Map) ? r['submitter'] : [:]\n    def subEmail = txt(sub['email']).toLowerCase()\n    def subName = txt(sub['name'])\n    def subUid = txt(sub['userId'])\n    if (subUid.endsWith('.0') && subUid[0..-3].isLong()) subUid = subUid[0..-3]\n    if (!subUid.isEmpty() && subUid != '0' && subUid != '-1') requester = subUid\n    if (requester.isEmpty()) {\n      def who = subName.isEmpty() ? (subEmail.isEmpty() ? 'the submitter' : subEmail) : subName\n      whatSuffix = ' for ' + who\n      note = note + ' The request has no submitter user id, so the requester was left empty.'\n    }\n    def cpName = txt(r['counterpartyName']).toLowerCase()\n    if (!cpName.isEmpty()) {\n      def c = cps.find { txt(props(it)['name']).toLowerCase() == cpName }\n      if (c != null) counterparty = txt(c['id'] ?: props(c)['counterparty_key'])\n    }\n    title = txt(r['title'])\n    detail = txt(r['detail'])\n    def d = r['due']\n    if (d instanceof Number) due = (d as Number).longValue() else if (txt(d).isLong()) due = txt(d) as Long\n    if (ctype.isEmpty()) {\n      ok = 'no'\n      message = 'Request ' + label + ' has type ' + (rtype.isEmpty() ? '(none)' : rtype) + ', which has no contract type.'\n    } else if (title.isEmpty()) {\n      ok = 'no'\n      message = 'Request ' + label + ' has no title, which a contract needs.'\n    } else {\n      def maxN = 0L\n      keys.each { k ->\n        def s = txt(props(k)['contract_key'])\n        def mm = (s =~ /^REQ-(\\d+)$/)\n        if (mm.matches()) {\n          def n = mm.group(1) as Long\n          if (n > maxN) maxN = n\n        }\n      }\n      ck = 'REQ-' + (maxN + 1L)\n      message = 'Opened ' + ck + ' (' + ctype + ') from request ' + label + ' (' + rtype + ').' + note\n    }\n  }\n}\nresult = [ok: ok.toString(), message: message.toString(), contract_key: ck.toString(), contract_type: ctype.toString(),\n  type_note: note.toString(), requester: requester.toString(), counterparty: counterparty.toString(), title: title.toString(),\n  detail: detail.toString(), due: due, now: now, request_id: rid.toString(), request_number: number.toString(),\n  what_suffix: whatSuffix.toString(), who_name: (callerName.isEmpty() ? 'Clavia' : callerName).toString(),\n  who_email: (callerName.isEmpty() ? '' : callerEmail).toString()]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        caller_email: USER.contactDetails.email,
        caller_name: USER.name,
        counterparties: readTheCounterpartiesTo.objects.map((v) => v),
        req_keys: readTheReqContract.objects.map((v) => v),
        request_key: checkTheInputs.result.request_key,
        requests: readTheRequest.objects.map((v) => v),
        teams: USER.userGroups.map((v) => v),
        roles: readTheCallerS.userRoles.map((v) => v),
        legal_access: readWhoCountsAs.objects[0].properties.legalAccess,
        caller: RUN.userId,
      },
    }, { disableLogging: false });
    // Request refused?
    if (and(
      eq(checkTheRequestAnd.result.ok, "no"),
    )) {
      // Report the refusal
      return {
        candidates: [],
        contract_key: "",
        message: checkTheRequestAnd.result.message,
        playbook_key: "",
        success: false,
      };
    }
    // Hold the contract key this run writes
    const holdTheContractKey = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      message: "",
      contract_key: "",
    }, { disableLogging: false });
    // Set the planned key
    op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
      variables: [
        {
          source: holdTheContractKey.contract_key,
          value: checkTheRequestAnd.result.contract_key,
        },
        {
          source: holdTheContractKey.message,
          value: checkTheRequestAnd.result.message,
        },
      ],
    }, { disableLogging: false });
    try {
      // Create the contract
      op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
        useRawPayload: false,
        writeThroughSessionVariables: false,
        inlineRefresh: false,
        object_type: "OBJ_lb_contract",
        skipIfBlank: true,
        record: {
          contract_key: holdTheContractKey.contract_key,
          counterparty: checkTheRequestAnd.result.counterparty,
          created_at: checkTheRequestAnd.result.now,
          detail: checkTheRequestAnd.result.detail,
          due: checkTheRequestAnd.result.due,
          legalRequestId: checkTheRequestAnd.result.request_id,
          requester: checkTheRequestAnd.result.requester,
          status: "new",
          title: checkTheRequestAnd.result.title,
          type: checkTheRequestAnd.result.contract_type,
          updated_at: checkTheRequestAnd.result.now,
        },
        useUuid: false,
        batching: false,
      }, { disableLogging: false });
    } catch {
      // Read the REQ- keys again
      const readTheReqKeys = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
        triggerInputCondition: and(
          startsWith("properties_contract_key", "REQ-"),
        ),
        shouldSearchInAnalyticsStore: false,
        object_type: "OBJ_lb_contract",
        includeRoleMappings: false,
        includeCurrentUserPermissions: false,
        translationsOption: "DEFAULT",
        page: {
          limit: 1000,
          offset: 0,
          paginateBy: "OFFSET",
        },
        fields: [
          "properties.contract_key",
        ],
        includeTotalCount: false,
        numberOfRecordsToFetch: "MULTIPLE",
        readThroughSessionVariables: false,
      }, { disableLogging: false });
      // Pick the next free key
      const pickTheNextFree = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
        output: {
          properties: {
            contract_key: {
              title: "Contract key",
              type: "string",
            },
            message: {
              title: "Message",
              type: "string",
            },
          },
          required: [
            "contract_key",
            "message",
          ],
          type: "object",
        },
        input: {
          properties: {
            planned_key: {
              title: "Planned key",
              type: "string",
            },
            planned_message: {
              title: "Planned message",
              type: "string",
            },
            req_keys: {
              items: {
                type: "object",
              },
              title: "REQ keys",
              type: "array",
            },
          },
          type: "object",
        },
        code: "def val = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef txt = { v -> v == null ? '' : v.toString().trim() }\ndef keys = (val('req_keys') ?: []) as List\ndef planned = txt(val('planned_key'))\ndef msg = txt(val('planned_message'))\ndef maxN = 0L\nkeys.each { k ->\n  def p = (k instanceof Map && k['properties'] instanceof Map) ? k['properties'] : [:]\n  def m = (txt(p['contract_key']) =~ /^REQ-(\\d+)$/)\n  if (m.matches()) {\n    def n = m.group(1) as Long\n    if (n > maxN) maxN = n\n  }\n}\ndef ck = 'REQ-' + (maxN + 1L)\nresult = [contract_key: ck.toString(), message: msg.replace(planned, ck).toString()]",
        compile_static: false,
        captureStdOutput: false,
        parameters: {
          planned_key: checkTheRequestAnd.result.contract_key,
          planned_message: checkTheRequestAnd.result.message,
          req_keys: readTheReqKeys.objects.map((v) => v),
        },
      }, { disableLogging: false });
      // Carry the fresh key forward
      op("variable_by_unifyapps", "variable_by_unifyapps_update_variables", {
        variables: [
          {
            source: holdTheContractKey.contract_key,
            value: pickTheNextFree.result.contract_key,
          },
          {
            source: holdTheContractKey.message,
            value: pickTheNextFree.result.message,
          },
        ],
      }, { disableLogging: false });
      // Create the contract again
      op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
        useRawPayload: false,
        writeThroughSessionVariables: false,
        inlineRefresh: false,
        object_type: "OBJ_lb_contract",
        skipIfBlank: true,
        record: {
          contract_key: holdTheContractKey.contract_key,
          counterparty: checkTheRequestAnd.result.counterparty,
          created_at: checkTheRequestAnd.result.now,
          detail: checkTheRequestAnd.result.detail,
          due: checkTheRequestAnd.result.due,
          legalRequestId: checkTheRequestAnd.result.request_id,
          requester: checkTheRequestAnd.result.requester,
          status: "new",
          title: checkTheRequestAnd.result.title,
          type: checkTheRequestAnd.result.contract_type,
          updated_at: checkTheRequestAnd.result.now,
        },
        useUuid: false,
        batching: false,
      }, { disableLogging: false });
    }
    // Write the contract key back to the request
    op("storage_by_unifyapps", "storage_by_unifyapps_update_record_fields_by_id", {
      recordId: checkTheRequestAnd.result.request_id,
      writeThroughSessionVariables: false,
      object_type: "legal_request",
      skipIfBlank: false,
      skipPermissionCheck: false,
      updateFields: [
        {
          actionType: "SET",
          fieldName: "properties.contractId",
          setValue: holdTheContractKey.contract_key,
        },
      ],
      skipSchemaValidation: false,
      unsetIfNull: false,
    }, { disableLogging: false });
    // Log the opening on the request's activity
    op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
      useRawPayload: false,
      writeThroughSessionVariables: false,
      inlineRefresh: false,
      object_type: "legal_activity",
      skipIfBlank: true,
      record: {
        at: checkTheRequestAnd.result.now,
        contractId: holdTheContractKey.contract_key,
        ev: "event",
        requestId: checkTheRequestAnd.result.request_id,
        what: `Contract ${holdTheContractKey.contract_key} opened${checkTheRequestAnd.result.what_suffix}`,
        who: {
          email: checkTheRequestAnd.result.who_email,
          name: checkTheRequestAnd.result.who_name,
        },
      },
      useUuid: false,
      batching: false,
    }, { disableLogging: false });
    // Read the request's documents
    const readTheRequestS = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_requestId", checkTheRequestAnd.result.request_id),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "legal_document",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        limit: 200,
        offset: 0,
        paginateBy: "OFFSET",
      },
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Read the contract's document rows that already exist
    const readTheContractS = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        eq("properties_contract", holdTheContractKey.contract_key),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "OBJ_lb_request_document",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        limit: 1000,
        offset: 0,
        paginateBy: "OFFSET",
      },
      fields: [
        "properties.document_key",
      ],
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Read the contract's version rows that already exist
    const readTheContractS2 = op("storage_by_unifyapps", "storage_by_unifyapps_fetch_records", {
      triggerInputCondition: and(
        startsWith("properties_version_key", `${holdTheContractKey.contract_key}-d`),
      ),
      shouldSearchInAnalyticsStore: false,
      object_type: "OBJ_lb_document_version",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      page: {
        limit: 1000,
        offset: 0,
        paginateBy: "OFFSET",
      },
      fields: [
        "properties.version_key",
      ],
      includeTotalCount: false,
      numberOfRecordsToFetch: "MULTIPLE",
      readThroughSessionVariables: false,
    }, { disableLogging: false });
    // Plan the document and version rows to copy
    const planTheDocumentAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        properties: {
          doc_count: {
            title: "Doc count",
            type: "integer",
          },
          docs: {
            items: {
              properties: {
                contract: {
                  title: "Contract",
                  type: "string",
                },
                current_version: {
                  title: "Current version",
                  type: "integer",
                },
                doc_order: {
                  title: "Order",
                  type: "integer",
                },
                document_key: {
                  title: "Document key",
                  type: "string",
                },
                side: {
                  title: "Side",
                  type: "string",
                },
                title: {
                  title: "Title",
                  type: "string",
                },
              },
              type: "object",
            },
            title: "Docs",
            type: "array",
          },
          message: {
            title: "Message",
            type: "string",
          },
          version_count: {
            title: "Version count",
            type: "integer",
          },
          versions: {
            items: {
              properties: {
                by_label: {
                  title: "By label",
                  type: "string",
                },
                created_at: {
                  title: "Created at",
                  type: "integer",
                },
                document: {
                  title: "Document",
                  type: "string",
                },
                file_name: {
                  title: "File name",
                  type: "string",
                },
                is_redline: {
                  title: "Is redline",
                  type: "boolean",
                },
                name: {
                  title: "Name",
                  type: "string",
                },
                note: {
                  title: "Note",
                  type: "string",
                },
                number: {
                  title: "Number",
                  type: "integer",
                },
                side: {
                  title: "Side",
                  type: "string",
                },
                version_key: {
                  title: "Version key",
                  type: "string",
                },
              },
              type: "object",
            },
            title: "Versions",
            type: "array",
          },
        },
        required: [
          "docs",
          "versions",
          "doc_count",
          "version_count",
          "message",
        ],
        type: "object",
      },
      input: {
        properties: {
          base_message: {
            title: "Base message",
            type: "string",
          },
          contract_key: {
            title: "Contract key",
            type: "string",
          },
          documents: {
            items: {
              type: "object",
            },
            title: "Documents",
            type: "array",
          },
          existing_docs: {
            items: {
              type: "object",
            },
            title: "Existing docs",
            type: "array",
          },
          existing_versions: {
            items: {
              type: "object",
            },
            title: "Existing versions",
            type: "array",
          },
          requests: {
            items: {
              type: "object",
            },
            title: "Requests",
            type: "array",
          },
        },
        type: "object",
      },
      code: "def val = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\ndef txt = { v -> v == null ? '' : v.toString().trim() }\ndef props = { r -> (r instanceof Map && r['properties'] instanceof Map) ? r['properties'] : [:] }\ndef toLong = { v -> (v instanceof Number) ? (v as Number).longValue() : (txt(v).isLong() ? (txt(v) as Long) : null) }\ndef now = System.currentTimeMillis()\ndef ck = txt(val('contract_key'))\ndef baseMsg = txt(val('base_message'))\ndef rows = (val('documents') ?: []) as List\ndef reqs = (val('requests') ?: []) as List\ndef cpName = reqs.isEmpty() ? '' : txt(props(reqs[0])['counterpartyName'])\ndef haveDocs = (((val('existing_docs') ?: []) as List).collect { txt(props(it)['document_key']) }) as Set\ndef haveVers = (((val('existing_versions') ?: []) as List).collect { txt(props(it)['version_key']) }) as Set\ndef live = rows.findAll { it instanceof Map && props(it)['removed'] != true && txt(props(it)['removed']).toLowerCase() != 'true' }\nlive = live.sort { a, b ->\n  def ca = toLong(a['cTm'] ?: props(a)['cTm']) ?: 0L\n  def cb = toLong(b['cTm'] ?: props(b)['cTm']) ?: 0L\n  ca <=> cb ?: txt(a['id']) <=> txt(b['id'])\n}\ndef docs = []\ndef vers = []\ndef k = 0\nlive.each { row ->\n  k++\n  def p = props(row)\n  def dk = ck + '-d' + k\n  def vs = ((p['versions'] instanceof List) ? p['versions'] : []).findAll { it instanceof Map }\n  def maxN = 0L\n  def latest = null\n  def i = 0\n  def planned = []\n  vs.each { v ->\n    i++\n    def n = toLong(v['n']) ?: (i as Long)\n    if (n >= maxN) { maxN = n; latest = v }\n    planned << [v: v, n: n]\n  }\n  def lw = latest == null ? '' : txt(latest['whose']).toLowerCase()\n  def cur = toLong(p['currentVersion']) ?: maxN\n  def title = txt(p['title'])\n  if (title.isEmpty()) title = 'Document ' + k\n  if (!haveDocs.contains(dk)) {\n    docs << [document_key: dk, contract: ck, title: title, side: ((lw == 'ours' || lw == 'theirs') ? lw : ''),\n      current_version: cur, doc_order: k]\n  }\n  def artifact = txt(p['artifactId'])\n  def docId = txt(row['id'])\n  planned.each { pv ->\n    def v = pv.v\n    def n = pv.n\n    def vk = dk + '-v' + n\n    if (haveVers.contains(vk)) return\n    def whose = txt(v['whose']).toLowerCase()\n    def by = (v['by'] instanceof Map) ? v['by'] : [:]\n    def byLabel = txt(by['name'])\n    if (byLabel.isEmpty()) byLabel = (whose == 'clavia') ? 'Clavia' : (cpName.isEmpty() ? 'Counterparty' : cpName)\n    def file = (v['file'] instanceof Map) ? v['file'] : [:]\n    def red = (v['redline'] instanceof List && !(v['redline'] as List).isEmpty()) || (v['changes'] instanceof List && !(v['changes'] as List).isEmpty())\n    def name = txt(v['name'])\n    if (name.isEmpty()) name = 'Version ' + n\n    vers << [version_key: vk, document: dk, number: n, name: name,\n      side: ((whose == 'ours' || whose == 'theirs') ? whose : ''), by_label: byLabel,\n      created_at: (toLong(v['at']) ?: now), file_name: txt(file['name']), is_redline: red,\n      note: 'Text lives in the editable doc artifact ' + (artifact.isEmpty() ? '(none)' : artifact) + ' (legal_document ' + docId + ' v' + n + '); read it via Doc API once LB-76 is unblocked.']\n  }\n}\ndef msg = baseMsg\nif (!live.isEmpty()) msg = msg + ' Copied ' + docs.size() + ' document(s), ' + vers.size() + ' version(s).'\nresult = [docs: docs, versions: vers, doc_count: docs.size(), version_count: vers.size(), message: msg]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        base_message: holdTheContractKey.message,
        contract_key: holdTheContractKey.contract_key,
        documents: readTheRequestS.objects.map((v) => v),
        existing_docs: readTheContractS.objects.map((v) => v),
        existing_versions: readTheContractS2.objects.map((v) => v),
        requests: readTheRequest.objects.map((v) => v),
      },
    }, { disableLogging: false });
    // Copy each document row
    for (const copyEachDocumentRow of each(planTheDocumentAnd.result.docs, {
      captureIterations: true,
    })) {
      // Create the contract's document row
      op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
        useRawPayload: false,
        writeThroughSessionVariables: false,
        inlineRefresh: false,
        object_type: "OBJ_lb_request_document",
        skipIfBlank: true,
        record: {
          contract: copyEachDocumentRow.contract,
          current_version: copyEachDocumentRow.current_version,
          doc_order: copyEachDocumentRow.doc_order,
          document_key: copyEachDocumentRow.document_key,
          side: copyEachDocumentRow.side,
          title: copyEachDocumentRow.title,
        },
        useUuid: false,
        batching: false,
      }, { disableLogging: false });
    }
    // Copy each version row
    for (const copyEachVersionRow of each(planTheDocumentAnd.result.versions, {
      captureIterations: true,
    })) {
      // Create the document's version row
      op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
        useRawPayload: false,
        writeThroughSessionVariables: false,
        inlineRefresh: false,
        object_type: "OBJ_lb_document_version",
        skipIfBlank: true,
        record: {
          by_label: copyEachVersionRow.by_label,
          created_at: copyEachVersionRow.created_at,
          document: copyEachVersionRow.document,
          file_name: copyEachVersionRow.file_name,
          is_redline: copyEachVersionRow.is_redline,
          name: copyEachVersionRow.name,
          note: copyEachVersionRow.note,
          number: copyEachVersionRow.number,
          side: copyEachVersionRow.side,
          version_key: copyEachVersionRow.version_key,
        },
        useUuid: false,
        batching: false,
      }, { disableLogging: false });
    }
    // Match a playbook for the new contract
    const matchAPlaybookFor = op("callables", "callables_call_automation", {
      automationId: "6ae1a13d557e6b6abcc046bf",
      synchronous: true,
      parameters: {
        contract_key: holdTheContractKey.contract_key,
        playbook_key: "",
        request_id: checkTheRequestAnd.result.request_id,
      },
      version: "-1",
      executeOnSameVM: false,
    }, { disableLogging: false });
    // Report the new contract and its match
    return {
      candidates: matchAPlaybookFor.candidates.map((v) => v),
      contract_key: holdTheContractKey.contract_key,
      message: `${planTheDocumentAnd.result.message} ${matchAPlaybookFor.message}`,
      playbook_key: matchAPlaybookFor.playbook_key,
      success: true,
    };
  },
);
