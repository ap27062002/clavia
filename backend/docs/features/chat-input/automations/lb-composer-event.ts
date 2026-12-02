import { automation, callable, op, RUN, TRIGGER, and, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Composer Event",
    description: "Records one thing a person did in Clavia's chat box (send, improve, improve_undo, prompt_save, prompt_use, prompt_share, offer_shown, offer_accept, offer_dismiss) in OBJ_lb_composer_event, for usage metrics. The user comes from the server. Props keep counts and short ids only: strings over 64 characters, lists, nested objects and keys named text, message or body are dropped, so no message words are stored. BAD_INPUT for an unknown event.",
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
          success: {
            type: "boolean",
          },
          reason: {
            type: "string",
            description: "BAD_INPUT | NOT_ALLOWED | FAILED",
          },
          message: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      setup: {
        additionalProperties: false,
        properties: {
          event: {
            title: "Event",
            description: "send | improve | improve_undo | prompt_save | prompt_use | prompt_share | offer_shown | offer_accept | offer_dismiss",
            type: "string",
          },
          props: {
            title: "Props",
            description: "Counts and ids only: attachments, tags, sources, promptId, scope",
            additionalProperties: true,
            type: "object",
          },
        },
        required: [
          "event",
        ],
        type: "object",
      },
    }),
  },
  (t) => {
    // Check the event and strip the props
    const checkTheEventAnd = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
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
          rec: {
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
          event: {
            type: "string",
          },
          props: {
            additionalProperties: true,
            type: "object",
          },
          userId: {
            type: "string",
          },
          anon: {
            type: "string",
          },
        },
        required: [],
        type: "object",
      },
      code: "// LB | Composer Event: check the event and keep only counts and short ids from props. Never message text: a string longer than 64\n// characters, a key named text, message, body (or content, prompt, words), and any list or nested object are dropped.\ndef str = { Object v -> v == null ? '' : v.toString().trim() }\ndef vv = { String n -> binding.hasVariable(n) ? binding.getVariable(n) : null }\nList EVENTS = ['send', 'improve', 'improve_undo', 'prompt_save', 'prompt_use', 'prompt_share', 'offer_shown', 'offer_accept', 'offer_dismiss']\nSet BANNED = ['text', 'message', 'body', 'content', 'prompt', 'words'] as Set\nString ev = str(vv('event')).toLowerCase()\nString uid = str(vv('userId'))\nboolean signedIn = uid && !(uid in ['0', '-1', 'null', 'undefined']) && !(vv('anon') == true || str(vv('anon')) == 'true')\nif (!(ev in EVENTS)) return [ok: 'no', reason: 'BAD_INPUT', message: 'Unknown event \"' + str(vv('event')).take(40) + '\". Use one of ' + EVENTS.join(', ') + '.', rec: [:]]\nif (!signedIn) return [ok: 'no', reason: 'NOT_ALLOWED', message: 'Sign in first.', rec: [:]]\nObject raw = vv('props')\nif (raw instanceof String && str(raw).startsWith('{')) { try { raw = new groovy.json.JsonSlurper().parseText(str(raw)) } catch (Exception e) { raw = [:] } }\nMap props = [:]\nif (raw instanceof Map) {\n    ((Map) raw).each { k, x ->\n        String key = str(k)\n        if (!key || key.length() > 64 || BANNED.contains(key.toLowerCase()) || props.size() >= 20) return\n        if (x instanceof Number || x instanceof Boolean) props[key] = x\n        else if (x instanceof String && x.length() <= 64) props[key] = x\n    }\n}\nreturn [ok: 'yes', reason: '', message: '', rec: [event: ev, userId: uid, props: props, at: System.currentTimeMillis()]]\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        event: t.event,
        props: t.props,
        userId: RUN.userId,
        anon: RUN.isAnonymousUser,
      },
    }, { disableLogging: true });
    // Condition
    if (and(
      eq(checkTheEventAnd.result.ok, "no"),
    )) {
      // Callable
      return {
        success: false,
        reason: checkTheEventAnd.result.reason,
        message: checkTheEventAnd.result.message,
      };
    }
    try {
      // Save the event
      op("storage_by_unifyapps", "storage_by_unifyapps_create_record", {
        useRawPayload: true,
        rawPayload: checkTheEventAnd.result.rec,
        writeThroughSessionVariables: false,
        inlineRefresh: false,
        object_type: "OBJ_lb_composer_event",
        skipIfBlank: false,
        skipSchemaValidation: false,
        useUuid: false,
        batching: false,
      }, { disableLogging: false });
    } catch {
      // Callable
      return {
        success: false,
        reason: "FAILED",
        message: "The event could not be saved.",
      };
    }
    // Callable
    return {
      success: true,
    };
  },
);
