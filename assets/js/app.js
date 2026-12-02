document.addEventListener('DOMContentLoaded',function(){
  var b=document.getElementById('burger'),n=document.getElementById('nav');
  if(b&&n){b.addEventListener('click',function(){n.classList.toggle('open');b.classList.toggle('act')});}
  var y=document.getElementById('year');if(y){y.textContent=new Date().getFullYear();}
  var rv=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    rv.forEach(function(el){io.observe(el)});
  } else {rv.forEach(function(el){el.classList.add('in')});}
});
