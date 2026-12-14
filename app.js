(() => {
  const C = window.SKS, I = window.I18N;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const pad = n => String(n).padStart(2, "0");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------- language ---------------- */
  const pick = () => {
    const saved = localStorage.getItem("sks-lang");
    if (saved && I[saved]) return saved;
    const nav = (navigator.language || "en").slice(0, 2);
    return I[nav] ? nav : "en";
  };
  let lang = pick();
  const t = (k, vars) => {
    let s = (I[lang] && I[lang][k]) || I.en[k] || k;
    if (vars) for (const v in vars) s = s.replace(`{${v}}`, vars[v]);
    return s;
  };
  const locale = () => ({ en: "en-GB", it: "it-IT", nl: "nl-NL" }[lang]);

  /* ---------------- dates & prices ---------------- */
  const day = s => new Date(s + "T00:00:00");
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const upcoming = () => C.tournaments
    .filter(x => day(x.end || x.start) >= today())
    .sort((a, b) => day(a.start) - day(b.start));
  const priceOf = (tour, key) => {
    const eb = tour && tour.earlyBird && tour.earlyBird[key];
    if (eb && today() > day(eb.until)) return eb.after;
    return C.packages[key].price;
  };
  const fmtRange = x => {
    const a = day(x.start), b = day(x.end || x.start);
    const o = { day: "numeric", month: "short" };
    return a.getTime() === b.getTime()
      ? a.toLocaleDateString(locale(), { ...o, year: "numeric" })
      : `${a.toLocaleDateString(locale(), o)} – ${b.toLocaleDateString(locale(), { ...o, year: "numeric" })}`;
  };
  const eur = n => "€ " + n;

  /* ---------------- render: static i18n ---------------- */
  function applyLang() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    $$(".lang [data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
    const curBtn = $(`.lang [data-lang="${lang}"]`); if (curBtn) $(".lang-cur").textContent = curBtn.textContent;
    renderGallery(); renderTournaments(); renderPackages(); renderForm(); renderStrip(); tick();
  }
  const langBox = $("#lang"), langBtn = $(".lang-btn"), langMenu = $(".lang-menu");
  const setMenu = open => { langMenu.hidden = !open; langBtn.setAttribute("aria-expanded", open); langBox.classList.toggle("open", open); };
  langBtn.addEventListener("click", e => { e.stopPropagation(); setMenu(langMenu.hidden); });
  document.addEventListener("click", e => { if (!langBox.contains(e.target)) setMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  $$(".lang [data-lang]").forEach(b => b.addEventListener("click", () => {
    setMenu(false);
    lang = b.dataset.lang; localStorage.setItem("sks-lang", lang); applyLang();
  }));

  /* ---------------- countdown to next tournament ---------------- */
  function tick() {
    const next = upcoming()[0];
    if (!next) { $("#board").hidden = true; return; }
    $("#board").hidden = false;
    $("#boardName").textContent = `${next.name} — ${next.city} ${next.flag || ""}`;
    const ms = day(next.start) - new Date();
    if (ms <= 0) { $("#clock").innerHTML = `<div class="live">${t("board.live")}</div>`; return; }
    const s = Math.floor(ms / 1000);
    const set = (id, v) => { const el = $("#" + id); if (el) el.textContent = pad(v); };
    set("cd-d", Math.floor(s / 86400)); set("cd-h", Math.floor(s / 3600) % 24);
    set("cd-m", Math.floor(s / 60) % 60); set("cd-s", s % 60);
  }
  setInterval(tick, 1000);

  /* ---------------- hero (config.hero, or ?hero=a,b&mode=split&focus=50%25 30%25 for previews) ---------------- */
  function renderHero() {
    const q = new URLSearchParams(location.search);
    const h = Object.assign({ mode: "full", images: ["fabrizio"], focus: "50% 30%" }, C.hero || {});
    if (q.get("hero")) h.images = q.get("hero").split(",");
    if (q.get("mode")) h.mode = q.get("mode");
    if (q.get("focus")) h.focus = q.get("focus");
    if (h.mode === "slideshow" && h.images.length < 2) h.mode = "full";
    const hero = $(".hero"); hero.dataset.mode = h.mode; document.body.dataset.hero = h.mode;
    $("#heroMedia").innerHTML = h.images.map((f, i) =>
      `<img class="hero-img${i === 0 ? " on" : ""}" src="img/full/${f}.jpg" style="object-position:${(h.focusPer && h.focusPer[f]) || h.focus}" alt="" ${i ? 'loading="lazy"' : ""}>`).join("");
    if (h.mode === "slideshow") {
      let i = 0; const imgs = $$(".hero-img");
      setInterval(() => { imgs[i].classList.remove("on"); i = (i + 1) % imgs.length; imgs[i].classList.add("on"); }, 5000);
    }
  }
  renderHero();

  /* ---------------- gallery ---------------- */
  const gal = $("#gallery");
  let shown = [], limit = 10, curFilter = "all";
  function renderGallery(filter = curFilter) {
    curFilter = filter;
    shown = C.gallery.filter(g => filter === "all" || g.tag === filter);
    $("#more").hidden = shown.length <= limit;
    gal.innerHTML = shown.slice(0, limit).map((g, i) =>
      `<figure class="tile" data-i="${i}" style="--d:${(i % 8) * 40}ms"><img loading="lazy" src="img/thumb/${g.f}.jpg" alt="Karate photo by Stef Karate Studio"></figure>`
    ).join("");
    $$(".tile", gal).forEach(el => el.addEventListener("click", () => openLb(+el.dataset.i)));
    $("#more button").textContent = t("work.more") + ` (${shown.length})`;
    observe();
  }
  $$("#filters button").forEach(b => b.addEventListener("click", () => {
    $$("#filters button").forEach(x => x.classList.toggle("on", x === b));
    limit = 10; renderGallery(b.dataset.f);
  }));
  $("#more button").addEventListener("click", () => { limit = 999; renderGallery(); });

  const io = "IntersectionObserver" in window
    ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" })
    : null;
  function observe() { $$(".tile, .reveal").forEach(el => io ? io.observe(el) : el.classList.add("in")); }

  /* lightbox */
  const lb = $("#lb"), lbImg = $("#lbImg");
  let cur = 0;
  function openLb(i) { cur = i; showLb(); lb.hidden = false; document.body.style.overflow = "hidden"; }
  function showLb() { lbImg.src = `img/full/${shown[cur].f}.jpg`; }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ""; }
  const step = d => { cur = (cur + d + shown.length) % shown.length; showLb(); };
  $(".lb-x").onclick = closeLb;
  $(".lb-prev").onclick = e => { e.stopPropagation(); step(-1); };
  $(".lb-next").onclick = e => { e.stopPropagation(); step(1); };
  lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  let tx = null;
  lb.addEventListener("touchstart", e => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); tx = null; });

  /* ---------------- tournaments ---------------- */
  function renderTournaments() {
    const list = upcoming();
    if (!list.length) { $("#tList").innerHTML = `<p class="muted">${t("t.none")}</p>`; return; }
    $("#tList").innerHTML = list.map(x => {
      const days = Math.max(0, Math.ceil((day(x.start) - today()) / 864e5));
      const min = Math.min(...x.packages.map(k => priceOf(x, k)));
      return `<article class="t-card reveal">
        ${x.poster ? `<img class="t-poster" src="${x.poster}" alt="${esc(x.name)} poster" loading="lazy">` : ""}
        <div class="t-body">
          <div class="t-date">${fmtRange(x)}</div>
          <h3>${esc(x.name)}</h3>
          <div class="t-place">${x.flag || ""} ${esc(x.city)}, ${esc(x.country)}</div>
          <div class="t-meta"><span><b>${days}</b> ${t("t.days")}</span><span>${t("t.from")} <b>${eur(min)}</b></span></div>
          <a class="btn red" href="#book" data-tour="${x.id}">${t("t.book")} →</a>
        </div>
      </article>`;
    }).join("");
    $$("[data-tour]").forEach(a => a.addEventListener("click", () => { $("#fTournament").value = a.dataset.tour; updateTotal(); }));
    observe();
  }

  function renderStrip() {
    if (!$("#strip")) return;
    const items = C.past.map(p => `<span>${p.flag} ${esc(p.name)} · ${esc(p.city)} <em>${esc(p.date)}</em></span>`).join("");
    $("#strip").innerHTML = `<b>${t("past")}</b>${items}<b>${t("past")}</b>${items}`;
  }

  /* ---------------- packages ---------------- */
  function renderPackages() {
    const tour = upcoming()[0];
    $("#pkGrid").innerHTML = Object.entries(C.packages).map(([k, p]) => {
      const eb = tour && tour.earlyBird && tour.earlyBird[k];
      const price = priceOf(tour, k);
      const ebLine = eb && today() <= day(eb.until)
        ? `<div class="pk-eb">${t("pk.early")} ${day(eb.until).toLocaleDateString(locale(), { day: "numeric", month: "short" })}, ${t("pk.then")} ${eur(eb.after)}</div>` : "";
      return `<article class="pk ${p.featured ? "feat" : ""}">
        <div class="pk-ph">
          ${p.video
            ? `<video src="${p.video}" poster="${p.poster || ""}" autoplay muted loop playsinline preload="metadata" style="object-position:${p.focus || "50% 30%"}"></video>`
            : `<img src="img/thumb/${p.img}.jpg" alt="" loading="lazy" style="object-position:${p.focus || "50% 30%"}">`}
          ${p.featured ? `<span class="pk-badge">${t("pk.popular")}</span>` : ""}
          <h3>${t(`pk.${k}.n`)}</h3>
        </div>
        <div class="pk-body">
          <div class="pk-price">${eur(price)}${eb && today() <= day(eb.until) ? `<s class="pk-was">${eur(eb.after)}</s>` : ""}</div>${ebLine}
          <p>${t(`pk.${k}.d`)}</p>
          <div class="pk-inc">✓ ${t(`pk.${k}.i`)}</div>
          <a class="pk-cta" href="#book" data-pk="${k}">${t("nav.book")} →</a>
        </div>
      </article>`;
    }).join("");
    $$(".pk-cta").forEach(a => a.addEventListener("click", () => {
      const r = form.querySelector(`input[name="package"][value="${a.dataset.pk}"]`);
      if (r) { r.checked = true; updateTotal(); }
    }));
  }
  const pkGrid = $("#pkGrid");
  const pkStep = d => { const c = pkGrid.querySelector(".pk"); pkGrid.scrollBy({ left: d * (c ? c.offsetWidth + 16 : 300), behavior: "smooth" }); };
  $("#pkPrev").addEventListener("click", () => pkStep(-1));
  $("#pkNext").addEventListener("click", () => pkStep(1));
  pkGrid.addEventListener("keydown", e => { if (e.key === "ArrowRight") pkStep(1); if (e.key === "ArrowLeft") pkStep(-1); });

  /* ---------------- booking form ---------------- */
  const form = $("#bookForm");
  function renderForm() {
    const sel = $("#fTournament"), keep = sel.value;
    sel.innerHTML = upcoming().map(x => `<option value="${x.id}">${esc(x.name)} — ${esc(x.city)} (${fmtRange(x)})</option>`).join("");
    if (keep) sel.value = keep;
    renderPick();
    $("#payPaypal").hidden = !C.paypalMe;
    if (!C.paypalMe) form.querySelector('input[value="Cash at the tournament"]').checked = true;
  }
  function showPoster(tour) {
    if (!tour) return;
    const bp = $("#bookPoster"), tp = $("#tourPreview");
    if (tour.poster) { bp.src = tour.poster; bp.alt = `${tour.name} poster`; bp.hidden = false; tp.querySelector("img").src = tour.poster; }
    else { bp.hidden = true; }
    tp.hidden = !tour.poster;
    tp.querySelector("b").textContent = `${tour.name}`;
    tp.querySelector("span").textContent = `${tour.flag || ""} ${tour.city} · ${fmtRange(tour)}`;
  }
  function renderPick() {
    const tour = C.tournaments.find(x => x.id === $("#fTournament").value) || upcoming()[0];
    showPoster(tour);
    const checked = form.querySelector('input[name="package"]:checked');
    const keep = checked ? checked.value : "photovideo";
    $("#pkPick").innerHTML = (tour ? tour.packages : []).map(k =>
      `<label class="pk-opt"><input type="radio" name="package" value="${k}" ${k === keep ? "checked" : ""}><span>${t(`pk.${k}.n`)}<b>${eur(priceOf(tour, k))}</b></span></label>`
    ).join("");
    updateTotal();
  }
  function currentTotal() {
    const tour = C.tournaments.find(x => x.id === $("#fTournament").value);
    const p = form.querySelector('input[name="package"]:checked');
    return tour && p ? priceOf(tour, p.value) : 0;
  }
  function updateTotal() { $("#total").textContent = eur(currentTotal()); }
  $("#fTournament").addEventListener("change", renderPick);
  form.addEventListener("change", e => { if (e.target.name === "package") updateTotal(); });

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const msg = $("#formMsg");
    if (!form.checkValidity() || !form.querySelector('input[name="package"]:checked')) {
      msg.textContent = t("b.err"); msg.className = "form-msg err";
      form.reportValidity && form.reportValidity(); return;
    }
    if (!C.bookingEmail) { msg.textContent = t("b.notready"); msg.className = "form-msg err"; return; }

    const fd = new FormData(form);
    const tour = C.tournaments.find(x => x.id === fd.get("tournament"));
    const pk = fd.get("package"), amount = currentTotal();
    const ref = "SKS-" + (tour.city || "X").slice(0, 3).toUpperCase() + "-" + Date.now().toString(36).slice(-5).toUpperCase();
    const payload = {
      _subject: `New booking ${ref}: ${fd.get("first_name")} ${fd.get("last_name")} — ${tour.city}`,
      _template: "table", _captcha: "false",
      Reference: ref, Tournament: `${tour.name} — ${tour.city}`,
      Name: `${fd.get("first_name")} ${fd.get("last_name")}`,
      email: fd.get("email"), Phone: fd.get("phone"),
      Instagram: fd.get("instagram"), Country: fd.get("country"), Category: fd.get("category"),
      Package: `${I.en[`pk.${pk}.n`]} (€${amount})`, Payment: fd.get("payment"),
      Notes: fd.get("notes"), Language: lang,
      Amount: amount,
      Sheet: `${tour.city} ${(tour.start || "").slice(0, 4)}`.trim(),
      PayPalLink: C.paypalMe ? `https://www.paypal.com/paypalme/${encodeURIComponent(C.paypalMe)}/${amount}EUR` : ""
    };
    // Google Sheet + bevestigingsmail aan klant (Apps Script); blokkeert het formulier niet
    if (C.sheetsWebhook) {
      try { fetch(C.sheetsWebhook, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) }).catch(() => {}); } catch (e) {}
    }

    const btn = $("#submitBtn"); btn.disabled = true; btn.textContent = t("b.sending"); msg.textContent = "";
    $("#fallback").hidden = true;
    const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), 15000);
    try {
      let ok = false;
      if (C.web3formsKey) {
        // Web3Forms (betrouwbaar, gratis): https://web3forms.com
        const r = await fetch("https://api.web3forms.com/submit", {
          method: "POST", signal: ctrl.signal, headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ access_key: C.web3formsKey, subject: payload._subject, from_name: "Stef Karate Studio website", replyto: payload.email, ...payload, _subject: undefined, _template: undefined, _captcha: undefined, Sheet: undefined })
        });
        const j = await r.json().catch(() => ({}));
        ok = r.ok && j.success !== false;
      } else {
        const r = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(C.bookingEmail)}`, {
          method: "POST", signal: ctrl.signal, headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload)
        });
        const j = await r.json().catch(() => ({}));
        ok = r.ok && String(j.success) !== "false";
      }
      if (!ok) throw new Error("not sent");
      showDone(ref, amount, fd.get("payment"));
    } catch (err) {
      // Niet gelukt of te traag: boeking via e-mail laten versturen, zodat er niets verloren gaat
      const lines = Object.entries(payload).filter(([k, v]) => !k.startsWith("_") && v).map(([k, v]) => `${k === "email" ? "Email" : k}: ${v}`);
      const fb = $("#fbMail");
      fb.href = `mailto:${C.bookingEmail}?subject=${encodeURIComponent(payload._subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
      $("#fbIg").href = C.instagram;
      $("#fallback").hidden = false;
      msg.textContent = t("b.fail2"); msg.className = "form-msg err";
      window.__lastBooking = { ref, amount, payment: fd.get("payment") };
    } finally { clearTimeout(timer); btn.disabled = false; btn.textContent = t("b.submit"); }
  });
  $("#fbMail").addEventListener("click", () => { const b = window.__lastBooking; if (b) setTimeout(() => showDone(b.ref, b.amount, b.payment), 400); });

  function showDone(ref, amount, payment) {
    form.hidden = true; $("#done").hidden = false; $("#ref").textContent = ref;
    const pp = $("#ppBtn");
    if (payment === "PayPal" && C.paypalMe) {
      $("#doneText").textContent = t("d.pp", { amount: eur(amount) });
      pp.href = `https://www.paypal.com/paypalme/${encodeURIComponent(C.paypalMe)}/${amount}EUR`;
      pp.textContent = t("d.ppbtn", { amount: eur(amount) }); pp.hidden = false;
    } else {
      $("#doneText").textContent = t("d.cash", { amount: eur(amount) }); pp.hidden = true;
    }
    $("#done").scrollIntoView({ behavior: "smooth", block: "center" });
  }

  /* ---------------- misc ---------------- */
  $("#igLink").href = C.instagram;
  if (C.bookingEmail) { $("#mailLink").href = "mailto:" + C.bookingEmail; $("#mailLink").textContent = C.bookingEmail; }
  $("#year").textContent = new Date().getFullYear();
  const nav = $("#nav");
  addEventListener("scroll", () => nav.classList.toggle("solid", scrollY > 60), { passive: true });

  applyLang();
})();
