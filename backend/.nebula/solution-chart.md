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
  n18["object LB Member · OBJ_lb_member"]
  n19["object LB Counterparty · OBJ_lb_counterparty"]
  n20["object LB Workspace · OBJ_lb_workspace"]
  n21["object LB Connector · OBJ_lb_connector"]
  n22["object LB Routing Rule · OBJ_lb_routing_rule"]
  n23["object LB Deal · OBJ_lb_deal"]
  n24["object LB Playbook · OBJ_lb_playbook"]
  n25["object LB Playbook Clause · OBJ_lb_playbook_clause"]
  n26["object LB Request · OBJ_lb_request"]
  n27["object LB Playbook Version · OBJ_lb_playbook_version"]
  n28["object LB Contract · OBJ_lb_contract"]
  n29["object LB Request Document · OBJ_lb_request_document"]
  n30["object LB Contract Review Clause · OBJ_lb_contract_review_clause"]
  n31["object LB Request Activity · OBJ_lb_request_activity"]
  n32["object LB Document Version · OBJ_lb_document_version"]
  n33["object e_artifact_detail · e_artifact_detail"]
  n34["object e_playbook · e_playbook"]
  n1 -->|storage read| n24
  n1 -->|storage read| n28
  n1 -->|storage write| n24
  n1 -->|storage write| n25
  n1 -->|storage write| n27
  n2 -->|storage read| n24
  n2 -->|storage read| n25
  n2 -->|storage read| n27
  n2 -->|storage read| n18
  n2 -->|storage write| n27
  n2 -->|storage write| n24
  n3 -->|storage read| n24
  n3 -->|storage read| n27
  n3 -->|storage read| n25
  n3 -->|storage read| n30
  n3 -->|storage write| n25
  n3 -->|storage write| n24
  n4 -->|storage read| n24
  n4 -->|storage read| n25
  n4 -->|storage read| n27
  n4 -->|storage read| n18
  n4 -->|storage write| n24
  n4 -->|storage write| n25
  n4 -->|storage write| n27
  n5 -->|storage write| n25
  n5 -->|storage write| n24
  n6 -->|storage read| n28
  n6 -->|storage read| n24
  n6 -->|storage read| n26
  n6 -->|storage write| n28
  n7 -->|storage read| n26
  n7 -->|storage read| n28
  n7 -->|storage write| n28
  n7 -->|call node| n6
  n8 -->|storage read| n28
  n8 -->|storage read| n24
  n8 -->|storage read| n29
  n8 -->|storage read| n18
  n8 -->|storage read| n32
  n8 -->|storage read| n27
  n8 -->|storage read| n25
  n8 -->|storage read| n30
  n8 -->|storage write| n30
  n8 -->|storage write| n28
  n8 -->|storage read| n31
  n8 -->|storage write| n31
  n9 -->|storage read| n30
  n9 -->|storage read| n18
  n9 -->|storage write| n30
  n9 -->|storage read| n28
  n9 -->|storage write| n28
  n9 -->|storage read| n31
  n9 -->|storage write| n31
  n10 -->|storage read| n28
  n10 -->|storage read| n30
  n10 -->|storage read| n24
  n10 -->|storage read| n18
  n10 -->|storage write| n28
  n10 -->|storage read| n31
  n10 -->|storage write| n31
  n11 -->|call node| n17
  n11 -->|storage read| n26
  n11 -->|storage read| n31
  n11 -->|storage write| n31
  n11 -->|storage write| n26
  n12 -->|call node| n17
  n12 -->|storage read| n26
  n12 -->|storage read| n31
  n12 -->|storage write| n26
  n12 -->|storage write| n31
  n13 -->|storage read| n26
  n13 -->|storage read| n20
  n13 -->|storage read| n29
  n13 -->|storage read| n23
  n13 -->|storage write| n26
  n14 -->|storage read| n33
  n14 -->|storage read| n34
  n14 -->|storage read| n24
  n14 -->|storage read| n25
  n14 -->|storage read| n18
  n14 -->|storage write| n24
  n14 -->|storage write| n25
  n14 -->|storage write| n27
  n15 -->|storage read| n26
  n15 -->|call node| n17
  n15 -->|storage read| n22
  n15 -->|storage read| n18
  n15 -->|storage read| n31
  n15 -->|storage read| n23
  n15 -->|storage write| n26
  n15 -->|storage write| n31
  n16 -->|call node| n17
  n16 -->|storage read| n26
  n16 -->|storage write| n26
  n16 -->|storage write| n29
  n16 -->|storage write| n32
  n16 -->|storage write| n31
  n16 -->|call node| n13
  n16 -->|call node| n15
  n17 -->|storage read| n18
  n17 -->|storage read| n26
```
