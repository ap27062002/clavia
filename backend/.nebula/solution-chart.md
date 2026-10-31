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
  n11["automation LB playbook.import_from_eb · 6ae1a3d90b29da15b98ab40e"]
  n12["automation Legal Intake Create Request · 6adca356a9322f77ca4a336b"]
  n13["automation Legal Intake Get Request · 6adca357a9322f77ca4a339d"]
  n14["automation Legal Intake List Requests · 6adca4087922217b4163b707"]
  n15["automation Legal Intake Update Field · 6adca4097922217b4163b717"]
  n16["automation Legal Intake Update Draft · 6adcfd7f230de622dde3affc"]
  n17["automation Legal Intake Change Deal Team · 6add009bf14ba609d4f885d9"]
  n18["automation Legal Intake Add Note · 6add009a4c0e205463f23018"]
  n19["automation Legal Intake Change Comment · 6add009cf14ba609d4f88640"]
  n20["automation Legal Intake Signing · 6addd56ffabd1f57db884308"]
  n21["automation Legal Intake Settings · 6adde3a9fabd1f57db8a6177"]
  n22["automation Legal Intake List Templates · 6add09274c0e205463f33859"]
  n23["automation Legal Intake Before Turn · 6adcef0b3eb44e40e00be9a4"]
  n24["automation Legal Intake After Turn · 6adf523fdc9159704c39f9f3"]
  n25["automation Legal Document Doc API · 6adf4d01dc9159704c386e3d"]
  n26["automation Legal Document Save Version · 6adf4d0a923f9d23880fb640"]
  n27["automation Legal Document Change · 6add049ef14ba609d4f9200e"]
  n28["automation Legal Document Add · 6add049cf14ba609d4f92000"]
  n29["automation Legal Document Compare · 6add049d4c0e205463f2d4de"]
  n30["automation Legal Document Export · 6add049f4c0e205463f2d4f5"]
  n31["automation Legal Document Approval · 6addd575fabd1f57db8843f2"]
  n32["automation Legal Intake Create Request gated · 6ae307518ca2527ac1dab5bb"]
  n33["automation Legal Intake Check Details · 6ae30f909f98372f255c3544"]
  n34["automation Legal Intake Route Request · 6ae3110f56c6807dc1e6dbdf"]
  n35["automation Legal Intake QA test records test only · 6ae34f098ca2527ac107ac01"]
  n36["automation Legal Intake Mask at completion · 6ae378a375c9f421854882ed"]
  n37["automation 6ae43df83687116aedfd403d · 6ae43df83687116aedfd403d"]
  n38["automation Legal Intake Refresh Summary · 6ae500e33687116aedcd57db"]
  n39["automation Chargepoint Legal Use Case Sending Agreement for Analysis · 6a6748003e134e549715ae8c"]
  n40["automation Chargepoint Refine With AI · 6ab4da6257877b064e8fe265"]
  n41["automation LB intake.post_activity · 6ae1a2d3ee6a624e0e15fa3d"]
  n42["automation LB intake.change_status · 6ae1a2dedd4a2e2af4580aec"]
  n43["automation LB intake.check_details · 6ae1a3c8e88be842a131fa90"]
  n44["automation LB intake.route_request · 6ae1a3f1dd4a2e2af4583dcf"]
  n45["automation LB intake.create_request · 6ae1a4eee88be842a1321ac6"]
  n46["automation LB intake.resolve_actor · 6ae1ad46c683b83e43c3378f"]
  n47["object LB Member · OBJ_lb_member"]
  n48["object LB Counterparty · OBJ_lb_counterparty"]
  n49["object LB Workspace · OBJ_lb_workspace"]
  n50["object LB Connector · OBJ_lb_connector"]
  n51["object LB Routing Rule · OBJ_lb_routing_rule"]
  n52["object LB Deal · OBJ_lb_deal"]
  n53["object LB Playbook · OBJ_lb_playbook"]
  n54["object LB Playbook Clause · OBJ_lb_playbook_clause"]
  n55["object LB Playbook Version · OBJ_lb_playbook_version"]
  n56["object LB Contract · OBJ_lb_contract"]
  n57["object LB Request Document · OBJ_lb_request_document"]
  n58["object LB Contract Review Clause · OBJ_lb_contract_review_clause"]
  n59["object LB Request Activity · OBJ_lb_request_activity"]
  n60["object LB Document Version · OBJ_lb_document_version"]
  n61["object Legal Request · legal_request"]
  n62["object Legal Intake settings · legal_intake_settings"]
  n63["object Legal Activity · legal_activity"]
  n64["object Legal Document · legal_document"]
  n65["object Legal Comment · legal_comment"]
  n66["object Legal Template · legal_template"]
  n67["object Chargepoint Document Text · chargepoint_document_text"]
  n68["object LB Request · OBJ_lb_request"]
  n69["AI agent legal_brain_word_agent · legal_brain_word_agent"]
  n70["object e_artifact_detail · e_artifact_detail"]
  n71["object e_playbook · e_playbook"]
  n72["automation n_settings.outputs.objects 0 .properties.automationIds.add_doc · n_settings.outputs.objects 0 .properties.automationIds.add_doc"]
  n73["object service_hub_case · service_hub_case"]
  n74["object e_ai_agent_conversation_state · e_ai_agent_conversation_state"]
  n75["automation 689aed17aebbc06353598193 · 689aed17aebbc06353598193"]
  n76["automation n_settings.outputs.objects 0 .properties.automationIds.doc_api · n_settings.outputs.objects 0 .properties.automationIds.doc_api"]
  n77["object service_hub_message · service_hub_message"]
  n78["automation 67a31b86addac8605df79166 · 67a31b86addac8605df79166"]
  n79["automation 66dfd76eb70dad256986b784 · 66dfd76eb70dad256986b784"]
  n1 -->|storage read| n53
  n1 -->|storage read| n56
  n1 -->|storage write| n53
  n1 -->|storage write| n54
  n1 -->|storage write| n55
  n2 -->|storage read| n53
  n2 -->|storage read| n54
  n2 -->|storage read| n55
  n2 -->|storage read| n47
  n2 -->|storage write| n55
  n2 -->|storage write| n53
  n3 -->|storage read| n53
  n3 -->|storage read| n55
  n3 -->|storage read| n54
  n3 -->|storage read| n58
  n3 -->|storage write| n54
  n3 -->|storage write| n53
  n4 -->|storage read| n53
  n4 -->|storage read| n54
  n4 -->|storage read| n55
  n4 -->|storage read| n47
  n4 -->|storage write| n53
  n4 -->|storage write| n54
  n4 -->|storage write| n55
  n5 -->|storage write| n54
  n5 -->|storage write| n53
  n6 -->|storage read| n56
  n6 -->|storage read| n53
  n6 -->|storage read| n61
  n6 -->|storage write| n56
  n7 -->|storage read| n61
  n7 -->|storage read| n47
  n7 -->|storage read| n48
  n7 -->|storage read| n56
  n7 -->|storage write| n56
  n7 -->|storage write| n61
  n7 -->|storage write| n63
  n7 -->|storage read| n64
  n7 -->|storage read| n57
  n7 -->|storage read| n60
  n7 -->|storage write| n57
  n7 -->|storage write| n60
  n7 -->|call node| n6
  n8 -->|storage read| n56
  n8 -->|storage read| n53
  n8 -->|storage read| n57
  n8 -->|storage read| n47
  n8 -->|storage read| n60
  n8 -->|storage read| n55
  n8 -->|storage read| n54
  n8 -->|storage read| n58
  n8 -->|storage write| n58
  n8 -->|storage write| n56
  n8 -->|storage read| n61
  n8 -->|storage write| n63
  n9 -->|storage read| n58
  n9 -->|storage read| n47
  n9 -->|storage write| n58
  n9 -->|storage read| n56
  n9 -->|storage write| n56
  n9 -->|storage read| n61
  n9 -->|storage write| n63
  n10 -->|storage read| n56
  n10 -->|storage read| n58
  n10 -->|storage read| n53
  n10 -->|storage read| n47
  n10 -->|storage write| n56
  n10 -->|storage read| n61
  n10 -->|storage write| n63
  n11 -->|storage read| n70
  n11 -->|storage read| n71
  n11 -->|storage read| n53
  n11 -->|storage read| n54
  n11 -->|storage read| n47
  n11 -->|storage write| n53
  n11 -->|storage write| n54
  n11 -->|storage write| n55
  n12 -->|storage read| n61
  n12 -->|storage read| n62
  n12 -->|storage read| n66
  n12 -->|storage write| n62
  n12 -->|storage write| n61
  n12 -->|storage write| n63
  n12 -->|call node| n72
  n13 -->|storage read| n61
  n13 -->|storage read| n47
  n13 -->|storage read| n64
  n13 -->|storage read| n63
  n13 -->|storage read| n65
  n13 -->|storage read| n62
  n14 -->|storage read| n62
  n14 -->|storage read| n61
  n15 -->|storage read| n61
  n15 -->|storage read| n47
  n15 -->|storage write| n61
  n15 -->|storage write| n63
  n15 -->|call node| n36
  n16 -->|storage read| n61
  n16 -->|storage write| n61
  n16 -->|storage read| n62
  n16 -->|storage write| n73
  n16 -->|storage read| n74
  n16 -->|call node| n75
  n17 -->|storage read| n61
  n17 -->|storage write| n61
  n17 -->|storage write| n63
  n18 -->|storage read| n61
  n18 -->|storage read| n47
  n18 -->|storage write| n63
  n18 -->|storage write| n61
  n19 -->|storage read| n64
  n19 -->|storage write| n65
  n19 -->|storage write| n63
  n19 -->|storage read| n65
  n20 -->|storage read| n62
  n20 -->|storage read| n61
  n20 -->|storage read| n64
  n20 -->|storage write| n61
  n20 -->|storage write| n64
  n20 -->|storage write| n63
  n20 -->|call node| n36
  n20 -->|call node| n76
  n21 -->|storage read| n62
  n21 -->|storage write| n62
  n22 -->|storage read| n66
  n23 -->|storage read| n73
  n23 -->|storage read| n61
  n23 -->|storage read| n77
  n23 -->|storage read| n64
  n23 -->|storage read| n63
  n23 -->|storage read| n65
  n23 -->|call node| n78
  n23 -->|storage read| n62
  n24 -->|storage read| n73
  n24 -->|storage read| n61
  n24 -->|storage read| n64
  n24 -->|storage read| n70
  n24 -->|storage write| n64
  n24 -->|storage write| n63
  n26 -->|storage read| n62
  n26 -->|storage read| n64
  n26 -->|call node| n76
  n26 -->|storage write| n64
  n26 -->|storage write| n63
  n26 -->|storage read| n74
  n26 -->|call node| n75
  n27 -->|storage read| n64
  n27 -->|storage write| n64
  n27 -->|storage write| n63
  n28 -->|storage read| n62
  n28 -->|storage read| n64
  n28 -->|storage read| n66
  n28 -->|storage read| n61
  n28 -->|call node| n76
  n28 -->|storage write| n64
  n28 -->|storage write| n63
  n29 -->|storage read| n62
  n29 -->|storage read| n64
  n29 -->|call node| n76
  n29 -->|storage write| n64
  n29 -->|storage write| n63
  n30 -->|storage read| n62
  n30 -->|storage read| n64
  n30 -->|call node| n76
  n31 -->|storage read| n64
  n31 -->|storage read| n61
  n31 -->|storage write| n64
  n31 -->|storage write| n63
  n32 -->|storage read| n47
  n32 -->|storage read| n61
  n32 -->|storage read| n63
  n32 -->|storage read| n64
  n32 -->|call node| n12
  n32 -->|call node| n34
  n32 -->|storage write| n63
  n32 -->|storage write| n61
  n32 -->|storage write| n64
  n32 -->|storage write| n62
  n33 -->|storage read| n61
  n33 -->|storage read| n47
  n33 -->|storage read| n62
  n33 -->|storage read| n64
  n33 -->|storage write| n61
  n34 -->|storage read| n61
  n34 -->|storage read| n47
  n34 -->|storage read| n62
  n34 -->|storage read| n51
  n34 -->|storage write| n61
  n34 -->|storage write| n63
  n35 -->|storage write| n61
  n35 -->|storage read| n61
  n35 -->|storage write| n63
  n35 -->|storage write| n64
  n36 -->|storage read| n61
  n36 -->|storage write| n61
  n36 -->|storage read| n63
  n36 -->|storage write| n63
  n38 -->|storage read| n61
  n38 -->|storage read| n47
  n38 -->|storage read| n62
  n38 -->|storage read| n63
  n38 -->|storage write| n61
  n38 -->|storage read| n64
  n38 -->|storage read| n65
  n38 -->|call node| n79
  n39 -->|storage read| n67
  n39 -->|storage read| n70
  n39 -->|call node| n79
  n39 -->|storage read| n71
  n40 -->|storage read| n71
  n40 -->|call node| n79
  n41 -->|call node| n46
  n41 -->|storage read| n68
  n41 -->|storage read| n59
  n41 -->|storage write| n59
  n41 -->|storage write| n68
  n42 -->|call node| n46
  n42 -->|storage read| n68
  n42 -->|storage read| n59
  n42 -->|storage write| n68
  n42 -->|storage write| n59
  n43 -->|storage read| n68
  n43 -->|storage read| n49
  n43 -->|storage read| n57
  n43 -->|storage read| n52
  n43 -->|storage write| n68
  n44 -->|storage read| n68
  n44 -->|call node| n46
  n44 -->|storage read| n51
  n44 -->|storage read| n47
  n44 -->|storage read| n59
  n44 -->|storage read| n52
  n44 -->|storage write| n68
  n44 -->|storage write| n59
  n45 -->|call node| n46
  n45 -->|storage read| n68
  n45 -->|storage write| n68
  n45 -->|storage write| n57
  n45 -->|storage write| n60
  n45 -->|storage write| n59
  n45 -->|call node| n43
  n45 -->|call node| n44
  n46 -->|storage read| n47
  n46 -->|storage read| n68
```
