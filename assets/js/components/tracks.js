import { node, renderImage } from '../core/dom.js';

export function trackList(tracks, player, album) {
  const list = node('ul', 'record-list');
  list.setAttribute('role', 'list');
  if (album) list.setAttribute('aria-label', album.title);
  tracks.forEach((track, i) => {
    const row = node('li', 'song');
    if (album) row.dataset.album = album.title;
    const number = album ? i + 1 : track.trackNumber;
    if (number) {
      row.classList.add("numbered-song");
      row.append(node("span", album ? "muted track-no" : "muted track-no mobile-only", String(number).padStart(2, "0")));
    }
    const image = renderImage(album?.cover ?? track.cover);
    image.alt = '';
    const info = node('div', 'track-info');
    info.append(node('h3', '', track.title));
    if (number) info.append(node('span', 'muted duration mobile-only', track.duration));
    if (track.note) info.append(node('p', 'muted', track.note));
    row.append(image, info, node('span', 'muted duration', track.duration));
    player.attach(row, track);
    list.append(row);
  });
  return list;
}
