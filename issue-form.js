const form = byId('issueForm');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  clearErrors();
  let valid = true;

  if (!checkRequired('title', 4)) valid = false;
  if (!checkRequired('category')) valid = false;
  if (!checkRequired('location', 3)) valid = false;
  if (!checkRequired('description', 10)) valid = false;

  if (valid) {
    demo.issues.unshift({
      id: Date.now(),
      title: value('title'),
      category: value('category'),
      location: value('location'),
      description: value('description'),
      status: 'Open',
      supports: 0,
      updates: ['Today — Open — Issue submitted.']
    });
    saveAndGo('issues.html', 'Issue submitted.');
  }
});
