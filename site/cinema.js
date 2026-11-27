const films = [
  {id:"witch", title:"女巫的秘密", type:"奇幻短片", tag:"奇幻剧情短片", length:"01:15", seconds:74.977, listFrames:9, poster:"witch-clean-poster", media:"witch-clean", preview:"witch-clean-preview", line:"红发魔女为夺回被封印的力量，通过昔日老师的乌鸦找到一名小女巫。她将乌鸦石化，逼问老师的下落，却意外唤醒小女巫的记忆，发现眼前人正是自己寻找多年的老师。", synopsis:"为夺回被封印的力量，红发魔女一直寻找昔日的老师，并在一座古老小镇中发现了老师的乌鸦。她将乌鸦石化，逼问守在它身边的小女巫，却意外唤醒了女孩被封印的记忆。女孩恢复了老女巫的真实身份，这对反目多年的师徒终于再次相遇，一场魔法对决即将展开。"},
  {id:"tomorrow", title:"Tomorrow is yours", type:"运动影像", tag:"运动品牌概念片", length:"01:46", seconds:106.347, listFrames:13, poster:"tomorrow-hd", homePreview:"tomorrow-boxing-hd", homePoster:"boxing-hd", line:"短片串联越野跑、拳击、骑行、滑板、网球与高山瑜伽，展现运动者在自然与都市间不断挑战自我的姿态。融合硬核的户外运动与都市潮流美学，传递打破常规、探索未知的精神。", synopsis:"以 SALOMON 为创作对象，串联森林越野、荒漠越野、拳馆搏击、公路骑行、街头滑板、红土网球与高山瑜伽七种运动场景，融合户外力量与都市潮流，在运动中探索自我与未知。"},
  {"id": "xian", "title": "山河长安", "type": "城市宣传片", "tag": "城市文旅宣传片", "length": "01:20", "seconds": 80.16, "listFrames": 10, "poster": "xian-clean-poster", "media": "xian-clean", "preview": "xian-clean-preview", "listSprite": "xian-clean", "line": "从山河风貌、城市地标与人文记忆三个维度选取镜头，展现西安自然、城市与文化交织的面貌。", "synopsis": "从山河风貌、城市地标与人文记忆三个维度选取镜头，展现西安自然、城市与文化交织的面貌\n\n# 山河：秦岭山脉、中江兆麦田\n# 城池：大雁塔、城墙永宁门、钟楼、鼓楼、昆明池、浐灞彩虹桥\n# 人文：丝绸之路、兵马俑、秦腔吹火、秦腔水袖、火壶"},
  {"id": "lingjing", "title": "灵境 AI · 新功能发布", "type": "产品功能宣传片", "tag": "产品功能宣传片", "length": "00:42", "seconds": 42.38, "listFrames": 5, "poster": "lingjing-clean-poster", "preview": "lingjing-clean-preview", "media": "lingjing-clean", "listSprite": "lingjing-clean", "maxResolution": 720, "line": "短片围绕灵境 AI 的电商大师、画质增强、字幕擦除与图片标注等新功能，多场景直观呈现各项功能的创作效果。", "synopsis": "短片围绕灵境 AI 的电商大师、画质增强、字幕擦除与图片标注等新功能，多场景直观呈现各项功能的创作效果。"},
  {id:"debt", title:"债", type:"武侠短片", tag:"武侠短片", length:"01:14", seconds:74.49, listFrames:9, poster:"debt-poster", preview:"debt-preview", line:"侠客陆沉舟寻仇而来，却发现杀兄仇人韩九已双目失明，并将自己的侄子抚养长大。追兵突至，两人并肩御敌；血战之后，为不让侄子再次失去亲人，陆沉舟最终选择放过韩九。", synopsis:"十年前，刀客韩九奉命杀死陆怀川，却在最后一刻放过了他的幼子陆小川，并双目失明隐姓埋名将其抚养长大。十年后，陆怀川的弟弟陆沉舟循着旧铜钱寻仇而来，却在面馆中发现仇人已成为侄子唯一的依靠。当昔日组织的追兵突袭欲斩草除根时，两人并肩御敌。血战之后，陆沉舟举起长刀，却最终只割断了韩九的围裙——这不是原谅，而是为了不让侄子再次失去唯一的亲人。"},
  {id:"commerce-drama", title:"爽剧带货", type:"剧情带货短片", tag:"剧情带货短片", length:"00:41", seconds:41.40, listFrames:5, poster:"commerce-drama-poster", preview:"commerce-drama-preview", line:"皇后故意让妃子在烈日下罚跪，想看她狼狈出丑，却发现她依旧气色明亮、从容自若。面对皇后的惊疑，妃子亮出欧莱雅小金管防晒，揭晓烈日下保持好状态的秘密。", synopsis:"皇后故意让妃子在烈日下罚跪，想看她狼狈出丑，却发现她依旧气色明亮、从容自若。面对皇后的惊疑，妃子亮出欧莱雅小金管防晒，揭晓烈日下保持好状态的秘密。"}
];
const byId = id => document.getElementById(id);
const feature = byId("feature");
const motion = document.querySelector(".motion");
const picker = document.querySelector(".picker-box");
const choices = byId("choices");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const num = n => String(n).padStart(2,"0");
let selected = 0;
let page = "";
let origin = "main";
let mode = "grid";
let turning = null;
let exiting = null;
let finishFilmEntrance = null;
let worksReturn = null;
let finishWorksTransition = null;

