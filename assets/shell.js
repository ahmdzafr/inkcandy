/* MadMedics shell: one header, one footer, mode, reveals, toasts, confetti.
   Every page carries <header id="site-header"></header> and <footer id="site-footer"></footer>
   and sets <body data-page="...">. */
(function(){
  const P = 'stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  const ICONS = {
    ecg:'<path d="M2 13h5l2-6 4 12 3-9 2 3h4"/>',
    book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 7h6"/>',
    bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    file:'<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h4"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
    cards:'<rect x="3" y="6" width="13" height="15" rx="2.5"/><path d="M8 3h11a2 2 0 0 1 2 2v12"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    ladder:'<path d="M7 3v18M17 3v18M7 7h10M7 12h10M7 17h10"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    flag:'<path d="M5 21V4h11l-2 4 2 4H5"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check:'<path d="m5 12 5 5 9-10"/>',
    x:'<path d="M6 6l12 12M18 6 6 18"/>',
    sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
    moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
    back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    flame:'<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8a7 7 0 0 0 7 7z"/>',
    spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
    trap:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>',
    rule:'<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.6 1 2.5h6c0-.9.2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
    eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    lock:'<rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3 7 9 6 9-6"/>',
    play:'<path d="M7 4v16l13-8z"/>',
    refresh:'<path d="M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"/>',
    strike:'<path d="M4 12h16M8 6h8M9 18h6"/>',
    pencil:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
    heart:'<path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20z"/>',
    copy:'<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M16 8V5.5A2.5 2.5 0 0 0 13.5 3h-8A2.5 2.5 0 0 0 3 5.5v8A2.5 2.5 0 0 0 5.5 16H8"/>',
    palette:'<path d="M12 3a9 9 0 0 0 0 18c1.2 0 2-.8 2-2 0-1.4 1-2 2.2-2H18a3 3 0 0 0 3-3c0-6-4-11-9-11z"/><circle cx="7.5" cy="11" r="1.3" fill="currentColor"/><circle cx="10" cy="7" r="1.3" fill="currentColor"/><circle cx="15" cy="7.5" r="1.3" fill="currentColor"/>'
  };
  window.icon = (n, cls='') => `<svg class="${cls}" viewBox="0 0 24 24" ${P} aria-hidden="true">${ICONS[n]||''}</svg>`;
  document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon) + el.innerHTML; });

  /* ---- mode (look.js sets it in <head>; this covers pages without it) ---- */
  const root = document.documentElement;
  if (!window.MCX_LOOK){
    root.dataset.mode = localStorage.getItem('madmedics.mode') || 'light';
    if (localStorage.getItem('madmedics.calm') === '1') root.classList.add('calm');
  }

  const page = document.body.dataset.page || '';
  const NAV = [
    ['home','Home','index.html'],['library','Library','library.html'],['drill','Drills','drill.html'],
    ['mocks','Mocks','mocks.html'],['papers','Past papers','past-papers.html'],['cards','Cards','cards.html'],['stats','Progress','stats.html']
  ];
  const MARK = `<span class="mark"><svg viewBox="0 0 24 24" ${P}><path d="M2 13h5l2-6 4 12 3-9 2 3h4"/></svg></span>`;
  const WORDMARK = `<span class="wm"><span class="wm-mad">Mad</span><span class="wm-medics">Medics</span></span>`;

  const head = document.getElementById('site-header');
  if (head){
    head.className = 'site-header';
    head.innerHTML = `
      <div class="wrap inner">
        <a class="brand" href="index.html" aria-label="MadMedics home">${MARK}${WORDMARK}</a>
        <nav class="nav" id="nav" aria-label="Main">
          ${NAV.map(([k,l,h]) => `<a href="${h}" ${k===page?'aria-current="page"':''}>${l}</a>`).join('')}
        </nav>
        <div class="head-tools">
          <span class="streak-pill" title="Study progress">${icon('flame')}Study</span>
          <a class="btn icon-btn" href="account.html#look" aria-label="Look and feel settings" title="Colours, fonts and corners">${icon('palette')}</a>
          <button class="btn icon-btn" id="modeBtn" aria-label="Switch light or dark mode">${icon(root.dataset.mode==='dark'?'sun':'moon')}</button>
          <a class="btn icon-btn" id="accountLink" href="signin.html" aria-label="Sign in" title="Sign in">${icon('user')}</a>
          <button class="btn icon-btn menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false">${icon('menu')}</button>
        </div>
      </div>`;
    const mb = document.getElementById('modeBtn');
    mb.addEventListener('click', () => {
      const next = root.dataset.mode === 'dark' ? 'light' : 'dark';
      root.dataset.mode = next; localStorage.setItem('madmedics.mode', next);
      mb.innerHTML = icon(next==='dark'?'sun':'moon');
      window.dispatchEvent(new CustomEvent('mcx:mode', {detail:next}));
    });
    const menu = document.getElementById('menuBtn'), nav = document.getElementById('nav');
    menu.addEventListener('click', () => { const o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
  }

  fetch('/api/auth/me', {credentials:'same-origin'}).then(response => {
    if (response.ok) {
      const link = document.getElementById('accountLink');
      if (link) { link.href = 'account.html'; link.setAttribute('aria-label', 'Your account'); link.title = 'Your account'; }
    }
  }).catch(() => {});

  const foot = document.getElementById('site-footer');
  if (foot){
    foot.className = 'site-footer';
    foot.innerHTML = `
      <div class="wrap">
        <div class="foot-top">
          <div class="foot-brand">
            <a class="brand" href="index.html" aria-label="MadMedics home">${MARK}${WORDMARK}</a>
            <p>A study library built around the exam, kept current and accurate.</p>
            <div class="foot-strip" aria-hidden="true"><i class="c-mint"></i><i class="c-coral"></i><i class="c-sun"></i><i class="c-violet"></i></div>
          </div>
          <div><h5>Study</h5><ul>
            <li><a href="library.html">Library</a></li><li><a href="drill.html">Drills</a></li>
            <li><a href="mocks.html">Mocks</a></li><li><a href="past-papers.html">Past papers</a></li>
            <li><a href="cards.html">Cards</a></li><li><a href="resource.html">Systems books</a></li></ul></div>
          <div><h5>You</h5><ul>
            <li><a href="stats.html">Progress</a></li><li><a href="results.html">Last session</a></li>
            <li><a href="account.html">Account</a></li><li><a href="account.html#look">Look &amp; feel</a></li>
            <li><a href="signin.html">Sign in</a></li></ul></div>
          <div><h5>MadMedics</h5><ul>
            <li><a href="about.html">About</a></li><li><a href="faq.html">FAQ</a></li></ul></div>
        </div>
        <div class="foot-bottom">
          <span>© 2026 MadMedics. All rights reserved. · Developed by AHMDZAFR</span>
          <span class="mono">understand it once · remember it for good</span>
        </div>
      </div>`;
  }

  /* ---- shelf strip: every category page links to every other ---- */
  const SHELVES = [
    ['core-books','Core Books','core-books.html','var(--violet)'],
    ['mocks-drills','Mocks & Drills','mocks-drills.html','var(--mint)'],
    ['past-papers','Past Papers','past-papers.html','var(--sun)'],
    ['exam-intel','Exam Intelligence','exam-intelligence.html','var(--tang)'],
    ['quick-ref','Quick Reference','quick-reference.html','var(--sky)'],
    ['frameworks','Frameworks','frameworks.html','var(--lilac)'],
    ['systems','MadMedics Systems','systems.html','linear-gradient(135deg,var(--mint),var(--sky))']
  ];
  const strip = document.getElementById('shelf-nav');
  if (strip){
    const shelf = document.body.dataset.shelf;
    strip.className = 'shelf-nav'; strip.setAttribute('aria-label','Shelves');
    strip.innerHTML = `<a href="library.html"><i style="background:var(--ink)"></i>All shelves</a>` +
      SHELVES.map(([k,l,h,c]) => `<a href="${h}" ${k===shelf?'aria-current="page"':''}><i style="background:${c}"></i>${l}</a>`).join('');
  }


  /* ---- reveals ---- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.12});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ---- toast ---- */
  let host;
  window.toast = (msg, color='var(--mint)') => {
    if (!host){ host = document.createElement('div'); host.className='toast-host'; host.setAttribute('role','status'); document.body.appendChild(host); }
    const t = document.createElement('div'); t.className='toast'; t.innerHTML = `<i style="background:${color}"></i>${msg}`;
    host.appendChild(t); setTimeout(() => { t.style.transition='.3s'; t.style.opacity='0'; setTimeout(()=>t.remove(),300); }, 2400);
  };

  /* ---- confetti ---- */
  const COLORS = ['#34D399','#FF6EA9','#FFC53D','#8B7CFF','#5CC8FF'];
  window.burst = (x, y, n=26) => {
    if (root.classList.contains('calm') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let i=0;i<n;i++){
      const c = document.createElement('i'); c.className='confetti';
      c.style.background = COLORS[i%COLORS.length]; c.style.left = x+'px'; c.style.top = y+'px';
      document.body.appendChild(c);
      const a = Math.random()*Math.PI*2, v = 80 + Math.random()*160;
      c.animate([
        {transform:'translate(0,0) rotate(0)', opacity:1},
        {transform:`translate(${Math.cos(a)*v}px,${Math.sin(a)*v - 60}px) rotate(${Math.random()*540}deg)`, opacity:1, offset:.6},
        {transform:`translate(${Math.cos(a)*v*1.2}px,${Math.sin(a)*v + 120}px) rotate(${Math.random()*720}deg)`, opacity:0}
      ], {duration:1100+Math.random()*500, easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish = () => c.remove();
    }
  };
})();
