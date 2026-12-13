(function(){
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const nav=$('#nav'), menu=$('#menu'), homeView=$('#homeView'), frameView=$('#frameView'),
      frame=$('#contentFrame'), frameTitle=$('#frameTitle');

// Navigacija: početna <-> okvir s podstranicama
function showHome(scrollId){
  frameView.hidden=true; homeView.hidden=false; frame.src='about:blank';
  document.title='IPI Akademija Tuzla';
  if(scrollId){const el=document.getElementById(scrollId); if(el) el.scrollIntoView({behavior:'smooth'});}
  else window.scrollTo({top:0,behavior:'smooth'});
  observe();
}
function openPage(url,title){
  homeView.hidden=true; frameView.hidden=false;
  frameTitle.textContent=title; frame.src=url;
  document.title=title+' · IPI Akademija';
  window.scrollTo(0,0);
}
$$('[data-page]').forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault();
  history.pushState(null,'',a.getAttribute('href'));
  openPage(a.dataset.page,a.dataset.title);
  setMenu(false);
}));
$$('[data-home]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();history.pushState(null,'','#home');showHome();setMenu(false);}));
$$('[data-scroll]').forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault(); setMenu(false);
  const id=a.getAttribute('href').slice(1);
  history.pushState(null,'','#'+id);
  if(homeView.hidden) showHome(id); else document.getElementById(id).scrollIntoView({behavior:'smooth'});
}));
$('#backBtn').addEventListener('click',()=>{history.pushState(null,'','#home');showHome();});
function route(){
  const h=location.hash.slice(1);
  const link=$$('.drop-content a').find(a=>a.getAttribute('href')==='#'+h);
  if(link) openPage(link.dataset.page,link.dataset.title); else if(!homeView.hidden||h) showHome(h&&h!=='home'?h:null);
}
window.addEventListener('popstate',route);

// Burger
const burger=$('#burger'), overlay=$('#overlay');
function setMenu(o){menu.classList.toggle('open',o);overlay.classList.toggle('show',o);burger.classList.toggle('active',o);burger.setAttribute('aria-expanded',o);}
burger.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
overlay.addEventListener('click',()=>setMenu(false));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false);});
$('.drop-btn').addEventListener('click',e=>e.currentTarget.parentElement.classList.toggle('open'));

// Scroll: nav, progress bar
addEventListener('scroll',()=>{
  nav.classList.toggle('scrolled',scrollY>20);
  const h=document.documentElement.scrollHeight-innerHeight;
  $('#progress').style.width=(h>0?scrollY/h*100:0)+'%';
});

// Reveal + brojači
let io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting) return;
  e.target.classList.add('show');
  const c=$('[data-count]',e.target); if(c&&!c.done) count(c);
  io.unobserve(e.target);
}),{threshold:.15});
function observe(){$$('.reveal:not(.show)').forEach(el=>io.observe(el));}
function count(el){
  el.done=true; const t=+el.dataset.count, d=2400, s=performance.now();
  (function f(n){const p=Math.min((n-s)/d,1); el.textContent=Math.floor(t*(1-Math.pow(1-p,3)));
   if(p<1) requestAnimationFrame(f); else el.textContent=t+(t===1200||t===25?'+':'');})(s);
}

// Typewriter
const words=['gradi budućnost','otvara vrata','inspiriše','povezuje svijet'];
let wi=0,ci=0,del=false; const typed=$('#typed');
(function type(){
  const w=words[wi];
  typed.textContent=w.slice(0,ci);
  if(!del&&ci===w.length){del=true;return setTimeout(type,3200);}
  if(del&&ci===0){del=false;wi=(wi+1)%words.length;}
  ci+=del?-1:1; setTimeout(type,del?60:120);
})();

// Ripple efekat na dugmadima
document.addEventListener('click',e=>{
  const b=e.target.closest('.btn'); if(!b) return;
  const r=b.getBoundingClientRect(), s=Math.max(r.width,r.height), sp=document.createElement('span');
  sp.className='ripple'; sp.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;
  b.appendChild(sp); setTimeout(()=>sp.remove(),600);
});

// 3D tilt na karticama
$$('.tilt').forEach(c=>{
  c.addEventListener('mousemove',e=>{
    const r=c.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    c.style.transform=`perspective(700px) rotateY(${x*3}deg) rotateX(${-y*3}deg) translateY(-2px)`;
  });
  c.addEventListener('mouseleave',()=>c.style.transform='');
});

$('#themeToggle').addEventListener('click',()=>{
  const t=document.documentElement.dataset.theme==='light'?'dark':'light';
  document.documentElement.dataset.theme=t; localStorage.setItem('theme',t);
  try{frame.contentDocument.documentElement.dataset.theme=t;}catch(e){}
});
frame.addEventListener('load',()=>{try{frame.contentDocument.documentElement.dataset.theme=document.documentElement.dataset.theme;}catch(e){}});
observe(); route();
})();