'use strict';
const $=id=>document.getElementById(id);
const html=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key=s=>String(s??'').toLowerCase().replace(/[^a-z0-9]/g,'');
const paths={
 draft:'M3 4h7v16H3zM14 4h7v6h-7zM14 14h7v6h-7z',
 swords:'M3 3l4 1 12 13-2 2L4 7zM15 20l5-5M19 19l2 2M14.5 8.5 19 4l2-1-1 4-3.8 4M9 14l-5 5M4 15l5 5M5 19l-2 2',
 hub:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 player:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-1a8 6 0 0 1 16 0v1',
 target:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 1v5M12 18v5M1 12h5M18 12h5M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 tiers:'M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5',
 plan:'M3 3h6v6H3zM16 4l5 5M21 4l-5 5M3 16l5 5M8 16l-5 5M11 19h5q3 0 3-3v-3m-3 3 3-3 3 3',
 trend:'M2 18l7-8 4 4 9-10M15 4h7v7',chart:'M3 20V4M3 20h18M8 16v-5M13 16V6M18 16V9',
 gear:'M12 2 3 7v10l9 5 9-5V7ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 news:'M4 3h16v18H4zM8 8h8M8 12h8M8 16h4',
 pulse:'M2 12h5l3-8 4 16 3-8h5',

 map:'M3 5 9 3l6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16',
 shield:'M12 2 4 5v6q0 7 8 11 8-4 8-11V5ZM9 11l2 2 4-4',
 star:'M12 2l3 6.5 7 .9-5 5 .9 7-5.9-3.2-6.1 3.2 1-7-5-5L9 8.5Z',
 settings:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 swap:'M3 7h17l-4-4M21 17H4l4 4',undo:'M8 4 3 9l5 5M4 9h10a6 6 0 0 1 0 12h-3',
 reset:'M4 4v6h6M4 10a8.5 8.5 0 1 1 0 5',trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7',
 bolt:'M14 2 4 14h7l-1 8 10-13h-7z',filter:'M3 6h18M6 12h12M9 18h6',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
 x:'M5 5l14 14M19 5 5 19',plus:'M5 12h14M12 5v14',right:'m9 5 7 7-7 7',ban:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M6 6l12 12'
};
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon)));
const modes={
 'Knockout':["Belle's Rock","Goldarm Gulch","Out in the Open","New Horizons","Flaring Phoenix","Deep End","Hard Lane"],
 'Gem Grab':['Hard Rock Mine','Double Swoosh','Gem Fort','Undermine','Crystal Arcade','Last Stop','Sneaky Sneak'],
 'Brawl Ball':['Backyard Bowl','Center Stage','Super Beach','Pinball Dreams','Sneaky Fields','Triple Dribble','Penalty Kick'],
 'Bounty':['Shooting Star','Canal Grande','Hideout','Layer Cake','Snake Prairie','Dry Season'],
 'Hot Zone':['Dueling Beetles','Ring of Fire','Parallel Plays','Open Business','Split'],
 'Heist':['Safe Zone','Kaboom Canyon','Hot Potato','Bridge Too Far','Pit Stop','Open Safe'],
 'Wipeout':['Shooting Star','Slayer’s Paradise','Infinite Doom'],'Other':[]
};
// Community season snapshot, December 2026. See README for sources and limits.
// Fields: mode, map, Brawlify ID, tactical label, featured name, sample size, reported win rate.
const featuredMaps=[
["Gem Grab","Double Swoosh",15000115,"Bushes","bolt",4024,58],
["Gem Grab","Gem Fort",15000010,"Chokes","bolt",3343,57.8],
["Gem Grab","Hard Rock Mine",15000007,"Mixed","bolt",2176,55.4],
["Gem Grab","Undermine",15000011,"Mixed","bolt",2820,56.9],
["Heist","Bridge Too Far",15000072,"Open","nori",31541,57.3],
["Heist","Hot Potato",15000053,"Walls","bibi",12902,58.1],
["Heist","Kaboom Canyon",15000018,"Lanes","nori",32932,57.6],
["Heist","Safe Zone",15000019,"Open","bea",2214,57.9],
["Bounty","Dry Season",15000083,"Open","mr. p",27850,56.9],
["Bounty","Hideout",15000022,"Lanes","bolt",5261,56],
["Bounty","Layer Cake",15000082,"Walls","mr. p",26828,56.9],
["Bounty","Shooting Star",15000005,"Open","mr. p",21464,56.4],
["Brawl Ball","Center Stage",15000132,"Bushes","jacky",1668,57.2],
["Brawl Ball","Pinball Dreams",15000118,"Walls","trunk",642,57.2],
["Brawl Ball","Sneaky Fields",15000050,"Bushes","bea",1507,59.9],
["Brawl Ball","Triple Dribble",15000025,"Walls","thunder frogs",14198,58.8],
["Hot Zone","Dueling Beetles",15000306,"Chokes","chuck",15299,59.1],
["Hot Zone","Open Business",15000292,"Walls","hank",6429,60.9],
["Hot Zone","Parallel Plays",15000293,"Walls","chuck",14625,58.9],
["Hot Zone","Ring of Fire",15000300,"Lanes","chuck",14666,60.3],
["Knockout","Belle's Rock",15000368,"Walls","thunder frogs",17168,56.8],
["Knockout","Flaring Phoenix",15000440,"Mixed","edgar",30698,57],
["Knockout","New Horizons",15000703,"Mixed","thunder frogs",14254,55.1],
["Knockout","Out in the Open",15000548,"Open","brock",60474,55.6]
].map(([mode,name,id,terrain,featured,count,rate])=>({mode,name,id,terrain,featured,count,rate}));

const glyphs=[
'M4 16V8L10 2H22L28 8V16L24 21V28H8V21ZM8 10V16H14V13ZM24 10V16H18V13ZM12 24V28H14V24ZM18 24V28H20V24Z',
'M2 12 8 4H24L30 12 16 29ZM7 12 16 23 25 12 21 8H11Z',
'M16 2A14 14 0 1 0 16.01 2ZM16 9 23 14 20 22H12L9 14Z',
'M16 1 20 11 31 12 22 19 25 30 16 24 7 30 10 19 1 12 12 11Z',
'M16 2A14 14 0 1 0 16.01 2ZM16 6A10 10 0 1 0 16.01 6ZM16 10A6 6 0 1 0 16.01 10Z',
'M3 4H29V28H3ZM7 8V24H25V8ZM16 10A6 6 0 1 0 16.01 10ZM16 14A2 2 0 1 0 16.01 14Z',
'M3 7 7 3 16 12 25 3 29 7 20 16 29 25 25 29 16 20 7 29 3 25 12 16Z','M16 2 30 16 16 30 2 16Z'];
function glyph(m){return '<svg class="mode" viewBox="0 0 32 32"><path fill="#faf5ff" fill-rule="evenodd" d="'+glyphs[Object.keys(modes).indexOf(m)]+'"/></svg>'}
function read(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{notify('Storage full. Changes may only last this session.')}}
let timer;
function notify(msg){$('toast').textContent=msg;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2750)}
let catalog=starter.slice(),roster=[],byId=new Map(),maps=read('bc_maps',[]),stats=read('brawlcoach_stats_v1',[]),log=[];
let state=read('bc2',{mode:'Knockout',map:"Belle's Rock",first:true,slots:Array(12).fill(null),target:0,rank:'Blend'});
let role='All',rarity='All',sort='Name',images=read('bc_art',true),source='Bundled roster';
let quick=false,available=read('bc_free',false),recent=read('bc_recent',[]),pinned=read('bc_pins',[]),historyMaps=read('bc_recent_maps',[]),useSample=false,weight=read('bc3weight',true);
function populate(extra){
 const rows=new Map(starter.map(row=>[row[0],row]));
 for(let a of extra)if(Array.isArray(a)&&Number.isInteger(a[0])&&a[0]>=16000000&&a[0]<17000000&&a.slice(1).length===3&&a.slice(1).every(x=>typeof x==='string'&&x.length&&x.length<60)){
 if(!rows.has(a[0])||key(rows.get(a[0])[1])===key(a[1])) rows.set(a[0],a);
 }
 catalog=[...rows.values()];roster=catalog.map(([id,name,rarity,role])=>({id,name,rarity,role})).sort((a,b)=>a.name.localeCompare(b.name,'en'));
 byId=new Map(roster.map(b=>[b.id,b]));
}
populate(read('bc_roster',[]));
const CDN='https://cdn.brawlify.com/';
document.addEventListener('error',e=>{if(e.target.tagName==='IMG'&&e.target.dataset.art!==undefined)e.target.remove()},true);
function face(b,lazy=false){
 return '<div class="face" style="--h:'+([266,225,319,186,13,255,285,342][b.id%8])+ '"><span>'+html(b.name.slice(0,2).toUpperCase())+'</span>'+(images?'<img data-art alt="" '+(lazy?'loading="lazy" ':'')+'referrerpolicy="no-referrer" src="'+CDN+'brawlers/borderless/'+b.id+'.png">':'')+'</div>'
}
const order=()=>state.first?[6,9,10,7,8,11]:[9,6,7,10,11,8];
function label(i){return i<0?'Draft complete':i<6?'Ban '+(i+1):(i<9?'Your team':'Opponent')+' · Pick '+(order().indexOf(i)+1)}
function nextPick(){return order().find(i=>!state.slots[i])??-1}
function remember(){log.push(JSON.stringify(state));if(log.length>64)log.shift()}
function change(fn){
 remember();
 const before=JSON.stringify([state.slots,state.mode,state.map,state.first]);
 fn();
 if(state.session&&before!==JSON.stringify([state.slots,state.mode,state.map,state.first]))registerBoard();
 draw()
}
function draftKey(i){return JSON.stringify([state.mode,state.map,state.first,...state.slots.slice(0,6),...order().slice(0,order().indexOf(i)).map(x=>state.slots[x])])}
function pickHistory(){
 return [6,7,8].map(i=>{const d=state.decisions?.[i];return d&&d.id===state.slots[i]&&d.before===draftKey(i)?d:null}).filter(Boolean)
}
// V3.7. Snapshot before a choice, then match a finished board locally.
// No participant tags or names from battle teams are stored.
function captureDecision(i,id){
 const options=analysis(),chosen=options.find(x=>x.b.id===id);
 if(!chosen)return null;
 const noForm=options.slice().sort((a,b)=>Number(a.unsafe)-Number(b.unsafe)||b.beforeForm-a.beforeForm||a.b.name.localeCompare(b.b.name)).slice(0,3).map(x=>x.b.id);
 return {v:'4.0',stage:reply40(i).title,coverage:chosen.evidence.notes||'Tactical estimate',noForm,personalDelta:chosen.personalDelta,before:draftKey(i),id,top:options.slice(0,3).map(x=>x.b.id),
  position:order().indexOf(i)+1,rank:state.rank,level:chosen.evidence.level,
  basis:chosen.rows.length?'CSV':chosen.extra&&chosen.primary?'Two sources':chosen.primary?'BrawlZone':chosen.extra?'Ninja':'Tactical',
  reason:chosen.why[0]||chosen.b.role,risk:chosen.risks.at(-1)||'',at:Date.now()}
}
function startBoard(){
 const owner=read('bc3tag','');
 state.session={id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2),owner};
 state.decisions={}
}
function registerBoard(){
 const run=state.session;
 if(!run?.owner||read('bc3tag','')!==run.owner)return;
 const p=storedPlayer(run.owner);
 const boards=p.boards||[],old=boards.find(d=>d.id===run.id);
 if(old?.dismissed||old?.locked||old&&matchBoards(p).links.some(g=>g.boardId===old.id))return;
 const choices=pickHistory().filter(d=>['3.7','3.8','3.9','4.0'].includes(d.v));
 const complete=state.slots.slice(6).every(Boolean)&&choices.length===3;
 if(!old&&!complete)return;
 const rest=boards.filter(d=>d.id!==run.id);
 if(complete){
  const t=old?.t||Date.now();
  if(choices.every(d=>d.at<=t&&t-d.at<10*60000)){
   rest.unshift({id:run.id,t,map:state.map,mode:state.mode,choices,
    allies:state.slots.slice(6,9),enemies:state.slots.slice(9)})
  }
 }
 p.boards=rest.slice(0,160);
 save('player3_'+run.owner,p)
}
function battleTimeMs(stamp){
 const s=String(stamp).replace(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})/,'$1-$2-$3T$4:$5:$6');
 if(!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)$/.test(s))return NaN;
 return Date.parse(s)
}
const sideKey=ids=>ids.slice().sort((a,b)=>a-b).join('.');
function battlePick(x){
 const b=x?.brawler,n=typeof b==='string'?b:b?.name;
 const named=n&&findB(n),numbered=byId.get(Number(b?.id));
 if(b?.id!=null&&(!numbered||named&&named.id!==numbered.id))return;
 return numbered||named
}
function battleBoard(item,id){
 const b=item.battle,teams=b.teams;
 if(!id||!trackedRanked([b]).length||!item.event?.map||!key(item.event.map)||!key(b.mode||item.event.mode)||!Array.isArray(teams)||teams.length!==2||!teams.every(x=>Array.isArray(x)&&x.length===3))return;
 const group=teams.flat(),me=group.find(x=>x?.tag&&cleanTag(x.tag)===id);
 if(!me||group.filter(x=>x?.tag&&cleanTag(x.tag)===id).length!==1)return;
 const tags=group.filter(x=>x?.tag).map(x=>cleanTag(x.tag));
 if(new Set(tags).size!==tags.length)return;
 const names=group.map(x=>battlePick(x)?.id);
 if(!names.every(Boolean)||new Set(names).size!==6)return;
 const own=teams[0].includes(me)?0:1;
 const side=n=>sideKey(names.slice(n*3,n*3+3));
 return {mode:key(b.mode||item.event.mode),allies:side(own),enemies:side(1-own),id:names[group.indexOf(me)]}
}
function matchBoards(p){
 if(!p.boards?.length)return {links:[],waiting:[]};
 const index=new Map();
 for(const g of trackedRanked(p.games)){
  if(!g.board||!g.origin)continue;
  const group=[key(g.map),g.board.mode,g.board.allies,g.board.enemies].join('|');
  if(!index.has(group))index.set(group,[]);
  index.get(group).push(g)
 }
 const drafts=(p.boards||[]).filter(d=>!d.dismissed);
 const taken=new Set(drafts.map(d=>d.locked).filter(Boolean));
 const links=[],waiting=[],counts=new Map();
 const rows=drafts.map(d=>{
  const group=[key(d.map),key(d.mode),sideKey(d.allies),sideKey(d.enemies)].join('|');
  const hits=(index.get(group)||[]).filter(g=>{
   const t=battleTimeMs(g.t);
   return t>=Math.floor(d.t/1000)*1000&&t<=d.t+20*60000&&t<=Date.now()&&
    d.choices.some(x=>x.id===g.board.id)
  });
  for(const g of hits)counts.set(g.t,(counts.get(g.t)||0)+1);
  return {d,hits}
 });
 for(const {d,hits} of rows){
  const selected=d.locked?hits.find(g=>g.t===d.locked):hits.length===1&&counts.get(hits[0].t)===1&&!taken.has(hits[0].t)?hits[0]:null;
  if(selected){
   links.push({t:battleTimeMs(selected.t),r:selected.r,map:d.map,mode:d.mode,origin:selected.origin,
    boardId:d.id,pick:d.choices.find(x=>x.id===selected.board.id),confirmed:!!d.locked});
  }else waiting.push({d,hits:hits.filter(g=>!taken.has(g.t))})
 }
 return {links:links.sort((a,b)=>b.t-a.t),waiting}
}
function boardNotice(){
 const tag=read('bc3tag','');
 if(!tag)return 'For automatic matching, select your tag in Player before your next draft.';
 const p=storedPlayer(tag);
 if(state.session?.owner!==tag||!p.boards?.some(d=>d.id===state.session.id&&!d.dismissed))return 'No automatic link for this board. Use the manual log or start a new draft and enter the picks in order.';
 return matchBoards(p).links.some(g=>g.boardId===state.session.id)?'Battle linked. See Draft performance.':'Draft saved locally for #'+tag+'. Sync or import after the match.'
}
function matchSummary(p){
 const {links,waiting}=matchBoards(p);
 const reviews=waiting.filter(row=>row.hits.length).length;
 return p.boards?.length?' Draft performance · '+links.length+' linked'+(reviews?' · '+reviews+' need review':'')+'.':''
}
// Outcome review uses frozen recommendations only. Never reconstruct a suggestion from a later battle.
function decisions39(rows){
 const seen=new Set();
 return rows.filter(g=>{
  if(!g.boardId||seen.has(g.boardId)||!['victory','defeat'].includes(g.r)||!g.pick?.id||g.pick.top?.length!==3||!Number.isFinite(g.t)||g.t>Date.now())return false;
  seen.add(g.boardId);return true
 })
}
function rate39(a){
 const w=a.filter(g=>g.r==='victory').length,n=a.length;
 if(!n)return {n,w,text:'No decisions'};
 const p=w/n,z=1.96,k=z*z/n,mid=(p+k/2)/(1+k),half=z*Math.sqrt((p*(1-p)+k/4)/n)/(1+k);
 return {n,w,p,text:w+'W '+(n-w)+'L · '+(100*p).toFixed(1)+'%',range:Math.round(100*(mid-half))+'–'+Math.round(100*(mid+half))+'%'}
}
function mapReview39(data){
 const maps=new Map(),report=[];
 for(const g of data){
  if(!g.pick.top.includes(g.pick.id)||!key(g.map)||!key(g.mode))continue;
  const k=[g.pick.v,key(g.mode),key(g.map)].join('|');
  if(!maps.has(k))maps.set(k,[]);
  maps.get(k).push(g)
 }
 for(const games of maps.values()){
  games.sort((a,b)=>a.t-b.t);
  for(const id of new Set(games.map(g=>g.pick.id))){
   const own=games.filter(g=>g.pick.id===id),others=games.filter(g=>g.pick.id!==id);
   const sample=rate39(own),base=rate39(others);
   const split=Math.floor(own.length/2),early=rate39(own.slice(0,split)),late=rate39(own.slice(split));
   const days=new Set(own.map(g=>new Date(g.t).toDateString())).size;
   const ready=days>=3&&sample.n>=8&&base.n>=10;
   const gap=ready?Math.round(1000*(sample.p-base.p))/10:null;
   const flag=ready&&10*(base.w*sample.n-sample.w*base.n)>=sample.n*base.n&&early.p<base.p&&late.p<base.p;
   const g=own[0];
   report.push({id,map:g.map,mode:g.mode,v:g.pick.v,days,sample,base,early,late,gap,ready,flag})
  }
 }
 return report.sort((a,b)=>Number(b.flag)-Number(a.flag)||Number(b.ready)-Number(a.ready)||(a.gap??0)-(b.gap??0)||b.sample.n-a.sample.n)
}
function outcomes39(rows){
 const data=decisions39(rows),rank=g=>g.pick.top.indexOf(g.pick.id);
 const groups=[['First choice',data.filter(g=>rank(g)===0)],['Second or third',data.filter(g=>rank(g)>0)],['Outside top 3',data.filter(g=>rank(g)<0)]];
 const top=rate39(data.filter(g=>rank(g)>=0)),other=rate39(groups[2][1]);
 const compare=top.n>=10&&other.n>=10;
 const diff=compare?Math.round(1000*(top.p-other.p))/10:0;
 const report=mapReview39(data),alerts=report.filter(x=>x.flag),ready=report.filter(x=>x.ready);
 const newer=data.filter(g=>Array.isArray(g.pick.noForm)),shift=newer.filter(g=>g.pick.noForm.join()!==g.pick.top.join());
 const card=x=>'<details class="review37"><summary>'+html(byId.get(x.id)?.name||'Unknown')+' · '+html(x.map)+' · '+x.sample.text+'</summary>'+
 '<small>V'+html(x.v)+' · '+html(x.mode)+' · '+x.days+' play days</small>'+
 line('Other top 3 picks',x.base.text)+
 (x.ready?line('Gap',x.gap+' pp')+line('Earlier half',x.early.text)+line('Later half',x.late.text):
 '<p>Still needed · '+[x.sample.n<8?8-x.sample.n+' more picks here':'',x.base.n<10?10-x.base.n+' other top 3 picks':'',x.days<3?3-x.days+' more play days':''].filter(Boolean).join(' · ')+'</p>')+
 '</details>';
 return '<section class="results37 outcome39"><small>TOP 3 WIN RATE · '+top.n+' DECISIONS</small><h3>'+top.text+'</h3>'+
 (top.n?'<small>95% interval · '+top.range+(top.n<20?' · Small sample':'')+'</small>':'<p>Complete a draft in order with your tag selected, then sync after playing. Battle logs alone cannot tell us what Coach suggested.</p>')+
 groups.map(([label,list])=>{const r=rate39(list);return line(label,r.text)+(r.n?'<meter min="0" max="100" aria-label="'+label+' win percentage" value="'+100*r.p+'"></meter>':'')}).join('')+
 '<p>'+(compare?'Top 3 vs outside · '+(diff>0?'+':'')+diff+' percentage points.':'Comparison unlocks at 10 decisions per group.')+' '+(rows.length-data.length)+' skipped. Draws and duplicate or incomplete records stay out. These are observed outcomes, not proof that advice caused a win.</p></section>'+
 '<h3>Map watchlist · '+alerts.length+'</h3>'+
 (alerts.length?alerts.map(card).join(''):'<p>'+(ready.length?'No repeated shortfall in the comparisons available.':'Collecting results for same-map comparisons.')+'</p>')+
 '<details><summary>Review progress · '+report.length+' map and brawler pairs</summary><p>Each comparison uses your other top 3 choices on that map, mode and Coach version. A review flag needs 8 decisions across 3 days, 10 comparison games, a gap of at least 10 percentage points and both chronological halves below the comparison rate. Flags prompt review only. Opponents and pick order can differ.</p>'+
 report.filter(x=>!x.flag).map(card).join('')+'</details>'+
 '<details><summary>Did personal form change the list?</summary><p>V3.9 and later save a second ranking with recent form removed and power levels unchanged. The game result belongs only to the pick you played.</p>'+
 line('Top 3 order changed',shift.length+' of '+newer.length)+line('Played a new entry',rate39(shift.filter(g=>rank(g)>=0&&!g.pick.noForm.includes(g.pick.id))).text)+
 '<p>The 95% Wilson interval shows uncertainty in the observed top 3 win rate. Games from the same session can be correlated.</p></details>'
}
function reportRows(rows){
 const tagged=rows.filter(g=>['3.7','3.8','3.9','4.0'].includes(g.pick?.v));
 const group=(name,fn)=>{const items=tagged.filter(fn);return line(name,items.length?totals(items):'—')};
 const split=fn=>[...new Set(tagged.map(fn))].map(k=>group(html(k),g=>fn(g)===k)).join('');
 return '<small>'+tagged.length+(tagged.length===1?' recorded pick':' recorded picks')+' · '+html(totals(tagged))+'</small>'+outcomes39(tagged)+
 (tagged.length?'<details><summary>Pick order &amp; evidence</summary>'+group('First pick',g=>g.pick.position===1)+group('Picks 2–5',g=>g.pick.position>1&&g.pick.position<6)+group('Last pick',g=>g.pick.position===6)+split(g=>g.pick.level+' confidence')+split(g=>g.pick.rank+' setting')+split(g=>g.pick.stage||'Earlier engine')+'</details>'+
 '<details><summary>By map &amp; brawler</summary>'+split(g=>g.map)+split(g=>byId.get(g.pick.id)?.name||'Unknown')+'</details>':'')+
 '<h3>Pick history</h3>'+(tagged.slice(0,30).map(g=>{
  const x=g.pick,b=byId.get(x.id);
  return '<details class="review37"><summary>'+html(b?.name||'Unknown')+' · '+html(g.map)+' · '+html(g.r)+'</summary>'+
  '<small>'+dateLabel(g.t)+' · Pick '+x.position+' · '+html(x.rank)+' · '+(g.confirmed?'User linked':html(g.origin||'Manual'))+'</small>'+
  (x.stage?'<small>'+html(x.stage)+' · '+html(x.coverage)+'</small>':'')+'<p>Top 3 · '+html(x.top.map(i=>byId.get(i)?.name||'?').join(' / '))+'</p><p>'+html(x.level+' confidence · '+x.basis+' · '+x.reason)+'</p>'+
  (x.personalDelta?'<p>Personal fit · '+(x.personalDelta>0?'+':'')+html(x.personalDelta)+'</p>':'')+(x.risk?'<p class="risk">'+html(x.risk)+'</p>':'')+(x.noForm&&x.noForm.join()!==x.top.join()?'<p>Without recent form · '+html(x.noForm.map(i=>byId.get(i)?.name||'?').join(' / '))+'</p>':'')+(g.boardId&&g.origin?'<button class="outline" data-hide37="'+html(g.boardId)+'">Exclude this draft</button>':'')+'</details>'
 }).join('')||'<p>Enter all six picks in order with a saved tag, then sync or import the battle log. You can also tag your own result under Player.</p>')
}
function performancePanel(source='',scope='Last 28 days',version='All versions'){
 const tag=read('bc3tag',''),p=storedPlayer(tag),{links,waiting}=matchBoards(p);
 const manual=p.manual.filter(g=>['3.7','3.8','3.9','4.0'].includes(g.pick?.v));
 source=source||(links.some(x=>x.origin==='Synced')?'Synced':links.length?'Imported':manual.length||!tag?'Manual':'Synced');
 const pool=source==='Manual'?manual:links.filter(x=>x.origin===source);
 const rows=pool.filter(x=>(version==='All versions'||'V'+x.pick.v===version)&&(scope==='All time'||(scope==='This map'?key(x.map)===key(state.map)&&key(x.mode)===key(state.mode):x.t>=Date.now()-(scope==='Last 7 days'?7:28)*864e5)));
 const pendingRows=waiting.filter(({d,hits})=>hits.length||Date.now()-d.t<864e5);
 const review=waiting.filter(x=>x.hits.length);
 lab('Draft performance','<div class="row"><b>'+html(tag?'#'+tag:'Guest')+'</b><div class="grow"></div><button id="goPlayer37" class="outline">Player &amp; sync</button></div>'+
 '<div class="tabs">'+['Synced','Imported','Manual'].map(s=>'<button data-source37="'+s+'" class="'+(source===s?'active':'')+'">'+s+' · '+(s==='Manual'?manual.length:links.filter(x=>x.origin===s).length)+'</button>').join('')+'</div>'+
 '<div class="filters39">'+select('scope37','Show results',['Last 28 days','Last 7 days','This map','All time'],scope)+select('version39','Coach version',['All versions','V4.0','V3.9','V3.8','V3.7'],version)+'</div>'+
 '<small>'+(source==='Manual'?'Self-reported results with a tagged pick.':source==='Imported'?'Matched to imported logs. Files cannot be independently verified.':'Matches from provider sync only.')+' Each source is separate. Tabs count all saved results. This map covers all saved dates.</small>'+
 (tag?'<details'+(review.length?' open':'')+'><summary>'+pendingRows.length+' pending · '+review.length+' need review</summary>'+
 '<p>Automatic links require the same player, map, mode and both teams in a Ranked battle within 20 minutes after a complete draft. Multiple matches require you to choose one. Each draft counts once. Unmatched boards appear for 24 hours.</p>'+
 [...review,...pendingRows.filter(x=>!x.hits.length)].map(({d,hits})=>'<p><b>'+html(d.map)+'</b> · '+dateLabel(d.t)+'</p>'+
 hits.map(g=>'<button class="outline" data-choose37="'+html(d.id)+'" data-game37="'+html(g.t)+'">Link '+html(g.origin)+' · '+dateLabel(battleTimeMs(g.t))+' · '+html(g.brawler)+' · '+html(g.r)+'</button>').join('')+
 '<button class="outline" data-hide37="'+html(d.id)+'">Exclude this draft</button>').join('')+'</details>':'<p>Save your tag in Player before drafting to match battles automatically.</p>')+
 reportRows(rows));
 $('goPlayer37').onclick=()=>player();
 $('scope37').onchange=e=>performancePanel(source,e.target.value,version);
 $('version39').onchange=e=>performancePanel(source,scope,e.target.value);
 $('body').onclick=e=>{
  const el=e.target.closest('[data-source37],[data-choose37],[data-hide37]');if(!el)return;
  const a=el.dataset;
  if(a.source37)return performancePanel(a.source37,scope,version);
  const latest=storedPlayer(tag),board=latest.boards?.find(d=>d.id===(a.choose37||a.hide37));
  if(!board||read('bc3tag','')!==tag||pending)return;
  if(a.hide37){
   if(!confirm('Exclude this draft from analysis? Your battle history stays intact.'))return;
   board.dismissed=true
  }else{
   const match=matchBoards(latest).waiting.find(x=>x.d.id===board.id)?.hits.find(g=>g.t===a.game37);
   if(!match)return;
   board.locked=match.t;source=match.origin
  }
  save('player3_'+tag,latest);performancePanel(source,scope,version)
 }
}
$('performance37').onclick=()=>performancePanel();

