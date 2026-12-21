/* State #1343 – app */
/* ---- site data (data/site-data.js) ---- */
var SDERR=[];
function sdTime(x,where){var m=String(x).trim().match(/^(\d{1,2}):(\d{2})(?:\s*\((.+)\))?$/);if(!m||+m[1]>23||+m[2]>59){SDERR.push(where+': "'+x+'"');return null;}return [m[3]?m[3].trim():'',(m[1].length<2?'0':'')+m[1]+':'+m[2]];}
function sdStamp(x,where){var m=String(x||'').trim().match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{1,2}):(\d{2}))?$/);if(!m||(m[4]!==undefined&&(+m[4]>23||+m[5]>59))){SDERR.push(where+': "'+x+'"');return null;}return {t:Date.UTC(+m[1],+m[2]-1,+m[3],+(m[4]||0),+(m[5]||0)),d:m[4]===undefined};}
function sdDate(x,where){var m=String(x||'').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!m){SDERR.push(where+': "'+x+'"');return null;}return Date.UTC(+m[1],+m[2]-1,+m[3]);}
var SD=window.SITE_DATA,OPP='',ANCHOR=Date.UTC(2026,11,5,12),CYC=28*864e5,DUR=5*36e5,BTA=Date.UTC(2026,11,14),SDC={},SSCH={},SHI=[],SPE=[],SPW=14;
var SPT={
fdt:{tab:'FDT',name:'Frostdragon Tyrant',c:'#4FB3F5',i:'<path d="M12 2.5v19M4 7.2l16 9.6M20 7.2 4 16.8M9.6 4.2 12 6.4l2.4-2.2M9.6 19.8 12 17.6l2.4 2.2"/>'},
cb:{tab:'Castle Battle',name:'Castle Battle',c:'#F4BE4C',gen:1,i:'<path d="M4 21V8.5l2.6 2V6l2.5 2V4h5.8v4l2.5-2v4.5l2.6-2V21z"/><path d="M10 21v-5h4v5"/>'},
tal:{tab:'TAL',name:'Tundra Arms League',c:'#E5602D',i:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M12 8v6M9 11h6"/>'},
transfer:{tab:'Transfer',name:'State Transfer',c:'#2DBE8C',i:'<path d="M4 8h14l-3.2-3.2M20 16H6l3.2 3.2"/>'},
winter:{tab:'Winter',name:'Winter Festivities',c:'#E5484D',i:'<path d="M12 3l5 6h-3l4 5H6l4-5H7zM12 14v7"/>'}},
SPO=['fdt','cb','winter','tal','transfer'],SPA=null,CBI=null,CBW=3,CBP={};
var EVT={bt:{o:[0],name:'Bear Trap',tab:'Bear Trap',n:2,a:Date.UTC(2026,11,14),lock:false,c:'#F2A33A'},fb:{o:[0],name:'Foundry Battle',tab:'Foundry',n:14,a:Date.UTC(2026,11,13),lock:false,c:'#F0583E'},cj:{o:[0,2],name:'Crazy Joe',tab:'Crazy Joe',n:14,a:Date.UTC(2026,11,15),lock:false,c:'#A66CFF'},cc:{o:[0],name:'Canyon Clash',tab:'Canyon',n:28,a:Date.UTC(2026,11,26),lock:false,c:'#3FB6E8'}};
if(!SD||typeof SD!=='object'){SDERR.push('the file was not loaded or has a syntax error');SD={};}
(function(){
  var cb=SD.castleBattle||{},bt=SD.bearTrap||{},al=SD.alliances||{},hi=SD.history||[];
  OPP=String(cb.nextOpponent||'').trim();
  var d=sdDate(cb.lastBattleDate,'castleBattle.lastBattleDate'),st=sdTime(cb.startTimeUTC||'12:00','castleBattle.startTimeUTC');
  if(d!==null&&st){var p=st[1].split(':');ANCHOR=d+(+p[0])*36e5+(+p[1])*6e4;}
  if(+cb.everyDays>0)CYC=+cb.everyDays*864e5;else if(cb.everyDays!==undefined)SDERR.push('castleBattle.everyDays');
  if(+cb.durationHours>0)DUR=+cb.durationHours*36e5;else if(cb.durationHours!==undefined)SDERR.push('castleBattle.durationHours');
  [['bt','bearTrap'],['fb','foundryBattle'],['cj','crazyJoe'],['cc','canyonClash']].forEach(function(k){
    var c=SD[k[1]];if(!c||typeof c!=='object')return;var e=EVT[k[0]];
    if(c.knownEventDate){var q=sdDate(c.knownEventDate,k[1]+'.knownEventDate');if(q!==null)e.a=q;}
    if(c.everyDays!==undefined){if(+c.everyDays>=1)e.n=Math.round(+c.everyDays);else SDERR.push(k[1]+'.everyDays');}
    if(c.locked!==undefined)e.lock=!!c.locked;
    if(c.dayOffsets!==undefined){var of=Array.isArray(c.dayOffsets)?c.dayOffsets.map(Number).filter(function(v){return v>=0&&v<e.n&&v%1===0;}):[];if(of.length&&of.length===c.dayOffsets.length){e.o=of.sort(function(x,y){return x-y;});}else SDERR.push(k[1]+'.dayOffsets (whole days from 0 up to everyDays−1, like [0, 2])');}
  });
  Object.keys(al).forEach(function(tag){
    var a=al[tag]||{},o={};SDC[tag]=String(a.discord||'').trim();
    [['bearTrap','bt'],['foundryBattle','fb'],['crazyJoe','cj'],['canyonClash','cc']].forEach(function(k){
      var l=a[k[0]];if(!l)return;if(!Array.isArray(l)){SDERR.push(tag+'.'+k[0]+' must be a list like ["19:00"]');return;}
      var r=l.map(function(x){return sdTime(x,tag+'.'+k[0]);}).filter(Boolean);if(r.length)o[k[1]]=r;});
    if(a.foundryNote)o.fbn=String(a.foundryNote);if(a.canyonNote)o.ccn=String(a.canyonNote);
    if(o.bt||o.fb||o.cc||o.cj)SSCH[tag]=o;
  });
  var cbi=cb.inState;
  if(cbi&&typeof cbi==='object'&&cbi.firstDate){var cd=sdDate(cbi.firstDate,'castleBattle.inState.firstDate'),ct=sdTime(cbi.startTimeUTC||'12:00','castleBattle.inState.startTimeUTC');
    if(cd!==null&&ct){var cp=ct[1].split(':');CBI={a:cd+(+cp[0])*36e5+(+cp[1])*6e4,n:(+cbi.everyDays>0?+cbi.everyDays:28)*864e5,dur:(+cbi.durationHours>0?+cbi.durationHours:5)*36e5};}}
  if(cb.president&&typeof cb.president==='object')Object.keys(cb.president).forEach(function(k){if(sdDate(k,'castleBattle.president key')!==null)CBP[k]=String(cb.president[k]||'').trim().toUpperCase();});
  if(cb.showDaysBefore!==undefined){if(+cb.showDaysBefore>=0)CBW=+cb.showDaysBefore;else SDERR.push('castleBattle.showDaysBefore');}
  var se=SD.specialEvents||{};
  if(se.showDaysBefore!==undefined){if(+se.showDaysBefore>=0)SPW=+se.showDaysBefore;else SDERR.push('specialEvents.showDaysBefore');}
  (Array.isArray(se.list)?se.list:[]).forEach(function(ev,i){
    var w='specialEvents.list['+i+']',nm=String(ev&&ev.name||'').trim(),st=sdStamp(ev&&ev.start,w+'.start');
    if(!nm){SDERR.push(w+'.name');return;}if(!st)return;
    var ty=String(ev.type||'').toLowerCase();
    if(!SPT[ty]||SPT[ty].gen){SDERR.push(w+'.type (use "fdt", "tal", "winter" or "transfer")');return;}
    var o={name:nm,ty:ty,s:st.t,e:0,text:String(ev.text||''),ph:[],dOnly:false,tr:!!ev.transfer,al:0};
    if(Array.isArray(ev.phases)&&ev.phases.length){
      var c=st.t;ev.phases.forEach(function(p,j){
        if(!p||!p.name||!(+p.hours>0)){SDERR.push(w+'.phases['+j+'] needs name and hours');return;}
        var al=p.alert===undefined?0:(String(p.alert).toLowerCase()==='all'?+p.hours:+p.alert);if(!(al>=0)){SDERR.push(w+'.phases['+j+'].alert (use hours or "all")');al=0;}
        o.ph.push({name:String(p.name),s:c,e:c+(+p.hours)*36e5,text:String(p.text||''),al:Math.min(al,+p.hours)*36e5});c+=(+p.hours)*36e5;});
      if(!o.ph.length)return;o.e=c;
    }else{
      var en=sdStamp(ev.end,w+'.end');if(!en)return;
      o.e=en.d?en.t+864e5:en.t;o.dOnly=st.d&&en.d;
      if(+ev.alert>0)o.al=Math.min(+ev.alert*36e5,o.e-o.s);
      if(o.e<=o.s){SDERR.push(w+'.end is before start');return;}
    }
    SPE.push(o);
  });
  SPE.sort(function(a,b){return a.s-b.s;});
  var MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],RC={conquered:'c',repelled:'r',lost:'l'};
  hi.forEach(function(h,i){var t=sdDate(h&&h.date,'history['+i+'].date'),c=RC[String(h&&h.result||'').toLowerCase()];
    if(!c)SDERR.push('history['+i+'].result: "'+(h&&h.result)+'" (use conquered, repelled or lost)');
    if(t===null||!c||!h.opponent)return;var dt=new Date(t);SHI.push({t:t,r:[String(h.opponent),MN[dt.getUTCMonth()],String(dt.getUTCDate()),c]});});
  SHI.sort(function(a,b){return b.t-a.t;});SHI=SHI.map(function(x){return x.r;});
})();
if(SDERR.length){var sde=document.createElement('div');sde.setAttribute('role','alert');sde.style.cssText='background:#B3261E;color:#fff;padding:10px 16px;font:600 14px/1.4 system-ui,sans-serif;position:relative;z-index:50';
  sde.textContent='Problem in data/site-data.js: '+SDERR.join(' · ');document.body.insertBefore(sde,document.body.firstChild);if(window.console)console.warn('site-data:',SDERR);}

