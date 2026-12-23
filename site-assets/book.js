// PrenotaBase web booking. Uses the same public API as the Android app:
// /api/availability, POST /api/bookings (pay_now false: payment at the shop),
// GET /api/bookings/{code} and POST /api/bookings/{code}/cancel.
// States, codes and manual approval are decided by the backend, unchanged.
(function () {
  "use strict";
  var data = JSON.parse(document.getElementById("book-data").textContent);
  var t = data.t, info = data.info;
  var lang = t.lang === "it" ? "it-IT" : "en-GB";
  var root = document.getElementById("booking");
  var $ = function (sel) { return root.querySelector(sel); };

  var stepDay = $("#step-day"), stepTime = $("#step-time"), stepDetails = $("#step-details");
  var daysBox = $(".days"), timesBox = $(".times"), timeMsg = $(".step-msg");
  var summary = $(".summary"), formError = $(".form-error"), result = $("#result");
  var autoSkip = 0;
  var state = { service: null, serviceName: "", date: null, time: null };

  function api(path, options) {
    return fetch(path, options).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (body) {
        if (!r.ok) { var e = new Error(body.detail || "error"); e.status = r.status; throw e; }
        return body;
      });
    });
  }
  function ymd(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function parseYmd(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function longDate(s) {
    return parseYmd(s).toLocaleDateString(lang, { weekday: "long", day: "numeric", month: "long" });
  }
  function statusText(s) { return t["status_" + s] || s; }

  // Step 1: service
  function chooseService(input) {
    state.service = +input.value;
    state.serviceName = input.closest(".choice").querySelector("strong").textContent;
    state.date = null; state.time = null;
    stepTime.hidden = true; stepDetails.hidden = true;
    renderDays();
  }
  root.querySelectorAll("input[name=service]").forEach(function (input) {
    input.addEventListener("change", function () { chooseService(input); });
  });

  // Step 2: day strip, from today to the booking horizon, closed days disabled
  function renderDays() {
    daysBox.innerHTML = "";
    var start = parseYmd(info.today);
    var open = info.open_weekdays || [];
    var horizon = Math.min(info.booking_horizon_days || 30, 60);
    for (var i = 0; i <= horizon; i++) {
      var d = new Date(start); d.setDate(start.getDate() + i);
      var weekday = (d.getDay() + 6) % 7; // 0 = Monday, as in the backend
      var b = document.createElement("button");
      b.type = "button"; b.className = "day";
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", "false");
      b.dataset.date = ymd(d);
      b.setAttribute("aria-label", longDate(ymd(d)) + (open.indexOf(weekday) < 0 ? " — " + t.day_closed : ""));
      b.innerHTML = "<small></small><strong></strong><small></small>";
      b.children[0].textContent = d.toLocaleDateString(lang, { weekday: "short" });
      b.children[1].textContent = d.getDate();
      b.children[2].textContent = d.toLocaleDateString(lang, { month: "short" });
      if (open.indexOf(weekday) < 0) b.disabled = true;
      b.addEventListener("click", onDay);
      daysBox.appendChild(b);
    }
    stepDay.hidden = false;
    var first = daysBox.querySelector(".day:not(:disabled)");
    autoSkip = 14; // open on the first day with a free time (notice period, full days)
    if (first) first.click();
    stepDay.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function onDay(e) {
    var b = e.currentTarget;
    if (e.isTrusted) autoSkip = 0; // the visitor picked a day: show that day
    daysBox.querySelectorAll(".day").forEach(function (x) { x.setAttribute("aria-checked", String(x === b)); });
    state.date = b.dataset.date; state.time = null;
    stepDetails.hidden = true;
    loadTimes();
  }

  // Step 3: free times from the backend
  function loadTimes() {
    stepTime.hidden = false;
    timesBox.innerHTML = "";
    timeMsg.textContent = t.loading;
    var wanted = state.service + "|" + state.date;
    api("/api/availability?service_id=" + state.service + "&date=" + state.date).then(function (r) {
      if (wanted !== state.service + "|" + state.date) return; // a newer choice won
      if (!r.slots.length && autoSkip > 0) {
        var open = Array.prototype.slice.call(daysBox.querySelectorAll(".day:not(:disabled)"));
        var next = open[open.findIndex(function (d) { return d.dataset.date === state.date; }) + 1];
        if (next) { autoSkip--; next.click(); autoSkip = Math.max(autoSkip, 0); return; }
      }
      autoSkip = 0;
      timeMsg.textContent = r.slots.length ? "" : t.no_times;
      r.slots.forEach(function (slot) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "time"; b.textContent = slot;
        b.setAttribute("aria-pressed", "false");
        b.addEventListener("click", function () {
          timesBox.querySelectorAll(".time").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
          state.time = slot;
          showDetails();
        });
        timesBox.appendChild(b);
      });
    }).catch(function () { timeMsg.textContent = t.err_generic; });
  }

  // Step 4: customer details, no account
  function showDetails() {
    summary.textContent = state.serviceName + " · " + longDate(state.date) + " · " + state.time;
    formError.textContent = "";
    stepDetails.hidden = false;
    stepDetails.querySelector("input[name=customer_name]").focus({ preventScroll: true });
    stepDetails.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  stepDetails.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = new FormData(stepDetails);
    var body = {
      service_id: state.service, date: state.date, time: state.time,
      customer_name: (f.get("customer_name") || "").trim(),
      customer_phone: (f.get("customer_phone") || "").trim(),
      customer_email: (f.get("customer_email") || "").trim(),
      notes: (f.get("notes") || "").trim(),
      pay_now: false
    };
    var submit = stepDetails.querySelector("button[type=submit]");
    submit.disabled = true; formError.textContent = "";
    api("/api/bookings", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
    }).then(function (b) {
      showResult(b);
    }).catch(function (err) {
      if (err.status === 409) { formError.textContent = t.err_slot_taken; loadTimes(); stepDetails.hidden = true; }
      else formError.textContent = t.err_generic;
    }).finally(function () { submit.disabled = false; });
  });

  function showResult(b) {
    var pending = b.status === "pending";
    result.querySelector(".result-title").textContent = pending ? t.booking_pending_title : t.booking_confirmed_title;
    result.querySelector(".result-text").textContent =
      b.service_name + " · " + longDate(b.start_at.slice(0, 10)) + " · " + b.start_at.slice(11, 16) +
      (pending ? " — " + t.booking_pending_text : "");
    result.querySelector(".code").textContent = b.code;
    [$("#step-service"), stepDay, stepTime, stepDetails].forEach(function (x) { x.hidden = true; });
    result.hidden = false;
    result.focus();
  }

  // Find / cancel with the booking code
  var manageForm = $(".manage-form"), manageBox = $(".manage-result");
  function renderBooking(b) {
    manageBox.innerHTML = "";
    var card = document.createElement("div"); card.className = "card";
    var p1 = document.createElement("p"); p1.innerHTML = "<strong></strong>";
    p1.firstChild.textContent = b.service_name;
    var p2 = document.createElement("p");
    p2.textContent = longDate(b.start_at.slice(0, 10)) + " · " + b.start_at.slice(11, 16);
    var p3 = document.createElement("p"); p3.textContent = statusText(b.status);
    card.append(p1, p2, p3);
    var future = new Date(b.start_at.replace(" ", "T")) > new Date();
    if ((b.status === "pending" || b.status === "confirmed") && future) {
      var c = document.createElement("button");
      c.type = "button"; c.className = "btn btn-ghost"; c.textContent = t.cancel_booking;
      c.addEventListener("click", function () {
        if (!window.confirm(t.cancel_confirm)) return;
        api("/api/bookings/" + encodeURIComponent(b.code) + "/cancel", { method: "POST" })
          .then(function (nb) { renderBooking(nb); manageBox.insertAdjacentHTML("afterbegin", "<p></p>"); manageBox.firstChild.textContent = t.cancelled; })
          .catch(function () { manageBox.insertAdjacentText("beforeend", t.err_generic); });
      });
      card.appendChild(c);
    }
    manageBox.appendChild(card);
  }
  manageForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var code = new FormData(manageForm).get("code").trim().toUpperCase();
    manageBox.textContent = t.loading;
    api("/api/bookings/" + encodeURIComponent(code)).then(renderBooking).catch(function (err) {
      manageBox.textContent = err.status === 404 ? t.manage_not_found : t.err_generic;
    });
  });

  // Service chosen from a link such as /book?service=3
  var pre = root.querySelector("input[name=service]:checked");
  if (pre) chooseService(pre);
})();
