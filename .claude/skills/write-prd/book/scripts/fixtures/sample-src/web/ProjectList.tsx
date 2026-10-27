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
