(() => {
  const notes = document.getElementById('notes');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const running = new Map();
  // Keep headings separate from their following copy without losing emphasis.
  notes.querySelectorAll('.steps li, figcaption:has(b)').forEach(element => {
    Array.from(element.childNodes).forEach(node => {
      if (node.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) return;
      const copy = document.createElement('span');
      copy.className = 'analysis-copy';
      node.replaceWith(copy);
      copy.append(node);
    });
  });
  const selector = 'h1,h2,h3,p,small,.section-title > span,.steps b,figcaption > b,.analysis-copy,figcaption:not(:has(b)),.cue > b,summary,.end a,.analysis-image';
  function restore(element) {
    const state = running.get(element);
    if (!state) return;
    running.delete(element);
    state.animations.forEach(animation => animation.cancel());
    if (state.text !== undefined) element.textContent = state.text;
  }
  function reveal(element, delay) {
    element.classList.remove('analysis-pending');
    if (element.matches('.analysis-image')) {
      const picture = element.querySelector('img');
      if (!picture || reduced.matches) return;
      const state = {animations:[picture.animate([
        {transform:'translateY(80px)',opacity:0},
        {transform:'translateY(0)',opacity:1}
      ],{duration:1200,delay:delay+180,easing:'cubic-bezier(.25,.65,.3,1)',fill:'both'})]};
      running.set(element,state);
      state.animations[0].finished.then(()=>{
        if (running.get(element)===state) restore(element);
      }).catch(()=>{});
      return;
    }
    if (reduced.matches || !element.firstChild || element.children.length) return;
    const text = element.textContent;
    if (element.matches('h1,h2,h3,.steps b,figcaption > b,.cue > b')) {
      const inner=document.createElement('span');
      inner.className='analysis-heading-inner';
      inner.textContent=text;
      element.replaceChildren(inner);
      const state={text,animations:[inner.animate([
        {transform:'translateY(60px)',opacity:0},
        {transform:'translateY(0)',opacity:1}
      ],{duration:1000,delay,easing:'cubic-bezier(.25,.65,.3,1)',fill:'both'})]};
      running.set(element,state);
      state.animations[0].finished.then(()=>{
        if(running.get(element)===state) restore(element);
      }).catch(()=>{});
      return;
    }
    const node = element.firstChild;
    const range = document.createRange();
    const lines = [];
    let lastTop;
    for (let i=0;i<text.length;i++) {
      range.setStart(node,i);range.setEnd(node,i+1);
      const top = range.getBoundingClientRect().top;
      if (lastTop === undefined || Math.abs(lastTop-top)>2) {lines.push('');lastTop=top;}
      lines[lines.length-1] += text[i];
    }
    const state = {text,animations:[]};
    running.set(element,state);
    element.replaceChildren(...lines.map((line,index) => {
      const mask = document.createElement('span');mask.className='analysis-line';
      const inner = document.createElement('span');inner.className='analysis-line-inner';inner.textContent=line;
      mask.append(inner);
      state.animations.push(inner.animate([
        {transform:'translateY(35px)',opacity:0},
        {transform:'translateY(0)',opacity:1}
      ],{duration:1000,delay:delay+120+index*100,easing:'cubic-bezier(.25,.65,.3,1)',fill:'both'}));
      return mask;
    }));
    Promise.all(state.animations.map(animation=>animation.finished)).then(()=>{
      if (running.get(element)===state) restore(element);
    }).catch(()=>{});
  }
  // Re-arm only outside the actual viewport, not when crossing the inset trigger line.
  const exitObserver = new IntersectionObserver(entries => {
    entries.filter(entry=>!entry.isIntersecting).forEach(entry=>{
      restore(entry.target);
      entry.target.classList.add('analysis-pending');
    });
  });
  let observer;
  function createObserver() {
    observer=new IntersectionObserver(entries => {
    entries.filter(entry=>entry.isIntersecting && entry.target.classList.contains('analysis-pending') && !entry.target.closest('[hidden]'))
      .sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top || a.boundingClientRect.left-b.boundingClientRect.left)
      .forEach((entry,index)=>reveal(entry.target,Math.min(index*70,210)));
    },{rootMargin:`0px 0px -${Math.round(innerHeight*.15)}px 0px`,threshold:0});
  }
  function reset() {
    observer?.disconnect();
    exitObserver.disconnect();
    Array.from(running.keys()).forEach(restore);
    notes.querySelectorAll('.analysis-pending').forEach(element=>element.classList.remove('analysis-pending'));
  }
  function prepare(resize=false) {
    if (reduced.matches || document.getElementById('detail').hidden) return;
    createObserver();
    notes.querySelectorAll(selector).forEach(element=>{
      if (element.closest('[hidden]')) return;
      // Existing on-screen text stays stable when the viewport or gallery reflows.
      const rect=element.getBoundingClientRect();
      const visible=rect.top<innerHeight && rect.bottom>0 && rect.height>0;
      if (!resize || !visible) element.classList.add('analysis-pending');
      observer.observe(element);
      exitObserver.observe(element);
    });
  }
  window.analysisReveal={reset,prepare};
  // The final caption/footer cannot reach the inset trigger line at the document end.
  window.addEventListener('scroll',()=>{
    if (reduced.matches || document.getElementById('detail').hidden ||
        scrollY+innerHeight<document.documentElement.scrollHeight-2) return;
    notes.querySelectorAll('.analysis-pending').forEach(element=>{
      const rect=element.getBoundingClientRect();
      if (!element.closest('[hidden]') && rect.height>0 && rect.top<innerHeight && rect.bottom>0) reveal(element,0);
    });
  },{passive:true});
  window.addEventListener('resize',()=>{reset();prepare(true);});
  reduced.addEventListener('change',()=>{reset();prepare(true);});
})();
