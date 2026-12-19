import { icon, link, node, officialUrl } from '../core/dom.js';

const labels = new Map([
  ['proximamente', 'Próximamente'],
  ['disponible', 'Entradas disponibles'],
  ['ultimas', 'Últimas entradas'],
  ['agotado', 'Entradas agotadas'],
  ['aplazado', 'Aplazado'],
  ['cancelado', 'Cancelado'],
  ['finalizado', 'Finalizado']
]);

export function ticketInfo({ status, ticketUrl, city }, dateLabel, past, details = false) {
  const historical = past && !['cancelado', 'aplazado', 'agotado'].includes(status);
  const state = historical ? 'finalizado' : status;
  const label = labels.get(state);
  if (!details) return label ? node('div', 'concert-status', label) : null;

  // Una URL confirmada basta, salvo que el estado o la fecha impidan la venta.
  const selling = !past && (!status || ['disponible', 'ultimas'].includes(status));
  const url = selling && officialUrl(ticketUrl);
  const info = node('div', 'concert-tickets');
  if (label && state !== 'proximamente') {
    info.append(node('p', 'concert-availability', label));
  }
  if (url) {
    const buy = link('Comprar entradas', url, 'button');
    buy.target = '_blank';
    buy.rel = 'noopener noreferrer';
    buy.prepend(icon('concert-ticket'));
    buy.setAttribute('aria-label', 'Comprar entradas para ' + city + ', ' + dateLabel + ' (abre en otra pestaña)');
    info.append(buy);
  } else if (!past && (selling || status === 'proximamente' || !label)) {
    const notice = node('p', 'concert-notice', 'Venta de entradas próximamente');
    notice.prepend(icon('concert-ticket'));
    info.append(notice);
  }
  return info;
}
