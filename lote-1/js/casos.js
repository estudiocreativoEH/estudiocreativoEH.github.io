/* Visor de casos y manuales.
   Cada proyecto: carpeta img/casos/<id>/01.jpg … NN.jpg (páginas tal como están en Behance). */
window.CASOS = [
  { id:'cuerpas-que-deciden', s:'Campaña social', t:'Cuerpas que deciden', k:'Identidad de campaña', c:'Movilizatorio × Asociación Colombiana de Juventudes', y:'2026', n:12, f:'social',
    d:'Identidad visual completa de la campaña y su sistema de piezas gráficas y audiovisuales para impreso y digital.',
    b:'https://www.behance.net/gallery/253438481/Cuerpas-que-deciden-Identidad-visual' },
  { id:'herencia-timbiqui', s:'Fundación cultural', t:'Herencia de Timbiquí', k:'Manual de identidad', c:'Fundación Herencia de Timbiquí', y:'2025 – 2026', n:13, f:'social manual',
    d:'Marca construida desde la investigación cultural y territorial, con enfoque de etnomarketing y la narrativa de la comunidad.',
    b:'https://www.behance.net/gallery/249182439/Manual-de-Identidad-Fundacion-Herencia-de-Timbiqui' },
  { id:'telcobras', s:'Telecomunicaciones', t:'Telcobras', k:'Manual de marca', c:'Telcobras S.A.S.', y:'2025', n:26, f:'manual',
    d:'Manual de identidad creado desde cero para una empresa de tecnología y telecomunicaciones sin presencia digital.',
    b:'https://www.behance.net/gallery/255844065/Manual-de-Marca-Telcobras-SAS' },
  { id:'david-sneakers', s:'Tienda de zapatillas', t:'David Sneakers', k:'Manual de marca', c:'David Sneakers', y:'2026', n:15, f:'manual',
    d:'Marca de calle para una tienda de zapatillas: logotipo, color, tipografía y aplicaciones.',
    b:'https://www.behance.net/gallery/258148267/Manual-de-marca-David-Sneakers' },
  { id:'ploop-digital', s:'Agencia de contenido', t:'Ploop Digital', k:'Manual de marca', c:'Ploop Digital', y:'', n:21, f:'manual',
    d:'Identidad para una agencia de contenido foodie: logo, mascota, paleta y piezas para redes.',
    b:'https://www.behance.net/gallery/248600739/Manual-de-marca-Ploop-Digital' },
  { id:'iliana-daniela', s:'Marca personal', t:'Iliana Daniela', k:'Marca personal', c:'Social media manager', y:'', n:20, f:'manual',
    d:'Manual de marca personal con ilustración, tipografías, papelería y plantillas para redes.',
    b:'https://www.behance.net/gallery/252094257/Manual-de-marca-personal-Social-media-manager' },
  { id:'viva-diverclusion', s:'Fundación social', t:'Viva la Diverclusión', k:'Manual de logo', c:'Fundación Viva la Diverclusión', y:'2026', n:8, f:'social manual',
    d:'Normas de construcción y aplicación del logotipo para mantener la marca consistente.',
    b:'https://www.behance.net/gallery/255845019/Manual-de-logo-Fundacion-Viva-la-Diverclusion' },
  { id:'parlamento-diversidades', s:'Organización social', t:'Parlamento de las Diversidades', k:'Diseño de logo', c:'Parlamento de las Diversidades', y:'2026', n:5, f:'social',
    d:'Logotipo y aplicaciones en papelería y merchandising.',
    b:'https://www.behance.net/gallery/255892735/Diseno-de-Logo-Parlamento-de-las-Diversidades' },
  { id:'greensphere', s:'Consultora', t:'Greensphere', k:'Contenido para redes', c:'Greensphere, consultora', y:'2026', n:6, f:'redes',
    d:'Carruseles y piezas de Instagram para la gestión multicuenta de la consultora.',
    b:'https://www.behance.net/gallery/253462997/Piezas-para-marca-Greensphere' },
  { id:'afrodemocracy', s:'Fundación social', t:'Afrodemocracy', k:'Sistema de piezas', c:'Fundación Martin Luther King Colombia', y:'2025 – 2026', n:2, f:'social',
    d:'Entregables gráficos del proyecto de participación democrática IHAD.',
    b:'https://www.behance.net/gallery/253443667/Martin-Luther-King-Colombia-Afrodemocracy' },
  { id:'gran-molino', s:'Panadería', t:'El Gran Molino', k:'Rebranding', c:'Panadería El Gran Molino', y:'', n:2, f:'manual',
    d:'Brandboard del rebranding de una panadería de barrio.',
    b:'https://www.behance.net/gallery/253447015/Rebranding-Panaderia-El-Gran-Molino' },
  { id:'mila-cakes', s:'Repostería', t:'Mila Cakes', k:'Brandboard', c:'Mila Cakes', y:'', n:1, f:'manual',
    d:'Brandboard para una repostería: logo, paleta y aplicaciones.',
    b:'https://www.behance.net/gallery/250566729/Brandboard-Mila-Cakes' }
];

