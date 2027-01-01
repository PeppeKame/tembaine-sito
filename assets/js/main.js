// Testata: menu, sottomenu, lingua e (solo anteprima) proposta A/B
document.addEventListener('DOMContentLoaded', function () {
  var h = document.querySelector('.site-header'); if (!h) return;
  var root = document.documentElement, btn = h.querySelector('.menu-toggle');
  var groups = [].slice.call(h.querySelectorAll('.nav-group')), lang = h.querySelector('.lang-switch');
  function panel() { return window.matchMedia('(max-width:980px)').matches || root.classList.contains('hdr-b'); }
  function closeDrops(except) {
    groups.forEach(function (g) { if (g !== except) { g.classList.remove('open'); g.querySelector('.nav-top').setAttribute('aria-expanded', 'false'); } });
    if (lang && except !== lang) { lang.classList.remove('open'); lang.querySelector('.lang-btn').setAttribute('aria-expanded', 'false'); }
  }
  function setNav(open) {
    h.classList.toggle('nav-open', open); root.classList.toggle('nav-lock', open);
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (btn) btn.addEventListener('click', function () { closeDrops(); setNav(!h.classList.contains('nav-open')); });
  groups.forEach(function (g) {
    var t = g.querySelector('.nav-top');
    t.addEventListener('click', function () {
      if (panel()) return;
      var open = !g.classList.contains('open'); closeDrops(g);
      g.classList.toggle('open', open); t.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  if (lang) lang.querySelector('.lang-btn').addEventListener('click', function () {
    var open = !lang.classList.contains('open'); closeDrops(lang);
    lang.classList.toggle('open', open); this.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.nav-group, .lang-switch')) closeDrops(); });
  // 1/1/2027: suggerimento lingua. Nessun cambio automatico: se il browser preferisce un'altra
  // lingua del sito e la pagina esiste in quella lingua, compare una barra che si chiude per sempre.
  (function () {
    var KEY = 'tdr_lingua_ok', cur = h.getAttribute('data-lang') || 'it';
    function seen() { try { return localStorage.getItem(KEY); } catch (e) { return '1'; } }
    function done() { try { localStorage.setItem(KEY, '1'); } catch (e) {} }
    h.querySelectorAll('[lang]').forEach(function (a) { if (a.tagName === 'A') a.addEventListener('click', done); });
    if (seen()) return;
    var prefs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    var want = null;
    for (var i = 0; i < prefs.length && !want; i++) { var c = String(prefs[i]).slice(0, 2).toLowerCase(); if (c === 'it' || c === 'en' || c === 'es') want = c; }
    if (!want) want = 'en';
    if (want === cur) return;
    var url = h.getAttribute('data-alt-' + want); if (!url) return;
    var T = {
      it: ['Questa pagina è disponibile anche in italiano.', "Passa all'italiano", 'Chiudi'],
      en: ['This page is also available in English.', 'Switch to English', 'Close'],
      es: ['Esta página también está disponible en español.', 'Ver en español', 'Cerrar']
    }[want];
    var flag = (document.querySelector('.lang-switch img') || {}).src || '';
    flag = flag.replace(/flags\/[a-z]{2}\.svg/, 'flags/' + want + '.svg');
    var bar = document.createElement('div');
    bar.className = 'lang-hint'; bar.setAttribute('role', 'region'); bar.setAttribute('lang', want); bar.setAttribute('aria-label', T[1]);
    bar.innerHTML = '<div class="wrap">' + (flag ? '<img src="' + flag + '" alt="">' : '') + '<p></p><a></a><button type="button">&times;</button></div>';
    bar.querySelector('p').textContent = T[0];
    var link = bar.querySelector('a'); link.textContent = T[1]; link.href = url + location.search + location.hash; link.addEventListener('click', done);
    var close = bar.querySelector('button'); close.setAttribute('aria-label', T[2]);
    close.addEventListener('click', function () { done(); bar.classList.remove('on'); setTimeout(function () { bar.remove(); }, 300); });
    h.appendChild(bar);
    setTimeout(function () { bar.classList.add('on'); }, 600);
  })();
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeDrops(); setNav(false); } });
  root.classList.remove('hdr-b');
});

// Countdown all'apertura delle iscrizioni e posti rimasti (numero chiuso)
(function () {
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  // Posti presi in tempo reale dal portale: si leggono anche prima dell'apertura (prevendita).
  // Se il portale non risponde entro 5 secondi resta tutto com'è (150 pallini vuoti).
  function seats(el) {
    var api = el.getAttribute('data-api'), tot = +el.getAttribute('data-posti') || 0;
    if (!api || el._seatsBusy) return;
    if (el._seatsAt && Date.now() - el._seatsAt < 60000) return;
    if (el._seatsAt && document.visibilityState !== 'visible') return;
    el._seatsBusy = true; el._seatsAt = Date.now();
    var ctrl = window.AbortController ? new AbortController() : null;
    var to = setTimeout(function () { if (ctrl) ctrl.abort(); }, 5000);
    fetch(api, { mode: 'cors', signal: ctrl ? ctrl.signal : undefined }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d || typeof d.rimasti !== 'number') return;
      var tt = d.posti || tot, rim = Math.max(0, d.rimasti), presi = Math.max(0, tt - rim), full = rim <= 0;
      el.querySelectorAll('.cd-rimasti').forEach(function (b) { b.textContent = rim; });
      el.querySelectorAll('.cd-live').forEach(function (n) { n.hidden = full; });
      el.querySelectorAll('.cd-fallback').forEach(function (n) { n.hidden = true; });
      el.querySelectorAll('.cd-full').forEach(function (n) { n.hidden = !full; });
      el.querySelectorAll('.seat-tot').forEach(function (n) { n.hidden = !full; });
      el.querySelectorAll('.seat-liberi').forEach(function (n) { n.hidden = full; });
      el.querySelectorAll('.cd-bar i').forEach(function (i) { i.style.width = Math.round(100 * presi / tt) + '%'; });
      el.classList.toggle('is-full', full);
      el.querySelectorAll('.cd-presi').forEach(function (b) { b.textContent = presi; });
      el.querySelectorAll('.seat-presi').forEach(function (n) { if (presi > 0) n.removeAttribute('data-vuoto'); else n.setAttribute('data-vuoto', ''); });
      var first = !el._seatsDone;
      el.querySelectorAll('.seatmap i').forEach(function (i, n) {
        i.style.transitionDelay = first ? Math.min(n, 60) * 15 + 'ms' : '0ms';
        i.classList.toggle('on', n < presi);
      });
      el._seatsDone = true;
      el.querySelectorAll('.seat-box[data-aria]').forEach(function (b) {
        b.setAttribute('aria-label', b.getAttribute('data-aria').replace('%r', rim).replace('%t', tt));
      });
    }).catch(function () {}).then(function () { clearTimeout(to); el._seatsBusy = false; });
  }
  function tick() {
    document.querySelectorAll('[data-countdown]').forEach(function (el) {
      var t = Date.parse(el.getAttribute('data-countdown')), now = Date.now();
      var forced = /[?&]apertura=passata/.test(location.search);
      var open = forced || !t || now >= t;
      el.classList.toggle('is-open', open);
      el.querySelectorAll('.cd-before').forEach(function (n) { n.hidden = open; });
      el.querySelectorAll('.cd-after').forEach(function (n) { n.hidden = !open; });
      seats(el);
      if (open) return;
      var s = Math.floor((t - now) / 1000);
      var v = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
      ['d', 'h', 'm', 's'].forEach(function (k) {
        el.querySelectorAll('.cd-' + k).forEach(function (b) { b.textContent = k === 'd' ? v[k] : pad(v[k]); });
      });
    });
  }
  document.addEventListener('DOMContentLoaded', function () { tick(); setInterval(tick, 1000); });
})();

// Domande frequenti: ricerca nel testo
document.addEventListener('DOMContentLoaded', function () {
  var q = document.getElementById('faq-q');
  if (!q) return;
  var items = document.querySelectorAll('.faq-group details');
  var empty = document.querySelector('.faq-empty');
  q.addEventListener('input', function () {
    var t = q.value.trim().toLowerCase(), n = 0;
    items.forEach(function (d) {
      var ok = !t || d.textContent.toLowerCase().indexOf(t) > -1;
      d.hidden = !ok; if (ok) n++;
      if (t && ok) d.open = true;
    });
    document.querySelectorAll('.faq-group').forEach(function (g) {
      g.hidden = !g.querySelector('details:not([hidden])');
    });
    if (empty) empty.hidden = n > 0;
  });
});

// La tua settimana: schede giorno per giorno (frecce sinistra/destra da tastiera)
(function(){
  var tabs=[].slice.call(document.querySelectorAll('.week-tabs [role=tab]'));
  if(!tabs.length) return;
  function show(i){
    tabs.forEach(function(t,k){
      var on=k===i; t.setAttribute('aria-selected',on); t.tabIndex=on?0:-1;
      var p=document.getElementById(t.getAttribute('aria-controls')); if(p) p.hidden=!on;
    });
  }
  tabs.forEach(function(t,k){
    t.addEventListener('click',function(){show(k)});
    t.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();var n=(k+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length;show(n);tabs[n].focus();}
    });
  });
})();

