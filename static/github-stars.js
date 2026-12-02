(function () {
  const cacheTtl = 6 * 60 * 60 * 1000;
  const numberFormat = new Intl.NumberFormat();
  const nodesByRepo = new Map();

  document.querySelectorAll('[data-github-stars]').forEach((node) => {
    const repo = node.dataset.githubStars.toLowerCase();
    if (!nodesByRepo.has(repo)) nodesByRepo.set(repo, []);
    nodesByRepo.get(repo).push(node);
  });

  function isStarCount(count) {
    return Number.isInteger(count) && count >= 0;
  }

  async function getCount(repo) {
    const key = 'gh-stars:' + repo;
    let cached;
    try {
      cached = JSON.parse(localStorage.getItem(key));
    } catch {}

    if (cached && isStarCount(cached.c) && Date.now() - cached.t < cacheTtl) {
      return cached.c;
    }

    let count;
    try {
      const response = await fetch('https://api.github.com/repos/' + repo, {
        headers: { Accept: 'application/vnd.github+json' }
      });
      if (!response.ok) return;
      const data = await response.json();
      count = data.stargazers_count;
    } catch {
      return;
    }
    if (!isStarCount(count)) return;

    try {
      localStorage.setItem(key, JSON.stringify({ c: count, t: Date.now() }));
    } catch {}
    return count;
  }

  nodesByRepo.forEach(async (nodes, repo) => {
    const count = await getCount(repo);
    if (count === undefined) return;

    nodes.forEach((node) => {
      node.textContent = node.hasAttribute('data-compact') && count >= 1000
        ? Math.round(count / 100) / 10 + 'k'
        : numberFormat.format(count);
    });
  });
})();
