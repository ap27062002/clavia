---
finder: scale
slice: slice.chat-thread-tag-in-an-ask
status: done
---

# Hard parts found by reading: scale

`limits.md` lists 25 rows, all `not shown`: CSS offsets in `clavia.css` and `limit` steps in legal_template automations. None is called by the @ menu (tagging calls no automation and the CSS numbers are positions, not reads), so none is kept. The rows below are the reads the touched action does make, traced from `useTagSources` in `fe:clavia/chat/tagSources.ts`.

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The @ menu and the source picker read the newest 200 live playbooks of the whole workspace and only then keep the ones this person may see, in the browser; a visible playbook older than the newest 200 live ones can never be found by @ search or in View all, and a person who may see few playbooks may get fewer than two even when more exist | the menu's search and the picker's Playbooks tab both search only what that one read returned, with no paging | fe:data/playbooks.ts "export const PLAYBOOKS_LIMIT = 200" · fe:clavia/chat/tagSources.ts "limit: PLAYBOOKS_LIMIT," |
| scale.2 | The people part of the menu has no cap, while each resource kind is cut to two: a chat shared by name with 30 people lists all 30 before the first resource heading | the rule puts people first, so on a widely shared chat the resources and their headings are pushed out of the menu's height and reached only by scrolling | fe:clavia/chat/tagSources.ts "const who = people.filter((p) => matchesQuery(p, query))" · fe:clavia/chat/tagSources.ts ".slice(0, MENU_PER_KIND)" |
| scale.3 | People's names are looked up 100 ids a page, and a page that is refused costs only its names: those people have no label, so they are left out of the menu with nothing said, until a retry 15 seconds later | the @ menu is a new reader of these lookups and shows a person only when a name or email came back, so a partial answer shrinks "the people in the thread" silently | fe:data/users.ts "export const USER_LOOKUP_PAGE = 100" · fe:data/users.ts "a page or two refused costs" |
