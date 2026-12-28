(() => {
  const search = document.getElementById('search');
  const input = search.querySelector('input');
  const status = search.querySelector('[role=status]');
  const results = search.querySelector('details');
  const catalog = document.getElementById('catalog');
  const intro = document.querySelector('.catalog-intro');
  const normalize = value => value.toLowerCase().replaceAll('ё', 'е');
  const entries = Array.from(search.querySelectorAll('li'), item => [item, normalize(item.textContent)]);
  input.hidden = false;
  results.querySelector('summary').hidden = true;
  function filter() {
    const query = normalize(input.value).trim();
    intro.hidden = catalog.hidden = results.open = Boolean(query);
    if (!query) {
      status.textContent = '';
      return;
    }
    const words = query.split(/\s+/);
    let count = 0;
    for (const [item, text] of entries) {
      item.hidden = !words.every(word => text.includes(word));
      if (!item.hidden) count++;
    }
    status.textContent = count ? 'Найдено: ' + count : 'Ничего не найдено. Попробуйте другое название.';
  }
  input.addEventListener('input', filter);
  window.addEventListener('pageshow', filter);
  function openSearch() {
    input.focus({preventScroll: true});
    window.scrollTo(0, 0);
  }
  function navigate() {
    const month = /^#\d{4}-(0[1-9]|1[0-2])$/.test(location.hash);
    const calendar = document.getElementById('calendar');
    calendar.classList.toggle('month-view', month);
    document.querySelector('.catalog-view').hidden = month || location.hash === '#calendar';
    if (location.hash === '#search') {
      openSearch();
    } else if (location.hash === '#catalog' || !location.hash) {
      input.value = '';
      filter();
    } else if (month || location.hash === '#calendar') {
      window.scrollTo(0, 0);
    }
  }
  window.addEventListener('hashchange', navigate);
  navigate();
})();
