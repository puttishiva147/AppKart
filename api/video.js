const ALLOWED = new Set(["1JNPASndYRXYeE3vowKn_UCzFGW4S4Ov2","18Fg37vMdbUvA2SmPnylEFxSAMdrqJttF","1bg6RCOvey_Nt4s7QlALXf40ZqeQ4uNW3","1pbMsheRwqh__-FncvGy3z53X2jFx1kE2"]);
const UA="Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131 Mobile Safari/537.36";
const isMedia=r=>{const t=(r.headers.get("content-type")||"").toLowerCase();return r.ok&&(t.startsWith("video/")||t.includes("application/octet-stream")||t.includes("binary/octet-stream"));};
function cookies(r){return (r.headers.get("set-cookie")||"").split(/, (?=[^;,]+=)/).map(x=>x.split(";")[0]).filter(Boolean).join("; ");}
async function get(url,range,cookie){const h={"User-Agent":UA,"Accept":"video/mp4,video/*,application/octet-stream,*/*"};if(range)h.Range=range;if(cookie)h.Cookie=cookie;return fetch(url,{headers:h,redirect:"follow"});}
async function resolve(id,range){
 const first=await get("https://drive.google.com/uc?export=download&id="+encodeURIComponent(id),range);
 if(isMedia(first))return first;
 const cookie=cookies(first);
 const html=(first.headers.get("content-type")||"").includes("text/html")?await first.text():"";
 const token=((cookie.match(/download_warning[^=]*=([^;]+)/)||[])[1])||((html.match(/[?&]confirm=([0-9A-Za-z_-]+)/)||html.match(/name=["']confirm["']\s+value=["']([^"']+)/i)||html.match(/confirm=([0-9A-Za-z_-]+)/)||[])[1])||"";
 if(token){const r=await get("https://drive.usercontent.google.com/download?id="+encodeURIComponent(id)+"&export=download&confirm="+encodeURIComponent(token),range,cookie);if(isMedia(r))return r;await r.body?.cancel();}
 const direct=await get("https://drive.usercontent.google.com/download?id="+encodeURIComponent(id)+"&export=download&confirm=t",range,cookie);
 if(isMedia(direct))return direct;
 const detail=direct.status+" "+(direct.headers.get("content-type")||"unknown content type");await direct.body?.cancel();
 throw new Error("Drive returned "+detail+". The source must be shared as Anyone with the link.");
}
module.exports=async function(req,res){
 const id=String(req.query.id||"");if(!ALLOWED.has(id))return res.status(404).json({error:"Unknown AppKart video"});
 try{const up=await resolve(id,req.headers.range);res.status(up.status===206?206:200);res.setHeader("Content-Type",up.headers.get("content-type")||"video/mp4");res.setHeader("Content-Disposition","inline");res.setHeader("Accept-Ranges","bytes");res.setHeader("Cache-Control","public, max-age=1800, s-maxage=1800, stale-while-revalidate=3600");for(const h of ["content-length","content-range","last-modified","etag"]){const v=up.headers.get(h);if(v)res.setHeader(h,v);}if(!up.body)return res.end();const {pipeline}=require("node:stream");const {Readable}=require("node:stream");pipeline(Readable.fromWeb(up.body),res,e=>{if(e&& !res.headersSent)res.status(502).end("Video stream interrupted");});}
 catch(e){if(!res.headersSent)res.status(502).json({error:"Promotional video unavailable",detail:e.message});else res.end();}
};
module.exports.config={maxDuration:60};