function previewFor(film) {
  const video = document.createElement("video");
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = "metadata";
  video.poster = "assets/" + (film.homePoster || film.poster) + ".jpg";
  video.src = "assets/" + (film.homePreview || film.preview || film.id + "-preview-hd") + ".mp4";
  return video;
}
function makeLayers(container) {
  return films.map(film => {
    const video = previewFor(film);
    video.hidden = true;
    container.append(video);
    return video;
  });
}
const layers = makeLayers(motion);
const thumbnails = makeLayers(byId("thumb-window"));
function playPreview(video) {
  video.play().catch(() => {});
}
function syncThumbnails() {
  thumbnails.forEach(video => {
    if (page === "main" && choices.hidden && !video.hidden) playPreview(video);
    else video.pause();
  });
  const preview = choices.querySelector("button:hover") || choices.querySelector("button:focus-visible") || choices.children[films.length * 2 + selected];
  Array.from(choices.children).forEach((button,index) => {
    const active = Number(button.dataset.filmIndex) === selected;
    button.setAttribute("aria-pressed", String(active));
    button.classList.toggle("previewing",button === preview);
    const video = button.querySelector("video");
    if (page === "main" && !choices.hidden && button === preview) playPreview(video);
    else video.pause();
  });
}
function slidePair(outgoing,incoming,direction,transition) {
  const pose = y => ({
    transform:"translateY(" + y + ")"
  });
  const step = sign => "calc(" + sign + " * var(--row-height))";
  let leave = [pose("0px"),pose(step(-direction))];
  let enter = [pose(step(direction)),pose("0px")];
  if (transition === "overlap") {
    // The outgoing picture retreats more slowly, so the incoming one covers it.
    leave = [pose("0%"),pose(-direction * 35 + "%")];
    enter = [pose(direction * 100 + "%"),pose("0%")];
  }
  if (transition === "separated") {
    const item = choices.children[films.length * 2 + selected];
    // Preserve the approved stage gap when thumbnail artwork is resized.
    const thumbnailRatio = parseFloat(getComputedStyle(picker).getPropertyValue("--thumb-ratio"));
    const thumbnailHeight = parseFloat(getComputedStyle(item.querySelector("video")).width) / thumbnailRatio * .5341 * 9 / 16;
    const pitch = 1 + (item.clientHeight / thumbnailHeight - 1) / 3;
    const distance = sign => sign * pitch * 100 + "%";
    leave = [pose("0px"),pose(distance(-direction))];
    enter = [pose(distance(direction)),pose("0px")];
  }
  const timing = {duration:880,easing:"cubic-bezier(.42,0,.18,1)",fill:"both"};
  const animations = [
    outgoing.animate(leave,timing), incoming.animate(enter,timing)
  ];
  const start = document.timeline.currentTime;
  animations.forEach(animation => {animation.startTime = start;});
  return animations;
}
function selectFilm(index, direction = 0, transition = "overlap") {
  index = ((index % films.length) + films.length) % films.length;
  const previous = selected;
  turning?.forEach(animation => animation.cancel());
  turning = null;
  selected = index;
  const film = films[selected];
  const slide = selected !== previous && direction && !reduceMotion.matches;
  const animations = [];
  for (const group of [layers,thumbnails]) {
    const animateGroup = slide && (group === layers || choices.hidden);
    group.forEach((video,i) => {
      video.hidden = i !== selected && !(animateGroup && i === previous);
      video.style.zIndex = i === selected ? "1" : "0";
      if (video.hidden) video.pause();
    });
    if (group === layers || choices.hidden) playPreview(group[selected]);
    if (animateGroup) animations.push(...slidePair(group[previous],group[selected],Math.sign(direction),group === layers ? transition : "thumbnail"));
  }
  if (animations.length) {
    turning = animations;
    animations[0].onfinish = () => {
      if (turning !== animations) return;
      turning = null;
      for (const video of [layers[previous],thumbnails[previous]]) {
        video.hidden = true;
        video.pause();
      }
      animations.forEach(animation => animation.cancel());
    };
  }
  byId("current-number").textContent = num(selected + 1);
  byId("total-number").textContent = num(films.length);
  byId("count").setAttribute("aria-label", "第 " + (selected + 1) + " 部，共 " + films.length + " 部作品");
  byId("title").textContent = film.title;
  byId("brief").textContent = film.line;
  byId("enter").href = "#film/" + film.id;
  byId("advance").firstChild.textContent = "↓ ";
  byId("advance").title = "下一部作品";
  if (previous !== selected || !direction) revealCaption();
  syncThumbnails();
}

