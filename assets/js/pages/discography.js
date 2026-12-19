import { node, link } from '../core/dom.js';
import { albums, artistUrl, singles, collaborations } from '../data/albums.js';
import { albumCard, albumCover } from '../components/album.js';
import { carousel } from '../components/carousel.js';
import { trackList } from '../components/tracks.js';
import { playerManager } from '../components/player.js';

export function init() {
  const root = document.querySelector('#album-list');
  if (!albums.length) return;
  const shelf = node('section', 'record-shelf');
  const display = node('div', 'record-display');
  const info = node('div', 'record-info');
  const cards = albums.map(albumCard);
  info.append(...cards);
  shelf.append(display, info);
  const tracks = node('section', 'record-tracks');
  const heading = node('h2');
  let selected = 0;
  const player = playerManager(() => select(selected));
  const lists = albums.map(album => trackList(album.tracks, player, album));
  tracks.append(heading, ...lists);
  root.append(shelf, tracks);

  function select(index) {
    selected = index;
    heading.textContent = 'Canciones de «' + albums[index].title + '»';
    cards.forEach((card, i) => {
      card.inert = i !== index;
      card.classList.toggle('selected', i === index);
      // Mantener el iframe en su nodo original conserva la escucha manual.
      lists[i].hidden = i !== index && !lists[i].contains(player.active() ?? null);
      lists[i].classList.toggle('previous-list', i !== index);
    });
  }
  carousel(shelf, display, albums, albumCover, select);

  function group(title, songs) {
    if (!songs.length) return;
    const section = node('section', 'record-group');
    section.append(node('h2', '', title), trackList(songs, player));
    root.append(section);
  }
  group('Canciones destacadas', albums.flatMap(album => (album.featured ?? []).map(number =>
    ({ ...album.tracks[number - 1], cover: album.cover, note: album.title, trackNumber: number }))));
  group('Sencillos', singles);
  group('Colaboraciones', collaborations);
  root.append(link('Manuel Martínez en Spotify', artistUrl, 'text-link artist-link'));
  document.querySelector('#album-intro').hidden = true;
  root.hidden = false;
}