/* i18n */
var LNG='en',LI={de:0,ko:1,ja:2,pt:3,pl:4,fr:5,zh:6,es:7,ar:8,zht:9},LGS=[['en','English','EN'],['de','Deutsch','DE'],['ko','한국어','KO'],['ja','日本語','JA'],['pt','Português (BR)','PT'],['pl','Polski','PL'],['fr','Français','FR'],['zh','简体中文','简中'],['zht','繁體中文','繁中'],['es','Español','ES'],['ar','العربية','AR']],LLC={en:'en-GB',de:'de-DE',ko:'ko-KR',ja:'ja-JP',pt:'pt-BR',pl:'pl-PL',fr:'fr-FR',zh:'zh-CN',es:'es-ES',ar:'ar-u-nu-latn',zht:'zh-TW'},DIC={};
(function(){var R=(window.I18N_ROWS||[]);R.forEach(function(r){DIC[r[0]]=r.slice(1);});})();
try{var l0=localStorage.getItem('svs-lang');if(l0&&LI[l0]!==undefined)LNG=l0;}catch(e){}
function _t(k,v){var r=k,a=LNG!=='en'&&DIC[k];if(a&&a[LI[LNG]])r=a[LI[LNG]];if(v)r=r.replace(/\{(\w+)\}/g,function(m,n){return v[n]!==undefined?v[n]:m;});return r;}
var TRA=['aria-label','alt'];
function trTree(root){
  var w=document.createTreeWalker(root,5,{acceptNode:function(n){
    if(n.nodeType===3)return 1;
    if(/^(script|style|svg|iframe)$/i.test(n.nodeName)||n.hasAttribute('data-dyn'))return 2;
    var ih=n.hasAttribute('data-ih');
    if(ih||(n.matches&&n.matches('.rule,.tip,.note'))){
      if(n._oh===undefined)n._oh=n.innerHTML.replace(/(<b id="\w+">)[^<]*(<\/b>)/g,'$1--$2');
      if(ih||DIC[n._oh]!==undefined){var x=_t(n._oh);if(n.innerHTML!==x)n.innerHTML=x;return 2;}
    }
    TRA.forEach(function(a){if(n.hasAttribute(a)){if(n['_o'+a]===undefined)n['_o'+a]=n.getAttribute(a);n.setAttribute(a,_t(n['_o'+a]));}});
    return 1;}});
  var n;while((n=w.nextNode())){
    if(n.nodeType!==3)continue;
    var v=n.nodeValue,tv=v.trim();if(!tv&&n._o===undefined)continue;
    if(n._o===undefined)n._o=tv;
    var lead=v.match(/^\s*/)[0],trail=v.match(/\s*$/)[0];
    n.nodeValue=lead+_t(n._o)+trail;
  }
}
function ldTr(h){if(LNG==='en')return h;var d=document.createElement('div');d.innerHTML=h;trTree(d);return d.innerHTML;}
function dfm(x){if(LNG==='en')return new Date(x).toUTCString().slice(0,16);try{return new Intl.DateTimeFormat(LLC[LNG],{timeZone:'UTC',weekday:'short',day:'numeric',month:'short',year:'numeric'}).format(new Date(x));}catch(e){return new Date(x).toUTCString().slice(0,16);}}
var LKMK='',LDRAW='';
var LV=['T12 + Skill','T12 Mixed','T11','T10 or less'];
var COLS=[['Castle','Defense'],['Castle','Attack'],['Counter Rally','Attack'],['Turrets','Defense'],['Turrets','Attack']];
var M={comp:['yyyoo','wyyoo','nyyyy','nwyyy'],cas:['wyyoo','nyyyy','nwyyy','nwyyy']};
var TY={comp:['Competitive','Here to score and help win'],cas:['Casual','Completing daily event points while busy with real life']};
var ST={y:['Join',''],n:['Do not join',''],w:['Conditional','Conditional, but can be changed in case stronger members are available.'],o:['Not ideal','Conditional. It can work, but it must be communicated to the alliance. You may be asked to take a more important role or be removed.']};
var type='comp',lv=0;try{var sv=JSON.parse(localStorage.getItem('svs-my'));if(sv&&(sv.type==='comp'||sv.type==='cas')&&sv.lv%1===0&&sv.lv>=0&&sv.lv<=3){type=sv.type;lv=sv.lv;}}catch(e){}
function ic(k){return '<svg class="ic" aria-hidden="true"><use href="#i-'+k+'"/></svg>';}
var TI={Defense:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg>',Attack:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l11 11M12.5 17.5l5-5M15 15l4 4M20 4L9 15M11.5 17.5l-5-5M9 15l-4 4"/></svg>'};
function tag(k){return '<span class="tag '+(k==='Defense'?'d':'a')+'">'+(TI[k]||'')+_t(k)+'</span>';}
function seg(id,items,cur,fn){
  var el=document.getElementById(id);el.innerHTML='';
  items.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed',String(i===cur));b.onclick=function(){fn(i);};el.appendChild(b);});
}
function renderMy(){
  seg('seg-type',[_t(TY.comp[0]),_t(TY.cas[0])],type==='comp'?0:1,function(i){type=i?'cas':'comp';renderMy();});
  seg('seg-lv',LV.map(function(x){return _t(x);}),lv,function(i){lv=i;renderMy();});
  try{localStorage.setItem('svs-my',JSON.stringify({type:type,lv:lv}));}catch(e){}
  var row=M[type][lv];
  document.getElementById('cards').innerHTML=COLS.map(function(c,i){var k=row[i];
    return '<article class="card s-'+k+'" role="button" tabindex="0" aria-haspopup="dialog" data-g="'+type+'|'+lv+'|'+i+'|'+k+'">'+ic(k)+'<div><h3>'+c[0]+tag(c[1])+'</h3><div class="st">'+_t(ST[k][0])+'</div>'+(ST[k][1]?'<p class="ds">'+_t(ST[k][1])+'</p>':'')+'</div></article>';}).join('');
}
var HB={'Castle':'X43','Counter Rally':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/></svg>','Turrets':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8V4h2.5v2.5h2.25V4h2.5v2.5h2.25V4H18v4"/><path d="M7 8h10v13H7z"/><path d="M10.5 21v-4a1.5 1.5 0 0 1 3 0v4"/></svg>'};
var HC={'Castle':'a','Counter Rally':'o','Turrets':'t'};
function hbd(n){var v=HB[n];return v?'<span class="hb '+HC[n]+'">'+v+'</span>':'';}
function renderGuide(){
  var h='<div class="r" style="background:none;border:0"></div>'+COLS.map(function(c){return '<div class="h">'+c[0]+hbd(c[0])+tag(c[1])+'</div>';}).join('');
  var out='';
  ['comp','cas'].forEach(function(t){
    out+='<h2 style="color:var(--'+(t==='comp'?'gold':'ice')+')">'+_t(TY[t][0])+'</h2><p class="lead">'+_t(TY[t][1])+'</p><div class="scroll"><div class="tb">'+h.replace('<div class="r"','<div class="r rc"');
    M[t].forEach(function(r,i){out+='<div class="r">'+_t(LV[i])+'</div>'+r.split('').map(function(k,c){return '<button type="button" class="c" data-g="'+t+'|'+i+'|'+c+'|'+k+'" aria-label="'+_t(LV[i])+' · '+COLS[c][0]+' '+_t(COLS[c][1])+': '+_t(ST[k][0])+'" aria-haspopup="dialog">'+ic(k)+'</button>';}).join('');});
    out+='</div></div>';
  });
  document.getElementById('tables').innerHTML=out;
  document.getElementById('legend').innerHTML=['y','n','w','o'].map(function(k){return '<div class="li">'+ic(k)+'<div><b>'+_t(ST[k][0])+'</b><span>'+_t(ST[k][1])+'</span></div></div>';}).join('');
}
var LCK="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";
var LDE=false,LDO='',LDA=false,LDM={on:'enabled',cond:'conditional',off:'disabled'},LDN={on:'cond',cond:'off',off:'on'},LDX=[7,7,2],ldDrag=null,ldDn=null,ldTap=null,lvEl=document.getElementById('lv');
var LDP='<svg aria-hidden="true"><use href="#paw"></use></svg>';
function pcls(e){return e.classList.contains('on')?'on':(e.classList.contains('cond')?'cond':'off');}
function ldLists(){return Array.prototype.slice.call(lvEl.querySelectorAll('#ldc .pl'));}
function ldNm(p){return p.querySelector('.nm').textContent;}
function ldLbl(e,i){e.setAttribute('aria-label',_t(i?'2nd half pet: {s}':'1st half pet: {s}',{s:_t(LDM[pcls(e)])}));}
function ldMk(n,a,b){
  var p=document.createElement('div');p.className='plate';
  var s=document.createElement('span');s.className='nm';s.textContent=n;p.appendChild(s);
  var g=document.createElement('span');g.className='pets';g.setAttribute('role','img');g.setAttribute('aria-label',_t('Pet for first half and second half'));
  g.innerHTML='<span class="pet '+a+'">'+LDP+'</span><span class="pet '+b+'">'+LDP+'</span>';p.appendChild(g);return p;
}
function ldSave(){try{localStorage.setItem('svs-ld3',JSON.stringify(ldLists().map(function(l){return Array.prototype.map.call(l.children,function(p){var q=p.querySelectorAll('.pet');return [ldNm(p),pcls(q[0]),pcls(q[1])];});})));}catch(e){}}
function ldApply(){
  var s=null;try{s=JSON.parse(localStorage.getItem('svs-ld3')||'null');}catch(e){}
  var ls=ldLists();if(!s||s.length!==ls.length)return;
  ls.forEach(function(l,i){
    if(!Array.isArray(s[i])||s[i].length>LDX[i])return;
    l.innerHTML='';
    s[i].forEach(function(r){l.appendChild(ldMk(String(r[0]).slice(0,14),LDM[r[1]]?r[1]:'off',LDM[r[2]]?r[2]:'off'));});
  });
}
function ldDeco(p,on){
  var x=p.querySelector('.ldx');p.querySelector('.pets').setAttribute('role',on?'group':'img');
  Array.prototype.forEach.call(p.querySelectorAll('.pet'),function(e,i){if(on){e.setAttribute('tabindex','0');e.setAttribute('role','button');ldLbl(e,i);}else{e.removeAttribute('tabindex');e.removeAttribute('role');e.removeAttribute('aria-label');}});
  if(on&&!x){x=document.createElement('button');x.type='button';x.className='ldx';x.textContent='×';x.setAttribute('aria-label',_t('Remove {name}',{name:ldNm(p)}));p.appendChild(x);}
  else if(!on&&x){x.remove();}
}
function ldBars(){
  var c=document.getElementById('ldc');
  Array.prototype.forEach.call(c.querySelectorAll('.lda'),function(e){e.remove();});
  if(!LDE)return;
  ldLists().forEach(function(l,i){
    var n=l.children.length,d=document.createElement('div');d.className='lda';
    var b=document.createElement('button');b.type='button';b.className='adx';b.textContent=_t(n>=LDX[i]?'List full':'+ Add leader');b.disabled=n>=LDX[i];
    b.onclick=function(){if(l.children.length>=LDX[i])return;var p=ldMk(_t('New leader'),'off','off');l.appendChild(p);ldDeco(p,true);ldBars();ldSave();ldRename(p.querySelector('.nm'));};
    var s=document.createElement('span');s.className='ldn';s.textContent=_t('{n} of {m} leaders',{n:n,m:LDX[i]});
    d.appendChild(b);d.appendChild(s);l.after(d);
  });
}
function ldMode(on){
  LDE=on;var c=document.getElementById('ldc');c.classList.toggle('ldedit',on);
  var b=document.getElementById('lde');b.textContent=_t(on?'Stop editing':'Edit leaders');b.classList.toggle('pr',on);
  var rr=document.getElementById('ldr');rr.hidden=false;rr.style.visibility=on?'visible':'hidden';rr.setAttribute('aria-hidden',String(!on));rr.tabIndex=on?0:-1;
  document.getElementById('ldh').textContent=_t(on?'Drag to reorder. Double-click a name to rename it. Tap a pet to switch it: enabled, conditional or disabled.':'Changes are saved on this device only.');
  Array.prototype.forEach.call(c.querySelectorAll('.plate'),function(p){ldDeco(p,on);});
  ldBars();
}
function ldRename(nm){
  if(!LDE||nm.querySelector('input'))return;
  var old=nm.textContent,i=document.createElement('input'),done=false;
  i.type='text';i.className='ldi';i.value=old;i.maxLength=14;i.setAttribute('aria-label',_t('Leader name'));
  nm.textContent='';nm.appendChild(i);i.focus();i.select();
  function fin(ok){
    if(done)return;done=true;var v=i.value.trim();nm.textContent=(ok&&v)?v:old;
    var x=nm.closest('.plate').querySelector('.ldx');if(x)x.setAttribute('aria-label',_t('Remove {name}',{name:nm.textContent}));
    ldSave();
  }
  i.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();fin(true);}else if(e.key==='Escape'){e.preventDefault();fin(false);}});
  i.addEventListener('blur',function(){fin(true);});
}
function ldReset(){
  var r=document.getElementById('ldr');
  if(!LDA){LDA=true;r.textContent=_t('Tap again to confirm');setTimeout(function(){LDA=false;r.textContent=_t('Reset to original');},4000);return;}
  LDA=false;r.textContent=_t('Reset to original');
  try{localStorage.removeItem('svs-ld3');localStorage.removeItem('svs-ld');}catch(e){}
  document.getElementById('ldc').innerHTML=LDO;ldMode(LDE);
}
function ldInit(h){
  LDRAW=h;LDO=ldTr(h.replace(/<i>\*<\/i>/g,'').replace(' * Conditional.','').replace('<b>Kay and Lincoln:</b> can be','Can be').replace(/class="pet (on|cond)"/g,'class="pet off"'));
  try{localStorage.removeItem('svs-ld');}catch(e){}
  lvEl.innerHTML='<div class="ldbar"><button type="button" class="adx" id="lde">'+_t('Edit leaders')+'</button><button type="button" class="adx" id="ldr" hidden>'+_t('Reset to original')+'</button><span class="ldh" id="ldh"></span></div><div id="ldc">'+LDO+'</div>';
  ldApply();ldMode(false);
  document.getElementById('lde').onclick=function(){ldMode(!LDE);};
  document.getElementById('ldr').onclick=ldReset;
}
lvEl.addEventListener('click',function(e){
  if(!LDE)return;
  var x=e.target.closest('.ldx');
  if(x&&x.closest('#ldc')){x.closest('.plate').remove();ldBars();ldSave();return;}
  var p=e.target.closest('.pet');if(!p||!p.closest('#ldc'))return;
  p.className='pet '+LDN[pcls(p)];ldLbl(p,Array.prototype.indexOf.call(p.parentNode.children,p));ldSave();
});
lvEl.addEventListener('keydown',function(e){if(LDE&&(e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('pet')){e.preventDefault();e.target.click();}});
lvEl.addEventListener('dblclick',function(e){var n=e.target.closest('.nm');if(LDE&&n&&n.closest('#ldc'))ldRename(n);});
lvEl.addEventListener('pointerdown',function(e){
  if(!LDE||e.target.closest('.pet,input,button'))return;
  var p=e.target.closest('.plate');if(!p||!p.closest('#ldc'))return;
  var a=document.activeElement;if(a&&a.classList&&a.classList.contains('ldi'))a.blur();
  ldDrag=p;ldDn={x:e.clientX,y:e.clientY,nm:e.target.closest('.nm')};p.classList.add('ldd');
  try{p.setPointerCapture(e.pointerId);}catch(x){}
  e.preventDefault();
});
lvEl.addEventListener('pointermove',function(e){
  if(!ldDrag)return;
  var el=document.elementFromPoint(e.clientX,e.clientY),t=el&&el.closest('.plate');
  if(!t||t===ldDrag||t.parentNode!==ldDrag.parentNode)return;
  var k=Array.prototype.slice.call(ldDrag.parentNode.children);
  if(k.indexOf(t)>k.indexOf(ldDrag))t.after(ldDrag);else t.before(ldDrag);
});
function ldEnd(e){
  if(!ldDrag)return;
  var d=ldDn,nm=d&&d.nm;
  ldDrag.classList.remove('ldd');ldDrag=null;ldSave();
  if(d&&nm&&Math.abs(e.clientX-d.x)<6&&Math.abs(e.clientY-d.y)<6){
    var n=Date.now();
    if(ldTap&&ldTap.nm===nm&&n-ldTap.t<350){ldTap=null;ldRename(nm);}else{ldTap={nm:nm,t:n};}
  }
}
lvEl.addEventListener('pointerup',ldEnd);lvEl.addEventListener('pointercancel',ldEnd);
function b64(x){var r=atob(x),u=new Uint8Array(r.length);for(var i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u;}
/* bloqueio: Leaders só para leader/admin (login com Discord);
   My rally: qualquer pessoa logada OU passcode; Full guide: member/leader/admin OU passcode (para quem não tem Discord) */
var LKC=false,LKL=false,LKR=null,LKA='',LKP=false,LKT=['leaders','my','guide'],LKN={leaders:'Leaders',my:'My rally',guide:'Full guide'};
var LKM={member:1,leader:1,admin:1};
function lkOk(id){return id==='leaders'?LKL:id==='guide'?(LKC||!!LKM[LKR]):(LKC||LKR!==null);}
function lkMsg(id){
  var d=document.getElementById('lkd'),b=document.getElementById('lkdc'),f=document.getElementById('lkf'),m;
  if(id==='guide'&&LKR==='pending')m='Checking your access…';
  else if(id==='guide'&&LKR)m='This section is for members of the State #1343 Discord server. Join the server, then log out and log in again, or enter the passcode.';
  else if(id==='guide')m='This section is for members of the State #1343 Discord server. Log in with Discord or enter the passcode.';
  else if(id!=='leaders')m='Log in with Discord to see this section, or enter the passcode.';
  else if(LKP||LKR==='pending')m='Checking your access…';
  else if(LKR==='leader'||LKR==='admin')m='Your access could not be confirmed. Log out and log in again.';
  else if(LKR)m='Only leaders can see this section. Your Discord account does not have the Leadership role.';
  else m='Only leaders can see this section. Log in with Discord if you have the Leadership role in the State #1343 server.';
  d.textContent=_t(m);
  f.hidden=id==='leaders';
  b.hidden=!!LKR||!window.SB_AUTH;b.querySelector('span').textContent=_t('Log in with Discord');
  var j=document.getElementById('lkj');j.hidden=!(id==='guide'&&LKR&&LKR!=='pending');j.querySelector('span').textContent=_t('Join the Discord server');}
function lkPlace(id){
  var lk=document.getElementById('lk'),h=document.getElementById('lkh');
  if(!LKN[id]||lkOk(id))return;
  document.getElementById(id).insertBefore(lk,document.getElementById(id).firstChild);lk.hidden=false;h.textContent=_t(LKN[id]);lkMsg(id);
}
function lkApply(){
  var h=document.documentElement,cur=null;
  LKT.forEach(function(o){var ok=lkOk(o);h.classList.toggle('unl-'+o,ok);document.getElementById('t-'+o).classList.toggle('unl',ok);if(!document.getElementById(o).hidden)cur=o;});
  if(cur&&!lkOk(cur))lkPlace(cur);else document.getElementById('lk').hidden=true;}
function lkLockLeaders(){LKL=false;LDRAW='';var v=document.getElementById('lv');v.innerHTML='';v.hidden=true;}
/* chamado pelo auth.js: null = deslogado; 'pending' = logado, papel carregando; senão o papel */
window.lkAuth=function(role){
  role=role||null;if(role===LKR)return;LKR=role;
  var lead=role==='leader'||role==='admin';
  if(!lead&&role!=='pending'&&LKL)lkLockLeaders();
  if(!role)LKA='';
  tlLock();
  if(lead&&!LKL&&LKA!==role&&window.SB_AUTH&&window.crypto&&crypto.subtle){LKA=role;LKP=true;
    SB_AUTH.client().then(function(c){return c.from('site_secrets').select('value').eq('key','leaders_passcode').maybeSingle();})
      .then(function(r){if(r&&r.data&&r.data.value)return lkDecrypt(r.data.value).then(function(t){
        ldInit(t);document.getElementById('lv').hidden=false;LKL=true;});})
      .catch(function(){}).then(function(){LKP=false;lkApply();});}
  lkApply();};
/* decifra o conteúdo dos líderes (a chave vem do Supabase, só para leader/admin; também serve para validar o passcode) */
function lkDecrypt(code){
  var d=b64(LCK),enc=new TextEncoder();
  return crypto.subtle.importKey('raw',enc.encode(code),'PBKDF2',false,['deriveKey']).then(function(k){
    return crypto.subtle.deriveKey({name:'PBKDF2',salt:d.slice(0,16),iterations:200000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['decrypt']);
  }).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(16,28)},k,d.slice(28));
  }).then(function(buf){return new TextDecoder().decode(buf);});
}
/* passcode: libera só My rally e Full guide */
function lkCode(code){return lkDecrypt(code).then(function(){LKC=true;lkApply();try{sessionStorage.setItem('svs-lk',code);}catch(e){}});}
document.getElementById('lkf').onsubmit=function(e){
  e.preventDefault();var m=document.getElementById('lkm'),i=document.getElementById('lkp');m.textContent='';LKMK='';
  if(!window.crypto||!crypto.subtle){LKMK='Your browser cannot unlock this section. Try another browser.';m.textContent=_t(LKMK);return;}
  lkCode(i.value).then(function(){i.value='';},function(){LKMK='Wrong passcode. Check it and try again.';m.textContent=_t(LKMK);i.value='';i.focus();});
};
document.getElementById('lkdc').onclick=function(){if(window.SB_AUTH)SB_AUTH.login();};
try{var sc=sessionStorage.getItem('svs-lk');if(sc&&window.crypto&&crypto.subtle)lkCode(sc).catch(function(){sessionStorage.removeItem('svs-lk');});}catch(e){}
var LSX={get:function(k){try{return localStorage.getItem(k);}catch(e){return null;}},set:function(k,v){try{localStorage.setItem(k,v);}catch(e){}}};
/* Checklist pré-batalha: itens por grupo; o estado fica salvo por id (svs-ck2), então reordenar não bagunça */
var CKG=[['PREPARATION PHASE',[['a','Do your daily Preparation tasks to score points'],['b','Save speedups and healing items for the battle'],['c','Train enough troops to match the troop ratio'],['h','Read the latest announcements and join our Discord']]],
         ['Battle day',[['d','Heal all your wounded troops'],['e','Set your heroes and gear for your role'],['f','Check your rally role in My rally or the Full guide'],['g','Be online and in Discord when the battle starts']]]],ckd=[];
