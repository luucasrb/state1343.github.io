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

if(!window.fetch){apply(cached());start();return;}
var t=setTimeout(function(){apply(cached());start();},2500);
fetch(API,{headers:{apikey:KEY},cache:'no-store'})
  .then(function(r){if(!r.ok)throw r;return r.json();})
  .then(function(rows){try{localStorage.setItem(CK,JSON.stringify(rows));}catch(e){} /* guarda mesmo se chegou atrasado */
    if(done)return;clearTimeout(t);apply(rows);start();})
  .catch(function(){if(done)return;clearTimeout(t);apply(cached());start();});
})();
