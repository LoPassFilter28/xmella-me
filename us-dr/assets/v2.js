/* V2 motion layer - unified, non-blocking, tiered.
   - Progress hairline hides automatically when Animate UI ScrollProgress
     sets body.has-animate-progress (avoids duplicate progress bars).
   - Directory entries (.entry), portrait cast (.v2-cast), guide sections
     (.g-sec, .g-quote), and state cards (.scard) stay immediately visible
     at full opacity so filtering, deep-linking, and scrolling can never
     leave content hidden.
   - Compact decorative reveals use generous rootMargin + immediate
     viewport check + hashchange & timeout safety net so no element can
     ever remain stuck at opacity: 0.
   - Moments horizontal story rails (.v2-rail) gain Prev/Next buttons. */
(function () {
  var mq = window.matchMedia;
  var reduced = mq && mq("(prefers-reduced-motion: reduce)").matches;
  var saveData = !!(navigator.connection && navigator.connection.saveData);

  /* Moments horizontal rail Prev/Next controls (helpful even in reduced motion) */
  document.querySelectorAll(".v2-rail").forEach(function (rail) {
    if (rail.previousElementSibling && rail.previousElementSibling.classList.contains("rail-nav")) return;
    var nav = document.createElement("div");
    nav.className = "rail-nav";
    var prev = document.createElement("button");
    prev.type = "button";
    prev.className = "rail-btn rail-prev";
    prev.setAttribute("aria-label", "Scroll left");
    prev.innerHTML = '<span aria-hidden="true">&#8592;</span>';
    var next = document.createElement("button");
    next.type = "button";
    next.className = "rail-btn rail-next";
    next.setAttribute("aria-label", "Scroll right");
    next.innerHTML = '<span aria-hidden="true">&#8594;</span>';
    nav.appendChild(prev);
    nav.appendChild(next);
    rail.parentNode.insertBefore(nav, rail);

    function syncBtns() {
      var max = Math.max(0, rail.scrollWidth - rail.clientWidth);
      prev.disabled = rail.scrollLeft <= 2;
      next.disabled = rail.scrollLeft >= max - 2;
      nav.hidden = max <= 8;
    }
    function stepBy(dir) {
      var amount = Math.max(280, Math.round(rail.clientWidth * 0.78));
      rail.scrollBy({ left: dir * amount, behavior: reduced ? "auto" : "smooth" });
    }
    prev.addEventListener("click", function () { stepBy(-1); });
    next.addEventListener("click", function () { stepBy(1); });
    rail.addEventListener("scroll", function () { requestAnimationFrame(syncBtns); }, { passive: true });
    window.addEventListener("resize", syncBtns, { passive: true });
    syncBtns();
  });

  if (reduced || saveData) return;

  /* page progress hairline (yields to Animate UI ScrollProgress when present) */
  var bar = document.createElement("div");
  bar.className = "v2-prog";
  bar.setAttribute("aria-hidden", "true");
  bar.innerHTML = "<i></i>";
  document.body.appendChild(bar);
  var fill = bar.firstChild;
  var ticking = false;
  function upd() {
    if (document.body.classList.contains("has-animate-progress")) {
      bar.style.display = "none";
      ticking = false;
      return;
    }
    bar.style.display = "";
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var p = max > 0 ? (h.scrollTop || document.body.scrollTop) / max : 0;
    fill.style.transform = "scaleX(" + p + ")";
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(upd); }
  }, { passive: true });
  upd();

  /* Gentle one-shot reveals strictly for compact display/plate elements.
     NEVER hide long directories (.entry), portrait grids (.v2-cast),
     guide sections (.g-sec, .g-quote), or state cards (.scard). */
  var targets = document.querySelectorAll(
    ".sec-head, .era-subhead, figure.plate, .v2-hero, .v2-pageh"
  );
  function revealAll() {
    targets.forEach(function (el) { el.classList.add("in"); });
  }
  function revealVisible() {
    var vh = window.innerHeight || 900;
    targets.forEach(function (el) {
      if (el.classList.contains("in")) return;
      var r = el.getBoundingClientRect();
      if (r.top < vh + 180) el.classList.add("in");
    });
  }
  targets.forEach(function (el) { el.classList.add("v2r"); });
  revealVisible();

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) {
        if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); }
      });
    }, { threshold: 0.01, rootMargin: "160px 0px" });
    targets.forEach(function (el) {
      if (!el.classList.contains("in")) io.observe(el);
    });
  } else {
    revealAll();
  }
  window.addEventListener("hashchange", revealAll);
  setTimeout(revealVisible, 350);
  setTimeout(revealAll, 1400);

  /* Moments rail progress hairlines */
  document.querySelectorAll(".v2-rail").forEach(function (rail) {
    var prog = rail.nextElementSibling;
    if (!prog || !prog.classList.contains("v2-railprog")) return;
    var f = prog.firstChild, rt = false;
    function ru() {
      var m = rail.scrollWidth - rail.clientWidth;
      var p = m > 0 ? rail.scrollLeft / m : 0;
      f.style.transform = "scaleX(" + Math.max(p, 0.05) + ")";
      rt = false;
    }
    rail.addEventListener("scroll", function () {
      if (!rt) { rt = true; requestAnimationFrame(ru); }
    }, { passive: true });
    ru();
  });
})();
