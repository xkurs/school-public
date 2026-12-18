(() => {
  const footer = document.querySelector('.site-footer');
  const main = document.getElementById('main-content');

  let threshold = Infinity;
  function updateVisibility() {
    footer.hidden = window.scrollY < threshold;
  }

  function update() {
    // Measure the content without the space reserved below it for the button.
    const end = main.getBoundingClientRect().bottom + window.scrollY;
    const overflow = Math.round(end) - document.documentElement.clientHeight;
    footer.toggleAttribute('data-overflow', overflow > 0);
    threshold = overflow > 0 ? Math.min(96, overflow) : Infinity;
    updateVisibility();
  }

  const observer = new ResizeObserver(update);
  for (const element of [document.querySelector('.site-header'), document.querySelector('.top-links'), main]) {
    observer.observe(element, { box: 'border-box' });
  }
  window.addEventListener('resize', update);
  window.addEventListener('scroll', updateVisibility, { passive: true });
  window.addEventListener('pageshow', update);
  update();

  // Preserve the selected month, search and article fragment.
  footer.querySelector('a').addEventListener('click', event => {
    event.preventDefault();
    window.scrollTo(0, 0);
    document.querySelector('.site-title a').focus({ preventScroll: true });
  });
})();
