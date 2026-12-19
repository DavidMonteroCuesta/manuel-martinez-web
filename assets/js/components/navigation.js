export function setupNavigation(header) {
  const toggle = header.querySelector('.menu-toggle');
  const nav = header.querySelector('.site-nav');
  const desktop = matchMedia('(min-width: 52rem)');
  // Las páginas legales se enlazan desde el pie y no tienen una opción activa.
  const active = nav?.querySelector('[aria-current="page"]') ?? nav?.querySelector('a');

  if (!toggle || !active) return;

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  function setOpen(open, restoreFocus = false) {
    if (restoreFocus) toggle.focus();
    toggle.setAttribute('aria-expanded', String(open));
    nav.hidden = !desktop.matches && !open;
    toggle.querySelector('[data-menu-close]').hidden = !open;
    toggle.querySelector('[data-menu-open]').hidden = open;
  }

  function syncViewport() {
    const previousFocus = document.activeElement;
    setOpen(false, !desktop.matches && nav.contains(previousFocus));
    if (desktop.matches && previousFocus === toggle) active.focus();
  }

  toggle.addEventListener('click', () => {
    const opening = !isOpen();
    setOpen(opening);
    if (opening) nav.querySelector('a').focus();
  });

  header.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !isOpen()) return;
    event.preventDefault();
    setOpen(false, true);
  });

  header.addEventListener('focusout', (event) => {
    if (isOpen() && event.relatedTarget && !header.contains(event.relatedTarget)) setOpen(false);
  });

  document.addEventListener('click', (event) => {
    if (isOpen() && !header.contains(event.target)) setOpen(false, nav.contains(document.activeElement));
  });

  desktop.addEventListener('change', syncViewport);
  header.dataset.enhanced = '';
  syncViewport();
}
