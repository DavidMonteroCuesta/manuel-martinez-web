export function swipe(element, move) {
  let start;
  element.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  element.addEventListener('touchcancel', () => { start = null; });
  element.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const x = start.clientX - end.clientX;
    const y = start.clientY - end.clientY;
    if (Math.abs(x) > Math.max(38, Math.abs(y) * 1.4)) move(Math.sign(x));
    start = null;
  });
}
