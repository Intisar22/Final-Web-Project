const list = byId('issuesList');

for (const issue of demo.issues) {
  const card = copyTemplate('issueCard', {
    title: issue.title,
    details: issue.location + ' · ' + issue.supports + ' supporters',
    status: issue.status
  });
  card.querySelector('[data-link]').href = 'issue-edit.html?id=' + issue.id;
  list.append(card);
}
