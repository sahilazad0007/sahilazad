const ROOT = location.pathname.includes("/notes/") ? "../" : "";
const SHOW_BLOG = false; // change to true to bring the blog back

const navigation = [
  ["home", "index.html", "Home"],
  ["services", "services.html", "Services"],
  ["projects", "projects.html", "Projects"],
  ...(SHOW_BLOG ? [["blog", "blog.html", "Blog"]] : []),
  ["about", "about.html", "About"],
  ["contact", "contact.html", "Contact"]
];
const currentPage = document.body.dataset.page;
const arrow = '<span aria-hidden="true">↗</span>';
const SERVICES = [["data-analytics.html","Data analytics"],["ai-automation.html","AI and automation"],["business-intelligence.html","Business intelligence"],["process-automation.html","Business process automation"],["web-development.html","Web development"]];
const servicesMenu = () => `<div class="has-menu"><a href="${ROOT}services.html"${currentPage === "services" ? ' aria-current="page"' : ""}>Services</a><button type="button" class="sub-toggle" aria-label="Show services" aria-expanded="false">▾</button><div class="submenu">${SERVICES.map(([href, label]) => `<a href="${ROOT}${href}">${label}</a>`).join("")}</div></div>`;
const navLink = ([page, href, label]) => page === "services" ? servicesMenu() : `<a href="${ROOT}${href}"${page === currentPage ? ' aria-current="page"' : ""}${page === "contact" ? ' class="nav-contact"' : ""}>${label}${page === "contact" ? arrow : ""}</a>`;
const wordmark = `<a href="${ROOT}index.html" class="brand logo" aria-label="Sahil Azad, home"><span aria-hidden="true">sah<span class="dot-i">ı</span>l<b>azad</b></span></a>`;
document.body.insertAdjacentHTML("afterbegin", `
  <div class="progress" aria-hidden="true"></div>
  <a href="#main" class="skip-link">Skip to content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      ${wordmark}
      <button class="menu-button" type="button" aria-controls="site-nav" aria-expanded="false">Menu <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true"><path d="M2 6h14M2 12h14" stroke="currentColor" stroke-width="1.5"/></svg></button>
      <nav class="site-nav" aria-label="Main navigation" id="site-nav">${navigation.map(navLink).join("")}<button class="theme-toggle" type="button" aria-label="Switch between light and dark mode"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor"/></svg></button></nav>
    </div>
  </header>`);
document.body.insertAdjacentHTML("beforeend", `
  <footer class="site-footer">
    <div class="wrap footer-top"><p class="footer-line">Messy data in. Clear answers out.</p><a class="button" href="${ROOT}contact.html">Start a conversation ${arrow}</a></div>
    <div class="wrap footer-inner"><p>© ${new Date().getFullYear()} Sahil Azad</p><nav aria-label="Footer navigation"><a href="${ROOT}about.html">About</a>${SHOW_BLOG ? `<a href="${ROOT}blog.html">Blog</a>` : ""}<a href="${ROOT}contact.html">Contact ${arrow}</a><a href="https://www.linkedin.com/in/sahil-azad-64802a252/" target="_blank" rel="noopener noreferrer">LinkedIn ${arrow}</a><a href="https://github.com/sahilazad0007" target="_blank" rel="noopener noreferrer">GitHub ${arrow}</a></nav><a class="to-top" href="#">Back to top <span aria-hidden="true">↑</span></a></div>
  </footer>`);

