document.documentElement.classList.add("js");

/* ---------- Content config ---------- */
const CONFIG = {
  email: "connect@bhanthewalagedara.com",
  subject: "An Enquiry to Bhanthe Thero",
  body: "Dear Bhanthe Thero,\n\nI hope this message finds you well.\n\nI am reaching out regarding your work and would appreciate the opportunity to connect with you.\n\nMy message:\n[Please write your message here]\n\nThank you for your time and consideration.\n\nKind regards,\n[Your Name]",
  // Gallery photos (from the Web Gallery folder). The first rows show; the rest open with "See all photos".
  gallery: [
    {src:"images/g03-1600.webp", sm:"images/g03-800.webp", alt:"Bhanthe leading a session on a boat on the lake", cls:"g-l8"},
    {src:"images/g28-1600.webp", sm:"images/g28-800.webp", alt:"Bhanthe offering flowers to a young visitor", cls:"g-p4"},
    {src:"images/g01-1600.webp", sm:"images/g01-800.webp", alt:"A blessing in the forest garden", cls:"g-l6"},
    {src:"images/g09-1600.webp", sm:"images/g09-800.webp", alt:"Conversation with visitors in the garden", cls:"g-l6"},
    {src:"images/g33-1600.webp", sm:"images/g33-800.webp", alt:"Retreat guests at sunset by the sea", cls:"g-p4"},
    {src:"images/g18-1600.webp", sm:"images/g18-800.webp", alt:"Retreat group among the palms at sunset", cls:"g-p4"},
    {src:"images/g31-1600.webp", sm:"images/g31-800.webp", alt:"Visitors with Bhanthe in a yoga hall", cls:"g-p4"},
    {src:"images/g08-1600.webp", sm:"images/g08-800.webp", alt:"Visitors with Bhanthe outside a temple", cls:"g-l6"},
    {src:"images/g07-1600.webp", sm:"images/g07-800.webp", alt:"An outdoor talk under a tree beside the lake", cls:"g-l6"},
    {src:"images/g29-1600.webp", sm:"images/g29-800.webp", alt:"Bhanthe with a retreat guest", cls:"g-p4", extra:true},
    {src:"images/g24-1600.webp", sm:"images/g24-800.webp", alt:"Meditation beside the shrine", cls:"g-l8", extra:true},
    {src:"images/g37-1600.webp", sm:"images/g37-800.webp", alt:"A gathering in the pavilion", cls:"g-l8", extra:true},
    {src:"images/g05-1600.webp", sm:"images/g05-800.webp", alt:"Greeting a visitor on the veranda", cls:"g-p4", extra:true},
    {src:"images/g21-1600.webp", sm:"images/g21-800.webp", alt:"Meditation on stone steps in the garden", cls:"g-l6", extra:true},
    {src:"images/g16-1600.webp", sm:"images/g16-800.webp", alt:"Sitting meditation in the forest clearing", cls:"g-l6", extra:true},
    {src:"images/g25-1600.webp", sm:"images/g25-800.webp", alt:"Visitors with Bhanthe indoors", cls:"g-p4", extra:true},
    {src:"images/g11-1600.webp", sm:"images/g11-800.webp", alt:"A retreat lounge overlooking the pool", cls:"g-p4", extra:true},
    {src:"images/g36-1600.webp", sm:"images/g36-800.webp", alt:"A conversation in an open pavilion", cls:"g-p4", extra:true},
    {src:"images/g02-1600.webp", sm:"images/g02-800.webp", alt:"A large group at the monastery", cls:"g-l6", extra:true},
    {src:"images/g12-1600.webp", sm:"images/g12-800.webp", alt:"Retreat guests with Bhanthe in the hall", cls:"g-l6", extra:true},
    {src:"images/g04-1600.webp", sm:"images/g04-800.webp", alt:"A quiet session on a lakeside deck", cls:"g-p4", extra:true},
    {src:"images/g34-1600.webp", sm:"images/g34-800.webp", alt:"A group in the monastery courtyard", cls:"g-l8", extra:true},
    {src:"images/g13-1600.webp", sm:"images/g13-800.webp", alt:"Guests with Bhanthe beside the sea", cls:"g-l6", extra:true},
    {src:"images/g14-1600.webp", sm:"images/g14-800.webp", alt:"Smiling guests with Bhanthe", cls:"g-l6", extra:true},
    {src:"images/g15-1600.webp", sm:"images/g15-800.webp", alt:"A family visit with Bhanthe", cls:"g-l6", extra:true},
    {src:"images/g17-1600.webp", sm:"images/g17-800.webp", alt:"Retreat guests in the hall", cls:"g-l6", extra:true},
    {src:"images/g06-1600.webp", sm:"images/g06-800.webp", alt:"Visitors with Bhanthe holding a fan", cls:"g-p4", extra:true},
    {src:"images/g10-1600.webp", sm:"images/g10-800.webp", alt:"A group in an open pavilion", cls:"g-p4", extra:true},
    {src:"images/g32-1600.webp", sm:"images/g32-800.webp", alt:"Guests at the doorway", cls:"g-p4", extra:true},
    {src:"images/g19-1600.webp", sm:"images/g19-800.webp", alt:"A circle of retreat guests", cls:"g-l6", extra:true},
    {src:"images/g20-1600.webp", sm:"images/g20-800.webp", alt:"A group in the meditation hall", cls:"g-l6", extra:true},
    {src:"images/g30-1600.webp", sm:"images/g30-800.webp", alt:"A selfie with Bhanthe and guests", cls:"g-l8", extra:true},
    {src:"images/g35-1600.webp", sm:"images/g35-800.webp", alt:"Tea and conversation in the pavilion", cls:"g-p4", extra:true},
    {src:"images/g22-1600.webp", sm:"images/g22-800.webp", alt:"Retreat group after a session", cls:"g-l6", extra:true},
    {src:"images/g23-1600.webp", sm:"images/g23-800.webp", alt:"Visitors standing with Bhanthe", cls:"g-l6", extra:true},
    {src:"images/g26-1600.webp", sm:"images/g26-800.webp", alt:"Visitors in the shrine room", cls:"g-l6", extra:true},
    {src:"images/g27-1600.webp", sm:"images/g27-800.webp", alt:"A selfie with Bhanthe", cls:"g-l6", extra:true},
  ]
};

