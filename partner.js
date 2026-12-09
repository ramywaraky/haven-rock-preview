/* Haven Rock header: "In Partnership With" + Prudential logo beside the Haven Rock logo. */
(function(){
var base=(document.querySelector('base')||{}).href||'/';
var LOGO=new URL('brand/prudential-logo.svg',base).href;
function add(){
 document.documentElement.classList.add('pru-hdc');
 [].forEach.call(document.querySelectorAll('header a[aria-label="Haven Rock home"]>span'),function(sp){
  if(sp.querySelector('.pru-hd2'))return;
  var e=document.createElement('span');e.className='pru-hd pru-hd2';
  e.innerHTML='<i></i><span><small>In Partnership With</small><img src="'+LOGO+'" alt="Prudential"></span>';
  sp.appendChild(e);
 });
}
function start(){add();setInterval(add,500);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
