/* Carregador de conteúdo: busca no Supabase o que foi publicado pelo painel (tabela site_content)
   e sobrepõe às seções de data/site-data.js ANTES de iniciar o app.js.
   Se o Supabase demorar (> 2,5 s) ou falhar, usa a última cópia guardada no navegador ou o arquivo. */
(function(){
var API='https://alxggpqyxzofxljgppfo.supabase.co/rest/v1/site_content?select=key,data',
    KEY='sb_publishable_xJ5DdhppiWiJ_6fDftB8vQ_6A1bOZbX', // chave pública (publishable)
    CK='svs-content',me=document.currentScript,done=false;
var m=/[?&]v=([^&]+)/.exec(me&&me.src||'');window.SVS_V=m?m[1]:'';
var base={};try{var sd=window.SITE_DATA||{};Object.keys(sd).forEach(function(k){base[k]=sd[k];});}catch(e){}
window.SITE_DATA_FILE=base; // cópia do arquivo original (o painel usa quando ainda não há nada publicado)

function apply(rows){
  if(!Array.isArray(rows))return;var sd=window.SITE_DATA=window.SITE_DATA||{};
  rows.forEach(function(r){if(r&&typeof r.key==='string'&&r.data!=null)sd[r.key]=r.data;});}
function start(){
  if(done)return;done=true;
  String(me&&me.getAttribute('data-load')||'').split(/\s+/).filter(Boolean).forEach(function(src){
    var s=document.createElement('script');s.src=src;s.async=false;document.body.appendChild(s);});}
function cached(){try{return JSON.parse(localStorage.getItem(CK)||'null');}catch(e){return null;}}

/* contagem anônima de visitas: código aleatório por navegador (sem nome, e-mail ou IP); só no domínio oficial e sem robôs */
function track(){
  try{
    if(location.hostname!=='state1343.com'||navigator.webdriver||/bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(navigator.userAgent))return;
    var id=localStorage.getItem('svs-vid');
    if(!/^[0-9a-f-]{36}$/.test(id||'')){
      id=crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,function(c){return (c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16);});
      localStorage.setItem('svs-vid',id);}
    fetch(API.split('/rest/')[0]+'/rest/v1/rpc/track_visit',{method:'POST',keepalive:true,
      headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({p_vid:id,p_tz:tz(),p_lang:window.LNG||localStorage.getItem('svs-lang')||'en',p_blang:String(navigator.language||'').toLowerCase().split('-')[0]||null})}).catch(function(){});
  }catch(e){}}
function tz(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||null;}catch(e){return null;}}
setTimeout(track,3000); // espera o app.js definir o idioma (window.LNG)

if(!window.fetch){apply(cached());start();return;}
var t=setTimeout(function(){apply(cached());start();},2500);
fetch(API,{headers:{apikey:KEY},cache:'no-store'})
  .then(function(r){if(!r.ok)throw r;return r.json();})
  .then(function(rows){try{localStorage.setItem(CK,JSON.stringify(rows));}catch(e){} /* guarda mesmo se chegou atrasado */
    if(done)return;clearTimeout(t);apply(rows);start();})
  .catch(function(){if(done)return;clearTimeout(t);apply(cached());start();});
})();
