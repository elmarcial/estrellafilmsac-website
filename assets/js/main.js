/* Estrella Films AC — interactions: header, mobile menu, gallery layout + filters, lightbox, form, reveal */
(function () {
  "use strict";
  var i18n = window.EFACi18n;
  var T = function (k) { return i18n ? i18n.t(k) : k; };

  /* ---------- Header scroll state ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() { if (header) header.classList.toggle("is-scrolled", window.scrollY > 24); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile drawer ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var drawer = document.getElementById("drawer");
  function setMenu(open) {
    if (!toggle || !drawer) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", T(open ? "nav.close" : "nav.menu"));
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.classList.toggle("menu-open", open);
    if (open) { var first = drawer.querySelector("a"); if (first) first.focus({ preventScroll: true }); }
  }
  if (toggle && drawer) {
    toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
    drawer.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && drawer.classList.contains("is-open")) { setMenu(false); toggle.focus(); } });
    window.addEventListener("resize", function () { if (window.innerWidth > 1080 && drawer.classList.contains("is-open")) setMenu(false); });
  }

  /* ---------- Gallery justified rows ---------- */
  var galleries = Array.prototype.slice.call(document.querySelectorAll("[data-gallery]"));
  function targetRowHeight(w) {
    if (w < 520) return 190;
    if (w < 860) return 240;
    if (w < 1200) return 290;
    return 330;
  }
  function layoutGallery(g) {
    var w = g.clientWidth;
    if (!w) return;
    var items = Array.prototype.slice.call(g.querySelectorAll(".g-item")).filter(function (it) { return !it.classList.contains("is-hidden"); });
    var gap = parseFloat(getComputedStyle(g).columnGap || getComputedStyle(g).gap) || 12;
    var target = targetRowHeight(w);
    var rows = [], row = [], sum = 0;
    items.forEach(function (it) {
      var ar = parseFloat(it.getAttribute("data-ar")) || 1.5;
      it.style.setProperty("--ar", ar.toFixed(4));
      row.push({ el: it, ar: ar }); sum += ar;
      if (sum * target + gap * (row.length - 1) >= w) { rows.push({ items: row, sum: sum }); row = []; sum = 0; }
    });
    if (row.length) rows.push({ items: row, sum: sum, last: true });
    rows.forEach(function (r) {
      var avail = w - gap * (r.items.length - 1) - 1;
      var h = avail / r.sum;
      // Last row: don't stretch small remainders too far
      if (r.last && h > target * 1.25) h = target;
      if (h > target * 1.6) h = target * 1.6;
      r.items.forEach(function (x) { x.el.style.setProperty("--row-h", Math.floor(h) + "px"); });
    });
  }
  function layoutAll() { galleries.forEach(layoutGallery); }
  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(layoutAll, 80); });
  window.addEventListener("load", layoutAll);

  /* ---------- Filters ---------- */
  document.querySelectorAll("[data-filters]").forEach(function (bar) {
    var targetSel = bar.getAttribute("data-filters");
    var gallery = document.querySelector(targetSel);
    if (!gallery) return;
    bar.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-btn");
      if (!btn) return;
      var f = btn.getAttribute("data-filter");
      bar.querySelectorAll(".filter-btn").forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      gallery.querySelectorAll(".g-item").forEach(function (it) {
        var show = f === "all" || it.getAttribute("data-cat") === f;
        it.classList.toggle("is-hidden", !show);
      });
      layoutGallery(gallery);
    });
  });

  // Deep link ?filter= or #filter- from experience cards
  (function () {
    var params = new URLSearchParams(location.search);
    var f = params.get("filter");
    if (!f) return;
    var btn = document.querySelector('.filter-btn[data-filter="' + f.replace(/[^a-z]/g, "") + '"]');
    if (btn) { btn.click(); var sec = document.getElementById("gallery"); if (sec) setTimeout(function () { sec.scrollIntoView(); }, 50); }
  })();

  /* ---------- Lightbox ---------- */
  var lb = document.getElementById("lightbox");
  if (lb) {
    var lbImg = lb.querySelector(".lb-stage img");
    var lbCap = lb.querySelector(".lb-caption");
    var lbCount = lb.querySelector(".lb-counter");
    var list = [], idx = 0, lastFocus = null, touchX = null;

    function captionFor(item) {
      var img = item.querySelector("img");
      return img ? img.getAttribute("alt") || "" : "";
    }
    function show(i) {
      if (!list.length) return;
      idx = (i + list.length) % list.length;
      var item = list[idx];
      var src = item.getAttribute("data-full") || item.querySelector("img").src;
      lbImg.classList.add("is-loading");
      var pre = new Image();
      pre.onload = function () { lbImg.src = src; lbImg.classList.remove("is-loading"); };
      pre.src = src;
      lbImg.alt = captionFor(item);
      lbCap.textContent = captionFor(item);
      lbCount.textContent = (idx + 1) + " / " + list.length;
      // preload neighbors
      [idx + 1, idx - 1].forEach(function (n) {
        var it = list[(n + list.length) % list.length];
        if (it) { var p = new Image(); p.src = it.getAttribute("data-full") || it.querySelector("img").src; }
      });
    }
    function open(item) {
      var g = item.closest("[data-gallery]");
      list = Array.prototype.slice.call(g.querySelectorAll(".g-item")).filter(function (it) { return !it.classList.contains("is-hidden"); });
      lastFocus = item;
      lb.classList.add("is-open");
      lb.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");
      show(list.indexOf(item));
      lb.querySelector(".lb-close").focus({ preventScroll: true });
    }
    function close() {
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lightbox-open");
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    }
    document.addEventListener("click", function (e) {
      var item = e.target.closest && e.target.closest(".g-item");
      if (item) { open(item); return; }
      if (!lb.classList.contains("is-open")) return;
      if (e.target.closest(".lb-close")) close();
      else if (e.target.closest(".lb-prev")) show(idx - 1);
      else if (e.target.closest(".lb-next")) show(idx + 1);
      else if (e.target.classList.contains("lb-stage") || e.target.classList.contains("lightbox")) close();
    });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(idx - 1);
      else if (e.key === "ArrowRight") show(idx + 1);
      else if (e.key === "Tab") {
        // simple focus trap
        var f = lb.querySelectorAll("button");
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    lb.addEventListener("touchstart", function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) show(dx < 0 ? idx + 1 : idx - 1);
      touchX = null;
    }, { passive: true });
    document.addEventListener("languagechange:efac", function () {
      if (lb.classList.contains("is-open") && list[idx]) { lbImg.alt = captionFor(list[idx]); lbCap.textContent = captionFor(list[idx]); }
    });
  }

  /* ---------- Inquiry form (client-side only for now) ---------- */
  var form = document.getElementById("inquiry-form");
  if (form) {
    var status = form.querySelector(".form-status");
    function setErr(field, bad) { field.closest(".field").classList.toggle("has-error", bad); field.setAttribute("aria-invalid", bad ? "true" : "false"); }
    function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }
    function validate() {
      var ok = true, firstBad = null;
      var name = form.elements.name, email = form.elements.email, type = form.elements.event_type;
      var checks = [[name, name.value.trim().length > 1], [email, validEmail(email.value.trim())], [type, !!type.value]];
      checks.forEach(function (c) { setErr(c[0], !c[1]); if (!c[1]) { ok = false; if (!firstBad) firstBad = c[0]; } });
      if (firstBad) firstBad.focus();
      return ok;
    }
    form.addEventListener("input", function (e) {
      var f = e.target.closest(".field");
      if (f && f.classList.contains("has-error")) { f.classList.remove("has-error"); e.target.setAttribute("aria-invalid", "false"); }
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.elements.company && form.elements.company.value) return; // honeypot
      if (!validate()) { status.classList.remove("is-visible"); return; }
      var typeField = form.elements.event_type;
      var typeLabel = typeField.options[typeField.selectedIndex] ? typeField.options[typeField.selectedIndex].text : typeField.value;
      var lines = [
        "Name: " + form.elements.name.value.trim(),
        "Email: " + form.elements.email.value.trim(),
        "Phone / WhatsApp: " + (form.elements.phone.value.trim() || "—"),
        "Event type: " + typeLabel,
        "Event date: " + (form.elements.event_date.value || "—"),
        "Location: " + (form.elements.location.value.trim() || "—"),
        "Vision / Notes: " + (form.elements.notes.value.trim() || "—")
      ];
      var mailto = "mailto:estrellatv6@gmail.com?subject=" + encodeURIComponent("Inquiry from " + form.elements.name.value.trim()) + "&body=" + encodeURIComponent(lines.join("\n"));
      status.textContent = T("form.success");
      status.classList.add("is-visible");
      status.focus({ preventScroll: true });
      window.location.href = mailto;
    });
    document.addEventListener("languagechange:efac", function () {
      if (status.classList.contains("is-visible")) status.textContent = T("form.success");
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  layoutAll();
})();
