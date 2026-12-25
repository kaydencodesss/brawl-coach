'use strict';
const $=id=>document.getElementById(id);
const html=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key=s=>String(s??'').toLowerCase().replace(/[^a-z0-9]/g,'');
const paths={
 scan:'M3 8V4h5m8 0h5v4M3 16v4h5m8 0h5v-4M2 12h20',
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
function change(fn){remember();fn();draw()}
function assign(id,i=state.target){
 if(i<0||state.slots.includes(id)||!byId.has(id))return;
 $('q').value='';$('q').blur();
 change(()=>{state.slots[i]=id;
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
 $('skip').hidden=nextPick()<0||state.target>=6;
 $('clear').hidden=!state.slots[state.target];
 chips();grid()
}
function chips(){
 const roles=['All',...new Set(roster.map(b=>b.role).sort())];
 $('choices').innerHTML=roles.map(n=>'<button data-role="'+html(n)+'" class="'+(role===n?'on':'')+'">'+html(n)+'</button>').join('');
 $('filter').classList.toggle('on',rarity!=='All'||sort!=='Name')
}
function grid(){
 const query=key($('q').value);
 const rates=new Map();
 let options=roster.filter(b=>(role==='All'||b.role===role)&&(rarity==='All'||b.rarity===rarity)&&key(b.name).includes(query));
 if(sort!=='Name'){
 const result=analysis(true);
 if(sort==="Win rate")for(const x of result)if(x.wr!=null)rates.set(x.b.id,x.wr);
 const ranks=new Map(result.map(item=>[item.b.id,sort==='Fit'?item.score:item.wr??-1]));
 options.sort((a,b)=>(ranks.get(b.id)??-99)-(ranks.get(a.id)??-99))
 }
 $('total').textContent=options.length;
 $('roster').innerHTML=options.map(b=>{
 let i=state.slots.indexOf(b.id);
 return '<button class="tile '+(b.name.length>10?'tiny':b.name.length>=8?'long':'')+'" aria-label="'+html(b.name+' · '+b.role)+'" data-id="'+b.id+'" '+(i>=0?'disabled':'')+'>'+face(b,true)+(rates.has(b.id)?'<span class="rate">'+rates.get(b.id).toFixed(1)+'%</span>':'')+'<b>'+html(b.name)+'</b>'+(i>=0?'<i>'+(i<6?'BAN':i<9?'YOU':'OPP')+'</i>':'')+'</button>'
 }).join('')||'<div class="empty">No matches. <button class="outline" id="showAll">Clear filters</button></div>'
}
$('q').oninput=()=>{grid();$('roster').scrollTop=0};
$('choices').onclick=e=>{let t=e.target.closest('[data-role]');if(t){role=t.dataset.role;chips();grid();$('roster').scrollTop=0}};
$('roster').onclick=e=>{
 if(e.target.id==='showAll'){role=rarity='All';$('q').value='';chips();grid();return}
 let t=e.target.closest('[data-id]');if(!t)return;
 if(state.target<0){notify('Select a slot to replace a pick.');return}
 assign(+t.dataset.id);
 if(window.innerWidth<=800&&$('action').getBoundingClientRect().bottom<0) notify('Next · '+label(state.target))
};
document.querySelector('.board').addEventListener('click',e=>{const t=e.target.closest('[data-slot]');if(t){state.target=+t.dataset.slot;draw()}});
$('clear').onclick=()=>change(()=>state.slots[state.target]=null);
$('first').onclick=()=>change(()=>{state.first=!state.first;if(state.target>=6&&!state.slots[state.target])state.target=nextPick()});
$('skip').onclick=()=>{state.target=nextPick();draw()};
$('undo').onclick=()=>{if(log.length){state=JSON.parse(log.pop());draw()}};
$('reset').onclick=()=>{change(()=>{state.slots.fill(null);state.target=0;$('q').value='';role=rarity='All'});notify('Draft cleared. Tap undo to restore.')};
const modal=$('modal');
function panel(title,contents){$('title').textContent=title;$('body').innerHTML=contents;if(!modal.open)modal.showModal();modal.scrollTop=0}
function closePanel(){modal.close()}
$('close').onclick=closePanel;
modal.onclick=e=>{if(e.target===modal&&e.target.getBoundingClientRect().top>e.clientY)closePanel()};
function select(id,label,items,selected){return '<label>'+label+'<select id="'+id+'">'+items.map(x=>'<option value="'+html(x)+'" '+(x===selected?'selected':'')+'>'+html(x)+'</option>').join('')+'</select></label>'}
$('filter').onclick=()=>{
 panel('Brawler filters',select('class','Class',['All',...new Set(roster.map(b=>b.role).sort())],role)+select('rarity','Rarity',['All',...new Set(roster.map(b=>b.rarity))],rarity)+select('sort','Sort by',['Name','Fit','Win rate'],sort)+'<p>Fit uses the coach rules. Win rate uses adjusted results from your imported CSV. Missing results sort last.</p><button id="apply" class="primary">Apply filters</button><button id="all" class="outline">Clear filters</button>');
 $('apply').onclick=()=>{role=$('class').value;rarity=$('rarity').value;sort=$('sort').value;closePanel();draw();$('roster').scrollTop=0;if(sort==='Win rate'&&!analysis(true).some(x=>x.wr!=null))notify('No matching win rates. Showing names.')};
 $('all').onclick=()=>{role=rarity='All';sort='Name';$('q').value='';closePanel();draw()}
};
$('arena').onclick=()=>{
 panel('Choose your map',select('mode','Game mode',Object.keys(modes),state.mode)+'<input type="search" id="find" placeholder="Search or enter a map" aria-label="Map name"><div class="list" id="mapList"></div>');
 function update(){
 const mode=$('mode').value,q=$('find').value.trim();
 const names=new Map(modes[mode].map(name=>[key(name),{name}]));
 for(const m of maps)if(m.mode===mode)names.set(key(m.name),m);
 let matches=[...names.values()].filter(m=>key(m.name).includes(key(q))).sort((a,b)=>a.name.localeCompare(b.name)).slice(0,70);
 if(q&&!names.has(key(q)))matches.unshift({name:q});
 $('mapList').innerHTML=matches.map((m,i)=>'<button class="item '+(m.name===state.map&&mode===state.mode?'active':'')+'" data-map="'+i+'">'+(m.id&&images?'<img class="map" data-art loading="lazy" alt="" src="'+CDN+'maps/regular/'+Number(m.id)+'.png">':glyph(mode))+'<span>'+html(m.name)+'</span>'+icon('right')+'</button>').join('')||'<p>Enter a custom map above.</p>';
 $('mapList').onclick=e=>{let t=e.target.closest('[data-map]');if(t){change(()=>{state.mode=mode;state.map=matches[t.dataset.map].name});closePanel()}}
 }
 $('find').maxLength=38;$('mode').onchange=()=>{$('find').value='';update()};$('find').oninput=update;update()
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
function analysis(all=false){
 const index=state.target,ban=index>=0&&index<6,opp=index>=9;
 const team=start=>state.slots.map((id,i)=>i===index?null:byId.get(id)).slice(start,start+3).filter(Boolean);
 const friends=team(opp?9:6),foes=team(opp?6:9),map=key(state.map),data=samples();
 return roster.filter(b=>all||!state.slots.includes(b.id)).map(b=>{
 const role=b.role,why=[],pos=prefs[state.mode].indexOf(role);
 let score=pos<0?0:3-pos*.7;
 if(pos>=0)why.push(role+' for '+state.mode);
 if(openMaps.includes(map)&&role==='Marksman'){score+=3;why.push('long sightlines')}
 if(walls.includes(map)&&role==='Artillery'){score+=3;why.push('attacks over walls')}
 if(map==='snakeprairie'&&['Bo','Tara','Shelly'].includes(b.name)){score+=4;why.push('bush pressure')}
 if(!ban){
 for(const f of foes){
 if(matchup[f.role]?.includes(role)){score+=2.5;why.push('role pressure vs '+f.name)}
 if(matchup[role]?.includes(f.role))score-=1.6;
 }
 if(friends.some(f=>f.role===role))score-=2;
 else if(friends.length){score++;why.push('adds a new role')}
 if(friends.some(f=>f.role==='Tank')&&role==='Support'){score+=2;why.push('backs up a tank')}
 if(friends.some(f=>['Artillery','Marksman'].includes(f.role))&&['Tank','Controller'].includes(role)){score+=2;why.push('protects the back line')}
 }
 const info=metrics(data.get(key(b.name))||[],ban,foes,friends);
 score+=Math.max(-5,Math.min(5,((info.wr??50)-50)*.45))+Math.max(-4,Math.min(4,((info.context??50)-50)*.45));
 return {b,why,score,...info}
 }).sort((a,b)=>b.score-a.score||a.b.name.localeCompare(b.b.name))
}
$('coach').onclick=()=>{
 const i=state.target;
 if(i<0){
 const summary=start=>{let group=state.slots.slice(start,start+3).map(id=>byId.get(id).role);return html(group.join(' · '))+'<p>'+new Set(group).size+' distinct roles'+(group.every(x=>!['Tank','Controller'].includes(x))?' · Watch for close-range pressure.':'.')+'</p>'};
 panel('Draft review','<h3>Your team</h3>'+summary(6)+'<h3>Opponents</h3>'+summary(9)+'<p>Tap a slot to explore replacements.</p>');return
 }
 const list=analysis(),real=list.some(x=>x.rows.length);
 panel(i<6?'Ban options':i<9?'Your pick options':'Opponent options','<b>'+html(state.map)+' · '+html(label(i))+'</b><p>Based on '+(i<6?'mode and selected map traits':'role matchups, team balance and mode')+(real?' plus imported samples.':' only. No matching stats.')+' Ties sort A–Z. These are estimates, not live predictions.</p><div class="list">'+list.slice(0,8).map(x=>'<button class="item" data-pick="'+x.b.id+'">'+face(x.b)+'<span><b>'+html(x.b.name)+'</b><small>'+html(x.why.join(' · ')||x.b.role)+'</small>'+(x.rows.length?'<small>'+html(x.rows.map(r=>r.rank+' '+r.win_rate+'% ('+r.sample_size+')'+(r.counter?' vs '+r.counter:'')+(r.ally?' with '+r.ally:'')).join(' · '))+'</small>':'')+'</span>'+icon('plus')+'</button>').join('')+'</div><p>Tap a suggestion to fill the selected slot. Win rates shown are raw CSV values with sample sizes.</p>');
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
 panel('Data & settings','<b>'+roster.length+' brawlers · '+html(source)+'</b><p>Catalog and portraits from <a href="https://brawlify.com/brawlers" target="_blank" rel="noopener">Brawlify</a>. Maps include older maps. These lists do not confirm current Ranked availability.</p><button class="outline" id="art">'+(images?'Use initials instead of portraits':'Show portraits')+'</button><h3>Ranked statistics</h3>'+select('rank','Rank sample',['Blend','All Ranked','Diamond','Mythic','Legendary','Masters'],state.rank)+'<p>Blend equally weights overall and Legendary/Masters results when both are available. Small samples are adjusted toward 50% for sorting. No live win-rate feed is connected.</p><b>'+stats.length+' rows on this device</b><p>Use one source and date range per file. Import replaces prior stats. No uploads to a server.</p><a href="stats-template.csv" download>CSV template</a><button id="import" class="primary">Import CSV</button>'+(stats.length?'<button id="export" class="outline">Export CSV</button><button id="delete" class="outline">Clear imported stats</button>':'')+'<p>Brawl Coach V2.1 · Unofficial fan content. This material is unofficial and is not endorsed by Supercell. See <a href="https://supercell.com/en/fan-content-policy/" target="_blank" rel="noopener">Supercell’s Fan Content Policy</a>.</p>');
 $('rank').onchange=()=>{state.rank=$('rank').value;draw()};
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
// Derive layout from the blue and red side panels. Read only header text.
function inspectFrame(img){
 const {width:w,height:h,data:d}=img;
 if(w<560||h<300)return {error:'Too small to scan. Choose the original landscape screenshot, at least 560 × 300 pixels.'};
 if(w<h)return {error:'Choose a landscape screenshot showing the top banner and the left side.'};
 const blue=(r,g,b)=>b>112&&b>r*1.6&&b>g*1.25;
 const red=(r,g,b)=>r>75&&r>g*2&&r>b*1.7;
 const gold=(r,g,b)=>r>175&&g>100&&b<135&&r-b>80;
 const white=(r,g,b)=>Math.min(r,g,b)>161;
 function count(x0,x1,y,test){
 let n=0;for(let x=Math.floor(x0);x<x1;x++){const i=(y*w+x)*4;if(test(d[i],d[i+1],d[i+2]))n++}return n
 }
 function edge(y0,y1,test,minimum){
 let n=0;
 for(let y=y0;y<y1;y++){
 if(count(.05*w,.29*w,y,test)>w*minimum){if(++n===5)return y-4}
 else n=0
 }
 return -1
 }
 const top=edge(0,h*.25,blue,.105),bottom=edge(Math.floor(h*.29),h-5,red,.085);
 if(top<10||bottom<0||bottom-top<h*.23)return {error:'Could not locate both teams. Include the blue and red panels, map and timer.'};
 const row=(bottom-top)/3;
 const edges=[];
 for(let y=Math.round(top+.21*row);y<top+.84*row;y++){
 for(let x=Math.floor(w*.21);x<.56*w;x++){
 if(count(x,x+Math.floor(w*.025),y,blue)===0){edges.push(x);break}
 }
 }
 edges.sort((a,b)=>a-b);
 const right=edges[Math.floor(edges.length*.85)];
 if(!right||right<w*.25)return {error:'Could not locate the team panel. Try a full screenshot.'};
 let yellow=0,letters=0;
 for(let y=0;y<top-4;y++){
 yellow+=count(.006*w,.48*right,y,gold);
 letters+=count(.006*w,.48*right,y,white);
 }
 const phase=yellow>row*row*.025?'Ban':letters>row*row*.025?'Pick':'Unknown';
 const boxes=[];
 function lines(x1,x2,y1,y2,test,name){
 x1=Math.round(x1);x2=Math.min(w,Math.round(x2));
 let start=-1;
 for(let y=Math.max(0,Math.round(y1));y<=y2;y++){
 const inLine=y+1<=y2&&count(x1,x2,y,test)>Math.max(1,row*.018);
 if(inLine&&start<0)start=y;
 if(!inLine&&start>=0){
 if(y-start>=row*.062){
 let left=x2,end=x1;
 for(let j=start;j<y;j++)for(let x=x1;x<x2;x++)if(count(x,x+1,j,test)){left=Math.min(left,x);end=Math.max(end,x+1)}
 if(end-left>row*.29)boxes.push({name,x:left,y:start,w:end-left,h:y-start})
 }
 start=-1
 }
 }
 }
 lines(right+.70*row,right+2.48*row,0,top*.93,white,'banner');
 lines(0,right*.75,0,Math.min(top*.95,row*.49),(...rgb)=>white(...rgb)||gold(...rgb),'phase');
 return {top,bottom,right,row,phase,boxes}
}
function maskLine(img,box,threshold=135){
 const {width:w,data:d}=img;
 box={...box,x:box.x-1,y:box.y-1,w:box.w+2,h:box.h+2};
 const zoom=Math.max(1,Math.round(44/box.h)),pad=16;
 const width=box.w*zoom+pad*2,height=box.h*zoom+pad*2;
 const pixels=new Uint8ClampedArray(width*height).fill(255);
 for(let y=0;y<box.h;y++)for(let x=0;x<box.w;x++){
 if(box.y+y<0||box.x+x<0||box.x+x>=img.width)continue;
 const i=((box.y+y)*w+x+box.x)*4;
 const ink=Math.min(d[i],d[i+1],d[i+2])>threshold||(box.name==='phase'&&d[i]>175&&d[i+1]>100&&d[i+2]<135);
 if(ink)for(let j=0;j<zoom;j++){
 const a=(y*zoom+pad+j)*width+pad+x*zoom;pixels.fill(0,a,a+zoom)
 }
 }
 return {width,height,pixels}
}
// Read a NEXT badge only during a ban. Do not infer order from the player's name or a swap request.
function firstMarker(img,f){
 if(f.phase!=='Ban')return null;
 const {width:w,data:d}=img;
 const area=(x0,y0,x1,y1,pred)=>{
 let hits=0,n=0;
 for(let y=Math.max(0,Math.round(y0));y<y1&&y<img.height;y++)
 for(let x=Math.max(0,Math.round(x0));x<x1&&x<w;x++){
 const i=4*(w*y+x);if(pred(d[i],d[i+1],d[i+2]))hits++;n++
 }
 return hits/Math.max(1,n)
 };
 const a=f.row;
 const whitePanel=area(.35*a,f.top,1.16*a,f.top+.24*a,(r,g,b)=>r>214&&g>214&&b>214);
 const darkLetters=area(.35*a,f.top,1.16*a,f.top+.24*a,(r,g,b)=>r<55&&g<55&&b<55);
 const redLetters=area(.38*a,f.bottom+.14*a,1.04*a,f.bottom+.4*a,(r,g,b)=>r>185&&r>g*1.95&&g<115&&b<100);
 if(whitePanel>.32&&darkLetters>.09&&redLetters<.055)return true;
 if(redLetters>.09&&whitePanel<.2)return false;
 return null
}
function distance(a,b){
 let last=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){
 const next=[i];
 for(let j=1;j<=b.length;j++)next[j]=Math.min(last[j]+1,next[j-1]+1,last[j-1]+(a[i-1]===b[j-1]?0:1));
 last=next
 }
 return last[b.length]
}
function interpret(frame,text){
 const names=frame.boxes.map((box,i)=>box.name==='banner'?key(text[i]):'').filter(x=>x.length>=3&&x.length<=48);
 const label=frame.boxes.map((b,i)=>b.name==='phase'?key(text[i]):'').join('');
 const phase=label.includes('pick')?'Pick':label.includes('ban')?'Ban':frame.phase;
 const mode=Object.keys(modes).find(m=>m!=='Other'&&names.some(t=>distance(t,key(m))<=(t.length>=6?1:0)));
 const pool=new Map();
 for(const m of [...Object.entries(modes).flatMap(([mode,names])=>names.map(name=>({mode,name}))),...maps]){
 if(!mode||m.mode===mode)pool.set(m.mode+'|'+key(m.name),m)
 }
 const candidates=[];
 for(const t of names){
 if(mode&&distance(t,key(mode))<=1)continue;
 for(const m of pool.values()){
 const k=key(m.name);
 if(Math.abs(t.length-k.length)>2)continue;
 const diff=distance(t,k);
 if(diff<=(k.length>=9?2:k.length>=5?1:0))candidates.push({...m,diff})
 }
 }
 candidates.sort((a,b)=>a.diff-b.diff);
 const hit=candidates.length&&candidates[0].diff!==candidates[1]?.diff?candidates[0]:null;
 return {phase,mode:mode||hit?.mode||'',map:hit?.name||'',approx:!!hit?.diff,inferred:!mode&&!!hit}
}
function lineCanvas(mask){
 const canvas=document.createElement('canvas');
 canvas.width=mask.width;canvas.height=mask.height;
 const ctx=canvas.getContext('2d'),out=ctx.createImageData(canvas.width,canvas.height);
 for(let i=0;i<mask.pixels.length;i++){out.data.fill(mask.pixels[i],i*4,i*4+3);out.data[i*4+3]=255}
 ctx.putImageData(out,0,0);return canvas
}
let readerLoad,scanId=0,photoURL,worker;
function loadReader(){
 if(window.Tesseract)return Promise.resolve();
 return readerLoad??=new Promise((resolve,reject)=>{
 const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
 s.onload=resolve;s.onerror=()=>{readerLoad=null;reject(Error('Reader offline'))};document.head.append(s)
 })
}
function stopReader(){
 if(worker){worker.terminate().catch(()=>{});worker=null}
}
modal.addEventListener('close',()=>{scanId++;stopReader();if(photoURL){URL.revokeObjectURL(photoURL);photoURL=null}});
$('scan').onclick=()=>$('photo').click();
function scanReview(frame,result,offline){
 const populated=state.slots.some(Boolean);
 const mode=result.mode||state.mode;
 const changeMap=result.map&&key(result.map)!==key(state.map);
 const labels=['Keep current order','Your team first','Opponents first'];
 const order=frame.first==null?labels[0]:labels[frame.first?1:2];
 const note=[offline?'Reader unavailable. Enter the map below.':!result.map?'Map unclear. Enter its name.':result.approx?'Check the suggested spelling.':'Check the map and turn.',result.inferred?'Mode inferred from map.':'',frame.first!=null?'Check the first pick against NEXT.':''].filter(Boolean).join(' ');
 $('progress').textContent=note;
 $('review').innerHTML='<div class="readTags"><span>'+html(result.phase==='Unknown'?'Check phase':result.phase+' phase')+'</span><span>'+html(result.mode||'Check mode')+'</span></div>'+
 '<label>Map<input id="scMap" list="scOptions" autocomplete="off" placeholder="Enter map name" maxlength="44" value="'+html(result.map||'')+'"></label><datalist id="scOptions"></datalist>'+
 select('scMode','Mode'+(!result.mode?' · check current setting':''),Object.keys(modes),mode)+
 '<div class="scanPairs">'+select('scPhase','Phase',['Ban','Pick','Keep current'],result.phase==='Unknown'?'Keep current':result.phase)+select('scOrder','First pick',labels,order)+'</div>'+
 (populated?select('scState','Board',['Keep my picks and bans','Start a new draft'],'Keep my picks and bans'):'')+
 '<p id="scWarn"></p><button class="primary" id="scUse">Apply to board</button><button class="outline" id="scCoach">Apply &amp; show suggestions</button>'+
 '<p>Tap portraits on the board to record picks and bans. Scan reads the header and checks the NEXT badge. It ignores the player names and the selection grid.</p>';
 const options=()=>{const mode=$('scMode').value;const names=new Set([...modes[mode],...maps.filter(m=>m.mode===mode).map(m=>m.name)]);$('scOptions').innerHTML=[...names].map(n=>'<option value="'+html(n)+'"></option>').join('')};
 options();$('scMode').onchange=()=>{options();if($('scMap').value===result.map&&$('scMode').value!==result.mode)$('scMap').value=''};
 if(populated&&changeMap)$('scWarn').textContent='Different map detected. Choose Start a new draft if this is a new match.';
 function apply(show){
 const map=$('scMap').value.trim(),mode=$('scMode').value,phase=$('scPhase').value;
 if(!key(map)){$('scWarn').textContent='Enter the map before applying.';$('scMap').focus();return}
 const fresh=populated&&$('scState').value==='Start a new draft',order=$('scOrder').value;
 change(()=>{
 state.mode=mode;state.map=map;
 if(fresh){state.slots.fill(null);state.target=0}
 if(order!==labels[0])state.first=order===labels[1];
 if(phase==='Pick')state.target=nextPick();
 else if(phase==='Ban'){
 const n=state.slots.slice(0,6).indexOf(null);state.target=n<0?nextPick():n
 }else if(state.target>=6&&!state.slots[state.target])state.target=nextPick()
 });
 modal.addEventListener('close',()=>{if(show)$('coach').click();else notify('Applied · '+label(state.target))},{once:true});
 closePanel()
 }
 $('scUse').onclick=()=>apply(false);$('scCoach').onclick=()=>apply(true)
}
$('photo').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;e.target.value='';
 const token=++scanId;photoURL=URL.createObjectURL(file);
 panel('Check your draft','<img id="scPhoto" class="review" alt="Screenshot to review" src="'+photoURL+'"><p id="progress" role="status">Finding the teams…</p><div id="review"></div>');
 const alive=()=>token===scanId&&modal.open;
 let frame,watch;
 try{
 const pic=$('scPhoto');await pic.decode();if(!alive())return;
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 const scale=Math.min(1,1900/Math.max(pic.naturalWidth,pic.naturalHeight));
 canvas.width=Math.round(pic.naturalWidth*scale);canvas.height=Math.round(pic.naturalHeight*scale);
 ctx.drawImage(pic,0,0,canvas.width,canvas.height);
 const img=ctx.getImageData(0,0,canvas.width,canvas.height);
 frame=inspectFrame(img);
 if(frame.error){$('progress').textContent=frame.error;$('review').innerHTML='<button class="primary" id="retry">Choose another screenshot</button>';$('retry').onclick=()=>{closePanel();setTimeout(()=>$('photo').click(),100)};return}
 frame.first=firstMarker(img,frame);
 const manual=()=>{if(!alive())return;scanId++;stopReader();scanReview(frame,interpret(frame,[]),true)};
 $('review').innerHTML='<button class="outline" id="scSkip">Enter map manually</button>';
 $('scSkip').onclick=manual;
 watch=setTimeout(manual,24000);
 $('progress').textContent=(frame.phase==='Unknown'?'Teams located':frame.phase+' phase detected')+' · Loading English reader…';
 await loadReader();if(!alive())return;
 const reader=await window.Tesseract.createWorker('eng');
 if(!alive()){await reader.terminate();return}
 worker=reader;
 await reader.setParameters({tessedit_pageseg_mode:'7'});
 const text=[];
 for(const box of frame.boxes){
 if(!alive())return;
 $('progress').textContent='Reading the header · '+(text.length+1)+' / '+frame.boxes.length;
 const output=await reader.recognize(lineCanvas(maskLine(img,box)));
 text.push(output.data.text.trim())
 }
 if(alive()){stopReader();scanReview(frame,interpret(frame,text),false)}
 }catch{
 if(alive()){
 stopReader();
 if(frame&&!frame.error)scanReview(frame,interpret(frame,[]),true);
 else $('progress').textContent='Could not read the image. Try a full PNG or JPEG screenshot.'
 }
 }finally{clearTimeout(watch)}
};

async function sync(kind){
 const c=new AbortController(),timeout=setTimeout(()=>c.abort(),12000);
 try{
 const r=await fetch('https://api.brawlapi.com/v1/'+kind,{signal:c.signal,credentials:'omit'});
 if(!r.ok)throw Error();const {list}=await r.json();if(!Array.isArray(list)||!list.length)return;
 if(kind==='brawlers'){
 const extra=list.filter(b=>b.released!==false).map(b=>[b.id,b.name,b.rarity?.name,b.class?.name]);
 populate([...catalog,...extra]);save('bc_roster',catalog);source='BrawlAPI + local';chips();grid()
 }else{
 maps=list.filter(m=>Object.hasOwn(modes,m.gameMode?.name)&&typeof m.name==='string'&&Number.isInteger(m.id)).map(m=>({name:m.name,mode:m.gameMode.name,id:m.id}));
 save('bc_maps',maps)
 }
 }catch{}finally{clearTimeout(timeout)}
}
draw();sync('brawlers');sync('maps');
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){
 const alreadyControlled=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(alreadyControlled&&!modal.open)location.reload()});
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{});
}
