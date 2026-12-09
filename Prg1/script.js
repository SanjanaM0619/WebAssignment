(function(){var r=document.documentElement,t;try{t=localStorage.getItem('theme')}catch(e){}
if(!t)t=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';r.dataset.theme=t;
document.addEventListener('DOMContentLoaded',function(){
var P=[['index','Home'],['about','About'],['skills','Skills'],['projects','Projects'],['experience','Experience'],['achievements','Achievements'],['resume','Resume'],['contact','Contact']];
var c=location.pathname.split('/').pop().replace('.html','')||'index';
var n=P.map(function(p){return '<a href="'+p[0]+'.html"'+(p[0]==c?' aria-current="page"':'')+'>'+p[1]+'</a>'}).join('');
document.body.insertAdjacentHTML('afterbegin','<header class="top"><a class="logo" href="index.html">Sanjana M</a><nav aria-label="Main">'+n+'</nav><button id="tg" aria-label="Toggle light and dark theme"></button></header>');
document.body.insertAdjacentHTML('beforeend','<footer>&copy; 2026 Sanjana M. Built with HTML, CSS and JavaScript.</footer>');
var b=document.getElementById('tg');function s(){b.textContent=r.dataset.theme=='dark'?'\u2600':'\u263E'}s();
b.onclick=function(){t=r.dataset.theme=='dark'?'light':'dark';r.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}s()};
var p=document.getElementById('print');if(p)p.onclick=function(){window.print()};
})})();