// Measure the browser's real wrapped lines before adding reveal masks.
function revealCaption(animate = true) {
  const film = films[selected];
  const elements = [[byId("title"),film.title],[byId("brief"),film.line]];
  let lineIndex = 0;
  for (const [element,text] of elements) {
    element.getAnimations({subtree:true}).forEach(animation => animation.cancel());
    element.textContent = text;
    if (!animate || reduceMotion.matches) continue;
    const node = element.firstChild;
    const range = document.createRange();
    const lines = [];
    let lastTop = null;
    for (let i = 0; i < text.length; i++) {
      range.setStart(node,i);
      range.setEnd(node,i+1);
      const top = range.getBoundingClientRect().top;
      if (lastTop === null || Math.abs(top-lastTop)>2) {
        lines.push("");
        lastTop = top;
      }
      lines[lines.length-1] += text[i];
    }
    element.replaceChildren(...lines.map(line => {
      const mask = document.createElement("span");
      mask.className = "caption-line";
      const content = document.createElement("span");
      content.className = "caption-line-inner";
      content.textContent = line;
      mask.append(content);
      return mask;
    }));
    for (const content of element.querySelectorAll(".caption-line-inner")) {
      const animation = content.animate([
        {transform:"translateY(105%)",opacity:0},
        {transform:"translateY(0)",opacity:1}
      ],{duration:480,delay:lineIndex++ * 90,easing:"cubic-bezier(.22,.7,.25,1)",fill:"both"});
      animation.onfinish = () => animation.cancel();
    }
  }
}

