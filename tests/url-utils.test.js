const test = require("node:test");
const assert = require("node:assert/strict");
const { parseDirectMp4, safeFilename } = require("../src/url-utils.js");

test("accepts direct MP4 URLs over HTTP and HTTPS", () => {
  assert.equal(parseDirectMp4("https://cdn.example/video.mp4").pathname, "/video.mp4");
  assert.equal(parseDirectMp4("http://cdn.example/folder/clip.MP4?token=abc").search, "?token=abc");
});
test("rejects pages, streaming manifests and unsafe protocols", () => {
  for (const value of ["", "not a url", "https://site.example/watch/123", "https://site.example/video.m3u8", "ftp://site.example/video.mp4", "javascript:alert(1)", "https://user:pass@site.example/video.mp4"]) {
    assert.equal(parseDirectMp4(value), null, value);
  }
});
test("extracts a safe filename and handles malformed URL encoding", () => {
  assert.equal(safeFilename(new URL("https://cdn.example/meu%20video.mp4")), "meu video.mp4");
  assert.equal(safeFilename(new URL("https://cdn.example/%E0%A4%A.mp4")), "video.mp4");
});