function resultPanel(log){
 const scored=log.filter(g=>['3.3','3.4','3.5','3.6','3.7','3.8','3.9','4.0'].includes(g.pick?.v));
 const top=scored.filter(g=>g.pick.top.includes(g.pick.id)),other=scored.filter(g=>!g.pick.top.includes(g.pick.id));
 const choices=state.session&&state.session.owner!==read('bc3tag','')?[]:pickHistory();
 return (choices.length?'<label>Your brawler<select id="played"><option value="">Log without a pick</option>'+choices.map(d=>'<option value="'+d.id+'">'+html(byId.get(d.id)?.name)+' · '+(d.top.includes(d.id)?'Top 3':'Outside top 3')+'</option>').join('')+'</select></label>':'<p>Enter picks in draft order to compare results.</p>')+
 '<details><summary>Coach results · '+scored.length+' tagged games</summary><p>Suggestions recorded before your pick. Small samples and matchup differences can skew results. These records cannot establish a causal win-rate change.</p>'+line('Top 3',totals(top))+line('Other picks',totals(other))+scored.slice(0,8).map(g=>'<p>'+html(g.map)+' · '+html(byId.get(g.pick.id)?.name)+' · '+html(g.r)+'<br><small>Top 3 · '+html(g.pick.top.map(id=>byId.get(id)?.name).join(', '))+'</small></p>').join('')+'</details>'
}
function assign(id,i=state.target){
 if(i<0||state.slots.includes(id)||!byId.has(id))return;
 $('q').value='';$('q').blur();
 recent=[id,...recent.filter(v=>v!==id)].slice(0,16);save('bc_recent',recent);
 const capture=i>=6&&i<9&&i===state.target&&i===nextPick()&&!state.slots[i]&&order().slice(order().indexOf(i)+1).every(x=>!state.slots[x]);
 const decision=capture?captureDecision(i,id):null;
 change(()=>{
 if(i>=6&&!state.slots.slice(6).some(Boolean))startBoard();
 state.slots[i]=id;
 if(i>=6&&i<9){state.decisions??={};state.decisions[i]=decision}
 if(state.plan===id)state.plan=null;
 const emptyBan=state.slots.slice(0,6).indexOf(null);
 state.target=i<6&&emptyBan!==-1?emptyBan:nextPick()})
}
function slot(i){
 const b=byId.get(state.slots[i]);
 return '<button data-slot="'+i+'" class="slot '+(b?'filled ':'')+(i===state.target?'active':'')+'" aria-pressed="'+(i===state.target)+'" aria-label="'+html(label(i)+(b?' '+b.name:''))+'">'+(b?face(b)+'<b class="'+(b.name.length>8?'long':'')+'">'+html(b.name)+'</b>'+(i<6?icon('ban'):''):(i<6?icon('ban'):'<i>'+(order().indexOf(i)+1)+'</i>'+icon('plus')))+'</button>'
}
function draw(){
 save('bc2',state);
 $('arena').innerHTML=glyph(state.mode)+'<span><small>'+html(state.mode)+'</small><strong class="'+(state.map.length>18?'wide':'')+'">'+html(state.map)+'</strong></span>'+icon('right');
 $('first').innerHTML=icon('swap')+(state.first?'Your team picks first':'Opponents pick first');
 $('undo').disabled=!log.length;
 $('count').textContent=state.slots.slice(0,6).filter(Boolean).length+'/6';
 $('bans').innerHTML=[0,1,2,3,4,5].map(slot).join('');
 $('ally').innerHTML=[6,7,8].map(slot).join('');
 $('enemy').innerHTML=[9,10,11].map(slot).join('');
 $('target').textContent=label(state.target);
 const planned=byId.get(state.plan);
 $('plan').innerHTML=icon('shield')+'<span>'+html(planned?.name||'Protect')+'</span>';
 $('plan').classList.toggle('chosen',!!planned);
 $('plan').setAttribute('aria-label',planned?'Change protected pick '+planned.name:'Protect a planned pick');
 $('selecting').textContent=state.target<0?'FINISHED':state.slots[state.target]?'REPLACING':'SELECTING';
 $('quick').hidden=state.target<0;
 if(state.target<0)quick=false;
 $('quick').textContent=quickTitle();
 $('skip').hidden=nextPick()<0||state.target>=6;
 $('clear').hidden=!state.slots[state.target];
 chips();grid();featured()
}
function chips(){
 const oldScroll=$('choices').scrollLeft;
 const roles=['All','Saved','Recent',...new Set(roster.map(b=>b.role).sort())];
 $('choices').innerHTML=roles.map(n=>'<button data-role="'+html(n)+'" aria-pressed="'+(role===n)+'" class="'+(role===n?'on':'')+'">'+html(n)+'</button>').join('');
 $('choices').scrollLeft=oldScroll;
 $('filter').classList.toggle('on',rarity!=='All'||sort!=='Name'||available)
}
function grid(){
 const query=key($('q').value);
 const rates=new Map(),levels=new Map();
 const ranked=quick&&!query;
 $('quick').textContent=ranked?'All brawlers':quickTitle();
 $('quick').setAttribute('aria-pressed',String(ranked));
 $('quick').classList.toggle('on',ranked);
 $('choices').hidden=ranked;
 $('quickInfo').hidden=!ranked;
 let options=roster.filter(b=>key(b.name).includes(query)&&(!available||!state.slots.includes(b.id))&&(query||(role==='All'||(role==='Recent'?recent.includes(b.id):role==='Saved'?shortlist.includes(b.id):b.role===role))&&(rarity==='All'||b.rarity===rarity)));
 if(ranked){
 const best=analysis().slice(0,10);
 options=best.map(r=>r.b);best.forEach(r=>levels.set(r.b.id,r.evidence.level));
 $('quickInfo').textContent=(state.target<6?'Tap to ban':state.target>=9?'Tap to record an opponent':'Tap to pick')+' · '+(best.some(x=>x.rows.length)?'Rules + CSV':canWeight()||tierSignals().length?'Rules + map data':sampleOn()?'Rules + Dec sample':'Draft rules')+' · Coach explains why';
 } else if(role==='Recent'&&!query)options.sort((a,b)=>recent.indexOf(a.id)-recent.indexOf(b.id));
 if(!ranked&&sort!=='Name'&&(role!=='Recent'||query)){
 const result=analysis(true);
 if(sort==="Win rate")for(const x of result)if(x.wr!=null)rates.set(x.b.id,x.wr);
 const ranks=new Map(result.map(item=>[item.b.id,sort==='Fit'?(item.b.id===state.plan&&state.target>=0&&state.target<6?-100:item.score):item.wr??-1]));
 options.sort((a,b)=>(ranks.get(b.id)??-99)-(ranks.get(a.id)??-99))
 }
 $('total').textContent=options.length;
 $('roster').innerHTML=options.map((b,k)=>{
 let i=state.slots.indexOf(b.id);
 return '<button class="tile '+(b.name.length>10?'tiny':b.name.length>=8?'long':'')+'" aria-label="'+html(b.name+' · '+b.role)+'" data-id="'+b.id+'" '+(i>=0?'disabled':'')+'>'+face(b,true)+(ranked?'<span class="place">'+(k+1)+' · '+levels.get(b.id)+'</span>':state.plan===b.id?'<span class="place">'+icon('shield')+'</span>':'')+(rates.has(b.id)?'<span class="rate">'+rates.get(b.id).toFixed(1)+'%</span>':'')+'<b>'+html(b.name)+'</b>'+(i>=0?'<i>'+(i<6?'BAN':i<9?'YOU':'OPP')+'</i>':'')+'</button>'
 }).join('')||(role==='Saved'&&!query&&!shortlist.length?'<div class="empty">Save brawlers from the tier list to find them here.<button id="browseTiers" class="outline">Open tier list</button></div>':'<div class="empty">No matches. <button class="outline" id="showAll">Clear filters</button></div>')
}
$('quick').onclick=()=>{quick=!quick||!!key($('q').value);if(!quick){role=rarity='All';chips();$('choices').scrollLeft=0}$('q').value='';grid();$('roster').scrollTop=0};
$('q').oninput=()=>{grid();$('roster').scrollTop=0};
$('choices').onclick=e=>{let t=e.target.closest('[data-role]');if(t){role=t.dataset.role;$('q').value='';quick=false;chips();grid();$('roster').scrollTop=0}};
$('roster').onclick=e=>{
 if(e.target.id==='browseTiers'){savedOnly=false;tierSearch='';tierBoard();return}
 if(e.target.id==='showAll'){role=rarity='All';quick=false;available=false;save('bc_free',false);$('q').value='';chips();grid();return}
 let t=e.target.closest('[data-id]');if(!t)return;
 if(state.target<0){notify('Select a slot to replace a pick.');return}
 assign(+t.dataset.id);
 if(window.innerWidth<=800&&$('action').getBoundingClientRect().bottom<0) notify('Next · '+label(state.target))
};
document.querySelector('.board').addEventListener('click',e=>{const t=e.target.closest('[data-slot]');if(t){state.target=+t.dataset.slot;draw()}});
$('clear').onclick=()=>change(()=>state.slots[state.target]=null);
$('first').onclick=()=>change(()=>{state.first=!state.first;if(state.target>=6&&!state.slots[state.target])state.target=nextPick()});
$('skip').onclick=()=>{state.target=nextPick();draw()};
$('undo').onclick=()=>{if(log.length){const previous=JSON.parse(log.pop()),was=state.session?.id;
 state=previous;
 if(was&&was===state.session?.id)registerBoard();
 draw()}};
$('reset').onclick=()=>{change(()=>{state.slots.fill(null);state.decisions={};state.session=null;state.plan=null;state.target=0;$('q').value='';role=rarity='All'});notify('Draft cleared. Tap undo to restore.')};
const modal=$('modal');
function panel(title,contents){navState(toolGroup(title));$('body').onclick=null;$('title').textContent=title;$('body').innerHTML=contents;if(!modal.open)modal.showModal();modal.scrollTop=0}
function closePanel(){modal.close()}
$('close').onclick=closePanel;
// One directory shared by touch navigation, the desktop header and keyboard search.
const drawer=$('drawer');
function filterTools(){
 const q=key($('findTool').value);
 let count=0;
 document.querySelectorAll('#directory section').forEach(section=>{
  let visible=false;
  section.querySelectorAll('button').forEach(btn=>{
   btn.hidden=!key(btn.innerText||btn.textContent).includes(q)&&!key(section.querySelector('h3').textContent).includes(q);
   if(!btn.hidden){visible=true;count++}
  });
  section.hidden=!visible
 });
 $('noTools').hidden=!!count
}
function navState(id){
 for(const b of document.querySelectorAll('#primaryNav button')){
  if(b.id===id)b.setAttribute('aria-current','page');
  else b.removeAttribute('aria-current')
 }
}
function openTools(){
 if(modal.open)closePanel();
 $('findTool').value='';filterTools();
 if(!drawer.open)drawer.showModal();
 drawer.scrollTop=0;navState('tools')
}
$('tools').onclick=$('toHub').onclick=openTools;
$('exitHub').onclick=()=>drawer.close();
$('findTool').oninput=filterTools;
$('findTool').onkeydown=e=>{
 if(e.key==='Enter'&&!e.isComposing)document.querySelector('#directory button:not([hidden])')?.click()
};
$('goDraft').onclick=()=>window.scrollTo({top:0});
$('locate').onclick=()=>{
 $('q').focus({preventScroll:true});
 $('q').scrollIntoView({block:'start'})
};
if(typeof IntersectionObserver!=='undefined'){
 const observeSearch=new IntersectionObserver(([entry])=>{
  $('action').classList.toggle('deep',entry.boundingClientRect.bottom<=56)
 },{rootMargin:'-56px 0px 0px 0px'});
 observeSearch.observe($('q'))
}
for(const el of [drawer,modal]){
 el.addEventListener('close',()=>{if(!modal.open&&!drawer.open)navState('goDraft')});
 el.addEventListener('click',e=>{
  if(e.target!==el)return;
  const r=el.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close()
 })
}
drawer.addEventListener('click',e=>{if(e.target.closest('#directory button'))drawer.close()},true);
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>$(b.dataset.open).click());
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.isComposing||e.altKey)return;
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
  e.preventDefault();if(!drawer.open)openTools();$('findTool').focus();
 }else if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!modal.open&&!drawer.open&&!e.target.closest('input,textarea,select,[contenteditable]')){
  e.preventDefault();$('q').focus();$('q').select()
 }
});
function toolGroup(title){
 return ({'Counter explorer':'counters','Draft practice':'practice','Player tracker':'profile',
 'Ban options':'goDraft','Your pick options':'goDraft','Opponent threats':'goDraft','Draft review':'goDraft','Brawler filters':'goDraft','Maps':'goDraft'})[title]||'tools'
}
function quickTitle(){
 return state.target<0?'Review draft':state.target<6?'Top bans':state.target>=9?'Threats':'Top picks'
}
function featured(){
 const done=state.target<0;
 $('recommendations').hidden=done;
 if(done||typeof window.innerWidth!=='number'||window.innerWidth<=800)return;
 $('recTitle').textContent=state.target<6?'Suggested bans':state.target>=9?'Opponent threats':'Suggested picks';
 $('recList').innerHTML=analysis().slice(0,3).map(({b,evidence},i)=>'<button data-rec="'+b.id+'" aria-label="'+html(label(state.target)+' · '+b.name)+'">'+face(b)+'<span><small>0'+(i+1)+' · '+evidence.level+'</small><b>'+html(b.name)+'</b></span></button>').join('')
}
$('recList').onclick=e=>{const b=e.target.closest('[data-rec]');if(b)assign(Number(b.dataset.rec))};
$('recDetails').onclick=()=>$('coach').click();
if(typeof matchMedia==='function')matchMedia('(min-width:801px)').addEventListener?.('change',featured);
function sourceBadge(x){
 const local=x.rows.length>0,primary=x.primary,extra=x.extra;
 const label=local?'CSV':primary&&extra?'2 sources':primary?'BrawlZone':extra?'Ninja':'Tactical';
 return '<span class="basis'+(primary&&extra?' dual':'')+'">'+label+'</span>'
}
function seasonStatus(){
 const season=feed.ranked?.value?.season;
 $('season').hidden=!season||!fresh('ranked');
 $('season').textContent=season?'Season '+season:'';
 const checked=Date.parse(feed.ranked?.checked);
 const now=Date.now(),hours=Math.max(0,Math.floor((now-checked)/36e5));
 const status=offline?'Offline':!season?'No feed':!fresh('ranked')?'Old data':$('health').dataset.ok!=='yes'?'Partial data':hours?'Ranked · '+hours+'h ago':'Ranked · <1h';
 $('signal').textContent=status;
 $('health').setAttribute('aria-label','Data status · '+status)
}

