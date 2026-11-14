#!/usr/bin/env python3
"""LB-506: a Word comment's author and @mentions are matched to app users, offline.

Runs the steps of `Legal Document | Word Comments` (automation 6ae5dd923687116aedc93336) straight out of its export:
the Python reader `n_parse` on .docx files made here, then the Groovy steps `n_jbqw0` (the name search terms) and
`n_w4ypr` (the threads as the request's) with `groovy`, and checks who each author and mention is.

    python3 backend/tests/word-comments-people/test_word_comments_people.py

Needs python3 with lxml, and groovy on the PATH. Rule ids: legal-comment.sync-comment.r.a-word-author-who-is-an-app-user-is-that-user,
legal-comment.sync-comment.r.a-word-mention-names-the-app-user-it-matches.
"""
import base64
import io
import json
import os
import subprocess
import sys
import tempfile
import unittest
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))
EXPORT = os.path.join(ROOT, 'backend/entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json')
with open(EXPORT) as _f:
    NODES = {n['id']: n for n in json.load(_f)['entity']['nodes']}

W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
NS = ('xmlns:w="%s" xmlns:w14="http://schemas.microsoft.com/office/word/2010/wordml" '
      'xmlns:w15="http://schemas.microsoft.com/office/word/2012/wordml" '
      'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"' % W)


def docx(comments, people=None, links=None, replies=None):
    """A small .docx. comments: [(id, author, text, mentions)] where mentions is [(rId, '@Name')] drawn as Word's
    picker draws them (a hyperlink to mailto:); people: {author: userId}; links: {rId: 'mailto:...'};
    replies: {replyId: parentId} (the reply is one of `comments`)."""
    body = ''.join('<w:p><w:commentRangeStart w:id="%s"/><w:r><w:t>Clause %s words.</w:t></w:r>'
                   '<w:commentRangeEnd w:id="%s"/></w:p>' % (c[0], c[0], c[0]) for c in comments)
    doc = '<?xml version="1.0"?><w:document %s><w:body>%s</w:body></w:document>' % (NS, body)
    cs = []
    for cid, author, text, mentions in comments:
        runs = '<w:r><w:t xml:space="preserve">%s </w:t></w:r>' % text
        runs += ''.join('<w:hyperlink r:id="%s"><w:r><w:t>%s</w:t></w:r></w:hyperlink>' % (rid, nm) for rid, nm in mentions)
        cs.append('<w:comment w:id="%s" w:author="%s" w:initials="X" w:date="2026-11-14T10:00:0%sZ">'
                  '<w:p w14:paraId="0000000%s">%s</w:p></w:comment>' % (cid, author, cid, cid, runs))
    files = {'word/document.xml': doc,
             'word/comments.xml': '<?xml version="1.0"?><w:comments %s>%s</w:comments>' % (NS, ''.join(cs))}
    if links:
        files['word/_rels/comments.xml.rels'] = (
            '<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">%s'
            '</Relationships>' % ''.join('<Relationship Id="%s" Type="http://schemas.openxmlformats.org/officeDocument/'
                                         '2006/relationships/hyperlink" Target="%s" TargetMode="External"/>' % kv
                                         for kv in links.items()))
    if people:
        files['word/people.xml'] = ('<?xml version="1.0"?><w15:people %s>%s</w15:people>' % (NS, ''.join(
            '<w15:person w15:author="%s"><w15:presenceInfo w15:providerId="AD" w15:userId="%s"/></w15:person>' % kv
            for kv in people.items())))
    if replies:
        files['word/commentsExtended.xml'] = ('<?xml version="1.0"?><w15:commentsEx %s>%s</w15:commentsEx>' % (NS, ''.join(
            '<w15:commentEx w15:paraId="0000000%s" w15:paraIdParent="0000000%s" w15:done="0"/>' % kv
            for kv in replies.items())))
    out = io.BytesIO()
    with zipfile.ZipFile(out, 'w') as z:
        for k, v in files.items():
            z.writestr(k, v)
    return out.getvalue()


def parse(data, stored=None):
    g = {'b64': base64.b64encode(data).decode(), 'quotes': [], 'stored': stored or []}
    exec(NODES['n_parse']['inputs']['code'], g)
    return g['result']