function showChoices(open) {
  if (open === !choices.hidden) return;
  byId("home").classList.toggle("browsing",open);
  choices.hidden = !open;
  byId("toggle").setAttribute("aria-expanded",String(open));
  byId("toggle").setAttribute("aria-label",open ? "收起作品缩略图" : "展开作品缩略图");
  if (open) {
    const item = choices.children[films.length * 2 + selected];
    choices.scrollTop = item.offsetTop - (choices.clientHeight - item.offsetHeight)/2;
  }
  syncThumbnails();
}
Array.from({length:5},() => films).flat().forEach((film,position) => {
  const i = position % films.length;
  const button = document.createElement("button");
  button.setAttribute("aria-label",film.title);
  button.title = film.title;
  button.dataset.filmIndex = i;
  const preview = previewFor(film);
  preview.preload = "none";
  button.append(preview);
  for (const event of ["pointerenter","pointerleave","focus","blur"]) {
    button.addEventListener(event,syncThumbnails);
  }
  button.onclick = () => selectFilm(i,i-selected,"separated");
  choices.append(button);
});
picker.addEventListener("pointerenter",event => {
  if (event.pointerType === "mouse") showChoices(true);
});
picker.addEventListener("pointerleave",event => {
  if (event.pointerType === "mouse") showChoices(false);
});
picker.addEventListener("focusout",event => {
  if (!picker.contains(event.relatedTarget)) showChoices(false);
});
byId("toggle").onclick = () => {
  showChoices(true);
  choices.children[films.length * 2 + selected].focus({preventScroll:true});
};
document.addEventListener("pointerdown",event => {
  if (!picker.contains(event.target)) showChoices(false);
});
choices.addEventListener("wheel",event => event.stopPropagation(),{passive:true});
// Five equivalent sets keep native wheel/touch scrolling away from either end.
// Rebase by complete cycles, leaving the visible pictures in exactly the same place.
let choiceScrollFrame = 0;
choices.addEventListener("scroll", () => {
  if (choiceScrollFrame || choices.hidden) return;
  choiceScrollFrame = requestAnimationFrame(() => {
    choiceScrollFrame = 0;
    const cycle = choices.children[films.length].offsetTop - choices.children[0].offsetTop;
    if (!cycle || choices.hidden) return;
    const centre = choices.scrollTop + choices.clientHeight / 2;
    const shift = (2 - Math.floor(centre / cycle)) * cycle;
    if (shift) {
      const focused = document.activeElement;
      const index = Array.from(choices.children).indexOf(focused);
      choices.scrollTop += shift;
      if (index >= 0) choices.children[index + Math.round(shift / cycle) * films.length]?.focus({preventScroll:true});
    }
    syncThumbnails();
  });
},{passive:true});
byId("advance").onclick = () => {
  selectFilm(selected + 1,1);
};
let lastWheel = -Infinity;
byId("home").addEventListener("wheel", event => {
  if (event.ctrlKey || picker.contains(event.target)) return;
  event.preventDefault();
  const now = performance.now();
  const freshGesture = now - lastWheel > 150;
  lastWheel = now;
  if (!freshGesture || turning || Math.abs(event.deltaY) < 1) return;
  const direction = Math.sign(event.deltaY);
  selectFilm(selected + direction,direction);
}, {passive:false});
let touchY = null;
byId("home").addEventListener("touchstart", event => {
  touchY = picker.contains(event.target) ? null : event.touches[0].clientY;
}, {passive:true});
byId("home").addEventListener("touchend", event => {
  if (touchY === null) return;
  const distance = touchY - event.changedTouches[0].clientY;
  touchY = null;
  if (Math.abs(distance)>50 && !turning) selectFilm(selected+Math.sign(distance),distance);
}, {passive:true});
document.addEventListener("keydown", event => {
  if (page !== "main") return;
  if (event.key === "Escape" && !choices.hidden) {
    showChoices(false);
    byId("toggle").focus({preventScroll:true});
  }
  if (!["ArrowDown","ArrowUp"].includes(event.key)) return;
  event.preventDefault();
  const step = event.key === "ArrowDown" ? 1 : -1;
  if (!choices.hidden && picker.contains(event.target)) {
    const items = Array.from(choices.children);
    items[(items.indexOf(event.target)+step+items.length)%items.length].focus();
  } else if (!turning) selectFilm(selected+step,step);
});
const navigation = document.querySelector(".mast nav");
function positionDot(link) {
  if (link) navigation.style.setProperty("--dot-x", link.offsetLeft - 13 + "px");
}
function resetDot() {
  navigation.classList.remove("hovering");
  positionDot(navigation.querySelector(".current"));
}
for (const link of navigation.querySelectorAll("a")) {
  const aim = () => {
    navigation.classList.toggle("hovering",!link.classList.contains("current"));
    positionDot(link);
  };
  link.addEventListener("pointerenter",aim);
  link.addEventListener("focus",aim);
}
navigation.addEventListener("pointerleave",resetDot);
navigation.addEventListener("focusout",resetDot);
window.addEventListener("resize",() => {
  resetDot();
  positionViews();
  resetViewDot();
  if (page === "main") revealCaption(false);
});

