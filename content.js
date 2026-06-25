/* تصحيح اتجاه النص — Bidi Fixer
 * 🤖 صُنع بمساعدة الذكاء الاصطناعي (Claude / Anthropic) · Built with the help of AI
 * يصلّح خربطة العربي/الإنجليزي المختلط بضبط dir="auto" على حقول الكتابة،
 * واختيارياً unicode-bidi: plaintext على نص الصفحة.
 */
(() => {
  "use strict";

  const FLAG = "__bidiFixerApplied"; // علم لتجنّب التكرار
  const PAGE_STYLE_ID = "bidi-fixer-page-style";
  const EDIT_SELECTOR =
    'input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]):not([type=button]):not([type=submit]):not([type=reset]),textarea,[contenteditable=""],[contenteditable="true"]';

  let settings = { enabled: true, fixInputs: true, fixPageText: false };
  let observer = null;

  /* ---------- حقول الكتابة: dir="auto" ---------- */
  function fixEditable(el) {
    if (!el || el[FLAG]) return;
    // احفظ الاتجاه الأصلي مرة وحدة عشان نرجّعه عند الإيقاف
    if (!el.hasAttribute("data-bidi-orig-dir")) {
      el.setAttribute("data-bidi-orig-dir", el.getAttribute("dir") || "");
    }
    el.setAttribute("dir", "auto");
    el[FLAG] = true;
  }

  function unfixEditable(el) {
    if (!el || !el[FLAG]) return;
    const orig = el.getAttribute("data-bidi-orig-dir");
    if (orig) el.setAttribute("dir", orig);
    else el.removeAttribute("dir");
    el.removeAttribute("data-bidi-orig-dir");
    el[FLAG] = false;
  }

  function scanInputs(root = document) {
    if (!settings.enabled || !settings.fixInputs) return;
    let nodes;
    try {
      nodes = root.querySelectorAll(EDIT_SELECTOR);
    } catch {
      return;
    }
    nodes.forEach(fixEditable);
  }

  function clearInputs() {
    document
      .querySelectorAll("[data-bidi-orig-dir]")
      .forEach(unfixEditable);
  }

  /* ---------- نص الصفحة: unicode-bidi plaintext ---------- */
  function applyPageStyle() {
    if (document.getElementById(PAGE_STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = PAGE_STYLE_ID;
    // plaintext = يحدّد الاتجاه لكل فقرة حسب أول حرف قوي فيها
    style.textContent = `
      p, li, td, th, dd, dt, blockquote, figcaption,
      h1, h2, h3, h4, h5, h6, label, span, a, button, summary {
        unicode-bidi: plaintext;
      }`;
    (document.head || document.documentElement).appendChild(style);
  }

  function removePageStyle() {
    const s = document.getElementById(PAGE_STYLE_ID);
    if (s) s.remove();
  }

  /* ---------- مراقبة العناصر الجديدة ---------- */
  function startObserver() {
    if (observer) return;
    observer = new MutationObserver((mutations) => {
      if (!settings.enabled || !settings.fixInputs) return;
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (node.nodeType !== 1) continue;
          if (node.matches && node.matches(EDIT_SELECTOR)) fixEditable(node);
          scanInputs(node);
        }
      }
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
    });
  }

  function stopObserver() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  }

  /* ---------- تطبيق الإعدادات ---------- */
  function apply() {
    if (settings.enabled) {
      if (settings.fixInputs) {
        scanInputs();
        startObserver();
      } else {
        clearInputs();
        stopObserver();
      }
      if (settings.fixPageText) applyPageStyle();
      else removePageStyle();
    } else {
      clearInputs();
      removePageStyle();
      stopObserver();
    }
  }

  /* ---------- تحميل الإعدادات والاستماع للتغييرات ---------- */
  chrome.storage.sync.get(settings, (stored) => {
    settings = { ...settings, ...stored };
    apply();
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "sync") return;
    for (const k in changes) {
      if (k in settings) settings[k] = changes[k].newValue;
    }
    apply();
  });
})();