try{ckd=JSON.parse(LSX.get('svs-ck2')||'[]');if(!Array.isArray(ckd))ckd=[];}catch(e){ckd=[];}
function ckSave(){LSX.set('svs-ck2',JSON.stringify(ckd));}
function renderChk(){
  var el=document.getElementById('chk'),tot=0,done=0;el.innerHTML='';
  CKG.forEach(function(g){
    var s=document.createElement('section');s.className='ckg';
    var h=document.createElement('h3');h.textContent=_t(g[0]);s.appendChild(h);
    var l=document.createElement('div');l.className='cards ckl';
    g[1].forEach(function(it){tot++;var on=ckd.indexOf(it[0])>-1;if(on)done++;
      var b=document.createElement('button');b.type='button';b.className='ck';b.setAttribute('aria-pressed',String(on));
      b.innerHTML='<span class="bx" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><span>'+_t(it[1])+'</span>';
      b.onclick=function(){var j=ckd.indexOf(it[0]);if(j>-1)ckd.splice(j,1);else ckd.push(it[0]);ckSave();renderChk();};
      l.appendChild(b);});
    s.appendChild(l);el.appendChild(s);});
  var c=document.getElementById('ckc'),all=done===tot;
  c.textContent=all?_t('All set. Good luck!'):_t('{n} of {m} done',{n:done,m:tot});c.className='ckc'+(all?' ok':'');
  document.getElementById('ckb').style.width=(done/tot*100)+'%';
  var r=document.getElementById('ckr');r.hidden=!done;
}
document.getElementById('ckr').onclick=function(){ckd=[];ckSave();renderChk();};
// Set OPP to the opponent's name once it is announced.
var rtEnd=0;
function p2(n){return (n<10?'0':'')+n;}

/* ---- linha do tempo da semana do SvS (cada etapa é clicável e abre dicas) ----
   Horários relativos ao início da Batalha do Castelo (st): a = início, b = fim, em horas.
   Dicas: data/site-data.js → timelineTips (por id da etapa). */
var TLH=36e5,TLS=[
  {k:'opp', g:0,a:-156,b:-132,w:1,  c:'var(--ice)'},
  {k:'d1',  g:1,a:-132,b:-108,w:1,  c:'var(--wo)'},
  {k:'d2',  g:1,a:-108,b:-84, w:1,  c:'var(--wo)'},
  {k:'d3',  g:1,a:-84, b:-60, w:1,  c:'var(--wo)'},
  {k:'d4',  g:1,a:-60, b:-36, w:1,  c:'var(--wo)'},
  {k:'d5',  g:1,a:-36, b:-2,  w:1.4,c:'var(--wo)'},      // último dia da preparação: sex 00:00 → sáb 10:00 UTC (34 h); a Invasão começa logo em seguida
  {k:'inv1',g:2,a:-2,  b:0,   w:.8, c:'var(--gold)'},    // Invasão 10:00–12:00 UTC
  {k:'cb',  g:2,a:0,   b:5,   w:1.1,c:'var(--ember)'},   // Batalha do Castelo 12:00–17:00 UTC
  {k:'inv2',g:2,a:5,   b:10,  w:1,  c:'var(--gold)'}],  // Invasão 17:00–22:00 UTC
  TLG=[{w:1},{w:5.5},{w:2.9}],TLSEL=null,TLST=0,TLSIG='',TLSTAT={};
function tlSeg(k){for(var i=0;i<TLS.length;i++)if(TLS[i].k===k)return TLS[i];return null;}
function tlLbl(s){if(s.k==='opp')return '<svg viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="16.5" text-anchor="middle" font-size="12" font-weight="800" font-family="Oswald,sans-serif" letter-spacing=".5" stroke="none">VS</text></svg>';
  if(s.k==='inv1'||s.k==='inv2')return _t('Invasion');if(s.k==='cb')return _t('Castle Battle');return _t('Day {n}',{n:s.k.slice(1)});}
function tlTitle(s){if(s.k==='opp')return _t('NEXT OPPONENT');if(s.g===1)return _t('Preparation')+' · '+_t('Day {n}',{n:s.k.slice(1)});return tlLbl(s);}
function tlState(s,t){var a=TLST+s.a*TLH,b=TLST+s.b*TLH;return t>=b?'Finished':(t>=a?'In progress':'Upcoming');}
function tlOk(){return LKR==='member'||LKR==='leader'||LKR==='admin';}
function tlHint(){return tlOk()?_t('Tap a step for tips'):_t('Tips are for State #1343 Discord members. Log in with Discord to see them.');}
function tlLock(){var el=document.getElementById('tls');if(!el)return;var ok=tlOk();
  if(!ok&&TLSEL)tlSel(null);
  Array.prototype.forEach.call(el.querySelectorAll('.tlk'),function(b){b.disabled=!ok;});
  var h=el.querySelector('.tlhint');if(h)h.textContent=tlHint();}
function tlBuild(){
  var el=document.getElementById('tls');if(!el)return;
  var hd=['',_t('Preparation'),_t('BATTLE PHASE')],h='<div class="tlgr" role="group" aria-label="'+_t('Battle week timeline')+'">';
  TLG.forEach(function(g,gi){
    h+='<div class="tlq" style="--w:'+g.w+'"><div class="tlh">'+(hd[gi]||'&nbsp;')+'</div><div class="tlr">';
    TLS.forEach(function(s){if(s.g!==gi)return;
      h+='<button type="button" class="tlk" data-s="'+s.k+'" style="--c:'+s.c+';flex-grow:'+s.w+'" aria-expanded="'+(TLSEL===s.k)+'" aria-controls="tlp"><i></i><span>'+tlLbl(s)+'</span></button>';});
    h+='</div></div>';});
  h+='</div><p class="tlhint">'+anEsc(tlHint())+'</p><div class="tlp" id="tlp" role="region" aria-live="polite" hidden></div>';
  el.innerHTML=h;TLSTAT={};tlLock();tlPanel();
  el.onclick=function(e){var b=e.target.closest('.tlk');if(b){tlSel(b.getAttribute('data-s'));return;}if(e.target.closest('.tlx'))tlSel(null);};}
function tlSel(k){if(k&&!tlOk())k=null;TLSEL=(k&&k!==TLSEL)?k:null;
  Array.prototype.forEach.call(document.querySelectorAll('.tlk'),function(b){b.setAttribute('aria-expanded',String(b.getAttribute('data-s')===TLSEL));});
  tlPanel();}
function tlFmt(x,z){return new Intl.DateTimeFormat(LLC[LNG],{timeZone:z,weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hour12:false}).format(x);}
function tlPanel(){
  var p=document.getElementById('tlp');if(!p)return;var s=TLSEL&&tlSeg(TLSEL);
  if(!s){p.hidden=true;p.innerHTML='';TLSIG='';return;}
  var t=Date.now(),a=TLST+s.a*TLH,b=TLST+s.b*TLH,st=tlState(s,t),d=((window.SITE_DATA||{}).timelineTips||{})[s.k]||{},z=TZ==='auto'?undefined:TZ,when='';
  try{when='<div>'+anEsc(tlFmt(a,'UTC')+' – '+tlFmt(b,'UTC'))+' UTC</div>'+(TZ==='UTC'?'':'<div>'+anEsc(_t('Your time: {a} – {b}',{a:tlFmt(a,z),b:tlFmt(b,z)}))+'</div>');}catch(e){}
  var tips=Array.isArray(d.tips)?d.tips:[];
  function grp(h,a,k){return Array.isArray(a)&&a.length?'<div class="tlh2 '+k+'">'+anEsc(_t(h))+'</div><ul class="tlu tlit">'+a.map(function(x){return '<li>'+anEsc(anTx(x))+'</li>';}).join('')+'</ul>':'';}
  p.style.setProperty('--c',s.c);
  p.innerHTML='<div class="tlt"><h3>'+anEsc(tlTitle(s).replace(/<[^>]*>/g,''))+'</h3><span class="nbs '+(st==='Finished'?'go':(st==='In progress'?'wip':''))+'">'+anEsc(_t(st))+'</span><button type="button" class="tlx" aria-label="'+anEsc(_t('Close'))+'">×</button></div>'+
    '<div class="tlw">'+when+'</div>'+(d.text?'<p class="tls1'+(s.g===1?' tlf':'')+'">'+anEsc(anTx(d.text))+'</p>':'')+
    grp('Best today',d.best,'b')+grp('Also OK',d.ok,'o')+(tips.length?'<ul class="tlu">'+tips.map(function(x){return '<li>'+anEsc(anTx(x))+'</li>';}).join('')+'</ul>':'');
  p.hidden=false;TLSIG=TLST+'|'+LNG+'|'+TZ+'|'+TLSEL+'|'+st;}