const menuButton = document.querySelector(".menu-button");
const siteNav = document.getElementById("site-nav");
function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  siteNav.classList.toggle("is-open", open);
}
menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
});
// Progressive scroll reveals. Native IntersectionObserver keeps the site lightweight.
(function addScrollMotion() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = [
    '.section-head', '.expertise-card', '.project-card', '.background-group',
    '.timeline-entry', '.skill', '.feature-post', '.post-row', '.page-intro',
    '.reading-head', '.chips', '.dashboard', '.reading > h2', '.reading > p',
    '.reading > ol', '.reading > ul', '.contact-layout > *', '.contact-form',
    '.closing > *', '.article-next'
  ].join(',');

  if (reduceMotion) return;
  document.body.classList.add('js-motion');

  const targets = [...document.querySelectorAll(revealTargets)];
  targets.forEach((element, index) => {
    if (element.closest('.hero')) return;
    const direction = element.matches('.contact-form, .feature-art') ? 'reveal-right' : 'reveal-up';
    element.classList.add(direction);
    const siblingIndex = [...element.parentElement.children].indexOf(element);
    element.style.setProperty('--reveal-delay', `${Math.min(siblingIndex * 75, 300)}ms`);
  });

  if (!('IntersectionObserver' in window)) {
    targets.forEach(element => element.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      activeObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' });

  targets.forEach(element => {
    if (!element.closest('.hero')) observer.observe(element);
  });
})();

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Home hero: noisy points settle into a trend.
(function signal() {
  const canvas = document.getElementById("signal");
  if (!canvas) return;
  const c = canvas.getContext("2d");
  const dots = Array.from({ length: 90 }, (_, i) => ({ x: i / 89, noise: Math.random(), y: 0.82 - 0.6 * (i / 89) - 0.07 * Math.sin(i / 8) }));
  let start, frame;
  function draw(now) {
    start ??= now;
    const t = still ? 1 : Math.min((now - start) / 2600, 1), e = 1 - (1 - t) ** 3;
    const w = canvas.clientWidth, h = canvas.clientHeight, r = devicePixelRatio || 1;
    canvas.width = w * r; canvas.height = h * r; c.scale(r, r);
    const px = (d) => 16 + d.x * (w - 32), py = (d) => (d.noise * (1 - e) + d.y * e) * h;
    c.strokeStyle = "#ffffff14";
    for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo(0, h * k / 5); c.lineTo(w, h * k / 5); c.stroke(); }
    c.globalAlpha = e; c.strokeStyle = "#ffb020"; c.lineWidth = 3; c.beginPath();
    dots.forEach((d, i) => c[i ? "lineTo" : "moveTo"](px(d), py(d))); c.stroke(); c.globalAlpha = 1;
    dots.forEach((d) => { c.fillStyle = "#9db0ff"; c.beginPath(); c.arc(px(d), py(d), 3, 0, 7); c.fill(); });
    if (t < 1) frame = requestAnimationFrame(draw);
  }
  const play = () => { cancelAnimationFrame(frame); start = undefined; frame = requestAnimationFrame(draw); };
  document.getElementById("replay").onclick = play;
  addEventListener("resize", () => { cancelAnimationFrame(frame); start = -1e9; frame = requestAnimationFrame(draw); });
  play();
})();
// Tabs: show one section at a time (home services, about skills)
function makeTabs(panels, mount, label) {
  if (!panels.length) return;
  const bar = document.createElement("div");
  bar.className = "tabbar";
  bar.setAttribute("role", "tablist");
  bar.setAttribute("aria-label", label);
  mount(bar);
  const buttons = panels.map((panel) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = panel.querySelector("h2, h3").textContent;
    b.setAttribute("role", "tab");
    panel.setAttribute("role", "tabpanel");
    bar.append(b);
    return b;
  });
  const select = (n) => panels.forEach((panel, i) => {
    panel.hidden = i !== n;
    panel.classList.toggle("tab-in", i === n);
    buttons[i].setAttribute("aria-selected", i === n);
  });
  buttons.forEach((b, i) => (b.onclick = () => select(i)));
  const fromHash = () => panels.findIndex((p) => p.id && "#" + p.id === location.hash);
  select(Math.max(fromHash(), 0));
  addEventListener("hashchange", () => { if (fromHash() >= 0) select(fromHash()); });
}

