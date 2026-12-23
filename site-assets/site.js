// PrenotaBase website: menu, gallery lightbox, map on request, information form.
// Everything works without this file; it only improves the experience.
(function () {
  "use strict";

  // Mobile menu
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  }

  // Gallery lightbox (native <dialog>)
  var links = document.querySelectorAll(".lightbox-link");
  if (links.length && window.HTMLDialogElement) {
    var dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.innerHTML = '<button type="button" aria-label="Close">×</button><img alt=""><p></p>';
    document.body.appendChild(dialog);
    var img = dialog.querySelector("img");
    var caption = dialog.querySelector("p");
    dialog.querySelector("button").addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    links.forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        img.src = a.getAttribute("href");
        img.alt = a.dataset.alt || "";
        caption.textContent = a.dataset.alt || "";
        dialog.showModal();
      });
    });
  }

  // Portfolio filter by category (the buttons appear only with JavaScript)
  var filters = document.querySelector(".filters");
  if (filters) {
    filters.hidden = false;
    filters.addEventListener("click", function (e) {
      var chosen = e.target.closest(".filter");
      if (!chosen) return;
      filters.querySelectorAll(".filter").forEach(function (x) { x.setAttribute("aria-pressed", String(x === chosen)); });
      document.querySelectorAll(".gallery li").forEach(function (li) {
        li.hidden = !!chosen.dataset.filter && li.dataset.category !== chosen.dataset.filter;
      });
    });
  }

  // Map: the third-party iframe is created only after the visitor asks for it
  document.querySelectorAll(".map").forEach(function (box) {
    var button = box.querySelector(".map-load");
    if (!button) return;
    button.addEventListener("click", function () {
      var frame = document.createElement("iframe");
      frame.src = box.dataset.embed;
      frame.title = document.documentElement.lang === "it" ? "Mappa" : "Map";
      frame.loading = "lazy";
      frame.referrerPolicy = "no-referrer";
      box.innerHTML = "";
      box.appendChild(frame);
    });
  });

  // Information form: send without leaving the page (falls back to a normal post)
  var form = document.querySelector("form.inquiry");
  var status = document.querySelector(".form-status");
  if (form && status && window.fetch) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      var submit = form.querySelector("button[type=submit]");
      submit.disabled = true;
      status.textContent = status.dataset.sending;
      fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      }).then(function (r) {
        if (r.ok) {
          status.textContent = status.dataset.sent; form.reset();
          var next = document.querySelector(".after-send");
          if (next) next.hidden = false;
        }
        else if (r.status === 429) { status.textContent = status.dataset.limited; }
        else { status.textContent = status.dataset.error; }
      }).catch(function () {
        status.textContent = status.dataset.error;
      }).finally(function () { submit.disabled = false; });
    });
  }
})();