(function(){
  const pad = n => String(n).padStart(2,'0');
  const src = (id,i) => `img/casos/${id}/${pad(i)}.jpg`;
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dlg, scroller, doc, count, bar, caso = null, opener = null, io;

  function build(){
    dlg = document.createElement('dialog');
    dlg.className = 'visor';
    dlg.setAttribute('aria-labelledby','visor-t');
    dlg.innerHTML = `
      <header class="visor-top">
        <div class="visor-id"><p class="visor-k" id="visor-k"></p><h2 id="visor-t"></h2></div>
        <div class="visor-actions">
          <span class="visor-count" id="visor-count" aria-live="polite"></span>
          <a class="visor-be" id="visor-be" target="_blank" rel="noopener">Behance ↗</a>
          <button type="button" class="visor-x" aria-label="Cerrar">✕</button>
        </div>
        <span class="visor-bar" aria-hidden="true"><i id="visor-bar"></i></span>
      </header>
      <div class="visor-scroll" id="visor-scroll" tabindex="0" aria-label="Páginas del proyecto">
        <div class="visor-doc" id="visor-doc"></div>
      </div>`;
    document.body.appendChild(dlg);
    scroller = dlg.querySelector('#visor-scroll'); doc = dlg.querySelector('#visor-doc');
    count = dlg.querySelector('#visor-count'); bar = dlg.querySelector('#visor-bar');
    dlg.querySelector('.visor-x').onclick = close;
    dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
    scroller.addEventListener('scroll', progress, {passive:true});
    dlg.addEventListener('click', e => {
      const n = e.target.closest('[data-next]'); if (n){ e.preventDefault(); open(n.dataset.next, opener); }
      const q = e.target.closest('[data-cotizar-visor]'); if (q){ e.preventDefault(); close(); setTimeout(()=>{ const t=document.querySelector('#cotizar'); if(t) t.scrollIntoView({behavior: reduce()?'auto':'smooth'}); }, 300); }
    });
  }
  function progress(){
    const max = scroller.scrollHeight - scroller.clientHeight;
    bar.style.transform = `scaleX(${max>0 ? scroller.scrollTop/max : 0})`;
    const mid = scroller.scrollTop + scroller.clientHeight*0.45;
    let i = 0; doc.querySelectorAll('img').forEach((im,k) => { if (im.offsetTop <= mid) i = k; });
    count.textContent = `${pad(i+1)} / ${pad(caso.n)}`;
  }
  function open(id, from){
    if (!dlg) build();
    caso = CASOS.find(c => c.id===id); if (!caso) return; opener = from || opener;
    dlg.querySelector('#visor-t').textContent = caso.t;
    dlg.querySelector('#visor-k').textContent = caso.k + (caso.y ? ' · ' + caso.y : '');
    dlg.querySelector('#visor-be').href = caso.b;
    const idx = CASOS.indexOf(caso), next = CASOS[(idx+1) % CASOS.length];
    let html = '';
    for (let i=1;i<=caso.n;i++) html += `<img src="${src(caso.id,i)}" alt="${caso.t}, página ${i} de ${caso.n}" ${i>2?'loading="lazy"':''} decoding="async">`;
    html += `<div class="visor-end"><span class="fin">fin del proyecto</span><h3>${caso.t}</h3><p>${caso.d}</p>
      <div class="row"><a class="btn" href="#cotizar" data-cotizar-visor>Cotizar algo así →</a>
      <button type="button" class="btn paper o" data-next="${next.id}">Siguiente: ${next.t} ↓</button></div></div>`;
    doc.innerHTML = html;
    if (io) io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {root:scroller, rootMargin:'0px 0px -8% 0px'});
    doc.querySelectorAll('img').forEach(im => { if (reduce()) im.classList.add('in'); else io.observe(im); im.addEventListener('load', progress, {once:true}); });
    document.documentElement.classList.add('visor-on');
    if (!dlg.open) dlg.showModal();
    scroller.style.scrollBehavior='auto'; scroller.scrollTop = 0; scroller.style.scrollBehavior='';
    progress(); scroller.focus({preventScroll:true});
  }
  function close(){
    if (!dlg.open) return;
    dlg.classList.add('closing');
    const done = () => { dlg.classList.remove('closing'); dlg.close(); document.documentElement.classList.remove('visor-on'); if (opener) opener.focus({preventScroll:true}); };
    reduce() ? done() : setTimeout(done, 240);
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-caso]'); if (!a || (dlg && dlg.contains(a))) return;
    e.preventDefault(); opener = a; open(a.dataset.caso, a);
  });
  window.abrirCaso = open;
})();

