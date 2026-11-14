#!/usr/bin/env python3
"""Word tags of people off the deal team are listed for legal, offline.

Runs `n_parse`, `n_w4ypr` and the legal-roles loop step `n_x1hsa` of `Legal Document | Word Comments` as deployed
(automation 6ae5dd923687116aedc93336, v35, deployment 25, PR #612 step 3), and the deployed non-legal strips of `Legal Intake | List Comments (gated)` (6ae7293f2d67f044dba616d4,
n_n1s46) and `Legal Intake | Get Request` (6adca357a9322f77ca4a339d, n_assemble), with the helpers of
test_word_comments_people.py.

    python3 backend/tests/word-comments-people/test_word_tags_deal_team.py

Rule ids: legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them,
legal-comment.sync-comment.r.only-legal-reads-who-a-word-tag-left-off-the-deal-team,
legal-comment.sync-comment.r.a-word-mention-keeps-the-words-word-shows.
"""
import json
import os
import subprocess
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import test_word_comments_people as base  # noqa: E402
from test_word_comments_people import HERE, ROOT, REQUEST, build, docx, parse, thread  # noqa: E402

# the Word Comments steps under test are the deployed v35's (test_word_comments_people.py reads the same export)
DRAFT = base.EXPORT

GATED = os.path.join(ROOT, 'backend/entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_5.json')
GET_REQUEST = os.path.join(ROOT, 'backend/docs/automations/exports/6adca357a9322f77ca4a339d_9.UAT.json')


class Reader(unittest.TestCase):
    def test_a_mention_keeps_the_words_word_shows(self):
        data = docx([('1', 'Vinay Khatri', 'Please check,', [('rId1', '@Tom Hale')]),
                     ('2', 'Priya Nair', 'Agreed @Riya', [])], links={'rId1': 'mailto:tom.hale@acme.com'})
        t1, t2 = parse(data)['threads']
        self.assertEqual(t1['mentions'], [{'email': 'tom.hale@acme.com', 'name': 'Tom Hale', 'said': '@Tom Hale'}])
        self.assertEqual(t2['mentions'], [{'email': '', 'name': 'Riya', 'said': '@Riya'}])


def created(ms, **kw):
    return build([thread('Priya Nair', mentions=ms)], **kw)['creates'][0]


class NewThread(unittest.TestCase):
    def test_a_tag_off_the_deal_team_is_listed(self):
        # Tom Grey is an app user, not the submitter, the assignee or a stakeholder of rq1
        c = created([{'email': 'tom.grey@acme.com', 'name': 'Tom Grey', 'said': '@Tom Grey'}])
        self.assertEqual(c['mentions'], [{'userId': '103', 'name': 'Tom Grey', 'said': '@Tom Grey'}])
        self.assertEqual(c['word']['mentionsOutside'], [{'userId': '103', 'name': 'Tom Grey'}])

    def test_deal_team_tags_are_not_listed(self):
        # Riya the submitter, Tom Hale a stakeholder, Vinay the assignee
        c = created([{'email': '', 'name': 'Riya', 'said': '@Riya'}, {'email': '', 'name': 'Tom Hale'},
                     {'email': 'vinay@acme.com', 'name': 'Vinay Khatri'}])
        self.assertEqual([m['userId'] for m in c['mentions']], ['200', '201', '100'])
        self.assertNotIn('mentionsOutside', c['word'])

    def test_a_stakeholder_saved_by_email_only_is_on_the_team(self):
        req = {'id': 'rq1', 'properties': {'submitter': {'userId': '200', 'name': 'Riya Sen'},
                                           'dealTeam': [{'email': 'Tom.Grey@acme.com', 'name': 'Tom Grey'}]}}
        c = created([{'email': 'tom.grey@acme.com', 'name': 'Tom Grey'}], requests=[req])
        self.assertEqual(c['mentions'], [{'userId': '103', 'name': 'Tom Grey'}])
        self.assertNotIn('mentionsOutside', c['word'])

    def test_one_listed_and_one_not(self):
        c = created([{'email': '', 'name': 'Tom Grey'}, {'email': '', 'name': 'Riya'}])
        self.assertEqual(c['word']['mentionsOutside'], [{'userId': '103', 'name': 'Tom Grey'}])

    def test_a_tag_that_matched_nobody_is_not_listed(self):
        c = created([{'email': '', 'name': 'Sam Patel'}])
        self.assertEqual(c['mentions'], [])
        self.assertNotIn('mentionsOutside', c['word'])


