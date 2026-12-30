// 動き: 霧から浮かぶ文字、写真の奥行き、読んだ量の線。JSが無い・動きを減らす設定の人には完成した状態を見せる
(function(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
  var root=document.documentElement;root.classList.add('js');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
  document.querySelectorAll('[data-mist]').forEach(function(e){io.observe(e)});
  var photos=[].slice.call(document.querySelectorAll('[data-parallax]')),bar=null,wait=false;
  if(document.querySelector('.article')){bar=document.createElement('div');bar.className='progress';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar)}
  function draw(){wait=false;var vh=innerHeight;
    photos.forEach(function(p){var r=p.closest('.scene').getBoundingClientRect();if(r.bottom<0||r.top>vh)return;
      p.style.transform='translateY('+(-10.5*Math.min(1,Math.max(0,(vh-r.top)/(vh+r.height))))+'%)'});
    if(bar)bar.style.setProperty('--read',Math.min(1,scrollY/Math.max(1,root.scrollHeight-vh)))}
  function ask(){if(!wait){wait=true;requestAnimationFrame(draw)}}
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);draw();
})();
