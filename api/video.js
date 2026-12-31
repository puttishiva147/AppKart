const ALLOWED = new Set([
  "1pbMsheRwqh__-FncvGy3z53X2jFx1kE2",
  "1fBA6Dmn5KJJqKHb6UAGa3sCy9Vi-fHcT"
]);
async function request(url, range, cookie) {
  const headers = { "User-Agent": "Mozilla/5.0 (compatible; AppKartVideo/1.0)", "Accept": "video/*,application/octet-stream,*/*" };
  if (range) headers.Range = range;
  if (cookie) headers.Cookie = cookie;
  return fetch(url, { headers, redirect: "follow" });
}
function isVideo(response) {
  const type = (response.headers.get("content-type") || "").toLowerCase();
  return response.ok && (type.startsWith("video/") || type.includes("octet-stream"));
}
module.exports = async function handler(req, res) {
  const id = String(req.query.id || "");
  if (!ALLOWED.has(id)) return res.status(400).send("Unknown promotional video");
  const range = req.headers.range;
  let upstream = null;
  let lastError = "No valid media response";
  const direct = "https://drive.usercontent.google.com/download?id=" + encodeURIComponent(id) + "&export=download&confirm=t";
  try {
    let first = await request(direct, range);
    if (isVideo(first)) upstream = first;
    else {
      lastError = "Drive direct download returned " + first.status + " (" + (first.headers.get("content-type") || "unknown") + ")";
      const cookies = (first.headers.get("set-cookie") || "").split(/, (?=[^;,]+=)/).map(x => x.split(";")[0]).filter(Boolean).join("; ");
      const body = (first.headers.get("content-type") || "").includes("text/html") ? await first.text() : "";
      const token = (body.match(/[?&]confirm=([0-9A-Za-z_-]+)/) || body.match(/name="confirm" value="([^"]+)"/) || [])[1];
      const secondUrl = "https://drive.google.com/uc?export=download&id=" + encodeURIComponent(id) + (token ? "&confirm=" + encodeURIComponent(token) : "");
      const second = await request(secondUrl, range, cookies);
      if (isVideo(second)) upstream = second;
      else {
        lastError = "Drive confirmed download returned " + second.status + " (" + (second.headers.get("content-type") || "unknown") + ")";
        await second.body?.cancel();
      }
    }
    if (!upstream) {
      const fallback = await request("https://drive.google.com/uc?export=download&id=" + encodeURIComponent(id) + "&confirm=t", range);
      if (isVideo(fallback)) upstream = fallback;
      else { lastError = "Google Drive returned " + fallback.status + " (" + (fallback.headers.get("content-type") || "unknown") + ")"; await fallback.body?.cancel(); }
    }
  } catch (error) { lastError = error.message; }
  if (!upstream) return res.status(502).json({ error: "Promotional video could not be streamed. Check that its Google Drive sharing is set to Anyone with the link.", detail: lastError });
  res.status(upstream.status === 206 ? 206 : 200);
  res.setHeader("Content-Type", upstream.headers.get("content-type") || "video/mp4");
  res.setHeader("Content-Disposition", "inline");
  res.setHeader("Accept-Ranges", upstream.headers.get("accept-ranges") || "bytes");
  res.setHeader("Cache-Control", "public, max-age=3600, s-maxage=3600");
  for (const header of ["content-length", "content-range", "last-modified", "etag"]) {
    const value = upstream.headers.get(header);
    if (value) res.setHeader(header, value);
  }
  if (!upstream.body) return res.end();
  require("node:stream").Readable.fromWeb(upstream.body).pipe(res);
};