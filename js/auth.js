/* Login com Discord via Supabase.
   A biblioteca supabase-js só é baixada quando necessário (sessão salva, retorno do Discord ou clique em "Log in"). */
(function(){
var SB_URL='https://alxggpqyxzofxljgppfo.supabase.co',
    SB_KEY='sb_publishable_xJ5DdhppiWiJ_6fDftB8vQ_6A1bOZbX', // chave pública (publishable)
    SK='sb-alxggpqyxzofxljgppfo-auth-token',
    LIB='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
var sb=null,ld=null,U=null,P=null,ST='out',ERR='',BUSY=false;
var btn=document.getElementById('tlg'),pnl=document.getElementById('acp');
if(!btn||!pnl)return;
function T(k,v){return window._t?_t(k,v):k;}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function has(k){try{return !!localStorage.getItem(k);}catch(e){return false;}}

/* retorno do Discord: ?code=... (sucesso) ou ?error=... / #error=... (falha) */
var qs=new URLSearchParams(location.search),hs=new URLSearchParams(location.hash.replace(/^#/,''));
var BACK=qs.has('code'),FAIL=qs.has('error')||hs.has('error_description');
function cleanUrl(){try{history.replaceState(null,'',location.pathname+(hs.has('error_description')?'':location.hash));}catch(e){}}
if(FAIL){ERR=T('Login failed. Please try again.');cleanUrl();}

function lib(){
  if(ld)return ld;
  ld=new Promise(function(ok,no){
    var s=document.createElement('script');s.src=LIB;s.async=true;
    s.onload=function(){try{
      sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{flowType:'pkce',detectSessionInUrl:true,persistSession:true,autoRefreshToken:true}});
      sb.auth.onAuthStateChange(function(ev,ses){setTimeout(function(){onSess(ses);},0);});
      ok(sb);}catch(e){no(e);}};
    s.onerror=function(){no(new Error('lib'));};
    document.head.appendChild(s);});
  ld.catch(function(){ld=null;});
  return ld;}

function onSess(ses){
  if(BACK){BACK=false;cleanUrl();}
  var u=ses&&ses.user||null;
  if(!u){U=null;P=null;ST='out';render();return;}
  var same=U&&U.id===u.id;U=u;ST='in';
  if(!same){P=null;render();
    sync(ses).then(function(){return prof(u);});}
  else render();}
/* papel conferido no Discord pela Edge Function (só logo após o login, quando existe provider_token) */
function sync(ses){var pt=ses.provider_token,k=pt?pt.slice(-16):'',old='';
  try{old=localStorage.getItem('svs-dsync')||'';}catch(e){}
  if(!pt||k===old)return Promise.resolve();
  return sb.functions.invoke('discord-sync',{body:{provider_token:pt}})
    .then(function(r){if(!r.error){try{localStorage.setItem('svs-dsync',k);}catch(e){}}})
    .catch(function(){});}
function prof(u){return sb.from('profiles').select('role,display_name,server_nick,avatar_url').eq('id',u.id).maybeSingle()
  .then(function(r){if(U&&U.id===u.id){P=r.data||{};render();}},function(){if(U&&U.id===u.id){P={};render();}});}

/* nome exibido: apelido no servidor do estado; se não houver, o nome do Discord */
function meta(){var m=U&&U.user_metadata||{};
  return{name:(P&&P.server_nick)||(P&&P.display_name)||(m.custom_claims&&m.custom_claims.global_name)||m.full_name||m.name||'Discord',
         av:(P&&P.avatar_url)||m.avatar_url||'',role:(P&&P.role)||'visitor'};}
var ROLE={visitor:'Visitor',member:'Member',leader:'Leader',admin:'Admin'};

function render(){
  if(WD){if(ST==='in')wlClose();else wlFill();}
  var i=meta(),img=btn.querySelector('.tav'),nm=btn.querySelector('.tnm'),lbl;
  btn.classList.toggle('in',ST==='in');
  btn.classList.toggle('hav',ST==='in'&&!!i.av);
  if(ST==='in'&&i.av){if(!img){img=document.createElement('img');img.className='tav';img.alt='';img.referrerPolicy='no-referrer';
      img.onerror=function(){img.remove();btn.classList.remove('hav');};btn.insertBefore(img,btn.firstChild);}
    if(img.getAttribute('src')!==i.av)img.src=i.av;}
  else if(img)img.remove();
  if(ST==='in'){if(!nm){nm=document.createElement('b');nm.className='tnm';nm.setAttribute('aria-hidden','true');
      nm.innerHTML='<i class="tnn" dir="auto"></i><i class="tnr"></i>';btn.appendChild(nm);}
    nm.firstChild.textContent=i.name;
    nm.lastChild.textContent=P?T(ROLE[i.role]||'Visitor'):'';  // papel só depois de carregar o perfil
    nm.lastChild.className='tnr tnr-'+(P?i.role:'');}
  else if(nm)nm.remove();
  lbl=ST==='in'?T('Account')+': '+i.name+(P?' ('+T(ROLE[i.role]||'Visitor')+')':''):T('Login');
  btn.setAttribute('aria-label',lbl);btn.setAttribute('title',lbl);
  btn.classList.toggle('err',!!ERR&&ST!=='in');
  if(window.lkAuth)lkAuth(ST==='in'?(P?(P.role||'visitor'):'pending'):null);
  if(!pnl.hidden)panel();}

function panel(){
  var i=meta(),dc=document.querySelector('.tdc svg'),h='<div class="agh"><h2>'+T('Account')+'</h2><button type="button" class="agx" id="acx" aria-label="'+T('Close')+'">×</button></div>';
  if(ST==='in'){
    h+='<div class="acu">'+(i.av?'<img src="'+esc(i.av)+'" alt="" referrerpolicy="no-referrer">':'<span class="acph" aria-hidden="true"></span>')+
       '<div><b>'+esc(i.name)+'</b><span class="acr acr-'+esc(i.role)+'">'+T(ROLE[i.role]||'Visitor')+'</span></div></div>'+
       (P&&(i.role==='leader'||i.role==='admin')?'<button type="button" class="acb acpn" id="acpn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg><span>'+T('Panel')+'</span></button>':'')+
       '<button type="button" class="acb acso" id="aco"'+(BUSY?' disabled':'')+'>'+T('Sign out')+'</button>';
  }else{
    h+='<p class="acn">'+T('Sign in with your Discord account.')+'</p>'+
       (ERR?'<p class="acerr" role="alert">'+esc(ERR)+'</p>':'')+
       '<button type="button" class="acb acd" id="aci"'+(BUSY?' disabled':'')+'>'+(dc?dc.outerHTML:'')+'<span>'+T('Log in with Discord')+'</span></button>';}
  pnl.innerHTML=h;pnl.setAttribute("aria-label",T("Account"));
  document.getElementById('acx').onclick=function(){toggle(false,true);};
  var a=document.getElementById('aci'),o=document.getElementById('aco');
  if(a)a.onclick=login;if(o)o.onclick=logout;
  var pn=document.getElementById('acpn');if(pn)pn.onclick=openPanel;}
/* painel de edição (leader/admin): carregado só quando aberto */
var PLD=null;
function openPanel(){toggle(false);
  if(!PLD)PLD=new Promise(function(ok,no){var s=document.createElement('script');s.src='js/panel.js?v='+(window.SVS_V||'');s.onload=ok;s.onerror=function(){PLD=null;no();};document.head.appendChild(s);});
  PLD.then(function(){if(window.svsPanel)svsPanel.open();});}

function login(){BUSY=true;ERR='';panel();
  lib().then(function(c){return c.auth.signInWithOAuth({provider:'discord',options:{redirectTo:location.origin+location.pathname,scopes:'guilds.members.read'}});})
    .then(function(r){if(r&&r.error)throw r.error;})
    .catch(function(){BUSY=false;ERR=T('Login failed. Please try again.');render();panel();});}
function logout(){BUSY=true;panel();
  lib().then(function(c){
      /* avisa a função (alerta "saiu") antes de encerrar a sessão; no máximo 3 s de espera */
      var ping=c.functions.invoke('discord-sync',{body:{action:'logout'}}).catch(function(){});
      return Promise.race([ping,new Promise(function(r){setTimeout(r,3000);})]).then(function(){return c.auth.signOut();});})
    .catch(function(){}).then(function(){BUSY=false;U=null;P=null;ST='out';render();toggle(false,true);});}

function pos(){if(pnl.hidden)return;var t=document.getElementById('top'),vw=document.documentElement.clientWidth,w=pnl.offsetWidth,br=btn.getBoundingClientRect(),tl=t.getBoundingClientRect().left;
  pnl.style.left=(Math.min(Math.max(8,br.right-w),Math.max(8,vw-w-8))-tl)+'px';}
function toggle(on,focus){
  if(on){['agToggle','spToggle','hgToggle','anToggle'].forEach(function(f){if(typeof window[f]==='function')window[f](false);});}
  pnl.hidden=!on;btn.setAttribute('aria-expanded',String(on));
  if(on){panel();pos();var x=document.getElementById('aci')||document.getElementById('acx');if(x)x.focus();}
  else if(focus)btn.focus();}
btn.onclick=function(){toggle(pnl.hidden);};
window.addEventListener('resize',pos);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pnl.hidden)toggle(false,true);});
document.addEventListener('click',function(e){if(pnl.hidden)return;if(e.target.isConnected&&!e.target.closest('#acp')&&!e.target.closest('#tlg'))toggle(false);});

