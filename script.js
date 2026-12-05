(() => {
  const searchInput = document.getElementById('pack-search');
  const clearBtn = document.getElementById('search-clear');
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const cards = Array.from(document.querySelectorAll('.pack-card'));
  const countEl = document.getElementById('visible-count');
  const emptyState = document.getElementById('empty-state');
  const resetBtn = document.getElementById('reset-filters');
  const backToTop = document.getElementById('back-to-top');

  const totalCount = cards.length;
  let activeCategory = 'all';

  function updateView() {
    const query = searchInput.value.trim().toLowerCase();
    clearBtn.classList.toggle('visible', query.length > 0);

    let visible = 0;
    for (const card of cards) {
      const category = card.dataset.category || '';
      const title = card.dataset.title || '';
      const matchesCategory = activeCategory === 'all' || category === activeCategory;
      const matchesQuery = !query || title.includes(query);
      const show = matchesCategory && matchesQuery;

      card.hidden = !show;
      if (show) visible += 1;
    }

    countEl.textContent = `${visible} of ${totalCount} items`;
    emptyState.hidden = visible > 0;
  }

  function resetFilters() {
    activeCategory = 'all';
    searchInput.value = '';
    for (const btn of filterBtns) {
      btn.classList.toggle('is-active', btn.dataset.filter === 'all');
    }
    updateView();
  }

  searchInput.addEventListener('input', updateView);

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchInput.focus();
    updateView();
  });

  for (const btn of filterBtns) {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.filter || 'all';
      for (const b of filterBtns) {
        b.classList.toggle('is-active', b === btn);
      }
      updateView();
    });
  }

  resetBtn.addEventListener('click', resetFilters);

  // If the user clicks a quick-nav link to a currently filtered-out card, reset filters first
  document.querySelectorAll('.quick-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('href')?.slice(1);
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (target && target.hidden) {
        resetFilters();
      }
    });
  });

  // Back-to-top visibility
  const toggleBackToTop = () => {
    backToTop.classList.toggle('visible', window.scrollY > 360);
  };

  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  toggleBackToTop();
  updateView();
})();
