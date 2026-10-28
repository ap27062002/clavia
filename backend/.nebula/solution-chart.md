Tenant orbit.uat.unifyapps.com · solution "Legal Brain" (e_6ad809ea14919005cd488483)

```mermaid
flowchart LR
  n1["automation LB playbook.archive · 6ae182ccf0959a6e5a711f6f"]
  n2["automation LB playbook.publish · 6ae185a10b29da15b96fce87"]
  n3["automation LB playbook.restore_version · 6ae185a8dd4a2e2af451e16b"]
  n4["automation LB playbook.duplicate · 6ae185aef0959a6e5a716110"]
  n5["automation LB playbook.on_clause_change · 6ae1882cc683b83e439326f7"]
  n6["automation LB playbook.match_contract · 6ae1a13d557e6b6abcc046bf"]
  n7["automation LB contract.open_from_request · 6ae1a1900b29da15b974fb0c"]
  n8["automation LB review.start · 6ae1a21ce88be842a131aa2f"]
  n9["automation LB review.decide_clause · 6ae1a26a0b29da15b9799184"]
  n10["automation LB review.complete · 6ae1a2b0ee6a624e0e15f782"]
  n11["automation LB intake.post_activity · 6ae1a2d3ee6a624e0e15fa3d"]
  n12["automation LB intake.change_status · 6ae1a2dedd4a2e2af4580aec"]
  n13["automation LB intake.check_details · 6ae1a3c8e88be842a131fa90"]
  n14["automation LB playbook.import_from_eb · 6ae1a3d90b29da15b98ab40e"]
  n15["automation LB intake.route_request · 6ae1a3f1dd4a2e2af4583dcf"]
  n16["automation LB intake.create_request · 6ae1a4eee88be842a1321ac6"]
  n17["automation LB intake.resolve_actor · 6ae1ad46c683b83e43c3378f"]
  n18["automation Legal Intake Create Request · 6adca356a9322f77ca4a336b"]
  n19["automation Legal Intake Get Request · 6adca357a9322f77ca4a339d"]
  n20["automation Legal Intake List Requests · 6adca4087922217b4163b707"]
  n21["automation Legal Intake Update Field · 6adca4097922217b4163b717"]
  n22["automation Legal Intake Update Draft · 6adcfd7f230de622dde3affc"]
  n23["automation Legal Intake Change Deal Team · 6add009bf14ba609d4f885d9"]
  n24["automation Legal Intake Add Note · 6add009a4c0e205463f23018"]
  n25["automation Legal Intake Change Comment · 6add009cf14ba609d4f88640"]
  n26["automation Legal Intake Signing · 6addd56ffabd1f57db884308"]
  n27["automation Legal Intake Settings · 6adde3a9fabd1f57db8a6177"]
  n28["automation Legal Intake List Templates · 6add09274c0e205463f33859"]
  n29["automation Legal Intake Before Turn · 6adcef0b3eb44e40e00be9a4"]
  n30["automation Legal Intake After Turn · 6adf523fdc9159704c39f9f3"]
  n31["automation Legal Document Doc API · 6adf4d01dc9159704c386e3d"]
  n32["automation Legal Document Save Version · 6adf4d0a923f9d23880fb640"]
  n33["automation Legal Document Change · 6add049ef14ba609d4f9200e"]
  n34["automation Legal Document Add · 6add049cf14ba609d4f92000"]
  n35["automation Legal Document Compare · 6add049d4c0e205463f2d4de"]
  n36["automation Legal Document Export · 6add049f4c0e205463f2d4f5"]
  n37["automation Legal Document Approval · 6addd575fabd1f57db8843f2"]
  n38["object LB Member · OBJ_lb_member"]
  n39["object LB Counterparty · OBJ_lb_counterparty"]
  n40["object LB Workspace · OBJ_lb_workspace"]
  n41["object LB Connector · OBJ_lb_connector"]
  n42["object LB Routing Rule · OBJ_lb_routing_rule"]
  n43["object LB Deal · OBJ_lb_deal"]
  n44["object LB Playbook · OBJ_lb_playbook"]
  n45["object LB Playbook Clause · OBJ_lb_playbook_clause"]
  n46["object LB Request · OBJ_lb_request"]
  n47["object LB Playbook Version · OBJ_lb_playbook_version"]
  n48["object LB Contract · OBJ_lb_contract"]
  n49["object LB Request Document · OBJ_lb_request_document"]
  n50["object LB Contract Review Clause · OBJ_lb_contract_review_clause"]
  n51["object LB Request Activity · OBJ_lb_request_activity"]
  n52["object LB Document Version · OBJ_lb_document_version"]
  n53["object Legal Request · legal_request"]
  n54["object Legal Intake settings · legal_intake_settings"]
  n55["object Legal Activity · legal_activity"]
  n56["object Legal Document · legal_document"]
  n57["object Legal Comment · legal_comment"]
  n58["object Legal Template · legal_template"]
  n59["object e_artifact_detail · e_artifact_detail"]
  n60["object e_playbook · e_playbook"]
  n61["automation n_settings.outputs.objects 0 .properties.automationIds.add_doc · n_settings.outputs.objects 0 .properties.automationIds.add_doc"]
  n62["object service_hub_case · service_hub_case"]
  n63["object e_ai_agent_conversation_state · e_ai_agent_conversation_state"]
  n64["automation 689aed17aebbc06353598193 · 689aed17aebbc06353598193"]
  n65["automation n_settings.outputs.objects 0 .properties.automationIds.doc_api · n_settings.outputs.objects 0 .properties.automationIds.doc_api"]
  n66["object service_hub_message · service_hub_message"]
  n67["automation 67a31b86addac8605df79166 · 67a31b86addac8605df79166"]
  n1 -->|storage read| n44
  n1 -->|storage read| n48
  n1 -->|storage write| n44
  n1 -->|storage write| n45
  n1 -->|storage write| n47
  n2 -->|storage read| n44
  n2 -->|storage read| n45
  n2 -->|storage read| n47
  n2 -->|storage read| n38
  n2 -->|storage write| n47
  n2 -->|storage write| n44
  n3 -->|storage read| n44
  n3 -->|storage read| n47
  n3 -->|storage read| n45
  n3 -->|storage read| n50
  n3 -->|storage write| n45
  n3 -->|storage write| n44
  n4 -->|storage read| n44
  n4 -->|storage read| n45
  n4 -->|storage read| n47
  n4 -->|storage read| n38
  n4 -->|storage write| n44
  n4 -->|storage write| n45
  n4 -->|storage write| n47
  n5 -->|storage write| n45
  n5 -->|storage write| n44
  n6 -->|storage read| n48
  n6 -->|storage read| n44
  n6 -->|storage read| n53
  n6 -->|storage write| n48
  n7 -->|storage read| n53
  n7 -->|storage read| n38
  n7 -->|storage read| n39
  n7 -->|storage read| n48
  n7 -->|storage write| n48
  n7 -->|storage write| n53
  n7 -->|storage write| n55
  n7 -->|storage read| n56
  n7 -->|storage read| n49
  n7 -->|storage read| n52
  n7 -->|storage write| n49
  n7 -->|storage write| n52
  n7 -->|call node| n6
  n8 -->|storage read| n48
  n8 -->|storage read| n44
  n8 -->|storage read| n49
  n8 -->|storage read| n38
  n8 -->|storage read| n52
  n8 -->|storage read| n47
  n8 -->|storage read| n45
  n8 -->|storage read| n50
  n8 -->|storage write| n50
  n8 -->|storage write| n48
  n8 -->|storage read| n53
  n8 -->|storage write| n55
  n9 -->|storage read| n50
  n9 -->|storage read| n38
  n9 -->|storage write| n50
  n9 -->|storage read| n48
  n9 -->|storage write| n48
  n9 -->|storage read| n53
  n9 -->|storage write| n55
  n10 -->|storage read| n48
  n10 -->|storage read| n50
  n10 -->|storage read| n44
  n10 -->|storage read| n38
  n10 -->|storage write| n48
  n10 -->|storage read| n53
  n10 -->|storage write| n55
  n11 -->|call node| n17
  n11 -->|storage read| n46
  n11 -->|storage read| n51
  n11 -->|storage write| n51
  n11 -->|storage write| n46
  n12 -->|call node| n17
  n12 -->|storage read| n46
  n12 -->|storage read| n51
  n12 -->|storage write| n46
  n12 -->|storage write| n51
  n13 -->|storage read| n46
  n13 -->|storage read| n40
  n13 -->|storage read| n49
  n13 -->|storage read| n43
  n13 -->|storage write| n46
  n14 -->|storage read| n59
  n14 -->|storage read| n60
  n14 -->|storage read| n44
  n14 -->|storage read| n45
  n14 -->|storage read| n38
  n14 -->|storage write| n44
  n14 -->|storage write| n45
  n14 -->|storage write| n47
  n15 -->|storage read| n46
  n15 -->|call node| n17
  n15 -->|storage read| n42
  n15 -->|storage read| n38
  n15 -->|storage read| n51
  n15 -->|storage read| n43
  n15 -->|storage write| n46
  n15 -->|storage write| n51
  n16 -->|call node| n17
  n16 -->|storage read| n46
  n16 -->|storage write| n46
  n16 -->|storage write| n49
  n16 -->|storage write| n52
  n16 -->|storage write| n51
  n16 -->|call node| n13
  n16 -->|call node| n15
  n17 -->|storage read| n38
  n17 -->|storage read| n46
  n18 -->|storage read| n53
  n18 -->|storage read| n54
  n18 -->|storage read| n58
  n18 -->|storage write| n54
  n18 -->|storage write| n53
  n18 -->|storage write| n55
  n18 -->|call node| n61
  n19 -->|storage read| n53
  n19 -->|storage read| n56
  n19 -->|storage read| n55
  n19 -->|storage read| n57
  n20 -->|storage read| n54
  n20 -->|storage read| n53
  n21 -->|storage read| n53
  n21 -->|storage write| n53
  n21 -->|storage write| n55
  n22 -->|storage read| n53
  n22 -->|storage write| n53
  n22 -->|storage read| n54
  n22 -->|storage write| n62
  n22 -->|storage read| n63
  n22 -->|call node| n64
  n23 -->|storage read| n53
  n23 -->|storage write| n53
  n23 -->|storage write| n55
  n24 -->|storage write| n55
  n24 -->|storage write| n53
  n25 -->|storage read| n56
  n25 -->|storage write| n57
  n25 -->|storage write| n55
  n25 -->|storage read| n57
  n26 -->|storage read| n54
  n26 -->|storage read| n53
  n26 -->|storage read| n56
  n26 -->|storage write| n53
  n26 -->|storage write| n56
  n26 -->|storage write| n55
  n26 -->|call node| n65
  n27 -->|storage read| n54
  n27 -->|storage write| n54
  n28 -->|storage read| n58
  n29 -->|storage read| n62
  n29 -->|storage read| n53
  n29 -->|storage read| n66
  n29 -->|storage read| n56
  n29 -->|storage read| n55
  n29 -->|storage read| n57
  n29 -->|call node| n67
  n29 -->|storage read| n54
  n30 -->|storage read| n62
  n30 -->|storage read| n53
  n30 -->|storage read| n56
  n30 -->|storage read| n59
  n30 -->|storage write| n56
  n30 -->|storage write| n55
  n32 -->|storage read| n54
  n32 -->|storage read| n56
  n32 -->|call node| n65
  n32 -->|storage write| n56
  n32 -->|storage write| n55
  n32 -->|storage read| n63
  n32 -->|call node| n64
  n33 -->|storage read| n56
  n33 -->|storage write| n56
  n33 -->|storage write| n55
  n34 -->|storage read| n54
  n34 -->|storage read| n56
  n34 -->|storage read| n58
  n34 -->|storage read| n53
  n34 -->|call node| n65
  n34 -->|storage write| n56
  n34 -->|storage write| n55
  n35 -->|storage read| n54
  n35 -->|storage read| n56
  n35 -->|call node| n65
  n35 -->|storage write| n56
  n35 -->|storage write| n55
  n36 -->|storage read| n54
  n36 -->|storage read| n56
  n36 -->|call node| n65
  n37 -->|storage read| n56
  n37 -->|storage read| n53
  n37 -->|storage write| n56
  n37 -->|storage write| n55
```
