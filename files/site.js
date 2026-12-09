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

// A small portrait easter egg; each variation uses the same framing.
const portraitButton = document.querySelector('.portrait-toggle');
if (portraitButton) {
  const portrait = portraitButton.querySelector('img');
  const styles = ['def', 'maya', 'def', 'disegno'];
  const labels = {def:'Tommaso Colasanti al lavoro', maya:'Tommaso Colasanti al lavoro, versione Maya', disegno:'Tommaso Colasanti al lavoro, versione disegno'};
  let step = 0;
  let changing = false;
  portraitButton.addEventListener('click', async () => {
    if (changing) return;
    changing = true;
    const next = (step + 1) % styles.length;
    const style = styles[next];
    const src = 'files/tommaso-' + style + '-960.webp';
    const srcset = 'files/tommaso-' + style + '-480.webp 480w, ' + src + ' 960w';
    const preload = new Image();
    preload.sizes = portrait.sizes;
    preload.srcset = srcset;
    preload.src = src;
    try {
      await preload.decode();
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduce) await portrait.animate([{opacity:1},{opacity:0}], {duration:100,fill:'forwards'}).finished;
      portrait.srcset = srcset;
      portrait.src = src;
      portrait.alt = labels[style];
      step = next;
      portrait.getAnimations().forEach(animation => animation.cancel());
      if (!reduce) await portrait.animate([{opacity:0},{opacity:1}], {duration:180,easing:'ease-out'}).finished;
    } catch (error) {
      portrait.getAnimations().forEach(animation => animation.cancel());
    } finally { changing = false; }
  });
}
