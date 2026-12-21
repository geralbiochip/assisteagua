(function(){
'use strict';
var FIELD='input,textarea,select,[contenteditable="true"]';
function inField(t){return !!(t&&t.closest&&t.closest(FIELD));}
function stop(e){e.preventDefault();}
document.addEventListener('contextmenu',function(e){if(!inField(e.target))stop(e);},true);
document.addEventListener('dragstart',function(e){if(!inField(e.target))stop(e);},true);
document.addEventListener('selectstart',function(e){if(!inField(e.target))stop(e);},true);
document.addEventListener('copy',function(e){if(!inField(e.target))stop(e);},true);
document.addEventListener('cut',function(e){if(!inField(e.target))stop(e);},true);
document.addEventListener('keydown',function(e){
 if(!(e.ctrlKey||e.metaKey)||e.altKey)return;
 var k=(e.key||'').toLowerCase();
 if((k==='s'||k==='u'||k==='a'||k==='c'||k==='x')&&!inField(e.target))stop(e);
},true);
document.addEventListener('selectionchange',function(){
 var s=window.getSelection&&window.getSelection();
 if(!s||s.isCollapsed||!s.rangeCount)return;
 var a=s.anchorNode&&(s.anchorNode.nodeType===1?s.anchorNode:s.anchorNode.parentElement);
 if(!inField(a))s.removeAllRanges();
});
document.addEventListener('mousedown',function(e){if(e.button===2&&!inField(e.target))stop(e);},true);
document.addEventListener('auxclick',function(e){if(e.button===2&&!inField(e.target))stop(e);},true);
function hardenMedia(){
 var i,v=document.getElementsByTagName('video'),m=document.getElementsByTagName('img');
 for(i=0;i<v.length;i++){v[i].setAttribute('controlslist','nodownload noplaybackrate');v[i].setAttribute('disablepictureinpicture','');v[i].setAttribute('disableremoteplayback','');}
 for(i=0;i<m.length;i++){m[i].setAttribute('draggable','false');}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hardenMedia);else hardenMedia();
window.addEventListener('load',hardenMedia);
})();
