(function () {
  const list = document.getElementById('contributors-list');
  const status = document.getElementById('contributors-status');
  if (!list || !status) return;

  fetch('https://api.github.com/repos/Avianca17/MyDOS/contributors?per_page=100', {
    headers: { Accept: 'application/vnd.github+json' }
  })
    .then(function (response) {
      if (!response.ok) throw new Error('GitHub returned ' + response.status);
      return response.json();
    })
    .then(function (contributors) {
      if (!Array.isArray(contributors) || contributors.length === 0) {
        status.textContent = 'No contributors are listed yet.';
        return;
      }

      contributors.forEach(function (contributor) {
        const item = document.createElement('li');
        const link = document.createElement('a');
        const avatar = document.createElement('img');
        const details = document.createElement('span');
        const name = document.createElement('strong');
        const count = document.createElement('span');

        link.className = 'contributor-card';
        link.href = contributor.html_url;
        link.target = '_blank';
        link.rel = 'noopener';
        link.setAttribute('aria-label', contributor.login + ', ' + contributor.contributions + ' contributions');

        avatar.src = contributor.avatar_url;
        avatar.alt = '';
        avatar.loading = 'lazy';
        name.textContent = contributor.login;
        count.textContent = contributor.contributions + (contributor.contributions === 1 ? ' contribution' : ' contributions');
        details.className = 'contributor-details';
        details.append(name, count);
        link.append(avatar, details);
        item.append(link);
        list.append(item);
      });

      status.textContent = 'Contributor activity from the MyDOS GitHub repository.';
    })
    .catch(function () {
      status.textContent = 'Contributors could not be loaded right now. You can still view the list on GitHub.';
    });
})();
