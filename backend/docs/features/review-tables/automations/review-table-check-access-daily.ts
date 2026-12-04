import { automation, schedule, op, stop } from "@ua/automations";

export default automation(
  {
    name: "LB | Review Table Check Access Daily",
    description: "Review Tables, internal (LB-1959 PM answer, legal-review-row.assign.r.an-assignee-who-loses-the-table): once a day, takes back the rows of every assignee who no longer works rows on their table (off the Legal side, or not the owner, a Legal Admin, Edit or Review), through LB | Review Table Check Access over every Active table. A Legal Admin taken off the share list keeps their rows.",
    settings: { enableNodeLevelLogging: true, enableRunLogging: true, enableVariableLogging: true, route: { default: false, tierName: "global" } },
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
    // Take back the rows of everyone who lost their table (LB | Review Table Check Access)
    op("callables", "callables_call_automation", {
      automationId: "6b11c70852d0f03f2908d731",
      inheritParentRuntimeConnections: false,
      synchronous: true,
      version: "-1",
      parameters: { tableId: "", dryRun: false },
      executeOnSameVM: false,
    }, { onError: "CONTINUE" });
    stop();
  },
);
