// Draws the lists from data/site.js and data/projects.js. You shouldn't need to edit this.
(() => {
  const S = window.SITE;
  let P = window.PROJECTS;
  const local = ["", "localhost", "127.0.0.1"].includes(location.hostname);
  const asPublic = new URLSearchParams(location.search).has("public");
  const STATUS = { released: "Released", testing: "In testing", progress: "In progress" };
  const esc = t => String(t ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const $ = q => document.querySelector(q);
  const stat = p => `<span class="stat ${p.status}">${STATUS[p.status]}</span>`;
  const mark = p => p.draft ? `<span class="local">Draft</span>` : "";
  const pic = p => p.image ? `<img src="${esc(p.image.src)}" alt="${esc(p.image.alt)}" loading="lazy">` : "";

  // Dark is the default. The choice is remembered in this browser.
  const root = document.documentElement, theme = $("#theme");
  const label = () => theme.setAttribute("aria-label", `Switch to ${root.dataset.theme === "light" ? "dark" : "light"} mode`);
  theme.onclick = () => {
    if (root.dataset.theme === "light") delete root.dataset.theme; else root.dataset.theme = "light";
    try { localStorage.setItem("theme", root.dataset.theme || "dark"); } catch {}
    label();
  };
  label();

  function draw() {
    document.querySelectorAll("[data-link]").forEach(a => a.href = S.links[a.dataset.link]);

    const start = $("#start");
    if (start) start.innerHTML = S.start.map(s => {
      const p = P.find(x => x.id === s.project);
      return p ? `<li><h3>${esc(s.goal)}</h3><div><p><strong>${esc(p.name)}.</strong> ${esc(p.summary)}</p>${stat(p)}</div>
        <a class="btn alt" href="projects.html#${p.id}" aria-label="See ${esc(p.name)}">See details</a></li>` : "";
    }).join("");

    const feature = $("#feature"), star = P.find(p => p.id === S.feature);
    if (feature) {
      $("#feature-section").hidden = !star;
      if (star) feature.innerHTML = `<h2>${esc(star.name)}</h2><p>${esc(star.summary)}</p>
        ${star.points?.length ? `<ul>${star.points.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}${stat(star)}
        <div class="acts"><a class="btn" href="projects.html#${esc(star.id)}">See what works</a><a class="btn alt" href="${esc(S.links.discord)}">Follow it on Discord</a></div>`;
    }

    const latest = $("#latest");
    if (latest) {
      const list = P.filter(p => p.home).sort((a, b) => (b.date || "").localeCompare(a.date || "")).slice(0, 6);
      $("#latest-section").hidden = !list.length;
      latest.innerHTML = list.map(p => `<a href="projects.html#${esc(p.id)}">${pic(p)}<h3>${esc(p.name)}</h3><p>${esc(p.summary)}</p>${stat(p)} ${mark(p)}</a>`).join("");
    }

    const list = $("#projects");
    if (list) {
      let status = "all";
      const game = $("#game");
      game.length = 1;
      [...new Set(P.flatMap(p => p.games))].forEach(g => game.add(new Option(g)));
      const show = () => {
        const hits = P.filter(p => (status === "all" || p.status === status) && (!game.value || p.games.includes(game.value)));
        list.innerHTML = hits.map(p => `<article class="proj${p.image ? "" : " plain"}" id="${p.id}"><div>
          <h2>${esc(p.name)}</h2>
          <div class="meta">${stat(p)}<span>${esc(p.games.join(", "))}</span>${p.version ? `<span>${esc(p.version)}</span>` : ""}${mark(p)}</div>
          <p>${esc(p.summary)}</p>
          ${(p.body || "").split(/\n+/).filter(Boolean).map(t => `<p class="more">${esc(t)}</p>`).join("")}
          ${p.points?.length ? `<ul>${p.points.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
          ${p.checked ? `<p class="checked"><b>What's been checked:</b> ${esc(p.checked)}</p>` : ""}
          ${p.by ? `<p class="checked"><b>Made by:</b> ${esc(p.by)}</p>` : ""}
          ${p.link ? `<a class="btn" href="${esc(p.link.url)}">${esc(p.link.text)}</a>` : ""}</div>${pic(p)}</article>`).join("")
          || `<p class="none">Nothing matches. Choose another status or game.</p>`;
      };
      document.querySelectorAll("[data-status]").forEach(b => b.onclick = () => {
        status = b.dataset.status;
        document.querySelectorAll("[data-status]").forEach(x => x.setAttribute("aria-pressed", x === b));
        show();
      });
      game.onchange = show;
      show();
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }

    const team = $("#team");
    if (team) {
      team.innerHTML = S.team.map(m => `<div><h3>${esc(m.name)}</h3>${m.role ? `<p>${esc(m.role)}</p>` : local && !asPublic ? `<p><span class="local">Role needed</span></p>` : ""}<a href="${esc(m.link)}" aria-label="${esc(m.name)} on GitHub">GitHub</a></div>`).join("");
      $("#thanks").innerHTML = S.thanks.map(t => `<li><a href="${esc(t.link)}">${esc(t.name)}</a>, ${esc(t.what)}</li>`).join("");
    }

    // Keep the public view while clicking around the local preview.
    if (local && asPublic) document.querySelectorAll('a[href]').forEach(a => {
      const u = new URL(a.href); if (u.origin === location.origin && !a.getAttribute("href").startsWith("#")) { u.search = "public"; a.href = u; }
    });

    if (local && !asPublic) document.body.insertAdjacentHTML("afterbegin",
      `<div class="preview"><div class="wrap">Preview on your PC. Yellow labels won't appear on the public site. <a href="?public">See the public version</a></div></div>`);
  }

  window.redraw = posts => { P = posts; draw(); };

  // Drafts from the site editor stay in drafts/, which never leaves this PC.
  if (local && !asPublic) {
    const s = document.createElement("script");
    s.src = "drafts/posts.js";
    s.onload = s.onerror = () => {
      for (const d of window.DRAFTS || []) {
        const i = P.findIndex(p => p.id === d.id), post = { ...d, draft: true };
        if (i < 0) P.unshift(post); else P[i] = post;
      }
      draw();
    };
    document.head.append(s);
  } else draw();
})();