function tlTick(t,st){
  var el=document.getElementById('tls');if(!el)return;
  if(TLST!==st||el.getAttribute('data-l')!==LNG){TLST=st;el.setAttribute('data-l',LNG);tlBuild();}
  Array.prototype.forEach.call(el.querySelectorAll('.tlk'),function(b){
    var s=tlSeg(b.getAttribute('data-s')),a=st+s.a*TLH,e=st+s.b*TLH,f=Math.max(0,Math.min(1,(t-a)/(e-a))),k=t>=e?'done':(t>=a?'cur':'');
    b.firstChild.style.width=(f*100).toFixed(1)+'%';
    if(b.getAttribute('data-st')!==k){b.setAttribute('data-st',k);b.classList.toggle('done',k==='done');b.classList.toggle('cur',k==='cur');
      b.setAttribute('aria-label',tlTitle(s).replace(/<[^>]*>/g,'')+' – '+_t(tlState(s,t)));}});
  if(TLSEL){var sg=tlSeg(TLSEL),ns=TLST+'|'+LNG+'|'+TZ+'|'+TLSEL+'|'+tlState(sg,t);if(ns!==TLSIG)tlPanel();}
}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&TLSEL)tlSel(null);});
document.addEventListener('click',function(e){if(TLSEL&&e.target.isConnected&&!e.target.closest('#tls'))tlSel(null);});
function tick(){
  var now=new Date();
  var t=now.getTime(),st=ANCHOR+Math.max(0,Math.floor((t-ANCHOR)/CYC))*CYC;
  if(t>=st+DUR)st+=CYC;
  var live=t>=st&&t<st+DUR,s=Math.floor(((live?st+DUR:st)-t)/1000),dd=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60);
  document.getElementById('nb').textContent=dfm(st);
  var lf={hour:'2-digit',minute:'2-digit'};
  var tzv=TZ==='auto'?undefined:TZ;
  try{var df=new Intl.DateTimeFormat(LLC[LNG],{timeZone:tzv,weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hour12:false}),tf=new Intl.DateTimeFormat(LLC[LNG],{timeZone:tzv,hour:'2-digit',minute:'2-digit',hour12:false,timeZoneName:'short'});
  document.getElementById('loc').textContent=_t('Your time: {a} – {b}',{a:df.format(new Date(st)),b:tf.format(new Date(st+DUR))});}catch(e){document.getElementById('loc').textContent='';}
  var al=document.getElementById('nbal');
  if(live){al.style.display='block';al.className='nbal live';al.textContent=_t('Castle Battle is live now. Ends in {t}.',{t:(dd?dd+'d ':'')+p2(h)+':'+p2(m)+':'+p2(s%60)});}
  else if(s<3600){al.style.display='block';al.className='nbal';al.textContent=_t('Castle Battle starts in {n} min. Check your rally slot and get your marches ready.',{n:Math.ceil(s/60)});}
  else al.style.display='none';
  document.getElementById('cdl').textContent=_t(live?'BATTLE LIVE · ENDS IN':'STARTS IN');
  document.getElementById('cd').textContent=(dd?dd+'d ':'')+p2(h)+':'+p2(m)+':'+p2(s%60);
  document.getElementById('bar').style.width=(live?(t-st)/DUR*100:0)+'%';
  document.getElementById('bar').parentNode.style.display=live?'':'none';
  var od=st-6.5*864e5,pd=st-5.5*864e5,pe=st-2*36e5; // definição: domingo 00:00 UTC; preparação: segunda 00:00 até sábado 10:00 UTC (a Invasão começa logo depois)
  var cf=function(x){var q=Math.max(0,Math.floor(x/1000)),a=Math.floor(q/86400),b=Math.floor(q%86400/3600),c=Math.floor(q%3600/60);return (a?a+'d ':'')+p2(b)+':'+p2(c)+':'+p2(q%60);};
  var E=function(i,v){document.getElementById(i).textContent=v;};
  var dsx=dfm;
  E('opp',OPP||_t('TBD'));E('od',dsx(od));
  E('odl',_t(OPP?'STATUS':(t<od?'DEFINED IN':'DEFINITION DAY')));E('odc',OPP?_t('Confirmed'):(t<od?cf(od-t):_t('Reached')));
  E('pd',dsx(pd));
  var NB=function(id,v,c){var e=document.getElementById(id);if(e.textContent!==v)e.textContent=v;var k='nbs'+(c?' '+c:'');if(e.className!==k)e.className=k;};
  NB('odst',_t(OPP?'Confirmed':(t<od?'Upcoming':'In progress')),OPP?'go':(t<od?'':'wip'));
  NB('pdst',_t(t<pd?'Upcoming':(t>=pe?'Finished':'In progress')),t<pd?'':(t>=pe?'go':'wip'));
  NB('cdst',_t(live?'In progress':'Upcoming'),live?'hot':'');
  document.getElementById('nbcb').classList.toggle('live',live);
  var pst=st-CYC,tls=(t<pst+10*36e5)?pst:st; // após o fim da Batalha do Castelo, a linha do tempo ainda mostra a Invasão final
  tlTick(t,tls);
  var svs=t>=pd&&t<st+DUR,tl=document.getElementById('t-clock-l'),tx=svs?'1343 VS '+(OPP||_t('TBD')):_t('Next battle');if(tl&&tl.textContent!==tx)tl.textContent=tx;
  var tc=document.getElementById('t-clock');if(tc&&tc.classList.contains('live')!==live){tc.classList.toggle('live',live);tc.firstChild.innerHTML=live?'<path d="M4 4l11 11M12.5 17.5l5-5M15 15l4 4M20 4L9 15M11.5 17.5l-5-5M9 15l-4 4"/>':'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>';} // SvS em andamento (da preparação ao fim da batalha): o botão mostra o adversário
  E('pdl',_t(t<pd?'STARTS IN':(t>=pe?'PHASE':'IN PROGRESS · ENDS IN')));E('pdc',t<pd?cf(pd-t):(t>=pe?_t('Completed'):cf(pe-t)));
  var r=Math.max(0,Math.ceil((rtEnd-now)/1000));
  document.getElementById('rt').textContent=p2(Math.floor(r/60))+':'+p2(r%60);
}
Array.prototype.forEach.call(document.querySelectorAll('[data-m]'),function(b){b.onclick=function(){var m=+b.getAttribute('data-m');rtEnd=m?Date.now()+m*60000:0;tick();};});
var TZ='auto',TZL=[['auto','My device time'],['UTC','UTC'],['America/Sao_Paulo','Brasilia (BRT)'],['America/New_York','New York'],['America/Chicago','Chicago'],['America/Los_Angeles','Los Angeles'],['Europe/London','London'],['Europe/Paris','Paris / Berlin'],['Europe/Warsaw','Warsaw'],['Europe/Istanbul','Istanbul'],['Asia/Seoul','Seoul'],['Asia/Tokyo','Tokyo'],['Australia/Sydney','Sydney']];
try{var tz0=localStorage.getItem('svs-tz');if(tz0&&TZL.some(function(z){return z[0]===tz0;}))TZ=tz0;}catch(e){}
function buildTz(){var sel=document.getElementById('tz');if(!sel)return;sel.innerHTML=TZL.map(function(z){return '<option value="'+z[0]+'"'+(z[0]===TZ?' selected':'')+'>'+_t(z[1])+'</option>';}).join('');}
function tzBind(){buildTz();var sel=document.getElementById('tz');if(!sel)return;sel.onchange=function(){TZ=this.value;if(!document.getElementById('spp').hidden)renderSp();try{localStorage.setItem('svs-tz',TZ);}catch(e){}tick();renderAgenda();agPos();var n=document.getElementById('tz');if(n)n.focus();};}
setInterval(function(){tick();if(window.agBadge)agBadge();if(window.agCd)agCd();if(window.spBadge)spBadge();if(window.anBadge)anBadge();},1000);
var tabs=['clock','history','my','guide','leaders','rally'];
tabs.forEach(function(id){document.getElementById('t-'+id).onclick=function(){
  tabs.forEach(function(o){var on=o===id;document.getElementById('t-'+o).setAttribute('aria-selected',String(on));document.getElementById(o).hidden=!on;});lkPlace(id);};});
var ALD={
WLF:['Wolfden','A wolf is never strong alone, but the pack is unstoppable. WLF stands for loyalty, courage and having each other’s back. Whether you joined yesterday or have been here from the start, your howl matters. Stand tall, stay together, and keep the pack growing.'],
ESO:['European Soldiers','Quick, clever and always one step ahead, the Red Rabbit never stops moving forward. ESO brings energy and heart to State #1343. Every member adds speed and spark to the team, so keep hopping, keep learning, and keep celebrating every win together.'],
GRU:['Minions','Great teams are built on good humor and great teamwork. GRU members show up, help each other, and turn every challenge into an adventure. No role is too small here. Together, you make the whole alliance shine.'],
KOR:['Republic of Korea','Respect, discipline and teamwork are the heart of KOR. This alliance moves as one, honors every member’s effort, and grows stronger every day. Keep that spirit high and let it carry you through every battle.'],
BAT:['Bonkers after Ten','When the blizzard hits and the night gets long, the Bats are just getting started. BAT is bold, watchful and fearless. Every member is a wing of the same flight, so trust each other, stay sharp, and soar together.'],
P4F:['Play For Fun','Pride, friendship and a fighting spirit define P4F. Wherever you are in the world, this alliance is a place to belong. Cheer each other on, share what you learn, and keep the white-and-red flag flying high.'],
BUR:['Burros (Donkeys)','Strong, steady and stubbornly loyal, the Burros never give up. BUR proves that persistence wins the day. Every step forward counts, every member carries the team, and together this alliance goes far.'],
X43:['State Alliance','X43 is the heart of State #1343. As our state alliance, it brings every member together, from the first rally to the last. Stand proud and lead by example.']};
// Add each alliance’s Discord invite link here (for example 'https://discord.gg/...'). Empty means “coming soon”.
var DC=SDC;
var DI='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 14c8-5 32-5 40 0 4 8 6 18 5 28-5 4-10 6-14 7l-3-5c-4 1-8 1-12 0l-3 5c-4-1-9-3-14-7-1-10 1-20 5-28z" fill="currentColor"/><circle cx="24" cy="32" r="5" fill="var(--eye,#5865F2)"/><circle cx="40" cy="32" r="5" fill="var(--eye,#5865F2)"/></svg>';
var HI=SHI;
var HCR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/></svg>',HSH='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg>';
var HLO='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/></svg>',HT={c:['w','Conquered',HCR,'var(--gold)'],r:['r','Repelled',HSH,'var(--ice)'],l:['l','Castle lost',HLO,'var(--no)']};
var MI={Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11};
function hMo(r){if(LNG==='en')return r[1];try{return new Intl.DateTimeFormat(LLC[LNG],{month:'short',timeZone:'UTC'}).format(Date.UTC(2026,MI[r[1]],1));}catch(e){return r[1];}}
function hMd(r){if(LNG==='en')return r[1]+' '+r[2];try{return new Intl.DateTimeFormat(LLC[LNG],{month:'short',day:'numeric',timeZone:'UTC'}).format(Date.UTC(2026,MI[r[1]],+r[2]));}catch(e){return r[1]+' '+r[2];}}
function renderHist(){
  var w=HI.filter(function(r){return r[3]==='c';}).length,rp=HI.filter(function(r){return r[3]==='r';}).length,lo=HI.length-w-rp;
  var h='<div class="hst"><div style="--c:var(--gold)"><b>'+w+'</b><span>'+_t('Conquered')+'</span></div><div style="--c:var(--ice)"><b>'+rp+'</b><span>'+_t('Repelled')+'</span></div><div style="--c:var(--no)"><b>'+lo+'</b><span>'+_t('Castle lost')+'</span></div><div style="--c:var(--line)"><b>'+HI.length+'</b><span>'+_t('Castle Battles in 2026')+'</span></div></div>';
  var n=HI.length,pw=w+rp,pc=function(x){return (Math.round(x/n*1000)/10).toFixed(1)+'%';};
  h+='<div class="lab">'+_t('WIN RATE, 2026')+'</div><div class="wrg"><div class="wr" style="--c:var(--gold)"><div class="wk">'+_t('Preparation')+'</div><b>'+pc(pw)+'</b><div class="wb"><i style="width:'+(pw/n*100)+'%"></i></div><span>'+_t('{w} won of {n}',{w:pw,n:n})+'</span></div><div class="wr" style="--c:var(--ember)"><div class="wk">Castle Battle</div><b>'+pc(w)+'</b><div class="wb"><i style="width:'+(w/n*100)+'%"></i></div><span>'+_t('{w} won of {n}',{w:w,n:n})+'</span></div></div><p class="note" style="margin:0 0 14px">'+_t('Preparation wins: Conquered and Repelled. Castle Battle wins: Conquered only. Castle lost counts as a loss in both.')+'</p>';
  h+='<div class="lab">'+_t('RESULT OF EACH BATTLE, BY MONTH')+'</div><div class="hm">'+HI.map(function(r){var t=HT[r[3]];return '<div class="hmc '+t[0]+'" role="img" aria-label="'+hMd(r)+': '+r[0]+', '+_t(t[1])+'"><b>'+hMd(r)+'</b>'+t[2]+'<span>'+r[0]+'</span></div>';}).join('')+'</div>';
  h+='<p class="hl">'+_t('<b>Conquered:</b> we won the preparation and the Castle Battle. <b>Repelled:</b> we won the preparation and lost the Castle Battle. <b>Castle lost:</b> we were defending and the castle was lost.')+'</p>';
  h+='<div class="hgrid">'+HI.map(function(r){var t=HT[r[3]],c=t[3];
    return '<article class="he" style="--c:'+c+'"><div class="dt"><b>'+hMo(r)+'</b><span>'+_t('{d}, 2026',{d:r[2]})+'</span></div><div><div class="sn">'+r[0]+'</div><div class="rs">'+t[2]+_t(t[1])+'</div></div></article>';}).join('')+'</div>';
  document.getElementById('hs').innerHTML=h;
}
function closeAl(){document.getElementById('ald').hidden=true;Array.prototype.forEach.call(document.querySelectorAll('.alc[role=button]'),function(t){t.setAttribute('aria-pressed','false');});}
var SCH=SSCH;
var SC={bt:'#F2A33A',fb:'#F0583E',cc:'#3FB6E8',cj:'#A66CFF'};
var SI={bt:'<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="15.5" rx="4.6" ry="3.8"/><circle cx="5.8" cy="10.4" r="1.9"/><circle cx="9.4" cy="6.4" r="1.9"/><circle cx="14.6" cy="6.4" r="1.9"/><circle cx="18.2" cy="10.4" r="1.9"/></svg>',
fb:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="7.5" width="14" height="6" rx="2.2" transform="rotate(-20 9.5 10.5)"/><path d="M14.2 4.6l2.8 5.6"/><circle cx="11.5" cy="17" r="3.8"/><circle cx="11.5" cy="17" r=".6"/><circle cx="20.6" cy="5.2" r="1.2"/></svg>',
cc:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 20 8 8.5l3 5 2.2-3.5L21.5 20z"/><path d="M8 8.5 9.6 5M14.5 4l-1 2.5"/></svg>'};
function schHtml(tag){
  var d=SCH[tag];
  if(!d)return '<p class="note">'+_t('Event times coming soon')+'</p>';
  var ev=[['bt','Bear Trap',0],['fb','Foundry Battle',1],['cc','Canyon Clash',1],['cj','Crazy Joe',0]];
  var rows=ev.map(function(e){
    var it=d[e[0]];if(!it)return '';
    return '<div class="se" style="--ec:'+SC[e[0]]+'">'+SI[e[0]]+'<div class="sn2">'+e[1]+'</div><div class="tm">'+it.map(function(x){return '<span>'+(x[0]?'<small>'+_t(x[0])+'</small>':'')+x[1]+'</span>';}).join('')+'</div>'+(d[e[0]+'n']?'<div class="nt">'+_t(d[e[0]+'n'])+'</div>':'')+'<button type="button" class="ecal" data-cal="alliance|'+tag+'|'+e[0]+'">'+CPL+_t('Add to calendar')+'</button>'+'</div>';});
  return '<div class="sch"><h4>'+_t('Event times (UTC)')+'</h4>'+rows[0]+'<div class="se2">'+rows[1]+rows[2]+'</div>'+rows[3]+'</div>';
}
var AGO=['WLF','ESO','GRU','KOR','BAT','P4F','BUR','X43'],AGC={WLF:'#7C93B8',ESO:'#FF4B3A',GRU:'#F5C400',KOR:'#2F6FDE',BAT:'#8B5CF6',P4F:'#DC143C',BUR:'#B07D4F',X43:'#E0A82E'};
var EVO=['bt','fb','cj','cc'],AGT='bt';
SI.cj='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a7 7 0 0 0-7 7c0 2.4 1.2 4.3 3 5.5V19a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-3.5c1.8-1.2 3-3.1 3-5.5a7 7 0 0 0-7-7z"/><circle cx="9" cy="10.5" r="1.4"/><circle cx="15" cy="10.5" r="1.4"/><path d="M10.5 20v-2M13.5 20v-2"/></svg>';
var LKI='<svg class="lki" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
function evDay(t,d){return evRound(t,d)>0;}
function evRound(t,d){var e=EVT[t];if(e.a===null)return 0;var k=Math.round((d-e.a)/864e5);for(var i=0;i<e.o.length;i++)if((((k-e.o[i])%e.n)+e.n)%e.n===0)return i+1;return 0;}
function evOn(t){return !EVT[t].lock&&EVT[t].a!==null;}
function evNote(t,full){
  var e=EVT[t],p=full?'State #1343 · ':'',v={e:e.name,n:e.n};
  var two=e.o.length===2?' '+_t('Two rounds, {n} days apart.',{n:e.o[1]-e.o[0]}):'';
  if(t==='bt'&&e.n===2)return _t(p+'Bear Trap happens every two days (UTC).');
  return _t(p+(e.n===14?'{e} happens every two weeks (UTC).':(e.n===28?'{e} happens every four weeks (UTC).':'{e} happens every {n} days (UTC).')),v)+two;
}
function agNext(t){t=t||'bt';var e=EVT[t],n=new Date(),d=Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()),k=0;while(!evDay(t,d)&&k<=e.n){d+=864e5;k++;}return {t:d,today:k===0,r:evRound(t,d)};}
function agLoc(day,hm){
  if(TZ==='UTC')return '';
  var p=hm.split(':'),at=day+(+p[0])*36e5+(+p[1])*6e4,tzv=TZ==='auto'?undefined:TZ;
  try{var f=new Intl.DateTimeFormat('en-GB',{timeZone:tzv,hour:'2-digit',minute:'2-digit',hour12:false,day:'numeric'}).formatToParts(new Date(at)),o={};f.forEach(function(x){o[x.type]=x.value;});
    var lt=o.hour.replace('24','00')+':'+o.minute,dd=(+o.day)-new Date(at).getUTCDate();
    if(dd>1)dd=-1;else if(dd<-1)dd=1;
    return _t('Your time: {t}',{t:lt+(dd>0?' (+1)':(dd<0?' (−1)':''))});}catch(e){return '';}
}
function agTimes(t){var ts={};AGO.forEach(function(a){var d=SCH[a];if(d&&d[t])d[t].forEach(function(x){ts[x[1]]=1;});});return ts;}
function agOccs(t){
  var n=Date.now(),d0=new Date(n),base=Date.UTC(d0.getUTCFullYear(),d0.getUTCMonth(),d0.getUTCDate()),ts=agTimes(t),o={},e=EVT[t];
  for(var k=-1;k<=e.n+1;k++){var day=base+k*864e5;if(!evDay(t,day))continue;
    Object.keys(ts).forEach(function(tm){if(o[tm])return;var p=tm.split(':'),at=day+(+p[0])*36e5+(+p[1])*6e4;if(at-n>-18e5)o[tm]={at:at,live:at<=n};});}
  return o;
}
function agSlot(t){
  var o=agOccs(t),best=null;
  Object.keys(o).forEach(function(tm){var x=o[tm];if(!best||(x.live&&!best.live)||(x.live===best.live&&x.at<best.at))best={t:tm,at:x.at,live:x.live};});
  return best;
}
function agHotN(t){var o=agOccs(t),n=Date.now(),c=0;Object.keys(o).forEach(function(tm){if(o[tm].at-n<36e5)c++;});return c;}
function agCdTxt(s){
  if(!s)return '';var df=s.at-Date.now();
  if(s.live)return _t('Happening now');
  if(df<36e5)return _t('Next · starts in {n} min',{n:Math.max(1,Math.ceil(df/6e4))});
  var m=Math.round(df/6e4),d=Math.floor(m/1440),h=Math.floor(m%1440/60),mm=m%60;
  return _t('Next · in {t}',{t:(d?d+'d ':'')+(d||h?h+'h ':'')+(d?'':mm+'m')});
}
function agCd(){
  var p=document.getElementById('agp');if(!p||p.hidden)return;
  var t=AGT,s=agSlot(t),r=p.querySelector('.agr.agnx');if(!s&&!r)return;
  if(!s||!r||r.getAttribute('data-t')!==s.t||r.classList.contains('live')!==s.live){renderAgenda();return;}
  var oc=agOccs(t),n=Date.now();
  Array.prototype.forEach.call(p.querySelectorAll('.agr'),function(x){var o=oc[x.getAttribute('data-t')],h=!!o&&o.at-n<36e5;if(x.classList.contains('hot')!==h)x.classList.toggle('hot',h);});
  var c=r.querySelector('.agnb');var x=agCdTxt(s);if(c.textContent!==x)c.textContent=x;
}
/* ---- unified events menu: Alliance | Special ---- */
var EVN={ag:0,sp:0};
function evSpOn(){var s=document.getElementById('spb');return !!(s&&!s.hidden);}
function evSeg(cur){
  var sp=evSpOn();
  function bt(k,lb){var on=k===cur,dis=k==='sp'&&!sp;
    return '<button type="button" role="tab" class="evsg evsg-'+k+'" data-ev="'+k+'" aria-selected="'+on+'" tabindex="'+(on?0:-1)+'"'+(dis?' aria-disabled="true" title="'+_t('No upcoming events')+'"':'')+'><span>'+_t(lb)+'</span></button>';}
  return '<div class="evseg" role="tablist" aria-label="'+_t('Event schedule')+'">'+bt('ag','Alliance')+bt('sp','Special')+'</div>';
}
function evSegBdg(){Array.prototype.forEach.call(document.querySelectorAll('.evsg'),function(b){var k=b.getAttribute('data-ev'),n=EVN[k]||0;agBdg(b,n,k==='sp'?'bsp':'');
  var l=_t(k==='sp'?'Special':'Alliance')+(n?' – '+_t('Starting soon or in progress: {n}',{n:n}):'');if(n){if(b.getAttribute('aria-label')!==l)b.setAttribute('aria-label',l);}else b.removeAttribute('aria-label');});}
