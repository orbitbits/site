document.addEventListener('DOMContentLoaded', function () {
  const badges = [...document.querySelectorAll('[data-product-repo-stats]')];
  if (!badges.length) return;

  const cache = new Map();

  function formatCount(count) {
    if (count < 1000) return String(count);

    const value = count / 1000;
    const formatted = value >= 10
      ? Math.round(value).toString()
      : value.toFixed(1).replace(/\.0$/, '');

    return `${formatted}k`;
  }

  function endpointFor(platform, project) {
    if (platform === 'github') {
      return `https://api.github.com/repos/${project}`;
    }

    if (platform === 'gitlab') {
      return `https://gitlab.com/api/v4/projects/${encodeURIComponent(project)}`;
    }

    return null;
  }

  function readRepositoryStats(platform, data) {
    if (platform === 'github') {
      return {
        stars: data.stargazers_count,
        forks: data.forks_count,
      };
    }

    if (platform === 'gitlab') {
      return {
        stars: data.star_count,
        forks: data.forks_count,
      };
    }

    return { stars: null, forks: null };
  }

  async function fetchRepositoryStats(platform, project) {
    const cacheKey = `${platform}:${project}`;
    if (cache.has(cacheKey)) return cache.get(cacheKey);

    const endpoint = endpointFor(platform, project);
    if (!endpoint) return null;

    const request = fetch(endpoint, {
      headers: { Accept: 'application/json' },
    })
      .then(response => (response.ok ? response.json() : null))
      .then(data => (data ? readRepositoryStats(platform, data) : null))
      .catch(() => ({ stars: null, forks: null }));

    cache.set(cacheKey, request);
    return request;
  }

  badges.forEach(async badge => {
    const platform = badge.dataset.starsPlatform;
    const project = badge.dataset.starsProject;
    const starsShowMin = Number.parseInt(badge.dataset.starsShowMin, 10) || 0;
    const forksShowMin = Number.parseInt(badge.dataset.forksShowMin, 10) || 0;
    const starsItem = badge.querySelector('[data-stars-item]');
    const forksItem = badge.querySelector('[data-forks-item]');
    const starsValueEl = badge.querySelector('[data-stars-value]');
    const forksValueEl = badge.querySelector('[data-forks-value]');

    if (!platform || !project) return;

    const stats = await fetchRepositoryStats(platform, project);
    let hasVisibleStat = false;

    if (Number.isFinite(stats.stars) && stats.stars >= starsShowMin && starsItem && starsValueEl) {
      starsValueEl.textContent = formatCount(stats.stars);
      starsItem.hidden = false;
      hasVisibleStat = true;
    }

    if (Number.isFinite(stats.forks) && stats.forks >= forksShowMin && forksItem && forksValueEl) {
      forksValueEl.textContent = formatCount(stats.forks);
      forksItem.hidden = false;
      hasVisibleStat = true;
    }

    if (hasVisibleStat) {
      const visibleLabels = [];
      if (!starsItem?.hidden) visibleLabels.push(`${stats.stars} ${window.obT('stars')}`);
      if (!forksItem?.hidden) visibleLabels.push(`${stats.forks} ${window.obT('forks')}`);

      const platformLabel = platform === 'gitlab' ? 'GitLab' : 'GitHub';
      badge.setAttribute('aria-label', window.obT('{labels} on {platform}', { labels: visibleLabels.join(', '), platform: platformLabel }));
      badge.hidden = false;
    }
  });
});
