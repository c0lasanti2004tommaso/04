'use strict';
const filterButtons = document.querySelectorAll('[data-filter]');
const workCards = document.querySelectorAll('.work-card');
filterButtons.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  filterButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  let visible = 0;
  workCards.forEach(card => {
    card.hidden = category !== 'all' && card.dataset.category !== category;
    if (!card.hidden) visible++;
  });
  document.getElementById('project-count').textContent = visible + (visible === 1 ? ' progetto' : ' progetti');
}));

// Keep section navigation without adding fragments to the address bar.
function goToSection(hash, smooth) {
  const target = document.getElementById(hash.slice(1));
  if (!target) return false;
  target.scrollIntoView({behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant', block:'start'});
  return true;
}
document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
  if(event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if(goToSection(link.hash, true)) { event.preventDefault(); history.replaceState(null, '', '/'); }
}));
window.addEventListener('load', () => {
  const hash=location.hash;
  if(hash && goToSection(hash, false)) history.replaceState(null, '', '/');
});