function select(id,label,items,selected){return '<label>'+label+'<select id="'+id+'">'+items.map(x=>'<option value="'+html(x)+'" '+(x===selected?'selected':'')+'>'+html(x)+'</option>').join('')+'</select></label>'}
$('filter').onclick=()=>{
 panel('Brawler filters',select('class','Class',['All',...new Set(roster.map(b=>b.role).sort())],role)+select('rarity','Rarity',['All',...new Set(roster.map(b=>b.rarity))],rarity)+select('visibility','Availability',['Show all','Available only'],available?'Available only':'Show all')+select('sort','Sort by',['Name','Fit','Win rate'],sort)+'<p>Fit uses the coach rules. Win rate uses adjusted results from your imported CSV. Missing results sort last.</p><button id="apply" class="primary">Apply filters</button><button id="all" class="outline">Clear filters</button>');
 $('apply').onclick=()=>{quick=false;$('q').value='';available=$('visibility').value==='Available only';save('bc_free',available);role=$('class').value;rarity=$('rarity').value;sort=$('sort').value;closePanel();draw();$('roster').scrollTop=0;if(sort==='Win rate'&&!analysis(true).some(x=>x.wr!=null))notify('No matching win rates. Showing names.')};
 $('all').onclick=()=>{quick=false;available=false;save('bc_free',false);role=rarity='All';sort='Name';$('q').value='';closePanel();draw()}
};
// Mode is part of the key because different modes can share a map name.
const mapKey=m=>key(m.mode)+'/'+key(m.name);
const currentMap=()=>({mode:state.mode,name:state.map});
const snapshot=(m=currentMap())=>featuredMaps.find(f=>mapKey(f)===mapKey(m));
function mapCatalog(){
 const list=new Map();
 const add=m=>{if(m?.name&&Object.hasOwn(modes,m.mode))list.set(mapKey(m),{...list.get(mapKey(m)),...m})};
 for(const [mode,names] of Object.entries(modes))for(const name of names)add({name,mode});
 [...historyMaps,...pinned,currentMap(),...maps,...featuredMaps,...rotation()].forEach(add);
 return [...list.values()]
}
const isPinned=m=>pinned.some(p=>mapKey(p)===mapKey(m));
function pinMap(m){
 pinned=isPinned(m)?pinned.filter(p=>mapKey(p)!==mapKey(m)):[m,...pinned];
 save('bc_pins',pinned)
}
function chooseMap(m,fresh){
 if(!m||!key(m.name)||!Object.hasOwn(modes,m.mode))return;
 historyMaps=[m,...historyMaps.filter(n=>mapKey(n)!==mapKey(m))].slice(0,8);save('bc_recent_maps',historyMaps);
 change(()=>{
  state.mode=m.mode;state.map=m.name;
  if(fresh){state.slots.fill(null);state.decisions={};state.session=null;state.target=0;state.plan=null;role=rarity='All';$('q').value=''}
 });
 closePanel()
}
function findMaps(pool,group,q,mode){
 const text=key(q);
 const match=m=>(mode==='All modes'||m.mode===mode)&&(!text||key(m.name).includes(text)||key(m.mode).includes(text));
 if(text)group='All maps';
 const subset=group==='Pinned'?pinned:group==='Recent'?historyMaps:group==='Season 52'?featuredMaps:group==='Ranked'?rotation():pool;
 return subset.filter(match).sort((a,b)=>{
  if(group==='Recent'||group==='Pinned')return 0;
  const score=m=>(text&&key(m.name)===text?80:0)+(text&&key(m.name).startsWith(text)?40:0)+(isPinned(m)?15:0)+(snapshot(m)?6:0)+(m.mode===state.mode?1:0);
  return score(b)-score(a)||a.mode.localeCompare(b.mode)||a.name.localeCompare(b.name)
 })
}
function openMapsPanel(){
 let group=rotation().length?'Ranked':'Season 52',mode='All modes',limit=32,clearOnChange=false;
 const groups=[group,'Pinned','Recent','All maps'];
 const pool=mapCatalog();
 panel('Maps','<div class="mapControls"><input type="search" placeholder="Search every map or mode" autocomplete="off" aria-label="Search maps" maxlength="38" id="find"><div id="mapTabs" class="chips"></div><div class="row"><select id="mode" aria-label="Filter by mode">'+['All modes',...Object.keys(modes)].map(x=>'<option>'+html(x)+'</option>').join('')+'</select><small id="found"></small></div></div><div id="mapList"></div>');
 function update(){
 const q=$('find').value.trim(),list=findMaps(pool,group,q,mode);
 const entries=list.slice(0,limit);
 $('found').textContent=list.length+' maps';
 $('mapTabs').innerHTML=groups.map(g=>'<button data-group="'+g+'" class="'+((key(q)?'All maps':group)===g?'on':'')+'">'+g+'</button>').join('');
 const fresh=state.slots.some(Boolean)||state.plan;
 const custom=key(q)&&mode!=='All modes'&&!list.some(m=>key(m.name)===key(q));
 let output='';
 if(fresh)output+='<label class="fresh"><input type="checkbox" id="fresh">Clear draft when choosing a map</label>';
 if(!q&&group==='Ranked')output+='<p class="legend">Season '+html(feed.ranked.value.season)+' · Checked '+dateLabel(feed.ranked.checked)+'</p>';
 if(!q&&group==='Season 52')output+='<p class="legend">December 2026 · Tap a map to play, or its thumbnail to zoom.</p>';
 if(custom)output+='<button class="outline" data-custom="1">Use “'+html(q)+'” in '+html(mode)+'</button>';
 if(!entries.length&&!custom)output+='<p>'+(q?'Select a mode to add a custom map.':group==='Pinned'?'Tap a star to save a map here.':group==='Recent'?'Your last eight maps appear here.':'No matches. Try All maps.')+'</p>';
 output+=entries.map((m,i)=>{
 const pinned=isPinned(m),img=m.id&&images;
 const preview=img?'<button class="thumb" data-preview="'+i+'" aria-label="Preview '+html(m.name)+'">'+glyph(m.mode)+'<img loading="lazy" data-art alt="" src="'+CDN+'maps/regular/'+Number(m.id)+'.png"></button>':'<div class="thumb">'+glyph(m.mode)+'</div>';
 return '<div class="mapRow '+(mapKey(m)===mapKey(currentMap())?'active':'')+'">'+preview+'<button class="mapName" data-map="'+i+'"><b>'+html(m.name)+'</b><small>'+html(m.mode)+(m.terrain?' · '+m.terrain:'')+'</small></button><button data-pin="'+i+'" aria-pressed="'+pinned+'" aria-label="Pin '+html(m.name)+'">'+icon('star')+'</button></div>'
 }).join('');
 if(entries.length<list.length)output+='<button class="outline" data-more="1">Show more maps</button>';

 $('mapList').innerHTML=output;
 if(fresh){$('fresh').checked=clearOnChange;$('fresh').onchange=()=>{clearOnChange=$('fresh').checked}}
 $('mapList').onclick=e=>{
 const t=e.target.closest('button');if(!t)return;
 const d=t.dataset,clear=fresh&&$('fresh').checked;
 if(d.pin!=null){const y=modal.scrollTop;pinMap(entries[d.pin]);update();modal.scrollTop=y}
 if(d.more){const y=modal.scrollTop;limit+=32;update();modal.scrollTop=y}
 if(d.map!=null)chooseMap(entries[d.map],clear);
 if(d.custom)chooseMap({mode,name:q},clear);
 if(d.preview!=null){
 const m=entries[d.preview],scroll=modal.scrollTop;
 $('mapList').innerHTML='<button class="outline" id="backMaps">‹ Back to maps</button><h3>'+html(m.name)+' · '+html(m.mode)+'</h3><img class="fullMap" alt="Map image unavailable" src="'+CDN+'maps/regular/'+Number(m.id)+'.png"><button id="chooseMap" class="primary">'+(clear?'Start new draft':'Use this map')+'</button>';
 $('mapList').onclick=null;modal.scrollTop=0;
 $('backMaps').onclick=()=>{update();modal.scrollTop=scroll};
 $('chooseMap').onclick=()=>chooseMap(m,clear)
 }
 }
 }
 $('find').oninput=()=>{limit=32;update();modal.scrollTop=0};
 $('mode').onchange=()=>{mode=$('mode').value;limit=32;update();modal.scrollTop=0};
 $('mapTabs').onclick=e=>{const t=e.target.closest('[data-group]');if(t){group=t.dataset.group;$('find').value='';mode='All modes';$('mode').value=mode;limit=32;update();modal.scrollTop=0}};
 update()
}
$('mapNav').onclick=$('arena').onclick=openMapsPanel;
function setPlan(id){
 if(id!=null&&(!byId.has(id)||state.slots.includes(id)))return;
 change(()=>state.plan=id);closePanel()
}
$('plan').onclick=()=>{
 const planned=byId.get(state.plan);
 panel('Protect a pick','<p>Choose a brawler your team wants. Coach will skip them in ban suggestions and prioritize threats to them. You can still record an actual ban.</p>'+
 (planned?'<button class="outline" id="forget">Remove '+html(planned.name)+'</button>':'')+
 '<input type="search" id="want" autocomplete="off" placeholder="Search available brawlers" aria-label="Search protected pick"><div id="plans" class="grid"></div>');
 function update(){
 const q=key($('want').value);
 $('plans').innerHTML=roster.filter(b=>!state.slots.includes(b.id)&&key(b.name).includes(q)).map(b=>'<button class="tile '+(b.name.length>=8?'long':'')+'" data-choice="'+b.id+'">'+face(b,true)+'<b>'+html(b.name)+'</b></button>').join('')||'<p class="empty">No available match.</p>';
 $('plans').scrollTop=0
 }
 if(planned)$('forget').onclick=()=>setPlan(null);
 $('want').oninput=update;
 $('plans').onclick=e=>{const t=e.target.closest('[data-choice]');if(t)setPlan(+t.dataset.choice)};
 update()
};

