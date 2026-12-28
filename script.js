// Norlito Petite portfolio — no build tools or dependencies.
(() => {
  'use strict';

  // Mobile navigation.
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('main-nav');
  const mobile = matchMedia('(max-width: 790px)');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
  }
  toggle.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (mobile.matches) setMenu(false);
    });
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener('pointerdown', event => {
    if (mobile.matches && toggle.getAttribute('aria-expanded') === 'true' &&
        !menu.contains(event.target) && !toggle.contains(event.target)) {
      setMenu(false);
    }
  });
  const onViewportChange = () => setMenu(false);
  if (mobile.addEventListener) mobile.addEventListener('change', onViewportChange);
  else if (mobile.addListener) mobile.addListener(onViewportChange);

  // Project categories — accessible buttons with visible active state.
  const filters = [...document.querySelectorAll('[data-filter]')];
  const projects = [...document.querySelectorAll('.project-card')];
  const status = document.getElementById('project-status');
  filters.forEach(button => {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      let count = 0;
      projects.forEach(project => {
        const show = category === 'all' || project.dataset.categories.split(' ').includes(category);
        project.hidden = !show;
        if (show) count++;
      });
      status.textContent = `${count} project${count === 1 ? '' : 's'} shown for ${button.textContent.trim()}.`;
    });
  });

  // Keep one FAQ answer open at a time, including in browsers that do not
  // implement the native details[name] grouping behavior.
  const items = [...document.querySelectorAll('.faq-list details')];
  items.forEach(item => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      items.forEach(other => {
        if (other !== item && other.open) other.open = false;
      });
    });
  });

  // Navigation reflection as the reader scrolls.
  const navLinks = [...menu.querySelectorAll('a[href^="#"]')];
  const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting);
      if (!visible.length) return;
      const section = visible.sort((a,b) => a.boundingClientRect.top - b.boundingClientRect.top)[0].target;
      navLinks.forEach(link => {
        const active = link.getAttribute('href') === '#' + section.id;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-85px 0px -58% 0px', threshold: 0 });
    sections.forEach(section => observer.observe(section));
  }
  document.getElementById('year').textContent = new Date().getFullYear();
})();
