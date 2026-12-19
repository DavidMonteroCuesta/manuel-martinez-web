import { artist } from '../data/artist.js';
import { tourLogo } from '../data/concerts.js';
import { icon, node, renderImage } from '../core/dom.js';
import { ticketInfo } from './tickets.js';

const calendar = new Intl.DateTimeFormat(artist.locale, { dateStyle: 'full', timeZone: 'UTC' });

function concertPoster({ posterImage }) {
  const panel = node('div', 'concert-art');
  panel.append(posterImage);
  return panel;
}

function fact(symbol, text, dateTime) {
  const row = node('p', 'concert-fact');
  const value = node(dateTime ? 'time' : 'span', '', text);
  if (dateTime) value.dateTime = dateTime;
  row.append(icon(symbol), value);
  return row;
}

function concertDetails(concert, past) {
  const { date, time, city, province, region, venue } = concert;
  const fullDate = calendar.format(new Date(date + 'T00:00:00Z'));
  const details = node('div', 'concert-info');
  const title = node('h2', '', city);
  title.id = 'concert-title';
  details.append(node('p', 'kicker', 'Gira ' + date.slice(0, 4)), title);
  const location = [province !== city && province, region].filter(Boolean).join(' · ');
  if (location) details.append(node('p', 'concert-region', location));

  const facts = node('div', 'concert-facts');
  facts.append(fact('calendar', fullDate[0].toUpperCase() + fullDate.slice(1), date));
  if (time) facts.append(fact('concert-clock', time + ' h', time));
  if (venue) facts.append(fact('concert-pin', venue));
  details.append(facts, ticketInfo(concert, fullDate, past, true));
  return details;
}

// En móvil la compra queda bajo el cartel: si no se ve al abrir, un aviso discreto lo indica.
const narrow = matchMedia('(width < 48rem)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function createBuyHint(dialog, content) {
  const hint = node('div', 'concert-hint');
  hint.setAttribute('role', 'status');
  hint.setAttribute('aria-live', 'polite');
  hint.hidden = true;
  const action = node('button', '', 'El enlace de venta de entradas está más abajo');
  action.type = 'button';
  action.append(node('span', 'concert-hint-arrow', '↓'));
  action.lastChild.setAttribute('aria-hidden', 'true');
  hint.append(action);
  dialog.append(hint);

  let observer, timer, target;
  function hide() {
    clearTimeout(timer);
    observer?.disconnect();
    observer = null;
    hint.hidden = true;
  }
  action.addEventListener('click', () => {
    target?.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'center' });
    hide();
  });
  // Si la persona ya está recorriendo la ficha, no hace falta insistir.
  content.addEventListener('scroll', () => {
    if (!hint.hidden && content.scrollTop > 24) hide();
  }, { passive: true });

  return {
    watch(buy) {
      hide();
      target = buy;
      if (!buy || !narrow.matches) return;
      observer = new IntersectionObserver(([entry]) => {
        if (entry.intersectionRatio >= 1) {
          hide();
        } else if (hint.hidden) {
          hint.hidden = false;
          timer = setTimeout(hide, 8000);
        }
      }, { root: content, threshold: 1 });
      observer.observe(buy);
    },
    hide
  };
}

// La agenda de Inicio y los dos listados de Gira reutilizan una instancia por página.
function createConcertDialog() {
  const dialog = node('dialog', 'concert-dialog');
  dialog.setAttribute('aria-labelledby', 'concert-title');
  const bar = node('div', 'concert-bar');
  const close = node('button', 'button button--outline button--compact', 'Cerrar');
  close.type = 'button';
  close.autofocus = true;
  close.append(icon('close'));
  bar.append(renderImage(tourLogo), close);
  const content = node('div', 'concert-content');
  content.tabIndex = -1;
  dialog.append(bar, content);
  const buyHint = createBuyHint(dialog, content);
  document.body.append(dialog);

  let opener;
  let selected;
  let outside = false;
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('pointerdown', event => { outside = event.target === dialog; });
  dialog.addEventListener('click', event => {
    if (outside && event.target === dialog) dialog.close();
    outside = false;
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    buyHint.hide();
    if (opener.isConnected) {
      opener.focus({ preventScroll: true });
    } else {
      // La agenda puede haberse regenerado mientras la ficha estaba abierta.
      const current = [...document.querySelectorAll('.concert-open')]
        .find(button => button.getAttribute('aria-label') === opener.getAttribute('aria-label'));
      (current ?? document.querySelector('.agenda a'))?.focus();
    }
    selected = null;
  });

  // El diálogo nativo gestiona Escape y deja inerte el fondo. Permitir recorrer
  // el contenido con el teclado también cuando la ventana es de poca altura.
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const stops = [close];
    if (content.scrollHeight > content.clientHeight) stops.push(content);
    const buy = content.querySelector('a');
    if (buy) stops.push(buy);
    const index = stops.indexOf(document.activeElement);
    const next = index + (event.shiftKey ? -1 : 1);
    event.preventDefault();
    stops[(next + stops.length) % stops.length].focus();
  });

  return {
    open(concert, past, trigger) {
      selected = concert;
      opener = trigger;
      content.replaceChildren(concertPoster(concert), concertDetails(concert, past));
      dialog.showModal();
      content.scrollTop = 0;
      buyHint.watch(content.querySelector('.concert-tickets a'));
    },
    refresh(day) {
      if (!dialog.open || selected.date >= day) return;
      const details = content.querySelector('.concert-info');
      if (details.contains(document.activeElement)) close.focus({ preventScroll: true });
      details.replaceWith(concertDetails(selected, true));
    }
  };
}

let instance;
export function openConcert(concert, past, trigger) {
  instance ??= createConcertDialog();
  instance.open(concert, past, trigger);
}

export function refreshConcertDialog(day) {
  instance?.refresh(day);
}
