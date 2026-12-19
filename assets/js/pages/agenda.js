import { homeConcertLimit, siteRoot } from '../config/site.js';
import { agendaDay, concertCard, groupConcerts } from '../components/concert.js';
import { refreshConcertDialog } from '../components/concert-dialog.js';
import { concerts } from '../data/concerts.js';

function fill(list, records, options) {
  list.replaceChildren(...records.map(concert => concertCard(concert, options)));
}

// Comprobar el cartel antes de crear la tarjeta y reutilizar la imagen en la ficha.
const images = new Map();
async function withPoster(concert) {
  let src;
  try {
    src = new URL(concert.poster, siteRoot);
  } catch {
    return null;
  }
  if (!src.href.startsWith(siteRoot.href + 'assets/images/carteles/')) return null;
  let posterImage = images.get(src.href);
  if (!posterImage) {
    posterImage = new Image();
    posterImage.alt = 'Cartel del concierto de Manuel Martínez en ' + concert.city;
    posterImage.fetchPriority = 'low';
    posterImage.src = src.href;
    try {
      await posterImage.decode();
    } catch {
      return null;
    }
    images.set(src.href, posterImage);
  }
  return { ...concert, posterImage };
}

async function verified(records, limit = records.length) {
  const result = [];
  for (let i = 0; i < records.length && result.length < limit;) {
    const batch = records.slice(i, i + limit - result.length);
    result.push(...(await Promise.all(batch.map(withPoster))).filter(Boolean));
    i += batch.length;
  }
  return result;
}

async function renderAgenda(now) {
  const { upcoming, past } = groupConcerts(concerts, now);
  const homeList = document.querySelector('#home-concerts');
  if (homeList) {
    const next = await verified(upcoming.filter(c => !['cancelado', 'aplazado'].includes(c.status)), homeConcertLimit);
    fill(homeList, next, { compact: true });
    document.querySelector('#agenda-empty').hidden = next.length > 0;
    homeList.hidden = !next.length;
    return;
  }

  const [future, previous] = await Promise.all([verified(upcoming), verified(past)]);
  fill(document.querySelector('#upcoming-list'), future);
  fill(document.querySelector('#past-list'), previous, { past: true });
  document.querySelector('#upcoming-group').hidden = !future.length;
  document.querySelector('#past-group').hidden = !previous.length;
  document.querySelector('#concert-intro').hidden = Boolean(future.length || previous.length);
}

export function init() {
  let lastDay;
  async function refresh() {
    const now = new Date();
    const day = agendaDay(now);
    if (day === lastDay) return;
    lastDay = day;
    await renderAgenda(now);
    refreshConcertDialog(day);
  }
  refresh();
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', refresh);
  // Mantener la agenda al día si la página sigue abierta a medianoche.
  window.setInterval(refresh, 60000);
}
