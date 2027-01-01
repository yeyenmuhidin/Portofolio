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

  /* 11. Carousel kartu 3D: posisi kontinu + pegas, geser dengan momentum */
  (function () {
    var root = document.getElementById("menu-3d");
    if (!root) return;
    var stage = document.getElementById("m3-stage");
    var allCards = Array.prototype.slice.call(root.querySelectorAll(".m3-card"));
    var chips = Array.prototype.slice.call(root.querySelectorAll(".m3-chip"));
    var dotsWrap = document.getElementById("m3-dots");
    var prevBtn = document.getElementById("m3-prev");
    var nextBtn = document.getElementById("m3-next");
    var detail = document.getElementById("m3-detail");
    var elName = document.getElementById("m3-name");
    var elDesc = document.getElementById("m3-desc");
    var elPrice = document.getElementById("m3-price");
    var elWeight = document.getElementById("m3-weight");
    var elCount = document.getElementById("m3-count");
    var elOrder = document.getElementById("m3-order-label");

    var cards = allCards.slice();
    var pos = 0, vel = 0, target = 0;
    var raf = 0, lastT = 0, animating = false;
    var dragging = false, moved = false, pointerId = null;
    var startX = 0, startY = 0, startPos = 0, axis = null;
    var samples = [];
    var spacing = 200, cardW = 240, stageW = 320;
    var activeIdx = -1, interacted = false;
    var K = 170, C = 24;

    function measure() {
      // Cache sizes; animation frames only write transform and opacity.
      var rect = stage.getBoundingClientRect();
      var cs = getComputedStyle(allCards[0]);
      stageW = rect.width || stage.clientWidth;
      cardW = parseFloat(cs.width) || 240;
      var cardH = parseFloat(cs.height) || 280;
      var left = stageW / 2 - cardW / 2;
      var top = rect.height / 2 - cardH / 2;
      spacing = cardW * 0.78;
      allCards.forEach(function (c) {
        c.style.left = left.toFixed(3) + "px";
        c.style.top = top.toFixed(3) + "px";
      });
    }
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function last() { return cards.length - 1; }

    function render() {
      var flat = reduceMotion.matches;
      var n = cards.length;
      for (var i = 0; i < n; i++) {
        var o = i - pos;
        var a = Math.abs(o);
        var card = cards[i];
        if (a > 2.6) {
          if (card.style.visibility !== "hidden") { card.style.visibility = "hidden"; card.style.opacity = "0"; }
          continue;
        }
        card.style.visibility = "";
        var x, t;
        if (flat) {
          x = o * Math.min(cardW + 16, (stageW + cardW) / 2);
          t = "translate3d(" + x.toFixed(2) + "px,0,0)";
          card.style.opacity = a < 0.5 ? "1" : "0";
        } else {
          var c = clamp(o, -1.4, 1.4);
          x = Math.sign(o) * cardW * (0.78 * Math.min(a, 1) + 0.58 * Math.max(0, Math.min(a, 2) - 1) + 0.5 * Math.max(0, a - 2));
          var rot = -c * 34;
          var sc = 1 - 0.2 * Math.min(a, 1) - 0.12 * Math.max(0, Math.min(a, 2) - 1);
          var z = -70 * Math.min(a, 2);
          t = "translate3d(" + x.toFixed(2) + "px,0," + z.toFixed(1) + "px) rotateY(" + rot.toFixed(2) + "deg) scale(" + sc.toFixed(4) + ")";
          var op = a <= 1 ? 1 - 0.12 * a : a <= 2 ? 0.88 - 0.5 * (a - 1) : Math.max(0, 0.38 - 0.63 * (a - 2));
          card.style.opacity = op.toFixed(3);
        }
        card.style.transform = t;
        card.style.zIndex = String(100 - Math.round(a * 10));
      }
    }

    function setActive(i, announce) {
      if (i === activeIdx) return;
      var changed = activeIdx !== -1;
      activeIdx = i;
      var card = cards[i];
      if (!card) return;
      cards.forEach(function (c, k) {
        c.classList.toggle("is-active", k === i);
        c.classList.toggle("is-side", k !== i);
        c.setAttribute("aria-hidden", k === i ? "false" : "false");
        c.setAttribute("aria-label", (k + 1) + " dari " + cards.length + ": " + c.dataset.name);
      });
      elName.textContent = card.dataset.name;
      elDesc.textContent = card.dataset.desc;
      elPrice.textContent = card.dataset.price;
      elWeight.textContent = card.dataset.weight;
      elCount.textContent = (i + 1) + " / " + cards.length;
      elOrder.textContent = "Pesan " + card.dataset.name + " · " + card.dataset.price;
      var dots = dotsWrap.children;
      for (var d = 0; d < dots.length; d++) dots[d].setAttribute("aria-current", d === i ? "true" : "false");
      prevBtn.disabled = i === 0;
      nextBtn.disabled = i === last();
      if (changed && announce !== false) {
        detail.classList.remove("is-swap");
        void detail.offsetWidth;
        if (!reduceMotion.matches) detail.classList.add("is-swap");
        if (interacted && navigator.vibrate) { try { navigator.vibrate(10); } catch (e) {} }
      }
    }

    function frame(now) {
      var dt = Math.min(0.034, (now - lastT) / 1000 || 0.016);
      lastT = now;
      // semi-implicit Euler spring
      var steps = 2, h = dt / steps;
      for (var s = 0; s < steps; s++) {
        var acc = -K * (pos - target) - C * vel;
        vel += acc * h;
        pos += vel * h;
      }
      render();
      var near = Math.round(clamp(pos, 0, last()));
      if (near !== activeIdx && Math.abs(pos - near) < 0.5) setActive(near);
      if (Math.abs(pos - target) < 0.0015 && Math.abs(vel) < 0.02) {
        pos = target; vel = 0; render(); setActive(target); animating = false; raf = 0; return;
      }
      raf = requestAnimationFrame(frame);
    }
    function springTo(t, v0) {
      target = clamp(Math.round(t), 0, last());
      if (typeof v0 === "number") vel = v0;
      if (reduceMotion.matches) { pos = target; vel = 0; render(); setActive(target); return; }
      if (!animating) { animating = true; lastT = performance.now(); raf = requestAnimationFrame(frame); }
    }
    function stopSpring() { if (raf) cancelAnimationFrame(raf); raf = 0; animating = false; }

    function goTo(i, user) {
      if (user) interacted = true;
      springTo(i);
    }

    /* Drag */
    stage.addEventListener("pointerdown", function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      interacted = true;
      pointerId = e.pointerId;
      dragging = true; moved = false; axis = null;
      startX = e.clientX; startY = e.clientY;
      stopSpring();
      startPos = pos; vel = 0;
      samples = [{ x: e.clientX, t: e.timeStamp }];
    });
    stage.addEventListener("pointermove", function (e) {
      if (!dragging || e.pointerId !== pointerId) return;
      var dx = e.clientX - startX, dy = e.clientY - startY;
      if (!axis) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        if (axis === "x") { try { stage.setPointerCapture(pointerId); } catch (err) {} stage.classList.add("is-dragging"); }
      }
      if (axis !== "x") return;
      moved = true;
      var p = startPos - dx / spacing;
      if (p < 0) p = p * 0.35;
      else if (p > last()) p = last() + (p - last()) * 0.35;
      pos = p;
      samples.push({ x: e.clientX, t: e.timeStamp });
      if (samples.length > 6) samples.shift();
      render();
      var near = Math.round(clamp(pos, 0, last()));
      if (near !== activeIdx) setActive(near);
    });
    function endDrag(e, cancelled) {
      if (!dragging || (e && e.pointerId !== pointerId)) return;
      dragging = false;
      stage.classList.remove("is-dragging");
      if (axis === "x" && moved) {
        var v = 0;
        if (!cancelled && samples.length > 1) {
          var a = samples[0], b = samples[samples.length - 1];
          var dt = (b.t - a.t) / 1000;
          if (dt > 0.005 && (e.timeStamp - b.t) < 90) v = -((b.x - a.x) / dt) / spacing; // cards per second
        }
        v = clamp(v, -12, 12);
        var projected = pos + v * 0.22;
        var t = Math.round(projected);
        // a deliberate flick moves at least one card
        var from = Math.round(clamp(startPos, 0, last()));
        if (Math.abs(v) > 0.9 && t === from) t = from + (v > 0 ? 1 : -1);
        // limit a single fling to at most 3 cards
        t = clamp(t, from - 3, from + 3);
        springTo(t, v);
      } else if (axis !== "x" && !moved && !cancelled) {
        // tap: side card goes to that card
        // 3D-transformed cards are unreliable with elementFromPoint, so hit-test by rectangles:
        // the active card wins if the tap is on it, otherwise the nearest side card under the tap.
        var idx = -1, bestD = Infinity;
        var act = cards[Math.round(clamp(pos, 0, last()))];
        var ar = act ? act.getBoundingClientRect() : null;
        var onActive = ar && e.clientX >= ar.left && e.clientX <= ar.right && e.clientY >= ar.top && e.clientY <= ar.bottom;
        if (!onActive) cards.forEach(function (c, k) {
          if (c.style.visibility === "hidden") return;
          var r = c.getBoundingClientRect();
          if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
            var d = Math.abs(e.clientX - (r.left + r.width / 2));
            if (d < bestD) { bestD = d; idx = k; }
          }
        });
        if (idx > -1 && idx !== Math.round(pos)) springTo(idx);
        else springTo(Math.round(pos));
      } else {
        springTo(Math.round(clamp(pos, 0, last())));
      }
      axis = null; pointerId = null;
    }
    stage.addEventListener("pointerup", function (e) { endDrag(e, false); });
    stage.addEventListener("pointercancel", function (e) { endDrag(e, true); });
    stage.addEventListener("dragstart", function (e) { e.preventDefault(); });

    prevBtn.addEventListener("click", function () { goTo(Math.round(clamp(target, 0, last())) - 1, true); });
    nextBtn.addEventListener("click", function () { goTo(Math.round(clamp(target, 0, last())) + 1, true); });
    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(target - 1, true); }
      else if (e.key === "ArrowRight") { e.preventDefault(); goTo(target + 1, true); }
      else if (e.key === "Home") { e.preventDefault(); goTo(0, true); }
      else if (e.key === "End") { e.preventDefault(); goTo(last(), true); }
    });

    function buildDots() {
      dotsWrap.replaceChildren();
      cards.forEach(function (c, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "m3-dot";
        b.setAttribute("aria-label", "Tampilkan " + c.dataset.name);
        b.setAttribute("aria-current", i === activeIdx ? "true" : "false");
        b.addEventListener("click", function () { goTo(i, true); });
        dotsWrap.appendChild(b);
      });
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        interacted = true;
        var f = chip.dataset.filter;
        chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
        stopSpring();
        cards = allCards.filter(function (c) { return f === "semua" || c.dataset.cat === f; });
        allCards.forEach(function (c) {
          var on = cards.indexOf(c) > -1;
          c.hidden = !on;
          if (!on) { c.style.visibility = "hidden"; c.style.opacity = "0"; }
        });
        pos = 0; target = 0; vel = 0; activeIdx = -1;
        buildDots();
        render();
        setActive(0);
      });
    });

    var resizeRaf = 0;
    function queueMeasure() {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(function () { resizeRaf = 0; measure(); render(); });
    }
    if ("ResizeObserver" in window) {
      new ResizeObserver(queueMeasure).observe(stage);
    } else {
      window.addEventListener("resize", queueMeasure, { passive: true });
    }
    reduceMotion.addEventListener("change", function () { render(); });

    document.documentElement.classList.add("m3-on");
    measure();
    buildDots();
    render();
    setActive(0);
    // images may change card width after load
    window.addEventListener("load", function () { measure(); render(); });
  })();
})();