LEGAL_ROLE, ADMIN_ROLE, ADMIN_ROLE_2 = '6ae6e7c2bb03e47586493e1f', '66f6619ee1b7374cd11869e1', '69d62dc61f85b1915f7de6fd'
LEGAL_TEAM = '6ae6e719bb03e47586493e1c'


def is_legal(uid, roles, ids='', legal_access=None):
    """n_x1hsa, one turn of the loop over the people the name search found: their roles in, the legal ids so far out."""
    return base.groovy('n_x1hsa', {'ids': ids, 'uid': uid, 'roles': roles, 'legalAccess': legal_access or {}})


def build_legal(threads, legal_ids, existing=None, users=base.USERS):
    return base.groovy('n_w4ypr', {'threads': threads, 'existing': existing or [], 'found': [], 'people': {'objects': list(users)},
                                   'requests': [REQUEST], 'pick': base.PICK, 'readError': '', 'live': 'false', 'doc': {},
                                   'userId': '100', 'userName': 'Vinay Khatri', 'legalIds': legal_ids})


class WhoIsLegal(unittest.TestCase):
    """Legal means what the gated comments read means: the person holds the Legal role or an Admin role in the app
    (fetch_users_roles), with Settings legalAccess.legalRoleIds in place of those ids when it names any. A team is not a role."""

    def test_role_only_is_legal(self):
        self.assertEqual(is_legal('103', {'userRoles': [LEGAL_ROLE]})['ids'], '103')
        self.assertEqual(is_legal('103', {'userRoles': [ADMIN_ROLE_2]})['ids'], '103')

    def test_team_only_is_not_legal(self):
        # on the Legal team with no Legal or Admin role: the gated read does not count them, so neither does this
        r = is_legal('103', {'userRoles': ['6ae6e7c19bb47a32e2e9219a'], 'userGroups': [LEGAL_TEAM]})
        self.assertEqual(r['ids'], '')
        self.assertFalse(r['legal'])

    def test_team_and_role_is_legal(self):
        self.assertEqual(is_legal('103', {'userRoles': [LEGAL_ROLE], 'userGroups': [LEGAL_TEAM]})['ids'], '103')

    def test_a_failed_read_is_not_legal(self):
        self.assertEqual(is_legal('103', {})['ids'], '')
        self.assertEqual(is_legal('103', None)['ids'], '')

    def test_roles_given_as_text_count(self):
        # in the platform's Groovy userRoles is not always a List
        self.assertEqual(is_legal('103', {'userRoles': '[%s]' % ADMIN_ROLE})['ids'], '103')

    def test_settings_name_the_legal_roles(self):
        la = {'legalRoleIds': ['r-custom']}
        self.assertEqual(is_legal('103', {'userRoles': ['r-custom']}, legal_access=la)['ids'], '103')
        self.assertEqual(is_legal('103', {'userRoles': [LEGAL_ROLE]}, legal_access=la)['ids'], '')

    def test_the_list_grows_once_per_person(self):
        self.assertEqual(is_legal('103', {'userRoles': [LEGAL_ROLE]}, ids='101')['ids'], '101,103')
        self.assertEqual(is_legal('103', {'userRoles': [LEGAL_ROLE]}, ids='101,103')['ids'], '101,103')
        self.assertEqual(is_legal('103.0', {'userRoles': [LEGAL_ROLE]})['ids'], '103')


