function openLinkedSeason() {
  const season = document.querySelector('.season:target');
  if (season) season.open = true;
}

openLinkedSeason();
window.addEventListener('hashchange', openLinkedSeason);

const roll = document.querySelector('#photo-roll');
const controls = document.querySelector('.photo-controls');
const cards = roll.querySelectorAll('.photo-card');

if (cards.length > 1) {
  const [previous, next] = controls.querySelectorAll('button');

  function updateControls() {
    const end = roll.scrollWidth - roll.clientWidth;
    previous.disabled = roll.scrollLeft <= 1;
    next.disabled = roll.scrollLeft >= end - 1;
  }

  controls.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const direction = button.name === 'previous' ? -1 : 1;
    roll.scrollBy({ left: step * direction, behavior: reducedMotion ? 'auto' : 'smooth' });
  });

  roll.addEventListener('scroll', updateControls, { passive: true });
  window.addEventListener('resize', updateControls);
  controls.hidden = false;
  updateControls();
}
