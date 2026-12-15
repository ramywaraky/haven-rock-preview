/* Haven Rock: Reels video section on the home page (swipe row of reels). */
(function(){
var base=(document.querySelector('base')||{}).href||'/';
var bp=new URL(base,location.href).pathname.replace(/\/$/,'');
function route(){var p=location.pathname;if(bp&&p.indexOf(bp)===0)p=p.slice(bp.length);return p.replace(/\/+$/,'')||'/';}
var MONO=new URL('brand/hr-monogram.png',base).href;
var MED=function(f){return new URL('media/'+f,base).href};
var R=[
 ['Retirement Planning','a','reel-1'],['Retirement Planning','d','reel-2'],
 ['Business Succession','b','reel-3'],['Retirement Planning','c','reel-4'],
 ['Wealth Management','e','reel-5']
];
var PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
var ICON='<svg viewBox="0 0 24 24" aria-hidden="true" class="rl-ic"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3 8.5h18M8.5 3l3 5.5M14.5 3l3 5.5"/><path d="M10 12v5l4.3-2.5z" class="f"/></svg>';
function card(r,i,cls){
 return '<button type="button" class="rl-card rl-t'+r[1]+(cls?' '+cls:'')+'" data-i="'+i+'" aria-label="Play reel: '+r[0]+'">'+
  (r[2]?'<img class="rl-pos" src="'+MED(r[2]+'.jpg')+'" alt="" loading="lazy"><video class="rl-vid" muted playsinline loop preload="none" src="'+MED(r[2]+'.mp4')+'"></video>':'<span class="rl-mono"><img src="'+MONO+'" alt=""></span>')+ICON+
  '<span class="rl-play">'+PLAY+'</span>'+
  '<span class="rl-cap"><small>Reel</small><b>'+r[0]+'</b></span></button>';
}
function head(extra){
 return '<p class="rl-eb">Video Insights</p><h2 class="rl-h2">Watch. Learn. Plan.</h2>'+
 '<p class="rl-lead">Short videos on the planning topics we help clients think through.</p>'+(extra||'');
}
function headC(){
 var w=['Beyond','the','Numbers.'];
 return '<div class="mx-auto max-w-2xl text-center"><p class="eyebrow mb-3"><span class="eyebrow-in" style="--d:0ms">Wealth in Focus</span></p>'+
  '<h2 class="text-h2">'+w.map(function(x,i){var t=i===w.length-1?'<span class="shine">'+x+'</span>':x;return '<span><span class="word"><span style="--d:'+(120+i*70)+'ms">'+t+'</span></span>'+(i<w.length-1?' ':'')+'</span>'}).join('')+'</h2>'+
  '<p class="mt-4 text-lead text-ink-600">Short videos on the planning services we offer, and the people and life moments behind every decision.</p></div>';
}
var ARW='<div class="rl-arw"><button type="button" class="rl-prev" aria-label="Previous reels"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="rl-next" aria-label="Next reels"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>';
var BUILD={
 R1:function(){
  return '<div class="container-site">'+headC()+'<div class="rl-top">'+ARW+'</div>'+
   '<div class="rl-row">'+R.map(function(r,i){return card(r,i)}).join('')+'</div></div>';
 }
};
function lightbox(i){
 var r=R[i],d=document.createElement('div');d.className='rl-lb';
 d.innerHTML='<div class="rl-lb-in" role="dialog" aria-label="'+r[0]+'"><button type="button" class="rl-x" aria-label="Close">×</button>'+
  (r[2]?'<div class="rl-lb-v rl-real"><video controls autoplay playsinline poster="'+MED(r[2]+'.jpg')+'" src="'+MED(r[2]+'.mp4')+'"></video></div></div>':'<div class="rl-lb-v rl-t'+r[1]+'"><span class="rl-mono"><img src="'+MONO+'" alt=""></span><span class="rl-play big">'+PLAY+'</span><span class="rl-cap"><small>Reel</small><b>'+r[0]+'</b></span><span class="rl-lb-n">The video plays here</span></div></div>');
 function close(){d.remove();document.removeEventListener('keydown',esc)}
 function esc(e){if(e.key==='Escape')close()}
 d.onclick=function(e){if(e.target===d||e.target.closest('.rl-x'))close()};
 document.addEventListener('keydown',esc);document.body.appendChild(d);
}
function hov(s){
 if(!matchMedia('(hover:hover)').matches)return;
 s.addEventListener('mouseover',function(e){var c=e.target.closest('.rl-card'),v=c&&c.querySelector('.rl-vid');if(v&&v.paused){v.preload='auto';v.play().then(function(){c.classList.add('vp')}).catch(function(){})}});
 s.addEventListener('mouseout',function(e){var c=e.target.closest('.rl-card'),v=c&&c.querySelector('.rl-vid');if(v&&!c.contains(e.relatedTarget)){v.pause();c.classList.remove('vp')}});
}
function wire(s){hov(s);(function(){var row=s.querySelector('.rl-row');function fit(){if(row)s.classList.toggle('rl-fit',row.scrollWidth<=row.clientWidth+2)}fit();addEventListener('resize',fit);setTimeout(fit,600)})();
 s.addEventListener('click',function(e){
  var c=e.target.closest('.rl-card');if(c){e.preventDefault();[].forEach.call(s.querySelectorAll('.rl-vid'),function(v){v.pause()});lightbox(+c.dataset.i);return;}
  var a=e.target.closest('.rl-prev,.rl-next');if(a){var row=s.querySelector('.rl-row'),w=row.querySelector('.rl-card').offsetWidth+18;row.scrollBy({left:a.classList.contains('rl-next')?w*2:-w*2,behavior:'smooth'});}
 });
}
function apply(){
 var have=document.querySelector('.rl-sec');
 if(route()!=='/'){if(have)have.remove();return;}
 if(have)return;
 var t=document.getElementById('difference-title'),after=t&&t.closest('main>section');
 if(!after)return;
 var s=document.createElement('section');s.className='rl-sec rl-r1';s.setAttribute('aria-label','Wealth in Focus');s.setAttribute('data-inview','false');if('IntersectionObserver' in window)new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){s.setAttribute('data-inview','true');o.disconnect()}})},{threshold:.2}).observe(s);else s.setAttribute('data-inview','true');
 s.innerHTML=BUILD.R1();after.after(s);wire(s);
}
function start(){apply();setInterval(apply,500);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
