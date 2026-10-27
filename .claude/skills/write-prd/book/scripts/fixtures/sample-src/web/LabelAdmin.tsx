// Label settings. Delete removes the label from every task that has it.
export function LabelAdmin({ labels }) {
  return labels.map((l) => (
    <Row key={l.id} title={l.name}>
      <Button onClick={() => api.deleteLabel(l.id)}>Delete</Button>
    </Row>
  ));
}
