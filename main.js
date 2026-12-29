// Builds the page from js/data.js and wires up the mood switch,
// the starry background, the draggable toys and the tilting cards.
(function () {
  "use strict";
  const D = window.PORTFOLIO;
  const $ = (sel) => document.querySelector(sel);
  const icon = (id, cls) => `<svg class="icon ${cls || ""}"><use href="#i-${id}"/></svg>`;
  // Escape text before it goes into the page.
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const chips = (list) => `<ul class="chips">${list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
  const GITHUB = "https://github.com/MariamMoselhi";

  /* ---------- Content ---------- */
  $("#education").innerHTML = D.education.map((e) => `
    <div class="edu">
      <p class="when">${esc(e.when)}</p>
      <p class="title">${esc(e.title)}</p>
      <p class="place">${esc(e.place)}</p>
      <p class="note">${esc(e.note)}</p>
    </div>`).join("");

  $("#journey-list").innerHTML = D.journey.map((s, i) => `
    <li>
      <span class="node" aria-hidden="true"></span>
      <div class="reveal" style="transition-delay:${i * 60}ms">
        <div class="stop card sticker">
          <div class="stop-head">
            <span class="badge ${s.kind.toLowerCase()}">${s.kind === "Now" ? "● Now" : esc(s.kind)}</span>
            <span class="stop-when">${esc(s.when)}</span>
          </div>
          <h3>${esc(s.title)}</h3>
          <p class="stop-place">${esc(s.place)}</p>
          <ul class="points">${s.points.map((p) => `<li><span>${esc(p)}</span></li>`).join("")}</ul>
          ${s.tech ? chips(s.tech) : ""}
        </div>
      </div>
    </li>`).join("");

  $("#project-grid").innerHTML = D.projects.map((p, i) => `
    <div class="reveal" style="transition-delay:${(i % 3) * 100}ms">
      <div class="tilt">
        <article class="project card sticker">
          <div class="shine" aria-hidden="true"></div>
          <div class="project-top">
            <span class="project-emoji sticker-sm">${esc(p.emoji)}</span>
            <span class="project-num">#${String(i + 1).padStart(2, "0")}</span>
          </div>
          <h3>${esc(p.title)}</h3>
          <p class="blurb">${esc(p.blurb)}</p>
          ${chips(p.tags)}
          <div class="project-link">
            ${p.repo
              ? `<a class="repo" href="${esc(p.repo)}" target="_blank" rel="noreferrer" aria-label="${esc(p.title)} on GitHub">${icon("github", "sm")} View repo ${icon("arrow-up-right", "sm")}</a>`
              : `<span class="no-repo">🔒 repo under wraps</span>`}
          </div>
        </article>
      </div>
    </div>`).join("") + `
    <div class="reveal wide" style="transition-delay:200ms">
      <div class="lab">
        <p class="lab-label">✨ Still brewing in the lab</p>
        <div class="lab-grid">${D.inTheLab.map((p) => `
          <div class="lab-item">
            <p class="title">${esc(p.emoji)} ${esc(p.title)}</p>
            <p class="blurb">${esc(p.blurb)}</p>
            <p class="tags">${esc(p.tags.join(" · "))}</p>
          </div>`).join("")}
        </div>
        <a class="lab-link" href="${GITHUB}" target="_blank" rel="noreferrer">${icon("github", "sm")} Peek at everything on GitHub</a>
      </div>
    </div>`;

  $("#skill-grid").innerHTML = D.skills.map((g, i) => `
    <div class="reveal" style="transition-delay:${(i % 3) * 100}ms">
      <div class="skill card sticker">
        <h3><span>${esc(g.emoji)}</span>${esc(g.group)}</h3>
        <ul>${g.items.map((s) => `<li class="wiggle-hover">${esc(s)}</li>`).join("")}</ul>
      </div>
    </div>`).join("");

  /* ---------- Avatar and oracle ---------- */
  const replay = (el) => { el.classList.remove("pop-in"); void el.offsetWidth; el.classList.add("pop-in"); };
  let line = 0;
  const bubble = $("#avatar-line");
  bubble.textContent = D.avatarLines[0];
  $("#avatar").addEventListener("click", () => {
    line = (line + 1) % D.avatarLines.length;
    bubble.textContent = D.avatarLines[line];
    replay(bubble);
  });
  let fact = -1;
  const factEl = $("#oracle-fact");
  $("#oracle").addEventListener("click", () => {
    fact = (fact + 1) % D.oracleFacts.length;
    factEl.textContent = D.oracleFacts[fact];
    replay(factEl);
  });

  /* ---------- Scroll reveal ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("shown"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- Tilting project cards ---------- */
  document.querySelectorAll(".project").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--ry", `${(px - 0.5) * 12}deg`);
      el.style.setProperty("--rx", `${(0.5 - py) * 12}deg`);
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
    });
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--rx", "0deg");
    });
  });

  /* ---------- Starry background ---------- */
  const canvas = $("#cosmos");
  const ctx = canvas.getContext("2d");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let colors = [];
  let w = 0, h = 0, stars = [];
  const sparks = [];
  const pointer = { x: -999, y: -999 };
  const readColors = () => {
    const css = getComputedStyle(document.documentElement);
    colors = ["--primary", "--pink", "--blue"].map((v) => css.getPropertyValue(v).trim());
  };
  const resize = () => {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(90, Math.floor((w * h) / 16000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.8 + 0.6,
      c: Math.floor(Math.random() * 3),
    }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      s.x += s.vx;
      s.y += s.vy;
      if (s.x < 0 || s.x > w) s.vx *= -1;
      if (s.y < 0 || s.y > h) s.vy *= -1;
      const d = Math.hypot(s.x - pointer.x, s.y - pointer.y);
      const near = d < 170;
      ctx.fillStyle = colors[s.c] || "white";
      ctx.globalAlpha = near ? 1 : 0.55;
      ctx.beginPath();
      ctx.arc(s.x, s.y, near ? s.r + 1.2 : s.r, 0, Math.PI * 2);
      ctx.fill();
      if (near) {
        ctx.strokeStyle = colors[s.c] || "white";
        ctx.globalAlpha = (1 - d / 170) * 0.7;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.stroke();
      }
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      p.life -= 0.02;
      if (p.life <= 0) { sparks.splice(i, 1); continue; }
      ctx.globalAlpha = p.life;
      ctx.fillStyle = colors[p.c] || "white";
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
  readColors();
  resize();
  window.addEventListener("resize", () => { resize(); if (still) draw(); });
  if (still) {
    draw();
  } else {
    window.addEventListener("pointermove", (e) => { pointer.x = e.clientX; pointer.y = e.clientY; });
    window.addEventListener("pointerdown", (e) => {
      for (let i = 0; i < 14; i++) {
        const a = Math.random() * Math.PI * 2;
        const v = Math.random() * 3 + 1;
        sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 2.5 + 1, c: i % 3, life: 1 });
      }
    });
    const loop = () => { draw(); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }

  /* ---------- Dark / light mood ---------- */
  const moodButtons = document.querySelectorAll(".mood button");
  const setMood = (mood, save) => {
    document.documentElement.classList.toggle("dark", mood === "dark");
    moodButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mood === mood)));
    if (save) { try { localStorage.setItem("mood", mood); } catch (e) { /* private mode */ } }
    readColors();
    if (still) draw();
  };
  moodButtons.forEach((b) => b.addEventListener("click", () => setMood(b.dataset.mood, true)));
  setMood(document.documentElement.classList.contains("dark") ? "dark" : "light", false);

  /* ---------- Draggable toys ---------- */
  // Add or remove toys here. fx = how far across the page (0–1), y = pixels from the top.
  const TOYS = [
    { id: "orb", label: "🔮", name: "crystal ball", fx: 0.04, y: 150, rot: -8, tone: "primary" },
    { id: "brain", label: "🧠", name: "brain", fx: 0.47, y: 110, rot: 10, tone: "pink" },
    { id: "rag", label: "RAG", name: "RAG chip", fx: 0.86, y: 560, rot: 6, chip: true, tone: "blue" },
    { id: "snake", label: "🐍", name: "Python", fx: 0.03, y: 620, rot: 12, tone: "blue" },
    { id: "planet", label: "🪐", name: "planet", fx: 0.9, y: 1050, rot: -12, tone: "pink" },
    { id: "key", label: "🗝️", name: "mystery key", fx: 0.02, y: 1500, rot: 20, tone: "card" },
    { id: "llm", label: "LLM", name: "LLM chip", fx: 0.88, y: 1900, rot: -6, chip: true, tone: "primary" },
    { id: "bot", label: "🤖", name: "robot", fx: 0.03, y: 2500, rot: -10, tone: "blue" },
    { id: "star", label: "⭐", name: "star", fx: 0.9, y: 3100, rot: 14, tone: "card" },
  ];
  const box = $("#toybox");
  const toys = TOYS.map((t) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = `toy sticker-sm tone-${t.tone}${t.chip ? " chip" : ""}`;
    el.setAttribute("aria-label", `Drag me: ${t.name}`);
    el.dataset.toy = t.id;
    el.textContent = t.label;
    box.appendChild(el);
    const b = { el, x: t.fx * box.clientWidth, y: Math.min(t.y, box.clientHeight - 100), vx: 0, vy: 0, r: t.rot, drag: false, ox: 0, oy: 0, t: 0 };
    return b;
  });
  const paint = (b) => { b.el.style.transform = `translate3d(${b.x}px,${b.y}px,0) rotate(${b.r}deg)`; };
  const clamp = (b, bounce) => {
    const maxX = box.clientWidth - b.el.offsetWidth;
    const maxY = box.clientHeight - b.el.offsetHeight;
    if (b.x < 0) { b.x = 0; if (bounce) b.vx = Math.abs(b.vx) * 0.8; }
    if (b.x > maxX) { b.x = maxX; if (bounce) b.vx = -Math.abs(b.vx) * 0.8; }
    if (b.y < 0) { b.y = 0; if (bounce) b.vy = Math.abs(b.vy) * 0.8; }
    if (b.y > maxY) { b.y = maxY; if (bounce) b.vy = -Math.abs(b.vy) * 0.8; }
  };
  toys.forEach((b) => {
    clamp(b, false);
    paint(b);
    const el = b.el;
    el.addEventListener("pointerdown", (e) => {
      const rect = box.getBoundingClientRect();
      b.drag = true;
      b.vx = 0;
      b.vy = 0;
      b.ox = e.clientX - rect.left - b.x;
      b.oy = e.clientY - rect.top - b.y;
      b.t = performance.now();
      el.setPointerCapture(e.pointerId);
      el.style.zIndex = "5";
    });
    el.addEventListener("pointermove", (e) => {
      if (!b.drag) return;
      const rect = box.getBoundingClientRect();
      const nx = e.clientX - rect.left - b.ox;
      const ny = e.clientY - rect.top - b.oy;
      const now = performance.now();
      const dt = Math.max(1, now - b.t);
      b.vx = Math.max(-45, Math.min(45, ((nx - b.x) / dt) * 16));
      b.vy = Math.max(-45, Math.min(45, ((ny - b.y) / dt) * 16));
      b.t = now;
      b.x = nx;
      b.y = ny;
      clamp(b, false);
      paint(b);
    });
    const up = () => { b.drag = false; el.style.zIndex = ""; };
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  });
  const tick = () => {
    toys.forEach((b) => {
      if (b.drag) return;
      if (Math.abs(b.vx) < 0.05 && Math.abs(b.vy) < 0.05) return;
      b.x += b.vx;
      b.y += b.vy;
      b.r += b.vx * 0.6;
      b.vx *= 0.965;
      b.vy *= 0.965;
      clamp(b, true);
      paint(b);
    });
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