function evLabel(){var b=document.getElementById('agb');if(!b)return;var p=[];
  if(EVN.ag)p.push(_t('Alliance')+': '+EVN.ag);if(EVN.sp)p.push(_t('Special')+': '+EVN.sp);
  var l=_t('Event schedule')+(p.length?' – '+_t('Starting soon or in progress: {n}',{n:p.join(', ')}):'');
  if(b.getAttribute('aria-label')!==l)b.setAttribute('aria-label',l);if(b.title!==_t('Event schedule'))b.title=_t('Event schedule');
  var n=EVN.ag+EVN.sp,k=EVN.ag&&EVN.sp?'both':(EVN.sp?'sp':'ag'),x=b.querySelector('.bte');
  if(!n){if(x)x.remove();}else{if(!x){x=document.createElement('b');x.className='bdg bte';x.setAttribute('aria-hidden','true');b.appendChild(x);}
    var t=n>9?'9+':String(n);if(x.textContent!==t)x.textContent=t;if(x.getAttribute('data-k')!==k)x.setAttribute('data-k',k);}
  var hot=EVN.ag+EVN.sp>0;if(b.classList.contains('hot')!==hot)b.classList.toggle('hot',hot);}
function evAria(){var b=document.getElementById('agb');if(!b)return;var o=!document.getElementById('agp').hidden||!document.getElementById('spp').hidden;b.setAttribute('aria-expanded',String(o));}
function evShow(k,focusTab){
  if(k==='sp'&&evSpOn()){spToggle(true);}else{agToggle(true);k='ag';}
  if(focusTab){var p=document.getElementById(k==='sp'?'spp':'agp'),t=p.querySelector('.evsg[data-ev="'+k+'"]');if(t)t.focus();}
}
function evOpen(){
  var ag=document.getElementById('agp'),sp=document.getElementById('spp');
  if(!ag.hidden||!sp.hidden){agToggle(false);spToggle(false);evAria();return;}
  /* open on Special only when special events are happening and no alliance event is */
  var k=(EVN.sp>0&&EVN.ag===0&&evSpOn())?'sp':'ag';
  if(k==='sp')spToggle(true);else agToggle(true);
}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.evsg');if(!b)return;e.stopPropagation();
  if(b.getAttribute('aria-disabled')==='true'||b.getAttribute('aria-selected')==='true')return;evShow(b.getAttribute('data-ev'),true);},true);
document.addEventListener('keydown',function(e){var b=e.target.closest&&e.target.closest('.evsg');if(!b)return;
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight'&&e.key!=='Home'&&e.key!=='End')return;e.preventDefault();
  var k=b.getAttribute('data-ev'),o=k==='ag'?'sp':'ag';if(e.key==='Home')o='ag';if(e.key==='End')o='sp';if(o===k)return;
  if(o==='sp'&&!evSpOn())return;evShow(o,true);});
function renderAgenda(){
  var el=document.getElementById('agp'),t=AGT,e=EVT[t],nx=agNext(t),by={};
  AGO.forEach(function(a){var d=SCH[a];if(d&&d[t])d[t].forEach(function(x){(by[x[1]]=by[x[1]]||[]).push(a);});});
  var ts=Object.keys(by).sort(),miss=t==='bt'?AGO.filter(function(a){return !(SCH[a]&&SCH[a].bt);}):[];
  var h='<div class="agfix"><div class="agh"><h2>'+_t('Event schedule')+'</h2><button type="button" class="agx" id="agx" aria-label="'+_t('Close')+'">×</button></div>'+evSeg('ag')+'';
  h+='<div class="agtabs" role="tablist" aria-label="'+_t('Event types')+'">'+EVO.map(function(k){var q=EVT[k],on=k===t,lk=!evOn(k);
    return '<button type="button" role="tab" class="agtab" id="agt-'+k+'" data-et="'+k+'" aria-selected="'+on+'" aria-controls="agtp" tabindex="'+(on?0:-1)+'"'+(lk?' aria-disabled="true" title="'+_t('Coming soon')+'"':'')+' style="--c:'+q.c+'">'+SI[k]+'<span>'+q.tab+'</span>'+(lk?LKI:'')+'</button>';}).join('')+'</div>';
  setTimeout(agBadge,0);
  h+='<p class="agn">'+evNote(t,false)+'</p>';
  h+='<div class="ags">'+(nx.today?_t('Today is a {e} day.',{e:e.name}):_t('Next {e} day: {d}',{e:e.name,d:dfm(nx.t)}))+(e.o.length>1&&nx.r?' · '+_t('Round {n}',{n:nx.r}):'')+'</div>';
  h+='<div class="tzr"><label for="tz">'+_t('Show my time in')+'</label><select id="tz" data-dyn></select></div></div>';
  h+='<div id="agtp" role="tabpanel" aria-labelledby="agt-'+t+'">';
  var sl=agSlot(t),oc=agOccs(t),nw=Date.now();
  if(!ts.length)h+='<p class="agf">'+_t('Event times coming soon')+'</p>';
  h+=ts.map(function(tm){var nx1=sl&&sl.t===tm,day=nx1?new Date(sl.at).setUTCHours(0,0,0,0):nx.t,lc=agLoc(day,tm);
    return '<div class="agr'+(nx1?' agnx':'')+(oc[tm]&&oc[tm].at-nw<36e5?' hot':'')+(nx1&&sl.live?' live':'')+'" data-t="'+tm+'"><b class="agt">'+tm+'</b><div class="agch">'+by[tm].map(function(a){return '<span class="agc'+(a==='GRU'||a==='X43'?' lt':'')+'" style="--c:'+AGC[a]+'">'+a+'</span>';}).join('')+'</div>'+'<button type="button" class="ecal" data-cal="slot|'+tm+'|'+t+'" aria-label="'+_t('Add {t} UTC to calendar',{t:tm})+'" title="'+_t('Add to calendar')+'">'+CPL+'</button>'+(nx1?'<div class="agnb" aria-live="polite">'+agCdTxt(sl)+'</div>':'')+(lc?'<div class="agl">'+lc+'</div>':'')+'</div>';}).join('');
  if(miss.length)h+='<p class="agf">'+_t('Times coming soon: {list}',{list:miss.join(', ')})+'</p>';
  h+='</div>';
  el.innerHTML=h;tzBind();el.setAttribute('aria-label',_t('Event schedule'));
  document.getElementById('agx').onclick=function(){agToggle(false,true);};
}
function agTab(k,focus){
  if(!EVT[k]||!evOn(k))return;AGT=k;renderAgenda();agPos();
  if(focus){var b=document.getElementById('agt-'+k);if(b)b.focus();}
}
document.getElementById('agp').addEventListener('click',function(e){var b=e.target.closest('.agtab');if(b&&b.getAttribute('aria-disabled')!=='true')agTab(b.getAttribute('data-et'),true);});
document.getElementById('agp').addEventListener('keydown',function(e){
  var b=e.target.closest&&e.target.closest('.agtab');if(!b)return;
  var on=EVO.filter(evOn),i=on.indexOf(b.getAttribute('data-et')),d=e.key==='ArrowRight'?1:(e.key==='ArrowLeft'?-1:0);
  if(document.documentElement.dir==='rtl')d=-d;
  if(e.key==='Home'){i=0;d=0;}else if(e.key==='End'){i=on.length-1;d=0;}else if(!d)return;
  e.preventDefault();agTab(on[(i+d+on.length)%on.length],true);
});
function agPos(){
  var p=document.getElementById('agp'),b=document.getElementById('agb'),t=document.getElementById('top');
  if(p.hidden)return;
  var vw=document.documentElement.clientWidth,w=p.offsetWidth,br=b.getBoundingClientRect(),tl=t.getBoundingClientRect().left;
  var x=Math.min(Math.max(8,br.left),Math.max(8,vw-w-8));
  p.style.left=(x-tl)+'px';
}
window.addEventListener('resize',agPos);
function agToggle(on,focus){
  var p=document.getElementById('agp'),b=document.getElementById('agb');
  if(on){spToggle(false);if(window.hgToggle)hgToggle(false);if(window.anToggle)anToggle(false);renderAgenda();}
  p.hidden=!on;evAria();if(on)agPos();
  if(on)document.getElementById('agx').focus();else if(focus)b.focus();
}
document.getElementById('agb').onclick=function(){evOpen();};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!document.getElementById('agp').hidden)agToggle(false,true);});
document.addEventListener('click',function(e){var p=document.getElementById('agp');if(p.hidden)return;if(e.target.isConnected&&!e.target.closest('#agp')&&!e.target.closest('#agb')&&!e.target.closest('.evsg')&&!e.target.closest('a[download]'))agToggle(false);});
var CPL='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M12 12.5v5M9.5 15h5"/></svg>';
function icsEsc(x){return String(x).replace(/\\/g,'\\\\').replace(/;/g,'\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');}
function evNextO(t,i){var e=EVT[t],n=new Date(),d=Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()),k=0;
  while(k<=e.n+2){var q=Math.round((d-e.a)/864e5);if((((q-e.o[i])%e.n)+e.n)%e.n===0)return d;d+=864e5;k++;}return d;}
