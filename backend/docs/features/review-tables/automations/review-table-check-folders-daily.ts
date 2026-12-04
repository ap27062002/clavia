import { automation, schedule, op, TRIGGER, stop } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Check Folders Daily",
    description: "Review Tables, internal (legal-review-watched-folder.notice-changes.r.how-changes-are-noticed): once a day, checks every watched folder of every Active table (LB | Review Table Check Folders with no tableId), so a change a notice missed is still counted. Google Drive, OneDrive and Dropbox only: a SharePoint folder is checked in the browser when its table opens. Nothing enters a table by itself.",
    settings: {
      enableNodeLevelLogging: true,
      enableRunLogging: true,
      enableVariableLogging: true,
      route: {
        default: false,
        tierName: "global",
      },
    },
    trigger: schedule({
      cron: "INTERVAL",
      sequential: true,
      maxWaitTime: 60,
      interval: 24,
      runtimeType: "IN_MEMORY",
      sequentialRunTimeUnit: "MINUTES",
      frequency: "HOURS",
    }),
  },
  () => {
    // Check every watched folder (LB | Review Table Check Folders)
    op("callables", "callables_call_automation", {
      automationId: "6b11a17211d71a1b67b187d7",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: {
        tableId: "",
      },
      executeOnSameVM: false,
    }, { onError: "CONTINUE", disableLogging: false });
    // Stop
    stop();
  },
);
