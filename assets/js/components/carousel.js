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

  const move = step => show(wrap(index + step), step);
  // Sin flechas ni puntos: se cambia deslizando (móvil) o pulsando una portada (escritorio).
  stage.tabIndex = 0;
  stage.setAttribute('role', 'group');
  stage.setAttribute('aria-label', 'Portadas de los álbumes. Usa las flechas del teclado para cambiar de álbum.');
  controls.hidden = count < 2;
  if (count > 1) {
    const hint = node('p', 'record-hint');
    hint.setAttribute('aria-hidden', 'true');
    hint.append(node('span', 'record-hint-touch', 'Desliza para cambiar de disco'),
      node('span', 'record-hint-pointer', 'Pulsa una portada para cambiar de disco'));
    controls.append(hint);
  }
  controls.append(status);
  display.append(stage, controls);

  function show(next, direction) {
    if (direction) {
      status.textContent = items[next].title + ', ' + (next + 1) + ' de ' + count;
    }
    index = next;
    const slots = count === 1 ? [0] : [-1, 0, 1];
    const css = getComputedStyle(stage);
    const gap = parseFloat(css.getPropertyValue('--offset')) * 100;
    const side = parseFloat(css.getPropertyValue('--side'));
    stage.replaceChildren(...slots.map(offset => {
      const cover = renderCover(items[wrap(index + offset)]);
      cover.classList.add('record-art');
      cover.style.setProperty('--slot', offset);
      if (offset) {
        cover.setAttribute('aria-hidden', 'true');
        // Pulsar una portada lateral la trae al centro.
        cover.addEventListener('click', () => move(offset));
      }
      if (direction && !reduced.matches) {
        const from = offset + direction;
        cover.animate([
          { transform: 'translateX(' + from * gap + '%) scale(' + (from ? side : 1) + ')', opacity: from ? .5 : 1 },
          { transform: 'translateX(' + offset * gap + '%) scale(' + (offset ? side : 1) + ')', opacity: offset ? .5 : 1 }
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