function icsDl(name,evs,t){
  var e=EVT[t],z=function(n){return (n<10?'0':'')+n;},st=new Date(),ds=st.getUTCFullYear()+z(st.getUTCMonth()+1)+z(st.getUTCDate())+'T'+z(st.getUTCHours())+z(st.getUTCMinutes())+z(st.getUTCSeconds())+'Z',multi=e.o.length>1;
  var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//State 1343//Event Agenda//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH'];
  evs.forEach(function(x){e.o.forEach(function(off,ri){
    var day=multi?evNextO(t,ri):agNext(t).t,p=x.t.split(':'),a=new Date(day+(+p[0])*36e5+(+p[1])*6e4),b=new Date(a.getTime()+18e5),f=function(q){return q.getUTCFullYear()+z(q.getUTCMonth()+1)+z(q.getUTCDate())+'T'+z(q.getUTCHours())+z(q.getUTCMinutes())+'00Z';};
    L.push('BEGIN:VEVENT','UID:'+t+'-'+x.k+'-'+x.t.replace(':','')+(multi?'-r'+(ri+1):'')+'@state1343.com','DTSTAMP:'+ds,'DTSTART:'+f(a),'DTEND:'+f(b),'RRULE:FREQ=DAILY;INTERVAL='+e.n,'SUMMARY:'+icsEsc(x.s+(multi?' – '+_t('Round {n}',{n:ri+1}):'')),'DESCRIPTION:'+icsEsc(x.d),
      'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsEsc(_t('{e} starts in 15 minutes.',{e:e.name})),'TRIGGER:-PT15M','END:VALARM','END:VEVENT');
  });});
  L.push('END:VCALENDAR');
  var blob=new Blob([L.join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}),u=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},4000);
}
function calEv(kind,key,t){
  var e=EVT[t],desc=evNote(t,true),evs=[],slug=e.name.toLowerCase().replace(/\s+/g,'-');
  if(kind==='alliance'){((SCH[key]||{})[t]||[]).forEach(function(x){evs.push({k:key,t:x[1],s:e.name+' – '+key,d:desc});});icsDl(slug+'-'+key+'.ics',evs,t);}
  else{var al=AGO.filter(function(a){return SCH[a]&&SCH[a][t]&&SCH[a][t].some(function(x){return x[1]===key;});});evs.push({k:'slot',t:key,s:e.name+' – '+al.join(', '),d:desc});icsDl(slug+'-'+key.replace(':','')+'-utc.ics',evs,t);}
}
document.addEventListener('click',function(e){var b=e.target.closest('[data-cal]');if(!b)return;var v=b.getAttribute('data-cal').split('|');calEv(v[0],v[1],v[2]||'bt');});
function agBdg(el,n,cls){
  var b=el.querySelector(cls?'.bdg.'+cls:'.bdg:not(.bsp):not(.anw)');
  if(!n){if(b)b.remove();return;}
  if(!b){b=document.createElement('b');b.className='bdg'+(cls?' '+cls:'');b.setAttribute('aria-hidden','true');el.appendChild(b);}
  var x=n>9?'9+':String(n);if(b.textContent!==x)b.textContent=x;
}
function agBadge(){
  var b=document.getElementById('agb');if(!b)return;
  var tot=0;
  EVO.forEach(function(t){var n=evOn(t)?agHotN(t):0;tot+=n;
    var tb=document.getElementById('agt-'+t);if(tb){agBdg(tb,n);var l=EVT[t].tab+(n?' – '+_t('Starting soon or in progress: {n}',{n:n}):'');if(tb.getAttribute('aria-label')!==l&&(n||tb.hasAttribute('aria-label')))tb.setAttribute('aria-label',l);if(!n)tb.removeAttribute('aria-label');}});
  EVN.ag=tot;evSegBdg();evLabel();
}
/* ---- special events ---- */
var SPSIG='';
function cbOccs(){
  var n=Date.now(),lim=n+75*864e5,o=[];
  function gen(a,cyc,dur,kind){for(var k=Math.max(0,Math.floor((n-dur-a)/cyc));a+k*cyc<=lim;k++){var st=a+k*cyc;if(st+dur>n)o.push({ty:'cb',name:'Castle Battle',kind:kind,s:st,e:st+dur,text:'',ph:[],dOnly:false,tr:false,al:dur+36e5,p:CBP[new Date(st).toISOString().slice(0,10)]||''});}}
  gen(ANCHOR,CYC,DUR,'svs');
  if(CBI)gen(CBI.a,CBI.n,CBI.dur,'in');
  o.sort(function(x,y){return x.s-y.s;});
  var sv=false;o.forEach(function(x){x.text=x.kind==='in'?'Players from State #1343 face each other in the Castle Battle.':(!sv&&OPP?'State #1343 fights {o} in the SvS Castle Battle.':'State #1343 fights another state in the SvS Castle Battle.');if(x.kind==='svs'){x.o=(!sv&&OPP)?OPP:'';sv=true;}});
  return o;
}
function spTabEv(t){var n=Date.now();if(t==='cb')return cbOccs().slice(0,3);return SPE.filter(function(e){return e.ty===t&&e.e>n;});}
function spTabOn(t){return spTabEv(t).length>0;}
function spList(){var n=Date.now(),w=SPW*864e5,r=SPE.filter(function(e){return e.e>n&&e.s-w<=n;});cbOccs().forEach(function(e){if(e.s-CBW*864e5<=n)r.push(e);});return r;}
function spSt(x,n){return n<x.s?'up':(n<x.e?'now':'done');}
function spHot(x,n){return !!x.al&&n>=x.e-x.al&&n<x.e;}
function spBlocks(t){
  var g=[];
  if(t==='cb'){var L=spTabEv('cb');if(L.length)g.push({ev:{name:'Castle Battle'},b:L.map(function(ev){return {s:ev.s,e:ev.e,al:ev.al,text:ev.text,o:ev.o,nm:ev.kind==='in'?'In-state battle':'Cross-state battle (SvS)',lbl:'',dOnly:false,pres:true,p:ev.p};})});return g;}
  spTabEv(t).forEach(function(ev){
    if(ev.ph.length)g.push({ev:ev,b:ev.ph.map(function(p,i){return {s:p.s,e:p.e,al:p.al,text:p.text,nm:p.name,lbl:_t('Phase {n}',{n:i+1}),dOnly:false};})});
    else g.push({ev:ev,b:[{s:ev.s,e:ev.e,al:ev.al,text:ev.text,nm:'',lbl:'',dOnly:ev.dOnly}]});
  });
  return g;
}
function spHotN(t){var n=Date.now(),c=0;spBlocks(t).forEach(function(g){g.b.forEach(function(x){if(spHot(x,n))c++;});});return c;}
function spSig(){var n=Date.now();return SPO.map(function(t){return t+(spTabOn(t)?'+':'-')+spBlocks(t).map(function(g){return g.b.map(function(x){return spSt(x,n)+(spHot(x,n)?'!':'');}).join('');}).join(',');}).join('|')+'#'+spList().length;}
function spF(ts,tz){try{return new Intl.DateTimeFormat(LLC[LNG],{timeZone:tz,weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(ts));}catch(e){return new Date(ts).toUTCString();}}
function spD(ms){var m=Math.max(1,Math.ceil(ms/6e4)),d=Math.floor(m/1440),h=Math.floor(m%1440/60),mm=m%60;return d?d+'d '+h+'h':(h?h+'h '+mm+'m':mm+'m');}
function spCdT(x,n){return n<x.s?_t('Starts in {t}',{t:spD(x.s-n)}):_t('Ends in {t}',{t:spD(x.e-n)});}
var SPL={up:'Upcoming',now:'In progress',done:'Finished'};
function spBlk(x,n,cd){
  var st=spSt(x,n),tz=TZ==='auto'?undefined:TZ,u=x.dOnly?dfm(x.s)+' – '+dfm(x.e-864e5):spF(x.s,'UTC')+' – '+spF(x.e,'UTC')+' UTC';
  var h='<div class="sph '+st+(spHot(x,n)?' hot':'')+'">';
  h+='<div class="sphh">'+(x.lbl?'<span class="spn">'+x.lbl+'</span>':'')+(x.nm?'<b class="spnm">'+_t(x.nm)+'</b>':'<span class="spnm"></span>')+'<span class="spb '+st+'">'+_t(SPL[st])+'</span></div>';
  if(x.text)h+='<p class="spd">'+_t(x.text,{o:x.o||''})+'</p>';
  h+='<div class="spts"><span>UTC</span><b>'+u+'</b><span>'+_t('Your time')+'</span><b>'+spF(x.s,tz)+' – '+spF(x.e,tz)+'</b>'+(x.pres?'<span>'+_t('Next president')+'</span><b>'+(x.p?'<span class="agc'+(x.p==='GRU'||x.p==='X43'?' lt':'')+'" style="--c:'+(AGC[x.p]||'#7C93B8')+'">'+x.p+'</span>':'<em class="tbd">'+_t('TBD')+'</em>')+'</b>':'')+'</div>';
  if(cd&&st!=='done')h+='<div class="spc '+st+'" data-s="'+x.s+'" data-e="'+x.e+'">'+spCdT(x,n)+'</div>';
  return h+'</div>';
}
function spDefault(){
  var n=Date.now(),best=null,bs=-1;
  SPO.forEach(function(t){if(!spTabOn(t))return;var sc=0,first=1e18;
    spBlocks(t).forEach(function(g){g.b.forEach(function(x){if(spHot(x,n))sc=Math.max(sc,3);else if(spSt(x,n)==='now')sc=Math.max(sc,2);if(spSt(x,n)!=='done')first=Math.min(first,x.s);});});
    var vis=t==='cb'?CBW:SPW;if(!sc&&first-vis*864e5<=n)sc=1;
    if(sc>bs||(sc===bs&&sc>0&&first<(best&&best.f))){bs=sc;best={t:t,f:first};}});
  if(!best)SPO.some(function(t){if(spTabOn(t)){best={t:t};return true;}});
  return best?best.t:SPO[0];
}
function spCur(){return SPA&&spTabOn(SPA)?SPA:spDefault();}
function renderSp(){
  var el=document.getElementById('spp'),n=Date.now(),t=spCur(),T=SPT[t];
  var h='<div class="agfix"><div class="agh"><h2>'+_t('Event schedule')+'</h2><button type="button" class="agx" id="spx" aria-label="'+_t('Close')+'">×</button></div>'+evSeg('sp')+'';
  h+='<div class="agtabs" role="tablist" aria-label="'+_t('Event types')+'">'+SPO.map(function(k){var q=SPT[k],on=k===t,en=spTabOn(k),ever=SPE.some(function(e){return e.ty===k;})||k==='cb';
    return '<button type="button" role="tab" class="agtab" id="spt-'+k+'" data-et="'+k+'" aria-selected="'+on+'" aria-controls="sptp" tabindex="'+(on?0:-1)+'"'+(en?' title="'+_t(q.name)+'"':' aria-disabled="true" title="'+_t(q.name)+' – '+_t(ever?'No upcoming events':'Coming soon')+'"')+' style="--c:'+q.c+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+q.i+'</svg><span'+(_t(q.tab).length>11?' class="lg"':'')+'>'+_t(q.tab)+'</span>'+(en?'':LKI)+'</button>';}).join('')+'</div>';
  h+='<p class="agn">'+_t('Change your time zone in the Alliance tab.')+'</p></div>';
  h+='<div id="sptp" role="tabpanel" aria-labelledby="spt-'+t+'">';
  spBlocks(t).forEach(function(g){
    h+='<section class="spe"><h3 class="spet">'+_t(g.ev.name)+'</h3>';
    var first=true;g.b.forEach(function(x){var cd=spSt(x,n)!=='done'&&first;if(cd)first=false;h+=spBlk(x,n,cd);});
    h+='</section>';
  });
  h+='</div>';
  el.innerHTML=h;el.setAttribute('aria-label',_t('Special events'));SPSIG=spSig();
  document.getElementById('spx').onclick=function(){spToggle(false,true);};
  setTimeout(spBadge,0);
}
function spTab(k,focus){if(!SPT[k]||!spTabOn(k))return;SPA=k;renderSp();spPos();if(focus){var b=document.getElementById('spt-'+k);if(b)b.focus();}}
document.getElementById('spp').addEventListener('click',function(e){var b=e.target.closest('.agtab');if(b&&b.getAttribute('aria-disabled')!=='true')spTab(b.getAttribute('data-et'),true);});
document.getElementById('spp').addEventListener('keydown',function(e){
  var b=e.target.closest&&e.target.closest('.agtab');if(!b)return;
  var on=SPO.filter(spTabOn),i=on.indexOf(b.getAttribute('data-et')),d=e.key==='ArrowRight'?1:(e.key==='ArrowLeft'?-1:0);
  if(document.documentElement.dir==='rtl')d=-d;
  if(e.key==='Home'){i=0;d=0;}else if(e.key==='End'){i=on.length-1;d=0;}else if(!d)return;
  e.preventDefault();spTab(on[(i+d+on.length)%on.length],true);
});
function spCd(){
  var p=document.getElementById('spp');if(!p||p.hidden)return;var n=Date.now();
  Array.prototype.forEach.call(p.querySelectorAll('.spc'),function(c){var x={s:+c.getAttribute('data-s'),e:+c.getAttribute('data-e')},t=spCdT(x,n);if(c.textContent!==t)c.textContent=t;});
}
function spPos(){
  var p=document.getElementById('spp'),b=document.getElementById('agb'),t=document.getElementById('top');
  if(p.hidden)return;
  var vw=document.documentElement.clientWidth,w=p.offsetWidth,br=b.getBoundingClientRect(),tl=t.getBoundingClientRect().left;
  p.style.left=(Math.min(Math.max(8,br.left),Math.max(8,vw-w-8))-tl)+'px';
}
window.addEventListener('resize',spPos);
function spToggle(on,focus){
  var p=document.getElementById('spp'),b=document.getElementById('spb');
  if(on&&b.hidden)return;
  if(on){agToggle(false);if(window.hgToggle)hgToggle(false);if(window.anToggle)anToggle(false);SPA=null;renderSp();}
  p.hidden=!on;evAria();if(on){spPos();var c=p.querySelector('#spx');if(c)c.focus();}else if(focus)document.getElementById('agb').focus();
}
function spBadge(){
  var b=document.getElementById('spb');if(!b)return;
  var has=spList().length>0,tot=0;
  if(b.hidden===has){b.hidden=!has;if(!has&&!document.getElementById('spp').hidden)spToggle(false);}
  SPO.forEach(function(t){var n=spHotN(t);tot+=n;
    var tb=document.getElementById('spt-'+t);if(tb){agBdg(tb,n);var l=_t(SPT[t].name)+(n?' – '+_t('Starting soon or in progress: {n}',{n:n}):'');if(n){if(tb.getAttribute('aria-label')!==l)tb.setAttribute('aria-label',l);}else tb.removeAttribute('aria-label');}});
  EVN.sp=has?tot:0;evSegBdg();evLabel();
  if(has&&!document.getElementById('spp').hidden&&spSig()!==SPSIG){renderSp();spPos();}
  spCd();
}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!document.getElementById('spp').hidden)spToggle(false,true);});
document.addEventListener('click',function(e){var p=document.getElementById('spp');if(p.hidden)return;if(e.target.isConnected&&!e.target.closest('#spp')&&!e.target.closest('#agb')&&!e.target.closest('.evsg'))spToggle(false);});
function showAl(tile,quiet){
  var tag=tile.querySelector('b').textContent,d=ALD[tag],box=document.getElementById('ald');
  if(!d)return;
  if(!box.hidden&&box.getAttribute('data-tag')===tag){closeAl();return;}
  Array.prototype.forEach.call(document.querySelectorAll('.alc[role=button]'),function(t){t.setAttribute('aria-pressed',String(t===tile));});
  box.style.setProperty('--ac',tile.style.getPropertyValue('--ac'));
  var link=DC[tag]?'<a class="dc" href="'+DC[tag]+'" target="_blank" rel="noopener noreferrer">'+DI+_t('Join {tag} on Discord',{tag:tag})+'</a>':'<span class="dc off">'+DI+_t('Discord link coming soon')+'</span>';
  box.innerHTML='<div class="adh">'+tile.querySelector('svg').outerHTML+'<div><h3>'+tag+'</h3><div class="ads">'+_t(d[0])+'</div></div><button type="button" class="adx" id="adx">'+_t('Close')+'</button></div><p>'+_t(d[1])+'</p>'+schHtml(tag)+'<p class="note">'+_t('The full history of {tag} will be added here soon.',{tag:tag})+'</p>'+link;
  document.getElementById('adx').onclick=closeAl;
  box.setAttribute('data-tag',tag);box.hidden=false;
  if(!quiet)box.scrollIntoView({behavior:'smooth',block:'nearest'});
}
function alNames(){Array.prototype.forEach.call(document.querySelectorAll('.alc:not(.tbd)'),function(t){var tag=t.querySelector('b').textContent,d=ALD[tag];if(!d)return;var s=t.querySelector('.aln');if(!s){s=document.createElement('span');s.className='aln';s.setAttribute('data-dyn','');t.appendChild(s);}s.textContent=_t(d[0]);});}
function renderAl(){
  alNames();
  Array.prototype.forEach.call(document.querySelectorAll('.alc:not(.tbd)'),function(t){
    t.setAttribute('role','button');t.setAttribute('tabindex','0');t.setAttribute('aria-pressed','false');
    t.onclick=function(){showAl(t);};
    t.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();showAl(t);}};
  });
}
(function(){var w=document.getElementById('hsw'),sl=w.querySelectorAll('.hs'),dots=document.getElementById('hsd'),pb=document.getElementById('hsp'),i=0,tm=null,paused=false,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
if(rm)paused=true;
for(var k=0;k<sl.length;k++)(function(k){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',_t('Show image {n}',{n:k+1}));b.onclick=function(){show(k);restart();};dots.appendChild(b);})(k);
function show(n){i=(n+sl.length)%sl.length;for(var k=0;k<sl.length;k++){sl[k].classList.toggle('on',k===i);sl[k].setAttribute('aria-hidden',k===i?'false':'true');dots.children[k].setAttribute('aria-current',k===i?'true':'false');}}
function stop(){if(tm){clearInterval(tm);tm=null;}}
function restart(){stop();if(!paused)tm=setInterval(function(){show(i+1);},6000);}
function setPaused(p){paused=p;pb.classList.toggle('paused',p);pb.setAttribute('aria-label',_t(p?'Play slideshow':'Pause slideshow'));restart();}
pb.onclick=function(){setPaused(!paused);};
document.getElementById('hsl').onclick=function(){show(i-1);restart();};
document.getElementById('hsr').onclick=function(){show(i+1);restart();};
w.parentNode.addEventListener('mouseenter',stop);w.parentNode.addEventListener('mouseleave',restart);
var x0=null;w.parentNode.addEventListener("touchstart",function(e){x0=e.touches[0].clientX;},{passive:true});
w.parentNode.addEventListener("touchend",function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40){show(i+(dx<0?1:-1));restart();}},{passive:true});
w.parentNode.addEventListener("keydown",function(e){if(e.key==='ArrowLeft'){show(i-1);restart();}else if(e.key==='ArrowRight'){show(i+1);restart();}});
pb.classList.toggle('paused',paused);show(0);restart();window.hsLb=function(){for(var k=0;k<dots.children.length;k++)dots.children[k].setAttribute('aria-label',_t('Show image {n}',{n:k+1}));pb.setAttribute('aria-label',_t(paused?'Play slideshow':'Pause slideshow'));};})();
(function(){var b=document.getElementById('alb'),g=b.querySelector('.alb-l');if(!b||!window.matchMedia||!matchMedia('(hover:hover)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;g.style.setProperty('--px',(-x*10)+'px');g.style.setProperty('--py',(-y*8)+'px');});
b.addEventListener('pointerleave',function(){g.style.setProperty('--px','0px');g.style.setProperty('--py','0px');});})();
(function(){var b=document.getElementById('stxb'),f=document.getElementById('stxf');if(!b||!f)return;var fr=f.querySelector('iframe');
b.onclick=function(){var open=f.hidden;f.hidden=!open;b.setAttribute('aria-expanded',String(open));b.textContent=_t(open?'Hide stats':'Show stats');if(open&&!fr.src)fr.src=fr.getAttribute('data-src');if(open)f.scrollIntoView({behavior:'smooth',block:'nearest'});};window.stxLb=function(){b.textContent=_t(f.hidden?'Show stats':'Hide stats');fr.title=_t('State 1343 stats on Whiteout Stats');};})();
renderMy();renderGuide();renderChk();tick();renderAl();renderHist();
var LGOPEN=false;
function lgLabels(){var sm=window.matchMedia&&matchMedia('(max-width:1100px)').matches,el=document.getElementById('lng');if(!el.options.length)el.innerHTML=LGS.map(function(g){return '<option value="'+g[0]+'"></option>';}).join('');LGS.forEach(function(g,i){el.options[i].textContent=(sm&&!LGOPEN)?g[2]:g[1];});el.value=LNG;el.setAttribute('aria-label',_t('Language'));}
function setLang(l,init){
  LNG=l;try{localStorage.setItem('svs-lang',l);}catch(e){}
  document.documentElement.lang=l==='pt'?'pt-BR':(l==='zh'?'zh-CN':(l==='zht'?'zh-TW':l));document.documentElement.dir=l==='ar'?'rtl':'ltr';
  if(!(init&&l==='en'))trTree(document.body);
  buildTz();renderMy();renderGuide();renderChk();renderHist();alNames();
  var box=document.getElementById('ald');if(!box.hidden){var tl=document.querySelector('.alc[aria-pressed=true]');if(tl){box.removeAttribute('data-tag');showAl(tl,true);}}
  if(window.hsLb)hsLb();if(window.stxLb)stxLb();
  var m=document.getElementById('lkm');if(LKMK)m.textContent=_t(LKMK);
  if(LDRAW){var ed=LDE;ldInit(LDRAW);if(ed)ldMode(true);}
  (function(){var p=document.getElementById('lk').parentNode.id;if(LKN[p]&&!lkOk(p)){document.getElementById('lkh').textContent=_t(LKN[p]);lkMsg(p);}})();
  lgLabels();tick();agBadge();spBadge();if(window.renderHg){renderHg();hgPos();}if(window.renderAn){renderAn();anPos();}if(window.svsPanel&&!init)svsPanel.render();if(window.trfDraw)trfDraw();if(!document.getElementById('agp').hidden){renderAgenda();agPos();}if(!document.getElementById('spp').hidden){renderSp();spPos();}
}
lgLabels();document.getElementById('lng').onchange=function(){setLang(this.value);};
(function(){var el=document.getElementById('lng');
['mousedown','touchstart','focus'].forEach(function(ev){el.addEventListener(ev,function(){if(!LGOPEN){LGOPEN=true;lgLabels();}},{passive:true});});
['blur','change'].forEach(function(ev){el.addEventListener(ev,function(){if(LGOPEN){LGOPEN=false;lgLabels();}});});})();
if(window.matchMedia)matchMedia('(max-width:1100px)').addEventListener&&matchMedia('(max-width:1100px)').addEventListener('change',lgLabels);
setLang(LNG,true);
/* hero generations */
function hgId(n){return String(n).toLowerCase().replace(/[^a-z0-9-]/g,'');}
function hgD(t){try{return new Intl.DateTimeFormat(LNG==='en'?'en-GB':LLC[LNG],{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'}).format(new Date(t));}catch(e){return new Date(t).toUTCString().slice(5,16);}}
function hgDays(t){var x=String(t||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);return x?Date.UTC(+x[1],+x[2]-1,+x[3]):null;}
function renderHg(){
  Array.prototype.forEach.call(document.querySelectorAll('.tn a'),function(x){var n=x.querySelector('.nl');if(n)x.setAttribute('title',n.textContent.trim());});
  if(window.acRender)acRender();
  var hb=document.getElementById('hgb');if(hb){hb.setAttribute('aria-label',_t('Heroes'));hb.setAttribute('title',_t('Heroes'));}
  var w=document.getElementById('hgp');if(!w||w.hidden)return;
  var hg=(window.SITE_DATA&&SITE_DATA.heroGenerations)||{},c0=hgDays(hg.stateCreated),L=Array.isArray(hg.list)?hg.list:[];
  var now=Date.now(),age=c0===null?0:Math.floor((now-c0)/864e5);
  var G=L.map(function(g){var real=hgDays(g.date);return {gen:+g.gen,day:+g.day||0,t:real!==null?real:c0+(+g.day||0)*864e5,real:real!==null,h:(g.heroes||[]).map(function(x){return x&&typeof x==='object'?{n:String(x.name||x.id||''),id:hgId(x.id||x.name||'')}:{n:String(x),id:hgId(x)};})};}).filter(function(g){return g.gen>0;}).sort(function(a,b){return a.t-b.t;});
  var rel=c0===null?[]:G.filter(function(g){return g.t<=now;}),cur=rel[rel.length-1],nx=c0===null?null:G.filter(function(g){return g.t>now;})[0];
  function ht(o){var h=o.n,id=o.id,ini=h.split(/[\s-]+/).map(function(p){return p.charAt(0);}).join('').slice(0,2).toUpperCase(),nm=h.replace(/[<>&"]/g,'');
    return '<li><span class="hgi" data-i="'+ini+'"><img src="img/heroes/128/'+id+'.webp" width="48" height="48" alt="" decoding="async" onerror="this.remove()"></span><span class="hgn">'+nm+'</span></li>';}
  function row(g,st){
    var dd=Math.max(0,Math.ceil((g.t-now)/864e5)),pl={nx:'Next',cur:'Current',rel:'Released'}[st];
    return '<li class="hgr '+st+'"><div class="hgh"><b class="hgg">'+_t('Gen {n}',{n:g.gen})+'</b><span class="hgp">'+_t(pl)+'</span><span class="hgd">'+(g.real?'':'≈ ')+hgD(g.t)+(st==='nx'?' · <b>'+_t('in {n} days',{n:dd})+'</b>':'')+'</span></div><ul class="hgl">'+g.h.map(ht).join('')+'</ul></li>';}
  var h='<div class="agh"><h2>'+_t('Heroes')+'</h2><button type="button" class="agx" id="hgx" aria-label="'+_t('Close')+'">×</button></div>';
  if(c0!==null)h+='<p class="hga">'+_t('State age')+': <b>'+_t('{n} days',{n:age})+'</b> · '+_t('Since {d}',{d:hgD(c0)})+'</p>';
  h+='<ol class="hgt">'+(nx?row(nx,'nx'):'')+rel.slice(-2).reverse().map(function(g){return row(g,g===cur?'cur':'rel');}).join('')+'</ol>';
  h+='<p class="agn">'+_t('New hero generations arrive as the state gets older, about every 90 days. Dates are estimates: the game may release a generation a few days earlier or later.')+'</p>';
  w.innerHTML=h;w.setAttribute('aria-label',_t('Heroes'));
  document.getElementById('hgx').onclick=function(){hgToggle(false,true);};
}
function hgPos(){
  var p=document.getElementById('hgp'),b=document.getElementById('hgb'),t=document.getElementById('top');
  if(!p||p.hidden)return;
  var vw=document.documentElement.clientWidth,w=p.offsetWidth,br=b.getBoundingClientRect(),tl=t.getBoundingClientRect().left;
  p.style.left=(Math.min(Math.max(8,br.left),Math.max(8,vw-w-8))-tl)+'px';
}
window.addEventListener('resize',hgPos);
function hgToggle(on,focus){
  var p=document.getElementById('hgp'),b=document.getElementById('hgb');if(!p||!b)return;
  if(on){agToggle(false);spToggle(false);if(window.anToggle)anToggle(false);}
  p.hidden=!on;b.setAttribute('aria-expanded',String(on));
  if(on){renderHg();hgPos();var c=document.getElementById('hgx');if(c)c.focus();}else if(focus)b.focus();
}
document.getElementById('hgb').onclick=function(){hgToggle(document.getElementById('hgp').hidden);};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!document.getElementById('hgp').hidden)hgToggle(false,true);});
document.addEventListener('click',function(e){var p=document.getElementById('hgp');if(p.hidden)return;if(e.target.isConnected&&!e.target.closest('#hgp')&&!e.target.closest('#hgb'))hgToggle(false);});
renderHg();
function go(id){document.getElementById('t-'+id).click();document.getElementById('app').scrollIntoView({behavior:'smooth'});}

(function(f){if(document.readyState==='complete')f();else window.addEventListener('load',f);})(function(){document.querySelectorAll('.hs[data-bg]').forEach(function(e){e.style.backgroundImage='url('+e.getAttribute('data-bg')+')';e.removeAttribute('data-bg');});});

/* guide cell details */
(function(){
  var dlg=document.createElement('dialog');dlg.className='gdm';dlg.id='gdm';dlg.setAttribute('data-dyn','');document.body.appendChild(dlg);
  var last=null;
var GTXT='',GLN=20;
  function rallyText(col){
    var d=col[1]==='Defense',jh=(window.SITE_DATA&&SITE_DATA.joinerHeroes)||{},tr=(window.SITE_DATA&&SITE_DATA.troopRatios)||{},
        H=(jh[d?'defense':'attack']||[]).map(function(x){return String(x.name||x.id);}),R=tr[d?'defense':'attack']||[];
    var title=col[0]==='Counter Rally'?'Counter Rally':(d?'Defense':'Attack'),out=[title];
    if(H.length){out.push('\u25A0 Joiner\'s Hero');out.push(H.join(', '));}
    if(R.length){out.push('\u25A0 Joiner\'s Ratio');R.forEach(function(r){out.push([0,1,2].map(function(i){return Math.round(+r[i]||0);}).join('/'));});}
    return out.join('\n');
  }
  function copyHtml(col,k){
    if(k==='n'){GTXT='';return '';}
    GTXT=rallyText(col);if(GTXT.indexOf('\n')<0)return '';
    return '<div class="gdc"><button type="button" class="gdcb" id="gdcb"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg><span>'+_t('Share')+'</span></button></div>'+
      '<textarea class="gdta" id="gdta" readonly rows="'+(GTXT.split('\n').length)+'" hidden aria-label="'+_t('Share')+'"></textarea>';
  }
  function doCopy(btn){
    var sp=btn.querySelector('span'),old=sp.textContent;
    function ok(){sp.textContent=_t('Copied!');btn.classList.add('ok');setTimeout(function(){sp.textContent=old;btn.classList.remove('ok');},1800);}
    function manual(){var ta=document.getElementById('gdta');ta.value=GTXT;ta.hidden=false;ta.focus();ta.select();}
    function legacy(){try{var ta=document.createElement('textarea');ta.value=GTXT;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;opacity:0;top:0;left:0';dlg.appendChild(ta);ta.select();var r=document.execCommand('copy');dlg.removeChild(ta);if(r)ok();else manual();}catch(e){manual();}}
    function cp(){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(GTXT).then(ok,legacy);}else legacy();}
    if(navigator.share){try{navigator.share({text:GTXT}).catch(function(e){if(!e||e.name!=='AbortError')cp();});}catch(e){cp();}}else cp();
  }
  function ratioHtml(kind,k){
    var tr=(window.SITE_DATA&&SITE_DATA.troopRatios)||{},L=tr[kind==='Defense'?'defense':'attack'];
    if(!L||!L.length)return '';
    var T=[['infantry','Infantry','i'],['lancer','Lancer','l'],['marksmen','Marksmen','m']];
    var leg='<div class="gtl" aria-hidden="true">'+T.map(function(x){return '<span class="t'+x[2]+'"><img src="img/troops/'+x[0]+'.webp" width="18" height="18" alt="" onerror="this.style.display=\'none\'">'+_t(x[1])+'</span>';}).join('')+'</div>';
    var rows=L.map(function(r){var n=[0,1,2].map(function(i){return Math.max(0,Math.min(100,Math.round(+r[i]||0)));});
      return '<li aria-label="'+T.map(function(x,i){return _t(x[1])+' '+n[i]+'%';}).join(', ')+'">'+n.map(function(v,i){return '<b class="t'+T[i][2]+(v?'':' z')+'">'+v+'</b>';}).join('<i>/</i>')+'</li>';}).join('');
    return '<div class="gdj gdt'+(k==='n'?' bl':'')+'"><h4>'+_t('Troop ratio')+'</h4>'+leg+'<ul'+(k==='n'?' aria-hidden="true"':'')+'>'+rows+'</ul><p class="gdd">'+_t('Suggestions only. Each rally leader chooses the final troop ratio.')+'</p></div>';
  }
  function joinHtml(kind,k){
    var jh=(window.SITE_DATA&&SITE_DATA.joinerHeroes)||{},L=jh[kind==='Defense'?'defense':'attack'];
    if(!L||!L.length)return '';
    return '<div class="gdj'+(k==='n'?' bl':'')+'"><h4>'+_t('Joiner Heroes')+'</h4><ul'+(k==='n'?' aria-hidden="true"':'')+'>'+L.map(function(x){var id=String(x.id||'').replace(/[^a-z0-9-]/gi,'').toLowerCase(),nm=String(x.name||id).replace(/[<>&"]/g,'');
      return '<li><img src="img/heroes/128/'+id+'.webp" width="56" height="56" alt="" loading="lazy" decoding="async" onerror="this.style.visibility=\'hidden\'"><span>'+nm+'</span></li>';}).join('')+'</ul></div>';
  }
  function openG(b){
    var v=b.getAttribute('data-g').split('|'),t=v[0],i=+v[1],c=+v[2],k=v[3],col=COLS[c];
    var key=t+'|'+LV[i]+'|'+col[0]+' '+col[1],gi=(window.SITE_DATA&&SITE_DATA.guideInfo)||{},info=gi[key];
    var stc={y:'var(--ok)',n:'var(--no)',w:'var(--wy)',o:'var(--wo)'}[k];
    dlg.style.setProperty('--sc',stc);
    dlg.innerHTML='<div class="gdh"><div><div class="gdk">'+_t(TY[t][0])+' · '+_t(LV[i])+'</div><h3>'+col[0]+' <span>'+_t(col[1])+'</span></h3></div><button type="button" class="adx" id="gdx" aria-label="'+_t('Close')+'">×</button></div>'+
      '<div class="gds">'+ic(k)+'<div><b>'+_t(ST[k][0])+'</b>'+(ST[k][1]?'<p>'+_t(ST[k][1])+'</p>':'')+'</div></div>'+
      (info?'<div class="gdb">'+String(info).split(/\n+/).map(function(p){var d=document.createElement('p');d.textContent=p;return d.outerHTML;}).join('')+'</div>':'')+ratioHtml(col[1],k)+joinHtml(col[1],k)+copyHtml(col,k);
    var cb=document.getElementById('gdcb');if(cb)cb.onclick=function(){doCopy(cb);};
    dlg.setAttribute('aria-label',col[0]+' '+_t(col[1])+' · '+_t(LV[i]));
    document.getElementById('gdx').onclick=function(){dlg.close();};
    last=b;
    if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');
  }
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();});
  dlg.addEventListener('close',function(){if(last)last.focus();});
  document.getElementById('tables').addEventListener('click',function(e){var b=e.target.closest('button[data-g]');if(b)openG(b);});
  var cd=document.getElementById('cards');
  cd.addEventListener('click',function(e){var b=e.target.closest('[data-g]');if(b)openG(b);});
  cd.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' ')return;var b=e.target.closest('[data-g]');if(b&&b===e.target){e.preventDefault();openG(b);}});
})();

/* floating transfer button */
(function(){
  var ICO='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="13" cy="4.3" r="2.5" fill="currentColor" stroke="none"/><path d="M13 9v5.6M13 10.2 6.6 4.6M13 10.2l4.6 2.6M13 14.6 9.4 21.2M13 14.6l3.2 6.6" stroke-width="3.1"/></svg>';
  var w=document.createElement('div');w.className='trf';w.setAttribute('data-dyn','');document.body.appendChild(w);
  var min=false,open=false;try{min=localStorage.getItem('svs-trf')==='min';}catch(e){}
  function trNote(full){
    var n=Date.now(),ev=null;SPE.forEach(function(e){if(e.tr&&e.e>n&&(!ev||e.s<ev.s))ev=e;});
    if(!ev)return '';
    var last=ev.dOnly?ev.e-864e5:ev.e,f=full?dfm:function(x){try{return new Intl.DateTimeFormat(LLC[LNG],{timeZone:'UTC',day:'numeric',month:'short'}).format(new Date(x));}catch(e){return new Date(x).toUTCString().slice(5,11);}};
    return n>=ev.s?_t('Transfers open now · until {d}',{d:f(last)}):_t('Next transfer: {d}',{d:f(ev.s)+' – '+f(last)});
  }
  var trCur='';
  function save(){try{localStorage.setItem('svs-trf',min?'min':'');}catch(e){}}
  function draw(focusSel){
    var dc=DC.X43||'';
    w.className='trf'+(min?' min':'')+(open?' open':'');
    var h='',nt=trNote(false);trCur=nt;
    if(open)h+='<div class="trp" id="trp" role="dialog" aria-labelledby="trh"><div class="trt"><h3 id="trh">'+_t('Transfer to State #1343')+'</h3><button type="button" class="trx" id="trc" aria-label="'+_t('Close')+'">×</button></div>'+
      (nt?'<div class="trd">'+trNote(true)+(SPE.some(function(e){return e.tr&&e.e>Date.now();})?' <small>(UTC)</small>':'')+'</div>':'')+
      '<p>'+_t('Looking for a new home? State #1343 is a competitive SvS state where every kind of player has a place.')+'</p><ul>'+
      ['Competitive in SvS, with a plan for every Castle Battle','Mutual support for every kind of member, from casual to veteran','Castle rotation','Forts and Strongholds shared across the NAP'].map(function(x){return '<li>'+_t(x)+'</li>';}).join('')+
      '</ul><p class="trn">'+_t('Join the X43 Discord for more information and to check availability.')+'</p>'+
      (dc?'<a class="dc" href="'+dc+'" target="_blank" rel="noopener noreferrer">'+DI+_t('Join {tag} on Discord',{tag:'X43'})+'</a>':'')+'</div>';
    h+='<div class="trb"><button type="button" class="tro" id="tro" aria-expanded="'+open+'" aria-controls="trp" aria-label="'+_t('Transfer info')+'">'+ICO+'<span>'+_t('Transfer to #1343')+(nt?'<small>'+nt+'</small>':'')+'</span></button>'+
      (min?'':'<button type="button" class="trm" id="trm" aria-label="'+_t('Hide')+'" title="'+_t('Hide')+'">–</button>')+'</div>';
    w.innerHTML=h;
    document.getElementById('tro').onclick=function(){open=!open;if(open&&min){min=false;save();}draw(open?'#trc':'#tro');};
    var m=document.getElementById('trm');if(m)m.onclick=function(){min=true;open=false;save();draw('#tro');};
    var c=document.getElementById('trc');if(c)c.onclick=function(){open=false;draw('#tro');};
    if(focusSel){var f=w.querySelector(focusSel);if(f)f.focus();}
  }
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&open){open=false;draw('#tro');}});
  document.addEventListener('click',function(e){if(open&&e.target.isConnected&&!w.contains(e.target)){open=false;draw();}});
  window.trfDraw=function(){draw();};
  setInterval(function(){if(trNote(false)!==trCur)draw();},30000);
  draw();
})();