document.querySelectorAll(".skills-grid").forEach((grid) => {
  grid.classList.add("tabbed");
  makeTabs([...grid.querySelectorAll(".skill")], (bar) => grid.prepend(bar), "Skills");
});
// Ticker: show logos instead of names
const LOGOS = {
  "Power BI": "logos/microsoft-power-bi",
  "SQL": "vscode-icons/file-type-sql",
  "Excel": "vscode-icons/file-type-excel",
  "Python": "logos/python",
  "Apps Script": "simple-icons/googleappsscript",
  "VBA": "vscode-icons/file-type-vba",
  "n8n": "logos/n8n-icon",
  "LangChain": "logos/langchain-icon",
  "Looker Studio": "logos/looker-icon",
  "PostgreSQL": "logos/postgresql"
};

document.querySelectorAll(".ticker span:not(.dup)").forEach((item) => {
  const name = item.textContent.trim();
  if (!LOGOS[name]) return;
  const img = new Image();
  img.alt = img.title = name;
  img.onerror = () => item.replaceChildren(name); // show the name if a logo fails
  img.src = `https://api.iconify.design/${LOGOS[name]}.svg` + (name === "Apps Script" ? "?color=%234285F4" : "");
  item.replaceChildren(img);
});

// ===== Upgrade: theme, progress, motion, 3D =====
const webgl = () => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl") || c.getContext("experimental-webgl")); } catch { return false; } };
let threeLoad;
const loadThree = () => (threeLoad ??= new Promise((ok, no) => {
  if (window.THREE) return ok(window.THREE);
  const s = document.createElement("script");
  s.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
  s.onload = () => ok(window.THREE); s.onerror = no; document.head.append(s);
}));

document.querySelector(".theme-toggle")?.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch {}
});

