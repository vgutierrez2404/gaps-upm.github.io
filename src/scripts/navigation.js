(() => {
  const items = [...document.querySelectorAll('.masthead__menu-item--has-submenu')];
  const closeItems = () => items.forEach((item) => {
    item.classList.remove('is-open');
  });
  items.forEach((item) => {
    const parentLink = item.querySelector(':scope > a');
    if (window.matchMedia('(hover: none)').matches) {
      parentLink?.addEventListener('click', (event) => {
        if (item.classList.contains('is-open')) return;
        event.preventDefault();
        closeItems();
        item.classList.add('is-open');
      });
    }
    item.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      item.classList.remove('is-open');
      parentLink?.focus();
    });
  });
  document.addEventListener('click', (event) => {
    if (items.some((item) => item.contains(event.target))) return;
    closeItems();
  });
})();
