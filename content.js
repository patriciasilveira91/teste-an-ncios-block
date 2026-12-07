(() => {
  if (window.__baixaVideoScannerInstalled) return;
  window.__baixaVideoScannerInstalled = true;
  const isHttpUrl = value => {
    try { return /^https?:$/.test(new URL(value, location.href).protocol); }
    catch { return false; }
  };
  function scan() {
    const found = new Map();
    const add = (raw, title, source, mime = "") => {
      if (!raw || typeof raw !== "string" || !isHttpUrl(raw)) return;
      try {
        const url = new URL(raw, location.href);
        const isMp4 = /\.mp4(?:$|[?#])/i.test(url.pathname + url.search + url.hash);
        const isVideoMime = /^video\/mp4(?:$|;)/i.test(mime);
        if (!isMp4 && !isVideoMime) return;
        url.hash = "";
        if (!found.has(url.href)) found.set(url.href, {
          url: url.href, title: String(title || document.title || "Vídeo").trim().slice(0, 100), source
        });
      } catch {}
    };
    document.querySelectorAll("video").forEach((video, index) => {
      const title = video.getAttribute("aria-label") || video.title || document.title || "Vídeo " + (index + 1);
      add(video.currentSrc, title, "player");
      add(video.src, title, "player");
      video.querySelectorAll("source").forEach(source => add(source.src || source.getAttribute("src"), title, "player", source.type || ""));
      ["src", "data-src", "data-video", "data-url"].forEach(attr => add(video.getAttribute(attr), title, "player"));
    });
    document.querySelectorAll("a[href], source[src], video[src], [data-src], [data-video], [data-url]").forEach(el => {
      const raw = el.href || el.src || el.getAttribute("data-src") || el.getAttribute("data-video") || el.getAttribute("data-url") || el.getAttribute("src");
      add(raw, el.title || el.getAttribute("aria-label") || document.title, "elemento da página", el.type || "");
    });
    document.querySelectorAll('meta[property="og:video"], meta[property="og:video:url"], meta[name="twitter:player:stream"]').forEach(meta =>
      add(meta.content, document.title, "metadados da página")
    );
    document.querySelectorAll('script[type="application/ld+json"]').forEach(script => {
      try {
        const visit = value => {
          if (!value || typeof value !== "object") return;
          if (Array.isArray(value)) return value.forEach(visit);
          add(value.contentUrl || value.embedUrl || value.url, value.name || document.title, "dados estruturados", value.encodingFormat || value.fileFormat || "");
          Object.values(value).forEach(visit);
        };
        visit(JSON.parse(script.textContent));
      } catch {}
    });
    try {
      performance.getEntriesByType("resource").forEach(entry =>
        add(entry.name, document.title, "recurso carregado", entry.initiatorType === "video" ? "video/mp4" : "")
      );
    } catch {}
    return [...found.values()];
  }
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message?.type === "BAIXAVIDEO_SCAN") sendResponse({ videos: scan(), pageTitle: document.title });
    return false;
  });
})();