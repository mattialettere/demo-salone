// Demo statica PrenotaBase: sito, prenotazioni e dashboard del titolare, tutto nel browser.
// I dati stanno in localStorage: restano su questo browser e si condividono tra le sue schede.
(function () {
  "use strict";
  var K = window.DEMO_DATA;                       // dati del preset, testi, costanti (da build.py)
  var KEY = "pb-demo-" + K.preset + "-v1", ADMIN_KEY = KEY + "-admin", FLASH_KEY = KEY + "-flash";
  var LANG = (K.settings.site_language || "en") === "it" ? "it" : "en";
  var A = K.ADMIN[LANG];                          // testi della dashboard
  var D = null;

  // ---------- Archivio ----------
  function load() {
    try { D = JSON.parse(localStorage.getItem(KEY)); } catch (e) { D = null; }
    if (!D || D.version !== 1) { D = seed(); save(); }
    return D;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(D)); return true; }
    catch (e) { alert(A.storage_full); return false; }
  }
  function ins(table, row) { D.seq[table] = (D.seq[table] || 0) + 1; row.id = D.seq[table]; D[table].push(row); return row; }
  function byId(table, id) { id = +id; return D[table].find(function (r) { return r.id === id; }) || null; }

  // ---------- Tempo ----------
  function pad(n) { return String(n).padStart(2, "0"); }
  function ymd(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function hm(d) { return pad(d.getHours()) + ":" + pad(d.getMinutes()); }
  function iso(d) { return ymd(d) + "T" + hm(d); }
  function parseIso(s) { return new Date(s.length === 10 ? s + "T00:00" : s); }
  function addDays(day, n) { var d = parseIso(day); d.setDate(d.getDate() + n); return ymd(d); }
  function weekday(d) { return (d.getDay() + 6) % 7; }
  function now() { return new Date(); }

  function Problem(message, status) { this.message = message; this.status = status || 400; }

  // ---------- Dati iniziali ----------
  function rnd(x) { return function () { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; }; }
  function seed() {
    var r = rnd(7);
    D = { version: 1, seq: {}, settings: JSON.parse(JSON.stringify(K.settings)), services: [], hours: [], gallery: [], reviews: [],
          bookings: [], inquiries: [], admin_code: K.admin_code };
    K.services.forEach(function (x) { ins("services", JSON.parse(JSON.stringify(x))); });
    D.hours = JSON.parse(JSON.stringify(K.hours));
    K.gallery.forEach(function (x) { ins("gallery", JSON.parse(JSON.stringify(x))); });
    K.reviews.forEach(function (x) { ins("reviews", JSON.parse(JSON.stringify(x))); });
    // appuntamenti di esempio, per vedere subito il calendario pieno
    var bookable = D.services.filter(function (s) { return s.bookable && s.active; });
    var names = K.sample_names;
    for (var off = -10; off <= 21; off++) {
      var day = addDays(ymd(now()), off), h = hoursOf(parseIso(day));
      if (!h.length || !bookable.length) continue;
      var count = Math.floor(r() * (K.preset === "floral" ? 2 : 4)) + (off === 0 ? 1 : 0);
      for (var k = 0; k < count; k++) {
        var svc = bookable[Math.floor(r() * bookable.length)];
        var slots = freeSlots(svc, day, new Date(0));
        if (!slots.length) continue;
        var time = slots[Math.floor(r() * slots.length)];
        var status = off < 0 ? (r() > 0.15 ? "completed" : "no_show") : (r() > 0.3 ? "confirmed" : "pending");
        addBooking(svc, day, time, names[Math.floor(r() * names.length)] + " " + A.example, "+00 000 000 " + pad(k) + pad(off + 20), "", "", status, "site");
      }
    }
    K.sample_inquiries.forEach(function (q, i) {
      var d = now(); d.setHours(d.getHours() - 5 - i * 20);
      ins("inquiries", { name: q.name, contact: q.contact, message: q.message, created_at: ymd(d) + " " + hm(d), read: i > 0 });
    });
    return D;
  }

  // ---------- Disponibilità (come slots.py) ----------
  function hoursOf(day) {
    var h = D.hours.find(function (x) { return x.weekday === weekday(day); });
    if (!h || h.closed || !h.open_time || !h.close_time) return [];
    var at = function (t) { var d = new Date(day); var p = t.split(":"); d.setHours(+p[0], +p[1], 0, 0); return d; };
    var a = at(h.open_time), b = at(h.close_time);
    if (b <= a) return [];
    if (h.break_start && h.break_end) {
      var b1 = at(h.break_start), b2 = at(h.break_end);
      if (a < b1 && b1 < b2 && b2 < b) return [[a, b1], [b2, b]];
    }
    return [[a, b]];
  }
  function busy(dayIso, excludeId) {
    return D.bookings.filter(function (b) {
      return (b.status === "confirmed" || b.status === "pending") && b.start_at.slice(0, 10) === dayIso && b.id !== excludeId;
    }).map(function (b) { return [parseIso(b.start_at), parseIso(b.end_at)]; });
  }
  function freeSlots(svc, dayIso, when) {
    var s = D.settings, step = Math.max(5, +s.slot_step_min || 30), cap = Math.max(1, +s.capacity || 1);
    var earliest = new Date((when || now()).getTime() + Math.max(0, +s.min_notice_min || 0) * 60000);
    var taken = busy(dayIso), out = [];
    hoursOf(parseIso(dayIso)).forEach(function (iv) {
      for (var t = new Date(iv[0]); t.getTime() + svc.duration_min * 60000 <= iv[1].getTime(); t = new Date(t.getTime() + step * 60000)) {
        if (t < earliest) continue;
        var end = new Date(t.getTime() + svc.duration_min * 60000);
        if (taken.filter(function (x) { return x[0] < end && x[1] > t; }).length < cap) out.push(hm(t));
      }
    });
    return out;
  }
  var CODE = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  function newCode() {
    for (;;) { var c = ""; for (var i = 0; i < 8; i++) c += CODE[Math.floor(Math.random() * CODE.length)];
      if (!D.bookings.some(function (b) { return b.code === c; })) return c; }
  }
  function addBooking(svc, day, time, name, phone, email, notes, status, source) {
    var start = parseIso(day + "T" + time), end = new Date(start.getTime() + svc.duration_min * 60000);
    return ins("bookings", { code: newCode(), service_id: svc.id, service_name: svc.name, price_cents: svc.price_cents,
      duration_min: svc.duration_min, start_at: iso(start), end_at: iso(end), customer_name: name, customer_phone: phone,
      customer_email: email || "", notes: notes || "", status: status, payment_status: svc.price_cents > 0 ? "due" : "none",
      created_at: ymd(now()) + " " + hm(now()), source: source });
  }
  function bookingDict(b) {
    return { id: b.id, code: b.code, service_id: b.service_id, service_name: b.service_name, price_cents: b.price_cents,
      duration_min: b.duration_min, start_at: b.start_at, end_at: b.end_at, customer_name: b.customer_name, status: b.status,
      payment_status: b.payment_status, created_at: b.created_at };
  }

  // ---------- Sito (come website/content.py) ----------
  function rgb(h) { h = h.replace("#", ""); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  function hex(c) { return "#" + c.map(function (v) { return pad(Math.max(0, Math.min(255, Math.round(v))).toString(16)); }).join(""); }
  function lum(h) { var c = rgb(h).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; }
  function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function mix(a, b, t) { var x = rgb(a), y = rgb(b); return hex([0, 1, 2].map(function (i) { return x[i] + (y[i] - x[i]) * t; })); }
  function palette(primary, theme) {
    if (!/^#[0-9a-fA-F]{6}$/.test(primary || "")) primary = "#D9622B";
    var dark = theme === "dark", bg = dark ? "#1b1714" : "#fffaf5", text = dark ? "#f6ede6" : "#2b211b";
    var accent = primary, step = 0, towards = dark ? "#ffffff" : "#000000";
    while (contrast(accent, bg) < 4.5 && step < 1) { step += 0.05; accent = mix(primary, towards, step); }
    return { primary: primary, on_primary: contrast("#ffffff", primary) >= contrast("#1a1a1a", primary) ? "#ffffff" : "#1a1a1a",
      accent: accent, bg: bg, surface: dark ? "#26201c" : "#ffffff", text: text, muted: dark ? "#c9bbb1" : "#6b5b50",
      soft: mix(primary, bg, 0.88), border: mix(text, bg, 0.85) };
  }
  function money(cents, currency, lang) {
    var sym = K.CURRENCY_SYMBOLS[(currency || "").toUpperCase()] || currency;
    if (lang === "it") return Math.floor(cents / 100).toLocaleString("it-IT").replace(/\s/g, ".") + "," + pad(cents % 100) + " " + sym;
    if (currency === "INR" && cents % 100 === 0) return sym + (cents / 100).toLocaleString("en-IN");
    return sym + (cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function duration(m) { var h = Math.floor(m / 60), r = m % 60; return !h ? r + " min" : (!r ? h + " h" : h + " h " + r + " min"); }
  function digits(p, plus) { return String(p || "").split("").filter(function (c) { return /\d/.test(c) || (plus && c === "+"); }).join(""); }
  function social(v, base) { v = String(v || "").trim(); if (!v) return ""; return /^https?:\/\//.test(v) ? v : base + v.replace(/^@/, ""); }
  function texts() {
    var t = Object.assign({}, K.strings);
    try { Object.assign(t, JSON.parse(D.settings.site_strings || "{}")); } catch (e) {}
    return t;
  }
  function siteHours(t) {
    var names = t.weekdays.split(","), today = weekday(now());
    return [0, 1, 2, 3, 4, 5, 6].map(function (wd) {
      var h = D.hours.find(function (x) { return x.weekday === wd; }) || { weekday: wd, closed: true };
      var open = !h.closed && h.open_time && h.close_time, ranges = [];
      if (open) ranges = h.break_start && h.break_end ? [[h.open_time, h.break_start], [h.break_end, h.close_time]] : [[h.open_time, h.close_time]];
      return { weekday: wd, name: names[wd], open: !!open, ranges: ranges, text: open ? ranges.map(function (x) { return x[0] + "–" + x[1]; }).join(", ") : t.closed, is_today: wd === today };
    });
  }
  function site() {
    var s = D.settings, t = texts(), lang = t.lang, cur = s.currency || "EUR";
    var services = D.services.filter(function (x) { return x.active; }).sort(order).map(function (x) {
      return Object.assign({}, x, { price_text: x.price_label || (x.price_cents > 0 ? money(x.price_cents, cur, lang) : t.free), duration_text: duration(x.duration_min) });
    });
    var gallery = D.gallery.filter(function (g) { return g.visible; }).sort(order);
    var reviews = D.reviews.filter(function (r) { return r.visible; }).sort(order);
    var profile = {}; K.PROFILE_KEYS.forEach(function (k) { profile[k] = s[k] || ""; });
    profile.business_name = s.business_name; profile.hours = D.hours;
    var wa = digits(s.contact_whatsapp, false), msg = s.site_whatsapp_message || "";
    var lat = String(s.site_geo_lat || "").trim(), lng = String(s.site_geo_lng || "").trim(), dest = lat && lng ? lat + "," + lng : s.address;
    var links = { tel: s.contact_phone ? "tel:" + digits(s.contact_phone, true) : "",
      whatsapp: wa ? "https://wa.me/" + wa + (msg ? "?text=" + encodeURIComponent(msg) : "") : "",
      email: s.contact_email ? "mailto:" + s.contact_email.trim() : "",
      directions: dest ? "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(dest) : "",
      website: s.website ? (/^https?:\/\//.test(s.website) ? s.website : "https://" + s.website) : "",
      instagram: social(s.instagram, "https://instagram.com/"), facebook: social(s.facebook, "https://facebook.com/"),
      tiktok: social(s.tiktok, "https://www.tiktok.com/@"), map_embed: "" };
    var la = parseFloat(lat), ln = parseFloat(lng);
    if (!isNaN(la) && !isNaN(ln)) links.map_embed = "https://www.openstreetmap.org/export/embed.html?bbox=" + (ln - 0.006).toFixed(5) + "," + (la - 0.004).toFixed(5) + "," + (ln + 0.006).toFixed(5) + "," + (la + 0.004).toFixed(5) + "&layer=mapnik&marker=" + la.toFixed(5) + "," + ln.toFixed(5);
    var cats = [];
    gallery.forEach(function (g) { if (g.category && !cats.some(function (c) { return c[0] === g.category; })) cats.push([g.category, t["cat_" + g.category] || g.category.charAt(0).toUpperCase() + g.category.slice(1)]); });
    var hrs = siteHours(t), on = function (v) { return ["1", "true", "yes", "on"].indexOf(String(v).toLowerCase()) >= 0; };
    return { s: s, t: t, lang: lang, name: s.business_name, services: services, gallery: gallery, reviews: reviews, profile: profile,
      hours: hrs, today: hrs[weekday(now())], quote_mode: s.site_mode === "quote", preview: on(s.site_preview), categories: cats, links: links,
      show_gallery: on(s.site_show_gallery === undefined ? "1" : s.site_show_gallery) && gallery.length > 0,
      show_reviews: on(s.site_show_reviews === undefined ? "1" : s.site_show_reviews) && reviews.length > 0,
      show_inquiry: on(s.site_show_inquiry === undefined ? "1" : s.site_show_inquiry),
      colors: palette(s.site_color, s.site_theme || "light"), base_url: "" };
  }
  function order(a, b) { return (a.sort_order || 0) - (b.sort_order || 0) || a.id - b.id; }
  function todayText(st) { return st.today.open ? st.t.today_hours + ": " + st.today.text : st.t.closed_today; }
  function short(text, limit) {
    text = String(text || "").split(/\s+/).join(" ").trim(); limit = limit || 155;
    if (text.length <= limit) return text;
    return text.slice(0, limit).replace(/\s+\S*$/, "").replace(/[,.;:]+$/, "") + "…";
  }

  // ---------- Modelli ----------
  var env = new nunjucks.Environment(new nunjucks.PrecompiledLoader(window.nunjucksPrecompiled), { autoescape: true });
  env.addFilter("tojson_safe", function (v) { return new nunjucks.runtime.SafeString(JSON.stringify(v).replace(/</g, "\\u003c")); });
  env.addFilter("items", function (o) { return Object.keys(o || {}).map(function (k) { return [k, o[k]]; }); });
  env.addFilter("sl", function (v, a, b) { return v == null ? "" : v.slice(a, b == null ? undefined : b); });
  env.addFilter("money", function (c) { return money(+c || 0, D.settings.currency || "EUR", LANG); });
  env.addGlobal("A", A);
  function flashTake() { var f = sessionStorage.getItem(FLASH_KEY) || ""; sessionStorage.removeItem(FLASH_KEY); return f; }
  function go(url, flash) { if (flash) sessionStorage.setItem(FLASH_KEY, flash); return { redirect: url }; }
  function json(body, status) { return { json: body, status: status || 200 }; }

  function publicPage(tpl, path, title, description, extra, status) {
    var st = site(), s = st.s, t = st.t;
    var nav = [["/", t.nav_home], ["/services", t.nav_services], ["/about", t.nav_about]];
    if (st.show_gallery) nav.push(["/gallery", t.nav_gallery]);
    if (st.show_reviews) nav.push(["/reviews", t.nav_reviews]);
    nav.push(["/contact", t.nav_contact]);
    var full = path === "/" ? (s.seo_title || st.name) : title + " | " + st.name;
    var html = env.render(tpl, Object.assign({ site: st, t: t, s: s, c: st.colors, links: st.links, nav: nav, path: path,
      meta: { title: full, description: short(description || s.seo_description), keywords: s.seo_keywords || "", canonical: "", image: "" },
      json_ld: {}, cta_href: st.quote_mode ? "/contact#contact-form" : "/book", today: todayText(st), asset_version: "demo" }, extra || {}));
    return { html: html, status: status || 200, flash: flashTake() };
  }

  // ---------- Percorsi ----------
  var R = [];
  function route(method, pattern, fn) { R.push([method, new RegExp("^" + pattern + "$"), fn]); }
  function int(v, d) { var n = parseInt(v, 10); return isNaN(n) ? (d === undefined ? 0 : d) : n; }
  function info() {
    var s = D.settings;
    return { business_name: s.business_name, currency: s.currency, payment_mode: "on_site", booking_horizon_days: +s.booking_horizon_days || 30,
      open_weekdays: D.hours.filter(function (h) { return !h.closed && h.open_time && h.close_time; }).map(function (h) { return h.weekday; }),
      require_approval: ["1", "true", "yes"].indexOf(String(s.require_approval).toLowerCase()) >= 0, today: ymd(now()) };
  }

  route("GET", "/", function () { var st = site(); return publicPage("home.html", "/", st.t.nav_home, st.s.seo_description); });
  route("GET", "/services", function () { var st = site(); return publicPage("services.html", "/services", st.t.services_title, st.t.services_title + " – " + st.name + ": " + st.services.slice(0, 6).map(function (x) { return x.name; }).join(", ") + "."); });
  route("GET", "/about", function () { var st = site(); return publicPage("about.html", "/about", st.t.about_title, st.profile.about_text); });
  route("GET", "/gallery", function () { var st = site(); return st.show_gallery ? publicPage("gallery.html", "/gallery", st.t.gallery_title, st.t.gallery_intro) : null; });
  route("GET", "/reviews", function () { var st = site(); return st.show_reviews ? publicPage("reviews.html", "/reviews", st.t.reviews_title, "") : null; });
  route("GET", "/contact", function (q) {
    var st = site();
    return publicPage("contact.html", "/contact", st.t.contact_title, st.name, { form_status: null, wanted: (q.get("service") || "").slice(0, 80), min_date: ymd(now()) });
  });
  route("GET", "/book", function (q) {
    var st = site();
    return publicPage("book.html", "/book", st.t.book_title, st.t.book_intro, { preselected: q.get("service") ? int(q.get("service")) : null,
      booking_info: info(), bookable: st.services.filter(function (x) { return x.bookable; }) });
  });
  route("GET", "/api/availability", function (q) {
    var svc = byId("services", q.get("service_id")), day = q.get("date") || "";
    if (!svc || !svc.active || !svc.bookable) return json({ detail: "service_not_found" }, 404);
    var horizon = +D.settings.booking_horizon_days || 30;
    if (day < ymd(now()) || day > addDays(ymd(now()), horizon)) return json({ date: day, slots: [] });
    return json({ date: day, slots: freeSlots(svc, day) });
  });
  route("POST", "/api/bookings", function (q, f, m, b) {
    var svc = byId("services", b.service_id);
    if (!svc || !svc.active || !svc.bookable) return json({ detail: "service_not_found" }, 404);
    if (String(b.customer_name || "").trim().length < 2 || String(b.customer_phone || "").trim().length < 5) return json({ detail: "invalid" }, 422);
    if (freeSlots(svc, b.date).indexOf(b.time) < 0) return json({ detail: "slot_taken" }, 409);
    var status = info().require_approval ? "pending" : "confirmed";
    var bk = addBooking(svc, b.date, b.time, String(b.customer_name).trim(), String(b.customer_phone).trim(), b.customer_email, b.notes, status, "site");
    return json(bookingDict(bk), 201);
  });
  route("GET", "/api/bookings/([A-Za-z0-9]+)", function (q, f, m) {
    var bk = D.bookings.find(function (x) { return x.code === m[1].toUpperCase(); });
    return bk ? json(bookingDict(bk)) : json({ detail: "booking_not_found" }, 404);
  });
  route("POST", "/api/bookings/([A-Za-z0-9]+)/cancel", function (q, f, m) {
    var bk = D.bookings.find(function (x) { return x.code === m[1].toUpperCase(); });
    if (!bk) return json({ detail: "booking_not_found" }, 404);
    if ((bk.status !== "confirmed" && bk.status !== "pending") || parseIso(bk.start_at) <= now()) return json({ detail: "cannot_cancel" }, 409);
    bk.status = "cancelled";
    return json(bookingDict(bk));
  });
  route("POST", "/api/site/inquiries", function (q, f, m, b) {
    if (b.website) return json({ ok: true }, 201);
    var t = texts(), message = String(b.message || "").trim();
    if (D.settings.site_mode === "quote") {
      var vals = {}; K.QUOTE_FIELDS.forEach(function (x) { vals[x[0]] = String(b[x[0]] || "").split(/\s+/).join(" ").trim().slice(0, 120); });
      if (!vals.event_date || !vals.event_type) return json({ detail: "invalid" }, 422);
      var lines = K.QUOTE_FIELDS.filter(function (x) { return vals[x[0]]; }).map(function (x) { return t[x[1]] + ": " + vals[x[0]]; });
      if (message) lines.push(t.form_message + ": " + message.slice(0, 1200));
      message = lines.join("\n");
    }
    var contact = String(b.contact || "").trim();
    var okContact = (contact.indexOf("@") > 0 && contact.split("@").pop().indexOf(".") > 0) || (contact.match(/\d/g) || []).length >= 6;
    if (String(b.name || "").trim().length < 2 || !okContact || message.length < 5) return json({ detail: "invalid" }, 422);
    ins("inquiries", { name: String(b.name).trim().slice(0, 80), contact: contact.slice(0, 120), message: message.slice(0, 2000), created_at: ymd(now()) + " " + hm(now()), read: false });
    return json({ ok: true }, 201);
  });

  // ---------- Dashboard ----------
  function NeedLogin() {}
  function admin() {
    var a = null; try { a = JSON.parse(localStorage.getItem(ADMIN_KEY)); } catch (e) {}
    if (!a || a.code !== D.admin_code || Date.now() - a.t > 14 * 3600 * 1000) throw new NeedLogin();
  }
  var STATUS = ["pending", "confirmed", "completed", "no_show", "rejected", "cancelled"];
  function adminPage(tpl, ctx) {
    var st = site();
    var unread = D.inquiries.filter(function (i) { return !i.read; }).length;
    var pending = D.bookings.filter(function (b) { return b.status === "pending" && b.start_at.slice(0, 10) >= ymd(now()); }).length;
    var html = env.render(tpl, Object.assign({ st: st, s: st.s, path: CUR.path, flash: flashTake(), unread: unread, pending: pending,
      STATUS: STATUS, lang: LANG, quote_mode: st.quote_mode, preset: K.preset }, ctx || {}));
    return { html: html, status: 200 };
  }
  function bookingRow(b) {
    return Object.assign({}, b, { day: b.start_at.slice(0, 10), time: b.start_at.slice(11, 16), end: b.end_at.slice(11, 16),
      status_text: A["st_" + b.status], price_text: b.price_cents > 0 ? money(b.price_cents, D.settings.currency, LANG) : "" });
  }
  function dayLabel(day) { return parseIso(day).toLocaleDateString(LANG === "it" ? "it-IT" : "en-GB", { weekday: "long", day: "numeric", month: "long" }); }

  route("GET", "/admin/login", function () { return adminPage("admin/login.html", {}); });
  route("POST", "/admin/login", function (q, f) {
    if (String(f.get("code") || "") !== D.admin_code) return go("/admin/login", A.wrong_code);
    localStorage.setItem(ADMIN_KEY, JSON.stringify({ code: D.admin_code, t: Date.now() }));
    return go("/admin");
  });
  route("POST", "/admin/logout", function () { localStorage.removeItem(ADMIN_KEY); return go("/admin/login", A.logged_out); });

  route("GET", "/admin", function (q) {
    admin();
    var today = ymd(now()), month = /^\d{4}-\d{2}$/.test(q.get("mese") || "") ? q.get("mese") : (q.get("giorno") || today).slice(0, 7);
    var day = /^\d{4}-\d{2}-\d{2}$/.test(q.get("giorno") || "") ? q.get("giorno") : (month === today.slice(0, 7) ? today : month + "-01");
    var first = parseIso(month + "-01"), start = addDays(month + "-01", -weekday(first)), weeks = [];
    var byDay = {};
    D.bookings.forEach(function (b) { var d = b.start_at.slice(0, 10); (byDay[d] = byDay[d] || []).push(bookingRow(b)); });
    Object.keys(byDay).forEach(function (d) { byDay[d].sort(function (a, b) { return a.start_at < b.start_at ? -1 : 1; }); });
    for (var w = 0; w < 6; w++) {
      var week = [];
      for (var i = 0; i < 7; i++) {
        var d = addDays(start, w * 7 + i), list = (byDay[d] || []).filter(function (b) { return ["cancelled", "rejected"].indexOf(b.status) < 0; });
        week.push({ day: d, num: +d.slice(8), out: d.slice(0, 7) !== month, today: d === today, selected: d === day, items: list.slice(0, 3),
          more: Math.max(0, list.length - 3), count: list.length, pending: list.filter(function (b) { return b.status === "pending"; }).length,
          closed: !hoursOf(parseIso(d)).length });
      }
      weeks.push(week);
      if (addDays(start, (w + 1) * 7).slice(0, 7) !== month && w >= 3) break;
    }
    var m = parseIso(month + "-01"), prev = new Date(m), next = new Date(m);
    prev.setMonth(m.getMonth() - 1); next.setMonth(m.getMonth() + 1);
    var pendingList = D.bookings.filter(function (b) { return b.status === "pending" && b.start_at.slice(0, 10) >= today; })
      .sort(function (a, b) { return a.start_at < b.start_at ? -1 : 1; }).map(bookingRow);
    var bookable = D.services.filter(function (x) { return x.active && x.bookable; }).sort(order);
    return adminPage("admin/calendario.html", { weeks: weeks, month: month, day: day, day_label: dayLabel(day),
      month_label: m.toLocaleDateString(LANG === "it" ? "it-IT" : "en-GB", { month: "long", year: "numeric" }),
      prev: ymd(prev).slice(0, 7), next: ymd(next).slice(0, 7), agenda: byDay[day] || [], pending_list: pendingList,
      weekdays: texts().weekdays.split(",").map(function (x) { return x.slice(0, 3); }), services: bookable,
      day_hours: siteHours(texts())[weekday(parseIso(day))].text });
  });
  route("POST", "/admin/appuntamenti", function (q, f) {
    admin();
    var day = String(f.get("day") || ""), back = "/admin?giorno=" + day;
    if (f.get("action") === "add") {
      var svc = byId("services", f.get("service_id")), time = String(f.get("time") || "");
      if (!svc || !/^\d{4}-\d{2}-\d{2}$/.test(day) || !/^\d{2}:\d{2}$/.test(time) || String(f.get("name") || "").trim().length < 2) return go(back, A.check_fields);
      var start = parseIso(day + "T" + time), end = new Date(start.getTime() + svc.duration_min * 60000);
      var overlap = busy(day).filter(function (x) { return x[0] < end && x[1] > start; }).length;
      addBooking(svc, day, time, String(f.get("name")).trim(), String(f.get("phone") || "").trim(), "", String(f.get("notes") || ""), "confirmed", "admin");
      return go(back, overlap >= Math.max(1, +D.settings.capacity || 1) ? A.added_overlap : A.added);
    }
    var b = byId("bookings", f.get("id")), status = String(f.get("status") || "");
    if (b && STATUS.indexOf(status) >= 0) b.status = status;
    return go("/admin?giorno=" + (b ? b.start_at.slice(0, 10) : day), A.saved);
  });

  route("GET", "/admin/richieste", function () {
    admin();
    return adminPage("admin/richieste.html", { items: D.inquiries.slice().sort(function (a, b) { return a.created_at < b.created_at ? 1 : -1; }) });
  });
  route("POST", "/admin/richieste", function (q, f) {
    admin();
    var i = byId("inquiries", f.get("id"));
    if (i && f.get("action") === "delete") D.inquiries = D.inquiries.filter(function (x) { return x.id !== i.id; });
    else if (i) i.read = f.get("action") === "read";
    return go("/admin/richieste", A.saved);
  });

  var BUSINESS = ["business_name", "about_text", "address", "contact_phone", "contact_whatsapp", "contact_email", "website", "instagram", "facebook", "tiktok",
                  "site_area", "site_whatsapp_message", "site_geo_lat", "site_geo_lng"];
  route("GET", "/admin/attivita", function () { admin(); return adminPage("admin/attivita.html", {}); });
  route("POST", "/admin/attivita", function (q, f) {
    admin(); BUSINESS.forEach(function (k) { if (f.has(k)) D.settings[k] = String(f.get(k) || "").trim().slice(0, 2000); });
    if (f.get("about_image")) D.settings.about_image = f.get("about_image");
    if (f.get("remove_about_image")) D.settings.about_image = "";
    return go("/admin/attivita", A.saved);
  });
  route("GET", "/admin/testi", function () {
    admin(); var t = texts();
    return adminPage("admin/testi.html", { keys: K.TEXT_KEYS.filter(function (k) { return t[k] !== undefined; }).map(function (k) { return [k, t[k], K.strings[k]]; }) });
  });
  route("POST", "/admin/testi", function (q, f) {
    admin();
    ["site_headline", "site_subtitle", "seo_title", "seo_description", "seo_keywords"].forEach(function (k) { if (f.has(k)) D.settings[k] = String(f.get(k) || "").trim().slice(0, 300); });
    var over = {}; try { over = JSON.parse(D.settings.site_strings || "{}"); } catch (e) {}
    K.TEXT_KEYS.forEach(function (k) {
      if (!f.has("t_" + k)) return;
      var v = String(f.get("t_" + k) || "").trim();
      if (!v || v === K.strings[k]) delete over[k]; else over[k] = v.slice(0, 600);
    });
    D.settings.site_strings = JSON.stringify(over);
    return go("/admin/testi", A.saved);
  });
  route("GET", "/admin/aspetto", function () { admin(); return adminPage("admin/aspetto.html", {}); });
  route("POST", "/admin/aspetto", function (q, f) {
    admin(); var s = D.settings;
    if (/^#[0-9a-fA-F]{6}$/.test(f.get("site_color") || "")) s.site_color = f.get("site_color");
    s.site_theme = f.get("site_theme") === "dark" ? "dark" : "light";
    ["site_show_gallery", "site_show_reviews", "site_show_inquiry", "site_preview"].forEach(function (k) { s[k] = f.get(k) ? "1" : "0"; });
    ["site_logo", "site_hero_image"].forEach(function (k) { if (f.get(k)) s[k] = f.get(k); if (f.get("remove_" + k)) s[k] = ""; });
    return go("/admin/aspetto", A.saved);
  });

  route("GET", "/admin/servizi", function () {
    admin(); var cur = D.settings.currency;
    return adminPage("admin/servizi.html", { items: D.services.slice().sort(order).map(function (x) {
      return Object.assign({}, x, { price_text: x.price_label || (x.price_cents > 0 ? money(x.price_cents, cur, LANG) : "—"), duration_text: duration(x.duration_min) }); }) });
  });
  route("GET", "/admin/servizi/(\\d+)", function (q, f, m) {
    admin(); var x = +m[1] ? byId("services", m[1]) : null;
    if (+m[1] && !x) return null;
    return adminPage("admin/servizio.html", { it: x, price: x ? (x.price_cents / 100).toFixed(2) : "" });
  });
  route("POST", "/admin/servizi/(\\d+)", function (q, f, m) {
    admin(); var id = +m[1];
    if (f.get("delete")) { D.services = D.services.filter(function (x) { return x.id !== id; }); return go("/admin/servizi", A.deleted); }
    var price = parseFloat(String(f.get("price") || "0").replace(",", "."));
    var name = String(f.get("name") || "").trim().slice(0, 100);
    if (!name || isNaN(price) || price < 0) return go("/admin/servizi/" + id, A.check_fields);
    var row = { name: name, description: String(f.get("description") || "").trim().slice(0, 500), price_cents: Math.round(price * 100),
      price_label: String(f.get("price_label") || "").trim().slice(0, 40), duration_min: Math.max(5, int(f.get("duration_min"), 30)),
      bookable: !!f.get("bookable"), active: !!f.get("active"), sort_order: int(f.get("sort_order")) };
    var x = id ? byId("services", id) : ins("services", { image_url: "" });
    Object.assign(x, row);
    if (f.get("image")) x.image_url = f.get("image");
    if (f.get("remove_image")) x.image_url = "";
    return go("/admin/servizi", A.saved);
  });

  route("GET", "/admin/orari", function () {
    admin(); var names = texts().weekdays.split(",");
    return adminPage("admin/orari.html", { rows: [0, 1, 2, 3, 4, 5, 6].map(function (wd) { return Object.assign({ name: names[wd] }, D.hours.find(function (h) { return h.weekday === wd; }) || { weekday: wd, closed: true }); }) });
  });
  route("POST", "/admin/orari", function (q, f) {
    admin();
    D.hours = [0, 1, 2, 3, 4, 5, 6].map(function (wd) {
      var g = function (k) { return String(f.get(k + "_" + wd) || ""); };
      var closed = !!f.get("closed_" + wd) || !g("open") || !g("close");
      return { weekday: wd, closed: closed, open_time: g("open"), close_time: g("close"), break_start: g("bs"), break_end: g("be") };
    });
    return go("/admin/orari", A.saved);
  });

  route("GET", "/admin/galleria", function () {
    admin(); var t = texts(), cats = [];
    D.gallery.forEach(function (g) { if (g.category && cats.indexOf(g.category) < 0) cats.push(g.category); });
    return adminPage("admin/galleria.html", { items: D.gallery.slice().sort(order), cats: cats, has_cats: K.preset === "floral" || cats.length > 0, t: t });
  });
  route("POST", "/admin/galleria", function (q, f) {
    admin(); var action = f.get("action");
    if (action === "add") {
      if (!f.get("image")) return go("/admin/galleria", A.choose_photo);
      ins("gallery", { image_url: f.get("image"), alt: String(f.get("alt") || "").slice(0, 200), category: String(f.get("category") || "").trim().toLowerCase().slice(0, 30),
        visible: 1, sort_order: D.gallery.length + 1, width: null, height: null });
      return go("/admin/galleria", A.added);
    }
    var g = byId("gallery", f.get("id"));
    if (!g) return go("/admin/galleria");
    if (action === "delete") D.gallery = D.gallery.filter(function (x) { return x.id !== g.id; });
    else if (action === "toggle") g.visible = g.visible ? 0 : 1;
    else if (action === "save") { g.alt = String(f.get("alt") || "").slice(0, 200); g.category = String(f.get("category") || "").trim().toLowerCase().slice(0, 30); g.sort_order = int(f.get("sort_order")); }
    return go("/admin/galleria", A.saved);
  });

  route("GET", "/admin/recensioni", function () { admin(); return adminPage("admin/recensioni.html", { items: D.reviews.slice().sort(order), today: ymd(now()) }); });
  route("POST", "/admin/recensioni", function (q, f) {
    admin(); var action = f.get("action"), r = byId("reviews", f.get("id"));
    var row = function () { return { author: String(f.get("author") || "").trim().slice(0, 60), text: String(f.get("text") || "").trim().slice(0, 800),
      rating: Math.max(1, Math.min(5, int(f.get("rating"), 5))), review_date: String(f.get("review_date") || ymd(now())), is_demo: !!f.get("is_demo") }; };
    if (action === "add") { var n = row(); if (!n.author || !n.text) return go("/admin/recensioni", A.check_fields); ins("reviews", Object.assign(n, { visible: 1, sort_order: D.reviews.length + 1 })); }
    else if (r && action === "delete") D.reviews = D.reviews.filter(function (x) { return x.id !== r.id; });
    else if (r && action === "toggle") r.visible = r.visible ? 0 : 1;
    else if (r && action === "save") Object.assign(r, row());
    return go("/admin/recensioni", A.saved);
  });

  route("GET", "/admin/regole", function () { admin(); return adminPage("admin/regole.html", {}); });
  route("POST", "/admin/regole", function (q, f) {
    admin(); var s = D.settings;
    s.require_approval = f.get("require_approval") ? "1" : "0";
    s.slot_step_min = String(Math.max(5, int(f.get("slot_step_min"), 30)));
    s.min_notice_min = String(Math.max(0, Math.round(parseFloat(String(f.get("min_notice_h") || "0").replace(",", ".")) * 60) || 0));
    s.booking_horizon_days = String(Math.max(1, int(f.get("booking_horizon_days"), 30)));
    s.capacity = String(Math.max(1, int(f.get("capacity"), 1)));
    return go("/admin/regole", A.saved);
  });
  route("POST", "/admin/accesso", function (q, f) {
    admin(); var c = String(f.get("new_code") || "");
    if (c.length < 4) return go("/admin/regole", A.code_short);
    D.admin_code = c; localStorage.setItem(ADMIN_KEY, JSON.stringify({ code: c, t: Date.now() }));
    return go("/admin/regole", A.code_changed);
  });

  // ---------- Motore: indirizzi "#/...", moduli, fetch ----------
  var CUR = { path: "/" };
  function split(r) {
    var anchor = "", i = r.indexOf("#");
    if (i >= 0) { anchor = r.slice(i + 1); r = r.slice(0, i); }
    var qi = r.indexOf("?");
    return { path: qi >= 0 ? r.slice(0, qi) : r, query: qi >= 0 ? r.slice(qi + 1) : "", anchor: anchor };
  }
  function FormLike(pairs) {
    this.get = function (k) { var x = pairs.find(function (e) { return e[0] === k; }); return x ? x[1] : null; };
    this.has = function (k) { return pairs.some(function (e) { return e[0] === k; }); };
  }
  function handle(method, url, form, body) {
    load();
    var u = split(url); CUR = { path: u.path };
    var q = new URLSearchParams(u.query);
    for (var i = 0; i < R.length; i++) {
      if (R[i][0] !== method) continue;
      var m = u.path.match(R[i][1]); if (!m) continue;
      try { var res = R[i][2](q, form || new FormLike([]), m, body || {}); save(); if (res) return res; break; }
      catch (e) {
        if (e instanceof NeedLogin) return u.path.indexOf("/api/") === 0 ? json({ detail: "login" }, 401) : go("/admin/login");
        throw e;
      }
    }
    if (u.path.indexOf("/api/") === 0) return json({ detail: "not_found" }, 404);
    var st = site(); return publicPage("404.html", u.path, st.t.not_found_title, st.t.not_found_text, {}, 404);
  }
  var realFetch = window.fetch.bind(window);
  window.fetch = function (url, opts) {
    url = String(url);
    if (url.indexOf(location.origin) === 0) url = url.slice(location.origin.length);
    if (url.indexOf("/api/") !== 0) return realFetch(url, opts);
    opts = opts || {};
    var body = {}; try { body = opts.body ? JSON.parse(opts.body) : {}; } catch (e) {}
    var res = handle((opts.method || "GET").toUpperCase(), url, null, body);
    return Promise.resolve(new Response(JSON.stringify(res.json), { status: res.status, headers: { "Content-Type": "application/json" } }));
  };
  var timers = [], listeners = [];
  var origSI = window.setInterval.bind(window), origST = window.setTimeout.bind(window);
  window.setInterval = function () { var id = origSI.apply(null, arguments); timers.push(id); return id; };
  window.setTimeout = function () { var id = origST.apply(null, arguments); timers.push(id); return id; };
  function cleanup() {
    timers.forEach(function (id) { clearInterval(id); clearTimeout(id); }); timers = [];
    listeners.forEach(function (l) { l[0].removeEventListener(l[1], l[2], l[3]); }); listeners = [];
  }
  function rewrite(html) {
    return html.replace(/(=")\/site-assets\//g, "$1site-assets/").replace(/(=")\/static\//g, "$1static/")
      .replace(/(=")\/api\/images\//g, "$1images/").replace(/href="\/(?!\/)/g, 'href="#/').replace(/action="\/(?!\/|api\/)/g, 'action="#/');
  }
  function show(res, anchor) {
    if (res.redirect) { navigate(res.redirect, true); return; }
    cleanup();
    var doc = new DOMParser().parseFromString(rewrite(res.html), "text/html");
    document.title = doc.title;
    document.documentElement.lang = doc.documentElement.lang || LANG;
    Array.prototype.slice.call(document.head.querySelectorAll("[data-page]")).forEach(function (n) { n.remove(); });
    Array.prototype.forEach.call(doc.head.children, function (n) {
      if (n.tagName === "TITLE" || n.tagName === "SCRIPT") return;
      var c = document.importNode(n, true); c.setAttribute("data-page", ""); document.head.appendChild(c);
    });
    var body = document.importNode(doc.body, true);
    var scripts = Array.prototype.slice.call(body.querySelectorAll("script"));
    scripts.forEach(function (s) { if (s.type !== "application/json") s.remove(); });
    document.body.replaceWith(body);
    if (res.flash) showFlash(res.flash);
    addDemoUi();
    window.scrollTo(0, 0);
    var chain = Promise.resolve();
    scripts.filter(function (s) { return s.type !== "application/json"; }).forEach(function (old) {
      chain = chain.then(function () { return new Promise(function (done) {
        var s = document.createElement("script");
        Array.prototype.forEach.call(old.attributes, function (a) { if (a.name !== "defer") s.setAttribute(a.name, a.value); });
        if (old.src) { s.onload = s.onerror = function () { done(); }; s.src = old.getAttribute("src").replace(/\?v=.*$/, ""); document.body.appendChild(s); }
        else { s.textContent = old.textContent; document.body.appendChild(s); done(); }
      }); });
    });
    chain.then(function () { if (anchor) { var el = document.getElementById(anchor); if (el) el.scrollIntoView(); } });
  }
  function showFlash(text) {
    var p = document.createElement("p"); p.className = "demo-flash"; p.setAttribute("role", "status"); p.textContent = text;
    document.body.appendChild(p); origST(function () { p.remove(); }, 4000);
  }
  function current() { return location.hash.indexOf("#/") === 0 ? location.hash.slice(1) : "/"; }
  var lastRoute = null;
  function navigate(url, replace) {
    var target = "#" + url;
    if (location.hash === target) { render(); return; }
    if (replace) { history.replaceState(null, "", target); render(); } else location.hash = target;
  }
  function render() { var r = current(); lastRoute = r; var u = split(r); show(handle("GET", u.path + (u.query ? "?" + u.query : "")), u.anchor); }
  window.addEventListener("hashchange", function () {
    var h = location.hash;
    if (h.indexOf("#/") === 0) { render(); return; }
    var el = document.getElementById(h.slice(1));
    history.replaceState(null, "", "#" + (lastRoute || "/"));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  });
  // foto caricate: ridotte nel browser prima di salvarle
  function shrink(file) {
    return new Promise(function (resolve) {
      if (!file || !file.size || file.type.indexOf("image/") !== 0) return resolve("");
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () {
        var max = 1200, w = img.width, h = img.height, k = Math.min(1, max / Math.max(w, h));
        var c = document.createElement("canvas"); c.width = Math.round(w * k); c.height = Math.round(h * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        resolve(c.toDataURL("image/jpeg", 0.78));
      };
      img.onerror = function () { resolve(""); };
      img.src = url;
    });
  }
  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (e.defaultPrevented || (form.getAttribute("method") || "").toLowerCase() === "dialog") return;
    e.preventDefault();
    var action = (form.getAttribute("action") || "").replace(/^#/, "");
    var entries = []; new FormData(form, e.submitter).forEach(function (v, k) { entries.push([k, v]); });
    Promise.all(entries.map(function (x) { return typeof x[1] === "string" ? x : shrink(x[1]).then(function (d) { return [x[0], d]; }); })).then(function (pairs) {
      if ((form.getAttribute("method") || "get").toLowerCase() === "get") {
        navigate((action || split(lastRoute || "/").path) + "?" + new URLSearchParams(pairs).toString()); return;
      }
      var res = handle("POST", action, new FormLike(pairs));
      if (res.redirect) navigate(res.redirect); else show(res);
    });
  });
  HTMLFormElement.prototype.submit = function () { this.requestSubmit(); };

  // ---------- Pulsante "Demo" ----------
  function addDemoUi() {
    var b = document.createElement("button");
    b.type = "button"; b.className = "demo-fab"; b.textContent = "Demo";
    b.addEventListener("click", function () {
      var d = document.createElement("dialog"); d.className = "demo-guide";
      d.innerHTML = '<form method="dialog"><h2>' + A.guide_title + "</h2><p>" + A.guide_text + "</p><ul>" +
        '<li><a href="#/">' + A.guide_site + '</a></li><li><a href="#/admin">' + A.guide_admin + "</a> · " + A.code_label + ": <b>" + D.admin_code + "</b></li></ul>" +
        '<p class="demo-actions"><button type="button" class="demo-reset">' + A.reset + '</button><button value="close">' + A.close + "</button></p></form>";
      document.body.appendChild(d);
      d.querySelector(".demo-reset").addEventListener("click", function () {
        if (!confirm(A.reset_confirm)) return;
        localStorage.removeItem(KEY); localStorage.removeItem(ADMIN_KEY); d.close(); navigate("/");
      });
      d.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { d.close(); }); });
      d.addEventListener("close", function () { d.remove(); });
      d.showModal();
    });
    document.body.appendChild(b);
  }

  load();
  var origDocAdd = document.addEventListener.bind(document), origWinAdd = window.addEventListener.bind(window);
  document.addEventListener = function (t, fn, o) { listeners.push([document, t, fn, o]); return origDocAdd(t, fn, o); };
  window.addEventListener = function (t, fn, o) { listeners.push([window, t, fn, o]); return origWinAdd(t, fn, o); };
  render();
})();