/* state announcements */
function anTx(v){if(v==null)return '';if(typeof v==='string')return _t(v);var k=LNG==='zht'?'zh-TW':LNG;return v[k]||v[LNG]||v.en||'';}
function anEsc(x){return String(x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function anList(){var L=(window.SITE_DATA&&SITE_DATA.announcements)||[],now=Date.now();
  return L.filter(function(a){var e=a&&hgDays(a.expires);return a&&a.id&&(e===null||now<e+864e5);}).slice().sort(function(x,y){return (hgDays(y.date)||0)-(hgDays(x.date)||0);});}
function anRead(){try{return JSON.parse(localStorage.getItem('svs-anr')||'[]');}catch(e){return [];}}
function anKey(a){return a.id+'@'+(a.date||'')+'@'+(a.codes||[]).join(',');}
var AN_NEW=3; /* days an announcement counts as new */
function anIsNew(a){var t=hgDays(a.date);return t!==null&&Date.now()-t<AN_NEW*864e5&&Date.now()>=t;}
function anBadge(){var b=document.getElementById('anb');if(!b)return;var n=anList().filter(anIsNew).length,x=b.querySelector('.bdg');
  if(!n){if(x)x.remove();}else{if(!x){x=document.createElement('b');x.className='bdg anw';x.setAttribute('aria-hidden','true');b.appendChild(x);}var tx=_t('New');if(x.textContent!==tx)x.textContent=tx;}
  var l=_t('Announcements')+(n?' – '+_t('New: {n}',{n:n}):'');if(b.getAttribute('aria-label')!==l)b.setAttribute('aria-label',l);if(b.title!==_t('Announcements'))b.title=_t('Announcements');}
function renderAn(){
  anBadge();var w=document.getElementById('anp');if(!w||w.hidden)return;var L=anList(),r=anRead();
  var h='<div class="agh"><h2>'+_t('Announcements')+'</h2><button type="button" class="agx" id="anx" aria-label="'+_t('Close')+'">×</button></div>';
  if(!L.length)h+='<p class="agn">'+_t('No announcements yet.')+'</p>';
  h+='<ol class="anl">'+L.map(function(a){var st=a.type==='state',nw=anIsNew(a),dt=hgDays(a.date);
    var c=(a.codes||[]).length?'<ul class="anc">'+a.codes.map(function(cd){var e=anEsc(cd);return '<li><code>'+e+'</code><button type="button" class="ancb" data-code="'+e+'" aria-label="'+anEsc(_t('Copy code {c}',{c:cd}))+'"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg><span>'+_t('Copy')+'</span></button></li>';}).join('')+'</ul>':'';
    return '<li class="ann '+(st?'ann-s':'ann-g')+(nw?' nw':'')+'"><div class="anh"><span class="ant">'+_t(st?'State':'General')+'</span>'+(dt!==null?'<span class="and">'+hgD(dt)+'</span>':'')+(nw?'<span class="ann-new">'+_t('New')+'</span>':'')+'</div>'+
      '<h3>'+anEsc(anTx(a.title))+'</h3>'+(a.body?'<p>'+anEsc(anTx(a.body))+'</p>':'')+c+
      (st&&a.author?'<p class="ana">— '+anEsc(a.author)+'</p>':'')+
      (a.source?'<p class="ans">'+_t('Source')+': <a href="'+anEsc(a.source)+'" target="_blank" rel="noopener noreferrer">'+anEsc(a.source.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,''))+'</a></p>':'')+'</li>';}).join('')+'</ol>';
  w.innerHTML=h;w.setAttribute('aria-label',_t('Announcements'));
  document.getElementById('anx').onclick=function(){anToggle(false,true);};
  Array.prototype.forEach.call(w.querySelectorAll('.ancb'),function(bt){bt.onclick=function(){anCopy(bt);};});
}
function anCopy(bt){var t=bt.getAttribute('data-code'),sp=bt.querySelector('span');
  function ok(){bt.classList.add('ok');sp.textContent=_t('Copied!');clearTimeout(bt._t);bt._t=setTimeout(function(){bt.classList.remove('ok');sp.textContent=_t('Copy');},1600);}
  function legacy(){var ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();var r=false;try{r=document.execCommand('copy');}catch(e){}ta.remove();if(r)ok();else{var c=bt.previousElementSibling,g=document.createRange();g.selectNodeContents(c);var s=getSelection();s.removeAllRanges();s.addRange(g);}}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,legacy);else legacy();}
