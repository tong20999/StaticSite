(() => {
  // Back to top button
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    const toggleBackToTop = () => {
      backToTop.classList.toggle('visible', window.scrollY > 360);
    };
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    toggleBackToTop();
  }

  // Photo Lightbox Modal + Slider
  const modal = document.getElementById('photo-modal');
  if (!modal) return;

  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalPrice = document.getElementById('modal-price');
  const modalTag = document.getElementById('modal-tag');
  const modalCounter = document.getElementById('modal-counter');
  const modalThumbs = document.getElementById('modal-thumbs');
  const modalFooter = document.getElementById('modal-footer');
  const prevBtn = document.getElementById('modal-prev');
  const nextBtn = document.getElementById('modal-next');
  const closeBtn = document.getElementById('modal-close');
  const stage = document.getElementById('modal-stage');

  let gallery = [];
  let currentIndex = 0;
  let currentTitle = '';
  let lastTrigger = null;

  function renderSlide() {
    if (!gallery.length) return;
    const src = gallery[currentIndex];
    modalImg.src = src;
    modalImg.alt = `${currentTitle} — photo ${currentIndex + 1} of ${gallery.length}`;

    const hasMultiple = gallery.length > 1;
    prevBtn.hidden = !hasMultiple;
    nextBtn.hidden = !hasMultiple;
    modalFooter.hidden = !hasMultiple;

    if (hasMultiple) {
      modalCounter.textContent = `${currentIndex + 1} / ${gallery.length}`;
      const thumbBtns = modalThumbs.querySelectorAll('.photo-thumb-btn');
      thumbBtns.forEach((btn, idx) => {
        btn.classList.toggle('is-active', idx === currentIndex);
        btn.setAttribute('aria-current', idx === currentIndex ? 'true' : 'false');
      });
    }
  }

  function buildThumbs() {
    modalThumbs.innerHTML = '';
    if (gallery.length <= 1) return;

    gallery.forEach((src, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'photo-thumb-btn';
      btn.setAttribute('aria-label', `View photo ${idx + 1}`);
      const img = document.createElement('img');
      img.src = src;
      img.alt = '';
      img.loading = 'lazy';
      btn.appendChild(img);
      btn.addEventListener('click', () => {
        currentIndex = idx;
        renderSlide();
      });
      modalThumbs.appendChild(btn);
    });
  }

  function openModal(trigger) {
    const raw = trigger.dataset.gallery || '';
    gallery = raw.split('|').map((s) => s.trim()).filter(Boolean);
    if (!gallery.length) return;

    lastTrigger = trigger;
    currentIndex = 0;
    currentTitle = trigger.dataset.title || '';
    modalTitle.textContent = currentTitle;
    modalPrice.textContent = trigger.dataset.price || '';
    modalPrice.hidden = !trigger.dataset.price;

    const tagText = trigger.dataset.tag || '';
    modalTag.textContent = tagText;
    modalTag.hidden = !tagText;

    buildThumbs();
    renderSlide();

    modal.hidden = false;
    document.body.classList.add('modal-open');
    closeBtn.focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTrigger) lastTrigger.focus();
  }

  function step(delta) {
    if (gallery.length <= 1) return;
    currentIndex = (currentIndex + delta + gallery.length) % gallery.length;
    renderSlide();
  }

  document.querySelectorAll('.pack-media-btn[data-gallery]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn));
  });

  prevBtn.addEventListener('click', () => step(-1));
  nextBtn.addEventListener('click', () => step(1));
  closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeModal();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });

  // Touch swipe support on mobile
  let touchStartX = null;
  stage.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) touchStartX = e.touches[0].clientX;
  }, { passive: true });

  stage.addEventListener('touchend', (e) => {
    if (touchStartX === null || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 42) {
      step(dx < 0 ? 1 : -1);
    }
  }, { passive: true });
})();
