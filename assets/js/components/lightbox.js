export function setupLightbox(gallery, dialog) {
  if (typeof dialog?.showModal !== 'function') return;

  const items = [...gallery.querySelectorAll('[data-gallery-item]')];
  if (!items.length) return;

  const image = dialog.querySelector('.lightbox-image');
  const caption = dialog.querySelector('#lightbox-caption');
  const close = dialog.querySelector('[data-lightbox-close]');
  const previous = dialog.querySelector('[data-lightbox-prev]');
  const next = dialog.querySelector('[data-lightbox-next]');
  let index = 0;
  let opener;

  function show(position) {
    index = (position + items.length) % items.length;
    const item = items[index];
    const thumbnail = item.querySelector('img');
    image.src = item.href;
    image.alt = thumbnail.alt;
    image.width = thumbnail.width;
    image.height = thumbnail.height;
    caption.textContent = `${item.dataset.caption} · ${index + 1} de ${items.length}`;
  }

  previous.hidden = next.hidden = items.length < 2;
  for (const [position, item] of items.entries()) {
    item.setAttribute('aria-haspopup', 'dialog');
    item.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      opener = item;
      show(position);
      dialog.showModal();
      close.focus();
    });
  }

  previous.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => opener?.focus());
  dialog.addEventListener('keydown', (event) => {
    if (items.length < 2) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
}
