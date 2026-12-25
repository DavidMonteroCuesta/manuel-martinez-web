import { setupNavigation } from './components/navigation.js';
import { setupConsent } from './components/consent.js';
import { siteRoot } from './config/site.js';

const header = document.querySelector('[data-header]');
if (header) setupNavigation(header);
const year = document.querySelector('[data-copyright-year]');
if (year) year.textContent = new Date().getFullYear();
setupConsent();

const entries = {
  inicio: () => import('./pages/agenda.js'),
  conciertos: () => import('./pages/agenda.js'),
  discografia: () => import('./pages/discography.js'),
  media: () => import('./pages/media.js'),
  musicos: () => import('./pages/musicians.js'),
  contacto: () => import('./pages/contact.js')
};

// En un servidor estático, aplica la misma configuración que el lanzador de Windows.
async function mediaEnabled() {
  try {
    const response = await fetch(new URL('./config/features.json', import.meta.url), { cache: 'no-store' });
    return response.ok && (await response.json()).mediaEnabled === true;
  } catch {
    return false;
  }
}

async function start() {
  const page = document.body.dataset.page;
  if (page === 'media' && !document.body.hasAttribute('data-media-enabled')) {
    if (!(await mediaEnabled())) {
      location.replace(siteRoot.href);
      return;
    }
    document.body.dataset.mediaEnabled = '';
  }

  if (entries[page]) {
    const { init } = await entries[page]();
    init();
  }
}

// Los enlaces opcionales no retrasan la carga de agenda, discografía ni contacto.
const templates = document.querySelectorAll('template[data-media]');
if (templates.length) {
  mediaEnabled().then(enabled => {
    for (const template of templates) {
      if (enabled) template.replaceWith(template.content);
      else template.remove();
    }
  });
}

start();