function buildCatalog(){
  byId("catalog").style.setProperty("--work-columns",(films.length === 4 ? 2 : Math.min(3,films.length)));
  for (const [index,film] of films.entries()) {
    const card = document.createElement("a");
    card.className = "work";
    card.href = "#film/" + film.id;
    card.dataset.film = film.id;
    card.innerHTML = '<div class="work-image"><img src="assets/'+film.poster+'.jpg" alt=""><video muted loop playsinline preload="none" src="assets/'+(film.preview || film.id+'-preview-hd')+'.mp4"></video></div><div class="work-strip" aria-hidden="true"></div><div class="work-info"><small><span>'+num(index+1)+'</span><span class="work-duration"> / '+film.length+'</span></small><h2>'+film.title+'</h2><span class="work-tag">'+film.tag+'</span><p>'+film.line+'</p></div>';
    const strip = card.querySelector(".work-strip");
    strip.style.setProperty("--strip-length",(film.seconds / Math.max(...films.map(item => item.seconds)) * 100)+"%");
    for (let frame = 0; frame < film.listFrames; frame++) {
      const tile = document.createElement("span");
      tile.className = "strip-frame";
      tile.style.backgroundImage = 'url("assets/'+(film.listSprite || film.id)+'-list-frames.jpg")';
      const frameRatio = (160 / 90) / (5 / 4); // Native sprite ratio relative to the 5:4 crop; no stretching.
      tile.style.backgroundSize = (film.listFrames * frameRatio * 100)+"% 100%";
      tile.style.backgroundPosition = ((frame * frameRatio + (frameRatio - 1) / 2) / (film.listFrames * frameRatio - 1) * 100)+"% center";
      strip.append(tile);
    }
    const imageSlot = document.createElement("div");
    imageSlot.className = "work-image-slot";
    const cardImage = card.querySelector(".work-image");
    cardImage.before(imageSlot);
    imageSlot.append(cardImage);
    const video = card.querySelector("video");
    const start = () => { if (mode !== "grid") return; card.classList.add("previewing"); video.play().catch(() => {}); };
    const stop = () => { card.classList.remove("previewing"); video.pause(); };
    const image = card.querySelector(".work-image");
    image.addEventListener("pointerenter",event => { if (event.pointerType === "mouse") start(); });
    image.addEventListener("pointerleave",stop);
    card.addEventListener("focus",start);
    card.addEventListener("blur",stop);
    byId("catalog").append(card);
  }
}
function switchView(value){
  const catalog = byId("catalog");
  catalog.classList.add("switching-view");
  mode = value;
  byId("catalog").querySelectorAll(".previewing").forEach(card => {card.classList.remove("previewing");card.querySelector("video").pause();});
  byId("catalog").classList.toggle("listing",mode === "list");
  ["grid","list"].forEach(name => byId(name).setAttribute("aria-pressed",String(name === mode)));
  resetViewDot();
  // Commit the destination opacity without transitions before restoring hover fades.
  catalog.querySelectorAll(".work-info h2").forEach(title => getComputedStyle(title).opacity);
  catalog.classList.remove("switching-view");
}
const views = document.querySelector(".views");
function positionViews() {
  if (page !== "works") return;
  const bounds = navigation.getBoundingClientRect();
  views.style.top = innerWidth > 700 ? bounds.top + scrollY + bounds.height / 2 + "px" : "92px";
}
function aimViewDot(button) {
  views.style.setProperty("--dot-x",button.offsetLeft - 13 + "px");
}
function resetViewDot() {
  views.classList.remove("hovering");
  aimViewDot(byId(mode));
}
for (const button of views.querySelectorAll("button")) {
  const aim = () => {
    views.classList.toggle("hovering",button.id !== mode);
    aimViewDot(button);
  };
  button.addEventListener("pointerenter",aim);
  button.addEventListener("focus",aim);
}
views.addEventListener("pointerleave",resetViewDot);
views.addEventListener("focusout",resetViewDot);
byId("grid").onclick = () => switchView("grid");
byId("list").onclick = () => switchView("list");
function render(route) {
  window.analysisReveal.reset();
  stopAnalysisScroll();
  showChoices(false);
  document.querySelectorAll("video").forEach(video => video.pause());
  const film = films.find(item => route === "film/" + item.id);
  page = film ? "film" : ["works","contact"].includes(route) ? route : "main";
  document.body.dataset.page = page;
  byId("home").hidden = page !== "main";
  byId("works").hidden = page !== "works";
  byId("contact").hidden = page !== "contact";
  byId("detail").hidden = page !== "film";
  byId("screening").inert = false;
  document.querySelectorAll("[data-nav]").forEach(a=>a.classList.toggle("current",a.dataset.nav===page));
  resetDot();
  positionViews();
  resetViewDot();
  byId("catalog").querySelectorAll(".previewing").forEach(card => card.classList.remove("previewing"));
  document.title = film ? film.title + " · 影像档案" : "影像档案 · AI 视频作品集";
  window.scrollTo(0,0);
  if (page === "main") selectFilm(selected);
  if (page === "contact") byId("contact-preview").play().catch(() => {});
  if (!film) { window.filmPlayer.leave(); return; }
  selected = films.indexOf(film);
  feature.poster = "assets/" + film.poster + ".jpg";
  window.filmPlayer.setFilm(film.media || film.id, film.maxResolution || 1080);
  byId("film-name").textContent = film.title;
  byId("return").href = "#" + origin;
  byId("film-meta").textContent = film.type + "  /  " + film.length;
  byId("case-title").textContent = film.title;
  byId("synopsis").textContent = film.synopsis;
  byId("witch-notes").hidden = film.id !== "witch";
  byId("tomorrow-notes").hidden = film.id !== "tomorrow";
  byId("xian-notes").hidden = film.id !== "xian";
  byId("lingjing-notes").hidden = film.id !== "lingjing";
  byId("debt-notes").hidden = film.id !== "debt";
  byId("commerce-notes").hidden = film.id !== "commerce-drama";
  window.analysisReveal.prepare();
}
function openFromHome(route) {
  const button = byId("enter");
  const bounds = button.getBoundingClientRect();
  const departing = document.createElement("div");
  departing.className = "departing-play";
  departing.setAttribute("aria-hidden","true");
  departing.innerHTML = button.innerHTML;
  Object.assign(departing.style,{
    left:bounds.left + "px",
    top:bounds.top + "px",
    width:bounds.width + "px",
    height:bounds.height + "px",
    fontSize:getComputedStyle(button).fontSize
  });
  render(route);
  document.body.append(departing);
  const retreat = departing.animate([
    {transform:"translateY(0)",opacity:1},
    {transform:"translateY(26px)",opacity:0}
  ],{duration:280,easing:"ease-out",fill:"forwards"});
  finishFilmEntrance = () => {
    finishFilmEntrance = null;
    retreat.onfinish = null;
    retreat.cancel();
    departing.remove();
  };
  retreat.onfinish = finishFilmEntrance;
}
function makeFilmFlight(source, poster) {
  const flight = document.createElement("div");
  flight.className = "film-flight";
  flight.setAttribute("aria-hidden","true");
  const canvas = document.createElement("canvas");
  canvas.width = source.videoWidth || source.naturalWidth || 1280;
  canvas.height = source.videoHeight || source.naturalHeight || 720;
  try { canvas.getContext("2d").drawImage(source,0,0,canvas.width,canvas.height); flight.append(canvas); }
  catch (_) { const img = document.createElement("img"); img.src = poster; flight.append(img); }
  document.body.append(flight);
  return flight;
}
function boundsFrame(bounds) {
  return {left:bounds.x+"px",top:bounds.y+"px",width:bounds.width+"px",height:bounds.height+"px"};
}
function runWorksTransition(flight, frames, finish) {
  document.body.classList.add("works-transition");
  const animation = flight.animate(frames,{duration:720,easing:"cubic-bezier(.22,.75,.19,1)",fill:"both"});
  finishWorksTransition = () => {
    finishWorksTransition = null;
    animation.onfinish = null;
    animation.cancel();
    flight.remove();
    document.body.classList.remove("works-transition","film-entering");
    finish();
  };
  animation.onfinish = finishWorksTransition;
}
function openFromWorks(route) {
  const film = films.find(item => route === "film/"+item.id);
  if (!film) return false;
  const card = byId("catalog").querySelector('[data-film="'+film.id+'"]');
  const preview = card.querySelector("video");
  const bounds = card.querySelector(".work-image").getBoundingClientRect();
  const source = preview.readyState >= 2 ? preview : card.querySelector(".work-image img");
  const flight = makeFilmFlight(source,"assets/"+film.poster+".jpg");
  worksReturn = {id:film.id,mode,scroll:scrollY};
  origin = "works";
  render(route);
  byId("works").hidden = false;
  resetViewDot();
  navigation.querySelectorAll("a").forEach(link => link.classList.toggle("current",link.dataset.nav === "works"));
  resetDot();
  window.scrollTo(0,worksReturn.scroll);
  document.body.classList.add("film-entering");
  const full = {x:0,y:0,width:innerWidth,height:innerHeight};
  const frames = mode === "grid"
    ? [boundsFrame(bounds),boundsFrame(full)]
    : [{...boundsFrame(full),clipPath:"inset(50% 0 50% 0)"},{...boundsFrame(full),clipPath:"inset(0% 0 0% 0)"}];
  runWorksTransition(flight,frames,() => {byId("works").hidden = true;window.scrollTo(0,0);});
  return true;
}
function closeToWorks() {
  if (!worksReturn) return false;
  const saved = worksReturn;
  const flight = makeFilmFlight(feature,feature.poster);
  render("works");
  switchView(saved.mode);
  window.scrollTo(0,saved.scroll);
  const full = {x:0,y:0,width:innerWidth,height:innerHeight};
  const card = byId("catalog").querySelector('[data-film="'+saved.id+'"]');
  const bounds = card.querySelector(".work-image").getBoundingClientRect();
  const frames = saved.mode === "grid"
    ? [boundsFrame(full),boundsFrame(bounds)]
    : [{...boundsFrame(full),clipPath:"inset(0% 0 0% 0)"},{...boundsFrame(full),clipPath:"inset(50% 0 50% 0)"}];
  runWorksTransition(flight,frames,() => {worksReturn = null;});
  return true;
}
let contactReturn = null;
function openFromContact(route) {
  const cover = document.querySelector(".contact-cover");
  const bounds = cover.getBoundingClientRect();
  const video = byId("contact-preview");
  const flight = makeFilmFlight(video,video.poster);
  contactReturn = {scroll:scrollY};
  origin = "contact";
  render(route);
  byId("contact").hidden = false;
  window.scrollTo(0,contactReturn.scroll);
  document.body.classList.add("film-entering");
  runWorksTransition(flight,[boundsFrame(bounds),boundsFrame({x:0,y:0,width:innerWidth,height:innerHeight})],() => {
    byId("contact").hidden = true;
    window.scrollTo(0,0);
  });
}
function closeToContact() {
  const flight = makeFilmFlight(feature,feature.poster);
  const full = {x:0,y:0,width:innerWidth,height:innerHeight};
  const saved = contactReturn;
  render("contact");
  window.scrollTo(0,saved.scroll);
  const cover = document.querySelector(".contact-cover");
  cover.classList.add("returning");
  const bounds = cover.getBoundingClientRect();
  runWorksTransition(flight,[boundsFrame(full),boundsFrame(bounds)],() => {
    contactReturn = null;
    cover.classList.remove("returning");
  });
}
function navigate(route) {
  document.documentElement.classList.remove("page-switching");
  stopAnalysisScroll();
  finishWorksTransition?.();
  finishFilmEntrance?.();
  exiting?.cancel();
  exiting = null;
  if (!reduceMotion.matches && page === "contact" && route === "film/witch") {openFromContact(route); return;}
  if (!reduceMotion.matches && page === "film" && route === "contact" && contactReturn) {closeToContact(); return;}
  contactReturn = null;
  if (!reduceMotion.matches && page === "works" && route.startsWith("film/") && openFromWorks(route)) return;
  if (!reduceMotion.matches && page === "film" && route === "works" && closeToWorks()) return;
  if (page !== "film" && page !== "works") worksReturn = null;
  if (page === "main" && route === "film/" + films[selected].id && !reduceMotion.matches) {
    openFromHome(route);
    return;
  }
  const switching = ["main","works","contact"].includes(page) && ["main","works","contact"].includes(route) && page !== route;
  if (!switching || reduceMotion.matches) { render(route); return; }
  const outgoing = byId(page === "main" ? "home" : page);
  const link = navigation.querySelector('[data-nav="' + route + '"]');
  navigation.querySelectorAll("a").forEach(item => item.classList.toggle("current",item === link));
  resetDot();
  document.documentElement.classList.add("page-switching");
  const animation = outgoing.animate([
    {transform:"scale(1)",opacity:1},
    {transform:"scale(1.035)",opacity:0}
  ],{duration:310,easing:"ease-in",fill:"forwards"});
  exiting = animation;
  animation.onfinish = () => {
    if (exiting !== animation) return;
    animation.cancel();
    exiting = null;
    render(route);
    document.documentElement.classList.remove("page-switching");
  };
}

