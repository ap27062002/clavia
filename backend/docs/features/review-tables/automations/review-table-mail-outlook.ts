import { automation, callable, op, RUN, TRIGGER, and, eq } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Mail Outlook",
    description: "Review Tables: sends one email through the Outlook mailbox its caller picks with runtimeConnections (legal's oldest live Outlook mailbox; dec.2026-12-01.digest-and-assignment-emails-come-from-legals-mailbox, carried to review-table emails by Hitansh Chandra 2026-12-03). Only LB | Review Table Send Email calls it; a run with no parent run is refused.",
    settings: {
      enableNodeLevelLogging: true,
      enableRunLogging: true,
      enableVariableLogging: false,
      route: {
        default: false,
        tierName: "global",
      },
    },
    trigger: callable({
      result: {
        type: "object",
        additionalProperties: false,
        required: [],
        properties: {
          ok: {
            type: "boolean",
          },
          error: {
            type: "string",
          },
        },
      },
      setup: {
        type: "object",
        additionalProperties: false,
        required: [],
        properties: {
          to: {
            type: "string",
            title: "To (one address)",
          },
          personId: {
            type: "string",
            title: "The person's user id (QA fence: only the test user 537565 is emailed)",
          },
          subject: {
            type: "string",
          },
          html: {
            type: "string",
          },
        },
      },
    }),
  },
  (t) => {
    // Only a parent run may send
    const onlyAParentRun = op("variable_by_unifyapps", "variable_by_unifyapps_create_variables", {
      testUser: `=IF(${t.personId}="537565", 1, 0)`,
      parentLen: `=LEN(${RUN.parentExecutionId})`,
    }, { disableLogging: false });
    // Condition
    if (and(
      eq(onlyAParentRun.parentLen, 0),
    )) {
      // Callable
      return {
        ok: false,
        error: "Internal step of a review-table email.",
      };
    }
    // QA fence (backend2 audit 2026-12-04): only the QA test user hk3 (537565) is ever emailed; anyone else is skipped
    if (and(
      eq(onlyAParentRun.testUser, 0),
    )) {
      // Callable
      return {
        ok: false,
        error: "QA fence: only the test user is told",
      };
    }
    // Send it from legal's Outlook mailbox
    const sendItFromLegal = op("microsoft_outlook", "microsoft_outlook_send_email", {
      toRecipients: t.to,
      emailType: "html",
      subject: t.subject,
      message: t.html,
    }, { onError: "CONTINUE", disableLogging: false });
    // Sent, or why not
    const sentOrWhyNot = op("code_by_unifyapps", "code_by_unifyapps_groovy", {
      output: {
        type: "object",
        additionalProperties: false,
        required: [],
        properties: {
          ok: {
            type: "boolean",
          },
          error: {
            type: "string",
          },
        },
      },
      input: {
        type: "object",
        additionalProperties: true,
        required: [],
        properties: {
          sent: {
            type: "object",
            additionalProperties: true,
            properties: {},
          },
        },
      },
      code: "def asMap = { Object x -> (x instanceof Map) ? (Map) x : [:] }\nMap s = asMap(binding.hasVariable('sent') ? sent : null)\nObject err = s.error ?: s.errors ?: asMap(s.outputs).error\nreturn err ? [ok: false, error: err.toString().take(300)] : [ok: true, error: '']\n",
      compile_static: false,
      captureStdOutput: false,
      parameters: {
        sent: sendItFromLegal,
      },
    }, { disableLogging: false });
    // Callable
    return {
      ok: sentOrWhyNot.result.ok,
      error: sentOrWhyNot.result.error,
    };
  },
);
