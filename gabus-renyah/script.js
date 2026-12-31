(function () {
  "use strict";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  var cursorOK = function () { return finePointer.matches && !reduceMotion.matches; };

  /* 5. Sticky header: shrinks and gains background on scroll */
  var header = document.getElementById("header");
  var toTop = document.getElementById("to-top");
  var ticking = false;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    header.classList.toggle("is-scrolled", y > 16);
    var show = y > 600;
    if (show && toTop.hidden) { toTop.hidden = false; requestAnimationFrame(function () { toTop.classList.add("is-visible"); }); }
    else if (!show && !toTop.hidden) {
      toTop.classList.remove("is-visible");
      if (reduceMotion.matches) toTop.hidden = true;
      else setTimeout(function () { if ((window.scrollY || 0) <= 600) toTop.hidden = true; }, 260);
    }
    ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* 10. Back to top */
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
    var brand = document.querySelector(".brand");
    if (brand) brand.focus({ preventScroll: true });
  });

  /* 4. Scroll reveal */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el, i) {
      var sibs = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.setProperty("--d", Math.min(sibs, 4) * 0.07 + "s");
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* 7. Dropdown menu (click, keyboard, Escape, outside click) */
  var ddWrap = document.querySelector(".has-dropdown");
  var ddBtn = document.getElementById("produk-toggle");
  var ddMenu = document.getElementById("submenu-produk");
  function setDropdown(open) {
    ddWrap.classList.toggle("open", open);
    ddBtn.setAttribute("aria-expanded", String(open));
  }
  ddBtn.addEventListener("click", function () { setDropdown(ddBtn.getAttribute("aria-expanded") !== "true"); });
  ddBtn.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); setDropdown(true); var f = ddMenu.querySelector("a"); if (f) f.focus(); }
  });
  ddMenu.addEventListener("keydown", function (e) {
    var links = Array.prototype.slice.call(ddMenu.querySelectorAll("a"));
    var i = links.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); links[(i + 1) % links.length].focus(); }
    if (e.key === "ArrowUp") { e.preventDefault(); links[(i - 1 + links.length) % links.length].focus(); }
  });
  ddMenu.addEventListener("click", function (e) { if (e.target.closest("a")) setDropdown(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && ddBtn.getAttribute("aria-expanded") === "true") { setDropdown(false); ddBtn.focus(); }
  });
  document.addEventListener("click", function (e) { if (!ddWrap.contains(e.target)) setDropdown(false); });
  ddWrap.addEventListener("focusout", function (e) { if (!ddWrap.contains(e.relatedTarget)) setDropdown(false); });

  /* Mobile menu */
  var mBtn = document.getElementById("menu-toggle");
  var mMenu = document.getElementById("menu-mobile");
  function setMobile(open) {
    mBtn.setAttribute("aria-expanded", String(open));
    mMenu.hidden = !open;
    mBtn.querySelector(".menu-label").textContent = open ? "Tutup" : "Menu";
  }
  mBtn.addEventListener("click", function () { setMobile(mBtn.getAttribute("aria-expanded") !== "true"); });
  mMenu.addEventListener("click", function (e) { if (e.target.closest("a")) setMobile(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && mBtn.getAttribute("aria-expanded") === "true") { setMobile(false); mBtn.focus(); }
  });
  window.matchMedia("(min-width: 901px)").addEventListener("change", function (e) { if (e.matches) setMobile(false); });

  /* 9. Smooth scroll for in-page anchors (respects reduced motion) */
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute("href").slice(1);
    var target = id ? document.getElementById(id) : null;
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
    if (history.replaceState) history.replaceState(null, "", "#" + id);
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  });

  /* Demo order buttons: show note, never send anything */
  var toast = document.getElementById("toast");
  var toastTimer;
  function showToast() {
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 3200);
  }
  document.querySelectorAll("[data-demo-order]").forEach(function (el) {
    el.addEventListener("click", function () { setTimeout(showToast, 350); });
  });
  var form = document.getElementById("order-form");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("form-note").textContent = "Demo – tombol pesan tidak aktif";
    showToast();
  });

  /* 1, 2, 3, 8: cursor-following effects, mouse only, not with reduced motion */
  var magnetics = document.querySelectorAll(".magnetic");
  var tilts = document.querySelectorAll("[data-tilt]");
  var spots = document.querySelectorAll(".spotlight");
  var dot = document.querySelector(".cursor-dot");
  var ring = document.querySelector(".cursor-ring");
  var active = false;
  var mouse = { x: -100, y: -100 };
  var ringPos = { x: -100, y: -100 };
  var rafId = null;

  function ringLoop() {
    ringPos.x += (mouse.x - ringPos.x) * 0.18;
    ringPos.y += (mouse.y - ringPos.y) * 0.18;
    ring.style.transform = "translate3d(" + ringPos.x + "px," + ringPos.y + "px,0)";
    rafId = requestAnimationFrame(ringLoop);
  }

  function onPointerMove(e) {
    mouse.x = e.clientX; mouse.y = e.clientY;
    dot.style.transform = "translate3d(" + mouse.x + "px," + mouse.y + "px,0)";
    if (!document.body.classList.contains("cursor-on")) {
      ringPos.x = mouse.x; ringPos.y = mouse.y;
      document.body.classList.add("cursor-on");
    }
    var t = e.target;
    document.body.classList.toggle("cursor-hover", !!(t.closest && t.closest("a,button,summary,label,select")));
  }

  function bindMagnetic(btn) {
    btn.addEventListener("pointermove", function (e) {
      if (!cursorOK()) return;
      var r = btn.getBoundingClientRect();
      var dx = e.clientX - (r.left + r.width / 2);
      var dy = e.clientY - (r.top + r.height / 2);
      btn.style.transform = "translate(" + dx * 0.28 + "px," + dy * 0.38 + "px)";
      var inner = btn.querySelector(".magnetic-inner");
      if (inner) inner.style.transform = "translate(" + dx * 0.12 + "px," + dy * 0.16 + "px)";
    });
    btn.addEventListener("pointerleave", function () {
      btn.style.transform = "";
      var inner = btn.querySelector(".magnetic-inner");
      if (inner) inner.style.transform = "";
    });
  }
  magnetics.forEach(bindMagnetic);

  tilts.forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      if (!cursorOK()) return;
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width;
      var py = (e.clientY - r.top) / r.height;
      var rx = (0.5 - py) * 10;
      var ry = (px - 0.5) * 12;
      card.classList.add("is-tilting");
      card.style.transform = "perspective(900px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
    });
    card.addEventListener("pointerleave", function () {
      card.classList.remove("is-tilting");
      card.style.transform = "";
    });
  });

  spots.forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      if (!cursorOK()) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
      card.classList.add("is-lit");
    });
  });

  function enableCursor() {
    if (active) return;
    active = true;
    document.body.classList.add("has-cursor");
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerdown", function () { document.body.classList.add("cursor-down"); });
    document.addEventListener("pointerup", function () { document.body.classList.remove("cursor-down"); });
    document.documentElement.addEventListener("mouseleave", function () { document.body.classList.remove("cursor-on"); });
    rafId = requestAnimationFrame(ringLoop);
  }
  function disableCursor() {
    if (!active) return;
    active = false;
    document.body.classList.remove("has-cursor", "cursor-on", "cursor-hover");
    window.removeEventListener("pointermove", onPointerMove);
    if (rafId) cancelAnimationFrame(rafId);
    magnetics.forEach(function (b) { b.style.transform = ""; });
    tilts.forEach(function (c) { c.style.transform = ""; c.classList.remove("is-tilting"); });
  }
  function sync() { if (cursorOK()) enableCursor(); else disableCursor(); }
  finePointer.addEventListener("change", sync);
  reduceMotion.addEventListener("change", sync);
  sync();
})();
