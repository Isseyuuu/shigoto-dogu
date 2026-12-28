// スクロールの動き。JSが無い・動きを減らす設定の人には、完成した状態をそのまま見せる
(function(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
  var root=document.documentElement;root.classList.add('js');
  document.querySelectorAll('.article h2').forEach(function(h){var s=document.createElement('span');s.className='mk';while(h.firstChild)s.appendChild(h.firstChild);h.appendChild(s)});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.rise,.article h2').forEach(function(e){io.observe(e)});
  var tidy=document.querySelector('.tidy'),steps=document.querySelectorAll('.steps li'),bar=null,wait=false;
  if(document.querySelector('.article')){bar=document.createElement('div');bar.className='progress';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar)}
  function draw(){wait=false;var y=scrollY,vh=innerHeight;
    if(!bar)root.style.setProperty('--sy',y);
    else bar.style.setProperty('--read',Math.min(1,y/Math.max(1,root.scrollHeight-vh)));
    if(tidy){var r=tidy.getBoundingClientRect(),q=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-vh)));
      tidy.style.setProperty('--p',Math.min(1,q/.85));
      var n=Math.min(steps.length-1,Math.floor(q*steps.length));steps.forEach(function(s,i){s.classList.toggle('on',i===n)})}}
  function ask(){if(!wait){wait=true;requestAnimationFrame(draw)}}
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);draw();
})();