/* ---------- Email CTA ---------- */
function mailHref(topic){
  const subject = topic ? CONFIG.subject + " – " + topic : CONFIG.subject;
  return "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(CONFIG.body);
}
document.querySelectorAll("a.mailto").forEach(a => a.href = mailHref(a.dataset.topic));
document.getElementById("copyBtn").addEventListener("click", e => {
  const b = e.currentTarget;
  const ok = () => { b.textContent = "Copied"; setTimeout(() => b.textContent = "Copy", 1800); };
  const sel = () => { const r = document.createRange(); r.selectNodeContents(document.getElementById("emailText")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); };
  try { navigator.clipboard.writeText(CONFIG.email).then(ok, sel); } catch (_) { sel(); }
});

/* ---------- Nav ---------- */
const nav = document.getElementById("nav"), burger = document.getElementById("burger");
const hero = document.querySelector(".hero");
const heroH1 = document.querySelector(".hero h1");
/* go solid once the headline reaches the header, so the two never overlap */
const solid = () => nav.classList.toggle("solid", scrollY > hero.offsetHeight - 80 || (scrollY > 0 && heroH1.getBoundingClientRect().top < nav.offsetHeight + 12));
addEventListener("scroll", solid, {passive:true}); solid();
const setMenu = o => { nav.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); burger.setAttribute("aria-label", o ? "Close menu" : "Open menu"); document.body.style.overflow = o ? "hidden" : ""; };
burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
document.querySelectorAll("#navLinks a").forEach(a => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) setMenu(false); });

/* ---------- Reveal on scroll ---------- */
const reduce = false; // Ridmi wants every animation to run on every device, so the reduced-motion setting is not followed
const rvs = document.querySelectorAll(".rv");
if (!("IntersectionObserver" in window) || reduce) rvs.forEach(el => el.classList.add("in"));
else {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }), {rootMargin:"0px 0px -8% 0px", threshold:.12});
  rvs.forEach(el => { const r = el.getBoundingClientRect(); if (r.top < innerHeight * .95) el.classList.add("in"); else io.observe(el); });
}

