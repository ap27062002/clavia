// The list of projects. Archive asks once, then archives.
export function ProjectList({ projects }) {
  return (
    <List>
      <Button onClick={() => api.createProject()}>New project</Button>
      {projects.map((p) => (
        <Row key={p.id} title={p.name}>
          <Menu items={[{ label: "Archive", confirm: "Archive this project?", run: () => api.archiveProject(p.id) }]} />
        </Row>
      ))}
    </List>
  );
}
// After a lost answer (a timeout, 502 or 504), New project and Add task look again every 2 seconds for 10 seconds before the person may try again.