// Tactical priors. These are human-readable role rules, never observed rates.
const prefs={'Knockout':['Marksman','Artillery','Support'],'Bounty':['Marksman','Controller','Artillery'],'Heist':['Damage Dealer','Assassin','Marksman'],'Gem Grab':['Controller','Support','Damage Dealer'],'Hot Zone':['Controller','Tank','Support'],'Brawl Ball':['Tank','Controller','Damage Dealer'],'Wipeout':['Marksman','Controller','Assassin'],'Other':[]};
const openMaps=['shootingstar','dryseason','deepend','outintheopen','bridgetoofar','backyardbowl','safezone'];
const walls=['bellesrock','layercake','split','hardlane','pinballdreams','hotpotato'];
const matchup={Tank:['Damage Dealer','Controller'],Assassin:['Tank','Damage Dealer'],Artillery:['Assassin'],Marksman:['Assassin','Artillery'],Support:['Assassin'],Controller:['Marksman','Artillery'],'Damage Dealer':['Marksman']};
function samples(){
 const rows=stats.filter(x=>key(x.map)===key(state.map)&&key(x.mode)===key(state.mode));
 const groups=new Map();
 for(const r of rows){
 const name=key(r.brawler),rank=key(r.rank)||'allranked';
 if(!groups.has(name))groups.set(name,[]);
 groups.get(name).push({...r,rank})
 }
 return groups
}
function metrics(rows,ban,foes,friends){
 const valid=rows.filter(x=>!ban?(!x.counter||foes.some(b=>key(b.name)===key(x.counter)))&&(!x.ally||friends.some(b=>key(b.name)===key(x.ally))):!x.counter&&!x.ally);
 const base=valid.filter(x=>!x.counter&&!x.ally);
 const selected=rows=>{
 let general=rows.filter(x=>['all','allranked','overall'].includes(x.rank)),high=rows.filter(x=>['legendary','masters'].includes(x.rank));
 if(state.rank==='Blend')return [general,high].filter(a=>a.length);
 return [state.rank==='All Ranked'?general:rows.filter(x=>x.rank===key(state.rank))].filter(a=>a.length)
 };
 function mean(rows){
 const sets=selected(rows);
 if(!sets.length)return null;
 return sets.reduce((total,set)=>total+set.reduce((sum,r)=>sum+(Number(r.win_rate)-50)*Number(r.sample_size),0)/(250+set.reduce((n,r)=>n+Number(r.sample_size),0)),0)/sets.length+50
 }
 const wr=mean(base),context=mean(valid.filter(x=>x.counter||x.ally));
 return {wr,context,rows:selected(valid).flat()}
}
// These are tactical preferences. Sampled results are handled separately.
const traits={
 pressure:new Set(['Colette','Griff','Bea','Shelly','Spike','Lou','Gale','Emz','Clancy','Otis','Surge','Cordelius']),
 stop:new Set(['Gale','Shelly','Otis','Surge','Chester','R-T','Griff','Cordelius','Maisie','Bull']),
 spot:new Set(['Bo','Tara','Gene','Sandy','Crow','Amber']),
 bounce:new Set(['Rico','Ruffs']),
 heal:new Set(['Byron','Poco','Berry','Pam','Doug']),
 safe:new Set(['Nori','Colt','Colette','Chuck','8-Bit','Brock','Nita','Melodie','Jessie','Spike']),
 reach:new Set(['Piper','Belle','Nani','Mandy','Brock','Angelo','Bea','Byron']),
 lane:new Set(['Penny','Jessie','Squeak','Spike','Lou','Amber','Sandy','Emz','Gale']),
 jump:new Set(['Nori','Edgar','Mico','Darryl','Mortis','Buzz','Kenji','Fang','Lily','Melodie'])
};
function terrainFor(m){
 const k=key(m.name);
 return snapshot(m)?.terrain||(openMaps.includes(k)?'Open':walls.includes(k)?'Walls':k==='snakeprairie'?'Bushes':'')
}
function edge(a,b,terrain){
 const n=a.name;
 if(b.role==='Tank'&&traits.pressure.has(n))return [3.6,'Anti-tank option vs '+b.name];
 if(b.role==='Assassin'&&traits.stop.has(n))return [3.5,'Can punish a dive from '+b.name];
 if(b.role==='Artillery'&&traits.jump.has(n))return [3.4,'Can close the gap on '+b.name];
 if(b.role==='Marksman'&&terrain==='Open'&&a.role==='Assassin')return [0,''];
 if(b.role==='Marksman'&&a.role==='Artillery'&&terrain!=='Walls')return [0,''];
 if(a.role==='Marksman'&&terrain==='Bushes'&&!traits.spot.has(n))return [0,''];
 if(matchup[b.role]?.includes(a.role))return [1.35,a.role+' pressure vs '+b.name];
 return [0,'']
}
function sampleOn(){
 return !!(useSample&&!feed.attempt&&snapshot()&&['Blend','All Ranked'].includes(state.rank)&&!samples().size)
}
// Only visible picks count. Editing a slot removes that pick from the calculation.
const safeMid=new Set(['Gene','Gus','Pam','Sandy','Belle','Penny','Jessie','Max','Charlie','Mr. P']);
const wallBreak=new Set(['Colt','Brock','Griff','Shelly','Frank','El Primo','Ruffs']);
const rangedUtility=new Set(['Colt','8-Bit','Gene','Gus','R-T','Jessie','Gray']);
const reach=b=>b.role==='Marksman'||traits.reach.has(b.name)||rangedUtility.has(b.name);
const control=b=>b.role==='Controller'||traits.lane.has(b.name);
const peel=b=>traits.stop.has(b.name)||traits.pressure.has(b.name);
const winConditions={
 Heist:[b=>traits.safe.has(b.name),'safe damage'],
 'Hot Zone':[control,'zone control'],
 'Gem Grab':[b=>safeMid.has(b.name),'a stable gem carrier'],
 'Brawl Ball':[b=>traits.stop.has(b.name)||wallBreak.has(b.name),'goal defense or wall breaks'],
 Knockout:[reach,'ranged pressure'],
 Bounty:[reach,'ranged pressure'],
 Wipeout:[reach,'ranged pressure']
};
// The feed puts the favored name first, even for "loses to" rows.
// A shift is relative to usual performance, never a head-to-head win probability.
function magnitude40(row){return Number(String(row[3]).replace(/^[+−-]/,''))}
function pairs40(rows){
 const unique=new Map();
 for(const row of rows||[]){
  if(!validPair(row))continue;
  const [a,b,n]=row,token=[key(a),key(b)].sort().join('|'),old=unique.get(token);
  if(old===null)continue;
  if(old&&key(old[0])!==key(a)){unique.set(token,null);continue}
  if(!old||n>old[2]||n===old[2]&&magnitude40(row)<magnitude40(old))unique.set(token,row)
 }
 return [...unique.values()].filter(Boolean)
}
function strength40(row){
 const n=row[2],size=Math.min(1,magnitude40(row)/25);
 return size*n/(n+65)*(isBand()?.82:1)
}
function reply40(index){
 const seq=order(),at=seq.indexOf(index);
 if(at<0)return {title:state.first?'Protect the opener':'Deny their opener',hint:state.first?'Pick a brawler to protect before banning.':'Prioritize threats the other team can take immediately.'};
 const side=i=>i<9,remaining=seq.filter(i=>i!==index&&!state.slots[i]);
 const rivals=remaining.filter(i=>side(i)!==side(index)).length;
 const last=remaining.length===0;
 if(last)return {title:'Final pick',hint:'Complete the objective and answer uncovered threats.'};
 if(!rivals)return {title:'Close the lineup',hint:'All opponents are visible. Fill the remaining team roles.'};
 if(remaining.length===5)return {title:'Blind opener',hint:'Prefer flexible lanes. Check who can still counter this pick.'};
 if(!remaining.some(i=>side(i)===side(index)))return {title:'Team lock',hint:'Secure the objective and leave no shared weakness for their last pick.'};
 const next=remaining[0];
 return {title:side(next)===side(index)?'Back-to-back picks':'Counter-pick',hint:side(next)===side(index)?'Cover a threat now and use the next slot for a complementary role.':'Answer their exposed lane without inviting an easy reply.'}
}
// Simulate only an uninterrupted allied second pick. No UI writes, saved decisions or enemy guesses.
function follow40(list){
 const i=state.target,seq=order(),at=seq.indexOf(i),j=seq[at+1],out=new Map();
 if(i<6||i>8||j==null||j>8||i!==nextPick()||seq.slice(at).some(k=>state.slots[k]))return out;
 try{
  for(const x of list.slice(0,3)){
   if(x.unsafe)continue;
   state.slots[i]=x.b.id;state.target=j;
   const partner=analysis().slice(0,8).find(y=>!y.unsafe&&!y.diveGap&&!y.loss);
   if(partner)out.set(x.b.id,partner.b.name)
  }
 }finally{state.target=i;state.slots[i]=null}
 return out
}
function stage40(index){
 const stage=reply40(index);
 const active=canWeight(),count=active?detail()?.vs?.length||0:0;
 const sources=samples().size?'Imported CSV':!weight?'Ranked weighting off':state.rank==='Diamond'?'Diamond needs CSV':!active?'No fresh Ranked map sample':state.rank+' · '+count+' featured matchups across all ranks';
 return '<section class="stage40"><small>'+html(sources)+'</small><strong>'+stage.title+'</strong><span>'+stage.hint+'</span></section>'
}
function draftContext(index,friends,foes,terrain,pairs){
 const excluded=new Set(state.slots.filter((id,i)=>i!==index&&id));
 const available=roster.filter(b=>!excluded.has(b.id));
 const final=foes.length===3&&friends.length===2;
 const open=terrain==='Open'||terrain==='Lanes';
 const liveCounters=new Map(),observed=new Map(),free=new Map(available.map(b=>[key(b.name),b]));
 for(const row of pairs){
  const [a,z]=row,w=key(a),l=key(z);
  observed.set(w+'|'+l,1);observed.set(l+'|'+w,-1);
  if(!free.has(w))continue;
  const threat=free.get(w),value=strength40(row);
  if(value>(liveCounters.get(l)?.value||0))liveCounters.set(l,{threat,value})
 }
 const beats=(a,z)=>(observed.get(key(a.name)+'|'+key(z.name))??(edge(a,z,terrain)[0]>=3?1:0))>0;
 const covered=f=>friends.some(ally=>beats(ally,f));
 const lock=friends.length===2&&foes.length<3;
 const response=(set)=>available.some(b=>set.has(b.name));
 return {friends,foes,final,open,terrain,liveCounters,covered,beats,lock,attackers:response(traits.jump),stoppers:response(traits.stop),tankBreakers:response(traits.pressure)}
}
function strategicFit(b,c,favor,risk){
 const {name,role}=b,{friends,foes,final,open,terrain}=c;
 const fragile=role==='Artillery'||(role==='Marksman'&&!open);
 // Small tactical adjustments from historical draft reviews, independent of placement points.
 if(foes.length<3&&name==='Sprout'&&c.attackers&&!friends.some(peel))risk(1.4,'Early Sprout leaves a dive opening');
 if(friends.some(x=>x.name==='Sprout')&&!friends.some(peel)&&peel(b)&&foes.some(x=>x.role==='Tank'||x.role==='Assassin'))favor(1.7,'Protects Sprout against pressure');
 if(state.mode==='Heist'&&friends.some(x=>traits.safe.has(x.name))&&!friends.some(peel)&&peel(b))favor(1.8,'Defends while your safe attacker pushes');
 if(state.mode==='Hot Zone'&&final&&role==='Tank'&&!friends.some(x=>x.role==='Tank')&&friends.some(x=>control(x)||peel(x))&&!foes.some(x=>traits.pressure.has(x.name)||edge(x,b,terrain)[0]>=3))favor(2.4,'Can occupy the zone while teammates hold lanes');
 const obj=winConditions[state.mode];
 if(obj&&!friends.some(obj[0])){
  if(obj[0](b))favor(friends.length===2?2.8:1,'Adds '+obj[1]);
  else if(friends.length===2)risk(state.mode==='Heist'?3:1.3,'Team still lacks '+obj[1])
 }
 const lane=control(b)||(open&&reach(b))||(['Walls','Chokes'].includes(terrain)&&(traits.bounce.has(name)||role==='Artillery'));
 if(lane&&role!=='Artillery'&&!friends.some(control))favor(1.1,'Can hold a lane');
 if(friends.some(x=>x.role==='Artillery')&&role==='Artillery')risk(2.8,'Two throwers give up frontline space');
 if(friends.some(x=>x.role==='Support')&&role==='Support')risk(2.5,'Double support limits pressure');
 if(open&&friends.length===2&&!friends.some(reach)&&!reach(b))risk(2.7,'No answer to long lanes');
 if(open&&foes.filter(reach).length>=2&&!reach(b)&&!traits.jump.has(name))risk(2.6,'Outranged on two lanes');
 if(terrain==='Bushes'&&friends.length===2&&!friends.some(f=>traits.spot.has(f.name))&&traits.spot.has(name))favor(1.5,'Supplies missing vision');
 if(foes.some(f=>f.role==='Assassin')&&fragile&&!friends.some(peel))risk(2.5,'No teammate to cover a dive');
 if(foes.some(f=>f.role==='Artillery')&&wallBreak.has(name)&&terrain==='Walls')favor(1.6,'Can remove enemy cover');
 if(foes.length<3){
  const exposed=c.liveCounters.get(key(name));
  if(exposed){
   const {threat,value}=exposed,shared=friends.some(x=>c.beats(threat,x)),protectedLane=c.covered(threat);
   const cost=(c.lock?6:5)*value*(protectedLane?.4:shared?1.4:1);
   risk(cost,'Open map counter · '+threat.name+(protectedLane?' · ally can answer':shared?' · also threatens an ally':''))
  }
  const punish=(role==='Tank'&&c.tankBreakers)||(role==='Assassin'&&c.stoppers)||(fragile&&c.attackers&&!friends.some(peel));
  if(punish)risk(!foes.length?2.3:1.1,'Opponents can still draft a hard answer');
  if(!foes.length&&!exposed&&!punish&&(lane||safeMid.has(name))&&(peel(b)||reach(b)||control(b)))favor(1.8,'Flexible blind pick')
 }else if(final){
  const positives=foes.filter(f=>c.beats(b,f)&&!c.covered(f));
  if(positives.length&&!foes.some(f=>c.beats(f,b)))favor(1.7,'Last pick covers '+positives[0].name+' · no more enemy picks');
  if(role==='Artillery'&&terrain==='Walls'&&!foes.some(f=>traits.jump.has(f.name)||wallBreak.has(f.name)))favor(1.8,'Last pick · cover stays intact')
 }
}
// V3.7. A published list is truncated. Missing entries carry zero evidence.
const isBand=()=>['Mythic','Legendary','Masters'].includes(state.rank);
function timely(t,hours){
 const age=Date.now()-(typeof t==='number'?t:Date.parse(t));
 return age>=-300000&&age<hours*36e5
}
function mapBans(m=mapName()||snapshot()?.name){
 if(!m)return;
 return [feed.ninja,ninjaSeed].map(n=>n?.value?.byMap?.[m])
 .filter(d=>d&&timely(d.checked,72)&&Object.keys(d.bans||{}).length>=3&&/^https:\/\/brawltime\.ninja\/tier-list\/mode\//.test(d.url))
 .sort((a,b)=>Date.parse(b.checked)-Date.parse(a.checked))[0]
}
function guardrails(b,c,record,placements,risk){
 const {friends,foes,open,attackers}=c,team=[...friends,b],obj=winConditions[state.mode];
 const hard=[];
 if(b.role==='Artillery'){
  if(friends.some(x=>x.role==='Artillery'))hard.push('Two throwers leave a lane exposed');
  if(foes.length<3&&attackers)risk(!foes.length?9:friends.some(peel)?2:5,'Dive picks still available');
  if(foes.some(x=>traits.jump.has(x.name))&&!friends.some(peel))hard.push('Exposed to enemy dive')
 }
 if(b.role==='Tank'&&foes.filter(x=>traits.pressure.has(x.name)).length>=2)hard.push('Two or more tank counters');
 if(open&&!reach(b)&&!friends.some(reach)&&friends.length===1)risk(4,'Leaves both long lanes open');
 if(open&&team.length===3&&!team.some(reach))hard.push('No range for long lanes');
 if(obj&&team.length===3&&!team.some(obj[0])){
  if(state.mode==='Heist')hard.push('No reliable safe damage');
  else risk(6,'Missing '+obj[1]+' at team lock')
 }
 if(record&&record[1]>=250&&record[2]<48)risk(Math.min(6,50-record[2]),'Weak recent map results');
 if(placements.some(x=>x.band==='Masters to Pro'&&x.wr<49))risk(3,'Weak Masters to Pro result');
 if(hard.length)risk(30,hard.join(' · '));
 return hard.length>0
}
function assess({record,placements,ban,localBan,boost,hits,total,unsafe,loss,custom}){
 const n=record?.[1]||0,agree=!!(record&&record[2]>50||placements.some(x=>x.wr>50))&&!!(ban?localBan:boost);
 const complete=!total||hits===total;
 const supported=!!(n>=150||placements.length||hits||localBan||boost);
 const strong=agree&&record?.[2]>50&&!placements.some(x=>x.wr<49)&&n>=500&&complete&&(!isBand()||placements.length)&&fresh('ranked')&&timely(feed.ranked.checked,12)&&timely(ban?localBan?.checked:secondary()?.checked,48);
 const level=custom||unsafe||loss||!supported||total&&!hits?'Low':strong?'High':'Medium';
 const notes=[];
 if(custom)notes.push('Imported · date unverified');
 else{
  if(n)notes.push(n.toLocaleString()+' decisions · all ranks');
  if(placements.length)notes.push('Bracket counts unpublished');
  if(agree)notes.push(ban?'Map strength + ban demand':'Both map lists agree');
  if(total)notes.push(hits+'/'+total+' observed matchups');
  if(!supported)notes.push('No current map evidence')
 }
 return {level,notes:notes.join(' · ')}
}
function evidenceLabel(x){
 if(!x.evidence)return '';
 const {level,notes}=x.evidence;
 return '<small class="evidence e'+level+'"><strong>'+level+' confidence</strong> '+html(notes)+'</small>'
}

function tierSignals(){
 if(!weight||!fresh('ranked')||samples().size)return [];
 const ranks=detail()?.ranks||{};
 const bands=state.rank==='Blend'?['Mythic','Legendary','Masters to Pro']:[state.rank==='Masters'?'Masters to Pro':state.rank];
 return bands.flatMap((band,i)=>(ranks[band]||[]).map(([name,wr],j)=>({band,name:key(name),value:(1-j*.1)*(bands.length===1?6.3:[.55,1.15,4.6][i]),wr})))
}

function analysis(all=false){
 const index=state.target,ban=index>=0&&index<6,opp=index>=9;
 const team=start=>state.slots.map((id,i)=>i===index?null:byId.get(id)).slice(start,start+3).filter(Boolean);
 const friends=team(opp?9:6),foes=team(opp?6:9),m=currentMap(),data=samples(),terrain=terrainFor(m);
 const weighted=canWeight(),trioRows=weighted?detail()?.trios||[]:[],rates=weighted?records():[],pairs=weighted?detail()?.vs||[]:[],bans=weight&&ban&&!data.size&&fresh('bans')&&state.rank==='Blend'?banData():[];
 const external=weight&&state.rank!=='Diamond'&&!data.size&&(mapName()||snapshot())?secondary()?.value:null,user=ban||opp?{enabled:false}:personal();
 const current=mapName()||snapshot()?.name;
 const local=ban&&weight&&!data.size&&state.rank!=='Diamond'?mapBans(current):null;
 const localRates=new Map(Object.entries(local?.bans||{}).map(([name,v])=>[key(name),v]));
 const byName=rows=>new Map(rows.map(r=>[key(r[0]),r]));
 const rateByName=byName(rates),banByName=byName(bans);
 const pairsByName=new Map();
 for(const row of pairs.slice().sort((a,b)=>b[2]-a[2])){
  for(const who of row.slice(0,2)){
   const k=key(who);
   if(!pairsByName.has(k))pairsByName.set(k,[]);
   pairsByName.get(k).push(row)
  }
 }
 const bands=tierSignals(),ctx=draftContext(index,friends,foes,terrain,pairs);
 const banned=state.slots.slice(0,6).filter((id,i)=>id&&i!==index).map(id=>byId.get(id)).filter(Boolean);
 const plan=byId.get(state.plan),sample=sampleOn()?snapshot():null;
 return roster.filter(b=>all||(!state.slots.includes(b.id)&&!(ban&&b.id===state.plan))).map(b=>{
 const relevant=pairsByName.get(key(b.name))||[];
 const {role,name}=b,why=[],risks=[],pos=prefs[state.mode].indexOf(role);
 // Generic role bonuses are least informative with an empty enemy board.
 const early=!ban&&bands.length>=5&&foes.length<2;
 const prior=early?(foes.length?.76:.54):1;
 let score=pos<0?0:(2.4-pos*.6)*prior;
 let generic=true;
 const favor=(n,s)=>{score+=generic?n*prior:n;why.push(s)};
 const risk=(n,s)=>{score-=n;risks.push(s)};
 if(terrain==='Open'){
  if(traits.reach.has(name))favor(3.6,'Range for open lanes');
  else if(role==='Marksman')favor(2.4,'Long sightlines');
  if(role==='Tank'||role==='Artillery')risk(1.7,'Little cover on open lanes')
 }
 if(terrain==='Lanes'&&traits.reach.has(name))favor(2.3,'Can hold a lane at range');
 if(terrain==='Walls'||terrain==='Chokes'){
  if(role==='Artillery')favor(terrain==='Walls'?1.9:1.2,'Can attack over cover');
  if(traits.bounce.has(name))favor(3.5,'Can bank shots off walls');
  if(traits.lane.has(name))favor(1.6,'Can deny narrow paths')
 }
 if(terrain==='Bushes'){
  if(traits.spot.has(name))favor(3.7,'Can scout bushes');
  if(role==='Tank'||traits.stop.has(name))favor(1.7,'Strong at close range')
 }
 if(state.mode==='Heist'&&traits.safe.has(name))favor(3.4,'Safe damage potential');
 if(state.mode==='Hot Zone'&&traits.lane.has(name))favor(2.6,'Can keep enemies off the zone');
 if(state.mode==='Gem Grab'&&['Gene','Gus','Pam','Sandy'].includes(name))favor(1.8,'Mid control for the gem carrier');
 if(state.mode==='Brawl Ball'&&['Gale','Frank','Bibi','Griff','Shelly','Jacky'].includes(name))favor(1.7,'Can disrupt a goal push');
 generic=false;
 const placements=bands.filter(x=>x.name===key(name));
 // A placement is ordinal evidence. Do not reward a below-even rate or treat missing rows as losses.
 const winning=placements.filter(x=>x.wr>50);
 if(!ban&&winning.length>1&&winning.some(x=>x.band==='Masters to Pro')&&foes.length<2)favor(.8,'Strong across Ranked brackets');
 if(winning.length)favor(winning.reduce((n,x)=>n+x.value,0)*(ctx.final?.65:1),'Map top five · '+winning.map(x=>x.band+' '+x.wr+'%').join(', '));
 if(ban){
  if(!state.first&&winning.length>=2)favor(1.6,'Deny a cross-rank opener');
  if(banned.filter(x=>x.role===role).length>=2&&!(plan&&edge(b,plan,terrain)[0]>=3))risk(1.15,'Two bans already cover this role');
  if(plan&&state.first&&ctx.beats(b,plan))favor(1,'Protect first pick');
  if(plan&&!relevant.some(([w,l])=>[key(w),key(l)].includes(key(plan.name)))){const [value]=edge(b,plan,terrain);if(value)favor(value*1.55,'Threat to your planned '+plan.name)}
  if(!state.first){
   if(role==='Controller'||role==='Damage Dealer')favor(1.1,'Deny a flexible opener');
   if((terrain==='Open'&&traits.reach.has(name))||(terrain==='Walls'&&role==='Artillery'))favor(.9,'Deny early map control')
  }
  if(state.first&&role==='Assassin'&&terrain!=='Open')favor(.7,'Limit late dives')
 }else{
  strategicFit(b,ctx,favor,risk);
  if(!opp&&plan&&plan.id===b.id)favor(1.8,'Your planned pick');
  for(const f of foes){
   const [v,reason]=edge(b,f,terrain),[danger]=edge(f,b,terrain);
   const observed=relevant.some(([a,z])=>key(a)===key(name)&&key(z)===key(f.name));
   const against=relevant.some(([a,z])=>key(a)===key(f.name)&&key(z)===key(name));
   const covered=ctx.covered(f);
   if(v&&!against&&!observed)favor((covered ? .42 : 1)*v/(1+.22*(foes.length-1)),reason+(covered?' · already covered':''));
   if(ctx.beats(f,b)&&!covered&&friends.some(x=>ctx.beats(f,x)))risk(1.4,'Shared weakness to '+f.name);
   if(danger&&!observed&&!against)risk(danger*.88,'Watch '+f.name)
  }
  if(friends.some(f=>f.role===role))risk(1.9,'Repeats a team role');
  if(friends.some(f=>f.role==='Tank')&&traits.heal.has(name))favor(3,'Sustain for your front line');
  if(friends.some(f=>['Artillery','Marksman'].includes(f.role))&&(role==='Tank'||traits.stop.has(name)))favor(2,'Covers close-range dives');
  if(friends.some(f=>traits.heal.has(f.name))&&role==='Tank')favor(1.9,'Front line for your healer');
  if(friends.length===2&&friends.every(f=>!['Marksman','Damage Dealer'].includes(f.role))&&['Marksman','Damage Dealer'].includes(role))favor(1.8,'Adds ranged damage');
  if(!foes.length&&['Tank','Assassin','Artillery'].includes(role))risk(placements.length?.35:.8,'Can be countered early')
 }
 const info=metrics(data.get(key(name))||[],ban,foes,friends);
 if(sample&&key(sample.featured)===key(name))favor(Math.min(1.6,Math.max(0,(sample.rate-50)*.2))*sample.count/(sample.count+250),'Ranked weighting');
 score+=Math.max(-5,Math.min(5,((info.wr??50)-50)*.45))+Math.max(-4,Math.min(4,((info.context??50)-50)*.45));
 const record=rateByName.get(key(name));
 if(record){
 const [,n,w]=record;info.wr=w;
 (w>=50?favor:risk)(Math.min(4,Math.abs(w-50)*.52)*n/(n+250)*(isBand()?.48:1),w+'% adjusted map WR · all ranks')
 }
 const freq=banByName.get(key(name));
 if(freq)favor(Math.min(.9,freq[1]/65),freq[1]+'% banned · Mythic+ overall');
 const rivals=ban?(plan?[plan]:[]):foes;
 const seen=new Set();
 let loss=false;
 let support=0;
 for(const row of relevant){
 const [a,z,n]=row;
 const won=key(a)===key(name)&&rivals.some(f=>key(f.name)===key(z));
 const lost=key(z)===key(name)&&rivals.some(f=>key(f.name)===key(a));
 if(!won&&!lost)continue;
 const rival=key(won?z:a);
 if(seen.has(rival))continue;
 seen.add(rival);
 const scale=strength40(row),foe=rivals.find(f=>key(f.name)===rival);
 const note=' · '+n+' battles · '+magnitude40(row)+' pp shift · all ranks';
 if(lost&&!ban)loss=true;
 if(won){
  const covered=!ban&&ctx.covered(foe);
  const points=(ctx.final?10:ban?8:8.5)*scale*(covered?.42:1);
  const bonus=Math.min(points,Math.max(0,10-support));support+=bonus;
  favor(bonus,'Favorable vs '+z+note+(covered?' · already covered':''))
 }
 if(lost)risk((ban?4:ctx.final?10:8)*scale,(ban?'Your plan already beats ':'Unfavorable vs ')+a+note)
 }
 if(weighted&&!ban&&friends.length===2){
 const trio=trioRows.find(([a])=>trioKey(a)===trioKey([...friends.map(x=>x.name),name]));
 if(trio)favor(Math.max(-3,Math.min(3,(trio[2]-50)*.18))*trio[1]/(trio[1]+65),'Trio '+trio[2]+'% · '+trio[1]+' games · all ranks')
 }
 adjustments(b,ctx,ban,opp,plan,record,placements,external,user,favor,risk,current);
 const localRate=localRates.get(key(name));
 if(localRate)favor(Math.min(6,localRate/9),'Ninja · '+localRate+'% banned here · all ranks');
 // Do not complete a vulnerable thrower pair while an opposing dive is still possible.
 const exposedAlly=!ban&&foes.length<3&&ctx.attackers&&friends.some(f=>f.role==='Artillery')&&!friends.some(f=>traits.stop.has(f.name));
 const diveGap=!ban&&foes.length<3&&ctx.attackers&&(exposedAlly||role==='Artillery'&&!friends.some(f=>traits.stop.has(f.name)))&&!traits.stop.has(name);
 if(exposedAlly){
  if(traits.stop.has(name)&&!loss)favor(3.5,'Protects your thrower from a dive');
  else if(diveGap)risk(ctx.lock?6:3,'Thrower still needs dive protection')
 }
 const unsafe=!ban&&guardrails(b,ctx,record,placements,risk);
 const signal=!ban&&!opp&&user.enabled?formSignal(user,b.id,foes):null;
 const evidence=assess({record,placements,ban,localBan:localRate?local:null,boost:why.some(s=>s.startsWith('Ninja · +')),hits:seen.size,total:rivals.length,unsafe,loss:loss||diveGap||(!ban&&risks.some(r=>/Dive picks|Unfavorable|Weak recent|Missing |No teammate|still draft a hard|Open map counter/.test(r))),custom:info.rows.length});
 const beforeForm=score;
 const personalDelta=signal&&!unsafe&&(!loss||signal.delta<0)?signal.delta:0;
 if(personalDelta)(personalDelta>0?favor:risk)(Math.abs(personalDelta),signal.text);
 if(pos>=0)why.push(role+' for '+state.mode);
 const primary=!!(seen.size||record||freq||placements.length||why.some(s=>/^(Favorable vs |Trio )/.test(s))||risks.some(s=>/^(Unfavorable vs |Open map counter)/.test(s)));
 const extra=why.some(s=>s.startsWith('Ninja ·'));
 return {b,why,risks,score,beforeForm,primary,extra,evidence,unsafe,diveGap,loss,personalDelta,...info}
 }).sort((a,b)=>Number(a.unsafe)-Number(b.unsafe)||b.score-a.score||a.b.name.localeCompare(b.b.name))
}
function riskNotes(list,i){
 if(i<6)return '';
 const flagged=list.filter(x=>x.unsafe||x.risks.some(r=>r.includes('Dive picks still')||r.includes('Weak recent')));
 return flagged.length?'<details><summary>Risky picks · '+flagged.length+'</summary>'+flagged.map(x=>'<p><b>'+html(x.b.name)+'</b> · '+html(x.risks.slice(-2).join(' · '))+'</p>').join('')+'</details>':''
}
function banSource(show){
 if(!show)return '';
 const d=weight&&!samples().size&&state.rank!=='Diamond'?mapBans():null;
 return d?'<p>'+link(d.url,'Map bans · Ninja')+' · '+d.checked.slice(0,10)+' · all ranks</p>':'<p>Map ban rates unavailable or off. Bans are tactical estimates.</p>'
}
function featuredCard(){
 if(!feed.attempt)return '<p>No BrawlZone feed. '+(secondary()?link(ninjaLink,'Ninja snapshot')+' · '+secondary().checked.slice(0,10):'Tactical estimates only.')+'</p>';
 if(feed.attempt)return (weight&&state.rank!=='Diamond'&&!samples().size&&secondary()&&mapName()?'<p>'+link(ninjaLink,'Brawl Time Ninja')+' · '+secondary().checked.slice(0,10)+(secondary().value.maps[mapName()]?' · Ranked map advantage + overall bans':' · Overall bans only')+'</p>':'')+'<p>'+link('https://brawlzone.net/ranked','BrawlZone')+' · '+dateLabel(feed.ranked?.checked)+' · '+(canWeight()?'Map results enabled':tierSignals().length?'Rank placements enabled':'Map results off or unavailable')+'</p>';

}
$('coach').onclick=()=>{
 const i=state.target;
 if(i<0){
 const summary=start=>{
 const group=state.slots.slice(start,start+3).map(id=>byId.get(id)).filter(Boolean);
 const foes=state.slots.slice(start===6?9:6,start===6?12:9).map(id=>byId.get(id)).filter(Boolean);
 const notes=[];
 if(group.every(b=>!traits.stop.has(b.name)&&b.role!=='Tank'))notes.push('Watch close-range pressure.');
 if(new Set(group.map(b=>b.role)).size<3)notes.push('Check for overlapping roles.');
 if(foes.some(b=>b.role==='Tank')&&!group.some(b=>traits.pressure.has(b.name)))notes.push('Plan how to stop tanks.');
 if(state.mode==='Heist'&&!group.some(b=>traits.safe.has(b.name)))notes.push('Check your safe damage.');
 return teamRating(group)+coverage(group)+'<p>'+html(notes.join(' ')||'No obvious gap in the basic role checks.')+'</p>'
 };
 panel('Draft review','<p>'+html(boardNotice())+'</p><button class="outline" id="open37">Draft performance</button><h3>Your team</h3>'+summary(6)+'<h3>Opponents</h3>'+summary(9)+'<p>Tap any slot on the board to compare replacements.</p><button class="primary" id="postGame">Log my result</button>');$('open37').onclick=()=>performancePanel();$('postGame').onclick=()=>{player();$('victory')?.scrollIntoView?.({block:'center'})};return
 }
 const list=analysis(),real=list.some(x=>x.rows.length),partners=follow40(list);
 const planned=byId.get(state.plan);
 const lead=i<6&&planned?'Protecting '+html(planned.name)+' from suggested bans. ':i>=9?'From the opposing team’s perspective. ':'';
 panel(i<6?'Ban options':i<9?'Your pick options':'Opponent threats',stage40(i)+'<b>'+html(state.map)+' · '+html(label(i))+'</b><p>'+lead+'Tap to '+(i<6?'ban':i<9?'pick':'record a pick')+'. Based on draft rules'+(real?' and your CSV':canWeight()||tierSignals().length?' and Ranked samples':sampleOn()?' and a December sample':'')+'. Confidence rates the evidence.</p><details><summary>'+html(state.rank)+' · How to read confidence</summary><p>High needs two recent map sources, 500+ all-rank decisions and observed results against every known opponent. Medium has partial evidence. Low flags risk, missing matchups or limited data. Bracket sample sizes are unpublished. Featured matchup shifts are percentage points relative to usual performance, not win probabilities. Other matchup advice is a tactical estimate. Confidence describes evidence quality.</p></details><div class="list">'+list.slice(0,8).map((x,n)=>'<button class="item" data-pick="'+x.b.id+'">'+face(x.b)+'<span><b>'+(n+1)+'. '+html(x.b.name)+'</b>'+sourceBadge(x)+evidenceLabel(x)+(partners.has(x.b.id)?'<small class="pair40">Next ally pick · '+html(partners.get(x.b.id))+'</small>':'')+'<small>'+html(x.why.join(' · ')||x.b.role)+'</small>'+(x.risks.length?'<small class="risk">'+html(x.risks.join(' · '))+'</small>':'')+(x.rows.length?'<small>'+html(x.rows.map(r=>r.rank+' '+r.win_rate+'% ('+r.sample_size+')'+(r.counter?' vs '+r.counter:'')+(r.ally?' with '+r.ally:'')).join(' · '))+'</small>':'')+'</span>'+icon('plus')+'</button>').join('')+'</div>'+featuredCard()+banSource(i<6)+riskNotes(list,i)+'<p>Ties sort A–Z. CSV figures are raw win rates with sample sizes.</p>');
 $('body').onclick=e=>{let t=e.target.closest('[data-pick]');if(t){assign(+t.dataset.pick);closePanel()}}
};

function parseCsv(text){
 const lines=[];let row=[],val='',quoted=false;
 text=text.replace(/^\uFEFF/,'')+'\n';
 for(let i=0;i<text.length;i++){
 const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){val+='"';i++}else quoted=!quoted}
 else if(!quoted&&(c===','||c==='\n')){row.push(val.trim());val='';if(c==='\n'){if(row.some(Boolean))lines.push(row);row=[]}}
 else val+=c
 }
 if(quoted||lines.length<2)throw Error('Choose a CSV containing a header and at least one row.');
 const fields=lines.shift().map(h=>h.toLowerCase());
 if(!['map','mode','brawler','win_rate','sample_size'].every(f=>fields.includes(f)))throw Error('Check the columns against the CSV template.');
 return lines.map((a,i)=>{
 const r=Object.fromEntries(fields.map((f,j)=>[f,a[j]||'']));
 if(!r.brawler||!r.map||!r.mode||!r.win_rate||!(+r.win_rate>=0&&+r.win_rate<=100)||!Number.isSafeInteger(+r.sample_size)||+r.sample_size<1)throw Error('Check CSV row '+(i+2));
 return r
 })
}
$('settings').onclick=()=>{
 panel('Data & settings','<b>'+roster.length+' brawlers · '+html(source)+'</b><p>Catalog and portraits from <a href="https://brawlify.com/brawlers" target="_blank" rel="noopener">Brawlify</a>. Maps include older maps. These lists do not confirm current Ranked availability.</p><button class="outline" id="stars">Pause falling stars</button><button class="outline" id="art">'+(images?'Use initials instead of portraits':'Show portraits')+'</button><h3>Season 52 · December 2026</h3><p>The 24-map list comes from <a href="https://brawlhub.co/ranked/ranked-brawl-stars-guide/" target="_blank" rel="noopener">BrawlHub</a> and <a href="https://brawlzone.net/ranked" target="_blank" rel="noopener">BrawlZone</a>. The map picker includes a December fallback. Blend uses overall map results, high-rank placements and Mythic+ bans. All Ranked uses overall map data. Mythic, Legendary and Masters use their bracket placements when available. Masters includes Pro. Bracket views retain all-rank matchups, trios and map context. Diamond requires CSV. Imported map rows take priority.</p><button id="sampleSwitch" class="outline">'+(weight?'Turn off Ranked weighting':'Use Ranked weighting')+'</button><h3>Imported Ranked statistics</h3>'+select('rank','Rank sample',['Blend','All Ranked','Diamond','Mythic','Legendary','Masters'],state.rank)+'<p>For CSV imports, Blend equally weights overall and Legendary/Masters results when both are available. Small samples are adjusted toward 50% for sorting. See Status for data coverage.</p><b>'+stats.length+' rows on this device</b><p>Use one source and date range per file. Import replaces prior stats. No uploads to a server.</p><a href="stats-template.csv" download>CSV template</a><button id="import" class="primary">Import CSV</button>'+(stats.length?'<button id="export" class="outline">Export CSV</button><button id="delete" class="outline">Clear imported stats</button>':'')+'<p>Brawl Coach V4.0.1 · Unofficial fan content. This material is unofficial and is not endorsed by Supercell. See <a href="https://supercell.com/en/fan-content-policy/" target="_blank" rel="noopener">Supercell’s Fan Content Policy</a>.</p>');
 $('sampleSwitch').onclick=()=>{weight=!weight;save('bc3weight',weight);draw();closePanel();notify(weight?'Ranked weighting enabled':'Sample bonus off')};
 $('rank').onchange=()=>{state.rank=$('rank').value;draw()};
 const motion=$('stars');
 if(motion){
 const paint=()=>{const paused=starsPaused();motion.textContent=paused?'Enable falling stars':'Pause falling stars';applyStars()};
 motion.onclick=()=>{save('bcStill',!starsPaused());paint()};paint()
 }
 $('art').onclick=()=>{images=!images;save('bc_art',images);draw();closePanel()};
 $('import').onclick=()=>$('file').click();
 if(stats.length){
 $('delete').onclick=()=>{if(confirm('Delete imported statistics from this device?')){stats=[];save('brawlcoach_stats_v1',[]);closePanel();draw()}};
 $('export').onclick=()=>{
 const fields=['map','mode','brawler','win_rate','pick_rate','sample_size','rank','counter','ally'];
 const csv=[fields.join(','),...stats.map(row=>fields.map(f=>'"'+String(row[f]??'').replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(','))].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='brawl-coach-stats.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 }
 }
};
$('file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;e.target.value='';
 try{if(f.size>4000000)throw Error('Choose a file under 4 MB.');const parsed=parseCsv(await f.text());
 if(stats.length&&!confirm('Replace existing statistics?'))return;
 localStorage.setItem('brawlcoach_stats_v1',JSON.stringify(parsed));stats=parsed;closePanel();draw();notify('Imported '+stats.length+' rows')
 }catch(err){alert(err.message)}
};
async function sync(kind){
 const c=new AbortController(),timeout=setTimeout(()=>c.abort(),12000);
 try{
 const r=await fetch('https://api.brawlapi.com/v1/'+kind,{signal:c.signal,credentials:'omit'});
 if(!r.ok)throw Error();const {list}=await r.json();if(!Array.isArray(list)||!list.length)return;
 if(kind==='brawlers'){
 const gear=Object.fromEntries(list.filter(b=>b.gadgets?.length&&b.starPowers?.length).map(b=>[b.id,[b.gadgets,b.starPowers].map(a=>a.map(i=>[i.name,i.description||'']))]));
 if(Object.keys(gear).length>80)save('bc3options',{source:'BrawlAPI',checked:new Date().toISOString(),value:gear});
 const extra=list.filter(b=>b.released!==false).map(b=>[b.id,b.name,b.rarity?.name,b.class?.name]);
 populate([...catalog,...extra]);save('bc_roster',catalog);source='BrawlAPI + local';chips();grid();featured()
 }else{
 maps=list.filter(m=>Object.hasOwn(modes,m.gameMode?.name)&&typeof m.name==='string'&&Number.isInteger(m.id)).map(m=>({name:m.name,mode:m.gameMode.name,id:m.id}));
 save('bc_maps',maps)
 }
 save('bc3'+kind,Date.now());statusDot()
 }catch{}finally{clearTimeout(timeout)}
}
let feed=read('bc3feed',{}),offline=false;
const fresh=k=>{const age=Date.now()-Date.parse(feed[k]?.checked);
 const hint=String(feed.ranked?.value.age||'').match(/(\d+|an?|one) (minute|hour)/i);
 if(k==='ranked'&&!hint&&!/just now|seconds? ago/i.test(feed.ranked?.value?.age||''))return false;
 const lag=k==='ranked'&&hint?(Number(hint[1])||1)*(hint[2].toLowerCase()==='hour'?3600000:60000):0;
 return age>=-300000&&age+lag<86400000};
const dateLabel=t=>t?new Date(t).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):'No data';
const link=(u,n)=>'<a href="'+html(u)+'" target="_blank" rel="noopener noreferrer">'+html(n)+' ↗</a>';
const lab=(title,s)=>panel(title,'<div class="lab">'+s+'</div>');
const box=s=>'<div class="box">'+s+'</div>';
const line=(s,v)=>'<div class="stat">'+s+'<strong>'+html(v)+'</strong></div>';
const findB=n=>roster.find(b=>key(b.name)===key(n));
const displayB=n=>{let b=findB(n);return b?face(b,true)+html(b.name):html(n)};
const mapRows=()=>feed.ranked?.value.maps||{};
function rotation(){
 return Object.keys(mapRows()).map(name=>{
 const modeSlug=feed.details?.value[name]?.url.split('/maps/')[1]?.split('/')[0];
 const mode=Object.keys(modes).find(m=>key(m)===key(modeSlug));
 return [...featuredMaps,...maps].find(m=>key(m.name)===key(name)&&(!mode||mode===m.mode))||(mode?{name,mode}:null)
 }).filter(Boolean)
}
const mapName=()=>{const n=Object.keys(mapRows()).find(x=>key(x)===key(state.map));if(!n)return;const slug=feed.details?.value[n]?.url.split('/maps/')[1]?.split('/')[0];return (slug?key(slug)===key(state.mode):!!snapshot())?n:undefined};
const rawDetail=()=>feed.details?.checked===feed.ranked?.checked?feed.details?.value[mapName()]:null;
const validPair=r=>Array.isArray(r)&&!!key(r[0])&&!!key(r[1])&&key(r[0])!==key(r[1])&&Number.isSafeInteger(r[2])&&r[2]>=40&&magnitude40(r)>0&&magnitude40(r)<=100;
function detail(){const d=rawDetail();return d?{...d,vs:pairs40(d.vs)}:undefined}

const records=()=>mapRows()[mapName()]||[];
const banData=()=>Object.entries(feed.bans?.value||{}).sort((a,b)=>b[1]-a[1]);
const trioKey=names=>names.map(key).sort().join('/');
const matchTrio=names=>detail()?.trios.find(([team])=>trioKey(team)===trioKey(names));
const canWeight=()=>weight&&fresh('ranked')&&records().length&&state.rank!=='Diamond'&&!samples().size;
function statusDot(){
 const good=rotation().length>0&&rotation().every(m=>mapBans(m.name)?.fetched===feed.attempt)&&!!secondary()&&secondary()!==ninjaSeed&&feed.ninja?.fetched===feed.attempt&&Date.now()-Date.parse(optionsCatalog().checked)<86400000&&!offline&&['ranked','bans','news','details'].every(k=>fresh(k)&&feed[k]?.checked===feed.attempt)&&!!feed.details&&Object.keys(mapRows()).every(n=>feed.details.value[n]?.vs.length&&feed.details.value[n]?.trios.length)&&['maps','brawlers'].every(k=>Date.now()-read('bc3'+k,0)<86400000);
 $('health').dataset.ok=good?'yes':'no';
 seasonStatus()
}
async function refreshFeed(){
 try{
 const r=await fetch('https://raw.githubusercontent.com/kaydencodesss/brawl-coach/main/feed.json',{cache:'no-store',credentials:'omit'});
 if(!r.ok)throw Error();
 const j=await r.json();if(!Number.isFinite(Date.parse(j.attempt))||Date.parse(j.attempt)>Date.now()+300000||!j.ranked?.value.maps||Date.parse(j.attempt)<Date.parse(feed.attempt))throw Error();
 if(j.ranked.checked!==j.details?.checked)j.details=null;
 if(!j.ninja?.value?.maps||!j.ninja.value.bans||Date.parse(feed.ninja?.checked)>Date.parse(j.ninja.checked))j.ninja=feed.ninja;
 if(!j.gear?.value&&feed.gear?.value)j.gear=feed.gear;
 feed=j;save('bc3feed',j);offline=false;grid();featured()
 }catch{offline=true}
 statusDot()
}
$('health').onclick=()=>{
 const show=(k,n)=>line(n,(fresh(k)?feed[k]?.checked===feed.attempt?'Checked':'Cached':feed[k]?'Old':'Missing')+' · '+dateLabel(feed[k]?.checked));
 const ds=Object.values(feed.details?.value||{});
 lab('Data status',box(($('health').dataset.ok==='yes'?'Recent checks':'Partial coverage')+' · '+(offline?'Feed unreachable':'Last run '+dateLabel(feed.attempt)))+
 line('Ninja collection',feed.ninja?.fetched===feed.attempt&&feed.attempt?'Checked this run':feed.ninja?.fetched?'Cached · '+dateLabel(feed.ninja.fetched):'No recent check')+
 line('Current map ban tables',rotation().filter(m=>mapBans(m.name)).length+' / '+rotation().length)+line('Brawl Time Ninja',secondary()?(secondary()===ninjaSeed?'Bundled · ':feed.ninja?.fetched===feed.attempt?'Fetched · ':'Cached · ')+secondary().checked.slice(0,10):'Unavailable or expired')+line('Map bans fetched this run',rotation().filter(m=>feed.attempt&&mapBans(m.name)?.fetched===feed.attempt).length+' / '+rotation().length)+show('ranked','Ranked · '+Object.keys(mapRows()).length+' maps')+show('details','Matchups & trios')+show('bans','Mythic+ bans')+show('news','Official posts')+line('Ability catalog',(optionsCatalog().source||'Catalog')+' · '+Object.keys(optionsCatalog().value||{}).length+' brawlers · '+dateLabel(optionsCatalog().checked))+
 ['maps','brawlers'].map(k=>line('Catalog · '+k,dateLabel(read('bc3'+k,0)))).join('')+
 '<p>'+ds.reduce((n,d)=>n+d.vs.length,0)+' matchup results · '+ds.reduce((n,d)=>n+d.trios.length,0)+' trio records. Season '+html(feed.ranked?.value.season||'unknown')+'. Source sample age at check · '+html(feed.ranked?.value.age||'unknown')+'. '+Object.values(feed.details?.value||{}).reduce((n,d)=>n+Object.keys(d.ranks||{}).length,0)+' high-rank lists. Rank rules need manual review.</p><p>GitHub checks every 6 hours. The header shows the last Ranked check when all checks are recent. A missing or bundled source shows partial coverage. Coach uses BrawlZone for up to 24 hours and Ninja for up to 72 hours. Samples can lag.</p><button class="outline" id="again">Reload feeds</button><p>'+link('https://brawlzone.net/about','BrawlZone methodology')+' · '+link(ninjaLink,'Brawl Time Ninja')+' · '+link('https://brawlify.com','Brawlify')+' · '+link('https://supercell.com/brawlstars/en/blog/','Supercell')+'</p>');
 $('again').onclick=async()=>{$('again').textContent='Checking…';await Promise.all([refreshFeed(),sync('brawlers'),sync('maps')]);if(modal.open&&$('title').textContent==='Data status')$('health').onclick()}
};
function teamRating(group){
 const names=group.map(b=>b.name);
 if(group.length!==3)return 'Fill your three team slots to rate synergy.';
 const record=fresh('ranked')&&matchTrio(names);
 let checks=[new Set(group.map(b=>b.role)).size===3,group.some(b=>traits.stop.has(b.name)||b.role==='Tank'),group.some(b=>traits.reach.has(b.name)||b.role==='Marksman'),group.some(b=>prefs[state.mode].slice(0,2).includes(b.role))];
 return html(names.join(' · '))+'<br><b>Role coverage '+checks.filter(Boolean).length+'/4</b><br>'+checks.map((v,i)=>(v?'✓ ':'– ')+['Variety','Close defense','Range','Mode fit'][i]).join(' · ')+'<p>'+(record?record[2]+'% wins in '+record[1]+' sampled games':'No exact trio record. Coverage is a tactical estimate.')+'</p>'
}
function meta(tab=0){
 const detailMap=fresh('ranked')?detail():null,vs=detailMap?.vs||[],trios=detailMap?.trios||[],rows=fresh('ranked')?records():[];
 const tabs=['Picks','Bans','Vs','Trios','Tiers'];
 let content='',sourceUrl=detailMap?.url||'https://brawlzone.net/ranked';
 if(tab===1){
 sourceUrl='https://brawlzone.net/ranked/stats';
 const d=mapBans();
 content='<h3>'+html(state.map)+' · Ranked bans</h3>'+(d?'<p>'+link(d.url,'Brawl Time Ninja')+' · '+d.checked.slice(0,10)+' · all ranks</p>'+Object.entries(d.bans).map(([n,v])=>line(displayB(n),v+'%')).join(''):box('No fresh map ban rates.'))+'<h3>All maps · Mythic+</h3><p>Share of games banned. Coach uses these rates in Blend only.</p>'+(fresh('bans')?banData():[]).map(([n,v])=>line(displayB(n),v+'%')).join('')
 }else if(tab===0){
 content='<h3>Top sampled picks</h3><p>Adjusted Ranked win rate · all ranks. Counts show decided battles.</p>'+rows.map(([n,c,w,r])=>line(displayB(n)+'<small>'+c.toLocaleString()+(r?' · '+r+'% raw':'')+'</small>',w+'%')).join('')
 }else if(tab===2){
 const foes=state.slots.slice(9).map(id=>byId.get(id)?.name).map(key);
 content='<h3>Counter → opponent</h3><p>Highlighted opponents from your draft come first. These pairings outperformed expectations for the winner or underperformed for the loser. Counts show battles.</p>'+vs.slice().sort((a,b)=>Number(foes.includes(key(b[1])))-Number(foes.includes(key(a[1])))).map(([a,b,n])=>line(displayB(a)+' → '+html(findB(b)?.name||b)+(foes.includes(key(b))?' ★':''),n)).join('')
 }else if(tab===3){
 content=box(teamRating(state.slots.slice(6,9).map(id=>byId.get(id)).filter(Boolean)))+'<h3>Top recorded trios · 14 days</h3><p>Small samples can overstate a team’s strength.</p>'+trios.map(([a,n,w])=>line('<span>'+html(a.join(' · '))+'<br><small>'+n+' games</small></span>',w+'%')).join('')
 }else{
 const list=roster.map(b=>{
 let s=rows.find(r=>key(r[0])===key(b.name)),t=terrainFor(currentMap());
 let points=(prefs[state.mode].includes(b.role)?1:0)+(t==='Open'&&traits.reach.has(b.name)||t==='Bushes'&&traits.spot.has(b.name)||['Walls','Chokes'].includes(t)&&(traits.bounce.has(b.name)||b.role==='Artillery')||state.mode==='Heist'&&traits.safe.has(b.name)?2:0);
 let tier=s?s[2]>=55?0:s[2]>=52?1:s[2]>=49?2:s[2]>=46?3:4:points>=2?1:points?2:t==='Open'&&b.role==='Tank'?4:3;
 return {b,s,tier}
 });
 content='<p>S ≥55%, A ≥52%, B ≥49%, C ≥46%, D below 46%. Unmeasured names use mode and terrain estimates marked ~. No estimated S tiers.</p>'+Array.from('SABCD',(l,i)=>'<h3>'+l+' tier</h3><div class="tier">'+list.filter(x=>x.tier===i).sort((a,b)=>(b.s?.[2]||0)-(a.s?.[2]||0)).map(({b,s})=>'<div>'+face(b,true)+html(b.name)+'<br>'+(s?s[2]+'%':'~')+'</div>').join('')+'</div>').join('')
 }
 if(tab===0&&detailMap?.ranks){
  content='<details><summary>High-rank picks by bracket</summary><small>Top five per bracket. Source omits bracket sample sizes, so Coach uses placement as a weighted signal. Masters includes Pro.</small>'+Object.entries(detailMap.ranks).map(([k,rows])=>'<h3>'+html(k)+'</h3>'+rows.map(([n,w])=>line(displayB(n),w+'%')).join('')).join('')+'</details>'+content
 }
 const k=['ranked','bans','details','details','ranked'][tab];
 lab('Ranked meta','<b>'+html(state.map)+' · '+html(state.mode)+'</b><div class="tabs">'+tabs.map((n,i)=>'<button class="'+(i===tab?'active':'')+'" id="mt'+i+'">'+n+'</button>').join('')+'</div>'+link(sourceUrl,'BrawlZone')+' · '+(fresh(k)?'Checked ':'Old or missing · ')+dateLabel(feed[k]?.checked)+content+([rows,banData(),vs,trios,rows][tab].length?'':box('No verified results for this view. Try another Ranked map or check Status.')));
 tabs.forEach((_,i)=>$('mt'+i).onclick=()=>meta(i))
}
let tierMode='All modes',tierBand='Overall',tierSearch='',savedOnly=false;
let shortlist=read('bcShortlist',[]);
function rotationBoard(mode,band){
 const pool=rotation().filter(m=>mode==='All modes'||mode===m.mode);
 const list=roster.map(b=>({b,results:[],score:0}));
 const index=new Map(list.map(x=>[key(x.b.name),x]));
 let coverage=0;
 for(const m of pool){
  const overall=band==='Overall';
  const rows=!fresh('ranked')?null:overall?mapRows()[m.name]:feed.details?.checked===feed.ranked?.checked?feed.details?.value[m.name]?.ranks?.[band]:null;
  if(!rows?.length)continue;
  coverage++;
  rows.forEach(([name,v,w],i)=>{
   const entry=index.get(key(name));if(!entry)return;
   const rate=overall?w:v;
   const points=(rows.length-i)/rows.length;
   entry.score+=points;
   entry.results.push({m,rate,n:overall?v:null,place:i+1,points})
  })
 }
 list.sort((x,y)=>y.score-x.score||y.results.length-x.results.length||x.b.name.localeCompare(y.b.name));
 const total=list.filter(x=>x.score>0).length;
 let prev=-1,place=0;
 list.forEach((x,i)=>{
  if(Math.abs(x.score-prev)>1e-8){place=i;prev=x.score}
  x.tier=!x.score?'?':'SABCD'[[.05,.20,.45,.75,1].findIndex(c=>place<total*c)];
  x.results.sort((a,b)=>b.points-a.points||b.rate-a.rate)
 });
 return {list,coverage,total}
}
function tierBoard(){
 const choices=['All modes',...new Set(rotation().map(m=>m.mode))];
 if(!choices.includes(tierMode))tierMode=choices[0];
 const {list,coverage,total}=rotationBoard(tierMode,tierBand);
 const onMap=()=>meta(0);
 lab('Meta tier list','<div class="tabs"><button class="active">Season '+html(feed.ranked?.value.season||'—')+'</button><button id="thisMap">Current map</button></div>'+
 '<div class="tierFilters">'+select('tierMode','Mode',choices,tierMode)+select('tierBand','Rank',['Overall','Mythic','Legendary','Masters to Pro'],tierBand)+'</div>'+
 '<div class="row"><input id="tierSearch" placeholder="Find a brawler" type="search" aria-label="Filter tiers" value="'+html(tierSearch)+'"><button id="savedTiers" aria-pressed="'+savedOnly+'">★ Saved</button></div>'+
 '<small>'+link('https://brawlzone.net/ranked','BrawlZone')+' · '+(fresh('ranked')?'Checked ':'Stale or missing · ')+dateLabel(feed.ranked?.checked)+'</small>'+
 '<details><summary>'+coverage+' maps · '+total+' ranked · How tiers work</summary><p>Coach ranks repeat placements in published map lists. First place earns 1 point, second earns one step less, down to 1 divided by list length for last place. Maps count equally. S is the top 5%, then A through 20%, B through 45%, C through 75% and D for the rest. Ties stay together.</p><p>Numbers on portraits count map appearances. Unlisted brawlers have insufficient data. A lower tier can still excel on one map. Bracket lists show five names per map and omit sample counts.</p></details>'+
 '<div id="tierRows"></div><details><summary>Study a draft</summary><p>'+link('https://www.youtube.com/watch?v=ESl7HUWOpps&t=158s','SpenLC · protecting a thrower')+'</p><p>'+link('https://www.youtube.com/watch?v=1Wc2tJZRHYA&t=51s','CryingMan · Heist defense')+'</p><p>'+link('https://www.youtube.com/watch?v=md79j7KpuWU&t=680s','Drage · holding the zone')+'</p><p>'+link('https://www.youtube.com/watch?v=CEEFBI6bI5w&t=12279s','World Finals · FUT vs ZETA')+'</p><small>Study examples only. Placements come from Ranked data.</small></details>');
 $('thisMap').onclick=onMap;
 $('tierMode').onchange=e=>{tierMode=e.target.value;tierBoard()};
 $('tierBand').onchange=e=>{tierBand=e.target.value;tierBoard()};
 function paint(){
 const visible=list.filter(x=>(!savedOnly||shortlist.includes(x.b.id))&&key(x.b.name).includes(key(tierSearch)));
 $('tierRows').innerHTML=!coverage?box('No published results for this view. Check Status or try another rank.'):!visible.length?box(savedOnly?'Tap a brawler on the full list to save it.':'No matching brawlers.'):[...'SABCD?'].map(t=>{
 const group=visible.filter(x=>x.tier===t);if(!group.length)return '';
 return '<section class="band"><b>'+ (t==='?'?'Unlisted':t+' tier')+'</b><small>'+group.length+'</small><div class="tier">'+group.map(({b,results})=>'<button data-tier-id="'+b.id+'">'+face(b,true)+'<span>'+html(b.name)+'</span><small>'+(shortlist.includes(b.id)?'★ ':'')+(results.length||'—')+'</small></button>').join('')+'</div></section>'
 }).join('')
 }
 $('tierSearch').oninput=e=>{tierSearch=e.target.value;paint()};
 $('savedTiers').onclick=()=>{savedOnly=!savedOnly;$('savedTiers').setAttribute('aria-pressed',savedOnly);paint()};
 $('tierRows').onclick=e=>{
 const tile=e.target.closest('[data-tier-id]');if(!tile)return;
 const {b,tier,results}=list.find(x=>x.b.id===+tile.dataset.tierId);
 const priorScroll=modal.scrollTop;
 lab(b.name,'<button id="backTiers" class="outline">Back to tiers</button>'+box('<div class="row">'+face(b)+'<b>'+html(tier==='?'?'Unlisted':tier+' tier')+' · '+html(tierBand)+' · '+html(tierMode)+'</b></div>')+
 '<button class="outline" id="starTier">'+(shortlist.includes(b.id)?'★ Remove from saved':'☆ Save brawler')+'</button><h3>Map results</h3><p>'+(results.length?'Tap a map to switch the draft board. Current picks stay in place.':'No published placements for this filter.')+'</p>'+
 results.map(({m,rate,n,place},i)=>'<button class="tierMap" data-open-map="'+i+'"><span>'+html(m.name)+'<small>'+html(m.mode)+' · #'+place+(n?' · '+n.toLocaleString()+' battles':' · count unavailable')+'</small></span><b>'+rate+'%</b></button>').join(''));
 const back=()=>{tierBoard();modal.scrollTop=priorScroll};
 $('backTiers').onclick=back;
 $('starTier').onclick=()=>{shortlist=shortlist.includes(b.id)?shortlist.filter(x=>x!==b.id):[...shortlist,b.id];save('bcShortlist',shortlist);if(role==='Saved')grid();back()};
 $('body').onclick=e=>{const el=e.target.closest('[data-open-map]');if(el)chooseMap(results[+el.dataset.openMap].m,false)}
 };
 paint()
}

$('meta').onclick=()=>meta();
$('overall').onclick=tierBoard;
const optionsCatalog=()=>{let opt=read('bc3options',{});return !feed.gear||Date.parse(opt.checked)>Date.parse(feed.gear.checked)?opt:feed.gear};
$('build').onclick=()=>{
 lab('Builds','<label>Choose a brawler<select id="buildId">'+roster.map(b=>'<option value="'+b.id+'">'+html(b.name)+'</option>').join('')+'</select></label><div id="gearCard"></div>');
 const el=$('buildId');el.value=state.plan||state.slots.slice(6,9).find(Boolean)||analysis()[0]?.b.id||roster[0].id;
 el.onchange=()=>{
 const b=byId.get(+el.value)||roster[0],catalog=optionsCatalog(),opts=catalog.value?.[b.id],terrain=terrainFor(currentMap());
 const bush=terrain==='Bushes',distance=terrain==='Open',tank=b.role==='Tank';
 const priority=bush?/bush|reveal|vision|speed/i:distance?/range|shield|escape|jump|dash/i:state.mode==='Heist'?/damage|reload|attack/i:tank?/health|heal|shield/i:/slow|stun|damage|heal|knock/i;
 const chosen=(opts||[]).map(arr=>arr.find(i=>priority.test(i[1]))||arr[0]);
 const fallback={Shelly:['Clay Pigeons','Shell Shock'],Colt:['Speedloader','Magnum Special'],Piper:['Auto Aimer','Snappy Sniping'],Brock:['Rocket Fuel','Rocket No. Four'],Edgar:["Let's Fly",'Hard Landing'],Mortis:['Survival Shovel','Coiled Snake'],Frank:['Active Noise Canceling','Power Grab'],Spike:['Life Plant','Curveball'],Bo:['Super Totem','Snare a Bear'],Rico:['Multiball Launcher','Super Bouncy'],Dynamike:['Satchel Charge','Demolition'],Jessie:['Spark Plug','Energize'],Surge:['Power Shield','Serve Ice Cold']};
 const rec=chosen.length?chosen.map(i=>i[0]):fallback[b.name];
 $('gearCard').innerHTML=box('<div class="row">'+face(b)+'<b>'+html(b.name)+' · '+html(state.map)+'</b></div>')+
 (rec?line('Gadget',rec[0])+line('Star power',rec[1]):'<p>Ability list unavailable. Check the current in-game options.</p>')+line('Gears',bush?'Speed + Vision':tank?'Health + Damage':'Shield + Damage')+
 '<p>'+(bush?'Scout bushes and rotate faster.':tank?'Recover between fights and pressure at low health.':'Survive the first hit and trade damage.')+' Tactical estimate · no measured build win rates. Verify unlocks in game.</p>'+
 (opts?'<details><summary>Compare abilities</summary>'+opts.flat().map(([n,d])=>'<b>'+html(n)+'</b><p>'+html(d)+'</p>').join('')+'</details><small>Ability text matched to map or role, first option if tied. '+link('https://brawlify.com/brawlers','Brawlify')+' · '+dateLabel(catalog.checked)+'</small>':'<small>Offline suggestions · '+link('https://brawlify.com/brawlers','Browse abilities')+'</small>')
 };el.onchange()
};
$('notes').onclick=()=>{
 const blog='https://supercell.com/brawlstars/en/blog/',posts=(feed.news?.value||[]).filter(([u])=>u.startsWith(blog));
 lab('Patch notes','<small>SUPERCELL · Checked '+dateLabel(feed.news?.checked)+'</small>'+box(posts.length?link(...posts[0]):link(blog,'Check latest news'))+
 '<p>Latest matching post on the official blog. New links refresh automatically. The highlights below are dated and reviewed separately.</p><h3>November 11, 2026 · Ranked</h3><p>Draft controls changed for picks and bans. Season resets now drop players two ranks instead of six.</p><h3>Buffs</h3>'+line('Hank · HP','5,500 → 6,000')+line('Shelly · main attack','300 → 340')+line('Shelly · Super','320 → 360')+'<h3>Nerfs</h3>'+line('Shade · HP','3,700 → 3,400')+line('Amber · Dancing Flames','14s → 20s')+line('Amber · Fire Starters','24s → 28s')+'<p>'+link(blog+'game-updates/release-notes-november-2026/','Full November changes')+'</p>'+posts.slice(1).map(x=>'<p>'+link(...x)+'</p>').join('')+link(blog,'All official news'))
};
let syncSeq=0, pending='', retryAt=Number(read('bc3retry',0))||0, resetTimer;
function cooldownText(){
 const left=Math.ceil((retryAt-Date.now())/1000);
 return 'BrawlTools rate limit. '+(left<60?'Try again in '+Math.max(1,left)+' seconds.':'Try again after '+new Date(retryAt).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZoneName:'short'})+'.')
}
function showCooldown(){
 clearTimeout(resetTimer);
 const btn=$('lookup');
 if(!btn||pending)return;
 const wait=retryAt-Date.now();
 btn.disabled=wait>0;if($('log38'))$('log38').disabled=wait>0;
 btn.textContent=wait>0?'Sync temporarily paused':'Sync profile & recent matches';
 if(wait>0){
  const hint=$('rateHint');
  if(hint)hint.textContent=cooldownText()+' Saved results and imports are available.';
  resetTimer=setTimeout(showCooldown,Math.min(wait+100,2147483000))
 }else if($('rateHint'))$('rateHint').textContent=''
}
function cleanTag(raw){
 let s=String(raw??'').normalize('NFKC').trim();
 if(/^https?:/i.test(s)){
  try{
   const u=new URL(s);
   if(u.hostname!=='link.brawlstars.com'||u.searchParams.get('action')!=='OpenPlayerProfile')return '';
   s=u.searchParams.get('tag')||''
  }catch{return ''}
 }
 return s.toUpperCase().replace(/[\s\u200b-\u200d]/g,'').replace(/^(#|%23)/,'').replace(/O/g,'0')
}
function sourceTime(raw){
 const value=raw?.timestamp;
 const t=Number(value)>0?Number(value)*(Number(value)<1e12?1000:1):Date.parse(value);
 return Number.isFinite(t)&&t>1500000000000&&t<Date.now()+300000?t:null
}
function profileData(response,id){
 const chain=[response?.data?.player,response?.player,response?.data,response];
 if(chain.some(x=>x?.tag&&cleanTag(x.tag)!==id))throw Error('The returned tag does not match. Previous profile kept.');
 // BrawlTools reports the tag on the outer envelope and trophies in data.
 if(response?.tag&&response.data&&typeof response.data==='object'&&!Array.isArray(response.data)){
  chain.push({...response.data,tag:response.tag})
 }
 if(chain.some(x=>x?.tag&&cleanTag(x.tag)===id)){
  for(const obj of [response?.data?.player,response?.player])if(obj)chain.push({...obj,tag:id})
 }
 const item=chain.find(x=>cleanTag(x?.tag)===id&&Number.isSafeInteger(x.trophies)&&x.trophies>=0);
 if(!item)throw Error('No matching profile in the response. Nothing was replaced.');
 const record={name:String(item.name||'#'+id),tag:'#'+id};
 for(const [k,v] of Object.entries(item))if(Number.isFinite(v))record[k]=v;
 record.brawlers=Array.isArray(item.brawlers)?item.brawlers.filter(b=>b?.name).map(({name,power,trophies})=>({name,power,trophies})):[];
 return record
}
function normalizeGames(raw,id){
 const a=raw?.data??raw;
 const items=a?.items??a?.battlelog?.items??a?.battleLog?.items??a?.battlelog??a?.battleLog??a?.battles??a;
 if(!Array.isArray(items)||[raw,a,a?.battleLog,a?.battlelog].some(o=>o?.tag&&cleanTag(o.tag)!==id))throw Error('Battle history could not be verified.');
 const games=items.filter(g=>g?.battleTime&&g.battle&&typeof g.battleTime==='string'&&battleTimeMs(g.battleTime)<=Date.now()+300000);
 if(items.length&&!games.length)throw Error('Unrecognized battle history. Previous matches kept.');
 const valid=games.filter(({battle:b})=>{
  const participants=[b.teams,b.players].flat(2).filter(x=>x?.tag);
  return participants.some(x=>cleanTag(x.tag)===id)||(!participants.length&&[raw,a,a?.battleLog,a?.battlelog].some(o=>cleanTag(o?.tag)===id))
 });
 if(games.length&&!valid.length)throw Error('No matching player in battles.');
 return valid
}
function lookupError(status,retry){
 if(status===429){
  const seconds=/^\d+$/.test(String(retry))?Number(retry):Math.ceil((Date.parse(retry)-Date.now())/1000);
  retryAt=Date.now()+Math.max(1,Number.isFinite(seconds)?seconds:60)*1000;
  save('bc3retry',retryAt);
  return cooldownText()
 }
 if(status===404)return 'No record found. Check the tag or try Sync battles only. The provider may lack this profile.';
 if(status===400||status===422)return 'Tag rejected. Copy your player tag from the in-game profile.';
 if(status===401||status===403)return 'Lookup access denied. Use the public profile link or try later.';
 if(status>=500)return 'Lookup is temporarily unavailable. Try again later.';
 return 'Request failed ('+status+'). Please try later.'
}
const lookupHost='https://brawl-coach-lookup.satinyraccoon34.chatgpt.site';
async function playerRequest(id,path=''){
 if(navigator.onLine===false)throw Error('Offline. Reconnect to sync.');
 if(Date.now()<retryAt)throw Error(cooldownText());
 // Retry transport failures only. Never retry a rate limit, declined tag or denial.
 for(const direct of [true,false]){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),direct?8000:9000);
  const common={signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'};
  try{
   let r;
   try{
    r=direct?await fetch('https://api.brawltools.net/players/'+id+path,common):
     await fetch(lookupHost+'/lookup',{...common,method:'POST',headers:{'Content-Type':'text/plain'},body:(path?'battles:':'profile:')+id})
   }catch{
    if(direct)continue;
    throw Error(controller.signal.aborted?'Lookup timed out. Try again.':'Cannot reach BrawlTools. Use the import menu below.')
   }
   if(direct&&[502,503,504].includes(r.status)&&!r.headers?.get('Retry-After'))continue;
   if(!r.ok)throw Object.assign(Error(lookupError(r.status,r.headers?.get('Retry-After'))),{status:r.status});
   try{return await r.json()}catch{throw Error('Incomplete response. Try again later.')}
  }finally{clearTimeout(timer)}
 }

}
function copiedStats(text,id){
 const clean=text.trim().replace(/[\u202f\u00a0](?=\d{3}\b)/g,'').replace(/,(?=\d{3}\b)/g,'').replace(/\s+/g,' ');
 const tag=clean.match(/#([0289PYLQGRJCUV]{3,14})\b/i);
 if(!tag||cleanTag(tag[1])!==id)throw Error('Include the matching #tag at the top of the profile.');
 const section=clean.slice(tag.index+tag[0].length);
 const t=section.match(/\bTrophies\s*(\d{1,8})\b\s*best\s*(\d{1,8})\b/i);
 if(!t||+t[2]<+t[1])throw Error('Copy the English profile including Trophies and best, or paste player JSON.');
 const info={name:'#'+id,tag:'#'+id,trophies:+t[1],highestTrophies:+t[2]};
 const power=section.match(/Ranked\s*(?:[A-Za-z ]+)?(\d+)\s*points/i),wins=section.match(/3v3 victories\s*(\d+)/i);
 if(power)info['Ranked points']=+power[1];
 if(wins)info['3v3 victories']=+wins[1];
 const result=section.match(/Battle record\s*28 days.{0,100}?(\d+)\s*wins\s*(\d+)\s*losses/i);
 if(result){info['28-day wins']=+result[1];info['28-day losses']=+result[2]}
 return info
}
function importPlayer(id,text){
 if(!text.trim()||text.length>2000000)throw Error('Paste profile text or JSON under 2 MB.');
 if(!/^[0289PYLQGRJCUV]{3,14}$/.test(id))throw Error('Enter your tag above first.');
 const p=storedPlayer(id);
 let raw,info;
 if(/^[\[{]/.test(text.trim())){
  try{raw=JSON.parse(text)}catch{throw Error('Invalid JSON. Copy the full response.')}
  const obj=raw?.data??raw;
  if(Array.isArray(obj)||obj?.items||obj?.battlelog||obj?.battleLog||obj?.battles){
   const games=normalizeGames(raw,id).filter(({battle:b})=>[b.teams,b.players].flat(2).some(x=>x?.tag&&cleanTag(x.tag)===id));
   if(!games.length)throw Error('No battles with your player tag found.');
   const merged=mergeLog(p.games,games,id,'Imported');
   if(!games.some(g=>['victory','defeat','draw'].includes(g.battle.result)))throw Error('No matches with a win, loss or draw.');
   if(!merged.some(g=>g.origin==='Imported'&&games.some(i=>battleTimeMs(i.battleTime)===battleTimeMs(g.t))))throw Error('These battles are already synced. Saved results kept.');
   p.games=merged;p.logged=Date.now();p.logOrigin='Imported'
  }else info=profileData(raw,id)
 }else info=copiedStats(text,id);
 if(info){
  p.info=info;p.checked=Date.now();p.origin='Imported';p.sourceTime=sourceTime(raw);
  if(p.history.at(-1)?.[1]!==info.trophies)p.history.push([p.checked,info.trophies])
 }
 localStorage.setItem('player3_'+id,JSON.stringify(p));localStorage.setItem('bc3tag',JSON.stringify(id));
 return info?'Imported profile snapshot. No live sync.':'Imported matching battles. Duplicates count once.'+matchSummary(p)
}
function trackedRanked(games){
 // The API also uses soloRanked for Power League style Ranked matches.
 return games.filter(g=>['soloranked','teamranked','ranked'].includes(key(g.type)))
}
const importPane=()=>'<details class="copy"><summary>Import a profile or battle log</summary><p>Enter your tag above. Open Player JSON, copy all the text, paste it here and tap Import. Repeat with Battle JSON for tracked results. You can also paste the English profile text from your #tag through your stats.</p><div id="sourceLinks"></div><label>Load JSON from Files<input type="file" accept=".json,application/json" id="logFile37"></label><textarea id="pasteStats" placeholder="Paste profile text or JSON" aria-label="Profile text or JSON" spellcheck="false"></textarea><small>Imported snapshots are saved locally. Importing a profile replaces its displayed stats. Your history stays intact. Never paste API keys or sign-in details.</small><button id="applyStats" class="outline">Import to this device</button><p id="importError" role="status"></p></details>';
function sourceLinks(){
 const id=cleanTag($('tag').value);
 $('sourceLinks').innerHTML=/^[0289PYLQGRJCUV]{3,14}$/.test(id)?link('https://api.brawltools.net/player/'+id,'Open #'+id+' on BrawlTools')+'<p>'+link('https://api.brawltools.net/players/'+id,'Player JSON')+' · '+link('https://api.brawltools.net/players/'+id+'/battlelog','Battle JSON')+'</p>':'Enter your player tag first.'
}

function storedPlayer(tag){return read('player3_'+tag,{manual:[],games:[],history:[]})}
async function resolvePlayer(battlesOnly=false){
 if(pending||Date.now()<retryAt)return;
 const id=cleanTag($('tag').value);
 if(!/^[0289PYLQGRJCUV]{3,14}$/.test(id)){$('result').textContent='Enter your player tag or official profile link.';return}
 const generation=++syncSeq;
 pending=id;
 $('result').textContent='Checking #'+id+'…';$('lookup').disabled=$('log38').disabled=$('tag').disabled=true;
 let msg='',active=false,phase='Profile';
 function persist(p){
  localStorage.setItem('player3_'+id,JSON.stringify(p));
  localStorage.setItem('bc3tag',JSON.stringify(id));active=true
 }
 try{
  let p=storedPlayer(id);
  const age=Date.now()-p.checked;
  const matching=p.info?.tag==='#'+id;
  const reuse=matching&&p.origin==='Synced'&&age>=0&&age<30000;
  const resume=matching&&p.origin==='Synced'&&p.awaitingLog&&age>=0&&age<300000;
  if(!battlesOnly&&!resume&&!reuse){
   const raw=await playerRequest(id);
   if(syncSeq!==generation)return;
   const profile=profileData(raw,id),stamp=sourceTime(raw);
   p=storedPlayer(id);
   const recent=stamp&&timely(stamp,24);
   if(p.info&&(!recent||p.sourceTime>stamp)){
    msg='Provider record is old or undated. Saved profile kept. ';
   }else{
    p.info=profile;p.origin=recent?'Synced':stamp?'Older snapshot':'Undated snapshot';
    p.sourceTime=stamp;p.checked=Date.now();p.awaitingLog=true;
    if(recent&&p.history.at(-1)?.[1]!==profile.trophies)p.history.push([stamp,profile.trophies]);
    msg=recent?'Profile synced. ':'Profile date is old or unavailable. Power levels disabled. ';
   }
   persist(p)
  }else if(!battlesOnly){
   persist(p);msg='Using recent profile. '
  }
  phase='Battle log';
  if(p.logOrigin==='Synced'&&Date.now()>=p.logged&&Date.now()-p.logged<30000&&(battlesOnly||reuse)&&!p.awaitingLog){
   persist(p);msg+='Battle log checked within 30 seconds. Showing saved results.';return
  }
  if($('result'))$('result').textContent=msg+'Checking recent battles…';
  const raw=await playerRequest(id,'/battlelog');
  if(syncSeq!==generation)return;
  const items=normalizeGames(raw,id);
  if(!items.some(g=>['victory','defeat','draw'].includes(g.battle.result))){
   msg+=items.length?'No scored results returned. Saved history kept.':'No battles returned. Saved history kept.';return
  }
  const latest=storedPlayer(id),before=new Set(latest.games.map(g=>g.t));
  latest.games=mergeLog(latest.games,items,id);
  latest.awaitingLog=false;latest.logged=Date.now();latest.logOrigin='Synced';
  latest.logSourceTime=sourceTime(raw);
  const added=latest.games.filter(g=>!before.has(g.t)).length;
  persist(latest);
  const newest=Math.max(...items.map(g=>battleTimeMs(g.battleTime)));
  msg+=(added?added+' new results tracked.':'No new results.')+' Latest returned battle · '+dateLabel(newest)+'.'+matchSummary(latest)
 }catch(e){
  const detail=phase==='Battle log'&&e.status===404?'No battle history available for this tag. Saved results kept.':e.message;
  msg+=phase+' · '+detail
 }finally{
  if(generation===syncSeq){
   pending='';
   if(active){grid();featured()}
   if(modal.open&&$('title').textContent==='Player tracker')player(msg,active?'':id)
  }
 }
}
function newestBattle(games){
 const t=battleTimeMs(games[0]?.t);
 return Number.isFinite(t)?'Newest battle '+dateLabel(t)+' · ':''
}
function totals(rows){
 let counts=['victory','defeat','draw'].map(r=>rows.filter(x=>x.r===r).length),[w,l,d]=counts;
 return w+' W · '+l+' L · '+d+' D · '+(w+l?(100*w/(w+l)).toFixed(1)+'% wins':'No decisions')
}
function mergeLog(old,items,id,origin='Synced'){
 const stamp=t=>battleTimeMs(t)||t;
 const all=new Map(old.map(x=>[stamp(x.t),x]));
 for(let i of items)if(i?.battleTime&&['victory','defeat','draw'].includes(i.battle?.result)){
  const owners=[i.battle.teams,i.battle.players].flat(2).filter(x=>id&&x?.tag&&cleanTag(x.tag)===id);
  const mine=owners.length===1?battlePick(owners[0]):null;
  const when=stamp(i.battleTime),prior=all.get(when),board=battleBoard(i,id);
  if(!Number.isFinite(when)||when>Date.now()+300000)continue;
  if(prior?.origin==='Synced'&&origin==='Imported')continue;
  if(prior?.origin===origin&&prior.board&&!board)continue;
  const mode=key(i.battle.mode||i.event?.mode),map=i.event?.map||i.battle.mode;
  const same=prior?.origin===origin&&prior.map===map&&prior.r===i.battle.result&&prior.type===i.battle.type;
  all.set(when,{t:prior?.t||i.battleTime,r:i.battle.result,map,type:i.battle.type,mode,
   brawler:mine?.name||(!owners.length&&same?prior.brawler:undefined),board,origin,
   confirmed:!mine&&!board&&same?prior.confirmed:undefined})
 }
 return [...all.values()].sort((a,b)=>battleTimeMs(b.t)-battleTimeMs(a.t)).slice(0,2000)
}
function player(msg='',attempt=''){
 const tag=read('bc3tag',''),storage='player3_'+tag,p=read(storage,{manual:[],games:[],history:[]}),a=p.info;
 lab('Player tracker','<button class="wide perfLink" id="showReport37">'+icon('chart')+' Draft performance · '+matchBoards(p).links.length+' linked</button><button class="wide" id="picks38">Personal picks · '+(tag&&read('personal_'+tag,false)?'On':'Off')+'</button><label>Public player tag<input id="tag" maxlength="250" autocomplete="off" placeholder="#PLAYER" value="'+html(attempt?'#'+attempt:tag?'#'+tag:'')+'"></label><small>Sync sends your public tag to '+link('https://api.brawltools.net/docs','BrawlTools')+'. If the connection fails, '+link(lookupHost,'Brawl Coach Lookup')+' can forward the same tag. History stays on this device. Never enter login details.</small><button class="primary" id="lookup">Sync profile & recent matches</button><button class="outline" id="log38">Sync battles only</button><button class="outline" id="local37">Use tag locally without sync</button><p id="rateHint" role="status"></p><p id="result" role="status">'+html(msg)+'</p>'+
 (attempt?'<p>'+link('https://api.brawltools.net/player/'+attempt,'Check #'+attempt+' on BrawlTools')+'</p>'+(storedPlayer(attempt).info?'<button class="outline" id="cached">Open saved #'+attempt+'</button>':'')+'<small>Showing '+(tag?'#'+tag:'guest')+' below.</small>':'')+
 (attempt||Date.now()<retryAt?importPane().replace('<details','<details open'):importPane())+
 (tag?'<p>'+link('https://api.brawltools.net/player/'+tag,'View #'+tag+' on BrawlTools')+'</p>':'')+
 (a?box('<b>'+html(a.name)+'</b> · '+html(p.origin==='Synced'&&(!p.sourceTime||!timely(p.sourceTime,24))?'Saved profile':p.origin||'Saved')+' · retrieved '+dateLabel(p.checked)+(p.sourceTime?'<br><small>Provider record · '+dateLabel(p.sourceTime)+'</small>':'')+line('Trophies',a.trophies)+line('Best',a.highestTrophies??'—')+line('Change since first record',a.trophies-(p.history[0]?.[1]??a.trophies)))+
 '<details><summary>Profile and brawler stats</summary>'+Object.entries(a).filter(([k,v])=>typeof v==='number'&&k!=='trophies').map(([k,v])=>line(html(k),v)).join('')+
 (a.brawlers||[]).map(b=>line(html(b.name)+' · Power '+html(b.power),b.trophies+' trophies')).join('')+'</details><details><summary>Trophy progress</summary>'+p.history.slice().reverse().map(([t,v])=>line(dateLabel(t),v)).join('')+'</details>':'')+
 (trackedRanked(p.games).length?'<h3>Tracked Ranked · '+trackedRanked(p.games).length+' results</h3>'+box(totals(trackedRanked(p.games)))+'<small>Ranked, soloRanked and teamRanked games. Totals can include imports. Personal picks use one source at a time.</small>':'')+
 '<h3>Tracked results · all modes</h3>'+box(totals(p.games))+'<small>'+newestBattle(p.games)+html(p.logOrigin||'Last update')+' '+dateLabel(p.logged)+' · Up to 2,000 observed battles across modes. Refresh after playing to reduce gaps. Draws excluded from win rate.</small>'+
 '<p>Tracked only. This is not a lifetime win rate. Only battles with a result count.</p><details><summary>Match history by map</summary>'+[...new Set(p.games.map(g=>g.map))].map(m=>line(html(m),totals(p.games.filter(g=>g.map===m)))).join('')+'</details>'+
 '<h3>Manual Ranked log · '+html(tag?'#'+tag:'Guest')+'</h3>'+box(totals(p.manual))+'<small>'+html(state.map)+' · Kept separate to avoid double counting</small>'+resultPanel(p.manual)+'<div class="tabs"><button id="victory">Win</button><button id="defeat">Loss</button><button id="draw">Draw</button><button id="reverse">Undo</button></div>'+
 p.manual.slice(0,6).map(g=>line(html(g.map)+' · '+dateLabel(g.t),g.r)).join('')+(tag?'<button class="outline" id="guest38">Switch to guest · keep history</button>':'')+'<button class="outline" id="forget">Clear this local profile</button>');
 for(const r of ['victory','defeat','draw','reverse'])$(r).onclick=()=>{
  if(pending||read('bc3tag','')!==tag)return;
  const latest=storedPlayer(tag);
  if(r==='reverse')latest.manual.shift();
  else{
   const pick=pickHistory().find(d=>d.id===Number($('played')?.value));
   const boardId=state.session?.id;
   if(pick&&boardId&&latest.manual.some(g=>g.boardId===boardId&&g.pick)){notify('Already tagged. Undo the result to change it.');return}
   latest.manual.unshift({t:Date.now(),r,map:state.map,mode:state.mode,pick,boardId})
  }
  save(storage,latest);player()
 };
 if(tag)$('guest38').onclick=()=>{if(pending)return;save('bc3tag','');lastForm=null;draw();player('Guest mode. Select your tag again to reopen saved data.')};
 $('forget').onclick=()=>{if(confirm('Clear this profile and both match histories on this device?')){syncSeq++;pending='';localStorage.removeItem(storage);lastForm=null;localStorage.removeItem('personal_'+tag);localStorage.removeItem('formSource_'+tag);save('bc3tag','');if(state.session?.owner===tag){state.session=null;state.decisions={};log=[]}draw();player()}};
 $('tag').oninput=sourceLinks;sourceLinks();
 $('showReport37').onclick=()=>performancePanel();
 $('local37').onclick=()=>{
  if(pending)return;
  const id=cleanTag($('tag').value);
  if(!/^[0289PYLQGRJCUV]{3,14}$/.test(id)){$('result').textContent='Enter your player tag first.';return}
  save('bc3tag',id);grid();featured();player('Tag selected locally. Start a new draft, then sync or import a battle log to match it.')
 };
 $('logFile37').onchange=async e=>{
  const file=e.target.files?.[0],area=$('pasteStats'),error=$('importError');if(!file)return;
  try{
   if(file.size>2000000)throw Error('Choose JSON under 2 MB.');
   const body=await file.text();JSON.parse(body);area.value=body;error.textContent='Loaded locally. Check the tag and tap Import.'
  }catch{error.textContent='Choose a valid JSON battle log or profile under 2 MB.';area.value=''}
 };
 $('applyStats').onclick=()=>{
  if(pending)return;
  try{player(importPlayer(cleanTag($('tag').value),$('pasteStats').value));grid();featured()}
  catch(e){$('importError').textContent=e.message}
 };
 $('lookup').onclick=()=>resolvePlayer();$('log38').onclick=()=>resolvePlayer(true);showCooldown();
 $('picks38').onclick=()=>{if(tag)learningPanel();else{$('result').textContent='Sync or use your tag locally first.';$('tag').focus()}};
 $('tag').onkeydown=e=>{if(e.key==='Enter')resolvePlayer()};
 if(!attempt&&p.origin==='Synced'&&p.awaitingLog&&Date.now()-p.checked<5*60e3&&!pending&&Date.now()>=retryAt)$('lookup').textContent='Retry recent matches';
 if(pending){$('log38').disabled=true;$('local37').disabled=true;$('lookup').disabled=true;$('tag').disabled=true;$('result').textContent='Syncing #'+pending+'…'}
 if(attempt&&$('cached'))$('cached').onclick=()=>{save('bc3tag',attempt);grid();featured();player('Saved copy · no live refresh.')}
}
$('profile').onclick=()=>player();

const motionQuery=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):null;
function starsPaused(){return read('bcStill',!!motionQuery?.matches)}
function applyStars(){
 document.body?.classList.toggle('still',starsPaused());
 document.body?.classList.toggle('moving',!starsPaused())
}
motionQuery?.addEventListener?.('change',applyStars);
const ninjaSeed={"checked":"2026-12-25T00:00:00Z","value":{"maps":{"Center Stage":[["Jacky",9.2],["Rosa",6.4],["Frank",6.4]],"Pinball Dreams":[["Jacky",7.7],["Frank",6.2],["Bibi",5.9]],"Sneaky Fields":[["Jacky",8.7],["Rosa",6.9],["Emz",5.9]],"Bridge Too Far":[["8-bit",8.5],["Nori",6.5],["Melodie",6.4]],"Hot Potato":[["Bibi",9.1],["Nita",8.8],["Edgar",8.5]],"Kaboom Canyon":[["Melodie",8.1],["Nori",7.9],["Bibi",7.6]],"Belle's Rock":[["Mr. P",8.7],["Thunder Frogs",7.9],["Edgar",7.8]],"Flaring Phoenix":[["Pearl",9.2],["Mr. P",8.1],["Grom",7.5]],"New Horizons":[["Pearl",8.7],["Mr. P",8.4],["Edgar",7.5]],"Dry Season":[["Mr. P",10.9],["Bolt",10.3],["Bo",5.6]],"Hideout":[["Mr. P",9.2],["Bolt",9],["Bo",6.3]],"Layer Cake":[["Mr. P",9.7],["Bolt",8.7],["Bo",6.1]],"Dueling Beetles":[["Bo",9.3],["Chuck",8.1],["Bibi",6.2]],"Open Business":[["Hank",10.4],["Chuck",8.9],["Bo",7.8]],"Parallel Plays":[["Juju",10.8],["Hank",9.9],["Doug",8]],"Double Swoosh":[["Bolt",8],["Bo",7.7],["Mr. P",6.7]],"Gem Fort":[["Bo",7.5],["Bolt",7.2],["Mr. P",6.3]],"Hard Rock Mine":[["Mr. P",8],["Bo",7.5],["Bolt",6.3]]},"bans":{"Edgar":52.2,"Thunder Frogs":50.3,"Vince":19.5,"Nori":19,"Brock":17.2,"Mandy":17},"byMap":{"Center Stage":{"checked":"2026-12-25T00:00:00Z","bans":{"Rico":58.8,"Edgar":48.5,"Thunder Frogs":43.4,"Griff":25.1,"Surge":22.7,"Lou":22.6},"url":"https://brawltime.ninja/tier-list/mode/brawl-ball/map/Center-Stage"},"Sneaky Fields":{"checked":"2026-12-25T00:00:00Z","bans":{"Edgar":50.1,"Thunder Frogs":43.1,"Rico":34.7,"Bull":33.6,"Surge":27.6,"Griff":26.5},"url":"https://brawltime.ninja/tier-list/mode/brawl-ball/map/Sneaky-Fields"},"Triple Dribble":{"checked":"2026-12-25T00:00:00Z","bans":{"Edgar":58.6,"Thunder Frogs":52.8,"Surge":29.8,"Rico":26.8,"Bibi":20.3,"Lou":20},"url":"https://brawltime.ninja/tier-list/mode/brawl-ball/map/Triple-Dribble"},"Hot Potato":{"checked":"2026-12-25T00:00:00Z","bans":{"Chuck":47.9,"Edgar":45,"Nori":38,"Mico":37.2,"Melodie":33.9,"Rico":32.7},"url":"https://brawltime.ninja/tier-list/mode/heist/map/Hot-Potato"},"Kaboom Canyon":{"checked":"2026-12-25T00:00:00Z","bans":{"Nori":41.4,"Mico":41,"Chuck":40.7,"Edgar":39.5,"Melodie":38,"8-bit":24.7},"url":"https://brawltime.ninja/tier-list/mode/heist/map/Kaboom-Canyon"},"Safe Zone":{"checked":"2026-12-25T00:00:00Z","bans":{"Chuck":53.7,"Nori":39.8,"Melodie":34.8,"Mico":34.6,"Edgar":34.6,"8-bit":27.8},"url":"https://brawltime.ninja/tier-list/mode/heist/map/Safe-Zone"},"Belle's Rock":{"checked":"2026-12-25T00:00:00Z","bans":{"Edgar":61.5,"Thunder Frogs":57.9,"Tick":35.8,"Mandy":29.8,"Brock":28,"Mr. P":26.6},"url":"https://brawltime.ninja/tier-list/mode/knockout/map/Belle%27s-Rock"},"Flaring Phoenix":{"checked":"2026-12-25T00:00:00Z","bans":{"Edgar":61.9,"Thunder Frogs":51.7,"Mandy":39.2,"Brock":31.6,"Tick":29.8,"Mr. P":28.2},"url":"https://brawltime.ninja/tier-list/mode/knockout/map/Flaring-Phoenix"},"New Horizons":{"checked":"2026-12-25T00:00:00Z","bans":{"Edgar":56.5,"Thunder Frogs":48.8,"Mandy":40.7,"Brock":37.6,"Mr. P":27.6,"Vince":23.9},"url":"https://brawltime.ninja/tier-list/mode/knockout/map/New-Horizons"},"Dry Season":{"checked":"2026-12-25T00:00:00Z","bans":{"Edgar":56.7,"Thunder Frogs":48.2,"Mandy":41.1,"Brock":34.9,"Mr. P":29.3,"Vince":25.5},"url":"https://brawltime.ninja/tier-list/mode/bounty/map/Dry-Season"},"Layer Cake":{"checked":"2026-12-25T00:00:00Z","bans":{"Edgar":66.5,"Thunder Frogs":55.5,"Tick":33,"Mr. P":28,"Mico":25.2,"Nori":23},"url":"https://brawltime.ninja/tier-list/mode/bounty/map/Layer-Cake"},"Shooting Star":{"checked":"2026-12-25T00:00:00Z","bans":{"Mandy":48.9,"Edgar":43.3,"Thunder Frogs":43.2,"Brock":36.6,"Piper":36,"Mr. P":24.8},"url":"https://brawltime.ninja/tier-list/mode/bounty/map/Shooting-Star"},"Dueling Beetles":{"checked":"2026-12-25T00:00:00Z","bans":{"Thunder Frogs":50.2,"Edgar":49.8,"Lou":42.7,"Tick":32.5,"Bo":30.9,"Emz":24.5},"url":"https://brawltime.ninja/tier-list/mode/hot-zone/map/Dueling-Beetles"},"Open Business":{"checked":"2026-12-25T00:00:00Z","bans":{"Thunder Frogs":49.6,"Edgar":47.6,"Lou":43.6,"Bo":32.4,"Tick":29,"Emz":24},"url":"https://brawltime.ninja/tier-list/mode/hot-zone/map/Open-Business"},"Parallel Plays":{"checked":"2026-12-25T00:00:00Z","bans":{"Edgar":52.4,"Thunder Frogs":49.5,"Mico":32.6,"Shade":30,"Doug":28.9,"Surge":28.1},"url":"https://brawltime.ninja/tier-list/mode/hot-zone/map/Parallel-Plays"},"Ring of Fire":{"checked":"2026-12-25T00:00:00Z","bans":{"Lou":46.2,"Thunder Frogs":44,"Edgar":40,"Bo":38.1,"Tick":35.8,"Amber":27.3},"url":"https://brawltime.ninja/tier-list/mode/hot-zone/map/Ring-of-Fire"},"Double Swoosh":{"checked":"2026-12-25T00:00:00Z","bans":{"Edgar":51,"Thunder Frogs":40.6,"Amber":29.4,"Bo":27,"Emz":23.8,"Surge":23.8},"url":"https://brawltime.ninja/tier-list/mode/gem-grab/map/Double-Swoosh"},"Hard Rock Mine":{"checked":"2026-12-25T00:00:00Z","bans":{"Edgar":55.6,"Thunder Frogs":44.6,"Rico":42.5,"Bo":25.8,"Vince":22.9,"Surge":22.4},"url":"https://brawltime.ninja/tier-list/mode/gem-grab/map/Hard-Rock-Mine"},"Undermine":{"checked":"2026-12-25T00:00:00Z","bans":{"Edgar":53.1,"Thunder Frogs":42.7,"Bo":28.2,"Rico":27.9,"Vince":24.1,"Surge":23.4},"url":"https://brawltime.ninja/tier-list/mode/gem-grab/map/Undermine"},"Pinball Dreams":{"checked":"2026-12-25T00:00:00Z","bans":{"Edgar":55.4,"Thunder Frogs":49.9,"Rico":34.8,"Surge":27.9,"Griff":25.7,"Lou":22.9},"url":"https://brawltime.ninja/tier-list/mode/brawl-ball/map/Pinball-Dreams"},"Bridge Too Far":{"checked":"2026-12-25T00:00:00Z","bans":{"Chuck":50.3,"Melodie":38,"Mandy":35.1,"8-bit":34.8,"Nori":32.8,"Brock":29.3},"url":"https://brawltime.ninja/tier-list/mode/heist/map/Bridge-Too-Far"},"Out in the Open":{"checked":"2026-12-25T00:00:00Z","bans":{"Brock":49.3,"Mandy":48.3,"Edgar":47,"Thunder Frogs":39.9,"Piper":30.3,"Mr. P":27.1},"url":"https://brawltime.ninja/tier-list/mode/knockout/map/Out-in-the-Open"},"Hideout":{"checked":"2026-12-25T00:00:00Z","bans":{"Edgar":50,"Thunder Frogs":47.2,"Mandy":43.2,"Brock":37.9,"Piper":29.4,"Mr. P":26.2},"url":"https://brawltime.ninja/tier-list/mode/bounty/map/Hideout"},"Gem Fort":{"checked":"2026-12-25T00:00:00Z","bans":{"Edgar":53.6,"Thunder Frogs":42.9,"Bo":28,"Rico":26.9,"Surge":24.5,"Lou":22},"url":"https://brawltime.ninja/tier-list/mode/gem-grab/map/Gem-Fort"}}}};
const ninjaLink='https://brawltime.ninja/tier-list/ranked';
function secondary(){
 return [feed.ninja,ninjaSeed].filter(x=>x?.value?.maps&&x.value.bans&&timely(x.checked,72)).sort((a,b)=>Date.parse(b.checked)-Date.parse(a.checked))[0]||null
}
// A single source per tag. Keep the draft log separate from general Ranked
// history. Never let one linked series contribute several rounds.
function learningRows(p,source,now=Date.now(),audit={}){
 const count=k=>audit[k]=(audit[k]||0)+1;
 const recent=t=>Number.isFinite(t)&&t<=now&&now-t<28*864e5;
 const decided=r=>r==='victory'||r==='defeat';
 const seen=new Set(),rows=[];
 if(source==='Manual'){
  for(const g of p.manual||[]){
   if(!g.boardId||!g.pick?.id||!recent(g.t)||!decided(g.r)||seen.has(g.boardId))continue;
   seen.add(g.boardId);
   rows.push({t:g.t,id:g.pick.id,map:key(g.map),mode:key(g.mode),win:g.r==='victory',vs:[]})
  }
 }
 const boards=new Map();
 const signature=(m,mode,a,b)=>[key(m),key(mode),a,b].join('|');
 for(const d of p.boards||[]){
  const k=signature(d.map,d.mode,sideKey(d.allies),sideKey(d.enemies));
  if(!boards.has(k))boards.set(k,[]);
  boards.get(k).push(d)
 }
 const matched=new Set(matchBoards(p).links.filter(x=>x.origin===source).map(x=>x.t));
 const last=new Map(),partial=new Map(),complete=new Map();
 const manual=source==='Manual';
 const near=(a,b)=>Math.abs(a-b)<1200000;
 const owned=(map,id)=>key(map)+'|'+id;
 // Protect complete lineups regardless of which round came first.
 const games=trackedRanked(p.games||[]).filter(g=>manual?g.confirmed&&!g.board&&!g.brawler:g.origin===source);
 for(const g of games.filter(g=>g.board)){
  const k=owned(g.map,g.board.id);
  if(!complete.has(k))complete.set(k,[]);
  complete.get(k).push(battleTimeMs(g.t))
 }
 for(const g of games.slice().reverse()){
  const t=battleTimeMs(g.t),b=g.board;
  if(!recent(t)){count('Outside 28 days or invalid time');continue}
  if(!decided(g.r)){count('Draw or undecided');continue}
  if(seen.has(t)){count('Repeat rounds');continue}
  const id=b?.id||(manual?byId.get(g.confirmed)?.id:g.brawler&&findB(g.brawler)?.id);
  if(!id){count('Missing player pick');continue}
  if(!b){
   const k=owned(g.map,id);
   if((p.boards||[]).some(d=>key(d.map)===key(g.map)&&t>=Math.floor(d.t/1000)*1000&&t<=d.t+1200000)){
    count('Possible saved draft');continue
   }
   if(near(t,partial.get(k))||complete.get(k)?.some(x=>near(t,x))||manual&&rows.some(x=>x.id===id&&near(t,x.t))){
    count('Repeat rounds');continue
   }
   partial.set(k,t);seen.add(t);count('Included without matchup data');
   rows.push({t,id,map:key(g.map),mode:key(g.mode),win:g.r==='victory',vs:[]});
   continue
  }
  const k=signature(g.map,b.mode,b.allies,b.enemies);
  const candidate=boards.get(k)?.some(d=>t>=Math.floor(d.t/1000)*1000&&t<=d.t+1200000);
  if(candidate&&!matched.has(t)){count('Unlinked or excluded draft');continue}
  if(!candidate&&near(t,last.get(k))){count('Repeat rounds');continue}
  last.set(k,t);seen.add(t);
  rows.push({t,id,map:key(g.map),mode:b.mode,win:g.r==='victory',vs:b.enemies.split('.').map(Number),linked:matched.has(t)})
 }
 return rows.sort((a,b)=>b.t-a.t)
}
let lastForm;
function personal(force=false){
 const tag=read('bc3tag',''),now=Date.now(),enabled=!!tag&&read('personal_'+tag,false);
 if(!force&&!enabled)return {tag,enabled:false};
 const str=localStorage.getItem('player3_'+tag);
 const source=read('formSource_'+tag,'Synced');
 if(lastForm&&lastForm.str===str&&lastForm.user.tag===tag&&lastForm.user.enabled===enabled&&lastForm.user.source===source&&now>=lastForm.user.now&&now-lastForm.user.now<30000)return lastForm.user;
 const p=storedPlayer(tag);
 const ready=!!(tag&&p.origin==='Synced'&&p.info?.tag==='#'+tag&&p.sourceTime&&timely(p.sourceTime,24)&&now>=p.checked&&now-p.checked<864e5&&p.info.brawlers?.length);
 const audit={},rows=tag&&(enabled||force)?learningRows(p,source,now,audit):[];
 const pool=new Map();
 for(const r of rows){
  if(!pool.has(r.id))pool.set(r.id,[]);
  pool.get(r.id).push(r)
 }
 const user={tag,enabled,ready,source,now,pool,rows,audit,levels:new Map(ready?p.info.brawlers.map(b=>[key(b.name),Number(b.power)]):[])};
 lastForm={str,user};
 return user
}
function formSignal(user,id,foes){
 const all=user.pool.get(id)||[],mode=all.filter(r=>r.mode===key(state.mode));
 const choices=[['this map',mode.filter(r=>r.map===key(state.map)),5]];
 for(const f of foes)choices.push(['vs '+f.name+' in '+state.mode,mode.filter(r=>r.vs.includes(f.id)),6]);
 choices.push([state.mode,mode,8],['all modes',all,12]);
 // Choose one context. Overlapping samples never stack.
 const selected=choices.find(([,rows,min])=>rows.length>=min);
 if(!selected)return null;
 const [scope,data]=selected,rows=data.slice(0,50);
 const wins=rows.filter(r=>r.win).length;
 let net=0,mass=0;
 for(const r of rows){
  const w=2**(-(user.now-r.t)/(14*864e5));
  mass+=w;net+=(r.win?1:-1)*w
 }
 const limit={Synced:1.5,Imported:1,Manual:.65}[user.source]||0;
 const delta=Math.round(100*limit*net/(mass+12))/100;
 return {delta,scope,wins,n:rows.length,text:'Your form · '+user.source+' · '+scope+' · '+wins+'W '+(rows.length-wins)+'L · '+(delta>0?'+':'')+delta.toFixed(2)+' fit'}
}
function learningPanel(){
 const u=personal(true);
 if(!u.tag){player('Enter your tag, then sync or use it locally to enable personal picks.');return}
 const foes=state.slots.slice(9).map(id=>byId.get(id)).filter(Boolean);
 const stats=[...u.pool].map(([id,rs])=>({b:byId.get(id),count:rs.length,signal:formSignal(u,id,foes)}))
  .filter(x=>x.b).sort((a,b)=>Number(!!b.signal)-Number(!!a.signal)||b.count-a.count);
 const active=stats.filter(x=>x.signal?.delta);
 const recent=trackedRanked(storedPlayer(u.tag).games).filter(g=>g.origin==='Synced'&&['victory','defeat'].includes(g.r)&&u.now>=battleTimeMs(g.t)&&u.now-battleTimeMs(g.t)<28*864e5&&!g.board&&!g.brawler);
 const review=recent.length&&u.source!=='Imported'?'<details><summary>Missing picks · '+recent.length+'</summary><p>Only fill in picks you remember. These synced outcomes count under Manual only. Leave uncertain picks blank.</p>'+
 recent.slice(0,25).map((g,i)=>'<label>'+html(g.map||'Unknown map')+' · '+(g.r==='victory'?'Win':'Loss')+' · '+html(new Date(battleTimeMs(g.t)).toLocaleString())+'<select id="missing'+i+'"><option value="">Unknown</option>'+roster.map(b=>'<option value="'+b.id+'" '+(b.id===g.confirmed?'selected':'')+'>'+html(b.name)+'</option>').join('')+'</select></label>').join('')+'<button class="wide" id="saveMissing">Save picks for Manual</button></details>':'';
 lab('Personal picks','<div class="row"><b>#'+html(u.tag)+'</b><div class="grow"></div><button id="back38">Player</button></div>'+
 '<button class="wide '+(u.enabled?'active':'')+'" aria-pressed="'+u.enabled+'" id="toggle38">'+(u.enabled?'On · turn off':'Off · turn on personal picks')+'</button>'+
 select('source38','Use one result source',['Synced','Imported','Manual'],u.source)+
 '<small>'+(u.source==='Synced'?'Ranked results with your pick identified.':u.source==='Imported'?'Unverified file data. Only Ranked results with your pick identified count.':'Tagged drafts and picks you filled in on synced results.')+' Stays on this device.</small>'+
 box('<small>LAST 28 DAYS · '+html(state.map)+'</small><h3>'+u.rows.length+' eligible results</h3>'+
 Object.entries(u.audit).map(([k,n])=>line(k,n)).join('')+
 line('Brawlers with a fit adjustment',active.length)+
 line('Synced power levels',u.ready?'Available':'Unavailable or old')+
 '<small>'+(u.enabled?'Applies to your team picks only.':'Preview only. Your draft is unchanged.')+'</small>')+
 review+
 '<details><summary>What counts?</summary><p>Only complete lineups inform matchups or link to saved drafts. Missing modes count toward overall form only.</p><p>Coach uses one sample per brawler, starting with five decisions here, six against a current enemy in this mode, eight in the mode or twelve across modes. Up to 50 results count. Recent games carry more weight. Draws, unresolved drafts and repeated rounds are filtered out.</p><p>Personal fit points are small ranking adjustments. They never raise confidence. Fresh synced power levels can also affect picks. No bans or opponent predictions change.</p></details>'+
 (stats.length?stats.map(x=>'<div class="item form38">'+face(x.b,true)+'<span><b>'+html(x.b.name)+'</b><small>'+html(x.signal?x.signal.text:x.count+(x.count===1?' decision':' decisions')+' · more games needed')+'</small></span></div>').join(''):'<p>No eligible games from this source yet. Sync recent battles, import a log or choose Manual after logging a tagged pick.</p>')+
 '<button class="wide" id="history38">Draft performance</button>');
 if(review)$('saveMissing').onclick=()=>{
  const p=storedPlayer(u.tag);
  recent.slice(0,25).forEach((g,i)=>{
   const x=p.games.find(x=>x.t===g.t&&x.origin==='Synced'&&x.r===g.r&&!x.board&&!x.brawler);
   if(x)x.confirmed=byId.get(Number($('missing'+i).value))?.id
  });
  save('player3_'+u.tag,p);draw();learningPanel()
 };
 $('toggle38').onclick=()=>{save('personal_'+u.tag,!u.enabled);draw();learningPanel()};
 $('source38').onchange=e=>{save('formSource_'+u.tag,e.target.value);draw();learningPanel()};
 $('history38').onclick=()=>performancePanel(u.source);
 $('back38').onclick=()=>player()
}
$('learning38').onclick=learningPanel;
function adjustments(b,c,ban,opp,plan,record,placements,external,user,favor,risk,current){
 const id=key(b.name),art=b.role==='Artillery';
 const boost=external?.maps[current]?.find(([n])=>key(n)===id)?.[1];
 const contested=ban&&external&&Object.entries(external.bans).find(([n])=>key(n)===id)?.[1];
 const backed=record?.[1]>=150&&record[2]>50||placements.some(x=>x.band!=='Mythic'&&x.wr>50);
 if(boost)favor(Math.min(2.6,boost*.26)*(isBand()?.55:1),'Ninja · +'+boost+'% map advantage');
 if(contested)favor(Math.min(.75,contested/70),'Ninja · '+contested+'% banned overall');
 if(art){
  const protect=ban&&plan&&edge(b,plan,c.terrain)[0]>=3;
  if(ban&&!protect&&!contested&&!boost&&placements.length<2)risk(3.6,'Niche ban · limited cross-rank support');
  if(!ban&&c.foes.length<3&&c.attackers&&!c.friends.some(peel))risk(backed||boost?1.3:3.3,'Save throwers until dive is covered');
  if(!ban&&c.foes.some(x=>wallBreak.has(x.name)))risk(2,'Enemy can remove cover');
  if(!ban&&c.foes.length===3&&!c.foes.some(x=>wallBreak.has(x.name)||traits.jump.has(x.name))&&c.terrain==='Walls')favor(1.5,'Cover survives their draft')
 }
 if(ban){
  const vulnerable=c.friends.filter(x=>edge(b,x,c.terrain)[0]>=3);
  if(vulnerable.length)favor(2.4,'Threatens '+vulnerable.map(x=>x.name).join(', '));
  if(!state.first&&boost&&backed)favor(1.5,'Deny a supported opener');
  if(state.first&&plan&&c.terrain==='Walls'&&plan.role==='Artillery'&&wallBreak.has(b.name))favor(2,'Protect cover for '+plan.name)
 }else if(!opp&&user.enabled){
  const level=user.levels.get(id);
  if(level>=11)favor(1,'Power '+level);
  else if(level>0&&level<10)risk(2,'Power '+level);

 }
}
const drillDeck=[
 ['World Finals 2024 · Bridge Too Far','Heist · Facing Kit and Amber, choose a safe damage dealer who can also punish a tank push.','Kit|Amber','8-Bit|Colt','Sustained fire punishes a dive and keeps safe damage high. The opposing Kit lost much of the value of a potential tank partner.','https://www.reddit.com/r/Brawlstars/comments/1gi1xz9'],
 ['Drage · Hot Zone','Spike and Tara can hold the lanes. The other side has no hard tank answer. Take the last pick.','Spike|Tara','Frank','Occupy the zone while your teammates control both approaches. Check for tank breakers before committing.','https://www.youtube.com/watch?v=md79j7KpuWU&t=680s'],
 ['CryingMan · Heist','Your team already has safe damage. Pick a defender who can isolate one attacker.','','Cordelius','Separate the biggest threat to buy time for your teammates to race the safe.','https://www.youtube.com/watch?v=1Wc2tJZRHYA&t=51s'],
 ['SpenLC · Draft review','The opposition can still dive. Choose a wall-building thrower to study the risk of an early lock.','','Sprout','An exposed thrower invites pressure from Hank or a diver. A safer line is to wait or reserve a teammate for protection.','https://www.youtube.com/watch?v=ESl7HUWOpps&t=158s']
];
function chooser(id,label,skip=[],value=''){
 return select(id,label,['',...roster.map(b=>b.name).filter(n=>!skip.includes(n)).sort()],value)
}
function practice(i=0,choice=''){
 const [title,prompt,used,answers,note,url]=drillDeck[i];
 const match=answers.split('|').includes(choice);
 lab('Draft practice',tabs34(0)+'<small>DRILL '+(i+1)+' / '+drillDeck.length+' · Reconstructed situation</small><h3>'+title+'</h3>'+box(prompt)+
 (choice?box(line('Your pick',choice)+line('Played',answers.replace('|',' + '))+'<b>'+(match?'Same pick':'Different choice')+'</b><p>'+note+'</p>'+link(url,'Review source')):'<form id="drillForm">'+chooser('guess','Choose your pick',used.split('|'))+'<button class="primary wide">Reveal pick</button></form>')+
 '<button id="nextDrill" class="wide">Next drill →</button><p>Partial drafts. Explanations are coach analysis. A match is not a score for pick quality. Practice leaves your draft untouched.</p>');
 if(!choice)$('drillForm').onsubmit=e=>{e.preventDefault();if($('guess').value)practice(i,$('guess').value);else notify('Choose a brawler first')};
 $('nextDrill').onclick=()=>practice((i+1)%drillDeck.length)
}
function counters(name='',all=false){
 const b=findB(name),terrain=terrainFor(currentMap());
 const data=fresh('ranked')&&feed.details?.checked===feed.ranked?.checked?Object.entries(feed.details?.value||{}):[];
 const rows=data.filter(([m])=>all||m===mapName()).flatMap(([m,d])=>pairs40(d.vs).map(pair=>[...pair,m]));
 function side(loss){
  const hits=rows.filter(r=>key(r[loss?1:0])===key(name)).sort((a,z)=>z[2]-a[2]);
  const known=new Set(rows.filter(r=>key(r[0])===key(name)||key(r[1])===key(name)).flatMap(r=>[key(r[0]),key(r[1])]));
 const alternatives=roster.filter(x=>x!==b&&!known.has(key(x.name)))
   .map(x=>[x,loss?edge(x,b,terrain):edge(b,x,terrain)]).filter(x=>x[1][0]>0).sort((a,z)=>z[1][0]-a[1][0]);
  return '<h3>'+(loss?'Counters '+html(name):html(name)+' beats')+'</h3>'+
   (hits.length?box(hits.map(r=>line(displayB(r[loss?0:1])+' · '+html(r[4]),r[2]+' battles · '+String(r[3]).replace(/^[+−-]/,'')+' pp')).join('')):'<p>No published pair here.</p>')+
   (alternatives.length?'<small>TACTICAL ESTIMATES · '+html(state.map)+'</small>'+box(alternatives.slice(0,5).map(([x,why])=>line(displayB(x.name),why[0]>=3?'Strong role fit':'Role fit')).join('')):'')
 }
 lab('Counter explorer',tabs34(1)+chooser('inspect','Brawler',[],name)+'<div class="tabs"><button id="localPairs" class="'+(!all?'active':'')+'">'+html(state.map)+'</button><button id="allPairs" class="'+(all?'active':'')+'">All maps</button></div>'+
 (b?side(true)+side(false):'<p>Choose a brawler to see threats and favorable matchups.</p>')+
 '<small>BrawlZone · '+(fresh('ranked')?'':'Old or missing · ')+dateLabel(feed.details?.checked)+' · Featured matchups by battle count. pp = size of matchup shift in percentage points. Missing pairs are unknown.</small>');
 $('inspect').onchange=e=>counters(e.target.value,all);$('localPairs').onclick=()=>counters(name);$('allPairs').onclick=()=>counters(name,true)
}
function tabs34(i){
 return '<div class="intel">'+['Practice','Counters','Plan','Trends'].map((s,j)=>'<button data-view="'+j+'" class="'+(i===j?'active':'')+'">'+s+'</button>').join('')+'</div>'
}
$('body').addEventListener('click',e=>{
 const n=e.target.closest('[data-view]')?.dataset.view;
 if(n!==undefined)[practice,counters,planner,trends][n]()
});
$('practice').onclick=()=>practice();
$('counters').onclick=()=>counters();
function coverage(group){
 const obj=winConditions[state.mode];
 const axes=[['Lane control',b=>control(b)||reach(b)||b.role==='Artillery'&&terrainFor(currentMap())==='Walls'],['Damage',b=>b.role==='Damage Dealer'||traits.safe.has(b.name)||traits.pressure.has(b.name)],['Survivability',b=>b.role==='Tank'||traits.heal.has(b.name)||peel(b)],['Range',reach],['Objective',obj?.[0]||control]];
 return group.length?box(axes.map(([label,test])=>{
  const fit=group.filter(test);
  return line('<span>'+label+'<br><small>'+html(fit.map(b=>b.name).join(', ')||'Check coverage')+'</small></span>',fit.length+'/'+group.length)
 }).join('')):'<p>No picks yet.</p>'
}
function planner(){
 const ix=state.slots.slice(0,6).indexOf(null),saved=state.target;
 let picks=[];
 try{if(ix>=0){state.target=ix;picks=analysis().slice(0,4)}}finally{state.target=saved}
 const team=i=>state.slots.slice(i,i+3).map(id=>byId.get(id)).filter(Boolean);
 const group=team(6),plan=byId.get(state.plan),user=personal();
 lab('Ban & team plan',tabs34(2)+'<h3>'+html(state.map)+'</h3>'+
 '<button class="wide" id="side34">'+(state.first?'First pick · protect your opener':'Last pick · deny their opener')+' ⇄</button>'+
 chooser('protect34','Protect a planned teammate',state.slots.map(id=>byId.get(id)?.name),plan?.name)+
 '<h3>Suggested bans</h3>'+banSource(true)+(picks.map(x=>'<button class="item wide" data-ban34="'+x.b.id+'">'+face(x.b)+'<span>'+html(x.b.name)+evidenceLabel(x)+'<small>'+html(x.why.slice(-4).join(' · ')||x.b.role)+'</small></span>＋</button>').join('')||'All ban slots filled.')+
 '<h3>Your team'+(plan&&group.length<3?' + plan':'')+'</h3>'+coverage(plan&&group.length<3?[...group,plan]:group)+'<h3>Opponent</h3>'+coverage(team(9))+
 '<p>Role estimates count brawlers covering each job. A zero suggests a gap.</p><h3>Personal picks</h3>'+
 '<button class="wide" id="personal34">'+(user.enabled?'On · '+html(user.source):'Configure personal picks')+'</button>');
 $('side34').onclick=()=>{$('first').onclick();planner()};
 $('protect34').onchange=e=>{change(()=>state.plan=findB(e.target.value)?.id||null);planner()};
 $('personal34').onclick=learningPanel;
 $('body').onclick=e=>{const id=e.target.closest('[data-ban34]')?.dataset.ban34;if(id){assign(Number(id),ix);planner()}}
}
function movements(a,b){
 const changes=new Map();
 for(const [map,rows] of Object.entries(b.maps)){
  for(const [name,n,w] of rows){
   const old=a.maps[map]?.find(x=>key(x[0])===key(name));
   if(!old||Math.min(n,old[1])<100)continue;
   const k=key(name),item=changes.get(k)||{name,total:0,count:0};
   item.total+=w-old[2];item.count++;changes.set(k,item)
  }
 }
 return [...changes.values()].map(x=>({...x,delta:Number((x.total/x.count).toFixed(1))})).filter(x=>x.delta).sort((a,b)=>b.delta-a.delta)
}
function trends(start){
 const cur=feed.ranked&&{checked:feed.ranked.checked,maps:mapRows()},list=(feed.daily||[]).filter(d=>d.checked<cur?.checked);
 const prev=list.find(d=>d.checked===start)||list[0];
 const rows=prev?movements(prev,cur):[];
 const show=items=>box(items.slice(0,10).map(x=>line(displayB(x.name),(x.delta>0?'+':'')+x.delta+' pp · '+x.count+(x.count===1?' map':' maps'))).join('')||'No measured movement');
 const extra=secondary();
 lab('Meta trends',tabs34(3)+'<h3>Ranked movement</h3>'+
 (prev?'<label>Compare from<select id="since34">'+list.map(d=>'<option '+(prev===d?'selected':'')+' value="'+html(d.checked)+'">'+dateLabel(d.checked)+'</option>').join('')+'</select></label><p>Through '+dateLabel(cur.checked)+'</p><h3>Rising</h3>'+show(rows.filter(x=>x.delta>0))+'<h3>Falling</h3>'+show(rows.filter(x=>x.delta<0).reverse()):box('Collecting snapshots. A comparison needs two dated samples.'))+
 '<p>Average change in adjusted win rate on matching BrawlZone top lists, in percentage points. Each shared map needs 100 decisions in both samples. Overlapping samples cannot isolate a patch effect.</p><button class="wide" id="patch34">Review balance notes ↗</button>'+
 '<h3>Second source · Blend</h3>'+link(ninjaLink,'Brawl Time Ninja')+
 (extra?'<p>Updated '+extra.checked.slice(0,10)+' · '+Object.keys(extra.value.maps).length+' maps · '+(weight&&state.rank==='Blend'&&!samples().size&&mapName()?'Blend enabled':'Inactive')+'</p>'+box((extra.value.maps[mapName()]||[]).map(([n,v])=>line(displayB(n),'+'+v+'% advantage')).join('')||'No second list for this map.')+'<small>Overall Ranked bans</small>'+box(Object.entries(extra.value.bans).map(([n,v])=>line(displayB(n),v+'%')).join('')):'<p>No recent second sample. Secondary weighting off.</p>'));
 if(prev)$('since34').onchange=e=>trends(e.target.value);
 $('patch34').onclick=()=>$('notes').onclick()
}
$('plan34').onclick=()=>planner();
$('trend34').onclick=()=>trends();

applyStars();
statusDot();
if(typeof location!=='undefined'){refreshFeed();setInterval(refreshFeed,3600000);let lastEvidence='';
 const recheck=()=>{
  const stamp=[fresh('ranked'),fresh('bans'),secondary()?.checked,mapBans()?.checked,timely(feed.ranked?.checked,12),timely(secondary()?.checked,48),timely(mapBans()?.checked,48),read('personal_'+read('bc3tag',''),false),Math.floor(Date.now()/3600000)].join('/');
  if(lastEvidence!==stamp){grid();featured();lastEvidence=stamp;
   if(modal.open&&['Ban options','Your pick options','Opponent threats'].includes($('title').textContent))$('coach').onclick()
  }
  statusDot()
 };
 setInterval(recheck,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)recheck()});document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-Date.parse(feed.attempt||0)>3600000)refreshFeed()})}
draw();sync('brawlers');sync('maps');
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){
 const alreadyControlled=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(alreadyControlled&&!modal.open)location.reload()});
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{});
}