def groovy(node, bindings, rematch=False):
    with tempfile.TemporaryDirectory() as d:
        code, args = os.path.join(d, 'step.groovy'), os.path.join(d, 'args.json')
        src = NODES[node]['inputs']['code']
        if rematch:
            # the stored-thread re-match waits for a PM answer and ships off; this runs it as it would be on
            assert 'boolean REMATCH_STORED = false' in src
            src = src.replace('boolean REMATCH_STORED = false', 'boolean REMATCH_STORED = true')
        with open(code, 'w') as f:
            f.write(src)
        with open(args, 'w') as f:
            json.dump(bindings, f)
        r = subprocess.run(['groovy', os.path.join(HERE, 'run_step.groovy'), code, args], capture_output=True, text=True,
                           timeout=120)
        if r.returncode:
            raise AssertionError(r.stderr[-2000:])
        return json.loads(r.stdout.strip().splitlines()[-1])


PICK = {'requestId': 'rq1', 'documentId': 'doc1', 'n': 1, 'name': 'NDA.docx'}
REQUEST = {'id': 'rq1', 'properties': {'submitter': {'userId': '200', 'name': 'Riya Sen', 'email': 'riya@acme.com'},
                                       'dealTeam': [{'userId': '201', 'name': 'Tom Hale'}],
                                       'assignee': '100', 'assigneeName': 'Vinay Khatri'}}
# platform users as the name search returns them: no contactDetails.email, the email is the username
USERS = [{'id': '100', 'name': 'Vinay Khatri', 'username': 'vinay@acme.com', 'contactDetails': {}},
         {'id': '101', 'name': 'Sam Patel', 'username': 'sam.p@acme.com'},
         {'id': '102', 'name': 'Sam Patel', 'username': 'sam.patel@acme.com'},
         {'id': '103', 'name': 'Tom Grey', 'username': 'tom.grey@acme.com'},
         {'id': '104', 'name': 'Gone User', 'username': 'gone@acme.com', 'deleted': True}]


def build(threads, existing=None, users=USERS, requests=(REQUEST,), live=False, rematch=False):
    return groovy('n_w4ypr', {'threads': threads, 'existing': existing or [], 'found': [], 'people': {'objects': list(users)},
                              'requests': list(requests), 'pick': PICK, 'readError': '', 'live': str(live).lower(),
                              'doc': {}, 'userId': '100', 'userName': 'Vinay Khatri'}, rematch=rematch)


class Reader(unittest.TestCase):
    def test_author_email_from_people_xml_and_mentions(self):
        data = docx([('1', 'Vinay Khatri', 'Please check,', [('rId1', '@Tom Hale')]),
                     ('2', 'Priya Nair (Customer Counsel)', 'Agreed @Riya', [])],
                    people={'Vinay Khatri': 'S::Vinay@Acme.com::8f1c'}, links={'rId1': 'mailto:tom.hale@acme.com'})
        r = parse(data)
        self.assertEqual(r['error'], '')
        t1, t2 = r['threads']
        self.assertEqual(t1['email'], 'vinay@acme.com')
        self.assertEqual(t1['mentions'], [{'email': 'tom.hale@acme.com', 'name': 'Tom Hale', 'said': '@Tom Hale'}])  # v35 keeps Word's words, said
        self.assertEqual(t2['email'], '')
        self.assertEqual(t2['mentions'], [{'email': '', 'name': 'Riya', 'said': '@Riya'}])


class SearchTerms(unittest.TestCase):
    def test_terms_are_names_and_emails_for_a_name_search(self):
        r = groovy('n_jbqw0', {'threads': [{'author': 'Vinay  Khatri', 'email': 'vinay.k@acme.com',
                                            'mentions': [{'email': '', 'name': '@Tom Hale'}],
                                            'replies': [{'author': 'Sam Patel', 'email': ''}]}]})
        self.assertTrue(r['any'])
        # 20 fixed slots for the deployed 20-leaf lcName CONTAINS search; the unused ones match nobody
        self.assertEqual(len(r['terms']), 20)
        vals = sorted(v for v in r['terms'] if v != '__nobody_match__')
        self.assertEqual(vals, ['sam patel', 'tom hale', 'vinay', 'vinay khatri', 'vinay.k@acme.com'])
        leaves = NODES['n_g67ih']['inputs']['filter']['filters']
        self.assertEqual(len(leaves), 20)
        self.assertTrue(all(f['property'] == 'lcName' and f['filter']['operator'] == 'CONTAINS' for f in leaves))

    def test_no_people_searches_for_nobody(self):
        r = groovy('n_jbqw0', {'threads': []})
        self.assertFalse(r['any'])
        self.assertEqual(set(r['terms']), {'__nobody_match__'})


def thread(author, email='', mentions=(), replies=(), text='words', key='k1', match=''):
    return {'wordId': '1', 'author': author, 'email': email, 'text': text, 'quote': 'Clause 1 words.', 'date': 1,
            'resolved': False, 'mentions': list(mentions), 'replies': list(replies), 'key': key, 'match': match}