window.acRender=render; // chamado pelo app.js ao trocar de idioma
window.SB_AUTH={client:function(){return lib();},login:login,name:function(){return ST==='in'?meta().name:'';},user:function(){return U;},role:function(){return ST==='in'?meta().role:null;}};

/* ---- convite para entrar com Discord (modal) ----
   Só aparece para quem NÃO está logado, depois de 1,5 s na página e após a primeira interação (rolagem, toque, tecla):
   assim não atrapalha quem acabou de chegar nem robôs de busca. "Maybe later"/× esconde só nesta visita;
   marcar "Don't show again this week" esconde por 7 dias (localStorage 'svs-wel'). */
var WK='svs-wel',WS='svs-wel-s',WD=null,WREADY=false,WOFF=false;
function wlSkip(){try{return +localStorage.getItem(WK)>Date.now()||!!sessionStorage.getItem(WS);}catch(e){return true;}}
function wlFill(){
  var dc=document.querySelector('.tdc svg'),pw=WD.querySelector('#wlw'),ck=!!(pw&&pw.checked);
  WD.setAttribute('aria-label',T('Welcome to State #1343'));
  WD.innerHTML='<button type="button" class="agx wlx" id="wlx" aria-label="'+T('Close')+'">×</button>'+
    '<div class="wlh"><h2 id="wlt">'+T('Welcome to State #1343')+'</h2></div>'+
    '<p class="wlp">'+T('Log in with Discord to unlock the parts of the site made for our players.')+'</p>'+
    '<ul class="wlu"><li>'+T('My rally and the Full guide, made for State #1343 members')+'</li><li>'+T('Your role is set automatically from our Discord server')+'</li><li>'+T('We never post anything on your behalf')+'</li></ul>'+
    '<button type="button" class="acb acd" id="wlg">'+(dc?dc.outerHTML:'')+'<span>'+T('Log in with Discord')+'</span></button>'+
    '<label class="wlk"><input type="checkbox" id="wlw"> <span>'+T("Don't show again this week")+'</span></label>'+
    '<button type="button" class="wlb" id="wll">'+T('Maybe later')+'</button>';
    if(ck)WD.querySelector('#wlw').checked=true;
  WD.querySelector('#wlx').onclick=WD.querySelector('#wll').onclick=function(){wlClose();};
  WD.querySelector('#wlg').onclick=function(){wlClose();login();};}
