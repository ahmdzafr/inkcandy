/* MadMedics look: light or dark, calm motion, and each reader's own colours, fonts and shape.
   Load in <head> before the stylesheet paints:  <script src="assets/look.js"></script>
   Choices are saved under madmedics.look; Settings › Look & feel edits them through window.MCX_LOOK. */
(function(){
  const root = document.documentElement, KEY = 'madmedics.look';
  root.dataset.mode = localStorage.getItem('madmedics.mode') || 'light';
  if (localStorage.getItem('madmedics.calm') === '1') root.classList.add('calm');

  // [id, label, group, CSS stack, Google Fonts family spec ('' = already on the device)]
  const FONTS = [
    ['bricolage','Bricolage Grotesque','Sans serif','"Bricolage Grotesque","Avenir Next",system-ui,sans-serif','Bricolage+Grotesque:wght@400;600;700;800'],
    ['jakarta','Plus Jakarta Sans','Sans serif','"Plus Jakarta Sans","Avenir Next",system-ui,sans-serif','Plus+Jakarta+Sans:wght@400;500;600;700;800'],
    ['inter','Inter','Sans serif','Inter,system-ui,sans-serif','Inter:wght@400;500;600;700;800'],
    ['dmsans','DM Sans','Sans serif','"DM Sans",system-ui,sans-serif','DM+Sans:wght@400;500;600;700;800'],
    ['poppins','Poppins','Sans serif','Poppins,system-ui,sans-serif','Poppins:wght@400;500;600;700;800'],
    ['nunito','Nunito (rounded)','Sans serif','Nunito,system-ui,sans-serif','Nunito:wght@400;600;700;800'],
    ['lexend','Lexend (easy reading)','Sans serif','Lexend,system-ui,sans-serif','Lexend:wght@400;500;600;700;800'],
    ['atkinson','Atkinson Hyperlegible','Sans serif','"Atkinson Hyperlegible",system-ui,sans-serif','Atkinson+Hyperlegible:wght@400;700'],
    ['space','Space Grotesk','Sans serif','"Space Grotesk",system-ui,sans-serif','Space+Grotesk:wght@400;500;600;700'],
    ['fraunces','Fraunces','Serif','Fraunces,Georgia,serif','Fraunces:wght@400;600;700;800'],
    ['lora','Lora','Serif','Lora,Georgia,serif','Lora:wght@400;500;600;700'],
    ['merri','Merriweather','Serif','Merriweather,Georgia,serif','Merriweather:wght@400;700;900'],
    ['sourceserif','Source Serif','Serif','"Source Serif 4",Georgia,serif','Source+Serif+4:wght@400;600;700;800'],
    ['geistmono','Geist Mono','Monospace','"Geist Mono",ui-monospace,"SF Mono",Menlo,monospace','Geist+Mono:wght@400;500;600;700'],
    ['jetbrains','JetBrains Mono','Monospace','"JetBrains Mono",ui-monospace,monospace','JetBrains+Mono:wght@400;500;600;700;800'],
    ['plexmono','IBM Plex Mono','Monospace','"IBM Plex Mono",ui-monospace,monospace','IBM+Plex+Mono:wght@400;500;600;700'],
    ['system','System font','On this device','system-ui,-apple-system,"Segoe UI",Roboto,sans-serif',''],
    ['georgia','Georgia','On this device','Georgia,"Times New Roman",serif',''],
    ['sysmono','System mono','On this device','ui-monospace,"SF Mono",Menlo,Consolas,monospace','']
  ];
  const SLOTS = [
    ['display','Headings','--f-display','bricolage','Big titles and section heads'],
    ['body','Body text','--f-body','jakarta','Questions, explanations, paragraphs'],
    ['ui','Buttons and menus','--f-ui','jakarta','Buttons, chips, the top menu'],
    ['mono','Labels and numbers','--f-mono','geistmono','Tags, timers, counts, small caps']
  ];
  const ACCENTS = [
    ['mint','Mint','Correct answers, go buttons','#34D399'],
    ['coral','Coral','Traps, wrong answers, alerts','#FF6EA9'],
    ['sun','Sunshine','Highlights, the current page','#FFC53D'],
    ['violet','Violet','Main buttons, focus rings','#8B7CFF'],
    ['sky','Sky','Notes, memory aids','#5CC8FF']
  ];
  // per-mode base colours
  const BASE = {
    light:{paper:'#FFF8EE', surface:'#FFFFFF', ink:'#17142B', line:'#17142B', 'brand-med':'#1B2A6B', 'brand-core':'#9E1B32'},
    dark:{paper:'#0E1023', surface:'#1A1D3D', ink:'#F4F2FF', line:'#EDEAFF', 'brand-med':'#9DB2FF', 'brand-core':'#FF6B81'}
  };
  const BASE_LABELS = [
    ['paper','Page background','Behind everything'],
    ['surface','Cards and panels','Boxes, question cards'],
    ['ink','Text','Headings and body text'],
    ['line','Outlines','Borders around boxes and buttons'],
    ['brand-med','Logo: Med','First half of the wordmark'],
    ['brand-core','Logo: CORE','Second half of the wordmark']
  ];
  const PRESETS = [
    ['candy','Candy Ink',{}],
    ['ocean','Ocean',{mint:'#2DD4BF',coral:'#F472B6',sun:'#FDE047',violet:'#60A5FA',sky:'#7DD3FC'}],
    ['forest','Forest',{mint:'#6BCB77',coral:'#F28C6B',sun:'#F4C95D',violet:'#4FB3A9',sky:'#A7C957'}],
    ['sunset','Sunset',{mint:'#FFB86B',coral:'#FF7A90',sun:'#FFD166',violet:'#C98BDB',sky:'#FF9F80'}],
    ['grape','Grape soda',{mint:'#A3E635',coral:'#F0ABFC',sun:'#FDE68A',violet:'#A78BFA',sky:'#93C5FD'}],
    ['mono','Quiet grey',{mint:'#BFD8CC',coral:'#E3C4CF',sun:'#E9E1C8',violet:'#CBC8DE',sky:'#C6D6E2'}]
  ];
  const DEFAULTS = {preset:'candy', accents:{}, base:{light:{}, dark:{}}, fonts:{}, rs:1, rbs:1, bw:2.5, shadow:'hard', fs:1, ambient:false};

  const clone = o => JSON.parse(JSON.stringify(o));
  function get(){
    let L; try { L = JSON.parse(localStorage.getItem(KEY)) || {}; } catch(e){ L = {}; }
    const d = clone(DEFAULTS);
    return Object.assign(d, L, {base:Object.assign(d.base, L.base || {}), accents:L.accents || {}, fonts:L.fonts || {}});
  }
  function save(L){ localStorage.setItem(KEY, JSON.stringify(L)); apply(); window.dispatchEvent(new CustomEvent('mcx:look', {detail:L})); }

  function loadFont(id){
    const f = FONTS.find(x => x[0] === id); if (!f || !f[4] || root.hasAttribute('data-fonts-local')) return;
    if (document.getElementById('gf-' + id)) return;
    const l = document.createElement('link'); l.id = 'gf-' + id; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=' + f[4] + '&display=swap';
    document.head.appendChild(l);
  }

  let applied = [];
  function apply(){
    const L = get(), mode = root.dataset.mode === 'dark' ? 'dark' : 'light', s = root.style;
    applied.forEach(p => s.removeProperty(p)); applied = [];
    const set = (k, v) => { s.setProperty(k, v, 'important'); applied.push(k); };

    // accents, with their tints and text-safe deep shades derived to match
    for (const [k] of ACCENTS){
      const v = L.accents[k]; if (!v) continue;
      set('--' + k, v);
      set('--' + k + '-t', `color-mix(in srgb, ${v} ${mode === 'dark' ? 30 : 24}%, var(--surface))`);
      set('--' + k + '-d', `color-mix(in srgb, ${v} 55%, var(--ink))`);
    }
    if (L.accents.sky) set('--lilac', `color-mix(in srgb, ${L.accents.sky} 50%, ${L.accents.violet || '#8B7CFF'})`);

    // base colours for the current mode
    const B = L.base[mode] || {};
    for (const [k] of BASE_LABELS) if (B[k]) set('--' + k, B[k]);
    if (B.paper){ set('--paper-2', `color-mix(in srgb, ${B.paper} 94%, var(--ink))`); set('--bg', B.paper); }
    if (B.surface) set('--surface-2', `color-mix(in srgb, ${B.surface} 95%, var(--ink))`);
    if (B.ink){ set('--ink-2', `color-mix(in srgb, ${B.ink} 78%, var(--paper))`); set('--ink-3', `color-mix(in srgb, ${B.ink} 58%, var(--paper))`);
      set('--hair', `color-mix(in srgb, ${B.ink} 13%, transparent)`); set('--muted', `color-mix(in srgb, ${B.ink} 78%, var(--paper))`); }
    if (B.line && mode === 'light') set('--shadow-c', B.line);

    // fonts
    for (const [slot, , prop, def] of SLOTS){
      const id = L.fonts[slot] || def; loadFont(id);
      if (L.fonts[slot] && L.fonts[slot] !== def){ const f = FONTS.find(x => x[0] === id); if (f) set(prop, f[3]); }
    }

    // shape, depth, size
    if (+L.rs !== 1) set('--rs', String(L.rs));
    if (+L.rbs !== 1) set('--rbs', String(L.rbs));
    if (+L.bw !== 2.5) set('--bw', L.bw + 'px');
    if (+L.fs !== 1) set('--fs', String(L.fs));
    if (L.shadow !== 'hard') set('--shadow-c', 'transparent');
    if (L.shadow === 'none') set('--amb', 'none');
    root.dataset.shadow = L.shadow;
  }

  addEventListener('mcx:mode', apply);
  addEventListener('storage', e => { if (e.key === KEY || e.key === 'madmedics.mode'){ if (e.key === 'madmedics.mode') root.dataset.mode = e.newValue || 'light'; apply(); } });
  apply();

  window.MCX_LOOK = {
    FONTS, SLOTS, ACCENTS, BASE, BASE_LABELS, PRESETS, DEFAULTS, get, save, apply,
    set(patch){ save(Object.assign(get(), patch)); },
    reset(){ localStorage.removeItem(KEY); apply(); window.dispatchEvent(new CustomEvent('mcx:look', {detail:get()})); }
  };
})();
