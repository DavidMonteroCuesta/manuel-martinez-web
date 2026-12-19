import { node, link } from '../core/dom.js';
import { allowed, requestPlayer, watchPlayers } from './consent.js';

export function playerManager(onChange) {
  let current, serial = 0;
  watchPlayers(() => {
    if (current && !allowed(current.provider)) {
      current.close();
      onChange();
    }
  });
  function attach(row, track) {
    const spotify = /^(track|album)\/[A-Za-z0-9]{22}$/.test(track.spotify);
    const provider = spotify ? 'spotify' : 'apple';
    const platform = spotify ? 'Spotify' : 'Apple Music';
    const base = spotify ? 'https://open.spotify.com/' : 'https://music.apple.com/es/album/';
    const url = base + (spotify ? track.spotify : track.apple);
    const embed = spotify ? base + 'embed/' + track.spotify : url.replace('music.apple', 'embed.music.apple');
    const actions = node('div', 'song-actions');
    const button = node('button', 'button button--compact');
    const direct = link(platform, url);
    direct.setAttribute('aria-label', track.title + ' en ' + platform);
    direct.target = '_blank';
    direct.rel = 'noopener noreferrer';
    const panel = node('div', 'listen-panel');
    panel.id = 'listen-' + ++serial;
    const clip = node('div', 'listen-clip');
    panel.append(clip);
    button.setAttribute('aria-controls', panel.id);
    function state(open) {
      button.textContent = open ? 'Cerrar' : 'Escuchar';
      button.setAttribute('aria-label', button.textContent + ' · ' + track.title);
      button.setAttribute('aria-expanded', String(open));
      row.classList.toggle('listening', open);
    }
    function close() {
      clip.style.setProperty("--last-height", clip.scrollHeight + "px");
      clip.replaceChildren();
      state(false);
      current = null;
    }
    state(false);
    button.addEventListener('click', () => {
      if (current?.row === row) {
        close();
        onChange();
        return;
      }
      requestPlayer(provider, platform, track.title, () => {
        current?.close();
        const iframe = node('iframe');
        iframe.title = platform + ' · ' + track.title;
        iframe.referrerPolicy = 'no-referrer';
        iframe.allow = 'encrypted-media; fullscreen; picture-in-picture';
        iframe.src = embed;
        iframe.height = spotify ? (track.spotify.startsWith('album/') ? 352 : 152) : 175;
        clip.append(iframe);
        state(true);
        current = { row, close, provider };
        onChange();
      });
    });
    actions.append(button, direct);
    row.append(actions, panel);
  }
  return { attach, active: () => current?.row };
}
