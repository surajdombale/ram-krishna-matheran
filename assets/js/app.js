/* Ram Krishna Restaurant: one script for both pages.
   index.html  -> landing page; "#/menu" (or "#/menu/<category>") swaps to the QR menu view.
   menu.html   -> standalone QR menu (no hash needed, so table QR codes never 404). */
(function () {
  "use strict";
  const S = window.SITE;
  const PAGE = document.body.dataset.page; // "home" | "menu"
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const wa = (text) => `https://wa.me/${S.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;

  /* ---------- Icons ---------- */
  const P = (d) => d.split("|").map((x) => `<path d="${x}"/>`).join("");
  const ICONS = {
    wa: '<path fill="currentColor" stroke="none" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.42.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41z"/>',
    phone: P("M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"),
    pin: P("M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z") + '<circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/>' + P("M12 6v6l4 2"),
    map: P("M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z|M9 3v15|M15 6v15"),
    walk: '<circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/>' + P("M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"),
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>' + P("M14 14h3v3|M21 14v.01|M17 21h4v-4|M14 21v-1|M6.5 6.5h.01|M17.5 6.5h.01|M6.5 17.5h.01"),
    menu: P("M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z|M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"),
    leaf: P("M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z|M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"),
    thali: '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="13" r="3"/><circle cx="7.5" cy="8.5" r="1.6"/><circle cx="16.5" cy="8.5" r="1.6"/><circle cx="17" cy="15.5" r="1.4"/>',
    flame: P("M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"),
    bag: P("M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z|M3 6h18|M16 10a4 4 0 0 1-8 0"),
    users: P("M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2|M22 21v-2a4 4 0 0 0-3-3.87|M16 3.13a4 4 0 0 1 0 7.75") + '<circle cx="9" cy="7" r="4"/>',
    wifi: P("M5 12.55a11 11 0 0 1 14.08 0|M1.42 9a16 16 0 0 1 21.16 0|M8.53 16.11a6 6 0 0 1 6.95 0|M12 20h.01"),
    check: P("M20 6 9 17l-5-5"),
    plus: P("M12 5v14|M5 12h14"),
    minus: P("M5 12h14"),
    x: P("M18 6 6 18|M6 6l12 12"),
    burger: P("M4 6h16|M4 12h16|M4 18h16"),
    "arrow-r": P("M5 12h14|M12 5l7 7-7 7"),
    "arrow-l": P("M19 12H5|M12 19l-7-7 7-7"),
    search: '<circle cx="11" cy="11" r="7.5"/>' + P("m21 21-4.3-4.3"),
    note: '<rect x="8" y="2" width="8" height="4" rx="1"/>' + P("M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2|M9 12h6|M9 16h4"),
    "chev-up": P("m18 15-6-6-6 6"),
    cup: P("M17 8h1a4 4 0 1 1 0 8h-1|M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z|M6 2v2|M10 2v2|M14 2v2"),
    edit: P("M12 20h9|M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"),
  };
  document.body.insertAdjacentHTML(
    "afterbegin",
    `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(ICONS)
      .map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`)
      .join("")}</svg>`
  );
  const icon = (name, cls = "ic") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

  /* ---------- Opening hours (IST) ---------- */
  const fmtHour = (h) => {
    const hr = Math.floor(h), min = Math.round((h - hr) * 60);
    const ap = hr >= 12 && hr < 24 ? "PM" : "AM";
    const h12 = hr % 12 === 0 ? 12 : hr % 12;
    return `${h12}${min ? ":" + String(min).padStart(2, "0") : ""} ${ap}`;
  };
  function openStatus() {
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kolkata", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" })
        .formatToParts(new Date()).map((p) => [p.type, p.value])
    );
    const h = (+parts.hour % 24) + +parts.minute / 60;
    const weekend = parts.weekday === "Sat" || parts.weekday === "Sun";
    const [o, c] = weekend ? S.hours.weekend : S.hours.weekday;
    if (h >= o && h < c) return { open: true, weekend, text: `Open now · till ${fmtHour(c)}` };
    if (h < o) return { open: false, weekend, text: `Closed · opens ${fmtHour(o)}` };
    return { open: false, weekend, text: `Closed · opens ${fmtHour(o)} tomorrow` };
  }

  /* ---------- Menu index ---------- */
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const ITEMS = {}; // id -> item
  window.MENU.forEach((sec) => {
    sec.items = sec.items.map(([name, price, desc]) => {
      const it = { id: sec.id + "-" + slug(name), name, price, diet: "v", desc: desc || "", sec };
      ITEMS[it.id] = it;
      return it;
    });
  });
  const ALL_ITEMS = Object.values(ITEMS);
  const findByName = (n) => ALL_ITEMS.find((i) => i.name === n);
  const priceText = (p) => (p == null ? "Ask staff" : "₹" + p);
  const priceMin = (p) => (typeof p === "number" ? p : Math.min(...String(p).split("/").map((x) => parseInt(x, 10))));
  const dietLabel = { v: "Pure veg" };

  /* ---------- Table note (shortlist), shared by both pages ---------- */
  const NOTE_KEY = "ramkrishna-note";
  let note = {};
  try { note = JSON.parse(localStorage.getItem(NOTE_KEY)) || {}; } catch (_) {}
  Object.keys(note).forEach((id) => { if (!ITEMS[id] || !(note[id] > 0)) delete note[id]; });
  const noteListeners = [];
  function setQty(id, q) {
    if (q > 0) note[id] = Math.min(q, 50); else delete note[id];
    try { localStorage.setItem(NOTE_KEY, JSON.stringify(note)); } catch (_) {}
    noteListeners.forEach((fn) => fn(id));
  }
  function noteSummary() {
    const lines = [];
    let total = 0, approx = false, count = 0;
    Object.entries(note).forEach(([id, q]) => {
      const it = ITEMS[id];
      count += q;
      if (typeof it.price === "number") { total += it.price * q; lines.push(`• ${q} × ${it.name} – ₹${it.price * q}`); }
      else if (it.price == null) { approx = true; lines.push(`• ${q} × ${it.name} (price?)`); }
      else { approx = true; total += priceMin(it.price) * q; lines.push(`• ${q} × ${it.name} (size?) – ₹${it.price}`); }
    });
    return { lines, total, approx, count };
  }
  function noteMessage(table) {
    const { lines, total, approx } = noteSummary();
    return [
      `Hi ${S.name}!${table ? ` (Table ${table})` : ""}`,
      "My note from your digital menu:",
      ...lines,
      `Approx. total: ₹${total}${approx ? "+" : ""}`,
      "",
      "Please confirm availability. Thank you!",
    ].join("\n");
  }

  /* =====================================================================
     QR MENU VIEW
     ===================================================================== */
  let menuBuilt = false;
  const mstate = { cat: "all", q: "" };

  function catFromHash() {
    const m = location.hash.match(/(?:menu\/|^#)(specials|breakfast|north|chinese)\b/);
    return m ? m[1] : null;
  }

  function addControl(it) {
    const q = note[it.id];
    if (!q) return `<button type="button" class="add" data-add="${it.id}" aria-label="Add ${esc(it.name)} to table note">${icon("plus", "ic size-4")}Add<span class="hidden sm:inline">&nbsp;to note</span></button>`;
    return `<span class="qty" role="group" aria-label="${esc(it.name)} quantity"><button type="button" data-dec="${it.id}" aria-label="Remove one">${icon("minus", "ic size-4")}</button><span>${q}</span><button type="button" data-inc="${it.id}" aria-label="Add one">${icon("plus", "ic size-4")}</button></span>`;
  }

  function dishRow(it) {
    return `<li class="dish${note[it.id] ? " in-note" : ""}" data-item="${it.id}" data-diet="${it.diet}">
      <span class="diet diet-${it.diet} mt-1" title="${dietLabel[it.diet]}" role="img" aria-label="${dietLabel[it.diet]}"></span>
      <div class="min-w-0 flex-1">
        <p class="font-bold leading-snug text-[15.5px]">${esc(it.name)}</p>
        ${it.desc ? `<p class="mt-0.5 text-[13.5px] leading-snug text-ink/60">${esc(it.desc)}</p>` : ""}
      </div>
      <div class="flex flex-col items-end gap-2 shrink-0">
        <p class="font-extrabold text-[15px] tabular-nums">${priceText(it.price)}</p>
        <div data-ctl="${it.id}">${addControl(it)}</div>
      </div>
    </li>`;
  }

  function featuredCard(it, compact) {
    return `<article class="${compact ? "w-[78%] max-w-[300px]" : "w-[80%] sm:w-auto"} flex-none snap-start card p-5 flex flex-col" data-item="${it.id}" data-diet="${it.diet}">
      <div class="flex items-center justify-between gap-3">
        <span class="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-veg"><span class="diet diet-v"></span>Pure veg</span>
        <span class="font-extrabold text-terra tabular-nums">${priceText(it.price)}</span>
      </div>
      <h3 class="mt-3 font-display text-xl font-semibold leading-tight">${esc(it.name)}</h3>
      <p class="mt-1.5 text-sm text-ink/65 leading-snug flex-1">${esc(it.desc)}</p>
      <p class="mt-2 text-xs font-semibold text-sage">${esc(it.sec.title)}</p>
      <div class="mt-4" data-ctl="${it.id}">${addControl(it)}</div>
    </article>`;
  }

  function buildMenu() {
    if (menuBuilt) return;
    menuBuilt = true;
    const root = $("[data-menu-root]");
    const backHref = PAGE === "menu" ? "./" : "#/";
    const st = openStatus();
    const featured = window.MENU_FEATURED.map(findByName).filter(Boolean);
    const counts = {};
    window.MENU.forEach((s) => (counts[s.cat] = (counts[s.cat] || 0) + s.items.length));

    root.innerHTML = `
    <header class="mx-auto max-w-3xl px-4 pt-4 pb-3">
      <div class="flex items-center justify-between gap-3">
        <a href="${backHref}" class="inline-flex items-center gap-1.5 text-sm font-semibold text-ink/65 hover:text-terra">${icon("arrow-l", "ic size-4")} Full Site</a>
        <span class="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[12.5px] font-bold ring-1 ring-ink/10">
          <span class="size-2 rounded-full ${st.open ? "bg-veg" : "bg-signred"}"></span>${st.text}
        </span>
      </div>
      <div class="mt-4 flex items-center gap-3">
        <span class="grid place-items-center size-12 rounded-2xl marble text-gold font-display text-xl font-bold shadow">RK</span>
        <div class="min-w-0">
          <h1 class="font-display text-[26px] sm:text-[28px] leading-none font-semibold">${esc(S.name)}</h1>
          <p class="mt-1 text-[13px] text-ink/55"><span class="font-mr text-terra">${S.nameMr}</span> · Digital menu · ${ALL_ITEMS.length} dishes</p>
        </div>
      </div>
      <div class="mt-3 flex flex-wrap items-center gap-2">
        <span class="pureveg"><span class="diet diet-v"></span>100% Pure Veg</span>
        <span class="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink/60">${icon("clock", "ic size-4")}9:00 AM – 10:15 PM</span>
      </div>
    </header>

    <div class="sticky top-0 z-30 bg-cream/95 backdrop-blur border-b border-ink/5">
      <div class="mx-auto max-w-3xl px-4 py-2.5">
        <div class="flex gap-2">
          <label class="relative flex-1 min-w-0">
            <span class="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40">${icon("search", "ic size-[18px]")}</span>
            <input data-msearch type="search" enterkeyhint="search" placeholder="Search dishes: misal, paneer, dosa…" aria-label="Search dishes"
              class="w-full h-10 rounded-full bg-white pl-9 pr-2 text-[15px] ring-1 ring-ink/10 focus:outline-none focus:ring-2 focus:ring-terra">
          </label>
        </div>
        <div class="mt-2.5 -mx-4 px-4 flex gap-2 overflow-x-auto no-scrollbar" role="group" aria-label="Menu categories">
          ${window.MENU_CATEGORIES.map((c) => `<button type="button" class="tab" data-cat="${c.id}" aria-pressed="${c.id === "all"}">${c.label}${c.id !== "all" ? ` <span class="opacity-50 font-semibold">${counts[c.id]}</span>` : ""}</button>`).join("")}
        </div>
      </div>
    </div>

    <main class="mx-auto max-w-3xl px-4 pt-5 pb-40">
      <section data-featured-strip>
        <h2 class="flex items-baseline justify-between"><span class="font-display text-xl font-semibold">House favourites</span><span class="text-xs text-ink/50">Guest picks</span></h2>
        <div class="mt-3 -mx-4 px-4 flex gap-3 overflow-x-auto no-scrollbar snap-x pb-1">
          ${featured.map((it) => featuredCard(it, true)).join("")}
        </div>
      </section>

      ${window.MENU.map((sec) => `
      <section class="mt-8 scroll-mt-32" data-sec="${sec.id}" data-cat="${sec.cat}">
        <div class="flex items-baseline justify-between gap-3">
          <h2 class="font-display text-[22px] font-semibold leading-tight">${esc(sec.title)}</h2>
          <span class="font-mr text-terra text-sm">${sec.mr || ""}</span>
        </div>
        ${sec.note ? `<p class="mt-1 text-[13px] text-sage font-semibold">${esc(sec.note)}</p>` : ""}
        <ul class="mt-3 grid gap-2">${sec.items.map(dishRow).join("")}</ul>
      </section>`).join("")}

      <div data-mempty hidden class="mt-10 text-center rounded-2xl bg-white p-8 ring-1 ring-ink/5">
        <p class="font-display text-xl font-semibold">No dishes match</p>
        <p class="mt-1 text-sm text-ink/60">Try another word, or clear the filters.</p>
        <button type="button" data-mreset class="btn btn-ghost mt-4 h-10 text-sm">Clear filters</button>
      </div>

      <p class="mt-10 text-center text-xs text-ink/45 leading-relaxed">
        100% pure vegetarian kitchen. Prices in ₹ as per the menu card and may change.<br>
        Jain / no onion-garlic? Ask the staff. Please ask about today's thali and availability.
      </p>
    </main>

    <!-- Table note bar -->
    <div class="fixed inset-x-0 bottom-0 z-40 px-3 pb-3" style="padding-bottom:max(.75rem, env(safe-area-inset-bottom))">
      <div class="mx-auto max-w-3xl">
        <button type="button" data-note-open class="w-full flex items-center gap-3 rounded-2xl bg-ink text-cream px-4 py-3 shadow-2xl shadow-ink/30 text-left">
          <span class="relative grid place-items-center size-10 rounded-xl bg-white/10">${icon("note")}
            <b data-note-badge hidden class="absolute -top-1.5 -right-1.5 grid place-items-center min-w-5 h-5 px-1 rounded-full bg-gold text-ink text-[11px]"></b></span>
          <span class="flex-1 min-w-0">
            <span class="block font-bold text-[15px]">Table note</span>
            <span data-note-sub class="block text-[13px] text-cream/65 truncate">Tap “+ Add” on dishes to build a list</span>
          </span>
          <span class="inline-flex items-center gap-1 text-sm font-bold text-gold">View ${icon("chev-up", "ic size-4")}</span>
        </button>
      </div>
    </div>

    <!-- Table note drawer -->
    <div data-note-backdrop hidden class="fixed inset-0 z-50 bg-ink/50"></div>
    <aside data-note-sheet inert class="sheet sheet-closed fixed inset-x-0 bottom-0 z-50 mx-auto max-w-3xl max-h-[88vh] flex flex-col rounded-t-[1.75rem] bg-cream shadow-2xl" role="dialog" aria-modal="true" aria-label="Table note" aria-hidden="true">
      <div class="px-5 pt-3 pb-3 border-b border-ink/5">
        <div class="mx-auto h-1.5 w-12 rounded-full bg-ink/15"></div>
        <div class="mt-3 flex items-center justify-between">
          <h2 class="font-display text-2xl font-semibold">Your table note</h2>
          <button type="button" data-note-close class="grid place-items-center size-10 rounded-full bg-white ring-1 ring-ink/10" aria-label="Close">${icon("x")}</button>
        </div>
        <p class="text-[13px] text-ink/55">A shortlist for your table, not an order. Show it to the staff or send it on WhatsApp.</p>
      </div>
      <div class="overflow-y-auto px-5 py-4 flex-1">
        <ul data-note-list class="grid gap-2"></ul>
        <div data-note-empty class="text-center py-6">
          <p class="font-semibold">Nothing here yet</p>
          <p class="text-sm text-ink/55 mt-1">Add dishes from the menu, or ask us about a group meal.</p>
        </div>
        <div data-note-total class="mt-3 flex items-center justify-between rounded-xl bg-sand/70 px-4 py-3 font-bold"></div>
        <label class="mt-4 flex items-center gap-3 text-sm font-semibold">Table no. <span class="font-normal text-ink/50">(optional)</span>
          <input data-note-table inputmode="numeric" maxlength="4" class="ml-auto w-20 h-10 rounded-xl bg-white ring-1 ring-ink/10 text-center font-bold focus:outline-none focus:ring-2 focus:ring-terra"></label>
      </div>
      <div class="px-5 pt-3 pb-5 grid gap-2 border-t border-ink/5" style="padding-bottom:max(1.25rem, env(safe-area-inset-bottom))">
        <a data-note-wa href="#" target="_blank" rel="noopener" class="btn btn-primary w-full">${icon("wa", "ic-fill size-5")} Send note on WhatsApp</a>
        <div class="grid grid-cols-2 gap-2">
          <a data-note-group href="#" target="_blank" rel="noopener" class="btn btn-ghost h-11 text-[13.5px] px-3">${icon("users", "ic size-4")} Group meal?</a>
          <button type="button" data-note-inquiry class="btn btn-ghost h-11 text-[13.5px] px-3">${icon("edit", "ic size-4")} Inquiry form</button>
        </div>
        <button type="button" data-note-clear class="text-[13px] font-semibold text-ink/50 hover:text-signred py-1">Clear note</button>
      </div>
    </aside>`;

    // initial category from hash (#/menu/thali or menu.html#thali)
    mstate.cat = catFromHash() || "all";
    applyMenuFilters();
    const activeTab = $(`.tab[data-cat="${mstate.cat}"]`, root);
    if (activeTab && mstate.cat !== "all") activeTab.parentElement.scrollLeft = activeTab.offsetLeft - 16;
    bindMenu(root);
    renderNote();
  }

  function applyMenuFilters() {
    const root = $("[data-menu-root]");
    const q = mstate.q.trim().toLowerCase();
    let shown = 0;
    $$("[data-cat]", root).forEach((b) => b.matches("button") && b.setAttribute("aria-pressed", String(b.dataset.cat === mstate.cat)));
    $$("section[data-sec]", root).forEach((sec) => {
      const catOk = mstate.cat === "all" || sec.dataset.cat === mstate.cat;
      let n = 0;
      $$(".dish", sec).forEach((li) => {
        const it = ITEMS[li.dataset.item];
        const hay = (it.name + " " + it.desc + " " + it.sec.title).toLowerCase();
        const qOk = !q || q.split(/\s+/).every((w) => hay.includes(w));
        const show = catOk && qOk;
        li.hidden = !show;
        if (show) n++;
      });
      sec.hidden = n === 0;
      shown += n;
    });
    const strip = $("[data-featured-strip]", root);
    strip.hidden = !!q || !(mstate.cat === "all" || mstate.cat === "specials");
    $("[data-mempty]", root).hidden = shown > 0;
  }

  function bindMenu(root) {
    root.addEventListener("click", (e) => {
      const t = e.target.closest("button, a");
      if (!t) return;
      if (t.matches(".tab[data-cat]")) {
        mstate.cat = t.dataset.cat;
        applyMenuFilters();
        t.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
        const top = $("[data-featured-strip]", root).closest("main").offsetTop - 120;
        if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
      } else if (t.dataset.add) setQty(t.dataset.add, 1);
      else if (t.dataset.inc) setQty(t.dataset.inc, (note[t.dataset.inc] || 0) + 1);
      else if (t.dataset.dec) setQty(t.dataset.dec, (note[t.dataset.dec] || 0) - 1);
      else if (t.matches("[data-mreset]")) {
        mstate.cat = "all"; mstate.q = ""; $("[data-msearch]", root).value = ""; applyMenuFilters();
      } else if (t.matches("[data-note-open]")) openSheet(true);
      else if (t.matches("[data-note-close]")) openSheet(false);
      else if (t.matches("[data-note-clear]")) { Object.keys(note).forEach((id) => setQty(id, 0)); }
      else if (t.matches("[data-note-inquiry]")) goInquiry();
    });
    $("[data-note-backdrop]", root).addEventListener("click", () => openSheet(false));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") openSheet(false); });
    let timer;
    $("[data-msearch]", root).addEventListener("input", (e) => {
      clearTimeout(timer);
      timer = setTimeout(() => { mstate.q = e.target.value; applyMenuFilters(); }, 120);
    });
    $("[data-note-table]", root).addEventListener("input", renderNote);
  }

  function openSheet(open) {
    const sheet = $("[data-note-sheet]");
    if (!sheet) return;
    sheet.classList.toggle("sheet-closed", !open);
    sheet.setAttribute("aria-hidden", String(!open));
    sheet.inert = !open;
    $("[data-note-backdrop]").hidden = !open;
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) $("[data-note-close]").focus({ preventScroll: true });
  }

  function renderNote() {
    const root = $("[data-menu-root]");
    if (!root || !menuBuilt) return;
    const { total, approx, count } = noteSummary();
    const ids = Object.keys(note);
    const badge = $("[data-note-badge]", root);
    badge.hidden = !count; badge.textContent = count;
    $("[data-note-sub]", root).textContent = count
      ? `${count} item${count > 1 ? "s" : ""} · approx. ₹${total}${approx ? "+" : ""}`
      : "Tap “+ Add” on dishes to build a list";
    $("[data-note-list]", root).innerHTML = ids.map((id) => {
      const it = ITEMS[id];
      return `<li class="flex items-center gap-3 rounded-xl bg-white px-3 py-2.5 ring-1 ring-ink/5">
        <span class="diet diet-${it.diet}"></span>
        <span class="flex-1 min-w-0"><span class="block font-semibold leading-snug">${esc(it.name)}</span><span class="text-xs text-ink/50">${priceText(it.price)}</span></span>
        <span class="qty"><button type="button" data-dec="${id}" aria-label="Remove one">${icon("minus", "ic size-4")}</button><span>${note[id]}</span><button type="button" data-inc="${id}" aria-label="Add one">${icon("plus", "ic size-4")}</button></span>
      </li>`;
    }).join("");
    $("[data-note-empty]", root).hidden = ids.length > 0;
    const tot = $("[data-note-total]", root);
    tot.hidden = !ids.length;
    tot.innerHTML = `<span>Approx. total</span><span class="tabular-nums">₹${total}${approx ? "+" : ""}</span>`;
    const table = $("[data-note-table]", root).value.trim();
    const waBtn = $("[data-note-wa]", root);
    waBtn.href = wa(noteMessage(table));
    waBtn.classList.toggle("opacity-50", !ids.length);
    waBtn.classList.toggle("pointer-events-none", !ids.length);
    $("[data-note-group]", root).href = wa(
      `Hi ${S.name}! We're a group and would like to ask about a group meal / thalis.\nHow many of us: \nWhen (date & meal): \nJain / no onion-garlic needed?: \nThank you!`
    );
  }

  function renderHomeCount() {
    const n = Object.values(note).reduce((a, b) => a + b, 0);
    $$("[data-home-count]").forEach((el) => { el.hidden = !n; el.textContent = n; });
  }
  noteListeners.push(renderHomeCount);
  noteListeners.push((id) => {
    $$(`[data-ctl="${id}"]`).forEach((el) => (el.innerHTML = addControl(ITEMS[id])));
    $$(`.dish[data-item="${id}"]`).forEach((el) => el.classList.toggle("in-note", !!note[id]));
    renderNote();
  });

  function goInquiry() {
    const { lines } = noteSummary();
    if (lines.length) sessionStorage.setItem("ramkrishna-prefill", "Dishes we're interested in:\n" + lines.join("\n"));
    openSheet(false);
    if (PAGE === "menu") location.href = "./#inquiry";
    else location.hash = "#inquiry";
  }

  /* =====================================================================
     LANDING PAGE
     ===================================================================== */
  function initHome() {
    // contact details from config
    $$("[data-wa]").forEach((a) => (a.href = wa(`Hi ${S.name}! I'd like to ask about `)));
    $$("[data-tel]").forEach((a) => (a.href = "tel:" + S.phone));
    $$("[data-phone-text]").forEach((el) => (el.textContent = S.phoneDisplay));
    $$("[data-maps]").forEach((a) => (a.href = S.mapsUrl));
    $$("[data-address]").forEach((el) => (el.textContent = S.address));
    $$("[data-landmark]").forEach((el) => (el.textContent = S.landmark));
    $$("[data-hours-text]").forEach((el) => (el.textContent = S.hoursText));
    $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
    $$("[data-item-count]").forEach((el) => (el.textContent = ALL_ITEMS.length));
    if (!S.previewBanner) $$("[data-preview-banner]").forEach((el) => el.remove());
    const embed = $("[data-map-embed]");
    if (embed) embed.src = S.mapsEmbed;

    // open now
    const st = openStatus();
    const ot = $("[data-open-text]");
    if (ot) ot.textContent = st.text;
    const od = $("[data-open-dot]");
    if (od) od.className = "size-2 rounded-full " + (st.open ? "bg-[#5fd38a]" : "bg-signred");
    const row = $("[data-day]");
    if (row) { row.classList.add("font-bold", "text-ink"); row.cells[0].insertAdjacentHTML("beforeend", ` <span class="text-xs ${st.open ? "text-veg" : "text-signred"}">(${st.open ? "open now" : "closed now"})</span>`); }

    // highlights
    $("[data-highlights]").innerHTML = S.highlights
      .map((h) => `<li class="flex-none flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 ring-1 ring-ink/5 text-[14px] font-semibold"><span class="text-leaf">${icon(h.icon)}</span>${esc(h.label)}</li>`)
      .join("");

    // featured dishes + category links
    $("[data-featured]").innerHTML = window.MENU_FEATURED.map(findByName).filter(Boolean).map((it) => featuredCard(it, false)).join("");
    $("[data-cat-links]").innerHTML = window.MENU_CATEGORIES.filter((c) => c.id !== "all")
      .map((c) => `<a href="#/menu/${c.id}" class="rounded-full bg-white/10 hover:bg-white/20 px-3.5 py-2 text-sm font-semibold ring-1 ring-white/15">${c.label}</a>`)
      .join("");
    $("[data-featured]").addEventListener("click", (e) => {
      const t = e.target.closest("button");
      if (!t) return;
      if (t.dataset.add) setQty(t.dataset.add, 1);
      else if (t.dataset.inc) setQty(t.dataset.inc, (note[t.dataset.inc] || 0) + 1);
      else if (t.dataset.dec) setQty(t.dataset.dec, (note[t.dataset.dec] || 0) - 1);
    });

    // mobile nav
    const toggle = $("[data-nav-toggle]"), sheet = $("[data-nav-sheet]");
    toggle.addEventListener("click", () => {
      sheet.hidden = !sheet.hidden;
      toggle.setAttribute("aria-expanded", String(!sheet.hidden));
    });
    sheet.addEventListener("click", (e) => { if (e.target.closest("a")) { sheet.hidden = true; toggle.setAttribute("aria-expanded", "false"); } });

    // gallery lightbox
    const lb = $("[data-lightbox]");
    $("[data-gallery]").addEventListener("click", (e) => {
      const b = e.target.closest(".gal");
      if (!b) return;
      $("img", lb).src = b.dataset.src;
      $("img", lb).alt = b.dataset.cap;
      $("p", lb).textContent = b.dataset.cap;
      lb.showModal();
    });
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });

    initInquiry();
    renderHomeCount();
  }

  /* ---------- Inquiry form ---------- */
  function initInquiry() {
    const form = $("[data-inquiry]");
    const done = $("[data-inquiry-done]");
    const today = new Date();
    const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    form.date.min = iso(today);

    $$("[data-step]", form).forEach((b) =>
      b.addEventListener("click", () => {
        const n = Math.max(1, Math.min(80, (parseInt(form.guests.value, 10) || 0) + +b.dataset.step));
        form.guests.value = n;
      })
    );

    const rules = {
      name: () => form.name.value.trim().length >= 2,
      phone: () => /^[6-9]\d{9}$/.test(form.phone.value.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "")),
      date: () => !!form.date.value && form.date.value >= iso(new Date()),
      slot: () => !!form.querySelector("[name=slot]:checked"),
      guests: () => { const g = +form.guests.value; return Number.isInteger(g) && g >= 1 && g <= 80; },
      pref: () => !!form.pref.value,
    };
    const fieldOf = (k) => $(`[data-err="${k}"]`, form).closest(".field");
    const check = (k) => { const ok = rules[k](); fieldOf(k).classList.toggle("invalid", !ok); return ok; };
    form.addEventListener("change", (e) => { const k = e.target.name; if (rules[k] && fieldOf(k).classList.contains("invalid")) check(k); });
    form.addEventListener("input", (e) => { const k = e.target.name; if (rules[k] && fieldOf(k).classList.contains("invalid")) check(k); });

    let lastLink = "";
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const bad = Object.keys(rules).filter((k) => !check(k));
      if (bad.length) {
        const first = fieldOf(bad[0]).querySelector("input, select");
        first && first.focus();
        return;
      }
      const d = new Date(form.date.value + "T12:00:00");
      const dateText = d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
      const msg = [
        `Hi ${S.name}! Table / group inquiry:`,
        `Name: ${form.name.value.trim()}`,
        `Phone: ${form.phone.value.trim()}`,
        `Date: ${dateText}`,
        `Meal: ${form.querySelector("[name=slot]:checked").value}`,
        `Guests: ${form.guests.value}`,
        `Preference: ${form.pref.value}`,
        form.notes.value.trim() ? `Requests: ${form.notes.value.trim()}` : "",
      ].filter(Boolean).join("\n");
      lastLink = wa(msg);
      $("[data-inquiry-summary]").textContent = msg;
      $("[data-inquiry-wa]").href = lastLink;
      form.hidden = true;
      done.hidden = false;
      window.open(lastLink, "_blank", "noopener");
      done.scrollIntoView({ block: "center", behavior: "smooth" });
    });
    $("[data-inquiry-reset]").addEventListener("click", () => { done.hidden = true; form.hidden = false; form.name.focus(); });
  }

  function applyPrefill() {
    const pre = sessionStorage.getItem("ramkrishna-prefill");
    const form = $("[data-inquiry]");
    if (!pre || !form) return;
    sessionStorage.removeItem("ramkrishna-prefill");
    if (!form.notes.value.trim()) form.notes.value = pre;
    else if (!form.notes.value.includes(pre)) form.notes.value += "\n\n" + pre;
  }

  /* ---------- Router (index.html only) ---------- */
  let lastView = null;
  function route() {
    const isMenu = /^#\/menu/.test(location.hash);
    const home = $("#view-home"), menu = $("#view-menu");
    if (isMenu) {
      buildMenu();
      const c = catFromHash();
      if (c && c !== mstate.cat) { mstate.cat = c; applyMenuFilters(); }
      home.hidden = true; menu.hidden = false;
      document.title = `Menu · ${S.name}, Matheran`;
      if (lastView !== "menu") window.scrollTo({ top: 0, behavior: "instant" });
      lastView = "menu";
      return;
    }
    openSheet(false);
    const wasMenu = lastView === "menu";
    home.hidden = false; menu.hidden = true;
    document.title = `${S.name} · 100% Pure Veg Dining near Matheran Station`;
    lastView = "home";
    const id = location.hash.replace(/^#\/?/, "");
    if (id === "inquiry") applyPrefill();
    const target = id && document.getElementById(id);
    if (target) {
      // the browser couldn't scroll while the home view was hidden
      if (wasMenu) requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" }));
    } else if (wasMenu || location.hash === "#/") window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ---------- Boot ---------- */
  if (PAGE === "menu") {
    buildMenu();
    window.addEventListener("hashchange", () => { const c = catFromHash(); if (c) { mstate.cat = c; applyMenuFilters(); } });
  } else {
    initHome();
    window.addEventListener("hashchange", route);
    route();
  }
  // keep pages in sync if the note changes in another tab
  window.addEventListener("storage", (e) => {
    if (e.key !== NOTE_KEY) return;
    try { note = JSON.parse(e.newValue) || {}; } catch (_) { note = {}; }
    Object.keys(ITEMS).forEach((id) => $$(`[data-ctl="${id}"]`).forEach((el) => (el.innerHTML = addControl(ITEMS[id]))));
    renderNote();
    renderHomeCount();
  });
})();