// Giornata tipo: frecce per scorrere le schede
(function(){
  document.querySelectorAll('.day, .voci').forEach(function(sec){
    var strip=sec.querySelector('.day-strip, .voci-strip'); if(!strip) return;
    function step(d){var li=strip.querySelector('li'); var w=li?li.getBoundingClientRect().width+22:300; strip.scrollBy({left:d*w,behavior:'smooth'});}
    var p=sec.querySelector('.day-prev'), n=sec.querySelector('.day-next');
    if(p) p.addEventListener('click',function(){step(-1)});
    if(n) n.addEventListener('click',function(){step(1)});
  });
})();

/* Carosello foto della charity */
document.querySelectorAll('[data-carousel]').forEach(function(box){
  var slides=box.querySelectorAll('.charity-slides li'), dots=box.querySelector('.c-dots'), i=0, timer;
  if(!slides.length) return;
  slides.forEach(function(_,k){ var d=document.createElement('i'); dots.appendChild(d); });
  function show(n){ i=(n+slides.length)%slides.length; slides.forEach(function(s,k){ s.classList.toggle('on',k===i); dots.children[k].classList.toggle('on',k===i); }); }
  function auto(){ clearInterval(timer); if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches) timer=setInterval(function(){show(i+1)},5000); }
  box.querySelector('.c-prev').addEventListener('click',function(){show(i-1);auto();});
  box.querySelector('.c-next').addEventListener('click',function(){show(i+1);auto();});
  show(0); auto();
});

