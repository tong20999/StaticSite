(() => {
  const backToTop = document.getElementById('back-to-top');
  if (!backToTop) return;

  const toggleBackToTop = () => {
    backToTop.classList.toggle('visible', window.scrollY > 360);
  };

  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  toggleBackToTop();
})();
