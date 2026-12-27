const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const elements={},store={};
function element(id=''){
return elements[id]??=( {id,value:'',classList:{toggle(){}},dataset:{},scrollTop:0,setAttribute(n,v){this[n]=v},blur(){},addEventListener(){},insertAdjacentHTML(){},getBoundingClientRect(){return {bottom:20}},showModal(){this.open=true},close(){this.open=false},append(){},remove(){}})
}
const ctx={localStorage:{setItem:(k,v)=>store[k]=v,getItem:k=>store[k]},document:{getElementById:element,querySelector:element,querySelectorAll:()=>[],addEventListener(){},createElement:()=>element('new')},window:{innerWidth:390},navigator:{},setTimeout(){},clearTimeout(){},console,AbortSignal,AbortController,fetch:async()=>({ok:false}),assert};
const base='brawl_coach_pwa/brawl_coach_pwa/';
ctx.TEST=JSON.parse(fs.readFileSync(process.argv[2]||'feed.json'));
const js=['roster.js','app.js'].map(f=>fs.readFileSync((process.argv[3]||base)+f,'utf8')).join('\n');
vm.runInNewContext(js+`
function replay(mode,map,allies,enemies,target=8){
 state.mode=mode;state.map=map;state.target=target;state.slots.fill(null);
 for(let [group,i] of [[allies,6],[enemies,9]])group.forEach((n,j)=>state.slots[i+j]=findB(n).id);
 return analysis()
}
feed=TEST;weight=true;state.rank='Blend';assert(fresh('ranked'),'Use a fresh feed for comparison');state.first=false;
const output={opening:[],final:[],mid:[]};
for(const m of rotation()){
 const raw=feed.details.value[m.name].vs;
 const id=n=>findB(n)?.id;
 const choices=records;
 function check(type,foes,friends,ix){
  const list=replay(m.mode,m.name,friends,foes,ix).slice(0,3);
  const known=foes.map(id),top=list.map(x=>x.b.id);
  const weak=top.filter(t=>raw.some(([a,b])=>id(b)===t&&known.includes(id(a))));
  const answer=known.filter(k=>raw.some(([a,b])=>k===id(b)&&top.includes(id(a))));
  const exposed=top.filter(t=>raw.some(([a,b])=>id(b)===t&&!known.includes(id(a))&&!friends.map(id).includes(id(a))));
  output[type].push({top,weak:weak.length,answer:Number(answer.length>0),exposed:type==='final'?0:exposed.length})
 }
 state.first=true;check('opening',[],[],6);state.first=false;
 for(const f of new Set(raw.map(x=>x[1]))){
  const pool=choices().map(x=>x[0]).filter(n=>id(n)&&id(n)!==id(f));
  if(!id(f)||pool.length<4)continue;
  check('mid',[f],[],6);
  check('final',[f,pool[0],pool[1]],pool.slice(2,4),8)
 }
}
for(const [type,results] of Object.entries(output))console.log(type,results.length,...['weak','answer','exposed'].map(x=>x+' '+results.reduce((a,b)=>a+b[x],0)));
`,ctx);
