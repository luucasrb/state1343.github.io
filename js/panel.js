/* Painel de edição (leader/admin). Carregado sob demanda pelo menu da conta (auth.js → openPanel).
   Lê e grava a tabela site_content do Supabase; cada publicação vira uma versão em site_content_history.
   Permissões reais ficam no banco (RLS): leader → announcements, alliances | admin → tudo. */
(function(){
var T=function(k,v){return window._t?_t(k,v):k;};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function clone(x){return x==null?x:JSON.parse(JSON.stringify(x));}
function en(v){if(v==null)return '';if(typeof v==='string')return v;return v.en||'';}
function today(){return new Date().toISOString().slice(0,10);}
function fmt(t){try{return new Intl.DateTimeFormat((window.LLC&&LLC[window.LNG])||'en-GB',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}).format(new Date(t));}catch(e){return String(t).slice(0,16).replace('T',' ');}}

var TABS=[
  {k:'announcements',label:'Announcements',lead:true},
  {k:'alliances',label:'Alliances',lead:true},
  {k:'users',label:'Users',view:true},
  {k:'stats',label:'Stats',view:true}];
var EV=[['bearTrap','Bear Trap'],['foundryBattle','Foundry Battle'],['crazyJoe','Crazy Joe'],['canyonClash','Canyon Clash']];

var dlg=null,sb=null,ROWS={},TAB='announcements',VIEW='list',EDIT=null,CONF=null,HIST=null,MSG=null,BUSY=false,LOADING=false;

function role(){return window.SB_AUTH?SB_AUTH.role():null;}
function adm(){return role()==='admin';} /* só admin remove itens e restaura versões */
function can(k){var r=role(),t=TABS.filter(function(x){return x.k===k;})[0];return r==='admin'||(r==='leader'&&!!(t&&(t.lead||t.view)));} /* leader só vê Users e Stats (view), sem editar */
function data(k){var r=ROWS[k];if(r)return clone(r.data);var f=window.SITE_DATA_FILE||{};return clone(f[k]!==undefined?f[k]:(window.SITE_DATA||{})[k]);}

/* ---------- carregar / publicar ---------- */
function load(){
  LOADING=true;render();
  return SB_AUTH.client().then(function(c){sb=c;return c.from('site_content').select('key,data,updated_at,updated_by_name');})
    .then(function(r){if(r.error)throw r.error;ROWS={};(r.data||[]).forEach(function(x){ROWS[x.key]=x;});LOADING=false;render();})
    .catch(function(){LOADING=false;MSG={err:'Could not load. Check your connection and try again.'};render();});}

function cacheRow(row){
  try{var L=JSON.parse(localStorage.getItem('svs-content')||'[]');if(!Array.isArray(L))L=[];
    L=L.filter(function(x){return x&&x.key!==row.key;});L.push({key:row.key,data:row.data});
    localStorage.setItem('svs-content',JSON.stringify(L));}catch(e){}}

function publish(k,val){
  if(BUSY)return;BUSY=true;MSG={busy:true};flash();
  var mine=ROWS[k]&&ROWS[k].updated_at||null;
  sb.from('site_content').select('updated_at').eq('key',k).maybeSingle()
    .then(function(r){if(r.error)throw r.error;var srv=r.data&&r.data.updated_at||null;
      if(srv!==mine)throw {conflict:true};
      return sb.from('site_content').upsert({key:k,data:val}).select('key,data,updated_at,updated_by_name').single();})
    .then(function(r){if(r.error)throw r.error;
      ROWS[k]=r.data;(window.SITE_DATA=window.SITE_DATA||{})[k]=clone(r.data.data);cacheRow(r.data);
      try{sb.functions.invoke('publish-notify',{body:{key:k}}).catch(function(){});}catch(e){} /* aviso no Discord; falha não atrapalha a publicação */
      if(k==='announcements'&&window.renderAn)renderAn();
      BUSY=false;VIEW='list';EDIT=null;CONF=null;HIST=null;MSG={ok:true,reload:k!=='announcements'};render();})
    .catch(function(e){BUSY=false;
      if(e&&e.conflict){MSG={err:'Someone else published changes in the meantime. The panel was updated. Review and try again.'};VIEW='list';EDIT=null;CONF=null;load();}
      else if(e&&e.code==='42501'){MSG={err:'Only admins can remove items.'};flash();}
      else{MSG={err:'Could not publish. Check your connection and try again.'};flash();}});}

/* ---------- interface ---------- */
function build(){
  dlg=document.createElement('dialog');dlg.id='pnd';dlg.className='pnd';dlg.setAttribute('data-dyn','');
  dlg.setAttribute('aria-labelledby','pnt');document.body.appendChild(dlg);
  dlg.addEventListener('click',onClick);dlg.addEventListener('submit',onSubmit);
  dlg.addEventListener('change',function(e){var s=e.target.closest('select[data-u]');if(s)usSet(s.getAttribute('data-u'),{role:s.value,role_locked:true});});
  ['mouseover','mouseout','focusin','focusout'].forEach(function(n){dlg.addEventListener(n,stTip);});
  dlg.addEventListener('input',function(e){if(e.target.id==='pnus')usSearch(e.target.value);});
  dlg.addEventListener('scroll',function(e){if(e.target.classList&&e.target.classList.contains('pnb'))usNear();},true);}

function open(){
  if(!window.SB_AUTH||!(role()==='leader'||role()==='admin'))return;
  if(!dlg)build();
  if(!can(TAB))TAB=TABS.filter(function(x){return can(x.k);})[0].k;
  VIEW='list';EDIT=null;CONF=null;HIST=null;MSG=null;
  render();if(!dlg.open)dlg.showModal();load().then(function(){if(TAB==='users')usLoad();if(TAB==='stats')stLoad();});}

function render(){
  if(!dlg)return;
  var h='<div class="pnh"><h2 id="pnt">'+T('Panel')+'</h2><button type="button" class="agx" data-a="close" aria-label="'+T('Close')+'">×</button></div>';
  h+='<div class="pntb" role="tablist">'+TABS.filter(function(x){return can(x.k);}).map(function(x){
    return '<button type="button" role="tab" class="pntab" data-a="tab" data-k="'+x.k+'" aria-selected="'+(x.k===TAB)+'">'+T(x.label)+'</button>';}).join('')+'</div>';
  h+='<div class="pnb">'+msg()+(LOADING?'<p class="pnmeta">'+T('Loading…')+'</p>':body())+'</div>';
  var y=dlg.querySelector('.pnb');y=y?y.scrollTop:0;
  dlg.innerHTML=h;
  var nb=dlg.querySelector('.pnb');if(nb&&VIEW==='list')nb.scrollTop=y;
  var f=dlg.querySelector('.pnf input:not([type=hidden]),.pnf select');if(f&&VIEW!=='list'&&VIEW!=='hist'&&!MSG)f.focus();}

/* atualiza só a mensagem (e o estado dos botões) sem redesenhar os campos */
function flash(){
  if(!dlg)return;var b=dlg.querySelector('.pnb');if(!b)return;var old=b.querySelector('.pnmsg');if(old)old.remove();
  var h=msg();if(h){b.insertAdjacentHTML('afterbegin',h);b.scrollTop=0;}
  Array.prototype.forEach.call(dlg.querySelectorAll('button[type=submit],[data-a=an-del-yes],[data-a=h-yes]'),function(x){x.disabled=BUSY;});}
function msg(){
  if(!MSG)return '';
  if(MSG.busy)return '<p class="pnmsg" role="status">'+T('Publishing…')+'</p>';
  if(MSG.saved)return '<p class="pnmsg ok" role="status">'+T(MSG.saved)+'</p>';
  if(MSG.err)return '<p class="pnmsg err" role="alert">'+esc(T(MSG.err,MSG.v))+'</p>';
  return '<p class="pnmsg ok" role="status">'+T('Published.')+(MSG.reload?' '+T('Reload the page to see the changes on the site.')+' <button type="button" class="pnlink" data-a="reload">'+T('Reload page')+'</button>':'')+'</p>';}

function meta(k){
  var r=ROWS[k];
  if(!r)return '<p class="pnmeta">'+T('Not published yet. The site is using the original file.')+'</p>';
  return '<p class="pnmeta">'+esc(T('Last published by {name} on {date}.',{name:r.updated_by_name||'?',date:fmt(r.updated_at)}))+'</p>';}

function bar(extra){return '<div class="pnbar">'+(extra||'')+'<button type="button" class="pnbtn" data-a="hist">'+T('Version history')+'</button></div>';}

function body(){
  if(VIEW==='hist')return histView();
  if(TAB==='announcements')return VIEW==='form'?anForm():anList();
  if(TAB==='alliances')return VIEW==='form'?alForm():alList();
  if(TAB==='users')return usView();
  if(TAB==='stats')return stView();
  return '<p class="pnmeta">'+T('Coming soon')+'</p>';}


/* ---------- estatísticas de visitas (só admin) ---------- */
var ST=null,STT=null,STB=null,STD=30,STSEQ=0;
function stLoad(){
  ST=null;STT=null;STB=null;render();var seq=++STSEQ;
  sb.rpc('visit_breakdown',{p_days:STD}).then(function(r){if(seq!==STSEQ||r.error)return;STB=r.data||[];if(TAB==='stats'&&ST)render();});
  Promise.all([sb.rpc('visit_stats',{p_days:STD}),sb.rpc('visit_totals')]).then(function(r){
    if(seq!==STSEQ)return;if(r[0].error)throw r[0].error;if(r[1].error)throw r[1].error;
    ST=r[0].data||[];STT=(r[1].data||[])[0]||{};if(TAB==='stats')render();})
  .catch(function(){if(seq!==STSEQ)return;ST=[];STT={};MSG={err:'Could not load. Check your connection and try again.'};if(TAB==='stats')render();});}
function stDay(d,o){try{return new Intl.DateTimeFormat((window.LLC&&LLC[window.LNG])||'en-GB',o||{day:'numeric',month:'short',timeZone:'UTC'}).format(new Date(d+'T00:00:00Z'));}catch(e){return d;}}
function stNum(n){try{return new Intl.NumberFormat((window.LLC&&LLC[window.LNG])||'en-GB').format(+n||0);}catch(e){return String(+n||0);}}
function stTile(lab,v,sub){return '<div class="pnst"><span>'+esc(lab)+'</span><b>'+stNum(v)+'</b>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</div>';}
/* fuso horário (última parte, ex.: Sao_Paulo) → país; o resto fica como "Unknown" */
var TZC=(function(){var m={},s='BR:Sao_Paulo Bahia Fortaleza Recife Belem Manaus Cuiaba Campo_Grande Porto_Velho Boa_Vista Rio_Branco Maceio Araguaina Santarem Noronha Eirunepe|US:New_York Chicago Denver Los_Angeles Phoenix Anchorage Honolulu Detroit Boise Indianapolis Louisville Juneau Adak Nome Sitka Menominee Metlakatla Yakutat Knox Tell_City Marengo Petersburg Vevay Vincennes Winamac Monticello Beulah Center New_Salem|CA:Toronto Vancouver Edmonton Winnipeg Halifax St_Johns Regina Moncton Whitehorse Yellowknife Iqaluit Glace_Bay Goose_Bay Dawson_Creek Fort_Nelson Creston Swift_Current Rankin_Inlet Resolute Cambridge_Bay Inuvik Atikokan Dawson Montreal|MX:Mexico_City Cancun Merida Monterrey Matamoros Chihuahua Hermosillo Mazatlan Tijuana Bahia_Banderas Ojinaga Ciudad_Juarez|AR:Buenos_Aires Cordoba Salta Jujuy Tucuman Catamarca La_Rioja San_Juan Mendoza San_Luis Rio_Gallegos Ushuaia|CL:Santiago Punta_Arenas Easter|CO:Bogota|PE:Lima|VE:Caracas|EC:Guayaquil Galapagos|UY:Montevideo|PY:Asuncion|BO:La_Paz|CR:Costa_Rica|PA:Panama|GT:Guatemala|DO:Santo_Domingo|PR:Puerto_Rico|CU:Havana|HN:Tegucigalpa|SV:El_Salvador|NI:Managua|JM:Jamaica|GB:London|IE:Dublin|PT:Lisbon Madeira Azores|ES:Madrid Canary Ceuta|FR:Paris|DE:Berlin Busingen|IT:Rome|NL:Amsterdam|BE:Brussels|LU:Luxembourg|CH:Zurich|AT:Vienna|PL:Warsaw|CZ:Prague|SK:Bratislava|HU:Budapest|RO:Bucharest|BG:Sofia|GR:Athens|TR:Istanbul|UA:Kyiv Kiev Uzhgorod Zaporozhye Simferopol|BY:Minsk|LT:Vilnius|LV:Riga|EE:Tallinn|FI:Helsinki|SE:Stockholm|NO:Oslo|DK:Copenhagen|IS:Reykjavik|HR:Zagreb|SI:Ljubljana|RS:Belgrade|BA:Sarajevo|MK:Skopje|AL:Tirane|ME:Podgorica|MD:Chisinau|CY:Nicosia Famagusta|MT:Malta|RU:Moscow Kaliningrad Samara Volgograd Saratov Ulyanovsk Astrakhan Kirov Yekaterinburg Omsk Novosibirsk Barnaul Tomsk Novokuznetsk Krasnoyarsk Irkutsk Chita Yakutsk Khandyga Vladivostok Ust-Nera Magadan Sakhalin Srednekolymsk Kamchatka Anadyr|KZ:Almaty Qyzylorda Aqtobe Aqtau Atyrau Oral Qostanay|UZ:Tashkent Samarkand|GE:Tbilisi|AM:Yerevan|AZ:Baku|JP:Tokyo|KR:Seoul|CN:Shanghai Urumqi Chongqing Harbin|TW:Taipei|HK:Hong_Kong|MO:Macau|MN:Ulaanbaatar Hovd|PH:Manila|VN:Ho_Chi_Minh Saigon|TH:Bangkok|MY:Kuala_Lumpur Kuching|SG:Singapore|ID:Jakarta Pontianak Makassar Jayapura|IN:Kolkata Calcutta|PK:Karachi|BD:Dhaka|LK:Colombo|NP:Kathmandu Katmandu|MM:Yangon Rangoon|KH:Phnom_Penh|LA:Vientiane|AE:Dubai|SA:Riyadh|QA:Qatar|KW:Kuwait|BH:Bahrain|OM:Muscat|IL:Jerusalem Tel_Aviv|JO:Amman|LB:Beirut|SY:Damascus|IQ:Baghdad|IR:Tehran|YE:Aden|EG:Cairo|MA:Casablanca|DZ:Algiers|TN:Tunis|LY:Tripoli|NG:Lagos|ZA:Johannesburg|KE:Nairobi|GH:Accra|ET:Addis_Ababa|AU:Sydney Melbourne Brisbane Perth Adelaide Hobart Darwin Lord_Howe Broken_Hill Lindeman Eucla Canberra|NZ:Auckland Chatham';
  s.split('|').forEach(function(g){var p=g.split(':');p[1].split(' ').forEach(function(c){m[c]=p[0];});});return m;})();
function stLoc(){return (window.LLC&&LLC[window.LNG])||'en-GB';}
function stCountry(c){try{return new Intl.DisplayNames([stLoc()],{type:'region'}).of(c)||c;}catch(e){return c;}}
function stLangName(c,site){
  if(site&&window.LGS){var g=LGS.filter(function(x){return x[0]===c;})[0];if(g)return g[1];}
  try{return new Intl.DisplayNames([stLoc()],{type:'language'}).of(c)||c;}catch(e){return c;}}
function stGroup(kind){
  var m={};(STB||[]).forEach(function(r){if(r.kind!==kind)return;var k=r.val||'';
    if(kind==='tz')k=TZC[k.split('/').pop()]||'';m[k]=(m[k]||0)+(+r.visitors||0);});
  var L=Object.keys(m).map(function(k){return {k:k,v:m[k]};}).sort(function(a,b){return (b.k?1:0)-(a.k?1:0)||b.v-a.v;});
  var known=L.filter(function(x){return x.k;}),un=L.filter(function(x){return !x.k;});
  if(known.length>10){var o=known.splice(9);known.push({k:'*',v:o.reduce(function(s,x){return s+x.v;},0)});}
  return known.concat(un);}
function stRank(title,kind,note){
  var L=stGroup(kind);if(!L.length)return '';var tot=L.reduce(function(s,x){return s+x.v;},0)||1,max=Math.max.apply(null,L.map(function(x){return x.v;}))||1;
  return '<div class="pnrk"><h3 class="pnsth">'+esc(title)+'</h3><ul>'+L.map(function(x){
    var nm=x.k==='*'?T('Others'):!x.k?T('Unknown'):kind==='tz'?stCountry(x.k):stLangName(x.k,kind==='lang');
    return '<li><span dir="auto">'+esc(nm)+'</span><b>'+stNum(x.v)+' <small>'+Math.round(x.v/tot*100)+'%</small></b><i style="--w:'+(x.v/max*100).toFixed(1)+'%"></i></li>';}).join('')+
    '</ul>'+(note?'<p class="pnmeta">'+esc(note)+'</p>':'')+'</div>';}
function stView(){
  var h='<div class="pnbar pnrng" role="group" aria-label="'+esc(T('Period'))+'">'+[30,90,365].map(function(n){
    return '<button type="button" class="pnbtn" data-a="st-rng" data-i="'+n+'" aria-pressed="'+(STD===n)+'">'+esc(T('{n} days',{n:n}))+'</button>';}).join('')+'</div>';
  if(!ST)return h+'<p class="pnmeta">'+T('Loading…')+'</p>';
  if(!ST.length)return h;
  var L=ST,today=L[L.length-1]||{},t=STT||{};
  h+='<div class="pnsts">'+stTile(T('Today'),today.visitors,T('{n} new',{n:stNum(today.new_visitors)}))+stTile(T('Last 7 days'),t.d7)+stTile(T('Last 30 days'),t.d30)+
     stTile(T('All time'),t.total,t.since?T('Since {date}',{date:stDay(t.since,{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})}):'')+'</div>';
  var max=1;L.forEach(function(r){if(+r.visitors>max)max=+r.visitors;});
  h+='<h3 class="pnsth">'+T('Visitors per day')+'</h3><div class="pnch" style="--n:'+L.length+'"><span class="pnchy" aria-hidden="true"><i>'+stNum(max)+'</i><i>0</i></span><div class="pnchb" role="img" aria-label="'+esc(T('Visitors per day'))+'">'+
    L.map(function(r,i){var v=+r.visitors||0;
      return '<span class="pnbar1" tabindex="0" data-i="'+i+'"><i style="height:'+(v?Math.max(2,v/max*100):0)+'%"></i></span>';}).join('')+
    '</div><div class="pnchx" aria-hidden="true"><i>'+esc(stDay(L[0].day))+'</i><i>'+esc(stDay(L[L.length-1].day))+'</i></div><div class="pntip" id="pntip" hidden></div></div>';
  if(STB&&STB.length)h+='<div class="pnrks">'+stRank(T('Countries'),'tz',T('Estimated from the browser time zone.'))+stRank(T('Site language'),'lang')+stRank(T('Browser language'),'blang')+'</div>';
  h+='<details class="pntbl"><summary>'+T('Show table')+'</summary><table><thead><tr><th>'+T('Date')+'</th><th>'+T('Visitors')+'</th><th>'+T('New visitors')+'</th><th>'+T('Page views')+'</th></tr></thead><tbody>'+
    L.slice().reverse().map(function(r){return '<tr><td>'+esc(stDay(r.day,{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}))+'</td><td>'+stNum(r.visitors)+'</td><td>'+stNum(r.new_visitors)+'</td><td>'+stNum(r.views)+'</td></tr>';}).join('')+'</tbody></table></details>';
  h+='<p class="pnmeta">'+T('Anonymous count: one random code per browser, with no names, emails or IP addresses. Only visits to state1343.com are counted and known bots are skipped. Days follow UTC.')+'</p>';
  return h;}
function stTip(e){
  var tip=dlg&&dlg.querySelector('#pntip');if(!tip||!ST)return;
  var b=e.target.closest&&e.target.closest('.pnbar1');
  if(!b||e.type==='mouseout'||e.type==='focusout'){tip.hidden=true;return;}
  var r=ST[+b.getAttribute('data-i')];if(!r)return;
  tip.innerHTML='<b>'+esc(stDay(r.day,{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'}))+'</b>'+
    esc(T('Visitors'))+': '+stNum(r.visitors)+'<br>'+esc(T('New visitors'))+': '+stNum(r.new_visitors)+'<br>'+esc(T('Page views'))+': '+stNum(r.views);
  tip.hidden=false;var c=b.parentNode.parentNode.getBoundingClientRect(),k=b.getBoundingClientRect(),w=tip.offsetWidth;
  var x=k.left-c.left+k.width/2-w/2;tip.style.left=Math.max(0,Math.min(c.width-w,x))+'px';}
/* ---------- anúncios ---------- */
function anItems(){var L=data('announcements');return Array.isArray(L)?L:[];}
function anList(){
  var L=anItems(),now=Date.now(),idx=L.map(function(a,i){return i;});
  idx.sort(function(x,y){return String(L[y].date||'').localeCompare(String(L[x].date||''));});
  var h=bar('<button type="button" class="pnbtn pri" data-a="an-new">+ '+T('New announcement')+'</button>')+meta('announcements');
  if(!L.length)return h+'<p class="pnmeta">'+T('No announcements yet.')+'</p>';
  h+='<ul class="pnl">';
  idx.forEach(function(i){var a=L[i],exp=a.expires&&new Date(a.expires+'T23:59:59Z').getTime()<now;
    h+='<li><div class="pnli"><b dir="auto">'+esc(en(a.title)||a.id)+'</b><small>'+esc(a.date||'')+' · '+T(a.type==='state'?'State':'General')+(a.author?' · '+esc(a.author):'')+(exp?' · '+T('expired'):'')+'</small></div>';
    if(CONF&&CONF.i===i)h+='<div class="pnconf" role="group"><span>'+T('Delete this announcement?')+'</span><button type="button" class="pnbtn dan" data-a="an-del-yes" data-i="'+i+'">'+T('Yes, delete')+'</button><button type="button" class="pnbtn" data-a="conf-no">'+T('Cancel')+'</button></div>';
    else h+='<div class="pnact"><button type="button" class="pnbtn" data-a="an-edit" data-i="'+i+'">'+T('Edit')+'</button>'+(adm()?'<button type="button" class="pnbtn" data-a="an-del" data-i="'+i+'">'+T('Delete')+'</button>':'')+'</div>';
    h+='</li>';});
  return h+'</ul>';}

function fld(lab,inner,hint){return '<label class="pnfl"><span class="lab">'+lab+'</span>'+inner+(hint?'<small>'+hint+'</small>':'')+'</label>';}
function anForm(){
  var a=EDIT==='new'?{type:'state',date:today(),author:SB_AUTH.name()}:anItems()[EDIT]||{};
  var h='<form class="pnf" data-f="an" novalidate><button type="button" class="pnlink" data-a="back"><span class="pnar" aria-hidden="true">‹</span> '+T('Back')+'</button>';
  h+=fld(T('Type'),'<select class="inp" name="type"><option value="state"'+(a.type==='state'?' selected':'')+'>'+T('State')+'</option><option value="general"'+(a.type!=='state'?' selected':'')+'>'+T('General')+'</option></select>');
  h+=fld(T('Title')+' *','<input class="inp" name="title" maxlength="120" dir="auto" required value="'+esc(en(a.title))+'">');
  h+=fld(T('Text')+' *','<textarea class="inp" name="body" rows="5" maxlength="2000" dir="auto" required>'+esc(en(a.body))+'</textarea>');
  h+=fld(T('Author'),'<input class="inp" name="author" maxlength="60" dir="auto" value="'+esc(a.author||'')+'">');
  h+='<div class="pnrow">'+fld(T('Date')+' *','<input class="inp" type="date" name="date" required value="'+esc(a.date||today())+'">')+
     fld(T('Expires (optional)'),'<input class="inp" type="date" name="expires" value="'+esc(a.expires||'')+'">')+'</div>';
  h+=fld(T('Gift codes (optional)'),'<input class="inp" name="codes" maxlength="300" value="'+esc((a.codes||[]).join(', '))+'">',T('Separate codes with commas.'));
  h+=fld(T('Link (optional)'),'<input class="inp" type="url" name="source" maxlength="300" placeholder="https://" value="'+esc(a.source||'')+'">');
  h+='<div class="pnbar"><button type="submit" class="pnbtn pri"'+(BUSY?' disabled':'')+'>'+T('Save and publish')+'</button><button type="button" class="pnbtn" data-a="back">'+T('Cancel')+'</button></div></form>';
  return h;}

function anSave(f){
  var g=function(n){return String(f.elements[n].value||'').trim();},title=g('title'),bd=g('body'),dt=g('date'),ex=g('expires'),src=g('source');
  if(!title||!bd||!/^\d{4}-\d{2}-\d{2}$/.test(dt)){MSG={err:'Fill in the required fields.'};flash();return;}
  if(src&&!/^https:\/\/\S+$/.test(src)){MSG={err:'Invalid link. Use an address that starts with https://'};flash();return;}
  var L=anItems(),old=EDIT==='new'?null:L[EDIT],a=old?clone(old):{id:'an-'+Date.now().toString(36)};
  a.type=g('type')==='general'?'general':'state';
  a.title=old&&en(old.title)===title?old.title:title;   // texto igual = mantém as traduções existentes
  a.body=old&&en(old.body)===bd?old.body:bd;
  a.date=dt;
  var au=g('author');if(au)a.author=au;else delete a.author;
  if(/^\d{4}-\d{2}-\d{2}$/.test(ex))a.expires=ex;else delete a.expires;
  var cs=g('codes').split(/[,\s]+/).filter(Boolean);if(cs.length)a.codes=cs;else delete a.codes;
  if(src)a.source=src;else delete a.source;
  if(old)L[EDIT]=a;else L.push(a);
  publish('announcements',L);}

/* ---------- alianças ---------- */
function alObj(){var o=data('alliances');return o&&typeof o==='object'?o:{};}
function alList(){
  var o=alObj(),h=bar('')+meta('alliances')+'<p class="pnmeta">'+T('Times in UTC, separated by commas.')+'</p><ul class="pnl">';
  Object.keys(o).forEach(function(tag){var a=o[tag]||{};
    var s=EV.map(function(e){var l=a[e[0]];return l&&l.length?e[1]+': '+l.join(', '):'';}).filter(Boolean).join(' · ');
    h+='<li><div class="pnli"><b>'+esc(tag)+'</b><small>'+esc(s||'–')+'</small></div><div class="pnact"><button type="button" class="pnbtn" data-a="al-edit" data-t="'+esc(tag)+'">'+T('Edit')+'</button></div></li>';});
  return h+'</ul>';}

function alForm(){
  var a=alObj()[EDIT]||{},tm=function(n){return esc((a[n]||[]).join(', '));};
  var h='<form class="pnf" data-f="al" novalidate><button type="button" class="pnlink" data-a="back"><span class="pnar" aria-hidden="true">‹</span> '+T('Back')+'</button><h3>'+esc(EDIT)+'</h3>';
  h+=fld(T('Discord invite link'),'<input class="inp" type="url" name="discord" maxlength="200" placeholder="https://discord.gg/..." value="'+esc(a.discord||'')+'">');
  h+='<p class="pnmeta">'+T('Times in UTC, separated by commas.')+'</p>';
  h+=fld('Bear Trap','<input class="inp" name="bearTrap" maxlength="120" placeholder="19:00, 20:00" value="'+tm('bearTrap')+'">');
  h+=fld('Foundry Battle','<input class="inp" name="foundryBattle" maxlength="120" value="'+tm('foundryBattle')+'">');
  h+=fld(T('Foundry note'),'<input class="inp" name="foundryNote" maxlength="200" dir="auto" value="'+esc(a.foundryNote||'')+'">');
  h+=fld('Crazy Joe','<input class="inp" name="crazyJoe" maxlength="120" value="'+tm('crazyJoe')+'">');
  h+=fld('Canyon Clash','<input class="inp" name="canyonClash" maxlength="120" value="'+tm('canyonClash')+'">');
  h+=fld(T('Canyon Clash note'),'<input class="inp" name="canyonNote" maxlength="200" dir="auto" value="'+esc(a.canyonNote||'')+'">');
  h+='<div class="pnbar"><button type="submit" class="pnbtn pri"'+(BUSY?' disabled':'')+'>'+T('Save and publish')+'</button><button type="button" class="pnbtn" data-a="back">'+T('Cancel')+'</button></div></form>';
  return h;}

function times(v){var out=[],bad=null;
  String(v||'').split(/[,;\s]+/).filter(Boolean).forEach(function(x){var m=/^(\d{1,2}):(\d{2})$/.exec(x);
    if(!m||+m[1]>23||+m[2]>59){if(!bad)bad=x;return;}out.push(('0'+(+m[1])).slice(-2)+':'+m[2]);});
  return {l:out,bad:bad};}
function alSave(f){
  var g=function(n){return String(f.elements[n].value||'').trim();},o=alObj(),a=clone(o[EDIT]||{}),i,r;
  var dc=g('discord');
  if(dc&&!/^https:\/\/(discord\.gg|(www\.)?discord\.com\/invite)\/[\w-]+\/?$/.test(dc)){MSG={err:'Invalid Discord link. Use an invite like https://discord.gg/...'};flash();return;}
  a.discord=dc;
  for(i=0;i<EV.length;i++){r=times(g(EV[i][0]));if(r.bad){MSG={err:'Invalid time: {t}. Use HH:MM in UTC, for example 19:00.',v:{t:r.bad}};flash();return;}
    if(r.l.length)a[EV[i][0]]=r.l;else if(EV[i][0]==='bearTrap')a.bearTrap=[];else delete a[EV[i][0]];}
  ['foundryNote','canyonNote'].forEach(function(n){var v=g(n);if(v)a[n]=v;else delete a[n];});
  o[EDIT]=a;publish('alliances',o);}

/* ---------- histórico de versões ---------- */
function loadHist(){
  HIST=null;render();
  sb.from('site_content_history').select('id,data,edited_at,edited_by_name').eq('key',TAB).order('edited_at',{ascending:false}).limit(30)
    .then(function(r){if(r.error)throw r.error;HIST=r.data||[];render();})
    .catch(function(){HIST=[];MSG={err:'Could not load. Check your connection and try again.'};render();});}
function histView(){
  var h='<button type="button" class="pnlink" data-a="back"><span class="pnar" aria-hidden="true">‹</span> '+T('Back')+'</button><h3>'+T('Version history')+'</h3>';
  if(!HIST)return h+'<p class="pnmeta">'+T('Loading…')+'</p>';
  var L=HIST.map(function(x,i){return {i:i,t:fmt(x.edited_at),by:x.edited_by_name||'?',cur:i===0};});
  var f=window.SITE_DATA_FILE||{};if(f[TAB]!==undefined)L.push({i:'file',t:T('Original file'),by:'data/site-data.js',cur:!HIST.length});
  if(!L.length)return h+'<p class="pnmeta">'+T('No versions yet.')+'</p>';
  if(!adm())h+='<p class="pnmeta">'+T('Only admins can restore versions.')+'</p>';
  h+='<ul class="pnl">';
  L.forEach(function(x){
    h+='<li><div class="pnli"><b>'+esc(x.t)+'</b><small>'+esc(x.by)+(x.cur?' · '+T('Current'):'')+'</small></div>';
    if(x.cur||!adm())h+='';
    else if(CONF&&CONF.h===x.i)h+='<div class="pnconf" role="group"><span>'+T('Restore this version?')+'</span><button type="button" class="pnbtn pri" data-a="h-yes" data-i="'+x.i+'">'+T('Yes, restore')+'</button><button type="button" class="pnbtn" data-a="conf-no">'+T('Cancel')+'</button></div>';
    else h+='<div class="pnact"><button type="button" class="pnbtn" data-a="h-res" data-i="'+x.i+'">'+T('Restore')+'</button></div>';
    h+='</li>';});
  return h+'</ul>';}

/* ---------- eventos ---------- */
function onClick(e){
  var b=e.target.closest('[data-a]');if(!b||b.disabled)return;var a=b.getAttribute('data-a'),i=b.getAttribute('data-i');
  if(a==='close'){dlg.close();return;}
  if(a==='reload'){location.reload();return;}
  if(BUSY)return;
  if((a==='an-del'||a==='an-del-yes'||a==='h-res'||a==='h-yes')&&!adm())return;
  if(a!=='conf-no'&&a!=='an-del'&&a!=='h-res')MSG=null;
  if(a==='tab'){TAB=b.getAttribute('data-k');VIEW='list';EDIT=null;CONF=null;if(TAB==='users'){usLoad();return;}if(TAB==='stats'){stLoad();return;}}
  else if(a==='st-rng'){STD=+i;stLoad();return;}
  else if(a==='u-auto'){usSet(b.getAttribute('data-id'),{role_locked:false});return;}
  else if(a==='u-more'){usPage(false);return;}
  else if(a==='back'){VIEW=VIEW==='hist'?'list':'list';EDIT=null;CONF=null;}
  else if(a==='conf-no')CONF=null;
  else if(a==='hist'){VIEW='hist';CONF=null;loadHist();return;}
  else if(a==='h-res'){CONF={h:i==='file'?'file':+i};}
  else if(a==='h-yes'){var src=i==='file'?(window.SITE_DATA_FILE||{})[TAB]:(HIST[+i]||{}).data;if(src!==undefined)publish(TAB,clone(src));return;}
  else if(a==='an-new'){VIEW='form';EDIT='new';}
  else if(a==='an-edit'){VIEW='form';EDIT=+i;}
  else if(a==='an-del'){CONF={i:+i};}
  else if(a==='an-del-yes'){var L=anItems();L.splice(+i,1);publish('announcements',L);return;}
  else if(a==='al-edit'){VIEW='form';EDIT=b.getAttribute('data-t');}
  render();}
function onSubmit(e){
  e.preventDefault();if(BUSY)return;MSG=null;var f=e.target;
  if(f.getAttribute('data-f')==='an')anSave(f);else if(f.getAttribute('data-f')==='al')alSave(f);}

/* ---------- usuários (só admin): papel manual ou automático (Discord) ----------
   Lista paginada no servidor (lotes de USP), ordenada por papel e nome; busca por nome ou ID no servidor. */
var US=null,USQ='',USN=null,USMORE=false,USBUSY=false,USP=50,UST=null,USSEQ=0;
var UR=[['visitor','Visitor'],['member','Member'],['leader','Leader']];
var UCOLS='id,display_name,server_nick,discord_id,avatar_url,role,role_locked,discord_checked_at';
function usQuery(from){
  var q=sb.from('profiles').select(UCOLS).order('role',{ascending:false}).order('display_name',{ascending:true}).range(from,from+USP-1);
  var s=USQ.trim().replace(/[,()%*\\"]/g,'');   // caracteres especiais da sintaxe de filtro
  if(s)q=q.or('server_nick.ilike.%'+s+'%,display_name.ilike.%'+s+'%,discord_id.ilike.%'+s+'%');
  return q;}
function usCounts(){
  USN=null;
  Promise.all(['admin','leader','member','visitor'].map(function(r){
    return sb.from('profiles').select('id',{count:'exact',head:true}).eq('role',r).then(function(x){if(x.error)throw x.error;return x.count||0;});}))
    .then(function(c){USN={admin:c[0],leader:c[1],member:c[2],visitor:c[3]};var m=dlg.querySelector('#pnusn');if(m)m.innerHTML=usCountTx();})
    .catch(function(){});}
function usCountTx(){if(!USN)return T('Loading…');return ['admin','leader','member','visitor'].map(function(r){return T(r.charAt(0).toUpperCase()+r.slice(1))+': '+USN[r];}).join(' · ');}
function usLoad(){US=null;USMORE=false;render();usCounts();usPage(true);}
function usPage(reset){
  if(USBUSY&&!reset)return;USBUSY=true;var seq=++USSEQ,from=reset?0:(US||[]).length;
  usQuery(from).then(function(r){if(seq!==USSEQ)return;if(r.error)throw r.error;var L=r.data||[];
      US=reset?L:(US||[]).concat(L);USMORE=L.length===USP;USBUSY=false;usList();})
    .catch(function(){if(seq!==USSEQ)return;USBUSY=false;if(!US)US=[];MSG={err:'Could not load. Check your connection and try again.'};usList();flash();});}
function usRow(u){
  var nm=u.server_nick||u.display_name||'?',ck=u.discord_checked_at;
  var l1=(u.server_nick?T('Discord: {name}',{name:u.display_name||'?'})+' · ':'')+(u.discord_id||'');
  var l2=!ck?T('Never checked'):(u.server_nick?'':T('No nickname in the State #1343 server')+' · ')+T('Last check: {date}',{date:fmt(ck)});
  var who='<div class="pnus"><img src="'+esc(u.avatar_url||'')+'" alt="" referrerpolicy="no-referrer" loading="lazy" onerror="this.style.visibility=\'hidden\'"><div class="pnli"><b dir="auto">'+esc(nm)+'</b><small dir="auto">'+esc(l1)+'</small><small>'+esc(l2)+'</small></div></div>';
  var ctl;
  if(u.role==='admin')ctl='<span class="acr acr-admin">'+T('Admin')+'</span>';
  else if(!adm())ctl='<span class="acr acr-'+esc(u.role)+'">'+T(((UR.filter(function(r){return r[0]===u.role;})[0])||[0,u.role])[1])+'</span><div class="pnucs"><span class="pntag'+(u.role_locked?'':' auto')+'">'+T(u.role_locked?'Manual':'Automatic (Discord)')+'</span></div>';
  else ctl='<select class="inp pnsel" data-u="'+esc(u.id)+'" aria-label="'+esc(T('Role')+': '+nm)+'">'+UR.map(function(r){return '<option value="'+r[0]+'"'+(u.role===r[0]?' selected':'')+'>'+T(r[1])+'</option>';}).join('')+'</select>'+
    '<div class="pnucs">'+(u.role_locked
      ?'<span class="pntag" title="'+esc(T('Set manually. The Discord check will not change it.'))+'">'+T('Manual')+'</span><button type="button" class="pnlink pnsm" data-a="u-auto" data-id="'+esc(u.id)+'">'+T('Use Discord role')+'</button>'
      :'<span class="pntag auto">'+T('Automatic (Discord)')+'</span>')+'</div>';
  return '<li class="pnurow">'+who+'<div class="pnuc">'+ctl+'</div></li>';}
function usListHtml(){
  if(!US)return '<p class="pnmeta">'+T('Loading…')+'</p>';
  var h='<ul class="pnl" id="pnusl">'+(US.length?US.map(usRow).join(''):'<li><span class="pnmeta">'+T('No users found.')+'</span></li>')+'</ul>';
  if(USMORE)h+='<div class="pnmore" id="pnusm"><button type="button" class="pnbtn" data-a="u-more"'+(USBUSY?' disabled':'')+'>'+T(USBUSY?'Loading…':'Load more')+'</button></div>';
  return h;}
/* atualiza só a lista (mantém o foco na busca) e observa o fim para carregar o próximo lote */
function usList(){
  var w=dlg&&dlg.querySelector('#pnusw');if(!w)return;w.innerHTML=usListHtml();
  usNear();}
/* perto do fim da rolagem (ou lista curta demais para rolar): carrega o próximo lote */
function usNear(){
  var b=dlg&&dlg.querySelector('.pnb');if(!b||TAB!=='users'||!USMORE||USBUSY)return;
  if(b.scrollTop+b.clientHeight>=b.scrollHeight-250)usPage(false);}
function usView(){
  var h='<p class="pnmeta" id="pnusn">'+usCountTx()+'</p>';
  if(adm())h+='<p class="pnmeta">'+T('Changing a role here sets it manually: the Discord check at login will no longer change it.')+'</p>';
  h+='<input class="inp pnsrch" id="pnus" type="search" autocomplete="off" placeholder="'+esc(T('Search by nickname, Discord name or ID'))+'" value="'+esc(USQ)+'">';
  setTimeout(usList,0);
  return h+'<div id="pnusw">'+usListHtml()+'</div>';}
function usSearch(v){USQ=v;clearTimeout(UST);UST=setTimeout(function(){US=null;USMORE=false;usList();usPage(true);},300);}
function usSet(id,ch){
  if(BUSY||!adm())return;BUSY=true;MSG=null;flash();
  var old=null;(US||[]).forEach(function(u){if(u.id===id)old=u.role;});
  sb.from('profiles').update(ch).eq('id',id).select('id,role,role_locked').single()
    .then(function(r){if(r.error)throw r.error;
      US.forEach(function(u){if(u.id===id){u.role=r.data.role;u.role_locked=r.data.role_locked;}});
      if(USN&&old&&old!==r.data.role){USN[old]--;USN[r.data.role]++;}
      BUSY=false;MSG={saved:ch.role_locked===false?'The role will be updated from Discord at the next login.':'Saved.'};
      var m=dlg.querySelector('#pnusn');if(m)m.innerHTML=usCountTx();usList();flash();})
    .catch(function(){BUSY=false;MSG={err:'Could not save. Check your connection and try again.'};usList();flash();});}

window.svsPanel={open:open,render:render};
})();