/* ---------- Hero: centre the headline top to bottom below the header ---------- */
(() => {
  const hero = document.querySelector(".hero"), img = hero && hero.querySelector("img"), copy = hero && hero.querySelector(".hero-copy");
  if (!img || !copy) return;
  const wide = matchMedia("(min-width:901px), (orientation:landscape) and (max-height:520px)");
  function place(){
    if (!wide.matches){ hero.style.removeProperty("--hy"); return; }
    const H = hero.clientHeight;
    let y = (76 + H) / 2; // centred top to bottom in the photo, below the header
    const t = copy.offsetHeight, nav = 76;
    y = Math.min(Math.max(y, nav + t / 2 + 16), H - t / 2 - 20);
    hero.style.setProperty("--hy", Math.round(y) + "px");
  }
  place(); addEventListener("resize", place); document.fonts && document.fonts.ready.then(place);
})();
/* Keep the page at its own scale on phones and tablets (no pinch or double-tap zoom) */
(() => {
  const stop = e => { if (e.cancelable) e.preventDefault(); };
  // iPhone and iPad Safari ignore user-scalable=no, so block the pinch gesture itself
  ["gesturestart","gesturechange","gestureend"].forEach(t => { window.addEventListener(t, stop, {passive:false}); document.addEventListener(t, stop, {passive:false}); });
  const multi = e => { if (e.touches.length > 1 || (e.scale !== undefined && e.scale !== 1)) stop(e); };
  ["touchstart","touchmove"].forEach(t => { window.addEventListener(t, multi, {passive:false, capture:true}); document.addEventListener(t, multi, {passive:false, capture:true}); });
  // block double-tap zoom on plain content (links and buttons keep working)
  let last = 0;
  document.addEventListener("touchend", e => { const now = Date.now(); if (now - last < 320 && !e.target.closest("a,button,input,textarea,select,label,[role=button]")) stop(e); last = now; }, {passive:false});
  // If the page is ever left zoomed in (even after a refresh), snap it back to fit the screen
  const meta = document.querySelector('meta[name="viewport"]'), base = meta.getAttribute("content");
  const vv = window.visualViewport;
  function reset(){
    if (!vv || vv.scale <= 1.01) return;
    meta.setAttribute("content", base.replace("initial-scale=1", "initial-scale=1.0001"));
    requestAnimationFrame(() => requestAnimationFrame(() => { meta.setAttribute("content", base); window.scrollTo(window.scrollX ? 0 : window.scrollX, window.scrollY); }));
  }
  let rt;
  const later = () => { clearTimeout(rt); rt = setTimeout(reset, 120); };
  if (vv) vv.addEventListener("resize", later);
  addEventListener("pageshow", reset); addEventListener("load", reset); addEventListener("orientationchange", later); document.addEventListener("touchend", later, {passive:true});
  reset();
})();

/* ---------- Focus circles ---------- */
(() => {
  const venn = document.getElementById("venn"); if (!venn) return;
  const info = document.getElementById("venn-info"), K = document.getElementById("vi-k"), H = document.getElementById("vi-h"), P = document.getElementById("vi-p");
  const T = {
    "":  ["Explore", "Three areas, one purpose.", "Hover over or tap a circle to read about each area, or choose the centre to see how they come together."],
    med: ["01 \u00b7 Meditation", "Meditation & mindfulness", "I teach breathing, walking, loving-kindness and insight meditation, simply and practically. Each practice is a way to steady the mind and bring clarity into everyday life."],
    cou: ["02 \u00b7 Counselling", "Counselling & well-being", "I offer mindfulness-based counselling that draws on Buddhist insight and modern psychology. Through The Mind Serenity, it reaches people from around the world, free of charge."],
    tea: ["03 \u00b7 Teaching", "Teaching & exchange", "I share Buddhist philosophy and education, from a traditional monastic college to an online Dhamma school, across cultures and borders, in person and online."],
    one: ["Where they meet", "One interconnected purpose.", "Practice steadies the mind, counselling meets each person where they are, and teaching passes the understanding on. Together they serve one aim: helping people understand themselves, grow, and care for others."]
  };
  let chosen = "", shown = null, tmr;
  const btns = [...venn.querySelectorAll("[data-k]")];
  function render(k){
    if (k === shown) return; shown = k;
    venn.dataset.active = k; venn.classList.toggle("has-one", k !== "" && k !== "one");
    btns.forEach(b => b.setAttribute("aria-pressed", b.dataset.k === chosen && chosen !== ""));
    clearTimeout(tmr); info.classList.add("swap");
    tmr = setTimeout(() => { const t = T[k]; K.textContent = t[0]; H.textContent = t[1]; P.textContent = t[2]; info.classList.remove("swap"); }, reduce ? 0 : 220);
  }
  const canHover = matchMedia("(hover:hover) and (pointer:fine)").matches;
  btns.forEach(b => {
    if (canHover){ b.addEventListener("mouseenter", () => render(b.dataset.k)); }
    b.addEventListener("click", () => { chosen = (chosen === b.dataset.k && !canHover) ? "" : b.dataset.k; shown = null; render(chosen); });
    b.addEventListener("focus", () => render(b.dataset.k));
  });
  if (canHover) venn.addEventListener("mouseleave", () => render(chosen));
  venn.addEventListener("focusout", e => { if (!venn.contains(e.relatedTarget)) render(chosen); });
})();

