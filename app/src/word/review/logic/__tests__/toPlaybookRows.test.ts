import { describe, expect, it } from 'vitest';
import { toPlaybookRows } from '../toPlaybookRows';

const artifact = (id: string, entityId: string | undefined, artifactName?: string) => ({
  id,
  properties: { artifactName, pageInputs: { title: `${id} title`, data: { entityId } } },
});

const playbook = (id: string, name: string) => ({
  id,
  properties: { name, description: `${name} terms`, sections: [] },
});

describe('toPlaybookRows', () => {
  it('keys each row by its playbook record, not the artifact, so a clone runs its own record', () => {
    const rows = toPlaybookRows(
      [artifact('art_clone', 'pb_1', 'SaaS (copy)')],
      [playbook('pb_1', 'SaaS')],
    );

    expect(rows).toEqual([
      {
        id: 'pb_1',
        artifactId: 'art_clone',
        name: 'art_clone title',
        playbookName: 'SaaS',
        description: 'SaaS terms',
        sections: [],
      },
    ]);
  });

  // chargepoint.uat: the artifacts are granted to the reader's group, two of their records only to
  // their author, and the add-in's own list still showed all three
  it('lists a published playbook whose record the reader cannot see, with what the artifact holds', () => {
    const published = {
      id: 'art_2',
      properties: {
        artifactName: 'playbook.json',
        pageInputs: {
          title: 'MSSA Playbook',
          data: { entityId: 'pb_hidden' },
          playbook: { name: 'MSSA Playbook', rules: [] },
        },
      },
    };
    const rows = toPlaybookRows(
      [artifact('art_1', 'pb_1', 'Visible'), published, artifact('art_3', 'pb_bare')],
      [playbook('pb_1', 'Visible')],
    );

    expect(rows).toEqual([
      expect.objectContaining({ id: 'pb_1', artifactId: 'art_1', sections: [] }),
      {
        id: 'pb_hidden',
        artifactId: 'art_2',
        name: 'MSSA Playbook',
        playbookName: 'MSSA Playbook',
        rules: [],
      },
      { id: 'pb_bare', artifactId: 'art_3', name: 'art_3 title' },
    ]);
  });

  it('leaves out an artifact that points at no playbook record', () => {
    expect(toPlaybookRows([artifact('art_1', undefined, 'Orphan')], [])).toEqual([]);
  });

  it("names a row by the artifact's title, then its file name, then the playbook's own name", () => {
    const rows = toPlaybookRows(
      [
        artifact('art_1', 'pb_1'),
        {
          id: 'art_2',
          properties: { artifactName: 'two.json', pageInputs: { data: { entityId: 'pb_2' } } },
        },
        { id: 'art_3', properties: { pageInputs: { data: { entityId: 'pb_3' } } } },
      ],
      [playbook('pb_1', 'One'), playbook('pb_2', 'Two'), playbook('pb_3', 'Three')],
    );

    expect(rows.map((row) => row.name)).toEqual(['art_1 title', 'two.json', 'Three']);
  });

  it('keeps the order the artifacts arrived in, as the add-in listed them', () => {
    const rows = toPlaybookRows(
      [artifact('art_b', 'pb_b', 'B'), artifact('art_a', 'pb_a', 'A')],
      [playbook('pb_a', 'A'), playbook('pb_b', 'B')],
    );

    expect(rows.map((row) => row.id)).toEqual(['pb_b', 'pb_a']);
  });
});

describe('toPlaybookRows with flat records', () => {
  it('reads rows the way the app data layer hands them back, fields beside the id', () => {
    const rows = toPlaybookRows(
      [{ id: 'art_1', artifactName: 'playbook.json', pageInputs: { title: 'NDA', data: { entityId: 'pb_1' } } }],
      [{ id: 'pb_1', name: 'Mutual NDA', sections: [] }],
    )
    expect(rows).toEqual([
      { id: 'pb_1', artifactId: 'art_1', name: 'NDA', playbookName: 'Mutual NDA', sections: [] },
    ])
  })
})
