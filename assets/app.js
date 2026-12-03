/* Portfólio interativo — Amanda Bonfim
   Tudo que é conteúdo fica em data.js; aqui só a lógica. */
(() => {
  "use strict";
  const D = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const store = {
    get(k, d) { try { const v = localStorage.getItem("ab:" + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem("ab:" + k, JSON.stringify(v)); } catch { /* sem storage, segue o jogo */ } },
  };

  /* ---------------- Idioma ---------------- */
  const EN = {
    "nav.player": "Player", "nav.career": "Career", "nav.galaxy": "Projects", "nav.lanes": "Skills",
    "nav.trophies": "Trophies", "nav.contact": "Contact",
    "start.player": "PLAYER 1 · READY",
    "start.lead": "Full-stack developer and Software Engineering student in Salvador, Brazil. I build websites that go live, APIs, automation (RPA) and cloud solutions.",
    "start.cta": "PRESS START",
    "player.title": "Player card", "player.sub": "Starting line-up: profile, goal and attributes",
    "player.flip": "CLICK TO FLIP", "player.langs": "LANGUAGES", "player.edu": "UNIVERSITY",
    "player.degree": "B.Sc. in Software Engineering", "player.degreeMeta": "Started 2023/2 · In progress",
    "player.profile": "PROFILE",
    "player.profileText": "Software Engineering student with professional IT experience in systems development, user support and process automation. I have hands-on experience with freelance websites and RPA, and with corporate systems. Organized, analytical and focused on solving problems.",
    "player.goal": "GOAL",
    "player.goalText": "To work as a Junior Developer focused on Web Development, Backend, RPA/Automation and Cloud, using what I know about software, databases, APIs and automation to build efficient solutions.",
    "player.traits": "SPECIAL ABILITIES", "player.interests": "PROFESSIONAL INTERESTS",
    "career.title": "Transfer history", "career.sub": "The clubs I've played for, from the latest to the first",
    "pen.title": "HALF-TIME · TAKE A PENALTY", "pen.aim": "Pick a corner:",
    "pen.left": "← Left", "pen.center": "Center", "pen.right": "Right →",
    "galaxy.title": "Galaxy map", "galaxy.sub": "Each planet is a project. Click one to open its mission briefing.",
    "galaxy.briefing": "PROJECT BRIEFING", "galaxy.pick": "Select a planet to see the details.",
    "lanes.title": "Skills Olympic final", "lanes.sub": "Six lanes, one for each technical area on my résumé",
    "trophies.title": "Trophy room", "trophies.sub": "Courses and certifications. Click a medal to see the certificate.",
    "trophies.courses": "ITEMS COLLECTED AT UCSAL · COURSES",
    "contact.continue": "CONTINUE?", "contact.title": "Shall we play on the same team?",
    "contact.sub": "I'm open to Junior Developer opportunities: Web, Backend, RPA and Cloud.",
    "contact.secret": "hint: ↑ ↑ ↓ ↓ ← → ← → B A",
    "foot.made": "Made with plain HTML, CSS and JavaScript · Salvador, Brazil",
  };
  const UI = {
    pt: {
      typed: ["> sites em produção 🌐", "> APIs e back-end ⚙️", "> robôs de RPA 🤖", "> AWS Cloud Practitioner ☁️", "> ERP TOTVS Protheus 🧾"],
      current: "ATUAL", promo: "PROMOVIDA",
      filters: { all: "TODOS", web: "WEB", auto: "RPA & BOTS", data: "DADOS", mobile: "MOBILE", acad: "ACADÊMICO" },
      cats: { web: "WEB", auto: "RPA & BOTS", data: "DADOS", mobile: "MOBILE", acad: "ACADÊMICO" },
      code: "Código ↗", live: "Ver no ar", livePriv: "Código privado (cliente)",
      lane: "RAIA", view: "VER CERTIFICADO ↗", inprog: "SEM PDF PÚBLICO",
      goal: "GOOOOL! ⚽", save: "DEFENDEU! 🧤", again: "Bata de novo!",
      ach: "CONQUISTA DESBLOQUEADA",
      achs: {
        player: "Escalação conferida", career: "Olheiro de carreira", galaxy: "Explorador da galáxia",
        lanes: "Mergulho nas raias", trophies: "Visita à sala de troféus", contact: "Chegou ao fim do jogo",
        goal: "Artilheiro do intervalo", konami: "Código secreto! Modo turbo",
      },
      interests: ["Desenvolvimento Web", "Backend", "RPA / Automação", "Dados", "Segurança da Informação", "Cloud / Infraestrutura"],
    },
    en: {
      typed: ["> websites in production 🌐", "> APIs & back-end ⚙️", "> RPA bots 🤖", "> AWS Cloud Practitioner ☁️", "> TOTVS Protheus ERP 🧾"],
      current: "CURRENT", promo: "PROMOTED",
      filters: { all: "ALL", web: "WEB", auto: "RPA & BOTS", data: "DATA", mobile: "MOBILE", acad: "ACADEMIC" },
      cats: { web: "WEB", auto: "RPA & BOTS", data: "DATA", mobile: "MOBILE", acad: "ACADEMIC" },
      code: "Code ↗", live: "See it live", livePriv: "Private code (client)",
      lane: "LANE", view: "VIEW CERTIFICATE ↗", inprog: "NO PUBLIC PDF",
      goal: "GOOOOAL! ⚽", save: "SAVED! 🧤", again: "Shoot again!",
      ach: "ACHIEVEMENT UNLOCKED",
      achs: {
        player: "Line-up checked", career: "Career scout", galaxy: "Galaxy explorer",
        lanes: "Dived into the lanes", trophies: "Trophy room visit", contact: "Reached the end of the game",
        goal: "Half-time top scorer", konami: "Secret code! Turbo mode",
      },
      interests: ["Web Development", "Backend", "RPA / Automation", "Data", "Information Security", "Cloud / Infrastructure"],
    },
  };
  const PT = {};
  $$("[data-i18n]").forEach((el) => { PT[el.dataset.i18n] = el.textContent; });

  let lang = store.get("lang", (navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en");
  const t = () => UI[lang];
  const L = (o, base) => (lang === "en" ? o[base + "En"] || o.en || o[base] : o[base + "Pt"] || o.pt || o[base]);

  function applyLang() {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    $$("[data-i18n]").forEach((el) => { el.textContent = (lang === "en" ? EN : PT)[el.dataset.i18n] ?? el.textContent; });
    $("#langBtn").textContent = lang === "pt" ? "EN" : "PT";
    $("#langBtn").setAttribute("aria-label", lang === "pt" ? "Switch to English" : "Mudar para português");
    renderAll();
    restartTyped();
  }
  $("#langBtn").addEventListener("click", () => { lang = lang === "pt" ? "en" : "pt"; store.set("lang", lang); applyLang(); });

  /* ---------------- Céu estrelado ---------------- */
  const cv = $("#stars"), cx = cv.getContext("2d");
  let stars = [], shooting = null, W = 0, H = 0, DPR = 1;
  function resize() {
    DPR = Math.min(devicePixelRatio || 1, 2);
    W = cv.width = innerWidth * DPR; H = cv.height = innerHeight * DPR;
    const n = Math.round((innerWidth * innerHeight) / 5200);
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 1.3 + 0.3) * DPR,
      z: Math.random() * 0.8 + 0.2, tw: Math.random() * Math.PI * 2,
      c: ["#ffffff", "#c7d2fe", "#fde68a", "#a5f3fc"][(Math.random() * 4) | 0],
    }));
  }
  function sky(ts) {
    cx.clearRect(0, 0, W, H);
    const off = scrollY * DPR;
    for (const s of stars) {
      const y = (((s.y - off * s.z * 0.25) % H) + H) % H;
      cx.globalAlpha = reduced ? 0.8 : 0.55 + Math.sin(ts / 700 + s.tw) * 0.35;
      cx.fillStyle = s.c; cx.beginPath(); cx.arc(s.x, y, s.r, 0, 7); cx.fill();
    }
    if (!reduced) {
      if (!shooting && Math.random() < 0.004) shooting = { x: Math.random() * W, y: Math.random() * H * 0.4, l: 0 };
      if (shooting) {
        const s = shooting; s.l += 18 * DPR; s.x += 14 * DPR; s.y += 7 * DPR;
        const g = cx.createLinearGradient(s.x, s.y, s.x - 120 * DPR, s.y - 60 * DPR);
        g.addColorStop(0, "rgba(255,255,255,.9)"); g.addColorStop(1, "rgba(255,255,255,0)");
        cx.globalAlpha = 1; cx.strokeStyle = g; cx.lineWidth = 2 * DPR;
        cx.beginPath(); cx.moveTo(s.x, s.y); cx.lineTo(s.x - 120 * DPR, s.y - 60 * DPR); cx.stroke();
        if (s.l > 900 * DPR) shooting = null;
      }
    }
    cx.globalAlpha = 1;
    requestAnimationFrame(sky);
  }
  addEventListener("resize", resize); resize(); requestAnimationFrame(sky);

  /* ---------------- Texto digitado ---------------- */
  let typedTimer;
  function restartTyped() {
    clearTimeout(typedTimer);
    const el = $("#typed"), lines = t().typed;
    if (reduced) { el.textContent = lines[0]; return; }
    let i = 0, j = 0, del = false;
    (function step() {
      const line = [...lines[i]];
      el.textContent = line.slice(0, j).join("");
      if (!del && j < line.length) j++;
      else if (!del) { del = true; typedTimer = setTimeout(step, 1400); return; }
      else if (j > 0) j--;
      else { del = false; i = (i + 1) % lines.length; }
      typedTimer = setTimeout(step, del ? 30 : 70);
    })();
  }

  /* ---------------- XP (progresso da rolagem) ---------------- */
  const xp = $("#xpFill");
  addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    xp.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  }, { passive: true });

  /* ---------------- Conquistas ---------------- */
  const ACH_KEYS = ["player", "career", "galaxy", "lanes", "trophies", "contact", "goal", "konami"];
  const ACH_ICON = { player: "🃏", career: "📋", galaxy: "🪐", lanes: "🏊‍♀️", trophies: "🏆", contact: "🕹️", goal: "⚽", konami: "🚀" };
  let got = new Set(store.get("ach", []).filter((k) => ACH_KEYS.includes(k)));
  const toastQ = [];
  let toasting = false;
  function updateAchCount() {
    const el = $("#achCount");
    el.textContent = `🏆 ${got.size}/${ACH_KEYS.length}`;
    el.title = lang === "pt" ? "Conquistas" : "Achievements";
  }
  function unlock(k) {
    if (got.has(k)) return;
    got.add(k); store.set("ach", [...got]); updateAchCount();
    toastQ.push(k); if (!toasting) nextToast();
  }
  function nextToast() {
    const k = toastQ.shift(); if (!k) { toasting = false; return; }
    toasting = true;
    const el = $("#toast");
    el.innerHTML = `<span class="ti">${ACH_ICON[k]}</span><div><div class="tt">${t().ach}</div><div class="td">${t().achs[k]}</div></div>`;
    el.classList.add("show");
    setTimeout(() => { el.classList.remove("show"); setTimeout(nextToast, 450); }, 2600);
  }

  /* ---------------- Ficha da jogadora ---------------- */
  function renderPlayer() {
    $("#futStats").innerHTML = D.traits.slice(0, 6).map((x) => `<div><b>${x.key}</b> ${x.icon}</div>`).join("");
    $("#traits").innerHTML = D.traits.map((x) => `<div class="trait">${x.icon} ${L(x, "")}<span class="tk">${x.key}</span></div>`).join("");
    $("#interests").innerHTML = t().interests.map((x) => `<span class="chip">${x}</span>`).join("");
    $("#langList").innerHTML = D.languages.map((x) =>
      `<div class="lang-row"><span>${x.flag}</span><span>${L(x, "")}<br><small class="muted">${L(x, "lvl")}</small></span>` +
      `<span class="hearts" aria-label="${x.lvl}/4">${"❤️".repeat(x.lvl)}${"🖤".repeat(4 - x.lvl)}</span></div>`).join("");
  }
  const card = $("#futCard");
  const flip = () => card.classList.toggle("flipped");
  card.addEventListener("click", flip);
  card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });

  /* ---------------- Carreira ---------------- */
  function renderCareer() {
    $("#transfers").innerHTML = D.career.map((c, i) => {
      const period = c.periodEndPt ? c.period + L(c, "periodEnd") : (lang === "en" && c.periodEn ? c.periodEn : c.period);
      return `<li class="transfer reveal${i === 0 ? " current" : ""}">
        ${c.tagPt ? `<span class="badge-promo">${t().promo}</span>` : ""}
        <div class="crest" style="background:${c.color}">${c.crest}</div>
        <div class="club">${c.club}</div>
        <div class="role">${L(c, "role")}</div>
        <div class="period">${period}${i === 0 ? ` <span class="live-dot" title="${t().current}"></span>` : ""}</div>
        <ul>${(lang === "en" ? c.en : c.pt).map((b) => `<li>${b}</li>`).join("")}</ul>
      </li>`;
    }).join("");
  }

  /* ---------------- Pênalti ---------------- */
  let score = store.get("pen", { g: 0, s: 0 }), shooting2 = false;
  const POS = { left: "18%", center: "50%", right: "82%" };
  const showScore = () => { $("#penScore").textContent = `⚽ ${score.g} · 🧤 ${score.s}`; };
  $$("[data-shot]").forEach((b) => b.addEventListener("click", () => {
    if (shooting2) return; shooting2 = true;
    const shot = b.dataset.shot;
    const dive = ["left", "center", "right"][(Math.random() * 3) | 0];
    const keeper = $("#keeper"), ball = $("#penBall"), msg = $("#penMsg");
    msg.textContent = "";
    keeper.style.left = POS[dive];
    keeper.style.transform = `translateX(-50%) rotate(${dive === "left" ? -35 : dive === "right" ? 35 : 0}deg)`;
    ball.style.left = POS[shot]; ball.style.bottom = "70px"; ball.style.fontSize = "26px";
    setTimeout(() => {
      const goal = shot !== dive;
      if (goal) { score.g++; unlock("goal"); } else score.s++;
      store.set("pen", score); showScore();
      msg.textContent = goal ? t().goal : t().save;
      msg.style.color = goal ? "var(--green)" : "var(--pink)";
      setTimeout(() => {
        keeper.style.left = "50%"; keeper.style.transform = "translateX(-50%)";
        ball.style.left = "50%"; ball.style.bottom = "-40px"; ball.style.fontSize = "34px";
        msg.textContent = t().again; msg.style.color = "";
        shooting2 = false;
      }, 1300);
    }, 480);
  }));

  /* ---------------- Galáxia de projetos ---------------- */
  let filter = "all", selected = null;
  const RINGS = [150, 225, 300]; // raios em px num mapa de 680px
  function renderGalaxy() {
    const map = $("#galaxyMap");
    $$(".g-orbit, .g-arm", map).forEach((n) => n.remove());
    const size = map.clientWidth || 680, k = size / 680;
    RINGS.forEach((r) => {
      const o = document.createElement("div");
      o.className = "g-orbit"; o.style.width = o.style.height = r * 2 * k + "px";
      map.appendChild(o);
    });
    const per = Math.ceil(D.projects.length / RINGS.length);
    D.projects.forEach((p, i) => {
      const ring = Math.floor(i / per), idx = i % per;
      const count = Math.min(per, D.projects.length - ring * per);
      const r = RINGS[ring] * k, dur = 70 + ring * 35;
      const arm = document.createElement("div");
      arm.className = "g-arm";
      arm.style.animationDuration = dur + "s";
      arm.style.animationDelay = `-${(dur * idx) / count + ring * 7}s`;
      arm.innerHTML = `<button class="planet${p.id === selected ? " sel" : ""}" style="--pc:${p.color};left:${r}px;top:0;animation-duration:${dur}s" data-id="${p.id}" aria-label="${p.name}">
        <span class="pi" style="animation-duration:${dur}s">${p.emoji}<span class="label">${p.name}</span></span></button>`;
      $(".pi", arm).style.animationDelay = arm.style.animationDelay;
      map.appendChild(arm);
    });
    $$(".planet", map).forEach((b) => b.addEventListener("click", () => select(b.dataset.id)));
    applyFilter();
  }
  function renderFilters() {
    const f = t().filters;
    $("#filters").innerHTML = Object.keys(f).map((key) =>
      `<button class="filter${key === filter ? " on" : ""}" role="tab" aria-selected="${key === filter}" data-f="${key}">${f[key]}</button>`).join("");
    $$("#filters .filter").forEach((b) => b.addEventListener("click", () => { filter = b.dataset.f; renderFilters(); applyFilter(); }));
  }
  function applyFilter() {
    $$("#galaxyMap .planet").forEach((b) => {
      const p = D.projects.find((x) => x.id === b.dataset.id);
      b.classList.toggle("dim", filter !== "all" && p.cat !== filter);
    });
    $$("#missionGrid .mission").forEach((b) => {
      const p = D.projects.find((x) => x.id === b.dataset.id);
      b.style.display = filter === "all" || p.cat === filter ? "" : "none";
    });
  }
  function links(p) {
    return `<div class="brief-links">
      ${p.live ? `<a class="btn btn-primary" href="${p.live}" target="_blank" rel="noopener"><span class="live-dot"></span> ${t().live}</a>` : ""}
      ${p.repo ? `<a class="btn btn-ghost" href="${p.repo}" target="_blank" rel="noopener">GitHub · ${t().code}</a>`
               : `<span class="chip">🔒 ${t().livePriv}</span>`}
    </div>`;
  }
  function select(id) {
    selected = id;
    const p = D.projects.find((x) => x.id === id);
    $$("#galaxyMap .planet").forEach((b) => b.classList.toggle("sel", b.dataset.id === id));
    $("#galaxyMap").classList.add("paused");
    $("#briefBody").innerHTML = `<span class="cat-tag">${t().cats[p.cat]}${p.featured ? " · ★" : ""}</span>
      <h3><span>${p.emoji}</span> ${p.name}</h3>
      <p class="desc">${lang === "en" ? p.en : p.pt}</p>
      <div class="chips">${p.stack.map((s) => `<span class="chip">${s}</span>`).join("")}</div>
      ${links(p)}`;
  }
  function renderMissions() {
    $("#missionGrid").innerHTML = D.projects.map((p) => `<div class="mission panel" role="button" tabindex="0" aria-expanded="false" style="--pc:${p.color}" data-id="${p.id}">
      <span class="cat-tag">${t().cats[p.cat]}</span>
      <h3>${p.emoji} ${p.name}</h3>
      <div class="desc"><p>${lang === "en" ? p.en : p.pt}</p>
        <div class="chips" style="margin:12px 0">${p.stack.map((s) => `<span class="chip">${s}</span>`).join("")}</div>${links(p)}</div>
    </div>`).join("");
    $$("#missionGrid .mission").forEach((b) => {
      const toggle = () => b.setAttribute("aria-expanded", b.classList.toggle("open"));
      b.addEventListener("click", (e) => { if (!e.target.closest("a")) toggle(); });
      b.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target === b) { e.preventDefault(); toggle(); } });
    });
    applyFilter();
  }
  $("#galaxyMap").addEventListener("click", (e) => {
    if (!e.target.closest(".planet")) $("#galaxyMap").classList.remove("paused");
  });

  /* ---------------- Raias ---------------- */
  const MEDALS = ["🥇", "🥈", "🥉", "🏅", "🏅", "🏅"];
  function renderLanes() {
    $("#pool").innerHTML = D.lanes.map((l, i) => `<div class="lane" data-lane="${i}">
      <div class="lane-num">${i + 1}</div>
      <div class="lane-name">${L(l, "")}</div>
      <div class="lane-track"><span class="swimmer" aria-hidden="true">🏊‍♀️</span>
        <div class="lane-items">${l.items.map((x, j) => `<span class="chip" style="transition-delay:${0.3 + j * 0.18}s">${x}</span>`).join("")}</div></div>
      <div class="lane-medal" aria-hidden="true">${MEDALS[i]}</div>
    </div>`).join("");
    if (lanesStarted) $$("#pool .lane").forEach((l) => l.classList.add("go"));
  }
  let lanesStarted = false;
  function startRace() {
    if (lanesStarted) return; lanesStarted = true;
    $$("#pool .lane").forEach((lane, i) => setTimeout(() => {
      lane.classList.add("go");
      const sp = document.createElement("span");
      sp.className = "splash"; sp.style.left = "70px"; lane.appendChild(sp);
      setTimeout(() => sp.remove(), 900);
    }, reduced ? 0 : i * 220));
  }

  /* ---------------- Troféus ---------------- */
  function renderTrophies() {
    $("#cabinet").innerHTML = D.trophies.map((x) => {
      const icon = x.medal === "gold" ? "🏆" : x.medal === "silver" ? "🥈" : "🥉";
      const inner = `<div class="medal">${icon}</div><div class="tn">${lang === "en" && x.nameEn ? x.nameEn : x.name}</div>
        <div class="to">${x.org}</div><div class="tm">${x.meta}</div>
        <div class="view">${x.url ? t().view : t().inprog}</div>`;
      return x.url
        ? `<a class="trophy ${x.medal} reveal" href="${x.url}" target="_blank" rel="noopener">${inner}</a>`
        : `<div class="trophy ${x.medal} reveal">${inner}</div>`;
    }).join("");
    $("#courses").innerHTML = D.courses[lang].map((c) => `<span class="chip">${c}</span>`).join("");
  }

  /* ---------------- Contato ---------------- */
  $("#mailBtn").href = "mailto:" + D.contact.email;
  $("#liBtn").href = D.contact.linkedin;
  $("#ghBtn").href = D.contact.github;
  $("#year").textContent = new Date().getFullYear();
  let cdTimer;
  function countdown() {
    clearInterval(cdTimer);
    let n = 9; const el = $("#countdown"); el.textContent = n;
    if (reduced) return;
    cdTimer = setInterval(() => { n = n > 0 ? n - 1 : 9; el.textContent = n; }, 1000);
  }

  /* ---------------- Código secreto ---------------- */
  const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let kpos = 0;
  addEventListener("keydown", (e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    kpos = key === KONAMI[kpos] ? kpos + 1 : key === KONAMI[0] ? 1 : 0;
    if (kpos === KONAMI.length) {
      kpos = 0;
      const sw = $("#konami");
      sw.classList.remove("go"); void sw.offsetWidth; sw.classList.add("go");
      document.body.classList.add("turbo");
      setTimeout(() => document.body.classList.remove("turbo"), 8000);
      unlock("konami");
    }
  });

  /* ---------------- Observadores ---------------- */
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const k = e.target.dataset.ach;
      if (k) unlock(k);
      if (k === "lanes") startRace();
      if (k === "contact") countdown();
    }
  }, { threshold: 0.25 });
  $$("[data-ach]").forEach((s) => io.observe(s));

  const rv = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); }
  }, { threshold: 0.12 });
  function observeReveals() {
    $$(".panel, .fut-card, .pitch, .pool, .sec-head").forEach((el) => {
      if (!el.classList.contains("in")) el.classList.add("reveal");
    });
    $$(".reveal:not(.in)").forEach((el) => rv.observe(el));
  }

  /* ---------------- Montagem ---------------- */
  function renderAll() {
    renderPlayer(); renderCareer(); renderFilters(); renderGalaxy(); renderMissions(); renderLanes(); renderTrophies();
    if (selected) select(selected);
    else $("#briefBody").innerHTML = `<p class="muted">${(lang === "en" ? EN : PT)["galaxy.pick"]}</p>`;
    updateAchCount(); showScore(); observeReveals();
  }
  let rT;
  addEventListener("resize", () => { clearTimeout(rT); rT = setTimeout(renderGalaxy, 200); });

  applyLang();
})();