/* ---------- Gallery + lightbox ---------- */
const G = CONFIG.gallery;
/* Slider: the current photo sits in the middle, its neighbours peek in at each side */
const slider = document.getElementById("slider"), slTrack = document.getElementById("slTrack");
const slCount = document.getElementById("slCount"), slProg = document.getElementById("slProg");
let sCur = 0;
const pad = n => String(n).padStart(2, "0");
const slides = G.map((g, i) => {
  const b = document.createElement("button");
  b.type = "button"; b.className = "slide"; b.setAttribute("aria-label", g.alt);
  b.innerHTML = '<img alt="" decoding="async"><div class="sl-cap"><small></small><span></span></div>';
  b.querySelector("small").textContent = pad(i + 1) + " / " + pad(G.length);
  b.querySelector(".sl-cap span").textContent = g.alt;
  b.querySelector("img").alt = g.alt;
  b.addEventListener("click", () => { if (i === sCur) openLb(i); else goTo(i); });
  slTrack.appendChild(b); return b;
});
function loadNear(){ slides.forEach((b, i) => { const d = Math.min(Math.abs(i - sCur), G.length - Math.abs(i - sCur)); const im = b.querySelector("img"); if (d <= 2 && !im.src){ if (G[i].sm){ im.srcset = G[i].sm + " 800w, " + G[i].src + " 1600w"; im.sizes = "(max-width:900px) 80vw, 56vw"; } im.src = G[i].src; } }); }
function layout(){
  const W = slides[0] ? slides[0].offsetWidth : 0, gap = Math.max(14, W * .02), k = .8, step = W * (1 + k) / 2 + gap, N = G.length;
  slides.forEach((b, i) => {
    let o = i - sCur; if (o > N / 2) o -= N; if (o < -N / 2) o += N;
    const x = o === 0 ? 0 : Math.sign(o) * (step + (Math.abs(o) - 1) * (W * k + gap));
    b.style.transform = `translateX(calc(-50% + ${x}px)) scale(${o === 0 ? 1 : k})`;
    b.style.zIndex = 10 - Math.abs(o);
    b.style.visibility = Math.abs(o) > 2 ? "hidden" : "visible";
    b.classList.toggle("on", o === 0);
    b.tabIndex = o === 0 ? 0 : -1;
    b.setAttribute("aria-hidden", o === 0 ? "false" : "true");
  });
  slCount.textContent = pad(sCur + 1) + " / " + pad(N);
  slProg.style.width = Math.max(100 / N, 6) + "%";
  slProg.style.left = (sCur / Math.max(N - 1, 1)) * (100 - Math.max(100 / N, 6)) + "%";
}
function goTo(i){ sCur = (i + G.length) % G.length; loadNear(); layout(); }
document.getElementById("slPrev").onclick = () => goTo(sCur - 1);
document.getElementById("slNext").onclick = () => goTo(sCur + 1);
slider.addEventListener("keydown", e => { if (e.key === "ArrowLeft"){ e.preventDefault(); goTo(sCur - 1); } else if (e.key === "ArrowRight"){ e.preventDefault(); goTo(sCur + 1); } });
let px0 = null, py0 = null, moved = false;
slider.addEventListener("pointerdown", e => { px0 = e.clientX; py0 = e.clientY; moved = false; });
slider.addEventListener("pointerup", e => { if (px0 === null) return; const dx = e.clientX - px0, dy = e.clientY - py0; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)){ moved = true; goTo(sCur + (dx < 0 ? 1 : -1)); } px0 = null; });
slider.addEventListener("click", e => { if (moved){ e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
addEventListener("resize", layout);
goTo(0);
const lb = document.getElementById("lb"), lbImg = document.getElementById("lbImg"), lbEmpty = document.getElementById("lbEmpty");
let cur = 0, lastFocus;
function show(i, dir){
  dir = dir || 1; cur = (i + G.length) % G.length;
  for (let k = 0; k < G.length && G[cur].missing; k++) cur = (cur + dir + G.length) % G.length;
  const g = G[cur];
  lbImg.classList.add("swap");
  setTimeout(() => {
    lbImg.hidden = !!g.missing; lbEmpty.hidden = !g.missing;
    if (!g.missing){ lbImg.src = g.src; lbImg.alt = g.alt; }
    lbImg.onload = () => lbImg.classList.remove("swap");
    if (g.missing || lbImg.complete) lbImg.classList.remove("swap");
  }, lb.classList.contains("open") ? 180 : 0);
  document.getElementById("lbCap").textContent = g.alt;
  const vis = G.filter(x => !x.missing); document.getElementById("lbCount").textContent = String(vis.indexOf(g)+1).padStart(2,"0") + " / " + String(vis.length).padStart(2,"0");
}
function openLb(i){ lastFocus = document.activeElement; show(i); lb.classList.add("open"); lb.setAttribute("aria-hidden","false"); document.body.style.overflow = "hidden"; document.getElementById("lbClose").focus(); }
function closeLb(){ lb.classList.remove("open"); lb.setAttribute("aria-hidden","true"); document.body.style.overflow = ""; lastFocus && lastFocus.focus(); }
document.getElementById("lbClose").onclick = closeLb;
document.getElementById("lbPrev").onclick = () => show(cur-1, -1);
document.getElementById("lbNext").onclick = () => show(cur+1);
lb.addEventListener("click", e => { if (e.target.id === "lbStage") closeLb(); });
addEventListener("keydown", e => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") closeLb();
  else if (e.key === "ArrowLeft") show(cur-1, -1);
  else if (e.key === "ArrowRight") show(cur+1);
  else if (e.key === "Tab"){ const f = [...lb.querySelectorAll("button")]; const idx = f.indexOf(document.activeElement); e.preventDefault(); f[(idx + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
});
let sx = null;
lb.addEventListener("touchstart", e => sx = e.touches[0].clientX, {passive:true});
lb.addEventListener("touchend", e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); sx = null; });

/* ---------- Panel scenes (drawn on canvas) ---------- */
function rng(seed){ let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
function grain(ctx, w, h, amt){
  const n = document.createElement("canvas"); n.width = 160; n.height = 160;
  const c = n.getContext("2d"), d = c.createImageData(160,160);
  for (let i = 0; i < d.data.length; i += 4){ const v = Math.random()*255; d.data[i]=d.data[i+1]=d.data[i+2]=v; d.data[i+3]=amt; }
  c.putImageData(d,0,0); ctx.save(); ctx.globalCompositeOperation = "overlay"; ctx.fillStyle = ctx.createPattern(n,"repeat"); ctx.fillRect(0,0,w,h); ctx.restore();
}
function ridge(ctx, w, h, base, amp, r, color){
  ctx.beginPath(); ctx.moveTo(0,h);
  const f1 = 1.5 + r()*2, f2 = 4 + r()*4, p1 = r()*6, p2 = r()*6;
  for (let x = 0; x <= w; x += 6){ const t = x / w; ctx.lineTo(x, base - amp*(Math.sin(t*f1+p1)*.6 + Math.sin(t*f2+p2)*.25 + Math.sin(t*17+p1)*.05)); }
  ctx.lineTo(w,h); ctx.closePath(); ctx.fillStyle = color; ctx.fill();
}

const scenes = {
  leaf(ctx, w, h, t, st){
    if (!st.bg){
      const bg = document.createElement("canvas"); bg.width = w; bg.height = h; const c = bg.getContext("2d"); const r = rng(7);
      const sky = c.createLinearGradient(0,0,0,h); sky.addColorStop(0,"#b9ad9b"); sky.addColorStop(.45,"#d6c7ae"); sky.addColorStop(1,"#8d7a62"); c.fillStyle = sky; c.fillRect(0,0,w,h);
      const sun = c.createRadialGradient(w*.62,h*.42,0,w*.62,h*.42,w*.7); sun.addColorStop(0,"rgba(245,226,190,.75)"); sun.addColorStop(1,"rgba(245,226,190,0)"); c.fillStyle = sun; c.fillRect(0,0,w,h);
      [["rgba(150,138,120,.55)",.56,.07],["rgba(124,110,92,.7)",.64,.06],["rgba(98,84,68,.85)",.74,.05],["rgba(70,58,46,.95)",.86,.04]].forEach(([col,b,a]) => {
        ridge(c,w,h,h*b,h*a*2,r,col);
        const mist = c.createLinearGradient(0,h*b-h*.02,0,h*b+h*.08); mist.addColorStop(0,"rgba(230,220,200,0)"); mist.addColorStop(.5,"rgba(230,220,200,.35)"); mist.addColorStop(1,"rgba(230,220,200,0)"); c.fillStyle = mist; c.fillRect(0,h*b-h*.02,w,h*.1);
      });
      // a bare branch reaching in from the top
      c.strokeStyle = "rgba(48,38,30,.8)"; c.lineCap = "round";
      (function br(x,y,a,len,wd,d){ if (d > 7 || len < 4) return; const x2 = x + Math.cos(a)*len, y2 = y + Math.sin(a)*len; c.lineWidth = wd; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo((x+x2)/2 + (r()-.5)*len*.3,(y+y2)/2 + (r()-.5)*len*.3,x2,y2); c.stroke(); br(x2,y2,a + (r()-.3)*.7,len*.72,wd*.68,d+1); if (r() > .35) br(x2,y2,a - .6 - r()*.5,len*.6,wd*.6,d+1); })(w*1.02,h*.04,Math.PI*.86,w*.28,Math.max(3,w*.012),0);
      grain(c,w,h,22); st.bg = bg;
      const r2 = rng(42); st.leaves = Array.from({length:4},(_,i) => ({x:w*(.25+r2()*.6), y:h*(.2+r2()*.6), s:(i===0?1.5:.6+r2()*.5)*Math.max(10,w*.028), v:.25+r2()*.25, ph:r2()*6, rot:r2()*6}));
    }
    ctx.drawImage(st.bg,0,0);
    st.leaves.forEach((L,i) => {
      const y = ((L.y + t*L.v*h*.045) % (h*1.25)) - h*.1;
      const x = L.x + Math.sin(t*.6 + L.ph)*w*.06;
      ctx.save(); ctx.translate(x,y); ctx.rotate(L.rot + Math.sin(t*.8 + L.ph)*.9);
      ctx.scale(1, .55 + Math.abs(Math.sin(t*.7 + L.ph))*.45);
      ctx.beginPath(); ctx.moveTo(0,-L.s); ctx.bezierCurveTo(L.s*.7,-L.s*.5,L.s*.6,L.s*.5,0,L.s); ctx.bezierCurveTo(-L.s*.6,L.s*.5,-L.s*.7,-L.s*.5,0,-L.s);
      ctx.fillStyle = i === 0 ? "rgba(176,116,60,.95)" : "rgba(150,108,66,.7)"; ctx.fill();
      ctx.strokeStyle = "rgba(90,60,30,.5)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0,-L.s); ctx.lineTo(0,L.s*1.3); ctx.stroke();
      ctx.restore();
    });
  },
  lotus(ctx, w, h, t, st){
    if (!st.bg){
      const bg = document.createElement("canvas"); bg.width = w; bg.height = h; const c = bg.getContext("2d"); const r = rng(19);
      const g = c.createLinearGradient(0,0,0,h); g.addColorStop(0,"#6f665c"); g.addColorStop(1,"#4a423a"); c.fillStyle = g; c.fillRect(0,0,w,h);
      for (let i = 0; i < 260; i++){ c.fillStyle = r()>.5 ? `rgba(205,192,174,${r()*.06})` : `rgba(28,23,19,${r()*.08})`; const s = 4 + r()*w*.08; c.beginPath(); c.ellipse(r()*w, r()*h, s, s*(.4+r()*.6), r()*3, 0, 7); c.fill(); }
      const ox = w*.5, oy = h*.6; st.o = [ox, oy];
      const crack = (x,y,a,len,wd,d) => { if (d > 6) return; let px = x, py = y; c.beginPath(); c.moveTo(x,y); const steps = 10 + (r()*8|0); for (let k = 0; k < steps; k++){ a += (r()-.5)*.7; px += Math.cos(a)*len/steps; py += Math.sin(a)*len/steps; c.lineTo(px,py); if (r() > .82) crack(px,py,a + (r()>.5?1:-1)*(.5+r()*.6), len*.45, wd*.6, d+1); }
        c.strokeStyle = "rgba(22,18,15,.85)"; c.lineWidth = wd; c.stroke(); c.save(); c.translate(1,1); c.strokeStyle = "rgba(220,205,185,.14)"; c.lineWidth = wd*.6; c.stroke(); c.restore(); };
      for (let k = 0; k < 7; k++) crack(ox, oy, k/7*Math.PI*2 + r()*.5, Math.min(w,h)*(.35+r()*.4), Math.max(1.4, w*.006), 0);
      const pit = c.createRadialGradient(ox,oy,0,ox,oy,w*.12); pit.addColorStop(0,"rgba(15,12,10,.75)"); pit.addColorStop(1,"rgba(15,12,10,0)"); c.fillStyle = pit; c.fillRect(0,0,w,h);
      grain(c,w,h,26); st.bg = bg;
    }
    ctx.drawImage(st.bg,0,0);
    const [ox, oy] = st.o, s = Math.min(w, h) * .2 * (1 + Math.sin(t*.5)*.025);
    const glow = ctx.createRadialGradient(ox,oy-s*.6,0,ox,oy-s*.6,s*2.4); glow.addColorStop(0,"rgba(240,214,196,.32)"); glow.addColorStop(1,"rgba(240,214,196,0)"); ctx.fillStyle = glow; ctx.fillRect(0,0,w,h);
    ctx.strokeStyle = "rgba(96,108,70,.95)"; ctx.lineWidth = Math.max(2, s*.05); ctx.beginPath(); ctx.moveTo(ox, oy + s*.12); ctx.quadraticCurveTo(ox - s*.05, oy - s*.2, ox, oy - s*.35); ctx.stroke();
    const petal = (ang, len, wid, col) => { ctx.save(); ctx.translate(ox, oy - s*.35); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(0,0); ctx.bezierCurveTo(wid, -len*.35, wid*.6, -len*.85, 0, -len); ctx.bezierCurveTo(-wid*.6, -len*.85, -wid, -len*.35, 0, 0); ctx.fillStyle = col; ctx.fill(); ctx.restore(); };
    const open = .5 + Math.sin(t*.35)*.04;
    petal(-open, s*.85, s*.3, "rgba(206,160,150,.85)"); petal(open, s*.85, s*.3, "rgba(206,160,150,.85)");
    petal(-open*.45, s*.95, s*.3, "rgba(226,190,176,.92)"); petal(open*.45, s*.95, s*.3, "rgba(226,190,176,.92)");
    petal(0, s*1.02, s*.28, "rgba(240,214,198,.96)");
  },
  ripple(ctx, w, h, t, st){
    if (!st.bg){
      const bg = document.createElement("canvas"); bg.width = w; bg.height = h; const c = bg.getContext("2d"); const r = rng(5);
      const g = c.createLinearGradient(0,0,0,h); g.addColorStop(0,"#9a968a"); g.addColorStop(.3,"#7d7c72"); g.addColorStop(1,"#3f4440"); c.fillStyle = g; c.fillRect(0,0,w,h);
      // reflected treeline at the top
      const tl = c.createLinearGradient(0,0,0,h*.32); tl.addColorStop(0,"rgba(52,56,44,.75)"); tl.addColorStop(1,"rgba(52,56,44,0)"); c.fillStyle = tl; c.fillRect(0,0,w,h*.32);
      for (let i = 0; i < 90; i++){ const y = r()*h, a = .02 + r()*.06; c.fillStyle = `rgba(232,224,208,${a})`; c.fillRect(r()*w - w*.2, y, w*(.3+r()*.8), 1 + r()*2.5); }
      const sheen = c.createRadialGradient(w*.5,h*.38,0,w*.5,h*.38,w*.8); sheen.addColorStop(0,"rgba(236,226,206,.35)"); sheen.addColorStop(1,"rgba(236,226,206,0)"); c.fillStyle = sheen; c.fillRect(0,0,w,h);
      grain(c,w,h,18); st.bg = bg;
      st.src = [[.38,.5,0],[.64,.62,3.3],[.5,.78,6.6]];
    }
    ctx.drawImage(st.bg,0,0);
    const period = 10, maxR = Math.max(w,h)*.75;
    st.src.forEach(([sx,sy,off]) => {
      for (let k = 0; k < 4; k++){
        const p = ((t + off + k*period/4) % period) / period, R = p*maxR;
        ctx.strokeStyle = `rgba(242,236,224,${(1-p)*.5})`; ctx.lineWidth = Math.max(1, w*.0022)*(1.2-p*.6);
        ctx.beginPath(); ctx.ellipse(w*sx, h*sy, R, R*.3, 0, 0, Math.PI*2); ctx.stroke();
      }
    });
  },
  dapple(ctx, w, h, t, st, el){
    if (!st.bg){
      const bg = document.createElement("canvas"); bg.width = w; bg.height = h; const c = bg.getContext("2d"); const r = rng(+el.dataset.seed || 1);
      c.fillStyle = "#e9dfcd"; c.fillRect(0,0,w,h);
      const warm = c.createRadialGradient(w*(.3+r()*.4),h*.3,0,w*.5,h*.4,h*.9); warm.addColorStop(0,"rgba(250,240,220,.9)"); warm.addColorStop(1,"rgba(214,198,172,.6)"); c.fillStyle = warm; c.fillRect(0,0,w,h);
      // leaf shadows falling across the wall
      c.filter = `blur(${Math.max(6, w*.022)}px)`;
      for (let i = 0; i < 70; i++){
        const x = w*(r()*1.2 - .1), y = h*(r()*.55 - .05)*(r() > .7 ? 1.8 : 1), s = w*(.02 + r()*.07);
        c.fillStyle = `rgba(110,96,74,${.05 + r()*.1})`; c.beginPath(); c.ellipse(x, y, s, s*(.35+r()*.4), r()*3, 0, 7); c.fill();
      }
      c.filter = "none";
      const fade = c.createLinearGradient(0,0,0,h); fade.addColorStop(0,"rgba(233,223,205,.2)"); fade.addColorStop(.55,"rgba(233,223,205,0)"); fade.addColorStop(1,"rgba(233,223,205,.75)"); c.fillStyle = fade; c.fillRect(0,0,w,h);
      grain(c,w,h,16); st.bg = bg;
    }
    ctx.drawImage(st.bg, Math.sin(t*.12)*w*.01, 0);
  }
};

const panels = [...document.querySelectorAll(".panel[data-scene]")];
const states = new Map();
function size(p){
  const cv = p.querySelector("canvas"), dpr = Math.min(devicePixelRatio || 1, 1.5);
  const w = Math.round(p.clientWidth * dpr), h = Math.round(p.clientHeight * dpr);
  if (cv.width !== w || cv.height !== h){ cv.width = w; cv.height = h; states.set(p, {}); }
  return cv;
}
function draw(p, t){ const cv = size(p); scenes[p.dataset.scene](cv.getContext("2d"), cv.width, cv.height, t, states.get(p), p); }
const visible = new Set();
panels.forEach(p => draw(p, 4));
if (!reduce && "IntersectionObserver" in window){
  const vo = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
  panels.forEach(p => vo.observe(p));
  const t0 = performance.now();
  (function loop(now){ visible.forEach(p => draw(p, 4 + (now - t0)/1000)); requestAnimationFrame(loop); })(t0);
}
let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => panels.forEach(p => draw(p, 4)), 150); });
