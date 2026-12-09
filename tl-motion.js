/* ============================================================
   Thaís Lucena — camada de movimento e micro-interações
   Sem dependências. Não altera layout, cores ou tipografia.
   Regras de segurança:
     • nada é escondido se o navegador não suportar IntersectionObserver
     • failsafe revela tudo após 2,5s, no load e no pageshow (bfcache)
     • respeita prefers-reduced-motion
   ============================================================ */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  if (root.classList.contains('tl-js')) return;
  root.classList.add('tl-js');

  var mqReduz = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (mqReduz.matches) { root.classList.add('tl-sem-motion'); return; }
  if (!('IntersectionObserver' in window)) { root.classList.add('tl-sem-motion'); return; }

  var rAF = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };

  /* ---------------------------------------------------------
     1. Revelação em cascata
     --------------------------------------------------------- */
  var io = new IntersectionObserver(function (ents) {
    ents.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('tl-in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });

  function revela(el, classe, atraso) {
    if (!el || el.nodeType !== 1 || el.dataset.tlRv) return;
    el.dataset.tlRv = '1';
    el.classList.add(classe);
    if (atraso) el.style.transitionDelay = atraso + 'ms';
    // já visível na abertura da página? entra sem esperar o observer
    var r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.92 && r.bottom > 0) {
      rAF(function () { el.classList.add('tl-in'); });
    } else {
      io.observe(el);
    }
  }

  function mapeia() {
    d.querySelectorAll('main section').forEach(function (sec) {
      // nível 1 — blocos diretos da seção
      Array.prototype.forEach.call(sec.children, function (c) { revela(c, 'tl-rv', 0); });

      // nível 2 — itens de grade (cards, etapas, pilares, artigos) em cascata
      sec.querySelectorAll('div').forEach(function (g) {
        if (g.dataset.tlG || g.children.length < 2) return;
        var cs = getComputedStyle(g);
        var grade = cs.display === 'grid';
        var linha = cs.display === 'flex' && cs.flexWrap === 'wrap' && g.children.length > 2;
        if (!grade && !linha) return;
        g.dataset.tlG = '1';
        Array.prototype.forEach.call(g.children, function (c, i) {
          revela(c, 'tl-rv-c', Math.min(i, 6) * 75);
        });
      });
    });

    // rodapé
    var fg = d.querySelector('.tl-foot-grid');
    if (fg && !fg.dataset.tlG) {
      fg.dataset.tlG = '1';
      Array.prototype.forEach.call(fg.children, function (c, i) { revela(c, 'tl-rv-c', Math.min(i, 4) * 90); });
    }
  }

  /* ---------------------------------------------------------
     2. Formas orgânicas da marca (decorativas)
     --------------------------------------------------------- */
  var TINTAS = [
    'rgba(200,148,131,0.16)',  // rosé
    'rgba(123,130,120,0.13)',  // verde
    'rgba(183,111,89,0.11)'    // terracota
  ];
  var TINTAS_ESCURAS = [
    'rgba(242,231,223,0.10)',
    'rgba(200,148,131,0.16)'
  ];

  function ehEscuro(cor) {
    var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(cor || '');
    if (!m) return false;
    return (+m[1] * 299 + +m[2] * 587 + +m[3] * 114) / 1000 < 130;
  }

  function organicas() {
    var n = 0;
    d.querySelectorAll('main section').forEach(function (sec) {
      if (sec.dataset.tlBlob) return;
      sec.dataset.tlBlob = '1';
      // já tem decoração própria? não duplica
      if (sec.querySelector(':scope > [aria-hidden="true"]')) return;
      if (sec.getBoundingClientRect().height < 280) return;

      var escuro = ehEscuro(getComputedStyle(sec).backgroundColor);
      var paleta = escuro ? TINTAS_ESCURAS : TINTAS;
      var tinta = paleta[n % paleta.length];
      var esq = n % 2 === 0;
      var sp = d.createElement('span');
      sp.className = 'tl-blob';
      sp.setAttribute('aria-hidden', 'true');
      sp.style.cssText =
        'background:radial-gradient(circle at 45% 45%,' + tinta + ',transparent 70%);' +
        (esq ? 'left:-60px;' : 'right:-70px;') +
        'top:' + (n % 3 === 0 ? '8%' : n % 3 === 1 ? '52%' : '28%') + ';' +
        'width:' + (200 + (n % 3) * 60) + 'px;height:' + (200 + (n % 3) * 60) + 'px;' +
        'animation-duration:' + (9 + (n % 4)) + 's;' +
        'animation-direction:' + (esq ? 'alternate' : 'alternate-reverse') + ';';
      if (getComputedStyle(sec).position === 'static') sec.style.position = 'relative';
      if (getComputedStyle(sec).overflow === 'visible') sec.style.overflow = 'hidden';
      sec.insertBefore(sp, sec.firstChild);
      n++;
    });
  }

  /* ---------------------------------------------------------
     3. Fotos com respiração (zoom sutil no hover / entrada)
     --------------------------------------------------------- */
  function fotos() {
    d.querySelectorAll('main section img').forEach(function (im) {
      if (im.dataset.tlFoto) return;
      var w = parseInt(im.getAttribute('width') || '0', 10);
      if (w < 300) return;
      im.dataset.tlFoto = '1';
      im.classList.add('tl-foto');
    });
  }

  /* ---------------------------------------------------------
     4. Parallax leve no hero (só desktop)
     --------------------------------------------------------- */
  var heroBg = null, ticking = false;
  function parallax() {
    ticking = false;
    if (!heroBg) return;
    if (window.innerWidth < 881) { heroBg.style.transform = ''; return; }
    var y = Math.min(window.scrollY, 700);
    heroBg.style.transform = 'translate3d(0,' + (y * 0.14).toFixed(1) + 'px,0) scale(1.06)';
  }

  /* ---------------------------------------------------------
     5. Barra de progresso de leitura
     --------------------------------------------------------- */
  var barra = null;
  function criaBarra() {
    if (barra || !d.body) return;
    barra = d.createElement('div');
    barra.className = 'tl-progresso';
    barra.setAttribute('aria-hidden', 'true');
    d.body.appendChild(barra);
  }
  function atualizaBarra() {
    if (!barra) return;
    var h = d.documentElement.scrollHeight - window.innerHeight;
    barra.style.transform = 'scaleX(' + (h > 60 ? Math.min(1, window.scrollY / h) : 0) + ')';
  }

  /* ---------------------------------------------------------
     Orquestração
     --------------------------------------------------------- */
  function passe() {
    if (!d.body) return;
    criaBarra();
    mapeia();
    organicas();
    fotos();
    heroBg = d.querySelector('.tl-hero-bg');
    atualizaBarra();
    parallax();
  }

  function liberaTudo() {
    d.querySelectorAll('.tl-rv,.tl-rv-c').forEach(function (e) { e.classList.add('tl-in'); });
  }

  function onScroll() {
    if (!ticking) { ticking = true; rAF(function () { parallax(); atualizaBarra(); }); }
  }

  function inicia() {
    passe();
    // o conteúdo é montado por JS: reobserva o que aparecer depois
    var mo = new MutationObserver(function () {
      clearTimeout(mo._t);
      mo._t = setTimeout(passe, 120);
    });
    mo.observe(d.body, { childList: true, subtree: true });
    setTimeout(function () { mo.disconnect(); }, 12000);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () { atualizaBarra(); parallax(); }, { passive: true });
    window.addEventListener('load', function () { passe(); setTimeout(passe, 400); });
    window.addEventListener('pageshow', function () { liberaTudo(); atualizaBarra(); });
    // failsafe: nada fica invisível por falha de observer
    setTimeout(liberaTudo, 2500);
  }

  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', inicia);
  else inicia();

  mqReduz.addEventListener && mqReduz.addEventListener('change', function (e) {
    if (e.matches) { root.classList.add('tl-sem-motion'); liberaTudo(); }
  });
})();
