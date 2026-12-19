import { placeholder, siteRoot } from '../config/site.js';

export function node(tag, className = '', text = '') {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

export function officialUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

export function link(label, url, className = 'text-link') {
  const anchor = node('a', className, label);
  anchor.href = url;
  return anchor;
}

export function icon(name) {
  const namespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(namespace, 'svg');
  const use = document.createElementNS(namespace, 'use');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  use.setAttribute('href', new URL(`assets/icons/symbols.svg#${name}`, siteRoot).href);
  svg.append(use);
  return svg;
}

export function renderImage(asset = placeholder) {
  const url = new URL(asset.src, siteRoot);
  const local = url.origin === siteRoot.origin && url.href.startsWith(siteRoot.href);
  const source = local ? asset : placeholder;
  const image = node('img');
  image.src = new URL(source.src, siteRoot).href;
  image.alt = source.alt ?? '';
  image.width = source.width ?? placeholder.width;
  image.height = source.height ?? placeholder.height;
  image.loading = 'lazy';
  image.decoding = 'async';
  return image;
}

export function imageFrame(asset) {
  const frame = node('div', 'frame');
  if (asset?.position) frame.style.setProperty('--position', asset.position);
  frame.append(renderImage(asset));
  return frame;
}
