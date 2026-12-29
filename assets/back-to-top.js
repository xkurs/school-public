(() => {
  const footer = document.querySelector('.site-footer');
  const main = document.getElementById('main-content');

  let threshold = Infinity;
  function updateVisibility() {
    footer.hidden = window.scrollY < threshold;
  }

  function update() {
    // Measure the content without the space reserved below it for the button.
    const content = main.hidden ? document.getElementById('search') : main;
    const end = content.getBoundingClientRect().bottom + window.scrollY;
    const overflow = Math.round(end) - document.documentElement.clientHeight;
    footer.toggleAttribute('data-overflow', overflow > 0);
    threshold = overflow > 0 ? Math.min(96, overflow) : Infinity;
    updateVisibility();
  }

  const observer = new ResizeObserver(update);
  for (const element of [document.querySelector('.site-header'), document.querySelector('.top-links'), main]) {
    observer.observe(element, { box: 'border-box' });
  }
  const search = document.getElementById('search');
  if (search) observer.observe(search);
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