class Authors(unittest.TestCase):
    def author(self, t, **kw):
        return build([t], **kw)['creates'][0]['author']

    def test_email_matches_one_user_by_username(self):
        self.assertEqual(self.author(thread('V K', 'VINAY@acme.com')),
                         {'userId': '100', 'name': 'Vinay Khatri', 'email': 'vinay@acme.com'})

    def test_exact_unique_full_name(self):
        self.assertEqual(self.author(thread(' vinay   KHATRI '))['userId'], '100')

    def test_shared_full_name_stays_external(self):
        self.assertEqual(self.author(thread('Sam Patel')), {'name': 'Sam Patel', 'external': True})

    def test_email_wins_over_a_shared_name(self):
        self.assertEqual(self.author(thread('Sam Patel', 'sam.patel@acme.com'))['userId'], '102')

    def test_first_name_or_initials_never_match_an_author(self):
        self.assertTrue(self.author(thread('Vinay'))['external'])
        self.assertTrue(self.author(thread('VK'))['external'])

    def test_unknown_person_is_external_with_email(self):
        self.assertEqual(self.author(thread('Priya Nair', 'priya@client.com')),
                         {'name': 'Priya Nair', 'external': True, 'email': 'priya@client.com'})

    def test_deleted_user_matches_nobody(self):
        self.assertTrue(self.author(thread('Gone User', 'gone@acme.com'))['external'])
        self.assertTrue(self.author(thread('Gone User'))['external'])

    def test_deleted_user_on_the_request_matches_nobody(self):
        req = {'id': 'rq1', 'properties': {'dealTeam': [{'userId': '104', 'name': 'Gone User'}]}}  # 104 is deleted
        self.assertTrue(self.author(thread('Gone User'), requests=[req])['external'])

    def test_an_email_that_matches_nobody_is_not_tried_by_name(self):
        # an outsider who shares an app user's full name, with their own email in the file: external
        self.assertEqual(self.author(thread('Vinay Khatri', 'vinay@counterparty.com')),
                         {'name': 'Vinay Khatri', 'external': True, 'email': 'vinay@counterparty.com'})

    def test_no_break_spaces_in_a_name(self):
        self.assertEqual(self.author(thread('Vinay\u00a0 Khatri\u202f'))['userId'], '100')

    def test_request_people_match_when_the_search_found_nobody(self):
        self.assertEqual(self.author(thread('Riya Sen'), users=[])['userId'], '200')
        self.assertEqual(self.author(thread('x', 'riya@acme.com'), users=[])['userId'], '200')
        self.assertEqual(self.author(thread('Tom Hale'), users=[])['userId'], '201')

    def test_a_reply_author_is_matched_too(self):
        t = thread('Priya Nair', replies=[{'wordId': '2', 'author': 'Vinay Khatri', 'email': '', 'date': 2, 'text': 'ok'}])
        rep = build([t])['creates'][0]['replies'][0]
        self.assertEqual(rep['author']['userId'], '100')


