/**
 * translate.js — Auto English + Musharib Fixes
 * Uses Google's unofficial translate endpoint (unlimited, no API key)
 * Auto-translates page to English on load
 */

(function () {
  "use strict";

  const TARGET_LANG = "en";
  const SOURCE_LANG = "zh-CN";
  const ZH = /[\u4E00-\u9FFF\u3400-\u4DBF\uF900-\uFAFF]/;

  // ── localStorage cache (unlimited, persists across sessions) ────────────────
  const CACHE_KEY = "mfh_trans_v2";
  let cache = {};
  try { cache = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}"); } catch (_) {}
  function saveCache() {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(cache)); } catch (_) {}
  }

  // ── Google unofficial endpoint (same as translate.google.com uses) ───────────
  // Batches up to 128 strings per request, completely free, no key needed
  async function googleTranslateBatch(texts) {
    // Filter only strings that need translation
    const toTranslate = texts.map((t, i) => ({ t, i, orig: t }));
    const needed = toTranslate.filter(x => ZH.test(x.t) && !cache[x.t]);

    if (needed.length === 0) {
      return texts.map(t => cache[t] || t);
    }

    // Build query — Google accepts q= repeated
    const params = new URLSearchParams();
    params.set("client", "gtx");
    params.set("sl", SOURCE_LANG);
    params.set("tl", TARGET_LANG);
    params.set("dt", "t");
    for (const item of needed) {
      params.append("q", item.t);
    }

    try {
      const res = await fetch(
        "https://translate.googleapis.com/translate_a/t?" + params.toString()
      );
      const data = await res.json();

      // Response is array of translated strings
      const translated = Array.isArray(data) ? data : [];
      translated.forEach((tr, idx) => {
        if (needed[idx]) {
          const result = typeof tr === "string" ? tr
                       : (Array.isArray(tr) ? tr[0] : needed[idx].t);
          cache[needed[idx].t] = result || needed[idx].t;
        }
      });
      saveCache();
    } catch (err) {
      console.warn("[translate] batch failed, using originals", err);
    }

    return texts.map(t => cache[t] || t);
  }

  // ── Single string translation ────────────────────────────────────────────────
  async function translateText(text) {
    if (!text || !ZH.test(text)) return text;
    if (cache[text]) return cache[text];

    const params = new URLSearchParams({
      client: "gtx",
      sl: SOURCE_LANG,
      tl: TARGET_LANG,
      dt: "t",
      q: text,
    });

    try {
      const res = await fetch(
        "https://translate.googleapis.com/translate_a/single?" + params.toString()
      );
      const data = await res.json();
      // data[0] is array of [translated, original, ...] pairs
      const result = data[0]?.map(x => x[0]).join("") || text;
      cache[text] = result;
      saveCache();
      return result;
    } catch (_) {
      return text;
    }
  }

  // ── DOM walker — collect all Chinese text nodes ──────────────────────────────
  const SKIP_TAGS = new Set(["SCRIPT","STYLE","NOSCRIPT","CODE","PRE","TEXTAREA","SVG","IFRAME"]);

  function collectTextNodes(root) {
    const found = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        const p = n.parentElement;
        if (!p || SKIP_TAGS.has(p.tagName)) return NodeFilter.FILTER_REJECT;
        if (p.closest("[data-no-translate],[translate='no']")) return NodeFilter.FILTER_REJECT;
        return ZH.test(n.textContent) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    let n;
    while ((n = walker.nextNode())) found.push(n);
    return found;
  }

  // ── Translate full DOM in batches ────────────────────────────────────────────
  async function translateDOM(root) {
    root = root || document.body;
    if (!root) return;

    const nodes = collectTextNodes(root);
    const BATCH = 20; // bigger batches = fewer requests

    for (let i = 0; i < nodes.length; i += BATCH) {
      const batch = nodes.slice(i, i + BATCH);
      const texts = batch.map(n => n.textContent.trim()).filter(Boolean);
      const translated = await googleTranslateBatch(texts);

      batch.forEach((node, idx) => {
        const orig = node.textContent.trim();
        if (orig && translated[idx] && translated[idx] !== orig) {
          node.textContent = node.textContent.replace(orig, translated[idx]);
        }
      });

      // Small breathing room between batches
      if (i + BATCH < nodes.length) await sleep(100);
    }

    // Also translate key attributes
    const ATTRS = ["placeholder", "title", "alt", "aria-label", "data-tooltip"];
    const els = root.querySelectorAll ? root.querySelectorAll("*") : [];
    for (const el of els) {
      for (const attr of ATTRS) {
        const val = el.getAttribute(attr);
        if (val && ZH.test(val)) {
          const tr = await translateText(val);
          if (tr !== val) el.setAttribute(attr, tr);
        }
      }
    }
  }

  // ── Fix "musharib" / "musharib" → "musharib" ─────────────────────────────────
  function fixBranding(root) {
    root = root || document.body;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      if (/musharib/i.test(node.textContent)) {
        node.textContent = node.textContent
          .replace(/musharib/gi, "musharib")
          .replace(/musharib/gi, "musharib");
      }
    }
    const els = root.querySelectorAll ? root.querySelectorAll("*") : [];
    for (const el of els) {
      for (const attr of ["alt", "title", "placeholder", "aria-label"]) {
        const val = el.getAttribute(attr);
        if (val && /musharib/i.test(val)) {
          el.setAttribute(attr,
            val.replace(/musharib/gi, "musharib").replace(/musharib/gi, "musharib"));
        }
      }
    }
  }

  // ── Replace Follow links with Instagram ─────────────────────────────────────
  const INSTA = "https://www.instagram.com/___musharib____";
  function fixFollowLinks(root) {
    root = root || document.body;
    const links = root.querySelectorAll ? root.querySelectorAll("a") : [];
    for (const a of links) {
      const txt = a.textContent.toLowerCase().trim();
      if (txt === "follow" || txt.includes("follow us")) {
        a.href = INSTA;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.innerHTML = '<i class="fab fa-instagram"></i> @___musharib____';
      }
    }
  }

  // ── Remove login locks ───────────────────────────────────────────────────────
  function removeLoginLocks() {
    const fakeUser = {
      uid: "guest_visitor",
      displayName: "Guest",
      email: "",
      photoURL: "",
      isGuest: true,
    };

    window.__GUEST_MODE__    = true;
    window.currentUser       = fakeUser;
    window.isLoggedIn        = () => true;
    window.isAuthenticated   = () => true;
    window.getUser           = () => fakeUser;
    window.requireAuth       = (cb) => typeof cb === "function" && cb(fakeUser);
    window.requireLogin      = (cb) => typeof cb === "function" && cb(fakeUser);

    // Unlock CSS-locked elements
    function unlockEls(root) {
      const sels = [".locked",".login-gate",".auth-required",".login-required",".needs-login","[data-requires-auth]","[data-locked]"];
      for (const s of sels) {
        try {
          (root || document).querySelectorAll(s).forEach(el => {
            el.classList.remove("locked","login-gate","auth-required","login-required","needs-login");
            el.removeAttribute("data-requires-auth");
            el.removeAttribute("data-locked");
            el.style.pointerEvents = "auto";
            el.style.opacity = "1";
            el.style.filter = "none";
          });
        } catch(_) {}
      }
    }

    // Hide login button, show guest widget
    function guestUI() {
      const loginBtn = document.getElementById("nav-login-btn");
      if (loginBtn) loginBtn.style.display = "none";

      const userWidget = document.getElementById("nav-user-widget");
      if (userWidget) {
        userWidget.style.display = "flex";
        const nameEl = document.getElementById("nav-user-name");
        if (nameEl) nameEl.textContent = "Guest";
      }
      const gemWidget = document.getElementById("nav-gem-widget");
      if (gemWidget) gemWidget.style.display = "flex";
    }

    unlockEls(document);
    guestUI();

    // Watch for new locked elements
    new MutationObserver(muts => {
      for (const m of muts)
        for (const node of m.addedNodes)
          if (node.nodeType === 1) unlockEls(node);
    }).observe(document.body, { childList: true, subtree: true });
  }

  // ── MutationObserver — translate dynamic content ─────────────────────────────
  function watchDynamic() {
    new MutationObserver(muts => {
      for (const m of muts) {
        for (const node of m.addedNodes) {
          if (node.nodeType === 1) {
            fixBranding(node);
            fixFollowLinks(node);
            // Only translate if there's actual Chinese
            if (ZH.test(node.textContent)) translateDOM(node);
          }
        }
      }
    }).observe(document.body, { childList: true, subtree: true });
  }

  function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

  // ── MAIN ─────────────────────────────────────────────────────────────────────
  async function init() {
    if (!document.body) { document.addEventListener("DOMContentLoaded", init); return; }

    fixBranding(document.body);
    fixFollowLinks(document.body);
    removeLoginLocks();
    watchDynamic();

    // Auto-translate only if Chinese text exists on page
    if (ZH.test(document.body.innerText || "")) {
      await translateDOM(document.body);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    setTimeout(init, 400);
  }

})();