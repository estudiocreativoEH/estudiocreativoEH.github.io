/* Portafolio Edwar Hernández · interacciones de la página.
   Los proyectos (CASOS), el visor, el formulario y la ventana del manual viven en js/casos.js. */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
// muro: cada proyecto aparece con su portada y una lámina interior
const LAM={ 'afrodemocracy':['02',1078,1400], 'cuerpas-que-deciden':['03',1400,788], 'david-sneakers':['03',1400,788], 'gran-molino':['02',1120,1400], 'greensphere':['03',1400,1080], 'herencia-timbiqui':['03',1400,788], 'iliana-daniela':['03',1400,788], 'mila-cakes':['01',1049,1400], 'parlamento-diversidades':['03',1400,1080], 'ploop-digital':['03',1400,788], 'telcobras':['05',1400,788], 'viva-diverclusion':['03',1400,788] };
const tile=(c,src,w,h,i)=>`<button type="button" class="tile rv" data-caso="${c.id}" data-k="${c.f}" aria-label="Abrir ${c.t}"><img src="${src}" alt="" width="${w}" height="${h}" loading="${i<8?'eager':'lazy'}" decoding="async"><span class="tag"><b>${c.t}</b><small>${c.n} ${c.n>1?'láminas':'lámina'}</small></span></button>`;
document.getElementById('wall').innerHTML = CASOS.flatMap((c,i)=>{ const o=CASOS[(i+5)%CASOS.length], l=LAM[o.id];
  return [tile(c,`img/${c.id}.jpg`,808,632,i*2), tile(o,`img/casos/${o.id}/${l[0]}.jpg`,l[1],l[2],i*2+1)]; }).join('');

const go=()=>{ const on=()=>document.documentElement.classList.add('ready'); requestAnimationFrame(()=>requestAnimationFrame(on)); setTimeout(on,120); };
(function intro(){
  const el=document.getElementById('intro');
  if(reduce || sessionStorage.getItem('eh-intro')){ go(); return; }
  sessionStorage.setItem('eh-intro','1'); el.hidden=false; document.documentElement.style.overflow='hidden';
  const g=document.getElementById('introGrid'), tiles=[];
  const kinds=[...CASOS.map(c=>['img',c.id]),['y'],['b'],['y'],['b'],['y'],['b']].sort(()=>Math.random()-.5);
  kinds.forEach(k=>{ const i=document.createElement('i'); if(k[0]==='img') i.style.backgroundImage=`url(img/${k[1]}.jpg)`; else i.className=k[0]; i.style.setProperty('--r',(Math.random()*4-2).toFixed(1)+'deg'); g.appendChild(i); tiles.push(i); });
  const order=[...tiles].sort(()=>Math.random()-.5); const T=[];
  order.forEach((t,n)=>T.push(setTimeout(()=>t.classList.add('on'),120+n*65)));
  let ended=false;
  const end=()=>{ if(ended) return; ended=true; T.forEach(clearTimeout); el.classList.add('mark','out'); document.documentElement.style.overflow=''; go(); setTimeout(()=>el.remove(),1000); };
  T.push(setTimeout(()=>el.classList.add('mark'),1500));
  T.push(setTimeout(end,2500));
  el.addEventListener('click',end); addEventListener('keydown',end,{once:true});
})();

const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>{ const sib=[...el.parentElement.children].filter(x=>x.classList.contains('rv')); el.style.transitionDelay=(sib.indexOf(el)%3)*90+'ms'; io.observe(el); });

// filtros del muro
document.querySelectorAll('.muro .filters button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.muro .filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  const f=b.dataset.f, tiles=[...document.querySelectorAll('.tile')];
  tiles.forEach(t=>t.classList.add('out'));
  setTimeout(()=>{ tiles.forEach(t=>{ t.classList.toggle('gone',!(f==='all'||t.dataset.k.includes(f))); t.style.transitionDelay='0ms'; t.classList.add('in'); });
    requestAnimationFrame(()=>tiles.filter(t=>!t.classList.contains('gone')).forEach((t,i)=>{ t.style.transitionDelay=Math.min(i,10)*40+'ms'; t.classList.remove('out'); })); }, reduce?0:320);
});

// cursor "Ver" que sigue al puntero sobre el muro
if(!reduce && matchMedia('(hover:hover)').matches){
  const wall=document.getElementById('wall'), ver=document.getElementById('ver'); wall.classList.add('cursor');
  let x=0,y=0,cx=0,cy=0,raf=0;
  const loop=()=>{ cx+=(x-cx)*.22; cy+=(y-cy)*.22; ver.style.translate=`${cx}px ${cy}px`; raf=Math.abs(x-cx)+Math.abs(y-cy)>.5?requestAnimationFrame(loop):0; };
  wall.addEventListener('pointermove',e=>{ x=e.clientX; y=e.clientY; if(!ver.classList.contains('on')){ cx=x; cy=y; } ver.classList.toggle('on',!!e.target.closest('.tile')); if(!raf) raf=requestAnimationFrame(loop); });
  wall.addEventListener('pointerleave',()=>ver.classList.remove('on'));
}

// cintas
const rib=document.getElementById('ribbons'), rb=document.getElementById('ribBtn');
rb.onclick=()=>{ const p=rib.classList.toggle('paused'); rb.textContent=p?'▶':'❚❚'; rb.setAttribute('aria-label',p?'Reanudar las cintas':'Pausar las cintas'); };

// nav que se esconde
const nav=document.getElementById('nav'); let last=0;
addEventListener('scroll',()=>{ const y=scrollY; nav.classList.toggle('hide',y>last&&y>500); last=y; },{passive:true});

// parallax suave del collage con el puntero
if(!reduce && matchMedia('(hover:hover)').matches){
  const col=document.querySelector('.collage'); const layers=[[col.querySelector('.paper'),8],[col.querySelector('.sticker-me'),-10],[col.querySelector('.star'),18]];
  let tx=0,ty=0,cx=0,cy=0; addEventListener('pointermove',e=>{ tx=e.clientX/innerWidth-.5; ty=e.clientY/innerHeight-.5; },{passive:true});
  (function f(){ cx+=(tx-cx)*.06; cy+=(ty-cy)*.06; layers.forEach(([el,k])=>el.style.translate=`${cx*k}px ${cy*k}px`); requestAnimationFrame(f); })();
}
