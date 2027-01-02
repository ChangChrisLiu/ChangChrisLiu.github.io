(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  var EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

  // 1. Staggered editorial reveal (progressive enhancement: visible by default if JS is disabled)
  function initEditorialReveal() {
    var selectors = [
      ".personal-bio > h1",
      ".personal-bio > p",
      ".personal-links",
      ".personal-portrait",
      ".home-section-heading",
      ".home-work ol.bibliography > li",
      ".post-header",
      ".research-overview",
      ".research-project",
      ".experience-intro",
      ".career-entry",
      ".education-list",
      ".archive-masthead",
      ".archive-feature",
      ".archive-controls",
      ".archive-years h2.bibliography",
      ".archive-years ol.bibliography > li",
      ".cv .card",
    ];

    var nodes = Array.prototype.slice.call(document.querySelectorAll(selectors.join(", ")));
    if (!nodes.length) return;

    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var aboveFold = [];
    var belowFold = [];

    nodes.forEach(function (el) {
      if (el.hidden || el.offsetParent === null) return;
      var rect = el.getBoundingClientRect();
      if (rect.top <= vh * 1.02) {
        aboveFold.push(el);
      } else {
        belowFold.push(el);
      }
    });

    aboveFold.forEach(function (el, idx) {
      var delay = Math.min(idx * 42, 320);
      el.style.setProperty("--reveal-delay", delay + "ms");
      el.classList.add("reveal-ready");
    });

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        aboveFold.forEach(function (el) {
          el.classList.add("is-revealed");
          var done = function () {
            el.classList.remove("reveal-ready", "is-revealed");
            el.style.removeProperty("--reveal-delay");
          };
          el.addEventListener("transitionend", done, { once: true });
          setTimeout(done, 800);
        });
      });
    });

    if (!belowFold.length || !("IntersectionObserver" in window)) return;

    belowFold.forEach(function (el) {
      el.classList.add("reveal-ready");
    });

    var observer = new IntersectionObserver(
      function (entries) {
        var batchIdx = 0;
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var target = entry.target;
          observer.unobserve(target);
          var delay = Math.min(batchIdx * 45, 180);
          batchIdx += 1;
          target.style.setProperty("--reveal-delay", delay + "ms");
          requestAnimationFrame(function () {
            target.classList.add("is-revealed");
            target.addEventListener(
              "transitionend",
              function () {
                target.classList.remove("reveal-ready", "is-revealed");
                target.style.removeProperty("--reveal-delay");
              },
              { once: true }
            );
          });
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );

    belowFold.forEach(function (el) {
      observer.observe(el);
    });
  }

  // 2. Sliding segmented pill for EoL3D featured plate (.archive-plate)
  function initPlateSlidingPill() {
    var plate = document.querySelector(".archive-plate");
    if (!plate) return;

    var inputs = Array.prototype.slice.call(plate.querySelectorAll('input[type="radio"]'));
    if (!inputs.length) return;

    var pill = document.createElement("span");
    pill.className = "plate-pill-indicator";
    pill.setAttribute("aria-hidden", "true");
    plate.appendChild(pill);

    function syncPill(animate) {
      var checked = plate.querySelector('input[type="radio"]:checked');
      var label = checked && checked.nextElementSibling;
      if (!label || label.tagName !== "LABEL") return;
      if (!animate) pill.style.transition = "none";
      pill.style.width = label.offsetWidth + "px";
      pill.style.height = label.offsetHeight + "px";
      pill.style.transform = "translate3d(" + label.offsetLeft + "px, " + label.offsetTop + "px, 0)";
      if (!animate) {
        // Force reflow before re-enabling transitions
        void pill.offsetWidth;
        pill.style.removeProperty("transition");
      }
    }

    plate.classList.add("has-sliding-pill");
    syncPill(false);

    inputs.forEach(function (input) {
      input.addEventListener("change", function () {
        syncPill(true);
      });
    });

    window.addEventListener("resize", function () {
      syncPill(false);
    });
  }

  // 3. Smooth filter pill & subtle list refresh on /publications/
  function initFilterTransitions() {
    var typesBar = document.querySelector(".archive-types");
    var archiveYears = document.querySelector(".archive-years");
    if (!typesBar || !archiveYears) return;

    var buttons = Array.prototype.slice.call(typesBar.querySelectorAll("button[data-kind]"));
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (!archiveYears.animate) return;
        archiveYears.animate(
          [
            { opacity: 0.45, transform: "translateY(4px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 210, easing: EASE }
        );
      });
    });
  }

  // 4. Smooth Web-Animations accordion for Abstract / BibTeX (<details> in .paper-actions)
  function initSmoothAccordions() {
    var detailsList = Array.prototype.slice.call(document.querySelectorAll(".paper-actions details"));
    if (!detailsList.length || !Element.prototype.animate) return;

    var activeAnims = new WeakMap();

    function closeDetailsSmoothly(det, immediate) {
      var summary = det.querySelector("summary");
      var panel = summary && summary.nextElementSibling;
      if (!panel || !det.open) return;

      var prev = activeAnims.get(det);
      if (prev) prev.cancel();

      if (immediate) {
        det.open = false;
        return;
      }

      var startHeight = panel.offsetHeight;
      var cs = getComputedStyle(panel);
      var padTop = cs.paddingTop;
      var padBottom = cs.paddingBottom;
      var marginTop = cs.marginTop;

      panel.style.overflow = "hidden";
      var anim = panel.animate(
        [
          { height: startHeight + "px", opacity: 1, paddingTop: padTop, paddingBottom: padBottom, marginTop: marginTop },
          { height: "0px", opacity: 0, paddingTop: "0px", paddingBottom: "0px", marginTop: "0px" },
        ],
        { duration: 190, easing: EASE }
      );
      activeAnims.set(det, anim);

      anim.onfinish = function () {
        det.open = false;
        panel.style.removeProperty("overflow");
        activeAnims.delete(det);
      };
      anim.oncancel = function () {
        panel.style.removeProperty("overflow");
        activeAnims.delete(det);
      };
    }

    function openDetailsSmoothly(det) {
      var summary = det.querySelector("summary");
      var panel = summary && summary.nextElementSibling;
      if (!panel) {
        det.open = true;
        return;
      }

      var prev = activeAnims.get(det);
      if (prev) prev.cancel();

      // Close any open sibling sharing the same exclusive `name` attribute
      var groupName = det.getAttribute("name");
      if (groupName) {
        var parent = det.parentElement || document;
        Array.prototype.forEach.call(parent.querySelectorAll('details[name="' + groupName + '"][open]'), function (sib) {
          if (sib !== det) sib.open = false;
        });
      }

      det.open = true;
      var endHeight = panel.offsetHeight;
      var cs = getComputedStyle(panel);
      var padTop = cs.paddingTop;
      var padBottom = cs.paddingBottom;
      var marginTop = cs.marginTop;

      panel.style.overflow = "hidden";
      var anim = panel.animate(
        [
          { height: "0px", opacity: 0, paddingTop: "0px", paddingBottom: "0px", marginTop: "0px" },
          { height: endHeight + "px", opacity: 1, paddingTop: padTop, paddingBottom: padBottom, marginTop: marginTop },
        ],
        { duration: 240, easing: EASE }
      );
      activeAnims.set(det, anim);

      anim.onfinish = function () {
        panel.style.removeProperty("overflow");
        activeAnims.delete(det);
      };
      anim.oncancel = function () {
        panel.style.removeProperty("overflow");
        activeAnims.delete(det);
      };
    }

    detailsList.forEach(function (det) {
      var summary = det.querySelector("summary");
      if (!summary) return;
      summary.addEventListener("click", function (e) {
        e.preventDefault();
        if (det.open) {
          closeDetailsSmoothly(det, false);
        } else {
          openDetailsSmoothly(det);
        }
      });
    });
  }

  function boot() {
    initEditorialReveal();
    initPlateSlidingPill();
    initFilterTransitions();
    initSmoothAccordions();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
