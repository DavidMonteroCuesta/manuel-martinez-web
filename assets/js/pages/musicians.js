import { node } from '../core/dom.js';
import { REVEAL_DATES } from '../data/musicians.js';

const pad = n => String(n).padStart(2, '0');

function renderTime(box, ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const values = [Math.floor(total / 3600), Math.floor(total / 60) % 60, total % 60];
  box.querySelectorAll('[data-unit]').forEach((el, i) => { el.textContent = pad(values[i]); });
}

// Ficha revelada, construida con node() (sin innerHTML).
function buildProfile(data, imageDir, reverse) {
  const article = node('article', `musician${reverse ? ' musician--reverse' : ''} musician--revealed`);
  const figure = node('figure', 'musician-photo');
  const frame = node('div', 'frame');
  frame.style.setProperty('--ratio', '4 / 5');
  frame.style.setProperty('--position', data.image.position);
  const img = node('img');
  const { src, small, width, height, alt } = data.image;
  img.src = new URL(src, imageDir).href;
  img.srcset = `${new URL(small, imageDir).href} 640w, ${img.src} ${width}w`;
  img.sizes = '(min-width: 56rem) min(36vw, 28rem), min(89vw, 32rem)';
  img.width = width; img.height = height; img.alt = alt;
  img.decoding = 'async';
  frame.append(img);
  figure.append(frame);
  const copy = node('div', 'musician-copy');
  const title = node('h2', '', data.name);
  copy.append(node('p', 'kicker', data.role), title, ...data.paragraphs.map(p => node('p', '', p)));
  article.append(figure, copy);
  article.setAttribute('aria-label', data.name);
  return article;
}

async function reveal(card, slot) {
  const { reveals, imageDir } = await import('../data/musicians-reveal.js');
  const data = reveals[slot];
  if (data) {
    card.replaceWith(buildProfile(data, imageDir, card.classList.contains('musician--reverse')));
    return;
  }
  // Sin contenido todavía: la ficha pasa a "muy pronto" sin cuenta atrás.
  card.classList.add('musician--pending');
  card.querySelector('[data-countdown]')?.remove();
  card.querySelector('[data-teaser-kicker]').textContent = 'Muy pronto';
  card.querySelector('[data-teaser-text]').textContent = 'Estamos ultimando su presentación. Vuelve en unos días.';
}

export function init() {
  const cards = [...document.querySelectorAll('[data-reveal-slot]')].map(card => {
    const slot = Number(card.dataset.revealSlot);
    return { card, slot, end: Date.parse(REVEAL_DATES[slot]), box: card.querySelector('[data-countdown]') };
  });

  let timer;
  const tick = () => {
    const now = Date.now();
    for (const item of cards) {
      if (item.done) continue;
      if (Number.isNaN(item.end)) { item.done = true; continue; }
      const left = item.end - now;
      if (left <= 0) { item.done = true; reveal(item.card, item.slot); continue; }
      renderTime(item.box, left);
    }
    if (cards.every(c => c.done)) clearInterval(timer);
  };
  tick();
  timer = setInterval(tick, 1000);
  // Al volver a la pestaña tras estar inactiva, se actualiza de inmediato.
  document.addEventListener('visibilitychange', () => !document.hidden && tick());
}