function anPos(){var p=document.getElementById('anp'),b=document.getElementById('anb'),t=document.getElementById('top');if(!p||p.hidden)return;
  var vw=document.documentElement.clientWidth,w=p.offsetWidth,br=b.getBoundingClientRect(),tl=t.getBoundingClientRect().left;
  p.style.left=(Math.min(Math.max(8,br.left),Math.max(8,vw-w-8))-tl)+'px';}
window.addEventListener('resize',anPos);
function anToggle(on,focus){var p=document.getElementById('anp'),b=document.getElementById('anb');if(!p||!b)return;
  if(on){agToggle(false);spToggle(false);hgToggle(false);}
  p.hidden=!on;b.setAttribute('aria-expanded',String(on));
  if(on){renderAn();anPos();var c=document.getElementById('anx');if(c)c.focus();}
  else{if(focus)b.focus();}}
document.getElementById('anb').onclick=function(){anToggle(document.getElementById('anp').hidden);};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!document.getElementById('anp').hidden)anToggle(false,true);});
document.addEventListener('click',function(e){var p=document.getElementById('anp');if(p.hidden)return;if(e.target.isConnected&&!e.target.closest('#anp')&&!e.target.closest('#anb'))anToggle(false);});
anBadge();

/* tooltips: icon-only buttons get a title from their aria-label */
(function(){
  var SEL='button,a,[role=button],[role=tab]',q=false;
  function bare(e){return !(e.innerText||e.textContent||'').replace(/[×‹›<>+\-–\s]/g,'');}
  function run(){q=false;Array.prototype.forEach.call(document.querySelectorAll(SEL),function(e){
    var l=e.getAttribute('aria-label');if(!l)return;
    var auto=e.hasAttribute('data-at');if(e.title&&!auto)return;
    if(!bare(e)){if(auto){e.removeAttribute('title');e.removeAttribute('data-at');}return;}
    if(e.title!==l){e.title=l;e.setAttribute('data-at','');}
  });}
  function sch(){if(!q){q=true;requestAnimationFrame(run);}}
  run();
  new MutationObserver(sch).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-label']});
})();
