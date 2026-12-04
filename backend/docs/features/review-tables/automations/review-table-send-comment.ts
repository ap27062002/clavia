import { automation, callable, op, TRIGGER, and, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Send Comment",
    description: "Review Tables: the browser's comment and reply with @mentions (legal-review-comment.add, reply). Calls LB | Review Table Add Comment as the caller with every input, mentions included, and answers what it answers; Add Comment holds every check.",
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
          thread: {
            type: "object",
            additionalProperties: true,
          },
          notices: {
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
          tableId: {
            type: "string",
          },
          rowId: {
            type: "string",
          },
          columnId: {
            type: "string",
          },
          words: {
            type: "string",
          },
          threadId: {
            type: "string",
          },
          flagReason: {
            type: "boolean",
          },
          mentions: {
            type: "array",
            items: {
              type: "string",
            },
            title: "person ids the words @mention",
          },
        },
        required: [],
      },
    }),
  },
  (t) => {
    // Add the comment (LB | Review Table Add Comment)
    const addTheCommentLb = op("callables", "callables_call_automation", {
      automationId: "6b113e3728436a28f76b7443",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: t.tableId,
        rowId: t.rowId,
        columnId: t.columnId,
        words: t.words,
        threadId: t.threadId,
        flagReason: t.flagReason,
        mentions: t.mentions.map((v) => v),
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Condition
    if (and(
      eq(addTheCommentLb.success, true),
    )) {
      // Callable
      return {
        success: true,
        thread: addTheCommentLb.thread,
        message: addTheCommentLb.message,
        notices: addTheCommentLb.notices.map((v) => v),
      };
    }
    // Callable
    return {
      success: false,
      reason: addTheCommentLb.reason,
      message: addTheCommentLb.message,
    };
  },
);