class TagsOfLawyers(unittest.TestCase):
    """Until the PM answers whether tags of other lawyers count (q.legal-comment-word-tag-other-lawyers-count),
    a legal person is not listed: legal already reads every thread (LIST_TAGS_OF_LEGAL = false)."""

    def test_a_lawyer_off_the_deal_team_is_not_listed(self):
        c = build_legal([thread('Priya Nair', mentions=[{'email': 'tom.grey@acme.com', 'name': 'Tom Grey'}])], '101,103')['creates'][0]
        self.assertEqual(c['mentions'], [{'userId': '103', 'name': 'Tom Grey'}])
        self.assertNotIn('mentionsOutside', c['word'])

    def test_someone_not_legal_is_still_listed(self):
        c = build_legal([thread('Priya Nair', mentions=[{'email': '', 'name': 'Tom Grey'}])], '101')['creates'][0]
        self.assertEqual(c['word']['mentionsOutside'], [{'userId': '103', 'name': 'Tom Grey'}])

    def test_no_legal_list_lists_everyone_off_the_team(self):
        c = build_legal([thread('Priya Nair', mentions=[{'email': '', 'name': 'Tom Grey'}])], '')['creates'][0]
        self.assertEqual(c['word']['mentionsOutside'], [{'userId': '103', 'name': 'Tom Grey'}])

    def test_a_lawyer_already_listed_is_taken_off(self):
        r = build_legal([thread('Vinay Khatri', match='c1')], '103',
                        existing=[stored([{'userId': '103', 'name': 'Tom Grey'}], [{'userId': '103', 'name': 'Tom Grey'}])])
        self.assertNotIn('mentionsOutside', word_update(r))

    def test_the_switch_is_one_named_constant(self):
        code = base.NODES['n_w4ypr']['inputs']['code']
        self.assertIn('boolean LIST_TAGS_OF_LEGAL = false', code)
        saved = base.NODES['n_w4ypr']
        base.NODES['n_w4ypr'] = dict(saved, inputs=dict(saved['inputs'], code=code.replace(
            'boolean LIST_TAGS_OF_LEGAL = false', 'boolean LIST_TAGS_OF_LEGAL = true')))
        try:
            c = build_legal([thread('Priya Nair', mentions=[{'email': '', 'name': 'Tom Grey'}])], '103')['creates'][0]
        finally:
            base.NODES['n_w4ypr'] = saved
        self.assertEqual(c['word']['mentionsOutside'], [{'userId': '103', 'name': 'Tom Grey'}])


class Wiring(unittest.TestCase):
    """The roles of each person the name search found are read in a loop before n_w4ypr, into one variable."""

    def setUp(self):
        with open(DRAFT) as f:
            self.e = json.load(f)['entity']
        self.n = {n['id']: n for n in self.e['nodes']}
        self.edges = {(x['fromNodeId'], x['toNodeId'], x['type'], x.get('name')) for x in self.e['edges']}

    def test_the_loop_sits_between_the_search_and_the_threads(self):
        for edge in [('n_g67ih', 'n_qiqo2', 'next', None), ('n_qiqo2', 'n_0errk', 'next', None), ('n_0errk', 'n_w580h', 'next', None),
                     ('n_w580h', 'n_jg50x', 'loop', None), ('n_jg50x', 'n_x1hsa', 'next', None),
                     ('n_x1hsa', 'n_4fdyi', 'next', None), ('n_4fdyi', 'n_w580h', 'next', 'loopback'),
                     ('n_w580h', 'n_w4ypr', 'next', None)]:
            self.assertIn(edge, self.edges)
        self.assertNotIn(('n_g67ih', 'n_w4ypr', 'next', None), self.edges)

    def test_each_step_reads_what_it_should(self):
        # the lookup answers a Hits object, so n_qiqo2 turns it into a list first (a loop over response.objects ran 0 times)
        self.assertEqual(self.n['n_w580h']['inputs']['listSource'], '{{ n_qiqo2.outputs.result.users }}')
        self.assertEqual(self.n['n_jg50x']['inputs']['user'], '{{ n_w580h.outputs.item.id }}')
        self.assertEqual(self.n['n_jg50x']['options']['stepError'], 'CONTINUE')
        self.assertEqual(self.n['n_w4ypr']['inputs']['parameters']['legalIds'], '{{ n_0errk.outputs.legalIds }}')
        self.assertIn('legalIds', self.n['n_w4ypr']['inputs']['input']['properties'])
        body = 'n_w580h@' + self.n['n_w580h']['groupId'] + '@l'
        for i in ('n_jg50x', 'n_x1hsa', 'n_4fdyi'):
            self.assertEqual(self.n[i]['groupId'], body)


def stored(mentions, outside=None):
    w = {'key': 'k1', 'versions': [1], 'seen': {'resolved': False}}
    if outside is not None:
        w['mentionsOutside'] = outside
    return {'id': 'c1', 'properties': {'requestId': 'rq1', 'documentId': 'doc1', 'version': 1, 'status': 'open',
                                       'author': {'userId': '100', 'name': 'Vinay Khatri'}, 'mentions': mentions,
                                       'replies': [], 'word': w}}


def word_update(r):
    for x in r['updates']:
        for u in x['updates']:
            if u['fieldName'] == 'properties.word':
                return u['setValue']
    return None