class Mentions(unittest.TestCase):
    def mentions(self, ms, **kw):
        return build([thread('Priya Nair', mentions=ms)], **kw)['creates'][0]['mentions']

    def test_picker_mention_by_email(self):
        self.assertEqual(self.mentions([{'email': 'sam.p@acme.com', 'name': 'Sam Patel'}]),
                         [{'userId': '101', 'name': 'Sam Patel'}])

    def test_typed_full_name(self):
        self.assertEqual(self.mentions([{'email': '', 'name': 'Tom Grey'}]), [{'userId': '103', 'name': 'Tom Grey'}])

    def test_shared_name_names_nobody(self):
        self.assertEqual(self.mentions([{'email': '', 'name': 'Sam Patel'}]), [])

    def test_first_name_only_within_the_request(self):
        # Riya is on the request (its submitter): matched. Tom: Tom Hale is on the request and Tom Grey is not, so
        # the one Tom on the request is matched. Sam is on nobody's request: nobody
        self.assertEqual(self.mentions([{'email': '', 'name': 'Riya'}]), [{'userId': '200', 'name': 'Riya Sen'}])
        self.assertEqual(self.mentions([{'email': '', 'name': 'Tom'}]), [{'userId': '201', 'name': 'Tom Hale'}])
        self.assertEqual(self.mentions([{'email': '', 'name': 'Sam'}]), [])

    def test_unknown_email_names_nobody_even_with_a_unique_full_name(self):
        # the picker's email is the person: an email no user has never falls back to a name, even one user's own
        self.assertEqual(self.mentions([{'email': 'vk@counterparty.com', 'name': 'Vinay Khatri'}]), [])

    def test_unknown_email_never_falls_back_to_a_first_name_on_the_request(self):
        self.assertEqual(self.mentions([{'email': 'tom@counterparty.com', 'name': 'Tom Smith'}]), [])
        self.assertEqual(self.mentions([{'email': 'tom@counterparty.com', 'name': 'Tom'}]), [])

    def test_a_first_name_match_needs_one_word(self):
        # "@Tom Smith" is not Tom Hale, though Tom Hale is the one Tom on the request
        self.assertEqual(self.mentions([{'email': '', 'name': 'Tom Smith'}]), [])

    def test_a_first_name_on_nobody_else_s_request_names_nobody(self):
        # Tom Grey is an app user but not on the request; with no Tom on the request, "@Tom" names nobody
        req = {'id': 'rq1', 'properties': {'submitter': {'userId': '200', 'name': 'Riya Sen'}}}
        self.assertEqual(self.mentions([{'email': '', 'name': 'Tom'}], requests=[req]), [])

    def test_two_on_the_request_with_one_first_name_names_nobody(self):
        req = {'id': 'rq1', 'properties': {'dealTeam': [{'userId': '201', 'name': 'Tom Hale'},
                                                        {'userId': '103', 'name': 'Tom Grey'}]}}
        self.assertEqual(self.mentions([{'email': '', 'name': 'Tom'}], requests=[req]), [])

    def test_a_shared_email_names_nobody(self):
        users = USERS + [{'id': '105', 'name': 'Tom Grey Two', 'username': 'tom.grey@acme.com'}]
        self.assertEqual(self.mentions([{'email': 'tom.grey@acme.com', 'name': 'Tom Grey'}], users=users), [])

    def test_mentions_are_not_repeated(self):
        self.assertEqual(self.mentions([{'email': 'vinay@acme.com', 'name': 'Vinay'},
                                        {'email': '', 'name': 'Vinay Khatri'}]), [{'userId': '100', 'name': 'Vinay Khatri'}])


class StoredBefore(unittest.TestCase):
    def test_an_external_thread_is_put_right_on_the_next_read(self):
        stored = {'id': 'c1', 'properties': {'requestId': 'rq1', 'documentId': 'doc1', 'version': 1, 'status': 'open',
                                             'author': {'name': 'Vinay Khatri', 'external': True},
                                             'mentions': [{'userId': '103', 'name': 'Tom Grey'}],
                                             'replies': [{'id': 'r1', 'author': {'name': 'Riya Sen', 'external': True},
                                                          'text': 'ok', 'at': 2}],
                                             'word': {'key': 'k1', 'versions': [1], 'seen': {'resolved': False}}}}
        t = thread('Vinay Khatri', mentions=[{'email': '', 'name': 'Riya'}], match='c1',
                   replies=[{'wordId': '2', 'author': 'Riya Sen', 'email': '', 'date': 2, 'text': 'ok'}])
        # off (as shipped, until q.legal-comment-word-rematch-stored-threads is answered): left as stored
        off = build([t], existing=[stored])
        self.assertEqual(off['creates'], [])
        self.assertFalse(any(u['fieldName'] in ('properties.author', 'properties.replies', 'properties.mentions')
                             for x in off['updates'] for u in x['updates']))
        r = build([t], existing=[stored], rematch=True)
        self.assertEqual(r['creates'], [])
        ups = {u['fieldName']: u['setValue'] for u in r['updates'][0]['updates']}
        self.assertEqual(ups['properties.author']['userId'], '100')
        self.assertEqual(ups['properties.replies'][0]['author']['userId'], '200')
        self.assertEqual(ups['properties.mentions'], [{'userId': '103', 'name': 'Tom Grey'}, {'userId': '200', 'name': 'Riya Sen'}])

    def test_a_matched_thread_is_left_alone(self):
        stored = {'id': 'c1', 'properties': {'requestId': 'rq1', 'documentId': 'doc1', 'version': 1, 'status': 'open',
                                             'author': {'userId': '100', 'name': 'Vinay Khatri'}, 'mentions': [],
                                             'replies': [], 'word': {'key': 'k1', 'versions': [1], 'seen': {'resolved': False}}}}
        r = build([thread('Vinay Khatri', match='c1')], existing=[stored])
        self.assertEqual(r['updates'], [])


if __name__ == '__main__':
    unittest.main(verbosity=2)
