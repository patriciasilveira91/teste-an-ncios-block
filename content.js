(() => {
  if (window.__baixaVideoScannerInstalled) return;
  window.__baixaVideoScannerInstalled = true;

  function isMp4(value) {
    if (!value) return false;
    try {
      const url = new URL(value, location.href);
      return /^https?:$/.test(url.protocol) && /\.mp4(?:$|[?#])/i.test(url.href);
    } catch { return false; }
  }

  function scan() {
    const found = new Map();
    function add(raw, title, source) {
      if (!isMp4(raw)) return;
      const url = new URL(raw, location.href).href;
      if (!found.has(url)) found.set(url, {
        url, title: (title || document.title || "video").trim().slice(0, 100), source
      });
    }

    document.querySelectorAll("video").forEach((video, index) => {
      const title = video.getAttribute("aria-label") || video.title || document.title || "Vídeo " + (index + 1);
      add(video.currentSrc, title, "player");
      add(video.src, title, "player");
      video.querySelectorAll("source").forEach(source => add(source.src || source.getAttribute("src"), title, "player"));
    });
    document.querySelectorAll("a[href], source[src], video[src]").forEach(el => {
      add(el.href || el.src || el.getAttribute("src"), el.title || document.title, "link da página");
    });
    try {
      performance.getEntriesByType("resource").forEach(entry => add(entry.name, document.title, "recurso carregado"));
    } catch {}
    return [...found.values()];
  }

  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message && message.type === "BAIXAVIDEO_SCAN") {
      sendResponse({ videos: scan(), pageTitle: document.title });
    }
    return true;
  });
})();