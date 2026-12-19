import { icon, link, node, officialUrl, renderImage } from '../core/dom.js';
import { siteRoot } from '../config/site.js';
import { contact } from '../data/contact.js';
import { managerSocial, social } from '../data/social.js';

function addLink(list, anchor) {
  const item = node('li');
  item.append(anchor);
  list.append(item);
}

function newTab(anchor, label) {
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.setAttribute('aria-label', label + ' (abre en otra pestaña)');
}

function professionalIcon(name) {
  const mark = icon(name);
  mark.querySelector('use').setAttribute('href', new URL('assets/icons/contact.svg#' + name, siteRoot));
  return mark;
}

function brandIcon(id) {
  const brand = node('span', 'network-icon network-' + id);
  brand.append(renderImage({ src: 'assets/icons/' + id + '.svg', alt: '', width: 32, height: 32 }));
  return brand;
}

function internationalNumber(value) {
  const digits = value?.replace(/[\s()-]/g, '');
  return /^\+[1-9]\d{6,14}$/.test(digits) ? digits : '';
}

function renderContact(list, { name, phone, phoneLabel, emails = [], whatsapp }) {
  const call = internationalNumber(phone);
  const chat = internationalNumber(whatsapp);
  if (call) {
    const button = link('', 'tel:' + call, 'button call-button');
    const label = node('span', '', 'Llamar');
    label.append(node('span', 'phone-number', phoneLabel || phone));
    button.append(professionalIcon('phone'), label);
    button.setAttribute('aria-label', 'Llamar a ' + name + ' al ' + (phoneLabel || phone));
    addLink(list, button);
  }
  if (chat) {
    const button = link('WhatsApp', 'https://wa.me/' + chat.slice(1), 'button button--outline');
    button.prepend(brandIcon('whatsapp'));
    newTab(button, 'WhatsApp de ' + name);
    addLink(list, button);
  }
  for (const email of emails) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) continue;
    const mail = link('', 'mailto:' + encodeURIComponent(email).replace('%40', '@'), 'contact-email');
    const [account, domain] = email.split('@');
    const address = node('span', '', account);
    address.append(node('wbr'), '@' + domain);
    mail.append(professionalIcon('email'), address);
    addLink(list, mail);
  }
  list.hidden = !list.childElementCount;
}

function renderSocial(list, profiles, owner) {
  for (const { id, label, url } of profiles) {
    const href = officialUrl(url);
    if (!href || !label || new URL(href).pathname === '/') continue;
    const anchor = link(label, href, 'social-profile');
    anchor.prepend(brandIcon(id));
    anchor.append(icon('diagonal'));
    newTab(anchor, label + ' de ' + owner);
    addLink(list, anchor);
  }
  list.parentElement.hidden = !list.childElementCount;
}

export function init() {
  document.querySelector('#manager-name').textContent = contact.name;
  renderContact(document.querySelector('#contact-management'), contact);
  renderSocial(document.querySelector('#manager-social'), managerSocial, contact.name);
  renderSocial(document.querySelector('#contact-social'), social, 'Manuel Martínez');
}