(function progress() {
  const bar = document.querySelector(".progress"); let queued = false;
  const update = () => { queued = false; const max = document.documentElement.scrollHeight - innerHeight; bar.style.setProperty("--p", max > 0 ? scrollY / max : 0); };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();

(function words() {
  const h = document.querySelector(".home-hero h1"); if (!h || still) return;
  let i = 0;
  const walk = (node) => [...node.childNodes].forEach((c) => {
    if (c.nodeType === 3) {
      const frag = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach((t) => {
        if (!t.trim()) return frag.append(t);
        const s = document.createElement("span"); s.className = "w"; s.style.setProperty("--i", i++); s.textContent = t; frag.append(s);
      });
      c.replaceWith(frag);
    } else if (c.nodeType === 1 && c.tagName !== "BR") walk(c);
  });
  walk(h);
})();

if (!still && matchMedia("(pointer:fine)").matches) {
  document.querySelectorAll(".button").forEach((b) => {
    b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .18}px ${(e.clientY - r.top - r.height / 2) * .28}px`; });
    b.addEventListener("pointerleave", () => (b.style.translate = ""));
  });
}

// Hero 3D: cubes scatter, then stack into a bar chart. Falls back to flat tiles without WebGL.
(function board() {
  const box = document.getElementById("tiles"); if (!box) return;
  const COLS = [3, 4, 4, 6, 7, 9];
  const buttons = document.querySelectorAll(".switch button");
  let touched = false, setView = () => {};
  const press = (v) => buttons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === v));
  buttons.forEach((b) => (b.onclick = () => { touched = true; press(b.dataset.v); setView(b.dataset.v); }));

  function flat() {
    const tiles = COLS.flatMap((n, col) => Array.from({ length: n }, (_, row) => ({ tile: box.appendChild(document.createElement("i")), col, row })));
    return (v) => tiles.forEach(({ tile, col, row }, i) => {
      const c = v === "clear";
      tile.style.left = `${c ? 4 + col * 16 : Math.random() * 86}%`;
      tile.style.bottom = `${c ? row * 10.5 : Math.random() * 90}%`;
      tile.style.rotate = c ? "0deg" : `${Math.random() * 90 - 45}deg`;
      tile.style.transitionDelay = `${i * 12}ms`;
      tile.classList.toggle("top", c && col === 5);
    });
  }

  function solid(T) {
    const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    box.append(renderer.domElement);
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(38, 1, .1, 60);
    scene.add(new T.AmbientLight(0xffffff, .6));
    const sun = new T.DirectionalLight(0xffffff, .9); sun.position.set(4, 8, 6); scene.add(sun);
    const glow = new T.PointLight(0xdff25b, .9, 30); glow.position.set(5, 4, 4); scene.add(glow);
    const group = new T.Group(); scene.add(group);
    const grid = new T.GridHelper(14, 14, 0x4fb3a9, 0x1d5c62); grid.material.transparent = true; grid.material.opacity = .35; grid.position.y = -.3; group.add(grid);
    const geo = new T.BoxGeometry(.9, .5, .9), cubes = [];
    COLS.forEach((n, col) => { for (let row = 0; row < n; row++) {
      const m = new T.Mesh(geo, new T.MeshStandardMaterial({ color: col === 5 ? 0xdff25b : 0x4fb3a9, roughness: .45, metalness: .1 }));
      const mess = new T.Vector3((Math.random() - .5) * 10, Math.random() * 6, (Math.random() - .5) * 5);
      m.position.copy(mess); group.add(m);
      cubes.push({ m, mess, seed: Math.random() * 6.28, spin: new T.Vector3(Math.random() * 3, Math.random() * 3, Math.random() * 3), clear: new T.Vector3((col - 2.5) * 1.15, row * .56 + .2, 0) });
    } });
    let view = "messy", t0 = performance.now(), mx = 0, my = 0, sy = 0;
    addEventListener("pointermove", (e) => { const r = box.getBoundingClientRect(); mx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) * 2)); my = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - .5) * 2)); });
    addEventListener("scroll", () => (sy = scrollY), { passive: true });
    const fit = () => { const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; cam.position.set(0, 3.6, Math.max(11.6, 13.1 / cam.aspect)); cam.lookAt(0, 2.7, 0); cam.updateProjectionMatrix(); };
    const wrap = (r) => { r %= 2 * Math.PI; return r > Math.PI ? r - 2 * Math.PI : r < -Math.PI ? r + 2 * Math.PI : r; };
    function frame(now, snap) {
      const k = now / 1000, clear = view === "clear";
      cubes.forEach((c, i) => {
        if (!snap && now - t0 < i * 14) return;
        const tgt = clear ? c.clear : c.mess, bob = clear || snap ? 0 : Math.sin(k * .9 + c.seed) * .25, f = snap ? 1 : .09, p = c.m.position, e = c.m.rotation;
        p.x += (tgt.x - p.x) * f; p.y += (tgt.y + bob - p.y) * f; p.z += (tgt.z - p.z) * f;
        if (clear) { e.x = wrap(e.x) * (snap ? 0 : .88); e.y = wrap(e.y) * (snap ? 0 : .88); e.z = wrap(e.z) * (snap ? 0 : .88); }
        else { e.x += c.spin.x * .004; e.y += c.spin.y * .004; e.z += c.spin.z * .004; }
      });
      const f = snap ? 1 : .05;
      group.rotation.y += ((mx * .5 + (clear ? -.35 : 0) + sy * .0008) - group.rotation.y) * f;
      group.rotation.x += ((-.12 + my * .12) - group.rotation.x) * f;
      renderer.render(scene, cam);
    }
    setView = (v) => { view = v; t0 = performance.now(); if (still) frame(0, true); };
    new ResizeObserver(() => { fit(); if (still) frame(0, true); }).observe(box);
    fit();
    if (still) return setView;
    let raf; const loop = (now) => { frame(now); raf = requestAnimationFrame(loop); };
    new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(loop); }).observe(box);
    return setView;
  }

  const start = (v) => { press(v); setView(v); };
  const finish = () => { if (still) return start("clear"); start("messy"); setTimeout(() => { if (!touched) start("clear"); }, 1400); };
  if (webgl()) loadThree().then((T) => { setView = solid(T); finish(); }).catch(() => { setView = flat(); finish(); });
  else { setView = flat(); finish(); }
})();

// About 3D: a slowly turning data network.
(function orbit() {
  const box = document.getElementById("orbit"); if (!box || !webgl()) return;
  loadThree().then((T) => {
    const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); box.append(renderer.domElement);
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, .1, 50), group = new T.Group(); scene.add(group);
    const N = 56, R = 2.3, pts = [];
    for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), th = i * 2.399963; pts.push(new T.Vector3(Math.cos(th) * r * R, y * R, Math.sin(th) * r * R)); }
    pts.forEach((p, i) => { const s = new T.Mesh(new T.SphereGeometry(i % 7 === 0 ? .11 : .06, 12, 12), new T.MeshBasicMaterial({ color: i % 7 === 0 ? 0xdff25b : 0x4fb3a9 })); s.position.copy(p); group.add(s); });
    const verts = []; pts.forEach((a, i) => pts.slice(i + 1).forEach((b) => { if (a.distanceTo(b) < 1.2) verts.push(a.x, a.y, a.z, b.x, b.y, b.z); }));
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
    group.add(new T.LineSegments(g, new T.LineBasicMaterial({ color: 0x4fb3a9, transparent: true, opacity: .45 })));
    let mx = 0, my = 0;
    box.addEventListener("pointermove", (e) => { const r = box.getBoundingClientRect(); mx = ((e.clientX - r.left) / r.width - .5) * 2; my = ((e.clientY - r.top) / r.height - .5) * 2; });
    const fit = () => { const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; cam.position.z = Math.max(8, 8.4 / cam.aspect); cam.updateProjectionMatrix(); renderer.render(scene, cam); };
    new ResizeObserver(fit).observe(box); fit();
    if (still) return;
    let raf; const loop = () => { group.rotation.y += .003; group.rotation.x += (my * .4 - group.rotation.x) * .05; group.position.x += (mx * .3 - group.position.x) * .05; renderer.render(scene, cam); raf = requestAnimationFrame(loop); };
    new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(loop); }).observe(box);
  }).catch(() => box.remove());
})();
// Keep all service cards permanently open
document.querySelectorAll(".topics details").forEach((d) => {
  d.open = true;
  d.querySelector("summary").addEventListener("click", (e) => e.preventDefault());
  d.addEventListener("toggle", () => { d.open = true; });
});
// ===== Cursor effects: spotlight, card glow, dot + ring =====
(function cursorFx() {
  if (still || !matchMedia("(pointer:fine)").matches) return;
  const root = document.documentElement;
  const make = (cls) => { const el = document.createElement("div"); el.className = cls; el.setAttribute("aria-hidden", "true"); document.body.append(el); return el; };
  const spot = make("spotlight"), dot = make("cursor-dot"), ring = make("cursor-ring");
  root.classList.add("has-cursor");

  // Cards that get the following glow
  document.querySelectorAll(".topics details,.focus a,.skill,.project-card,.direct-links li,.post-row,.timeline-entry")
    .forEach((c) => (c.dataset.glow = ""));

  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
  addEventListener("pointermove", (e) => {
    x = e.clientX; y = e.clientY;
    root.style.setProperty("--mx", x + "px");
    root.style.setProperty("--my", y + "px");
    root.classList.add("cursor-on");
    const t = e.target;
    root.classList.toggle("cursor-text", !!t.closest?.("input,textarea"));
    root.classList.toggle("cursor-link", !!t.closest?.("a,button,summary,label"));
    const card = t.closest?.("[data-glow]");
    if (card) {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", x - r.left + "px");
      card.style.setProperty("--y", y - r.top + "px");
    }
  }, { passive: true });
  document.addEventListener("pointerleave", () => root.classList.remove("cursor-on"));

  (function loop() {
    rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
   dot.style.translate = `${x}px ${y}px`;
ring.style.translate = `${rx}px ${ry}px`;
    requestAnimationFrame(loop);
  })();
})();
// ===== Contact form -> Google Sheet =====
(function contactForm() {
  const form = document.querySelector(".contact-form"); if (!form) return;
  const URL = "https://script.google.com/macros/s/AKfycbwkfPe_SqVc-InQUZZnDStVBvL0jPwz-q4onI32fi331GIHav5nvQRfGa80dwkjNv0/exec";
  const btn = form.querySelector("button[type=submit]"), status = form.querySelector(".form-status");
  const label = btn.innerHTML;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    btn.disabled = true; btn.textContent = "Sending…"; status.textContent = "";
    try {
  const res = await fetch(URL, { method: "POST", body: new URLSearchParams(new FormData(form)) });
  const data = await res.json();
  if (!data.ok) throw new Error(data.error);
  location.href = "thanks.html";
} catch {
  btn.disabled = false; btn.innerHTML = label;
  status.textContent = "Something went wrong. Please try again or message me on WhatsApp.";
}
  });
})();
// ===== Loading screen =====
(function loader() {
  const el = document.getElementById("loader"); if (!el) return;
  let seen = null; try { seen = sessionStorage.getItem("loaded"); } catch {}
  if (seen || still) { el.remove(); return; } // only once per visit, skipped for reduced motion

  const line = el.querySelector(".loader-line i"), count = el.querySelector(".loader-count");
  const MIN = 1400, t0 = performance.now();
  let ready = document.readyState === "complete", shown = 0;
  addEventListener("load", () => (ready = true), { once: true });

  (function tick(now) {
    const t = Math.min((now - t0) / MIN, 1);
    const target = ready ? 1 : Math.min(t, 0.9);        // waits at 90% until the page has truly loaded
    shown += (target - shown) * 0.12;
    if (target - shown < 0.002) shown = target;
    line.style.setProperty("--p", shown);
    count.textContent = Math.round(shown * 100) + "%";
    if (shown >= 1 && t >= 1) {
      el.classList.add("done");
      try { sessionStorage.setItem("loaded", "1"); } catch {}
      setTimeout(() => el.remove(), 1100);
      return;
    }
    requestAnimationFrame(tick);
  })(t0);
})();

// Services dropdown: the arrow opens it on touch and keyboard
(function submenu() {
  const wrap = document.querySelector(".has-menu"); if (!wrap) return;
  const btn = wrap.querySelector(".sub-toggle");
  const set = (open) => { wrap.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); };
  btn.addEventListener("click", () => set(!wrap.classList.contains("open")));
  document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) set(false); });
  wrap.addEventListener("keydown", (e) => { if (e.key === "Escape") { set(false); btn.focus(); } });
})();

// ===== Animations: click ripple and staggered scroll reveal =====
(function extraMotion() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.addEventListener("pointerdown", (e) => {
    const b = e.target.closest(".button, .switch button");
    if (!b) return;
    const r = b.getBoundingClientRect(), s = document.createElement("span");
    s.className = "ripple";
    s.style.left = `${e.clientX - r.left}px`;
    s.style.top = `${e.clientY - r.top}px`;
    b.append(s);
    setTimeout(() => s.remove(), 600);
  });
  if (!("IntersectionObserver" in window)) return;
  const items = document.querySelectorAll(".topics details, .process li, .faq details, .area-head, .closing, .showcase");
  const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("fx-in");
    io.unobserve(entry.target);
  }), { threshold: 0.1 });
  items.forEach((el, i) => {
    el.style.setProperty("--d", `${(i % 3) * 0.1}s`);
    el.classList.add("fx");
    io.observe(el);
  });
})();

// ===== Home services: spotlight and staggered entrance =====
(function bento() {
  const cards = document.querySelectorAll(".bx-card");
  if (!cards.length) return;
  cards.forEach((c) => c.addEventListener("pointermove", (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", `${e.clientX - r.left}px`);
    c.style.setProperty("--my", `${e.clientY - r.top}px`);
  }));
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.replace("wait", "show");
    io.unobserve(entry.target);
  }), { threshold: 0.15 });
  cards.forEach((c, i) => { c.style.setProperty("--d", `${(i % 3) * 0.12}s`); c.classList.add("wait"); io.observe(c); });
})();

// Footer stays hidden until the visitor scrolls to it
(function footerReveal() {
  const footer = document.querySelector(".site-footer");
  if (!footer || !("IntersectionObserver" in window)) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  footer.classList.add("footer-hidden");
  new IntersectionObserver(([entry]) => {
    footer.classList.toggle("footer-hidden", !entry.isIntersecting);
  }).observe(footer);
  footer.addEventListener("focusin", () => footer.classList.remove("footer-hidden"));
})();