function wlClose(){
  if(!WD)return;var w=WD.querySelector('#wlw');
  try{sessionStorage.setItem(WS,'1');if(w&&w.checked)localStorage.setItem(WK,String(Date.now()+7*864e5));}catch(e){}
  var d=WD;WD=null;WOFF=true;if(d.open)d.close();d.remove();}
function wlTry(){
  if(!WREADY||WOFF||WD)return;
  if(ST==='in'||has(SK)||BACK||FAIL||wlSkip()||typeof HTMLDialogElement==='undefined'){WOFF=true;return;}
  if(document.querySelector('dialog[open]')||!pnl.hidden)return; // outra janela aberta: tenta na próxima interação
  WD=document.createElement('dialog');WD.className='gdm wlm';WD.setAttribute('aria-labelledby','wlt');
  WD.addEventListener('cancel',function(e){e.preventDefault();wlClose();});
  document.body.appendChild(WD);wlFill();WD.showModal();var g=WD.querySelector('#wlg');if(g)g.focus();}
['pointerdown','keydown','scroll','touchstart'].forEach(function(n){window.addEventListener(n,wlTry,{passive:true});});
setTimeout(function(){WREADY=true;},1500);

render();
if(BACK||has(SK))lib().catch(function(){});
if(FAIL)toggle(true);
})();