/* Pagine legali: indice laterale costruito dai titoli */
document.addEventListener('DOMContentLoaded', function () {
  var toc = document.querySelector('.legal-toc ol'), doc = document.querySelector('.legal-doc');
  if (!toc || !doc) return;
  var hs = [].slice.call(doc.querySelectorAll('h2'));
  if (!hs.length) { toc.parentNode.hidden = true; return; }
  var links = hs.map(function (h, k) {
    if (!h.id) h.id = 'sez-' + (k + 1);
    var li = document.createElement('li'), a = document.createElement('a');
    a.href = '#' + h.id; a.textContent = h.textContent.replace(/^\d+\.\s*/, ''); li.appendChild(a); toc.appendChild(li); return a;
  });
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { var k = hs.indexOf(e.target); links.forEach(function (a, n) { a.classList.toggle('on', n === k); }); } });
  }, { rootMargin: '-20% 0px -70% 0px' });
  hs.forEach(function (h) { io.observe(h); });
});

// Moduli del sito → ponte Apps Script → Brevo. Testo semplice: niente richiesta preliminare del browser.
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('form.js-modulo').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var msg = f.querySelector('.form-msg'), btn = f.querySelector('button[type=submit]');
        function err(t) { msg.textContent = t; msg.hidden = false; }
        msg.hidden = true;
        var d = {};
        new FormData(f).forEach(function (v, k) { d[k] = v; });
        d.form = f.getAttribute('data-form');
        d.lingua = d.lingua_guida || f.getAttribute('data-lingua') || 'it';
        delete d.lingua_guida;
        var c = f.querySelector('[name=consenso]');
        d.consenso = !!(c && c.checked);
        d.fonte = new URLSearchParams(location.search).get('utm_source') || '';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((d.email || '').trim())) return err(msg.getAttribute('data-errore-email'));
        if (!d.consenso) return err(msg.getAttribute('data-errore-consenso'));
        var label = btn.textContent; btn.disabled = true; btn.textContent = btn.getAttribute('data-attendi') || label;
        fetch(f.getAttribute('action'), { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d) })
          .then(function (r) { return r.json(); })
          .then(function (r) {
            var pdf = f.getAttribute('data-pdf');
            if (r && r.ok && window.tdrTrack) window.tdrTrack('Lead', {content_name: d.form});
            function vai(u) { setTimeout(function () { location.href = u; }, 400); }
            if (r && r.ok && r.next && /^https?:\/\/[^\[]+$/.test(r.next) && !pdf) { vai(r.next); return; }
            if (r && r.ok && pdf) { vai(pdf); return; }
            if (r && r.ok) { btn.textContent = '✓'; return; }
            throw new Error((r && r.error) || 'ko');
          })
          .catch(function () { btn.disabled = false; btn.textContent = label; err(msg.getAttribute('data-errore')); });
      });
    });
  });
})();


/* Link email (21/12/2026): oltre ad aprire l'app di posta, copia l'indirizzo e lo dice con un avviso.
   Così funziona anche su computer dove nessuna app di posta è configurata. */
(function () {
  var testi = {
    it: 'Indirizzo copiato: {m}. Se non si apre la tua app di posta, incollalo in una nuova email.',
    en: 'Address copied: {m}. If your mail app does not open, paste it into a new email.',
    es: 'Dirección copiada: {m}. Si no se abre tu app de correo, pégala en un nuevo email.'
  };
  var timer;
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="mailto:"]');
    if (!a) return;
    var mail = decodeURIComponent(a.getAttribute('href').slice(7).split('?')[0]);
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(mail).catch(function () {});
    var lang = (document.documentElement.lang || 'it').slice(0, 2);
    var t = document.querySelector('.mail-toast');
    if (!t) { t = document.createElement('div'); t.className = 'mail-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = (testi[lang] || testi.it).replace('{m}', mail);
    requestAnimationFrame(function () { t.classList.add('on'); });
    clearTimeout(timer);
    timer = setTimeout(function () { t.classList.remove('on'); }, 5000);
  });
})();
