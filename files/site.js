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
