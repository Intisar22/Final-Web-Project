const issue = demo.issues.find(item => item.id === selectedId());
const form = byId('issueEditForm');

if (issue) {
  byId('issueEditor').hidden = false;
  setText('issueTitle', issue.title);
  byId('status').value = issue.status;
  form.addEventListener('submit', saveIssueUpdate);
} else {
  byId('missingIssue').hidden = false;
}

function saveIssueUpdate(event) {
  event.preventDefault();
  clearErrors();
  let valid = true;

  if (!checkRequired('status')) valid = false;
  if (!checkRequired('progress', 5)) valid = false;

  if (valid) {
    issue.status = value('status');
    issue.updates.push('Today — ' + issue.status + ' — ' + value('progress'));
    saveAndGo('admin-issues.html', 'Issue progress updated.');
  }
}
