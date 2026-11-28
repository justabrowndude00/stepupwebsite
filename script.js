const menu = document.getElementById('menu');
const toggle = document.querySelector('.menu-toggle');
const narrow = matchMedia('(max-width: 44rem)');

function setMenu(open) {
  toggle.hidden = !narrow.matches;
  toggle.setAttribute('aria-expanded', String(open));
  menu.dataset.collapsed = String(narrow.matches && !open);
}

function revealDestination() {
  const destination = document.getElementById(location.hash.slice(1));
  if (destination instanceof HTMLDetailsElement) {
    destination.open = true;
    destination.scrollIntoView({ block: 'start' });
  }
}

toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  const destination = document.getElementById(link.hash.slice(1));
  if (destination instanceof HTMLDetailsElement) destination.open = true;
  if (menu.contains(link) && narrow.matches) {
    setMenu(false);
    const focusTarget = destination?.querySelector('summary, h1, h2') || destination;
    if (focusTarget) {
      if (!focusTarget.matches('summary')) focusTarget.tabIndex = -1;
      focusTarget.focus({ preventScroll: true });
    }
  }
});
narrow.addEventListener('change', () => setMenu(false));
window.addEventListener('hashchange', revealDestination);
setMenu(false);
revealDestination();
