(function(){
'use strict';
var T={pt:'Descarregar suporte remoto (AnyDesk)',en:'Download remote support (AnyDesk)',es:'Descargar soporte remoto (AnyDesk)',fr:'Télécharger l’assistance à distance (AnyDesk)'};
function add(){
 var lang=(document.documentElement.lang||'pt').slice(0,2).toLowerCase();
 var ul=document.querySelector('section[aria-labelledby="sf-useful-title"] ul');
 if(!ul||ul.querySelector('[data-anydesk]'))return;
 var li=document.createElement('li'),a=document.createElement('a');
 a.href='https://download.anydesk.com/AnyDesk.exe';a.rel='noopener noreferrer';a.setAttribute('data-anydesk','');
 a.textContent=T[lang]||T.pt;li.appendChild(a);ul.appendChild(li);
}
function start(){
 add();
 if(window.MutationObserver){
  var mo=new MutationObserver(add);
  mo.observe(document.documentElement,{childList:true,subtree:true});
  setTimeout(function(){mo.disconnect();},10000);
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
window.addEventListener('load',add);
})();
