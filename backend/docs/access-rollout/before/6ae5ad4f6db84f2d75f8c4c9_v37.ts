import { automation, callable, op, RUN, TRIGGER, USER, and, eq } from "@ua/automations";

export default automation(
  {
    name: "Legal Intake | DocuSign",
    description: "Finds the tenant's DocuSign connection (the one Settings › Signing names in signing.docusign.connectionId, else the only active one) and runs Legal Intake | DocuSign actions on it, so the connection set in Connections is the only setup; refuses with \"DocuSign is not connected yet. Ask an admin to add a DocuSign connection under Connections, then try again.\" when there is none. Send for signature through DocuSign (op send: what Signing would refuse refused first, one DocuSign envelope with each document at the version sent, then our signature request through Signing), read it back (op sync: who signed, a decline, a void, and once complete DocuSign's signed PDF as each document's next version) and remind (op remind).",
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
          deferred: {
            description: "sync: envelopes DocuSign was read for in the last 16 minutes, each with readAfter (ms)",
            items: {
              additionalProperties: true,
              type: "object",
            },
            title: "Not read yet",
            type: "array",
          },
          documents: {
            additionalProperties: true,
            description: "read: the envelope's documents, as DocuSign lists them",
            type: "object",
          },
          docusignEnvelopeId: {
            type: "string",
          },
          envelope: {
            additionalProperties: true,
            description: "read: the envelope, as DocuSign has it",
            type: "object",
          },
          envelopeId: {
            type: "string",
          },
          error: {
            type: "string",
          },
          file: {
            additionalProperties: true,
            description: "download: the document",
            type: "object",
          },
          ok: {
            type: "boolean",
          },
          prepareUrl: {
            description: "handoff: DocuSign's page where the person names the signers, places the fields and sends",
            type: "string",
          },
          recipients: {
            additionalProperties: true,
            description: "read: the envelope's signers and other recipients",
            type: "object",
          },
          synced: {
            type: "integer",
          },
        },
        required: [],
        type: "object",
      },
      setup: {
        additionalProperties: false,
        properties: {
          documentId: {
            description: "download: DocuSign's id of one document in that envelope",
            title: "Document",
            type: "string",
          },
          documents: {
            description: "send: [{documentId, v}], v the version sent (default the latest)",
            items: {
              additionalProperties: true,
              type: "object",
            },
            title: "Documents",
            type: "array",
          },
          docusignEnvelopeId: {
            description: "read / download: DocuSign's own id of the envelope",
            title: "DocuSign envelope",
            type: "string",
          },
          draft: {
            description: "send: true makes the envelope in DocuSign without emailing anyone",
            title: "As a DocuSign draft",
            type: "boolean",
          },
          emailSubject: {
            description: "send: default Please sign: <the documents>",
            title: "Email subject",
            type: "string",
          },
          envelopeId: {
            description: "sync / remind: one of ours (default: every one out with DocuSign)",
            title: "Signature request",
            type: "string",
          },
          levels: {
            description: "send: [{side, rule: all | any}]",
            items: {
              additionalProperties: true,
              type: "object",
            },
            title: "Levels",
            type: "array",
          },
          note: {
            description: "S-41: legal's optional message in DocuSign's email",
            title: "Note to the signers",
            type: "string",
          },
          op: {
            description: "send | handoff | sync | remind | void | change_signer; handoff: the documents go to DocuSign as a draft, prepareUrl is where the person sends it | read (the envelope, its signers and its documents, as DocuSign has them) | download (one document of it, documentId); every DocuSign call goes through here, on the connection chosen here",
            title: "Op",
            type: "string",
          },
          reason: {
            description: "void: why it is voided (required; DocuSign shows it to the signers, 200 characters at most)",
            title: "Reason",
            type: "string",
          },
          requestId: {
            title: "Request",
            type: "string",
          },
          signer: {
            description: "change_signer: their place in the list, from 0",
            title: "Signer",
            type: "integer",
          },
          signers: {
            description: "send: [{name, title, email, side: them | us, level}]",
            items: {
              additionalProperties: true,
              type: "object",
            },
            title: "Signers",
            type: "array",
          },
          to: {
            additionalProperties: true,
            description: "change_signer: {name, email, title}",
            title: "New signer",
            type: "object",
          },
        },
        required: [
          "requestId",
          "op",
        ],
        type: "object",
      },
    }),
  },
  (t) => {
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
    // Who it is assigned to (a failed read counts as nobody)
    const whoItIsAssigned = op("storage_by_unifyapps", "storage_by_unifyapps_get_record_by_id", {
      object_type: "legal_request",
      includeRoleMappings: false,
      includeCurrentUserPermissions: false,
      translationsOption: "DEFAULT",
      id: t.requestId,
      readThroughSessionVariables: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Read the caller's roles (a failed read counts as not a legal admin)
    const readTheCallerS = op("standard_entities", "standard_entities_fetch_users_roles", {
      applicationId: `=IF(ISBLANK(${storage.objects[0].properties.legalAccess.applicationId}), "app-7d0745e1e831", ${storage.objects[0].properties.legalAccess.applicationId})`,
      user: RUN.userId,
    }, { onError: "CONTINUE", disableLogging: false });
    // Get connections
    const getConnections = op("standard_entities", "standard_entities_get_connections", {
      triggerInputCondition: and(
        eq("appName", "docusign"),
        eq("active", "true"),
      ),
      offset: 0,
      size: 50,
    }, { disableLogging: false });
    // The connection Settings › Signing names, as this person sees it
    const theConnectionSettingsSigning = op("standard_entities", "standard_entities_get_connections", {
      triggerInputCondition: and(
        eq("id", storage.objects[0].properties.signing.docusign.connectionId),
      ),
      offset: 0,
      size: 50,
    }, { onError: "CONTINUE", disableLogging: false });
    // Execute Groovy code
    const executeGroovyCode = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          connectionId: {
            type: "string",
          },
          error: {
            type: "string",
          },
          found: {
            type: "boolean",
          },
          params: {
            additionalProperties: true,
            type: "object",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          connections: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          named: {
            items: {
              additionalProperties: true,
              type: "object",
            },
            type: "array",
          },
          params: {
            additionalProperties: true,
            type: "object",
          },
          settings: {
            additionalProperties: true,
            type: "object",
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
          parent: {
            type: "string",
          },
          userId: {
            type: "string",
          },
          request: {
            additionalProperties: true,
            type: "object",
          },
        },
        required: [],
        type: "object",
      },
      code: "// who may use the company's DocuSign account from the app (as Legal Intake | Signing): the request's assignee or a legal\n// admin; another automation calling (Signing, DocuSign's sync and actions, Update Field, the Repository) passes as before\nString parentD = String.valueOf(binding.hasVariable('parent') && parent != null ? parent : '').trim()\nif (!['6addd56ffabd1f57db884308', '6af6f0e9f3a78544d06d173a', '6ae5ad503687116aeda74a8d', '6af2bb475a29e6a9be4f9408', '6aeb73e2056184234463c9aa', '6adca4097922217b4163b717'].contains(parentD)) {\n    Map setD = (binding.hasVariable('settings') && settings instanceof Map) ? (Map) settings : [:]\n    Map laD = setD.legalAccess instanceof Map ? (Map) setD.legalAccess : [:]\n    List teamsD = (binding.hasVariable('teams') && teams instanceof List ? teams : []).collect { String.valueOf(it) }\n    List rolesD = (binding.hasVariable('roles') && roles instanceof List ? roles : []).collect { String.valueOf(it) }\n    String meD = String.valueOf(binding.hasVariable('userId') && userId != null ? userId : '').trim()\n    Map reqD = (binding.hasVariable('request') && request instanceof Map) ? (Map) request : [:]\n    String asgD = String.valueOf(((reqD.properties instanceof Map) ? ((Map) reqD.properties).assignee : null) ?: '').trim()\n    boolean adminD = teamsD.contains(String.valueOf(laD.legalTeamId ?: '6ae6e719bb03e47586493e1c')) &&\n        rolesD.contains(String.valueOf(laD.teamAdminRoleId ?: '6ae6e7c19bb47a32e2e9219a'))\n    if (!(adminD || (meD && asgD == meD)))\n        return [found: false, connectionId: '', error: 'Only the person this request is assigned to, or a legal admin, can send it for signature or change a signature request.', params: [:]]\n}\ndef chosen = String.valueOf(settings?.signing?.docusign?.connectionId ?: '').trim()\ndef active = (connections ?: []).findAll { it?.id }\n// The company's one DocuSign account (org level): the connection chosen in Settings is used as it is. The platform drops a\n// runtime connection it cannot find, or of another app, without a word and runs the steps on the one they were built with,\n// so what can be seen to be wrong is refused here; one the person who clicked cannot see is not listed, so it is tried\ndef seen = (binding.hasVariable('named') && named instanceof List ? named : []).find { it instanceof Map && String.valueOf(it.id) == chosen }\n// typed String: a GString with ${...} reaches the caller as an object (bytes, strings, values), not as text\nString bad = !chosen ? '' : !(chosen ==~ /[0-9a-f]{24}/) ? \"Settings › Signing names \\\"${chosen}\\\" as the DocuSign connection, which is not a connection id.\"\n        : (seen && seen.appName && seen.appName != 'docusign') ? \"Settings › Signing names a ${seen.appName} connection (${chosen}) for DocuSign.\"\n        : (seen && String.valueOf(seen.active) == 'false') ? \"The DocuSign connection Settings › Signing names (${seen.name ?: chosen}) is inactive. Reconnect it under Connections, or name another one there.\"\n        : ''\ndef conn = bad ? null : chosen ? [id: chosen] : (active.size() == 1 ? active[0] : null)\nString error = conn ? '' : bad ?: active ? \"This tenant has ${active.size()} DocuSign connections. An admin chooses the one for signing in Settings › Signing.\"\n        : 'DocuSign is not connected yet. Ask an admin to add a DocuSign connection under Connections, then try again.'\ndef out = [:]\n(params ?: [:]).each { k, v -> if (v != null && !String.valueOf(k).startsWith('__')) out[k] = v }\nif (conn) out.dsConnectionId = String.valueOf(conn.id)\nreturn [found: conn != null, connectionId: conn ? String.valueOf(conn.id) : '', error: error, params: out]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        connections: getConnections.connections.map((v) => v),
        named: theConnectionSettingsSigning.connections.map((v) => v),
        params: t,
        settings: storage.objects[0].properties,
        teams: USER.userGroups.map((v) => v),
        roles: readTheCallerS.userRoles.map((v) => v),
        parent: RUN.parentWorkflowId,
        userId: RUN.userId,
        request: whoItIsAssigned,
      },
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(executeGroovyCode.result.found, "true"),
    )) {
      // Callable
      const callable = op("callables", "callables_call_automation", {
        automationId: "6af2bb475a29e6a9be4f9408",
        runtimeConnections: {
          docusign: executeGroovyCode.result.connectionId,
        },
        synchronous: true,
        parameters: executeGroovyCode.result.params,
        version: "-1",
        executeOnSameVM: false,
      }, { disableLogging: false });
      // Callable
      return {
        deferred: callable.deferred.map((v) => v),
        documents: callable.documents,
        docusignEnvelopeId: callable.docusignEnvelopeId,
        envelope: callable.envelope,
        envelopeId: callable.envelopeId,
        error: callable.error,
        file: callable.file,
        ok: callable.ok,
        prepareUrl: callable.prepareUrl,
        recipients: callable.recipients,
        synced: callable.synced,
      };
    } else {
      // Callable
      return {
        error: executeGroovyCode.result.error,
        ok: false,
      };
    }
  },
);
