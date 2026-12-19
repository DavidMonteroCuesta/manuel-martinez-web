import { node } from '../core/dom.js';
import { swipe } from './swipe.js';

export function carousel(root, display, items, renderCover, select) {
  const count = items.length;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  const stage = node('div', 'record-stage');
  const controls = node('div', 'record-controls');
  const status = node('span', 'record-status');
  status.setAttribute('aria-live', 'polite');
  root.setAttribute('aria-roledescription', 'carrusel');
  root.setAttribute('aria-label', 'Álbumes');
  const wrap = n => (n + count) % count;

  function button(label, text, action) {
    const b = node('button', 'record-control', text);
    b.type = 'button';
    b.setAttribute('aria-label', label);
    b.addEventListener('click', action);
    return b;
  }

  const move = step => show(wrap(index + step), step);
  const dots = items.map((item, i) => button(item.title, '', () => show(i, Math.sign(i - index))));
  dots.forEach(dot => dot.classList.add('record-dot'));
  controls.append(button('Álbum anterior', '←', () => move(-1)), ...dots,
    button('Álbum siguiente', '→', () => move(1)), status);
  controls.hidden = count < 2;
  display.append(stage, controls);

  function show(next, direction) {
    if (direction) {
      status.textContent = items[next].title + ', ' + (next + 1) + ' de ' + count;
    }
    index = next;
    dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === index)));
    const slots = count === 1 ? [0] : [-1, 0, 1];
    stage.replaceChildren(...slots.map(offset => {
      const cover = renderCover(items[wrap(index + offset)]);
      cover.classList.add('record-art');
      cover.style.setProperty('--slot', offset);
      if (offset) cover.setAttribute('aria-hidden', 'true');
      if (direction && !reduced.matches) {
        const from = offset + direction;
        cover.animate([
          { transform: 'translateX(' + from * 94 + '%) scale(' + (from ? .76 : 1) + ')' },
          { transform: 'translateX(' + offset * 94 + '%) scale(' + (offset ? .76 : 1) + ')' }
        ], { duration: 440, easing: 'ease-out' });
      }
      return cover;
    }));
    select(index);
  }

  root.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      move(e.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  swipe(stage, move);
  show(0, 0);
}
