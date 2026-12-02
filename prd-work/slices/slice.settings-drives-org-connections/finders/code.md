---
finder: code
slice: slice.settings-drives-org-connections
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | An app user's CONNECTION lookup and get_connection_details answer nothing for a connection someone else owns (seen for SharePoint on QA, 2026-11-17). | Whether the organization's drive connection is active must be read without them. | fe:data/organizationConnections.ts "no token and no connection id reach the browser" | answered in code: `LB \| Organization connection status` reads each on the environment's admin API and answers yes or no |
| code.2 | Cloud List Files and Copy File took a `connectionId` from the browser. | Kept, it would let a browser name any connection. | be:QA 6b0d2c6f… input `connectionId` | answered in code: ignored; the settings row's id is used |
| code.3 | The admin API's answer carries the connection's credentials. | Run logs keep variables when logging is on. | be:QA 6afb0124… description "Variable and node logging are off" | answered in code: the status automation is deployed with logging off; list and copy never call it |
| code.4 | The settings store refuses keys it does not declare. | An admin could not save `googleDrive.connectionId`. | QA object legal_intake_settings v35 | answered: three optional object fields declared on QA |
