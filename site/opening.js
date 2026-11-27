(() => {
  const root = document.documentElement;
  const opening = document.getElementById('opening');
  if (!root.classList.contains('opening-pending')) { opening.remove(); return; }
  if (reduceMotion.matches) { root.classList.remove('opening-pending'); opening.remove(); return; }
  const home = byId('home'), mast = document.querySelector('.mast');
  const rail = opening.querySelector('.opening-rail');
  const logo = opening.querySelector('.opening-logo');
  let finished = false;
  let expanding = false;
  const animations = [];
  home.inert = mast.inert = true;
  // Use the actual homepage videos, so the final expansion has no video swap.
  const firstPreview = previewFor(films[0]);
  const cards = [firstPreview,...layers.slice(1),layers[0]].map(video => {
    video.pause();
    video.hidden = false;
    const card = document.createElement('div');
    card.className = 'opening-card';
    card.append(video);
    rail.append(card);
    return card;
  });
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const video = entry.target.firstChild;
      if (entry.isIntersecting) playPreview(video); else video.pause();
    }
  }, {root:opening, rootMargin:'100px 0px'});
  cards.forEach(card => observer.observe(card));
  function finish(reveal = true) {
    if (finished) return;
    finished = true;
    observer.disconnect();
    animations.forEach(a => a.cancel());
    layers.forEach(video => motion.append(video));
    firstPreview.pause();
    firstPreview.removeAttribute('src');
    firstPreview.load();
    home.inert = mast.inert = false;
    root.classList.remove('opening-pending','opening-expanding');
    opening.remove();
    window.removeEventListener('wheel', block, true);
    window.removeEventListener('touchmove', block, true);
    window.removeEventListener('keydown', key, true);
    window.removeEventListener('hashchange', route);
    window.removeEventListener('resize', resized);
    reduceMotion.removeEventListener('change', reduced);
    if (page === 'main') {
      if (!expanding) selectFilm(0);
    } else layers.forEach(v => {v.hidden = true; v.pause();});
  }
  function block(e) { if (e.cancelable) e.preventDefault(); e.stopImmediatePropagation(); }
  function key(e) { if (e.key === 'Escape') {block(e);finish();} else if (['Tab',' ','ArrowDown','ArrowUp','PageDown','PageUp','Home','End'].includes(e.key)) block(e); }
  function route() { finish(false); }
  function resized() { finish(); }
  function reduced() { if (reduceMotion.matches) finish(false); }
  window.addEventListener('wheel',block,{capture:true,passive:false});
  window.addEventListener('touchmove',block,{capture:true,passive:false});
  window.addEventListener('keydown',key,true);
  window.addEventListener('hashchange',route);
  window.addEventListener('resize',resized);
  reduceMotion.addEventListener('change',reduced);
  async function animate(el,frames,options) {
    if (finished) throw new Error('Opening completed');
    const animation = el.animate(frames,{fill:'forwards',...options});
    animations.push(animation);
    await animation.finished;
  }
  async function run() {
    opening.dataset.stage = 'logo';
    await animate(logo,[{transform:'translateY(115%)',opacity:0},{transform:'translateY(0)',opacity:1}],{duration:750,easing:'cubic-bezier(.22,.75,.2,1)'});
    await animate(logo,[{transform:'translateY(0)',opacity:1},{transform:'translateY(-115%)',opacity:0}],{delay:250,duration:500,easing:'cubic-bezier(.55,0,.3,1)'});
    opening.querySelector('.opening-logo-mask').hidden = true;
    opening.dataset.stage = 'reel';
    rail.style.visibility = 'visible';
    await animate(rail,[{opacity:0},{opacity:1}],{duration:300});
    const distance = cards.at(-1).offsetTop - cards[0].offsetTop;
    await animate(rail,[{transform:'translateY(0)'},{transform:`translateY(-${distance}px)`}],{duration:4000,easing:'cubic-bezier(.58,0,.25,1)'});
    opening.dataset.stage = 'expand';
    const last = cards.at(-1);
    // Other cards have finished moving off screen; hide them before expanding.
    cards.slice(0,-1).forEach(card => {card.style.visibility='hidden';card.firstChild.pause();});
    selectFilm(0);
    expanding = true;
    root.classList.add('opening-expanding');
    playPreview(last.firstChild);
    await animate(last,[{transform:'scale(1)'},{transform:'scale(1.388888889)'}],{duration:1100,easing:'cubic-bezier(.22,.75,.2,1)'});
    finish();
  }
  run().catch(() => finish());
})();
