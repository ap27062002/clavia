import { automation, callable, op, RUN, TRIGGER, and, eq, or } from "@ua/automations";

export default automation(
  {
    name: "LB | Cloud Connections",
    description: "Chat composer cloud pickers: which of Google Drive, OneDrive and Dropbox the caller has connected. Reads only the caller's own active connections (oUId = the run user), as the Enterprise Search pickers do. Copied from the ES pattern (Connection | List Files | ES).",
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
          },
          message: {
            type: "string",
          },
          services: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: false,
              properties: {
                appName: {
                  type: "string",
                },
                connected: {
                  type: "boolean",
                },
                connectionId: {
                  type: "string",
                },
                account: {
                  type: "string",
                },
              },
              required: [],
            },
          },
        },
        required: [],
        type: "object",
      },
      setup: {
        additionalProperties: false,
        properties: {},
        required: [],
        type: "object",
      },
    }),
  },
  () => {
    // The caller's own active cloud connections
    const theCallerSOwn = op("standard_entities", "standard_entities_get_connections", {
      triggerInputCondition: and(
        eq("oUId", RUN.userId),
        eq("active", "true"),
        or(
          eq("appName", "gdrive"),
          eq("appName", "microsoft_onedrive"),
          eq("appName", "dropbox"),
        ),
      ),
      offset: 0,
      size: 100,
      sortBy: [
        {
          field: "cTm",
          order: "DESC",
        },
      ],
    }, { disableLogging: false });
    // One row per service, newest connection wins
    const oneRowPerService = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        additionalProperties: false,
        properties: {
          services: {
            type: "array",
            title: "services",
          },
        },
        required: [],
        type: "object",
      },
      input: {
        additionalProperties: false,
        properties: {
          conns: {
            type: "array",
            title: "conns",
          },
        },
        required: [],
        type: "object",
      },
      code: "def v = { k -> binding.hasVariable(k) ? binding.getVariable(k) : null }\ndef conns = v('conns')\nconns = (conns instanceof Collection) ? conns : []\ndef APPS = ['gdrive', 'microsoft_onedrive', 'dropbox']\ndef out = APPS.collect { a ->\n  def mine = conns.findAll { c -> (c instanceof Map) && c.appName?.toString() == a && (c.active == null || c.active.toString() == 'true') }\n  mine = mine.sort { c -> -(c.createdTime ? (c.createdTime.toString() as BigDecimal) : 0G) }\n  def c = mine ? mine[0] : null\n  c ? [appName: a, connected: true, connectionId: c.id.toString(), account: (c.name ?: '').toString()] : [appName: a, connected: false, connectionId: null, account: null]\n}\nreturn [services: out]",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        conns: theCallerSOwn.connections.map((v) => v),
      },
    }, { disableLogging: false });
    // Callable
    return {
      success: true,
      reason: "",
      message: "",
      services: oneRowPerService.result.services.map((v) => ({
        appName: v.appName,
        connected: v.connected,
        connectionId: v.connectionId,
        account: v.account,
      })),
    };
  },
);