// Render inside the click gesture so the feature can start with sound.
document.addEventListener("click", event => {
  const link = event.target.closest("a");
  if (!link || !link.hash || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const route = link.hash.slice(1);
  if (route === "notes") {scrollToAnalysis(); return;}
  if (page !== "film") origin = page;
  if (location.hash !== link.hash) history.pushState(null,"",link.hash);
  navigate(route);
});
window.addEventListener("popstate", () => navigate(location.hash.slice(1)));
new IntersectionObserver(entries => {
  if (!entries[0].isIntersecting) feature.pause();
}).observe(feature);
// Accumulate wheel input into one continuous motion instead of restarting a tween
// for every wheel tick. Time-based damping feels the same at 60 and 120 Hz.
let analysisScrollFrame = 0;
let analysisScrollTarget = 0;
let analysisScrollPosition = 0;
let analysisScrollTime = 0;
function stopAnalysisScroll() {
  cancelAnimationFrame(analysisScrollFrame);
  analysisScrollFrame = 0;
}
function maxAnalysisScroll() {
  return Math.max(0,document.documentElement.scrollHeight-innerHeight);
}
function stepAnalysisScroll(time) {
  const dt = Math.min(40,Math.max(1,time-analysisScrollTime));
  analysisScrollTime = time;
  analysisScrollTarget = Math.max(0,Math.min(maxAnalysisScroll(),analysisScrollTarget));
  analysisScrollPosition += (analysisScrollTarget-analysisScrollPosition) * (1-Math.exp(-dt/145));
  const done = Math.abs(analysisScrollTarget-analysisScrollPosition)<.5;
  window.scrollTo({top:done ? analysisScrollTarget : analysisScrollPosition,behavior:"instant"});
  analysisScrollFrame = done ? 0 : requestAnimationFrame(stepAnalysisScroll);
}
function easeAnalysisTo(target) {
  if (!analysisScrollFrame) {
    analysisScrollPosition = scrollY;
    analysisScrollTime = performance.now();
  }
  analysisScrollTarget = Math.max(0,Math.min(maxAnalysisScroll(),target));
  if (!analysisScrollFrame) analysisScrollFrame = requestAnimationFrame(stepAnalysisScroll);
}
async function scrollToAnalysis() {
  if (document.fullscreenElement) await document.exitFullscreen().catch(()=>{});
  if (page !== "film") return;
  const target = scrollY+byId("notes").getBoundingClientRect().top;
  if (reduceMotion.matches) {stopAnalysisScroll();window.scrollTo({top:target,behavior:"instant"});}
  else easeAnalysisTo(target);
}
byId("detail").addEventListener("wheel",event => {
  if (page !== "film" || event.ctrlKey || document.fullscreenElement || reduceMotion.matches || document.body.classList.contains("works-transition")) return;
  if (event.target.closest("input,textarea,select,.player-panel")) return;
  if (Math.abs(event.deltaX)>Math.abs(event.deltaY) || !event.deltaY) return;
  event.preventDefault();
  const delta = event.deltaY * (event.deltaMode===1 ? 16 : event.deltaMode===2 ? innerHeight : 1);
  let base = analysisScrollFrame ? analysisScrollTarget : scrollY;
  // A reversal responds immediately instead of finishing the previous momentum.
  if (analysisScrollFrame && Math.sign(delta)!==Math.sign(analysisScrollTarget-analysisScrollPosition)) base=analysisScrollPosition;
  easeAnalysisTo(base+delta);
},{passive:false});
// Native touch, scrollbar dragging and keyboard navigation take over immediately.
window.addEventListener("pointerdown",stopAnalysisScroll,{passive:true});
window.addEventListener("touchstart",stopAnalysisScroll,{passive:true});
window.addEventListener("keydown",event => {
  if (["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(event.key)) stopAnalysisScroll();
});
window.addEventListener("resize",stopAnalysisScroll);
reduceMotion.addEventListener("change",stopAnalysisScroll);
// Sticky video remains geometrically visible beneath the opaque analysis sheet.
// Pause it and remove its hidden controls from keyboard navigation once covered.
let coverageFrame = 0;
function updateAnalysisCoverage() {
  coverageFrame = 0;
  if (page !== "film" || document.fullscreenElement || document.body.classList.contains("film-entering")) return;
  const covered = byId("notes").getBoundingClientRect().top <= 1;
  byId("screening").inert = covered;
  if (covered) feature.pause();
}
window.addEventListener("scroll",() => {
  if (!coverageFrame) coverageFrame = requestAnimationFrame(updateAnalysisCoverage);
},{passive:true});
window.addEventListener("resize",updateAnalysisCoverage);
buildCatalog();
render(location.hash.slice(1));




