/* Studio motion: neon injection, theme, scroll reveals. No tracking. */
(function () {
  var root = document.documentElement;
  var reduce = root.classList.contains("reduce");

  var paths = {
    arc: "M118 146 A 262 118 0 0 1 642 146",
    m: "M86 300 L86 162 L190 252 L294 162 L294 300",
    l: "M360 162 L360 300 L512 300",
    rBowl: "M568 300 L568 162 C 730 156 734 246 568 238",
    rLeg: "M586 234 L724 300"
  };

  function pathsHtml(dList) {
    var glow = "";
    var edge = "";
    var core = "";
    for (var i = 0; i < dList.length; i++) {
      var d = dList[i];
      glow += '<path class="glow" d="' + d + '"/>';
      edge += '<path class="edge" d="' + d + '"/>';
      core += '<path class="core" d="' + d + '"/>';
    }
    return glow + edge + core;
  }

  function tube(name, dList) {
    return '<g class="tube tube-' + name + '">' + pathsHtml(dList) + "</g>";
  }

  var svg =
    '<svg viewBox="0 0 780 340" focusable="false" aria-hidden="true">' +
    tube("arc", [paths.arc]) +
    tube("m", [paths.m]) +
    tube("l", [paths.l]) +
    tube("r", [paths.rBowl, paths.rLeg]) +
    "</svg>";

  var nodes = document.querySelectorAll("[data-neon]");
  for (var n = 0; n < nodes.length; n++) {
    var el = nodes[n];
    el.insertAdjacentHTML("beforeend", svg);
    if (el.classList.contains("neon-hero") || el.classList.contains("neon-boot")) {
      if (!el.getAttribute("role")) el.setAttribute("role", "img");
      if (!el.getAttribute("aria-label")) {
        el.setAttribute("aria-label", "Pink neon sign reading MLR, with a gold arc above it");
      }
    }
  }

  if (!reduce) root.classList.add("is-live");

  var bootSkip = document.querySelector("[data-boot-skip]");
  function armHero() {
    var heroes = document.querySelectorAll(".neon-hero");
    for (var i = 0; i < heroes.length; i++) heroes[i].classList.add("arm");
  }

  if (!root.classList.contains("booting")) armHero();
  else {
    var heroTimer = setTimeout(armHero, 1580);
    if (bootSkip) {
      bootSkip.addEventListener("click", function () {
        clearTimeout(heroTimer);
        armHero();
      });
    }
  }

  var toggle = document.querySelector("[data-theme-toggle]");
  function syncToggle(theme) {
    if (!toggle) return;
    var night = theme !== "day";
    toggle.setAttribute("aria-pressed", night ? "true" : "false");
    toggle.setAttribute("aria-label", night ? "Switch to the cream studio" : "Switch to the night studio");
  }
  syncToggle(root.getAttribute("data-theme") || "night");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "day" ? "night" : "day";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("mlr-theme", next); } catch (e) {}
      syncToggle(next);
    });
  }

  function endBoot() {
    if (!root.classList.contains("booting")) return;
    root.classList.add("boot-leave");
    if (bootSkip) bootSkip.disabled = true;
    var main = document.getElementById("content");
    var header = document.querySelector("header.site");
    setTimeout(function () {
      root.classList.remove("booting", "boot-leave");
      if (main) main.inert = false;
      if (header) header.inert = false;
      try { sessionStorage.setItem("mlr-booted", "1"); } catch (e) {}
      var brand = document.querySelector(".brand");
      if (brand) brand.focus();
    }, 620);
  }
  if (root.classList.contains("booting")) {
    var mainEl = document.getElementById("content");
    var headerEl = document.querySelector("header.site");
    if (mainEl) mainEl.inert = true;
    if (headerEl) headerEl.inert = true;
    if (bootSkip) {
      bootSkip.addEventListener("click", endBoot);
      bootSkip.focus();
    }
  }

  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add("in");
          io.unobserve(entries[i].target);
        }
      }
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
    var reveals = document.querySelectorAll(".reveal");
    for (var r = 0; r < reveals.length; r++) io.observe(reveals[r]);
  } else {
    var all = document.querySelectorAll(".reveal");
    for (var k = 0; k < all.length; k++) all[k].classList.add("in");
  }
})();
