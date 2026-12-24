const issue = demo.issues.find(item => item.id === selectedId());

if (issue) {
  byId('issueDetails').hidden = false;
  setText('issueTitle', issue.title);
  setText('issueDescription', issue.description);
  setText('issueLocation', 'Location: ' + issue.location);
  drawBadge(byId('issueStatus'), issue.status);

  for (const update of issue.updates) {
    const item = copyTemplate('updateItem');
    item.firstElementChild.textContent = update;
    byId('issueUpdates').append(item);
  }
  showSupport();
  byId('supportButton').addEventListener('click', toggleSupport);
} else {
  byId('missingIssue').hidden = false;
}

function showSupport() {
  const supported = demo.supportedIssues.includes(issue.id);
  setText('supportButton', (supported ? 'Remove support' : 'Support issue') + ' · ' + issue.supports);
  byId('supportButton').setAttribute('aria-pressed', String(supported));
}

function toggleSupport() {
  const index = demo.supportedIssues.indexOf(issue.id);
  if (index === -1) {
    demo.supportedIssues.push(issue.id);
    issue.supports++;
  } else {
    demo.supportedIssues.splice(index, 1);
    issue.supports--;
  }
  saveDemo();
  showSupport();
}
