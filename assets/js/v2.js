/* V2: calm scroll entrance and the sand line. Without this file everything simply stays visible. */
(function(){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var root=document.documentElement, vh=window.innerHeight;
  root.classList.add('v2-js');
  var els=[].slice.call(document.querySelectorAll('.card,.art__grid>*,.about__grid>*,.plan,.phead,.perf__head,.price__head,.svc-section,.svc-band,.svc-gallery-item'));
  els=els.filter(function(e){return e.getBoundingClientRect().top>vh*.9;});
  els.forEach(function(e){e.classList.add('rv');});
  els=els.concat([].slice.call(document.querySelectorAll('.sandline')));
  var io=new IntersectionObserver(function(list){
    list.forEach(function(x){if(x.isIntersecting){x.target.classList.add('is-in');io.unobserve(x.target);}});
  },{rootMargin:'0px 0px -8% 0px',threshold:0});
  els.forEach(function(e){io.observe(e);});
})();
