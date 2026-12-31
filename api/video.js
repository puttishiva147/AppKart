const ALLOWED = new Set([
  "1pbMsheRwqh__-FncvGy3z53X2jFx1kE2",
  "1fBA6Dmn5KJJqKHb6UAGa3sCy9Vi-fHcT"
]);
module.exports = async function handler(req, res) {
  const id = String(req.query.id || "");
  if (!ALLOWED.has(id)) return res.status(400).send("Unknown promotional video");
  const range = req.headers.range;
  const urls = [
    "https://drive.usercontent.google.com/download?id=" + encodeURIComponent(id) + "&export=download&confirm=t",
    "https://drive.google.com/uc?export=download&id=" + encodeURIComponent(id) + "&confirm=t"
  ];
  let upstream;
  let lastError;
  for (const url of urls) {
    try {
      const headers = { "User-Agent": "Mozilla/5.0 AppKartVideoProxy/1.0" };
      if (range) headers.Range = range;
      const response = await fetch(url, { headers, redirect: "follow" });
      const type = (response.headers.get("content-type") || "").toLowerCase();
      if (response.ok && (type.startsWith("video/") || type.includes("octet-stream"))) {
        upstream = response;
        break;
      }
      lastError = "Video host returned " + response.status + " (" + type + ")";
      await response.body?.cancel();
    } catch (error) {
      lastError = error.message;
    }
  }
  if (!upstream) return res.status(502).json({ error: "Promotional video is not publicly streamable", detail: lastError || "No video response" });
  res.status(upstream.status === 206 ? 206 : 200);
  res.setHeader("Content-Type", upstream.headers.get("content-type") || "video/mp4");
  res.setHeader("Accept-Ranges", upstream.headers.get("accept-ranges") || "bytes");
  res.setHeader("Cache-Control", "public, max-age=3600, s-maxage=3600");
  for (const h of ["content-length", "content-range", "last-modified", "etag"]) {
    const value = upstream.headers.get(h);
    if (value) res.setHeader(h, value);
  }
  if (!upstream.body) return res.end();
  const { Readable } = require("node:stream");
  Readable.fromWeb(upstream.body).pipe(res);
};