/* Formulario Cotizar: arma el mensaje y lo abre en WhatsApp (funciona en GitHub Pages sin servidor). */
(function(){
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-cotizar]'); if (!b) return;
    const sel = document.querySelector('#f-servicio'); if (sel) sel.value = b.dataset.cotizar;
  });
  const form = document.querySelector('#form-cotizar'); if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll('[required]').forEach(el => {
      const err = form.querySelector(`#${el.id}-err`);
      const bad = !el.value.trim() || (el.type==='email' && !/^\S+@\S+\.\S+$/.test(el.value));
      el.setAttribute('aria-invalid', bad); if (err) err.textContent = bad ? (el.dataset.err || 'Completa este campo.') : '';
      if (bad && ok) { el.focus(); ok = false; }
    });
    if (!ok) return;
    const v = id => form.querySelector('#'+id).value.trim();
    const txt = `Hola Edwar, quiero cotizar: ${v('f-servicio')}.\nNombre: ${v('f-nombre')}\nCorreo: ${v('f-correo')}\nMarca o proyecto: ${v('f-marca') || '—'}\n\n${v('f-mensaje')}`;
    window.open('https://wa.me/573216301459?text=' + encodeURIComponent(txt), '_blank', 'noopener');
    const okMsg = form.querySelector('.form-ok'); if (okMsg) okMsg.hidden = false;
  });
})();

/* Ventana de manual en scroll infinito: <div class="reel" data-reel="id" data-pages="12"> */
(function(){
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-reel]').forEach(r => {
    const id = r.dataset.reel, c = CASOS.find(x => x.id===id), n = Math.min(+r.dataset.pages || c.n, c.n);
    const imgs = Array.from({length:n}, (_,i) => `<img src="img/casos/${id}/${String(i+1).padStart(2,'0')}.jpg" alt="" decoding="async">`).join('');
    r.innerHTML = `<button type="button" class="reel-win" data-caso="${id}" aria-label="Abrir ${c.t} completo, ${c.n} páginas">
        <span class="reel-col">${imgs}<span aria-hidden="true" style="display:contents">${imgs}</span></span></button>
      <button type="button" class="reel-pause" aria-label="Pausar el desplazamiento">❚❚</button>`;
    const col = r.querySelector('.reel-col'), btn = r.querySelector('.reel-pause');
    col.style.animationDuration = (n*5.5)+'s';
    const set = p => { r.classList.toggle('paused', p); btn.textContent = p ? '▶' : '❚❚'; btn.setAttribute('aria-label', p ? 'Reanudar el desplazamiento' : 'Pausar el desplazamiento'); };
    if (reduce) set(true);
    btn.onclick = () => set(!r.classList.contains('paused'));
  });
})();
