/* Instalar como app (PWA): registra o service worker e mostra o botão "Install app" no rodapé.
   Android/Chrome/Edge: abre o pedido de instalação. iPhone/iPad: mostra a instrução "Compartilhar → Tela de Início". */
(function(){
  var b=document.getElementById('pwab'),h=document.getElementById('pwah'),dp=null;
  var st=window.matchMedia&&matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))
    window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});});
  if(!b||st)return;
  var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;b.hidden=false;});
  window.addEventListener('appinstalled',function(){dp=null;b.hidden=true;if(h)h.hidden=true;});
  if(ios)b.hidden=false;
  b.onclick=function(){
    if(dp){dp.prompt();dp.userChoice.then(function(){dp=null;b.hidden=true;});}
    else if(h)h.hidden=!h.hidden;};
})();
