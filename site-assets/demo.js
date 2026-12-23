// DEMO STATICA: nessun server. Prenotazioni e richieste sono simulate nel browser
// e non vengono inviate né salvate da nessuna parte.
(function () {
  "use strict";
  var D = window.DEMO;
  var realFetch = window.fetch.bind(window);
  var booked = {};

  function pad(n) { return String(n).padStart(2, "0"); }
  function ymd(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function mins(s) { var p = s.split(":"); return p[0] * 60 + +p[1]; }
  function weekday(d) { return (d.getDay() + 6) % 7; }
  function reply(body, status) {
    return Promise.resolve(new Response(JSON.stringify(body), {
      status: status || 200, headers: { "Content-Type": "application/json" } }));
  }
  function slots(serviceId, date) {
    var p = date.split("-"), day = new Date(+p[0], +p[1] - 1, +p[2]);
    var h = D.hours[weekday(day)], duration = D.services[serviceId], out = [];
    if (!h || !duration) return out;
    var earliest = Date.now() + D.notice * 60000;
    for (var m = mins(h[0]); m + duration <= mins(h[1]); m += D.step) {
      if (new Date(+p[0], +p[1] - 1, +p[2], 0, m).getTime() >= earliest) out.push(pad(Math.floor(m / 60)) + ":" + pad(m % 60));
    }
    return out;
  }

  window.fetch = function (url, options) {
    url = String(url);
    if (url.indexOf("inquiries") >= 0) return reply({ ok: true }, 201);
    if (url.indexOf("/api/availability") === 0) {
      var q = new URLSearchParams(url.split("?")[1]);
      return reply({ date: q.get("date"), slots: slots(q.get("service_id"), q.get("date")) });
    }
    if (url === "/api/bookings") {
      var b = JSON.parse(options.body), code = "DEMO" + Math.floor(1000 + Math.random() * 9000);
      booked[code] = { code: code, service_name: D.names[b.service_id], start_at: b.date + " " + b.time,
                       status: D.approval ? "pending" : "confirmed" };
      return reply(booked[code], 201);
    }
    if (url.indexOf("/api/bookings/") === 0) {
      var parts = url.split("/"), found = booked[decodeURIComponent(parts[3])];
      if (!found) return reply({ detail: "not_found" }, 404);
      if (parts[4] === "cancel") found.status = "cancelled";
      return reply(found);
    }
    return realFetch(url, options);
  };

  // Ciò che il server calcolava a ogni visita: oggi, date minime, servizio scelto dal link
  var now = new Date(), today = weekday(now);
  document.querySelectorAll("[data-today]").forEach(function (el) { el.textContent = D.todayTexts[today]; });
  document.querySelectorAll("table.hours tbody tr").forEach(function (tr, i) { tr.classList.toggle("today", i === today); });
  document.querySelectorAll("input[name=event_date]").forEach(function (el) { el.min = ymd(now); });
  var data = document.getElementById("book-data");
  if (data) {
    var json = JSON.parse(data.textContent);
    json.info.today = ymd(now);
    data.textContent = JSON.stringify(json);
  }
  var wanted = new URLSearchParams(location.search).get("service");
  if (wanted) {
    document.querySelectorAll("input[name=service]").forEach(function (el) { if (el.value === wanted) el.checked = true; });
    var select = document.querySelector("select[name=event_type]");
    if (select) Array.prototype.forEach.call(select.options, function (o) { if (o.text === wanted) select.value = o.value; });
  }
})();
