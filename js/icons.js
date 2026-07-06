/* ==========================================================================
   icons.js — Lucide icon system + legacy compatibility shim.

   • New pages/components: just write <i data-lucide="home"></i>. It renders
     automatically — no per-page wiring needed (see NEW PAGE INTEGRATION).
   • Existing markup that still uses Font Awesome class names
     (<i class="fa-solid fa-house">) is translated to the matching Lucide
     icon at render time, so no view code had to change.
   • A MutationObserver re-runs rendering whenever a view is injected into
     the DOM, so dynamically-rendered screens always get their icons.
   ========================================================================== */

"use strict";

(function () {
  /* Font Awesome name -> Lucide name. Only the icons this app actually uses. */
  const FA = {
    "arrow-left": "arrow-left", "arrow-right": "arrow-right",
    "bars": "menu", "bolt": "zap", "book": "book", "book-open": "book-open",
    "brain": "brain", "bullseye": "target", "chart-line": "trending-up",
    "chart-simple": "bar-chart-3", "check": "check",
    "chevron-left": "chevron-left", "chevron-right": "chevron-right",
    "child": "baby", "circle-check": "circle-check", "circle-info": "info",
    "circle-xmark": "circle-x", "clock": "clock", "clock-rotate-left": "history",
    "clone": "copy", "crosshairs": "crosshair", "equals": "equal",
    "eye": "eye", "eye-slash": "eye-off", "face-smile": "smile",
    "file-lines": "file-text", "fire": "flame", "flag-checkered": "flag",
    "gamepad": "gamepad-2", "graduation-cap": "graduation-cap",
    "hand-pointer": "pointer", "heart": "heart", "heart-crack": "heart-crack",
    "hourglass-half": "hourglass", "house": "home", "layer-group": "layers",
    "lightbulb": "lightbulb", "magnifying-glass": "search", "medal": "medal",
    "moon": "moon", "mug-hot": "coffee", "not-equal": "arrow-left-right",
    "pen-nib": "pen-tool", "play": "play", "quote-left": "quote",
    "rotate": "rotate-cw", "sitemap": "network", "sun": "sun",
    "triangle-exclamation": "triangle-alert", "trophy": "trophy",
    "volume-high": "volume-2", "volume-xmark": "volume-x", "xmark": "x"
  };

  /* Translate any leftover Font Awesome <i> tags into data-lucide tags.
     Only fa-* classes are stripped; layout/utility classes (e.g. sc-spark,
     search-ico) are preserved and copied onto the generated <svg>. */
  function translateFA(root) {
    let n = 0;
    root.querySelectorAll('i[class*="fa-"]').forEach(el => {
      if (el.hasAttribute("data-lucide")) return;
      let name = null;
      const keep = [];
      el.classList.forEach(c => {
        if (c.indexOf("fa-") === 0) {
          const raw = c.slice(3);
          if (raw !== "solid" && raw !== "regular" && raw !== "brands")
            name = FA[raw] || name;
        } else {
          keep.push(c);
        }
      });
      if (name) {
        el.setAttribute("data-lucide", name);
        el.className = keep.join(" ");
        n++;
      }
    });
    return n;
  }

  /* Render all icons currently in the document. */
  function render() {
    translateFA(document);
    if (window.lucide && lucide.createIcons) {
      try { lucide.createIcons(); } catch (e) { /* no-op */ }
    }
  }
  window.renderIcons = render;

  /* Re-render on any DOM insertion that could contain icons (debounced). */
  let queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; render(); });
  }
  function watch() {
    render();
    new MutationObserver(muts => {
      for (const m of muts) {
        for (const node of m.addedNodes) {
          if (node.nodeType !== 1) continue;
          if ((node.matches && node.matches('i[class*="fa-"],i[data-lucide]')) ||
              (node.querySelector && node.querySelector('i[class*="fa-"],i[data-lucide]'))) {
            schedule(); return;
          }
        }
      }
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", watch);
  else
    watch();
})();
