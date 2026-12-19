import { artist } from '../data/artist.js';
import { node, renderImage } from '../core/dom.js';
import { ticketInfo } from './tickets.js';
import { tourLogo } from '../data/concerts.js';
import { openConcert } from './concert-dialog.js';

const calendar = new Intl.DateTimeFormat(artist.locale, {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
});
const todayFormat = new Intl.DateTimeFormat('sv-SE', {
  year: 'numeric', month: '2-digit', day: '2-digit', timeZone: artist.agendaTimeZone
});

export function agendaDay(now = new Date()) {
  return todayFormat.format(now);
}

function validDate(date) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const day = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(day.getTime()) && day.toISOString().slice(0, 10) === date;
}

export function groupConcerts(concerts, now = new Date()) {
  const today = agendaDay(now);
  const ordered = concerts.filter(({ date, city, published, poster }) =>
    published === true && typeof poster === 'string' && poster.trim() && validDate(date) && city)
    .sort((first, second) => first.date.localeCompare(second.date) ||
      (first.time ?? '').localeCompare(second.time ?? ''));

  const groups = { upcoming: [], past: [] };
  for (const concert of ordered) {
    const historical = concert.date < today || concert.status === 'finalizado';
    const group = historical ? groups.past : groups.upcoming;
    group.push(concert);
  }
  groups.past.reverse();
  return groups;
}

function poster({ city, region, province, venue, time }, date, month, day, year) {
  const article = node('article', 'tour-poster');
  const masthead = node('div', 'poster-logo');
  masthead.append(renderImage(tourLogo));

  const location = node('div', 'poster-location');
  const title = node('h3', city.length > 12 ? 'long-city' : '', city);
  location.append(title);
  if (region || province) location.append(node('p', 'poster-region', region || province));

  date.append(node('span', 'poster-day', day + ' de ' + month),
    node('span', 'poster-year', year));
  const place = node('p', 'poster-venue', [venue, time].filter(Boolean).join(' · '));
  article.append(masthead, location, date, place);
  return article;
}

function summary({ city, province, venue, time }, date, month, day, year) {
  const article = node('article', 'concert-card concert-card--compact');
  date.append(node('span', 'concert-day', day), node('span', 'concert-date-label', month + ' ' + year));
  const details = node('div', 'concert-details');
  details.append(node('h3', '', city));
  if (province && province !== city) details.append(node('p', 'concert-location', province));
  const venueTime = [venue, time].filter(Boolean).join(' · ');
  if (venueTime) details.append(node('p', 'concert-location', venueTime));
  article.append(date, details);
  return article;
}

export function concertCard(concert, { compact = false, past = false } = {}) {
  const item = node('li');
  const date = node('time');
  date.dateTime = concert.date;
  const instant = new Date(concert.date + 'T00:00:00Z');
  const label = calendar.format(instant);
  date.setAttribute('aria-label', label);
  const parts = calendar.formatToParts(instant);
  const value = type => parts.find(part => part.type === type).value;
  const render = compact ? summary : poster;
  const card = render(concert, date, value('month'), value('day'), value('year'));
  const info = ticketInfo(concert, label, past);
  if (info) (compact ? card.querySelector('.concert-details') : card).append(info);
  const trigger = node('button', 'concert-open');
  trigger.type = 'button';
  trigger.setAttribute('aria-label', 'Ver concierto en ' + concert.city + ', ' + label);
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.addEventListener('click', () => openConcert(concert, past, trigger));
  card.append(trigger);
  item.append(card);
  return item;
}
