/* Pombus — barra de tabs inferior (segmented) injetada em todas as páginas.
   Cores da marca: #ffffff (fundo), #1e407f (ativo/texto), #f3cf0a (destaque no ativo). */
(function () {
  'use strict';
  if (document.getElementById('tabbar')) return;

  var CSS = [
    '#tabbar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(12px + env(safe-area-inset-bottom,0px));',
    'width:min(440px,calc(100% - 24px));display:flex;gap:6px;padding:8px;background:#ffffff;',
    'border:1px solid rgba(30,64,127,.10);border-radius:28px;',
    'box-shadow:0 10px 30px rgba(30,64,127,.22),0 2px 8px rgba(30,64,127,.14);z-index:4000;}',
    '#tabbar .tab{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;',
    'padding:9px 2px 8px;border-radius:20px;text-decoration:none;color:rgba(30,64,127,.55);',
    'font:600 11.5px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:.2px;',
    'transition:background-color .16s ease,color .16s ease,transform .1s ease;}',
    '#tabbar .tab svg{width:22px;height:22px;display:block;}',
    '#tabbar .tab:active{transform:scale(.96);}',
    '#tabbar .tab.active{background:#1e407f;color:#f3cf0a;}',
    '#tabbar .tab:focus-visible{outline:2px solid #f3cf0a;outline-offset:2px;}',
    'body.tabbar-pad{padding-bottom:112px;}',
    '@media (prefers-reduced-motion:reduce){#tabbar .tab{transition:none;}}',
    '@media (max-width:720px){#tabbar{padding:5px;bottom:calc(8px + env(safe-area-inset-bottom,0px));border-radius:22px;}',
    '#tabbar .tab{padding:6px 2px 5px;gap:2px;border-radius:16px;font-size:10.5px;}',
    '#tabbar .tab svg{width:19px;height:19px;}',
    'body.tabbar-pad{padding-bottom:88px;}}'
  ].join('');
  var style = document.createElement('style');
  style.id = 'tabbar-css';
  style.textContent = CSS;
  document.head.appendChild(style);

  function icon(inner) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + inner + '</svg>';
  }
  var ICONS = {
    mapa: icon('<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14"/><path d="M15 6v14"/>'),
    horarios: icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    planear: icon('<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>'),
    favoritas: icon('<path d="M12 3.6l2.5 5.1 5.6.8-4 3.9 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4-3.9 5.6-.8z"/>')
  };
  var TABS = [
    { id: 'planear', label: 'Planear', href: '/planear.html' },
    { id: 'horarios', label: 'Horários', href: '/horarios.html' },
    { id: 'mapa', label: 'Mapa', href: '/mapa.html' },
    { id: 'favoritas', label: 'Paragens', href: '/favoritas.html' }
  ];

  var p = location.pathname;
  var active = 'mapa';
  if (/(^|\/)planear\.html$/.test(p)) active = 'planear';
  else if (/(^|\/)favoritas\.html$/.test(p)) active = 'favoritas';
  else if (/(^|\/)(horarios\.html|paragens\.html|linha-[^/]*\.html|paragem\/[^/]*\.html)$/.test(p)) active = 'horarios';

  var nav = document.createElement('nav');
  nav.id = 'tabbar';
  nav.setAttribute('aria-label', 'Navegação principal');
  TABS.forEach(function (t) {
    var a = document.createElement('a');
    a.href = t.href;
    a.className = 'tab' + (t.id === active ? ' active' : '');
    if (t.id === active) a.setAttribute('aria-current', 'page');
    a.innerHTML = ICONS[t.id] + '<span>' + t.label + '</span>';
    nav.appendChild(a);
  });
  document.body.appendChild(nav);

  // no mapa a barra flutua sobre o mapa (sem faixa branca por trás);
  // nas restantes páginas reserva espaço no fim do body
  if (!document.getElementById('app')) {
    document.body.classList.add('tabbar-pad');
  }
})();
