(() => {
  const el = id => document.getElementById(id);
  const video = el('feature');
  const screen = el('screening');
  const seek = el('timeline-seek');
  const qualityButtons = [...document.querySelectorAll('[data-quality]')];
  let film = '', quality = '1080', maxResolution = 1080, pending = null, resumeAfterScrub = false;
  let markerDrag = null;
  let scrubTime = null;
  let panelTimer = null, lastAudibleVolume = 1;
  const dragHandle = el('timeline-drag-handle');
  const clock = value => {
    const seconds = Math.max(0, Math.floor(Number.isFinite(value) ? value : 0));
    return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  };
  function updateProgress() {
    const duration = Number.isFinite(video.duration) ? video.duration : 0;
    const time = scrubTime !== null ? scrubTime : pending ? pending.time : video.currentTime;
    seek.max = duration || 100;
    seek.value = time;
    seek.disabled = !duration || !!pending;
    seek.setAttribute('aria-valuetext', clock(time) + ' / ' + clock(duration));
    el('timeline-current').textContent = clock(time);
    el('timeline-total').textContent = clock(duration);
    el('timeline-cursor').style.left = (duration ? time / duration * 100 : 0) + '%';
  }
  function updatePlayback() {
    const paused = pending ? !pending.play : video.paused;
    el('player-state-icon').className = paused ? 'is-play-icon' : 'is-pause-icon';
    el('player-state-text').textContent = paused ? 'Play' : 'Pause';
    el('player-toggle').setAttribute('aria-label', paused ? '播放' : '暂停');
  }
  function start() {
    video.play().catch(() => updatePlayback());
  }
  function togglePlayback() {
    if (pending) { pending.play = !pending.play; updatePlayback(); return; }
    if (video.paused) start(); else video.pause();
  }
  function panel(id, open) {
    el(id + '-panel').hidden = !open;
    el(id + '-toggle').closest('.player-option').classList.toggle('is-open',open);
    el(id + '-toggle').setAttribute('aria-expanded', String(open));
  }
  function closePanels() {
    clearTimeout(panelTimer);
    panel('quality', false);
    panel('volume', false);
  }
  function openPanel(name) {
    clearTimeout(panelTimer);
    if (!el(name + '-panel').hidden) return;
    closePanels();
    panel(name, true);
  }
  for (const name of ['quality', 'volume']) {
    const option = el(name + '-toggle').closest('.player-option');
    option.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') openPanel(name);
    });
    option.addEventListener('pointerleave', event => {
      if (event.pointerType === 'mouse') panelTimer = setTimeout(() => {
        if (!option.matches(':hover')) closePanels();
      }, 400);
    });
    option.addEventListener('focusin', () => openPanel(name));
    option.addEventListener('focusout', event => {
      if (!option.contains(event.relatedTarget)) closePanels();
    });
  }
  el('quality-toggle').onclick = () => openPanel('quality');
  el('volume-toggle').onclick = () => {
    if (video.muted || video.volume === 0) {
      if (video.volume === 0) video.volume = lastAudibleVolume;
      video.muted = false;
    } else video.muted = true;
    openPanel('volume');
  };
  document.addEventListener('pointerdown', event => {
    if (!event.target.closest('.player-option')) closePanels();
  });
  screen.addEventListener('keydown', event => {
    if (event.key === 'Escape') closePanels();
  });
  function qualityLabel() {
    qualityButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.quality === quality)));
    el('quality-panel').style.setProperty('--quality-stop', (qualityButtons.filter(button=>!button.hidden).findIndex(button => button.dataset.quality === quality) * 28 + 14) + 'px');
    el('quality-toggle').setAttribute('aria-label', '视频清晰度：' + (quality === 'auto' ? '自动' : quality + 'p'));
  }
  function sourceFor(value) {
    const requested = value === 'auto'
      ? (navigator.connection?.saveData ? '480' : String(maxResolution))
      : value;
    const resolution = String(Math.min(Number(requested),maxResolution));
    return 'assets/' + film + '-' + (resolution === '1080' ? 'hd' : resolution) + '.mp4';
  }
  for (const button of qualityButtons) button.onclick = () => {
    const value = button.dataset.quality;
    closePanels();
    if (value === quality) return;
    const snapshot = {time:pending ? pending.time : video.currentTime, play:pending ? pending.play : !video.paused};
    quality = value;
    qualityLabel();
    const source = sourceFor(value);
    if (video.currentSrc === new URL(source, location.href).href) return;
    pending = snapshot;
    el('player-status').textContent = '正在切换清晰度…';
    video.src = source;
    updateProgress();
  };
  video.addEventListener('loadedmetadata', () => {
    if (pending) {
      const state = pending;
      pending = null;
      video.currentTime = Math.min(state.time, Math.max(0, video.duration - .05));
      if (state.play) start();
    }
    el('player-status').textContent = '';
    updateProgress();
    updatePlayback();
  });
  video.addEventListener('error', () => {
    el('player-status').textContent = '视频暂时无法加载，请切换清晰度后重试。';
    pending = null;
    updatePlayback();
  });
  ['timeupdate', 'durationchange', 'seeked'].forEach(name => video.addEventListener(name, updateProgress));
  ['play', 'pause', 'ended'].forEach(name => video.addEventListener(name, updatePlayback));
  el('player-toggle').onclick = togglePlayback;
  video.addEventListener('click', togglePlayback);
  seek.addEventListener('pointerdown', () => {
    scrubTime = video.currentTime;
    resumeAfterScrub = !video.paused;
    video.pause();
    screen.classList.add('scrubbing');
  });
  seek.addEventListener('input', () => {
    if (Number.isFinite(video.duration)) {
      if (scrubTime !== null) scrubTime = Number(seek.value);
      else video.currentTime = Number(seek.value);
    }
    updateProgress();
  });
  function finishScrub() {
    if (scrubTime !== null && Number.isFinite(video.duration)) {
      video.currentTime = Math.max(0, Math.min(video.duration, scrubTime));
    }
    scrubTime = null;
    markerDrag = null;
    screen.classList.remove('scrubbing');
    if (resumeAfterScrub) start();
    resumeAfterScrub = false;
    updateProgress();
  }
  dragHandle.addEventListener('pointerdown', event => {
    if (event.button !== 0 || pending || !Number.isFinite(video.duration)) return;
    event.preventDefault();
    event.stopPropagation();
    const bounds = el('film-timeline').getBoundingClientRect();
    markerDrag = {pointer:event.pointerId, width:bounds.width, x:event.clientX, time:video.currentTime};
    scrubTime = video.currentTime;
    resumeAfterScrub = !video.paused;
    video.pause();
    screen.classList.add('scrubbing');
    dragHandle.setPointerCapture(event.pointerId);
  });
  dragHandle.addEventListener('pointermove', event => {
    if (!markerDrag || event.pointerId !== markerDrag.pointer) return;
    const time = markerDrag.time + (event.clientX-markerDrag.x) / markerDrag.width * video.duration;
    scrubTime = Math.max(0, Math.min(video.duration, time));
    updateProgress();
  });
  dragHandle.addEventListener('lostpointercapture', finishScrub);
  window.addEventListener('pointerup', finishScrub);
  window.addEventListener('pointercancel', finishScrub);
  seek.addEventListener('change', finishScrub);
  function updateVolume() {
    const level = video.muted ? 0 : video.volume;
    if (level > 0) lastAudibleVolume = level;
    el('volume-range').value = level;
    el('volume-value').textContent = Math.round(level * 100) + '%';
    el('volume-panel').style.setProperty('--volume-level', (level * 100) + '%');
    el('volume-panel').style.setProperty('--volume-ratio', level);
    el('volume-toggle').setAttribute('aria-label', (level ? '静音，当前音量：' : '恢复声音，当前音量：') + Math.round(level * 100) + '%');
    el('volume-toggle').setAttribute('aria-pressed', String(!level));
    el('volume-toggle').classList.toggle('muted', !level);
  }
  el('volume-range').oninput = event => {
    video.muted = false;
    video.volume = Number(event.target.value);
  };
  video.addEventListener('volumechange', updateVolume);
  el('fullscreen-toggle').onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (screen.requestFullscreen) await screen.requestFullscreen();
      else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
    } catch (_) { el('player-status').textContent = '当前窗口暂不支持全屏播放。'; }
  };
  document.addEventListener('fullscreenchange', () => {
    el('fullscreen-toggle').setAttribute('aria-label', document.fullscreenElement ? '退出全屏' : '全屏播放');
  });
  window.filmPlayer = {
    setFilm(id, maximum = 1080) {
      scrubTime = null;
      film = id;
      maxResolution = maximum;
      quality = String(maxResolution);
      qualityButtons.forEach(button=>{button.hidden = button.dataset.quality !== 'auto' && (Number(button.dataset.quality)>maxResolution || (button.dataset.quality==='720' && maxResolution===1080));});
      pending = null;
      resumeAfterScrub = false;
      markerDrag = null;
      screen.classList.remove('scrubbing');
      closePanels();
      qualityLabel();
      el('player-status').textContent = '';
      document.querySelector('.filmstrip').style.backgroundImage = 'url("assets/' + id + '-timeline.jpg")';
      video.src = sourceFor(quality);
      video.muted = false;
      updateVolume();
      updateProgress();
      start();
    },
    leave() {
      scrubTime = null;
      pending = null;
      resumeAfterScrub = false;
      markerDrag = null;
      screen.classList.remove('scrubbing');
      video.pause();
      closePanels();
      if (document.fullscreenElement === screen) document.exitFullscreen().catch(() => {});
    }
  };
})();
