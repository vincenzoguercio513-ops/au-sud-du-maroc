/* Au Sud du Maroc : interactions (sans dépendance) */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- En-tête : fond au défilement + menu mobile ---------- */
  var header = document.querySelector("[data-header]");
  var toggle = document.querySelector("[data-nav-toggle]");
  function onScroll() {
    if (header) header.classList.toggle("is-solid", window.scrollY > 24);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function closeNav() {
    if (!header || !toggle) return;
    header.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.querySelector(".sr-only").textContent = "Ouvrir le menu";
    document.body.style.overflow = "";
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = !header.classList.contains("is-open");
      header.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.querySelector(".sr-only").textContent = open ? "Fermer le menu" : "Ouvrir le menu";
      document.body.style.overflow = open ? "hidden" : "";
    });
    document.querySelectorAll(".main-nav a").forEach(function (a) { a.addEventListener("click", closeNav); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeNav(); });
    window.matchMedia("(min-width: 961px)").addEventListener("change", closeNav);
  }

  /* ---------- Apparition au défilement ---------- */
  var revealEls = document.querySelectorAll(".reveal, .reveal-stagger");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Ouvert / fermé (heure de Paris) ---------- */
  function parisNow() {
    var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    var map = {}; parts.forEach(function (p) { map[p.type] = p.value; });
    var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { day: days[map.weekday], minutes: (parseInt(map.hour, 10) % 24) * 60 + parseInt(map.minute, 10) };
  }
  var now = parisNow();
  var services = [[12 * 60, 14 * 60], [19 * 60, 22 * 60]];
  var openDay = now.day !== 1;
  var isOpen = openDay && services.some(function (s) { return now.minutes >= s[0] && now.minutes < s[1]; });

  var status = document.querySelector("[data-open-status]");
  if (status) {
    var dot = status.querySelector(".dot");
    var label = status.querySelector("[data-open-label]");
    var text;
    if (isOpen) { text = "Ouvert en ce moment"; }
    else if (openDay && now.minutes < 12 * 60) { text = "Ouvre aujourd'hui à 12h"; }
    else if (openDay && now.minutes >= 14 * 60 && now.minutes < 19 * 60) { text = "Réouverture ce soir à 19h"; }
    else if (now.day === 1) { text = "Fermé le lundi, ouvert demain dès 12h"; }
    else if (now.day === 0) { text = "Fermé, réouverture mardi à 12h"; }
    else { text = "Fermé, ouvert demain dès 12h"; }
    dot.classList.add(isOpen ? "is-open" : "is-closed");
    label.textContent = text;
  }
  var row = document.querySelector('[data-hours] tr[data-day="' + now.day + '"]');
  if (row) row.classList.add("is-today");

  /* ---------- Galerie + visionneuse ---------- */
  var gallery = document.querySelector("[data-gallery]");
  var lb = document.querySelector("[data-lightbox]");
  if (gallery && lb && typeof lb.showModal === "function") {
    var items = Array.prototype.slice.call(gallery.querySelectorAll("button"));
    var lbImg = lb.querySelector("img");
    var lbCap = lb.querySelector("figcaption");
    var current = 0;
    var opener = null;
    function show(i) {
      current = (i + items.length) % items.length;
      var img = items[current].querySelector("img");
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = items[current].querySelector("figcaption").textContent;
    }
    items.forEach(function (btn, i) {
      btn.setAttribute("aria-label", "Agrandir : " + btn.querySelector("figcaption").textContent);
      btn.addEventListener("click", function () { opener = btn; show(i); lb.showModal(); });
    });
    lb.querySelector("[data-lb-close]").addEventListener("click", function () { lb.close(); });
    lb.querySelector("[data-lb-prev]").addEventListener("click", function () { show(current - 1); });
    lb.querySelector("[data-lb-next]").addEventListener("click", function () { show(current + 1); });
    lb.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener("close", function () { if (opener) opener.focus(); });
  }

  /* ---------- Carte : onglet actif selon la section visible ---------- */
  var menuNav = document.querySelector("[data-menu-nav]");
  if (menuNav && "IntersectionObserver" in window) {
    var links = Array.prototype.slice.call(menuNav.querySelectorAll("a"));
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var setActive = function (id) {
      links.forEach(function (a) {
        var on = a === byId[id];
        a.classList.toggle("is-active", on);
        if (on) {
          a.setAttribute("aria-current", "true");
          var list = menuNav.querySelector("ul");
          var target = a.offsetLeft - list.clientWidth / 2 + a.clientWidth / 2;
          list.scrollTo({ left: target, behavior: reduceMotion ? "auto" : "smooth" });
        } else {
          a.removeAttribute("aria-current");
        }
      });
    };
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: "-35% 0px -60% 0px" });
    Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---------- Google Maps : chargé seulement après consentement ---------- */
  var CONSENT_KEY = "consent-google-maps";
  var mapBox = document.querySelector("[data-map]");
  function hasMapConsent() {
    try { return localStorage.getItem(CONSENT_KEY) === "oui"; } catch (e) { return false; }
  }
  function loadMap() {
    if (!mapBox) return;
    var iframe = document.createElement("iframe");
    iframe.title = "Plan d'accès au restaurant Au Sud du Maroc";
    iframe.src = mapBox.getAttribute("data-map-src");
    iframe.loading = "lazy";
    iframe.referrerPolicy = "no-referrer-when-downgrade";
    mapBox.replaceWith(iframe);
    mapBox = null;
  }
  if (mapBox) {
    if (hasMapConsent()) loadMap();
    var accept = mapBox && mapBox.querySelector("[data-map-accept]");
    if (accept) accept.addEventListener("click", function () {
      try { localStorage.setItem(CONSENT_KEY, "oui"); } catch (e) {}
      loadMap();
    });
  }
  document.querySelectorAll("[data-map-revoke]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var had = hasMapConsent();
      try { localStorage.removeItem(CONSENT_KEY); } catch (e) {}
      if (had && document.querySelector("iframe[src*='google.com/maps']")) { window.location.reload(); return; }
      btn.textContent = had ? "Consentement Google Maps retiré" : "Aucun cookie Google Maps accepté";
    });
  });

  /* ---------- Année ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
