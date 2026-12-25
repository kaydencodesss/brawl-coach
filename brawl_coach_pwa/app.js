const $=id=>document.getElementById(id);
const tabs=[...document.querySelectorAll(".tab")];
tabs.forEach(b=>b.addEventListener("click",()=>{tabs.forEach(x=>x.classList.toggle("active",x===b));document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("active",p.id===b.dataset.tab));}));
const STORE="brawlcoach_stats_v1";
let stats=JSON.parse(localStorage.getItem(STORE)||"[]");
const parseNames=s=>s.split(/[\n,;]+/).map(x=>x.trim()).filter(Boolean);
function norm(s){return s.toLowerCase().replace(/[^a-z0-9]/g,"")}
function showStatus(t){$("ocrstatus").textContent=t}
$("clear").onclick=()=>{["bans","allies","enemies"].forEach(x=>$(x).value="");$("results").innerHTML='<div class="empty"><div class="spark">✦</div><b>Board cleared</b></div>';};
$("choose").onclick=()=>$("shot").click();
let selectedImage=null;
$("shot").onchange=e=>{const f=e.target.files[0];if(!f)return;selectedImage=f;$("preview").src=URL.createObjectURL(f);$("preview").hidden=false;showStatus("Screenshot loaded. Starting local text recognition…");runOCR(f);};
async function runOCR(file){
 try{
  if(!window.Tesseract){await loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js");}
  showStatus("Loading OCR engine…");
  const result=await Tesseract.recognize(file,"eng",{logger:m=>{if(m.status==="recognizing text")showStatus("Reading screenshot: "+Math.round(m.progress*100)+"%");}});
  const words=(result.data.text||"").split(/\n/).map(s=>s.trim()).filter(Boolean);
  const roster=knownBrawlers();
  const found=[];
  for(const line of words){const hit=roster.find(n=>norm(line).includes(norm(n))||norm(n).includes(norm(line))&&norm(line).length>3);if(hit&&!found.includes(hit))found.push(hit);}
  showStatus(found.length?("Possible names: "+found.join(", ")+". Check and assign them manually below."): "OCR finished, but no confident brawler names were found. Enter picks manually.");
  if(found.length){const target=prompt("Possible brawlers detected. Edit the comma-separated names to assign them to the correct ban/pick fields:",found.join(", "));if(target!==null){const vals=parseNames(target);const field=prompt("Where should these names go? Type bans, allies, or enemies.","allies");if(["bans","allies","enemies"].includes((field||"").toLowerCase()))$(field.toLowerCase()).value=vals.join(", ");}}
 }catch(e){showStatus("OCR could not start. Check your internet connection or enter picks manually.");}
}
function loadScript(src){return new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s);});}
function knownBrawlers(){return ["8-Bit","Amber","Angelo","Ash","Barley","Bea","Belle","Berry","Bibi","Bo","Bonnie","Brock","Bull","Buster","Buzz","Byron","Carl","Charlie","Chester","Chuck","Clancy","Colette","Colt","Cordelius","Crow","Darryl","Doug","Draco","Dynamike","Edgar","El Primo","Emz","Eve","Fang","Finx","Frank","Gale","Gene","Gigi","Grom","Griff","Gus","Hank","Jacky","Jae-yong","Janet","Jessie","Kit","Larry & Lawrie","Leon","Lily","Lola","Lou","Maisie","Mandy","Max","Meeple","Meg","Melodie","Mico","Mina","Moe","Mortis","Mr. P","Nani","Nita","Otis","Pam","Pearl","Penny","Pierce","Piper","Poco","R-T","Rico","Rosa","R-T","Sam","Sandy","Shade","Shelly","Spike","Sprout","Squeak","Stu","Surge","Tara","Tick","Willow","Ziggy","Juju","Kaze","Lumi","Meeple","Ollie","Trunk","Finx","Glowbert","Mandy","Najia","Sirius","Sprocket","Vince","Cosmo","Wendy","Ruby","Rey","Thunder Frogs"];}
function rowScore(d){
 const wr=Number(d.win_rate),pr=Number(d.pick_rate),n=Number(d.sample_size);
 if(!Number.isFinite(wr)||!Number.isFinite(n)||n<=0)return null;
 const baseline=50;
 const confidence=n/(n+250);
 const adjusted=baseline+(wr-baseline)*confidence;
 return {adjusted,wr,pr:Number.isFinite(pr)?pr:null,n};
}
function analyze(){
 const map=$("map").value.trim(),mode=$("mode").value,rank=$("rank").value,phase=$("phase").value;
 if(!map){alert("Enter the current map first.");return;}
 const bans=parseNames($("bans").value),allies=parseNames($("allies").value),enemies=parseNames($("enemies").value);
 const used=new Set([...bans,...allies,...enemies].map(norm));
 const candidates=stats.filter(x=>norm(x.map)===norm(map)&&norm(x.mode)===norm(mode)&&(!x.rank||norm(x.rank)===norm(rank))).map(x=>({...x,score:rowScore(x)})).filter(x=>x.score&&!used.has(norm(x.brawler))).sort((a,b)=>b.score.adjusted-a.score.adjusted);
 let html=`<div class="result-card"><p class="eyebrow">DRAFT READOUT</p><h3>${escapeHTML(map)} · ${escapeHTML(mode)}</h3><p class="muted">Your team: ${allies.length}/3 · Enemy: ${enemies.length}/3 · Bans: ${bans.length}</p><p class="muted">Rank filter: ${escapeHTML(rank)}. Excluded ${used.size} already-selected brawlers.</p></div>`;
 if(candidates.length){
  html+='<div class="result-card"><p class="eyebrow">DATA-BACKED CANDIDATES</p><h3>Best available by adjusted win rate</h3>';
  candidates.slice(0,8).forEach((x,i)=>{html+=`<div class="rec"><div><b>${i+1}. ${escapeHTML(x.brawler)}</b><div class="muted tiny">Raw WR ${x.score.wr.toFixed(1)}% · ${x.score.n.toLocaleString()} matches${x.score.pr===null?"":" · Pick "+x.score.pr.toFixed(1)+"%"}</div></div><div class="score">${x.score.adjusted.toFixed(1)}%</div></div>`;});
  html+='<p class="muted tiny">Adjusted rate shrinks low-sample results toward 50%. This is a candidate ranking, not a guaranteed win probability or full counter model.</p></div>';
 }else{
  html+='<div class="result-card"><p class="eyebrow">STATISTICS NOT CONNECTED</p><h3>No verified dataset for this map/mode/rank yet.</h3><p class="muted">Import a CSV in Data & sources to enable statistical recommendations. This app deliberately does not invent win rates or claim unverified counters.</p></div>';
 }
 if(enemies.length||allies.length){
  html+='<div class="result-card"><p class="eyebrow">COMPOSITION CHECK</p><h3>Draft context captured</h3><p class="muted">Enemy picks: '+enemies.map(escapeHTML).join(", ")+'<br>Your picks: '+allies.map(escapeHTML).join(", ")+'</p><p class="muted tiny">Counter and synergy scores will appear once a matchup dataset is imported. No unsupported counter claims are made in this build.</p></div>';
 }
 $("results").innerHTML=html;
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("analyze").onclick=analyze;
$("import").onclick=async()=>{const f=$("csv").files[0];if(!f){alert("Choose a CSV file first.");return;}const text=await f.text();const lines=text.trim().split(/\r?\n/);const headers=lines.shift().split(",").map(x=>x.trim().toLowerCase());const required=["map","mode","brawler","win_rate","pick_rate","sample_size"];if(!required.every(x=>headers.includes(x))){$("importstatus").textContent="CSV missing required columns: "+required.join(", ");return;}stats=lines.map(line=>{const cols=line.split(",");const o={};headers.forEach((h,i)=>o[h]=(cols[i]||"").trim());return o;}).filter(x=>x.map&&x.mode&&x.brawler);localStorage.setItem(STORE,JSON.stringify(stats));$("importstatus").textContent=`Imported ${stats.length} rows locally. Verify source, date range, and rank methodology.`;};
$("export").onclick=()=>{const blob=new Blob([JSON.stringify(stats,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="brawl-coach-stats.json";a.click();URL.revokeObjectURL(a.href);};
$("reset").onclick=()=>{if(confirm("Delete locally stored stats and clear this app's saved data?")){localStorage.removeItem(STORE);stats=[];location.reload();}};
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
