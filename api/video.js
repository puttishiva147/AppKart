const ALLOWED = new Set([
  "1pbMsheRwqh__-FncvGy3z53X2jFx1kE2",
  "1fBA6Dmn5KJJqKHb6UAGa3sCy9Vi-fHcT"
]);
async function get(url, range, cookie) {
  const headers = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36", "Accept": "video/mp4,video/*,application/octet-stream,*/*" };
  if (range) headers.Range = range;
  if (cookie) headers.Cookie = cookie;
  return fetch(url, { headers, redirect: "follow" });
}
const media = r => r.ok && /^(video\/|application\/octet-stream)/i.test(r.headers.get("content-type") || "");
module.exports = async function handler(req, res) {
  const id = String(req.query.id || "");
  if (!ALLOWED.has(id)) return res.status(400).send("Unknown promotional video");
  const range = req.headers.range;
  let stream = null, reason = "Google Drive did not return a video stream";
  try {
    // Start on the canonical Drive host so its confirmation cookie/token can be collected.
    const first = await get("https://drive.google.com/uc?export=download&id=" + encodeURIComponent(id), range);
    if (media(first)) stream = first;
    else {
      const cookie = (first.headers.get("set-cookie") || "").split(/, (?=[^;,]+=)/).map(v => v.split(";")[0]).filter(Boolean).join("; ");
      const html = (first.headers.get("content-type") || "").includes("text/html") ? await first.text() : "";
      const token = (html.match(/[?&]confirm=([0-9A-Za-z_-]+)/) || html.match(/name=["']confirm["']\s+value=["']([^"']+)/i) || html.match(/confirm=([0-9A-Za-z_-]+)/) || [])[1];
      reason = "Drive returned " + first.status + " " + (first.headers.get("content-type") || "");
      if (token) {
        const confirmed = await get("https://drive.usercontent.google.com/download?id=" + encodeURIComponent(id) + "&export=download&confirm=" + encodeURIComponent(token), range, cookie);
        if (media(confirmed)) stream = confirmed;
        else { reason = "Confirmed download returned " + confirmed.status + " " + (confirmed.headers.get("content-type") || ""); await confirmed.body?.cancel(); }
      }
    }
    if (!stream) {
      const direct = await get("https://drive.usercontent.google.com/download?id=" + encodeURIComponent(id) + "&export=download&confirm=t", range);
      if (media(direct)) stream = direct;
      else { reason = "Direct download returned " + direct.status + " " + (direct.headers.get("content-type") || ""); await direct.body?.cancel(); }
    }
  } catch (error) { reason = error.message; }
  if (!stream) return res.status(502).json({ error: "Video source is unavailable. The Drive file must be shared as Anyone with the link.", detail: reason });
  res.status(stream.status === 206 ? 206 : 200);
  res.setHeader("Content-Type", stream.headers.get("content-type") || "video/mp4");
  res.setHeader("Content-Disposition", "inline");
  res.setHeader("Accept-Ranges", stream.headers.get("accept-ranges") || "bytes");
  res.setHeader("Cache-Control", "public, max-age=3600, s-maxage=3600");
  for (const h of ["content-length", "content-range", "last-modified", "etag"]) {
    const value = stream.headers.get(h);
    if (value) res.setHeader(h, value);
  }
  if (!stream.body) return res.end();
  require("node:stream").Readable.fromWeb(stream.body).pipe(res);
};