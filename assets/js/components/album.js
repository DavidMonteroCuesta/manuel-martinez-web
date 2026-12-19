import { node, link, officialUrl, imageFrame } from '../core/dom.js';

export function albumCover(album) {
  const frame = imageFrame({ ...album.cover, alt: 'Portada de ' + album.title });
  const image = frame.firstElementChild;
  image.loading = 'eager';
  image.addEventListener('error', () => frame.replaceChildren(imageFrame().firstElementChild), { once: true });
  return frame;
}

export function albumCard(album) {
  const card = node('div', 'record-copy');
  card.append(node('p', 'kicker', album.date), node('h2', '', album.title),
    node('p', 'muted', album.description));
  const links = node('div', 'album-platforms');
  // Botones visibles: Spotify relleno y el resto con contorno.
  for (const { label, url } of album.platforms) {
    if (officialUrl(url)) {
      links.append(link(label, url, label === 'Spotify' ? 'button button--compact' : 'button button--compact button--outline'));
    }
  }
  card.append(links);
  return card;
}
