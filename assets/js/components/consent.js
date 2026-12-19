import { siteRoot } from '../config/site.js';
import { node } from '../core/dom.js';

// Solo preferencias del navegador. Un cambio de finalidades requiere otra versión.
const key = 'mm.reproductores.v1';
const lifetime = 180 * 24 * 60 * 60 * 1000;
let memory;
let dialog;
let pending;

function choices() {
  let saved = memory;
  if (!saved) {
    try {
      saved = JSON.parse(localStorage.getItem(key));
    } catch {
      return {};
    }
  }
  if (!saved) return {};
  const age = Date.now() - saved.at;
  if (Number.isSafeInteger(saved.at) && age >= 0 && age < lifetime &&
      typeof saved.spotify === 'boolean' && typeof saved.apple === 'boolean') return saved;
  memory = undefined;
  try { localStorage.removeItem(key); } catch { /* Almacenamiento restringido. */ }
  return {};
}

export function allowed(provider) {
  return choices()[provider] === true;
}

// Revalidar también al volver desde la caché del navegador y al retirar permisos en otra pestaña.
export function watchPlayers(check) {
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) check();
  });
  window.addEventListener('pageshow', check);
  document.addEventListener('visibilitychange', check);
  document.addEventListener('mm-preferences', check);
}

function save(spotify, apple) {
  const value = { at: Date.now(), spotify, apple };
  try {
    localStorage.setItem(key, JSON.stringify(value));
    memory = undefined;
  } catch {
    // Si no se puede actualizar una decisión anterior, intentar retirarla.
    try { localStorage.removeItem(key); } catch { /* Sin acceso al almacenamiento. */ }
    memory = value;
  }
  document.dispatchEvent(new Event('mm-preferences'));
}

function createDialog() {
  const box = node('dialog', 'player-consent');
  box.setAttribute('aria-labelledby', 'consent-title');
  box.setAttribute('aria-describedby', 'consent-request consent-info');
  box.innerHTML = `
    <div class="consent-heading">
      <h2 id="consent-title">Configuración de cookies</h2>
      <button type="button" class="button button--outline button--compact" autofocus>Cerrar</button>
    </div>
    <p id="consent-request"></p>
    <p id="consent-info">El reproductor recibe tu IP y datos del navegador. Puede usar cookies para reproducir música y medir el uso del servicio. Puedes navegar sin aceptarlas.</p>
    <p>Recordamos tu elección hasta 180 días en este navegador. Puedes cambiarla en el pie de página. <a target="_blank" rel="noopener noreferrer">Política de cookies (nueva pestaña)</a>.</p>
    <fieldset>
      <legend>Permitir reproductores externos</legend>
      <label><input type="checkbox" name="spotify"> Spotify</label>
      <label><input type="checkbox" name="apple"> Apple Music</label>
    </fieldset>
    <div class="consent-actions">
      <button type="button" class="button" data-choice="all">Aceptar todas</button>
      <button type="button" class="button" data-choice="none">Rechazar todas</button>
      <button type="button" class="button button--outline" data-choice="custom">Guardar selección</button>
    </div>`;
  box.querySelector('a').href = new URL('pages/legal/cookies.html', siteRoot);
  box.querySelector('.consent-heading button').addEventListener('click', () => box.close());
  box.addEventListener('close', () => { if (!box.open) pending = undefined; });
  box.querySelector('.consent-actions').addEventListener('click', event => {
    const action = event.target.dataset.choice;
    if (!action) return;
    const selected = name => action === 'all' ||
      (action === 'custom' && box.querySelector('input[name="' + name + '"]').checked);
    const request = pending;
    pending = undefined;
    save(selected('spotify'), selected('apple'));
    box.close();
    if (request && allowed(request.provider)) request.load();
  });
  document.body.append(box);
  return box;
}

function configure(request) {
  dialog ??= createDialog();
  pending = request;
  const settings = choices();
  for (const input of dialog.querySelectorAll('input')) {
    input.checked = settings[input.name] === true;
  }
  dialog.querySelector('#consent-request').textContent = request
    ? 'Para escuchar «' + request.title + '» aquí, permite ' + request.platform + '.'
    : 'Elige qué servicios podrán cargarse cuando pulses «Escuchar».';
  dialog.showModal();
  dialog.scrollTop = 0;
}

export function requestPlayer(provider, platform, title, load) {
  if (allowed(provider)) load();
  else configure({ provider, platform, title, load });
}

export function setupConsent() {
  for (const button of document.querySelectorAll('[data-cookie-settings]')) {
    button.hidden = false;
    button.addEventListener('click', () => configure());
  }
}