class StoredThread(unittest.TestCase):
    def test_someone_added_since_is_taken_off_the_list(self):
        req = {'id': 'rq1', 'properties': dict(REQUEST['properties'],
                                               dealTeam=REQUEST['properties']['dealTeam'] + [{'userId': '103', 'name': 'Tom Grey'}])}
        r = build([thread('Vinay Khatri', match='c1')],
                  existing=[stored([{'userId': '103', 'name': 'Tom Grey'}], [{'userId': '103', 'name': 'Tom Grey'}])],
                  requests=[req])
        w = word_update(r)
        self.assertIsNotNone(w)
        self.assertNotIn('mentionsOutside', w)
        self.assertEqual(w['key'], 'k1')

    def test_a_thread_stored_before_gets_its_list(self):
        r = build([thread('Vinay Khatri', match='c1')], existing=[stored([{'userId': '103', 'name': 'Tom Grey'}])])
        self.assertEqual(word_update(r)['mentionsOutside'], [{'userId': '103', 'name': 'Tom Grey'}])

    def test_nothing_changed_writes_nothing(self):
        r = build([thread('Vinay Khatri', match='c1')],
                  existing=[stored([{'userId': '103', 'name': 'Tom Grey'}], [{'userId': '103', 'name': 'Tom Grey'}])])
        self.assertEqual(r['updates'], [])
        r = build([thread('Vinay Khatri', match='c1')], existing=[stored([{'userId': '201', 'name': 'Tom Hale'}])])
        self.assertEqual(r['updates'], [])


def run_node(export, node_id, bindings):
    with open(export) as f:
        node = {n['id']: n for n in json.load(f)['entity']['nodes']}[node_id]
    with tempfile.TemporaryDirectory() as d:
        code, args = os.path.join(d, 'step.groovy'), os.path.join(d, 'args.json')
        with open(code, 'w') as f:
            f.write(node['inputs']['code'])
        with open(args, 'w') as f:
            json.dump(bindings, f)
        r = subprocess.run(['groovy', os.path.join(HERE, 'run_step.groovy'), code, args], capture_output=True, text=True,
                           timeout=120)
        if r.returncode:
            raise AssertionError(r.stderr[-2000:])
        return json.loads(r.stdout.strip().splitlines()[-1])


def shape(rows):
    return run_node(GATED, 'n_n1s46', {'fetched': {'objects': rows, 'total': len(rows), 'hasMore': False},
                                       'gone': {'objects': []}})


class GetRequest(unittest.TestCase):
    # Legal Intake | Get Request (6adca357a9322f77ca4a339d), n_assemble, with includeComments
    def assemble(self, legal, me):
        row = stored([{'userId': '103', 'name': 'Tom Grey'}, {'userId': '200', 'name': 'Riya Sen'}],
                     [{'userId': '103', 'name': 'Tom Grey'}])
        return run_node(GET_REQUEST, 'n_assemble', {
            'record': {'id': 'rq1', 'properties': {'dealTeam': []}}, 'params': {'includeComments': True},
            'comments': [row], 'documents': [{'id': 'doc1', 'properties': {}}], 'activity': [],
            'userId': me, 'isLegal': 'true' if legal else 'false'})['comments']

    def test_a_reader_outside_legal_never_gets_the_list(self):
        c = self.assemble(False, '200')[0]
        self.assertNotIn('mentionsOutside', c['word'])
        self.assertEqual(c['word']['key'], 'k1')

    def test_legal_gets_it(self):
        self.assertEqual(self.assemble(True, '100')[0]['word']['mentionsOutside'], [{'userId': '103', 'name': 'Tom Grey'}])


class GatedRead(unittest.TestCase):
    def test_a_reader_outside_legal_never_gets_the_list(self):
        row = stored([{'userId': '103', 'name': 'Tom Grey'}], [{'userId': '103', 'name': 'Tom Grey'}])
        row['properties']['portalToken'] = 'secret'
        out = shape([row])['rows'][0]
        self.assertNotIn('mentionsOutside', out['word'])
        self.assertNotIn('portalToken', out)
        self.assertEqual(out['word']['key'], 'k1')
        self.assertEqual(out['mentions'], [{'userId': '103', 'name': 'Tom Grey'}])

    def test_a_thread_with_no_word_part_is_untouched(self):
        row = {'id': 'c2', 'properties': {'requestId': 'rq1', 'text': 'hi', 'mentions': []}}
        self.assertEqual(shape([row])['rows'][0], {'id': 'c2', 'requestId': 'rq1', 'text': 'hi', 'mentions': []})


if __name__ == '__main__':
    unittest.main(verbosity=2)
