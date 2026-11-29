/* SOT — TRAVA DE SENHA dos programas (v92): esta página só abre depois da senha do app. Antes estava colada em 15 páginas.
   Carregar como PRIMEIRO script do <head> (bloqueia antes de desenhar). A volta é para o index.html ao lado deste arquivo. */
(function(){var ok=false;try{ok=sessionStorage.getItem('sot-ok')==='1'&&Date.now()-(+localStorage.getItem('sot-ult')||0)<15*60000;}catch(e){}
if(window.top===window&&!ok){var s=document.currentScript;location.replace(new URL('index.html',(s&&s.src)||location.href).href);return;}
var u=0;function m(){var n=Date.now();if(n-u>20000){u=n;try{localStorage.setItem('sot-ult',String(n));}catch(e){}}}
['pointerdown','keydown','touchstart'].forEach(function(ev){document.addEventListener(ev,m,{capture:true,passive:true});});})();
