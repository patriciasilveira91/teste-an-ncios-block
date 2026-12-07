/* Shared URL validation for the web app and Node.js tests. */
(function (root) {
  "use strict";
  function parseDirectMp4(value) {
    if (typeof value !== "string" || !value.trim()) return null;
    try {
      const url = new URL(value.trim());
      if (!["http:", "https:"].includes(url.protocol)) return null;
      if (url.username || url.password) return null;
      if (!/\.mp4$/i.test(url.pathname)) return null;
      return url;
    } catch {
      return null;
    }
  }
  function safeFilename(url) {
    try {
      const raw = decodeURIComponent(url.pathname.split("/").pop() || "video.mp4");
      const safe = raw.replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_").trim();
      return safe && /\.mp4$/i.test(safe) ? safe : "video.mp4";
    } catch {
      return "video.mp4";
    }
  }
  const api = { parseDirectMp4, safeFilename };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.VideoGrabUtils = api;
})(typeof globalThis !== "undefined" ? globalThis : this);