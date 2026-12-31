(()=>{"use strict";
const ROOT="./",CONFIG=ROOT+"ads.json";
const css=`
.ak-ad{width:min(1440px,calc(100% - 32px));margin:18px auto;position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,.9fr);gap:20px;align-items:center;padding:clamp(16px,3vw,26px);border:1px solid rgba(111,166,231,.22);border-radius:20px;background:radial-gradient(ellipse at 90% 10%,rgba(28,132,255,.17),transparent 40%),linear-gradient(125deg,#14243a,#101b2b 70%,#1c2634);color:#f3f7ff;box-shadow:0 16px 44px rgba(0,0,0,.2);overflow:hidden}
.ak-ad[data-placement="bottom"]{margin-top:28px;margin-bottom:24px}
.ak-ad-copy{min-width:0}.ak-ad-kicker{margin:0 0 7px;color:#8bc5ff;font-size:10px;font-weight:800;letter-spacing:.13em;text-transform:uppercase}
.ak-ad h2{margin:0;font:800 clamp(20px,3vw,29px)/1.12 Manrope,'DM Sans',sans-serif;letter-spacing:-.04em;color:#f5f8ff}
.ak-ad p.ak-ad-description{margin:9px 0 0;color:#b4c4d9;font-size:12px;line-height:1.65}
.ak-ad-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:15px}
.ak-ad-link{display:inline-flex;align-items:center;justify-content:center;min-height:38px;padding:0 13px;border:1px solid rgba(135,184,242,.25);border-radius:10px;background:rgba(255,255,255,.07);color:#dcecff;text-decoration:none;font-size:11px;font-weight:800}
.ak-ad-link.primary{background:linear-gradient(110deg,#0869ed,#168ff5);border-color:transparent;color:#fff}
.ak-ad-media{min-width:0;overflow:hidden;border:1px solid rgba(155,190,232,.22);border-radius:14px;background:#080e17;aspect-ratio:16/9;display:grid;place-items:center}
.ak-ad-media video{display:block;width:100%;height:100%;max-height:290px;object-fit:contain;background:#05080d}
.ak-ad-media a{display:grid;place-items:center;width:100%;height:100%;color:#dcecff;text-decoration:none;font-size:13px;font-weight:800}
.ak-ad[data-empty="true"]{display:none}
@media(max-width:700px){.ak-ad{grid-template-columns:1fr;gap:13px;width:calc(100% - 24px);margin:12px auto;padding:15px;border-radius:16px}.ak-ad-media video{max-height:210px}.ak-ad[data-placement="bottom"]{margin-top:20px}}
`;
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function slot(place){const el=document.createElement("section");el.className="ak-ad";el.dataset.placement=place;el.setAttribute("aria-label",place==="top"?"Top advertisement":"Bottom advertisement");el.dataset.empty="true";return el}
function render(el,items,place){if(!items.length)return;const item=items[Math.floor(Math.random()*items.length)];if(!item)return;el.dataset.empty="false";const video=item.video||(/^video\//i.test(item.type||""));const media=video?'<video controls playsinline preload="none" aria-label="'+esc(item.title||"Promotional video")+'"></video>': '<a href="'+esc(item.url||"#")+'" target="_blank" rel="noopener noreferrer">Explore '+esc(item.brand||item.title||"featured promotion")+' ↗</a>';
el.innerHTML='<div class="ak-ad-copy"><p class="ak-ad-kicker">'+esc(item.kicker||"Featured promotion")+'</p><h2>'+esc(item.title||item.brand||"Discover more")+'</h2><p class="ak-ad-description">'+esc(item.description||"Explore this featured product and its official destination.")+'</p><div class="ak-ad-actions">'+(item.url?'<a class="ak-ad-link primary" href="'+esc(item.url)+'" target="_blank" rel="noopener noreferrer">'+esc(item.cta||"Explore ↗")+'</a>':"")+'</div></div><div class="ak-ad-media">'+media+'</div>';
if(video){const v=el.querySelector("video");v.src=item.video;v.load()}
}
async function start(){if(document.getElementById("ak-ad-style"))return;const style=document.createElement("style");style.id="ak-ad-style";style.textContent=css;document.head.append(style);
let data={campaigns:[]};try{const r=await fetch(CONFIG,{cache:"no-cache"});if(r.ok)data=await r.json()}catch{}
let campaigns=Array.isArray(data.campaigns)?data.campaigns:[];
// Any catalogue preview video is automatically eligible for both placements.
try{const r=await fetch(ROOT+"apps.json",{cache:"no-cache"});if(r.ok){const apps=await r.json();for(const app of apps){if(app.previewVideo&&!campaigns.some(c=>c.video===app.previewVideo)){campaigns.push({brand:app.name,title:app.name+" · Product preview",kicker:"Featured product",description:app.summary||"Discover "+app.name+".",video:app.previewVideo,url:app.officialWebsite||app.publicRepository||app.repo,cta:"Explore "+app.name+" ↗"})}}}}catch{}
const header=document.querySelector("header");const footer=document.querySelector("footer");const main=document.querySelector("main");
const top=slot("top"),bottom=slot("bottom");
if(header)header.insertAdjacentElement("afterend",top);else if(main)main.insertAdjacentElement("beforebegin",top);else document.body.prepend(top);
if(footer)footer.insertAdjacentElement("beforebegin",bottom);else if(main)main.insertAdjacentElement("afterend",bottom);else document.body.append(bottom);
render(top,campaigns,"top");render(bottom,campaigns,"bottom");
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
})();