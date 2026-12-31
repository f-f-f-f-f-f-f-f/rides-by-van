/* Rides by van · live — loaded by the bookmark. Reads ioki with the user's own login, GET only. */
(function app(){
const P='prd_25fac5e3-5d54-4be8-9d8a-efc27da86724',API='https://operator.io.ki/api/operator/products/'+P;
const H={headers:{'X-Api-Version':'1','Accept':'application/json'}};
const TZ='Europe/Rome',REFRESH=120,NV='— no van —';
const NICK={GW584TR:'Rebelòt',GW575TR:'Cadrega',GW576TR:'Te saludi',GW513TR:'Làsel faa',GW586TR:'Settes giò',GW589TR:'Ghe sem',GW585TR:'Ghe pensi mi',GW591TR:'Te ghè le',GW592TR:'Giargiana',GW577TR:'Disciules',HG240AC:'Barlafüs',GW588TR:'Bisciun',GW590TR:'Ciumbia',GW593TR:'Scighera',GW587TR:'Pink Van'};
const PLACEHOLDER=new Set(['DUMMY','WAYLA','OPS']);
const OPEN=s=>!['cancelled','dropped_off','picked_up','rejected','invalid'].includes(s);
const live=r=>r.st!=='cancelled';
const $=id=>document.getElementById(id);
const fT=d=>d?new Intl.DateTimeFormat('it-IT',{timeZone:TZ,hour:'2-digit',minute:'2-digit'}).format(new Date(d)):'–';
const fD=d=>new Intl.DateTimeFormat('it-IT',{timeZone:TZ,weekday:'short',day:'2-digit',month:'2-digit'}).format(d);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const romeH=d=>+new Intl.DateTimeFormat('en-GB',{timeZone:TZ,hour:'2-digit',hourCycle:'h23'}).format(new Date(d));
const romeYMD=d=>new Intl.DateTimeFormat('en-CA',{timeZone:TZ}).format(d);
const short=s=>{s=String(s||'').split(',')[0];return s.length>26?s.slice(0,25)+'…':s};
function dayStart(k){const s=new Date(k+'T05:00:00Z');return new Date(+s-(romeH(s)-5)*36e5)}
const days=[];const mkDays=()=>{days.length=0;const n=new Date();const b=new Date(+n-(romeH(n)<5?864e5:0));for(let i=-1;i<=3;i++)days.push(romeYMD(new Date(+b+i*864e5)))};mkDays();
const rad=x=>x*Math.PI/180;
function km(a,b){if(!a||!b||a.lat==null||b.lat==null)return null;const dLa=rad(b.lat-a.lat),dLo=rad(b.lng-a.lng);const h=Math.sin(dLa/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dLo/2)**2;return 2*6371*Math.asin(Math.sqrt(h))*1.35}
function speed(t){const h=romeH(t),dw=new Date(t).getUTCDay(),wk=dw>0&&dw<6;if(h>=21||h<6)return 32;if(!wk)return 22;if(h>=17&&h<20)return 16;if(h>=7&&h<10)return 18;return 19}
function mins(a,b,t){const k=km(a,b);return k==null?25:k/speed(t)*60+4}
const toLoc=d=>new Intl.DateTimeFormat('sv-SE',{timeZone:TZ,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).format(d).replace(' ','T');
const fromLoc=s=>{const g=new Date(s+':00Z');const off=new Date(g.toLocaleString('en-US',{timeZone:TZ}))-new Date(g.toLocaleString('en-US',{timeZone:'UTC'}));return new Date(+g-off)};
const S={seats:{},day:days[1],A:dayStart(days[1]),B:new Date(+dayStart(days[1])+864e5),rides:[],blocks:[],detail:{},upd:null,err:null,sel:null,full:false,canc:false,empty:false,list:false,orig:false,lf:{todo:true,onb:true,done:true,canc:false,late:false,mv:false},q:'',next:REFRESH,due:0,fails:0,wait:0,loading:false};
const idle=()=>+S.B+36e5<Date.now()&&!!S.upd&&!S.err;
const CSS=`:root{--bg:#f5f6f8;--ink:#1d2433;--mute:#6b7385;--line:#e3e6ec;--blk:#e1e9f7;--acc:#2f6fdf;--bk:#d3d7de;--done:#3f9b6b;--live:#9fd3f5;--canc:#eef0f3;--bad:#d93b30}
*{box-sizing:border-box}body{margin:0;font:12px/1.35 system-ui,Segoe UI,Roboto,sans-serif;color:var(--ink);background:var(--bg)}
#top{position:sticky;top:0;z-index:20;background:#fff;border-bottom:1px solid var(--line);padding:7px 12px;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center}
#top h1{font-size:15px;margin:0}select,button,input{font:inherit;padding:3px 7px;border:1px solid var(--line);border-radius:6px;background:#fff}button{cursor:pointer}label{white-space:nowrap}
#st{margin-left:auto;color:var(--mute)}#st.err{color:var(--bad);font-weight:600}
#stats{padding:6px 12px;color:var(--mute);display:flex;flex-wrap:wrap;gap:4px 14px}#stats b{color:var(--ink)}.lg{display:inline-block;width:12px;height:9px;border-radius:2px;margin:0 3px 0 8px;vertical-align:middle}
.card{background:#fff;border:1px solid var(--line);border-radius:8px;margin:0 12px 10px;overflow:hidden}
#sug .hd{padding:7px 10px;border-bottom:1px solid var(--line);font-weight:600;display:flex;justify-content:space-between;gap:10px}
.sg{display:flex;gap:10px;padding:5px 10px;border-bottom:1px solid var(--line);cursor:pointer;align-items:flex-start}.sg:hover{background:#fafbfd}.sg .rt{min-width:340px;max-width:440px}
.chip{display:inline-block;margin:1px 4px 1px 0;padding:1px 7px;border-radius:10px;font-size:11px;border:1px solid}
.chip.ok{background:#e6f4ec;border-color:#9fd0b4;color:#1f6b43}.chip.dev{background:#fff4e0;border-color:#f0c77e;color:#8a5a00}.chip.shift{background:#fde8e6;border-color:#f1a9a3;color:#9b2a22}.chip.pool,.chip.tight{background:#fff8e6;border-color:#f0d58e;color:#7a5b00}.chip.none{background:#f0f1f4;border-color:#d5d9e0;color:#555}
.axis{display:flex;height:20px;border-bottom:1px solid var(--line);background:#fff}
.lbl .drv{display:block;font-size:10.5px;overflow:hidden;text-overflow:ellipsis}.lbl{width:150px;flex:none;padding:2px 6px;border-right:1px solid var(--line);background:#fff;overflow:hidden;white-space:nowrap}.lbl b{font-size:11.5px}.lbl small{display:block;color:var(--mute);font-size:10px}
.tl{position:relative;flex:1}.axis .tl span{position:absolute;top:3px;font-size:10px;color:var(--mute);transform:translateX(-50%)}
.row{display:flex;border-bottom:1px solid var(--line)}.row.ph .lbl{background:#fff1f0}
.hr{position:absolute;top:0;bottom:0;border-left:1px dashed #eceef3}.hr.mid{border-left:1px solid #b9c0cc}
.blk{position:absolute;top:1px;bottom:1px;background:var(--blk);border-radius:3px}.blk.off{background:repeating-linear-gradient(45deg,#f3dede,#f3dede 3px,#fff 3px,#fff 6px)}
.pz{position:absolute;top:1px;bottom:1px;background:#cfd5df;border-radius:2px;font-size:9px;color:#555;text-align:center;overflow:hidden}
.ride{position:absolute;height:13px;border-radius:3px;background:var(--bk);color:#1d2433;font-size:9.5px;line-height:13px;padding:0 3px;white-space:nowrap;overflow:hidden;cursor:pointer;box-shadow:0 0 0 1px #fff;z-index:2}
.ride.dropped_off{background:var(--done);color:#fff}.ride.picked_up{background:var(--live);color:#0b3a5c}.ride.cancelled{background:var(--canc);color:#888;text-decoration:line-through;box-shadow:0 0 0 1px #c3c8d2}
.ride.late{background:var(--bad);color:#fff}.ride.late1{background:#f39c12;color:#fff}.ride.mv{background:#8e44ad;color:#fff}.tr{position:absolute;height:10px;border:1px dashed #9aa3b2;border-radius:2px;font-size:8.5px;line-height:8px;color:#3d4556;overflow:hidden;white-space:nowrap;z-index:1;background:#fff}.tr i{position:absolute;left:0;top:0;bottom:0;background:#c9d3e3}.tr span{position:relative;padding-left:2px}.tr.tight{border-color:#f39c12}.tr.tight i{background:#fde2b3}.tr.bad{border-color:var(--bad)}.tr.bad i{background:#f6c3bf}.tl.dropov{outline:2px dashed var(--acc);outline-offset:-2px;background:rgba(47,111,223,.07)}.row.simv .lbl{background:#e8f0ff}.ride[data-dg]{cursor:grab}.rbvghost{position:fixed;z-index:50;pointer-events:none;background:var(--acc);color:#fff;font-size:11px;padding:2px 7px;border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.25);white-space:nowrap}.ride.sel{outline:2px solid #111;z-index:6}.ride.dim{opacity:.15}
.now{position:absolute;top:0;bottom:0;border-left:2px solid var(--bad);z-index:4}
#dr{position:fixed;top:0;right:0;bottom:0;width:400px;background:#fff;border-left:1px solid var(--line);box-shadow:-4px 0 16px rgba(0,0,0,.08);z-index:30;overflow:auto;padding:12px;display:none}
#dr.on{display:block}#dr h3{margin:0 0 6px;font-size:14px}.x{float:right}.cd{border:1px solid var(--line);border-radius:6px;padding:6px 8px;margin:6px 0}.m{color:var(--mute)}
.note{color:var(--mute);font-size:11px;margin-top:10px}table{width:100%;border-collapse:collapse}td,th{padding:4px 8px;border-bottom:1px solid var(--line);text-align:left;font-size:11.5px}th{background:#fafbfd}tr.mvr td{background:#fff1f0}td.lc{background:var(--bk)}td.lc.dropped_off{background:var(--done);color:#fff}td.lc.picked_up{background:var(--live);color:#0b3a5c}td.lc.cancelled{background:var(--canc);color:#888;text-decoration:line-through}td.lc.late{background:var(--bad);color:#fff}td.lc.late1{background:#f39c12;color:#fff}td.lc.mv{background:#8e44ad;color:#fff}`;
document.head.innerHTML='<meta charset="utf-8"><title>Rides by van · live</title><style>'+CSS+'</style>';
document.body.innerHTML=`<div id="top"><h1>Rides by van · live</h1><button id="tdy" title="show the current day (05:00 to 05:00)">Today</button><select id="day"></select><span><input type="datetime-local" id="fA"> → <input type="datetime-local" id="fB"> <button id="go">Show</button></span>
<label><input type="checkbox" id="full"> full range</label><label><input type="checkbox" id="empty"> all vans</label><label><input type="checkbox" id="canc"> cancelled</label><label><input type="checkbox" id="list"> list</label>
<input id="q" type="search" placeholder="search address / name / van / ride id" size="30"><span id="st"></span><button id="rf">Refresh now</button><button id="upd" style="display:none;background:#2f6fdf;color:#fff;border-color:#2f6fdf">⟳ New version – click to update</button></div>
<div id="stats"></div><div class="card" id="sug"></div><div class="card"><div id="g"></div></div><div class="card" id="lst" style="display:none"></div><div id="dr"></div>`;
const GEN=(window.__rbvGen=(window.__rbvGen||0)+1);if(window.__rbvAC)window.__rbvAC.abort();const AC=window.__rbvAC=new AbortController();
const VER_URL='https://raw.githubusercontent.com/f-f-f-f-f-f-f-f/rides-by-van/main/rbv.js';let lastVC=0;
async function checkVer(){if(Date.now()-lastVC<6e5)return;lastVC=Date.now();try{const t=await (await fetch(VER_URL+'?t='+Date.now(),{cache:'no-store'})).text();if(t.length>1000&&!t.includes(app.toString())&&$('upd'))$('upd').style.display=''}catch(e){}}
const LCOLS=[['u','Name'],['v','Van'],['p','Pickup'],['po','Original pickup'],['d','Drop-off'],['dmin','Original drop-off'],['pa','From'],['da','To'],['px','Pax'],['st','State'],['sid','Ride']];
const lsort=(x,y)=>{const k=S.sk||'p',a=x[k],b=y[k];const c=(a instanceof Date||typeof a==='number')?(+a)-(+b):String(a||'').localeCompare(String(b||''),'it',{sensitivity:'base',numeric:true});return (c||(x.p-y.p))*(S.sd||1)};
async function J(u){const r=await fetch(API+u,H);if(!r.ok){S.wait=+r.headers.get('Retry-After')||0;throw new Error('HTTP '+r.status)}return r.json()}
function mapRide(r){const pk=r.pickup||{},dr=r.dropoff||{};const pt=pk.time||pk.negotiation_time||pk.time_min||r.origin?.time;if(!pt||r.state==='invalid')return null;
 if(r.state==='cancelled'&&/did_not|invalid/.test(r.cancellation_reason||''))return null;const p=new Date(pt);
 const o={id:r.id,sid:r.id.slice(4,12),st:r.state,cr:r.cancellation_reason||'',v:r.vehicle?.license_plate||'',p,d:new Date(dr.time||dr.negotiation_time||dr.time_max||+p+9e5),dmax:(dr.negotiation_time_max||dr.time_max)?new Date(dr.negotiation_time_max||dr.time_max):null,dmin:dr.negotiation_time?new Date(dr.negotiation_time):null,po:pk.negotiation_time?new Date(pk.negotiation_time):null,pox:pk.negotiation_time_max?new Date(pk.negotiation_time_max):null,dn:[r.driver?.first_name,r.driver?.last_name].filter(Boolean).join(' '),
  pa:pk.formatted_address||pk.location_name||'',da:dr.formatted_address||dr.location_name||'',pl:{lat:pk.lat,lng:pk.lng},dl:{lat:dr.lat,lng:dr.lng},px:(r.passengers||[]).length||1,u:[r.user?.first_name,r.user?.last_name].filter(Boolean).join(' ')};
 o.late=(o.dmax&&o.d>o.dmax&&!['dropped_off','cancelled'].includes(o.st))?Math.round((o.d-o.dmax)/6e4):0;o.lt=(o.dmax&&o.d>o.dmax&&o.st!=='cancelled')?Math.round((o.d-o.dmax)/6e4):0;return o}
async function load(){if(S.loading||window.__rbvGen!==GEN)return;S.loading=true;setStatus();const key=+S.A+'-'+(+S.B);
 try{const A=S.A,B=S.B;let page=1,raw=[];
  for(;;){const j=await J(`/rides?requested_between=${encodeURIComponent(A.toISOString()+','+B.toISOString())}&paginate=true&per_page=100&page=${page}`);const d=j.data||[];raw.push(...d);if(!d.length||!j.meta||j.meta.last_page||page>=40)break;page++}
  const vp=await J(`/task_lists/vehicle_plannings?ends_at_after=${A.toISOString()}&starts_at_before=${B.toISOString()}&per_page=999`);
  const bl=[];for(const it of (vp.data||vp))for(const t of (it.task_lists||[]))(it.vehicle&&(S.seats[it.vehicle.license_plate]=it.vehicle.seats)),bl.push({id:t.id,u:t.updated_at,v:it.vehicle?.license_plate||'?',s:new Date(t.planned_starts_at),e:new Date(t.planned_ends_at),state:t.state,deact:!!t.deactivated,deacts:(t.deactivations||[]).map(z=>({s:new Date(z.starts_at),e:new Date(z.ends_at)})),n:t.num_prebooked_rides,dn:t.driver_name||''});
  const need=bl.filter(b=>!S.detail[b.id]||S.detail[b.id].u!==b.u);
  for(let i=0;i<need.length;i+=6)await Promise.all(need.slice(i,i+6).map(async b=>{const x=await J('/task_lists/'+b.id);const d=x.data||x;const L=p=>p?{name:p.location_name||p.formatted_address||p.street_name||'',lat:p.lat,lng:p.lng}:null;
   S.detail[b.id]={u:b.u,ss:d.service_starts_at?new Date(d.service_starts_at):b.s,se:d.service_ends_at?new Date(d.service_ends_at):b.e,sl:L(d.start_location),el:L(d.end_location),pz:(d.pauses||[]).map(p=>({s:new Date(p.planned_starts_at),e:new Date(p.planned_ends_at),...(L(p.place)||{name:''})}))}}));
  if(key!==+S.A+'-'+(+S.B)){S.loading=false;return load()}
  S.blocks=bl.map(b=>({...b,...S.detail[b.id]}));S.rides=raw.map(mapRide).filter(Boolean);S.upd=new Date();S.err=null;S.fails=0;checkVer()}
 catch(e){S.err=e.message;S.fails++}
 S.loading=false;S.next=S.err?Math.max(Math.min(900,REFRESH*2**(S.fails-1)),Math.min(3600,S.wait)):REFRESH;S.wait=0;S.due=Date.now()+S.next*1e3;render()}
const isDe=(b,t)=>b.deact||b.deacts.some(z=>z.s<=t&&t<z.e);
function needsMove(r){if(!OPEN(r.st)||+r.p<Date.now()-3e5)return null;if(!r.v)return 'no van';if(PLACEHOLDER.has(r.v))return 'placeholder van';
 if(!S.blocks.some(b=>b.v===r.v&&b.s<=r.p&&r.p<=b.e&&!isDe(b,r.p)))return S.blocks.some(b=>b.v===r.v&&b.s<=r.p&&r.p<=b.e)?'block deactivated':'no ioki block';return r.late>0?'late +'+r.late+'′ on arrival':null}
function lateAdj(r){if(r.late>0){const nd=new Date(+r.p+mins(r.pl,r.dl,r.p)*6e4);if(r.dmax&&nd>r.dmax)return {why:'even a direct trip would arrive after the '+fT(r.dmax)+' window – no rematch fixes the lateness'};r=Object.assign({},r,{d:nd})}return {r}}
function evalBlock(r,b){const L=+r.p;const seatsOf=v=>S.seats[v]||8;
  if(b.v===r.v)return {why:'that is the ride’s current van'};if(PLACEHOLDER.has(b.v))return {why:'placeholder van'};if(!['bookable','manual_planning'].includes(b.state))return {why:'the block is '+b.state+', not bookable'};if(r.px>seatsOf(b.v))return {why:r.px+' passengers but the van has '+seatsOf(b.v)+' seats'};
  if(+r.p<+b.s-27e5||+r.d>+b.e+27e5||+r.d<+b.s||+r.p>+b.e)return {why:'the ride ('+fT(r.p)+'–'+fT(r.d)+') is outside this block ('+fT(b.s)+'–'+fT(b.e)+')'};
  if(isDe(b,r.p)||isDe(b,r.d))return {why:'the block is deactivated at that time'};{const z=(b.pz||[]).find(z=>z.s<r.d&&z.e>r.p);if(z)return {why:'it overlaps the driver’s break '+fT(z.s)+'–'+fT(z.e)}}
  const notes=[],ext=[];const vr=S.rides.filter(q=>q.v===b.v&&live(q)&&q.id!==r.id&&+q.p<=+b.e+36e5&&+q.d>=+b.s-36e5);
  const ov=vr.filter(q=>q.p<r.d&&q.d>r.p);let pooled=null;
  if(ov.length){const v1=[r.dl.lat-r.pl.lat,r.dl.lng-r.pl.lng];const ok=ov.every(q=>{const v2=[q.dl.lat-q.pl.lat,q.dl.lng-q.pl.lng];const c=(v1[0]*v2[0]+v1[1]*v2[1])/((Math.hypot(...v1)*Math.hypot(...v2))||1);return c>0.6&&((km(r.pl,q.pl)??99)<3.5||(km(r.dl,q.dl)??99)<3.5)});
   if(!ok)return {why:'the van is busy then with '+ov.map(q=>(q.u||'?')+' '+fT(q.p)+'→'+fT(q.d)).join(', ')+' and the trips don’t line up for pooling'};if(r.late>0)return {why:'the van is busy then with '+ov.map(q=>(q.u||'?')+' '+fT(q.p)).join(', ')+' (late rides are never pooled)'};if(ov.reduce((a,q)=>a+q.px,r.px)>seatsOf(b.v))return {why:'not enough seats while pooled with '+ov.map(q=>q.u||'?').join(', ')};pooled=ov}
  const anc=[];if(b.s<=r.p)anc.push({t:+b.s,loc:b.sl,what:'block start @ '+(b.sl?.name||'?')});
  for(const z of b.pz||[])if(z.e<=r.p)anc.push({t:+z.e,loc:z.lat!=null?z:null,what:'break end '+fT(z.e)+' @ '+(z.name||'?')});
  for(const q of vr)if(q.d<=r.p&&!ov.includes(q))anc.push({t:+q.d,loc:q.dl,what:'drop-off '+(q.u||'?')+' '+fT(q.d)+' '+short(q.da)});
  let prev=anc.sort((x,y)=>y.t-x.t)[0];const tin=mins(prev?prev.loc:b.sl,r.pl,r.p);
  if(!prev){prev={t:L-(tin+2)*6e4,loc:b.sl,what:'block start @ '+(b.sl?.name||'?')};ext.push('start block at '+fT(prev.t)+' ('+Math.round((b.s-prev.t)/6e4)+'′ earlier)')}
  const slackIn=(L-(prev.t+tin*6e4))/6e4;if(slackIn<0)return {why:'can’t reach the '+fT(r.p)+' pickup in time: ~'+Math.round(tin)+'′ drive from '+prev.what+', arrives ~'+Math.ceil(-slackIn)+'′ late'};
  const nxs=[{t:+b.e+6e5,loc:b.el,what:'block end '+fT(b.e)+' @ '+(b.el?.name||'?'),end:1}];
  for(const z of b.pz||[])if(z.s>=r.d)nxs.push({t:+z.s,loc:z.lat!=null?z:null,what:'break '+fT(z.s)+' @ '+(z.name||'?')});
  for(const q of vr)if(q.p>=r.d&&!ov.includes(q))nxs.push({t:+q.p,loc:q.pl,what:'pickup '+(q.u||'?')+' '+fT(q.p)+' '+short(q.pa)});
  const nx=nxs.sort((x,y)=>x.t-y.t)[0];const tout=mins(r.dl,nx.loc,r.d);let slackOut=(nx.t-(+r.d+tout*6e4))/6e4;
  if(slackOut<0){if(nx.end&&slackOut>-45){ext.push('end block at '+fT(+b.e-slackOut*6e4)+' ('+Math.ceil(-slackOut)+'′ later)');slackOut=0}else return {why:'after the '+fT(r.d)+' drop-off it can’t reach '+nx.what+' in time (~'+Math.round(tout)+'′ drive, '+Math.ceil(-slackOut)+'′ short)'}}
  if(b.ss&&r.p<b.ss)notes.push('bookings open only at '+fT(b.ss)+' → lower the start deviation so the '+fT(r.p)+' pickup is inside');
  if(b.se&&r.p>b.se)notes.push('bookings close at '+fT(b.se)+' → lower the end deviation');
  const extra=Math.max(0,(km(prev.loc,r.pl)??5)+(km(r.dl,nx.loc)??5)-(km(prev.loc,nx.loc)??5));
  return {ok:true,c:{r,tin,tout,b,prev,nx,slackIn,slackOut,extra,pooled,notes,ext,score:extra+(pooled?6:0)+(notes.length?6:0)+(ext.length?25:0)+(Math.min(slackIn,slackOut)<5?3:0)}}}
function cands(r){const la=lateAdj(r);if(la.why)return Object.assign([],{why:la.why});const out=[];for(const b of S.blocks){const e=evalBlock(la.r,b);if(e.ok)out.push(e.c)}return out.sort((x,y)=>x.score-y.score)}
function simulate(id,v){const r=S.rides.find(x=>x.id===id);if(!r)return;let res,b=null;
 if(v===(r.v||NV))res={why:'dropped on its own van – drag it onto another van’s row'};
 else if(PLACEHOLDER.has(v)||v===NV)res={why:'that row is a placeholder, not a real van'};
 else{const vb=S.blocks.filter(x=>x.v===v&&!x.deact);b=vb.find(x=>x.s<=r.p&&r.p<=x.e)||vb.sort((x,y)=>Math.min(Math.abs(x.s-r.p),Math.abs(x.e-r.p))-Math.min(Math.abs(y.s-r.p),Math.abs(y.e-r.p)))[0]||null;
  if(!b)res={why:'no active ioki block on '+v+' around '+fT(r.p)};else{const la=lateAdj(r);res=la.why?{why:la.why}:evalBlock(la.r,b)}}
 S.sim={rid:id,v,b,res};S.sel=id;render()}
function simBox(r){const s=S.sim;if(!s||s.rid!==r.id)return '';let h=`<div class="cd" style="border:2px solid var(--acc);background:#f5f8ff"><b>🧪 Simulation – move to ${esc(s.v)}${NICK[s.v]?' '+esc(NICK[s.v]):''}</b>${s.b?` · block ${fT(s.b.s)}–${fT(s.b.e)}${s.b.dn?' · '+esc(s.b.dn):''}`:''}<div style="margin-top:4px">`;
 if(!s.res.ok)h+=`<span class="chip shift">✗ doesn’t fit</span> ${esc(s.res.why)}`;
 else{const c=s.res.c,k=kindOf(c);h+=`<span class="chip ${k}">${k==='ok'?'✓ ':''}${KL[k]}</span><div class="m" style="margin-top:3px">From ${esc(c.prev.what)}: ~${Math.round(c.tin)}′ drive → ${Math.round(c.slackIn)}′ spare before the ${fT(r.p)} pickup<br>After the ${fT(c.r.d)} drop-off: ~${Math.round(c.tout)}′ to ${esc(c.nx.what)} → ${Math.round(c.slackOut)}′ spare<br>+${c.extra.toFixed(1)} km empty driving${c.pooled?' · shares the van with '+c.pooled.map(q=>esc(q.u||'?')+' '+fT(q.p)).join(', '):''}</div>${[...c.ext,...c.notes].map(n=>`<div style="color:#8a5a00">• ${esc(n)}</div>`).join('')}`}
 return h+`</div><div class="note" style="margin-top:6px">Simulation only – nothing was changed in ioki, and ioki may still decide differently. The booked times stay fixed (Retain timings), so where you drop it along the row doesn’t matter. To apply it: ioki → Rides → … → Rematch ride, tick only this block, Retain timings ON.</div></div>`}
const SF=[['todo','to pick up'],['onb','on board'],['done','completed'],['canc','cancelled']],SO=[['late','late'],['mv','needs rematch']];
const grp=r=>({picked_up:'onb',dropped_off:'done',cancelled:'canc'})[r.st]||'todo';
const onlyOk=(r,k)=>k==='late'?(r.lt>0&&live(r)):!!needsMove(r);
const listOk=r=>S.lf[grp(r)]&&(!(S.lf.late||S.lf.mv)||SO.some(([k])=>S.lf[k]&&onlyOk(r,k)));
const fW=(a,b)=>!a?'–':!b||fT(a)===fT(b)?fT(a):fT(a)+'–'+fT(b);
const inRange=()=>S.rides.filter(r=>r.p>=S.A&&r.p<S.B);
function listHead(){const ir=inRange(),tk=ir.filter(r=>S.lf[grp(r)]),box=(k,l,on,t)=>`<label title="${t}" style="cursor:pointer"><input type="checkbox" data-lf="${k}"${on?' checked':''}> ${l}</label>`,sep='<span style="border-left:1px solid var(--line);height:16px"></span>';
 return '<div style="padding:6px 8px;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;border-bottom:1px solid var(--line)"><b>Show:</b>'+SF.map(([k,l])=>box(k,`${l} (${ir.filter(r=>grp(r)===k).length})`,S.lf[k],'tick to show these rides in the list')).join('')+sep+'<b>Only:</b>'+SO.map(([k,l])=>box(k,`${l} (${tk.filter(r=>onlyOk(r,k)).length})`,S.lf[k],'narrow the ticked rides down to these')).join('')+sep+box('orig','original times',S.orig,'add the pickup and drop-off windows agreed at booking')+'</div>'}
function listFoot(l){const n=l.length,t=l.reduce((a,r)=>a+r.px,0);return `<div id="lft" style="padding:8px;display:flex;flex-wrap:wrap;gap:4px 18px"><span>Total passengers: <b>${t}</b></span><span>Average passengers per ride: <b>${n?(t/n).toFixed(2):'–'}</b></span><span class="m">for the ${n} ride${n===1?'':'s'} listed above</span></div>`}
function transfers(v,list,bs){const ev=[];for(const r of list){ev.push({t:+r.p,loc:r.pl,r,k:'p'});ev.push({t:+r.d,loc:r.dl,r,k:'d'})}
 ev.sort((x,y)=>(x.t-y.t)||(x.k==='d'?-1:1));const out=[];
 for(let i=1;i<ev.length;i++){const n=ev[i],pv=ev[i-1];if(n.k!=='p'||pv.r===n.r)continue;
  const b=bs.find(b=>b.v===v&&+b.s-6e5<=pv.t&&n.t<=+b.e+6e5);if(!b||(b.pz||[]).some(z=>z.s>=pv.t&&z.e<=n.t))continue;
  const k=km(pv.loc,n.loc);out.push({s:pv.t,e:n.t,k,est:k==null?null:k/Math.max(speed(pv.t),Math.min(70,15+k))*60,gap:(n.t-pv.t)/6e4,from:pv,to:n})}
 return out}
const kindOf=c=>c.ext.length?'shift':c.notes.length?'dev':c.pooled?'pool':Math.min(c.slackIn,c.slackOut)<5?'tight':'ok';const KL={ok:'fits as is',dev:'needs deviation change',shift:'needs shift change',pool:'possible if pooled – check route',tight:'tight – ioki may refuse'};
function setStatus(){const e=$('st');if(!e)return;e.className=S.err?'err':'';
 e.textContent=S.loading?'updating…':S.err?('⚠ '+(/40[13]/.test(S.err)?'ioki session expired – log in to ioki in another tab, then press Refresh':'update failed ('+S.err+')')+(S.upd?' · last good data '+fT(S.upd):'')+' · retry in '+Math.floor(S.next/60)+':'+String(S.next%60).padStart(2,'0')):S.upd?('updated '+fT(S.upd)+(idle()?' · past day, auto-refresh off':' · next in '+Math.floor(S.next/60)+':'+String(S.next%60).padStart(2,'0'))):''}
function render(){if(window.__rbvGen!==GEN||S.dragging)return;
 const A=S.A,B=S.B;const vk=r=>r.v||NV,ph=v=>PLACEHOLDER.has(v)||v===NV;
 const rs=S.rides.filter(r=>r.p>=A&&r.p<B&&(S.canc||live(r)));const bs=S.blocks.filter(b=>b.e>A&&b.s<B);
 const q=S.q.trim().toLowerCase();const match=r=>!q||[r.pa,r.da,r.u,r.sid,r.v,NICK[r.v],r.dn].join(' ').toLowerCase().includes(q);
 const mv=rs.filter(r=>needsMove(r)).sort((x,y)=>(y.late-x.late)||(x.p-y.p));
 let a=+A,z=+B;if(!S.full&&$('day').value!=='c'){const ts=[...rs.flatMap(r=>[+r.p,+r.d]),...bs.filter(b=>!b.deact&&!b.deacts.length).flatMap(b=>[+b.s,+b.e])].filter(t=>t>=+A&&t<=+B);
  if(ts.length){a=Math.floor(Math.max(+A,Math.min(...ts))/36e5)*36e5;z=Math.ceil(Math.min(+B,Math.max(...ts))/36e5)*36e5;if(z-a<4*36e5)z=Math.min(+B,a+4*36e5)}}
 const span=z-a,pc=t=>Math.max(0,Math.min(100,(+t-a)/span*100));
 const lv=rs.filter(live);
 $('stats').innerHTML=`<span><b>${lv.length}</b> rides</span><span><b>${lv.filter(r=>r.st==='picked_up'||OPEN(r.st)).length}</b> rides left</span><span><b>${lv.reduce((s,r)=>s+r.px,0)}</b> pax</span><span><b>${new Set(lv.map(r=>r.v).filter(v=>v&&!PLACEHOLDER.has(v))).size}</b> vans with rides</span><span style="color:${mv.length?'var(--bad)':'inherit'}"><b>${mv.length}</b> to rematch</span><span style="color:${lv.some(r=>r.lt>5)?'var(--bad)':'inherit'}"><b>${lv.filter(r=>r.lt>5).length}</b> late &gt;5′</span><span style="color:${lv.some(r=>r.lt>0&&r.lt<=5)?'#c77c02':'inherit'}"><b>${lv.filter(r=>r.lt>0&&r.lt<=5).length}</b> late 1–5′</span><span><i class="lg" style="background:var(--bk)"></i>booked<i class="lg" style="background:var(--live)"></i>on board<i class="lg" style="background:var(--done)"></i>dropped off on time<i class="lg" style="background:#f39c12"></i>late 1–5′<i class="lg" style="background:var(--bad)"></i>late &gt;5′ (drop-off after the arrival window)<i class="lg" style="background:#8e44ad"></i>placeholder / no active block<i class="lg" style="background:var(--blk)"></i>ioki block<i class="lg" style="background:repeating-linear-gradient(45deg,#f3dede,#f3dede 2px,#fff 2px,#fff 4px)"></i>deactivated<i class="lg" style="background:#cfd5df"></i>break<i class="lg" style="background:#c9d3e3;outline:1px dashed #9aa3b2"></i>transfer to next pickup (est. minutes)<i class="lg" style="background:var(--bad);width:2px"></i>now</span><span style="color:var(--acc)">✋ drag a booked ride onto another van’s row to test a rematch (simulation only)</span>`;
 $('sug').innerHTML=!S.upd?'':mv.length?`<div class="hd"><span>${mv.length} ride${mv.length>1?'s':''} to rematch</span><span style="font-weight:400;color:var(--mute)">late rides first, by minutes late · best option ★ first · click a ride for details · suggestions only, Retain timings always ON</span></div>`+mv.map(r=>{const ca=cands(r),cs=Object.assign(ca.slice(0,3),{why:ca.why});
   return `<div class="sg" data-r="${r.id}"><div class="rt"><b>${esc(r.u||'?')}</b> · ${esc(r.v||'no van')} · <b>${fT(r.p)}→${fT(r.d)}</b> · ${r.px} pax<br>${esc(short(r.pa))} → ${esc(short(r.da))}<br><span style="color:var(--bad)">${esc(needsMove(r))}</span> <span class="m">${r.sid}</span></div><div>${cs.length?cs.map((c,i)=>{const k=kindOf(c);return `<span class="chip ${k}">${i===0?'★ ':''}${c.b.v}${NICK[c.b.v]?' '+esc(NICK[c.b.v]):''}${c.b.dn?' ('+esc(c.b.dn.split(' ')[0])+')':''} · ${KL[k]} · +${c.extra.toFixed(1)} km</span>`}).join(''):'<span class="chip none">'+esc(cs.why||'no van fits with the booked times kept')+'</span>'}</div></div>`}).join('')
  :'<div class="hd" style="border:0"><span>✓ Nothing to rematch – no upcoming late rides, and none on placeholder vans or deactivated blocks</span></div>';
 let vans=[...new Set([...bs.map(b=>b.v),...rs.map(vk)])].filter(v=>S.empty||rs.some(r=>vk(r)===v)||bs.some(b=>b.v===v&&!b.deact&&!b.deacts.length&&(b.e-b.s)>12e5));
 vans.sort((x,y)=>(ph(y)-ph(x))||x.localeCompare(y));
 const ticks=[];for(let t=a;t<=z;t+=36e5)ticks.push(t);const step=ticks.length>16?2:1;
 let h='<div class="axis"><div class="lbl"></div><div class="tl">'+ticks.map((t,i)=>i%step?'':`<span style="left:${pc(t)}%">${fT(t)}</span>`).join('')+'</div></div>';
 const grid=ticks.map(t=>`<div class="hr${romeH(t)===0?' mid':''}" style="left:${pc(t)}%"></div>`).join('');const now=Date.now();
 for(const v of vans){const list=rs.filter(r=>vk(r)===v).sort((x,y)=>x.p-y.p);const lanes=[];
  for(const r of list){let l=lanes.findIndex(e=>e<=+r.p);if(l<0){l=lanes.length;lanes.push(0)}lanes[l]=+r.d;r._l=l}const trs=ph(v)?[]:transfers(v,list.filter(live),bs);
  const n=list.filter(live);const dv=[...new Set([...bs.filter(b=>b.v===v&&!b.deact).sort((x,y)=>x.s-y.s).map(b=>b.dn),...list.filter(live).map(r=>r.dn)].filter(Boolean))].join(' / ');h+=`<div class="row${ph(v)?' ph':''}${S.sim&&S.sim.v===v&&S.sim.rid===S.sel?' simv':''}"><div class="lbl"><b>${esc(v)}</b><small>${esc(NICK[v]||'')}${n.length?' · '+n.length+' ride'+(n.length>1?'s':''):''}</small>${ph(v)?'':`<span class="drv" title="${esc(dv)}">${esc(dv||'— no driver —')}</span>`}</div><div class="tl" data-v="${esc(v)}" style="height:${Math.max(40,lanes.length*15+8+(trs.length?12:0))}px">${grid}`;
  for(const b of bs.filter(b=>b.v===v)){const off=b.deact||b.deacts.some(d=>d.s<=b.s&&d.e>=b.e);
   h+=`<div class="blk${off?' off':''}" style="left:${pc(b.s)}%;width:${pc(b.e)-pc(b.s)}%" title="ioki block ${fT(b.s)}–${fT(b.e)}${b.dn?' · '+esc(b.dn):''} · ${esc(b.state)}${off?' · deactivated':''}${b.sl?' · '+esc(b.sl.name)+' → '+esc(b.el?.name||''):''}"></div>`;
   if(!off){for(const d of b.deacts)h+=`<div class="blk off" style="left:${pc(d.s)}%;width:${pc(d.e)-pc(d.s)}%" title="deactivated ${fT(d.s)}–${fT(d.e)}"></div>`;
    for(const p of b.pz||[])h+=`<div class="pz" style="left:${pc(p.s)}%;width:${pc(p.e)-pc(p.s)}%" title="break ${fT(p.s)}–${fT(p.e)} ${esc(p.name||'')}">P</div>`}}
  for(const r of list){const m=needsMove(r);h+=`<div class="ride ${r.st}${r.lt>5?' late':r.lt>0?' late1':m?' mv':''}${S.sel===r.id?' sel':''}${match(r)?'':' dim'}" data-r="${r.id}"${OPEN(r.st)?' data-dg="1"':''} style="left:${pc(r.p)}%;width:${Math.max(.3,pc(r.d)-pc(r.p))}%;top:${4+r._l*15}px" title="${esc(r.u||'?')} · ${esc(r.v||'no van')} · ${fT(r.p)}→${fT(r.d)}${r.lt>0?' (+'+r.lt+'′ late)':''} · ${r.px} pax · ${esc(r.st)}${m?' · NEEDS REMATCH ('+m+')':''}&#10;${esc(r.pa)}&#10;→ ${esc(r.da)}&#10;${r.sid}${OPEN(r.st)?'&#10;drag onto another van to simulate a rematch':''}">${esc(r.u||'?')} · ${fT(r.p)}${r.lt>0?' +'+r.lt+'′':''}</div>`}
  for(const t of trs){const sp=t.est==null?null:t.gap-t.est;h+=`<div class="tr${sp==null?'':sp<-2?' bad':sp<3?' tight':''}" style="left:${pc(t.s)}%;width:${Math.max(.2,pc(t.e)-pc(t.s))}%;top:${4+lanes.length*15}px" title="Transfer ${fT(t.s)}→${fT(t.e)} to pick up ${esc(t.to.r.u||'?')} (${esc(short(t.to.r.pa))}), from the ${t.from.k==='d'?'drop-off':'pickup'} of ${esc(t.from.r.u||'?')}&#10;${t.est==null?'no coordinates':'est. ~'+Math.round(t.est)+'′ ('+t.k.toFixed(1)+' km road est., drive only)'} · gap ${Math.round(t.gap)}′${sp==null?'':' · '+(sp<0?Math.round(-sp)+'′ short':Math.round(sp)+'′ spare')}"><i style="width:${t.est==null?0:Math.min(100,t.est/Math.max(t.gap,.1)*100)}%"></i><span>${t.est==null?'?':Math.round(t.est)+'′'}</span></div>`}
  if(now>a&&now<z)h+=`<div class="now" style="left:${pc(now)}%"></div>`;h+='</div></div>'}
 if(!vans.length)h+='<div style="padding:16px;color:var(--mute)">'+(S.upd?'No rides or blocks for this day.':'Loading from ioki…')+'</div>';
 $('g').innerHTML=h;
 if(S.list){$('lst').style.display='';$('lst').innerHTML=listHead()+'<table><tr>'+LCOLS.filter(c=>S.orig||!['po','dmin'].includes(c[0])).map(([k,l])=>`<th data-sk="${k}" style="cursor:pointer;user-select:none" title="click to sort, click again to reverse">${l}${(S.sk||'p')===k?((S.sd||1)>0?' ▲':' ▼'):''}</th>`).join('')+'</tr>'+(inRange().filter(listOk).sort(lsort).filter(match).map(r=>`<tr data-r="${r.id}" class="${needsMove(r)?'mvr':''}" style="cursor:pointer"><td class="lc ${r.st}${r.lt>5?' late':r.lt>0?' late1':needsMove(r)?' mv':''}"><b>${esc(r.u)}</b>${r.lt>0?' +'+r.lt+'′':''}</td><td>${esc(r.v||'—')}</td><td>${fT(r.p)}</td>${S.orig?`<td class="m" style="white-space:nowrap">${fW(r.po,r.pox)}</td>`:''}<td>${fT(r.d)}</td>${S.orig?`<td class="m" style="white-space:nowrap">${fW(r.dmin,r.dmax)}</td>`:''}<td>${esc(r.pa)}</td><td>${esc(r.da)}</td><td>${r.px}</td><td class="lc ${r.st}${r.lt>5?' late':r.lt>0?' late1':needsMove(r)?' mv':''}">${esc(r.st)}</td><td>${r.sid}</td></tr>`).join('')||'<tr><td colspan="11" class="m">No rides match the boxes ticked above.</td></tr>')+'</table>'+listFoot(inRange().filter(listOk).filter(match))}else $('lst').style.display='none';
 drawer();setStatus()}
function drawer(){const el=$('dr');const r=S.rides.find(x=>x.id===S.sel);if(!r){el.className='';return}el.className='on';const why=needsMove(r);const cs=cands(r);
 el.innerHTML=`<button class="x" id="dx">✕</button><h3>${esc(r.u||'?')}</h3><div style="font-weight:600">${esc(r.v||'no van')}${NICK[r.v]?' ('+esc(NICK[r.v])+')':''}${r.dn?' · '+esc(r.dn):''} · ${fT(r.p)} → ${fT(r.d)}${r.dmax?' (arrival window '+(r.dmin?fT(r.dmin)+'–':'by ')+fT(r.dmax)+')':''} · ${r.px} pax</div><div>${esc(r.pa)}<br>→ ${esc(r.da)}</div>
 <div class="m" style="margin:4px 0">${esc(r.st)} · ${r.sid}</div>${simBox(r)}
 ${why?`<div style="color:var(--bad);font-weight:600">Needs rematch: ${esc(why)}</div>`:''}<a href="https://operator.io.ki/operator/products/${P}/rides?timeRange=last30Days&rideId=${r.id}" target="_blank">Open this ride in ioki ↗</a>
 <h3 style="margin-top:12px">${why?'Where it could go':'Other vans that could take it'} (${cs.length})</h3>
 ${cs.map(c=>{const k=kindOf(c);return `<div class="cd"><span class="chip ${k}">${KL[k]}</span> <b>${c.b.v}</b> ${esc(NICK[c.b.v]||'')}${c.b.dn?' · '+esc(c.b.dn):''} · block ${fT(c.b.s)}–${fT(c.b.e)}
  <div class="m">before: ${esc(c.prev.what)} → at pickup ~${Math.round(c.slackIn)}′ early</div><div class="m">after: ${esc(c.nx.what)} · ${Math.round(c.slackOut)}′ spare</div>
  <div class="m">+${c.extra.toFixed(1)} km empty driving${c.pooled?' · shares the van with '+c.pooled.map(q=>esc(q.u||'?')+' '+fT(q.p)).join(', '):''}</div>
  ${[...c.ext,...c.notes].map(n=>`<div style="color:#8a5a00">• ${esc(n)}</div>`).join('')}</div>`}).join('')||'<div class="m">'+esc(cs.why||'No van fits with the booked times kept.')+'</div>'}
 <div class="note">Suggestions only – you apply them in ioki: Rides → filter by Ride ID → … → Rematch ride. Tick only the suggested block, <b>Retain timings</b> ON, auto-cancel / auto-end OFF.<br>Retain timings keeps the pickup time: the new van must be there on time, and seats must fit (GW587TR has 7). Travel times are calibrated on ioki's own planned trips (straight line ×1.35 at 16–32 km/h + 4′); ioki's road routing is stricter, so with under ~5′ spare it often refuses (“not_enough_time”) – try ★ options first. Late rides only get options whose direct drop-off lands inside the original window; pooling is not suggested for them.</div>`;
 $('dx').onclick=()=>{S.sel=null;S.sim=null;render()}}
const fillDays=()=>{$('day').innerHTML='';days.forEach((k,i)=>$('day').add(new Option(fD(new Date(k+'T12:00:00Z'))+(i===1?' (today)':'')+' + night',k)));$('day').add(new Option('custom range','c'))};fillDays();$('day').value=S.day;$('fA').value=toLoc(S.A);$('fB').value=toLoc(S.B);
const setRange=(A,B)=>{S.err=null;S.fails=0;S.A=A;S.B=B;$('fA').value=toLoc(A);$('fB').value=toLoc(B);S.rides=[];S.blocks=[];S.upd=null;S.sel=null;render();load()};
$('day').onchange=e=>{if(e.target.value==='c')return;S.day=e.target.value;const A=dayStart(S.day);setRange(A,new Date(+A+864e5))};
const go=()=>{const A=fromLoc($('fA').value),B=fromLoc($('fB').value);if(isNaN(A)||isNaN(B)||!(B>A)){alert('Pick a start and an end, with the end after the start.');return}if(B-A>4*864e5){alert('Max 4 days at a time.');return}$('day').value='c';setRange(A,B)};
$('go').onclick=go;$('tdy').onclick=()=>{mkDays();fillDays();S.day=days[1];$('day').value=S.day;const A=dayStart(S.day),B=new Date(+A+864e5);if(+S.A===+A&&+S.B===+B){$('fA').value=toLoc(A);$('fB').value=toLoc(B);load()}else setRange(A,B)};
$('upd').onclick=async()=>{$('upd').textContent='updating…';try{const r=await fetch(VER_URL+'?t='+Date.now(),{cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status);(0,eval)(await r.text())}catch(e){$('upd').textContent='⟳ New version – click to update';alert('Update failed: '+e.message)}};['fA','fB'].forEach(i=>$(i).onkeydown=e=>{if(e.key==='Enter')go()});
['full','empty','canc','list'].forEach(i=>$(i).onchange=e=>{S[i]=e.target.checked;if(i==='canc')S.lf.canc=S.canc;render()});
$('q').oninput=e=>{S.q=e.target.value;render()};$('rf').onclick=()=>load();
document.addEventListener('click',e=>{if(S.noClick)return;if(e.target.closest('a,button,input,select'))return;const th=e.target.closest('th[data-sk]');if(th){const k=th.dataset.sk;if((S.sk||'p')===k)S.sd=-(S.sd||1);else{S.sk=k;S.sd=1}render();return}const t=e.target.closest('[data-r]');if(t){S.sel=t.dataset.r;render()}},{signal:AC.signal});
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.lf;if(!k)return;if(k==='orig'){S.orig=e.target.checked;if(!S.orig&&S.sk==='po')S.sk='p';if(!S.orig&&S.sk==='dmin')S.sk='d'}else S.lf[k]=e.target.checked;render()},{signal:AC.signal});
document.addEventListener('mousedown',e=>{if(e.button!==0)return;const t=e.target.closest&&e.target.closest('.ride[data-dg]');if(!t)return;e.preventDefault();S.pd={id:t.dataset.r,x:e.clientX,y:e.clientY,on:false}},{signal:AC.signal});
document.addEventListener('mousemove',e=>{const d=S.pd;if(!d)return;if(!d.on){if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<5)return;d.on=true;S.dragging=d.id;const r=S.rides.find(x=>x.id===d.id);const g=document.createElement('div');g.className='rbvghost';g.textContent='🧪 '+((r&&r.u)||'?')+' · '+fT(r&&r.p)+' → drop on a van';document.body.appendChild(g);d.g=g}
 d.g.style.left=(e.clientX+12)+'px';d.g.style.top=(e.clientY+10)+'px';const el=document.elementFromPoint(e.clientX,e.clientY);const tl=el&&el.closest('.tl[data-v]');document.querySelectorAll('.tl.dropov').forEach(x=>{if(x!==tl)x.classList.remove('dropov')});if(tl)tl.classList.add('dropov')},{signal:AC.signal});
document.addEventListener('mouseup',e=>{const d=S.pd;S.pd=null;if(!d||!d.on)return;if(d.g)d.g.remove();S.dragging=null;S.noClick=true;setTimeout(()=>{S.noClick=false},50);document.querySelectorAll('.tl.dropov').forEach(x=>x.classList.remove('dropov'));const el=document.elementFromPoint(e.clientX,e.clientY);const tl=el&&el.closest('.tl[data-v]');if(tl)simulate(d.id,tl.dataset.v);else render()},{signal:AC.signal});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.sel){S.sel=null;S.sim=null;render()}},{signal:AC.signal});
if(window.__rbvT)clearInterval(window.__rbvT);let tk=0;const tick=()=>{if(window.__rbvGen!==GEN||S.loading)return;S.next=Math.max(0,Math.ceil((S.due-Date.now())/1e3));if(S.next<=0&&!document.hidden&&!idle())load();else{setStatus();if(++tk%30===0)render()}};window.__rbvT=setInterval(tick,1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()},{signal:AC.signal});
render();load();window.__rbv=S})();
