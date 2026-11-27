(() => {
  document.querySelectorAll('.ty-outfits').forEach(gallery => {
  let drag;
  gallery.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = {x:e.clientX, scroll:gallery.scrollLeft};
    gallery.setPointerCapture(e.pointerId);
    gallery.classList.add('dragging');
  });
  gallery.addEventListener('pointermove', e => {
    if (drag) gallery.scrollLeft = drag.scroll + drag.x - e.clientX;
  });
  const end = () => {drag = null; gallery.classList.remove('dragging');};
  gallery.addEventListener('pointerup', end);
  gallery.addEventListener('pointercancel', end);
  gallery.addEventListener('keydown', e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    gallery.scrollBy({left:(e.key === 'ArrowRight' ? 1 : -1)*320,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  });
  });
})();
