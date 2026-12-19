import { setupLightbox } from '../components/lightbox.js';
import { icon, imageFrame, link, node, officialUrl } from '../core/dom.js';
import { gallery } from '../data/gallery.js';
import { videos } from '../data/videos.js';

function photoItem(photo) {
  const item = node('li');
  const frame = imageFrame(photo);
  const anchor = link('', frame.querySelector('img').src, 'gallery-link');
  const label = node('span', 'gallery-label', photo.title);
  label.append(icon('plus'));
  anchor.dataset.galleryItem = '';
  anchor.dataset.caption = photo.title;
  anchor.append(frame, label);
  item.append(anchor);
  return item;
}

function renderVideos() {
  const list = document.querySelector('#video-list');
  for (const { title, category, url } of videos) {
    const href = officialUrl(url);
    if (!href || !title) continue;
    const item = node('li');
    if (category) item.append(node('p', 'muted', category));
    const anchor = link(title, href);
    anchor.append(icon('diagonal'));
    item.append(anchor);
    list.append(item);
  }

  if (!list.childElementCount) return;
  document.querySelector('#video-empty').hidden = true;
  list.hidden = false;
}

export function init() {
  const list = document.querySelector('#gallery');
  const photos = gallery.filter(({ title, src }) => title && src);
  if (photos.length) {
    list.replaceChildren(...photos.map(photoItem));
    document.querySelector('#gallery-note').hidden = true;
  }
  setupLightbox(list, document.querySelector('#lightbox'));
  renderVideos();
}
