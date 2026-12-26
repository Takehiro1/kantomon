var root=document.documentElement,lang=document.getElementById('lang'),menu=document.getElementById('menu'),nav=document.getElementById('nav');
function setLang(l){root.lang=l;lang.textContent=l==='ja'?'English':'日本語'}
function setMenu(o){nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)}
lang.onclick=function(){setLang(root.lang==='ja'?'en':'ja');try{localStorage.setItem('lang',root.lang)}catch(e){}};
menu.onclick=function(){setMenu(!nav.classList.contains('open'))};
nav.onclick=function(e){if(e.target.closest('a'))setMenu(false)};
// language: #en or #ja in the address, then the visitor's last choice, then the browser
var saved;try{saved=localStorage.getItem('lang')}catch(e){}
var first=location.hash==='#en'?'en':location.hash==='#ja'?'ja':saved||(navigator.language.startsWith('ja')?'ja':'en');
if(first==='en')setLang('en');

// event 01: the labels change by themselves on the day and after it ends (Japan time)
var now=Date.now(),day=Date.parse('2026-12-27T00:00:00+09:00'),end=Date.parse('2026-12-27T19:00:00+09:00');
function label(ja,en){document.querySelectorAll('[data-event]').forEach(function(e){e.querySelector('.ja').textContent=ja;e.querySelector('.en').textContent=en})}
if(now>=end){
  label('開催しました','Past event');
  document.querySelectorAll('[data-before]').forEach(function(e){e.hidden=true});
  document.querySelectorAll('[data-after]').forEach(function(e){e.hidden=false});
}else if(now>=day)label('今日、開催！','Today!');

// top photos: change like a short film; the extra photos load only after the page is ready
var hero=document.querySelector('.hero'),pause=document.getElementById('pause');
if(hero&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!(navigator.connection&&navigator.connection.saveData)){
  var fr=[].slice.call(hero.querySelectorAll('.frames img')),at=0,timer;
  var next=function(){
    var n=(at+1)%fr.length;
    if(!fr[n].naturalWidth)return;
    fr[at].classList.remove('on');at=n;fr[at].classList.add('on');
  };
  var play=function(on){
    clearInterval(timer);if(on)timer=setInterval(next,3200);
    hero.classList.toggle('still',!on);
    pause.querySelector('.ja').textContent=on?'写真を止める':'写真を動かす';
    pause.querySelector('.en').textContent=on?'Pause':'Play';
  };
  pause.onclick=function(){play(hero.classList.contains('still'))};
  window.addEventListener('load',function(){
    fr.forEach(function(f){if(f.dataset.src)f.src=f.dataset.src});
    pause.hidden=false;play(true);
  });
}

// phones: hide the fixed button while another button is on screen
var bars=document.querySelectorAll('.fixed'),seen=new Set();
if(bars.length&&'IntersectionObserver' in window){
  var bo=new IntersectionObserver(function(es){
    es.forEach(function(e){seen[e.isIntersecting?'add':'delete'](e.target)});
    bars.forEach(function(b){b.classList.toggle('off',seen.size>0)});
  });
  document.querySelectorAll('main .btn').forEach(function(g){bo.observe(g)});
}

// header: solid once the page is scrolled
var hd=document.querySelector('header');
function stick(){hd.classList.toggle('stuck',scrollY>40)}
stick();addEventListener('scroll',stick,{passive:true});

// motion: things rise once, when they scroll into view
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1,rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
  root.classList.add('motion');
}
