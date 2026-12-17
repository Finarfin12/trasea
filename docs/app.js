(function () {
  "use strict";

  var LANG_KEY = "trasea_lang";
  var RELEASE_API = "https://api.github.com/repos/Finarfin12/trasea/releases?per_page=100";
  var RELEASE_CACHE_KEY = "trasea-site-release-v2";
  var CACHE_TTL_MS = 15 * 60 * 1000;

  var FALLBACK_RELEASE = {
    tag: "v1.11.0",
    publishedAt: "2026-12-17T00:00:00Z",
    htmlUrl: "https://github.com/Finarfin12/trasea/releases/tag/v1.11.0",
    assets: {
      winSetup: {
        name: "Trasea_1.11.0_x64-setup.exe",
        url: "https://github.com/Finarfin12/trasea/releases/download/v1.11.0/Trasea_1.11.0_x64-setup.exe",
        size: 15280171
      },
      winPortable: {
        name: "Trasea_1.11.0_x64-portable.zip",
        url: "https://github.com/Finarfin12/trasea/releases/download/v1.11.0/Trasea_1.11.0_x64-portable.zip",
        size: 18334947
      },
      macArm: {
        name: "Trasea_1.11.0_aarch64.dmg",
        url: "https://github.com/Finarfin12/trasea/releases/download/v1.11.0/Trasea_1.11.0_aarch64.dmg",
        size: 7406221
      },
      macIntel: {
        name: "Trasea_1.11.0_x64.dmg",
        url: "https://github.com/Finarfin12/trasea/releases/download/v1.11.0/Trasea_1.11.0_x64.dmg",
        size: 7835907
      }
    }
  };

  var currentLang = "en";
  var currentRelease = FALLBACK_RELEASE;

  function detectInitialLang() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === "en" || saved === "id") return saved;
    } catch (_) {}
    var navLang = (navigator.language || "en").toLowerCase();
    return navLang.indexOf("id") === 0 ? "id" : "en";
  }

  function detectOS() {
    var platform = "";
    if (navigator.userAgentData && navigator.userAgentData.platform) {
      platform = String(navigator.userAgentData.platform).toLowerCase();
    } else if (navigator.platform) {
      platform = String(navigator.platform).toLowerCase();
    }
    var ua = String(navigator.userAgent || "").toLowerCase();
    if (/android|iphone|ipad|ipod/.test(ua)) return "mobile";
    if (platform.indexOf("win") !== -1 || ua.indexOf("windows") !== -1) return "windows";
    if (platform.indexOf("mac") !== -1 || ua.indexOf("mac os") !== -1 || ua.indexOf("macintosh") !== -1) {
      if (ua.indexOf("intel") !== -1 || platform.indexOf("intel") !== -1) return "mac-intel";
      return "mac-arm";
    }
    return "other";
  }

  function formatSize(bytes) {
    if (!bytes || typeof bytes !== "number") return "";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }

  function formatDate(iso) {
    if (!iso) return "";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    try {
      return d.toLocaleDateString(currentLang === "id" ? "id-ID" : "en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
    } catch (_) {
      return iso.slice(0, 10);
    }
  }

  function applyLang(lang) {
    var dict = (window.TRASEA_I18N && window.TRASEA_I18N[lang]) || {};
    currentLang = lang;
    document.documentElement.lang = lang;
    if (dict._title) document.title = dict._title;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict._desc) metaDesc.setAttribute("content", dict._desc);

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key]) nodes[i].textContent = dict[key];
    }
    var langBtn = document.getElementById("lang-btn");
    if (langBtn && dict.lang_aria) langBtn.setAttribute("aria-label", dict.lang_aria);
    applyReleaseUI();
    updateSectionLabel();
  }

  function parseReleasePayload(data) {
    if (!data || !data.tag_name || !Array.isArray(data.assets)) return null;
    var mapped = {
      tag: data.tag_name,
      publishedAt: data.published_at || "",
      htmlUrl: data.html_url || FALLBACK_RELEASE.htmlUrl,
      assets: {
        winSetup: FALLBACK_RELEASE.assets.winSetup,
        winPortable: FALLBACK_RELEASE.assets.winPortable,
        macArm: FALLBACK_RELEASE.assets.macArm,
        macIntel: FALLBACK_RELEASE.assets.macIntel
      }
    };
    data.assets.forEach(function (asset) {
      var name = String(asset.name || "");
      var item = {
        name: name,
        url: asset.browser_download_url,
        size: asset.size || 0
      };
      if (/_x64-setup\.exe$/i.test(name)) mapped.assets.winSetup = item;
      else if (/_x64-portable\.zip$/i.test(name)) mapped.assets.winPortable = item;
      else if (/_aarch64\.dmg$/i.test(name)) mapped.assets.macArm = item;
      else if (/_x64\.dmg$/i.test(name)) mapped.assets.macIntel = item;
    });
    return mapped;
  }

  function applyReleaseUI() {
    var rel = currentRelease || FALLBACK_RELEASE;
    var dict = (window.TRASEA_I18N && window.TRASEA_I18N[currentLang]) || {};

    var badge = document.getElementById("hero-badge");
    if (badge) badge.textContent = rel.tag;

    var os = detectOS();
    var heroBtn = document.getElementById("hero-dl-btn");
    if (heroBtn) {
      if (os === "windows" && rel.assets.winSetup) {
        heroBtn.href = rel.assets.winSetup.url;
        heroBtn.textContent = dict.hero_btn_win || "Download for Windows";
      } else if (os === "mac-arm" && rel.assets.macArm) {
        heroBtn.href = rel.assets.macArm.url;
        heroBtn.textContent = dict.hero_btn_mac_arm || "Download for macOS Apple Silicon";
      } else if (os === "mac-intel" && rel.assets.macIntel) {
        heroBtn.href = rel.assets.macIntel.url;
        heroBtn.textContent = dict.hero_btn_mac_intel || "Download for macOS Intel";
      } else {
        heroBtn.href = "#download";
        heroBtn.textContent = dict.hero_btn_default || "Download Trasea";
      }
    }

    var map = [
      ["dl-win-setup", "meta-win-setup", rel.assets.winSetup],
      ["dl-win-port", "meta-win-port", rel.assets.winPortable],
      ["dl-mac-arm", "meta-mac-arm", rel.assets.macArm],
      ["dl-mac-intel", "meta-mac-intel", rel.assets.macIntel]
    ];
    for (var i = 0; i < map.length; i++) {
      var link = document.getElementById(map[i][0]);
      var meta = document.getElementById(map[i][1]);
      var asset = map[i][2];
      if (link && asset && asset.url) link.href = asset.url;
      if (meta && asset) meta.textContent = rel.tag + " · " + formatSize(asset.size);
    }

    var relMeta = document.getElementById("dl-release-meta");
    if (relMeta) {
      var dateStr = formatDate(rel.publishedAt);
      relMeta.textContent = dateStr ? rel.tag + " · " + dateStr : rel.tag;
    }

    var relLink = document.getElementById("dl-releases-link");
    if (relLink && rel.htmlUrl) relLink.href = rel.htmlUrl;
  }

  function loadRelease() {
    try {
      var raw = localStorage.getItem(RELEASE_CACHE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.ts && Date.now() - parsed.ts < CACHE_TTL_MS && parsed.data) {
          currentRelease = parsed.data;
          applyReleaseUI();
          return;
        }
      }
    } catch (_) {}

    fetch(RELEASE_API, { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (payload) {
        if (!Array.isArray(payload)) return;
        var stable = payload.find(function (r) { return r && !r.draft && !r.prerelease; });
        var mapped = parseReleasePayload(stable);
        if (!mapped) return;
        currentRelease = mapped;
        try {
          localStorage.setItem(RELEASE_CACHE_KEY, JSON.stringify({ ts: Date.now(), data: mapped }));
        } catch (_) {}
        applyReleaseUI();
      })
      .catch(function () {});
  }

  function setupAnatomy() {
    var svg = document.getElementById("anatomy-svg");
    var btns = document.querySelectorAll(".ana-btn");
    if (!svg || !btns.length) return;
    var activeLocked = null;

    function highlight(part) {
      var parts = svg.querySelectorAll(".ana-part");
      if (!part) {
        svg.classList.remove("dim");
        for (var i = 0; i < parts.length; i++) parts[i].classList.remove("on");
        return;
      }
      svg.classList.add("dim");
      for (var j = 0; j < parts.length; j++) {
        parts[j].classList.toggle("on", parts[j].getAttribute("data-part") === part);
      }
    }

    function syncPressed(part) {
      for (var i = 0; i < btns.length; i++) {
        var match = btns[i].getAttribute("data-part") === part;
        btns[i].setAttribute("aria-pressed", match ? "true" : "false");
      }
    }

    for (var i = 0; i < btns.length; i++) {
      (function (btn) {
        var part = btn.getAttribute("data-part");
        btn.addEventListener("mouseenter", function () { highlight(part); });
        btn.addEventListener("focus", function () { highlight(part); });
        btn.addEventListener("mouseleave", function () { highlight(activeLocked); });
        btn.addEventListener("blur", function () { highlight(activeLocked); });
        btn.addEventListener("click", function () {
          activeLocked = activeLocked === part ? null : part;
          syncPressed(activeLocked);
          highlight(activeLocked);
        });
      })(btns[i]);
    }
  }

  var activeSectionEl = null;
  function updateSectionLabel() {
    var labelEl = document.getElementById("px-section");
    if (!labelEl || !activeSectionEl) return;
    var txt = currentLang === "id"
      ? (activeSectionEl.getAttribute("data-section-id") || activeSectionEl.getAttribute("data-section"))
      : activeSectionEl.getAttribute("data-section");
    if (txt) labelEl.textContent = txt;
  }

  function setupRuler() {
    var marker = document.getElementById("px-marker");
    var bands = document.querySelectorAll("[data-section]");
    if (marker) {
      var onScroll = function () {
        var docH = document.documentElement.scrollHeight - window.innerHeight;
        var pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
        marker.style.top = pct.toFixed(1) + "%";
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
    if ("IntersectionObserver" in window && bands.length) {
      activeSectionEl = bands[0];
      var obs = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            activeSectionEl = entries[i].target;
            updateSectionLabel();
          }
        }
      }, { rootMargin: "-35% 0px -55% 0px" });
      for (var i = 0; i < bands.length; i++) obs.observe(bands[i]);
    }
  }

  applyLang(detectInitialLang());
  var langBtn = document.getElementById("lang-btn");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      var next = currentLang === "en" ? "id" : "en";
      try { localStorage.setItem(LANG_KEY, next); } catch (_) {}
      applyLang(next);
    });
  }

  setupAnatomy();
  setupRuler();
  loadRelease();
})();
