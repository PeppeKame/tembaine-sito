---
og_image: /assets/img/og/guida-hero.jpg
ref: guida
layout: landing
landing: true
title: La guida gratuita al Tembaine Desert Rally
description: "Scarica gratis la guida completa al Tembaine Desert Rally: percorso, giornata tipo, roadbook, bici, viaggio e packing list. Una settimana in e-bike nel Sahara che ti cambia."
---
{% comment %}
  Pagina lead magnet. Il modulo invia al ponte Apps Script → Brevo (lista 36, opt-in singolo).
  Dopo l'invio si apre la pagina di ringraziamento con il PDF; la guida arriva anche per email.
  I PDF stanno a indirizzi fissi (assets/pdf/tembaine-2027-guida-it|en|es.pdf): quando si aggiorna
  la guida si sostituisce il file e il link resta lo stesso.
{% endcomment %}
{% assign ev = site.data.evento %}
<section class="lm2-hero">
  <div class="lm2-hero-text">
    <p class="kicker">Guida gratuita · 23 pagine · 14–21 novembre 2027</p>
    <h1>Una settimana che ti mette alla prova. Torni a casa diverso.</h1>
    <p class="lead">Sei giorni in e-bike nel Sahara tunisino: roadbook, dune, notti sotto le stelle e una carovana che parte sconosciuta e arriva come un gruppo. Nella guida trovi tutte le informazioni per capire se il Tembaine fa per te e come prepararti.</p>
    <div id="scarica">
      {% include form-guida.html pref="a" titolo="Ricevi la guida gratis" %}
    </div>
  </div>
  <figure class="lm2-hero-photo"><img src="{{ '/assets/img/guida-hero.jpg' | relative_url }}" alt="Alessandro Bettini, fondatore del Tembaine, festeggia con un rider nel deserto"></figure>
</section>

<section class="lm2-count" data-countdown="{{ ev.apertura_iso }}">
  <div class="wrap lm2-count-row">
    <div class="lm2-count-item"><span class="ic ic-calendar-days" aria-hidden="true"></span><p><b><span class="cd-d">--</span> giorni</b>all'apertura delle iscrizioni, il {{ ev.apertura_iscrizioni }}</p></div>
    <div class="lm2-count-item"><span class="ic ic-users-round" aria-hidden="true"></span><p><b>{{ ev.posti }} posti</b>in tutto, a numero chiuso. Quando finiscono, finiscono.</p></div>
    <div class="lm2-count-item"><span class="ic ic-bell-ring" aria-hidden="true"></span><p><b>Avviso in anteprima</b>chi scarica la guida lo riceve per primo, all'apertura</p></div>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap">
    <div class="lm2-head">
      <p class="kicker">Perché leggerla</p>
      <h2>Decidi sapendo cosa ti aspetta</h2>
    </div>
    <div class="lm2-cards">
      <article><span class="ic ic-map" aria-hidden="true"></span><b>01</b><h3>Per capire se fa per te</h3><p>Com'è davvero una settimana nel deserto: le tappe, la sabbia, il caldo e il freddo, i campi. Senza giri di parole.</p></article>
      <article><span class="ic ic-scale" aria-hidden="true"></span><b>02</b><h3>Per scegliere bene</h3><p>Race o Experience, bici tua o <a href="{{ '/noleggio-e-accompagnatori/' | relative_url }}#noleggio">a noleggio</a>, quanta batteria serve: le scelte da fare prima di iscriverti.</p></article>
      <article><span class="ic ic-backpack" aria-hidden="true"></span><b>03</b><h3>Per arrivare pronto</h3><p>Tre mesi di preparazione, il roadbook spiegato, la packing list da spuntare. Ti serve anche dopo l'iscrizione.</p></article>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap media-split lm2-rumore">
    <figure><img src="{{ '/assets/img/rumore.jpg' | relative_url }}" alt="Un rider in curva sulla sabbia solleva una nuvola di polvere tra le dune" loading="lazy" style="object-position:56% 50%"></figure>
    <div>
      <p class="kicker">Il deserto</p>
      <h2>Il rumore resta a casa</h2>
      <ul class="lm2-points">
        <li><span class="ic ic-wind" aria-hidden="true"></span><div><strong>Il deserto</strong>Niente notifiche, niente fretta. Solo la traccia, il vento e la sabbia che cambia colore con la luce.</div></li>
        <li><span class="ic ic-users" aria-hidden="true"></span><div><strong>La carovana</strong>Si pedala insieme, ci si aspetta, ci si aiuta. Dopo sei giorni chi ti era accanto non è più uno sconosciuto.</div></li>
        <li><span class="ic ic-house" aria-hidden="true"></span><div><strong>Il ritorno</strong>Torni con la testa più leggera e la sensazione di aver fatto qualcosa di grande.</div></li>
      </ul>
    </div>
  </div>
</section>

<figure class="photo-band">
  <img src="{{ '/assets/img/claim.jpg' | relative_url }}" alt="Un abbraccio all'arrivo, sulla maglia la scritta Let the desert set you free" loading="lazy">
  <figcaption><div class="wrap">Si parte sconosciuti, si arriva insieme</div></figcaption>
</figure>

<section class="section">
  <div class="wrap">
    <h2>23 pagine per arrivare pronto</h2>
    <ul class="lm-list">
      <li>Come funziona il rally, tappa per tappa</li>
      <li>Una giornata tipo, dall'alba al bivacco</li>
      <li>Race o Experience: quale fa per te</li>
      <li>Come si legge un roadbook</li>
      <li>La bici, la batteria e il Sand Factor</li>
      <li>Dove si dorme, cosa si mangia</li>
      <li>Sicurezza e assistenza</li>
      <li>Viaggio, documenti, eSIM e dinari</li>
      <li>Tre mesi di preparazione</li>
      <li>Acqua e cibo in tappa: zaino idrico, sali, snack e integratori</li>
      <li>La packing list completa, da spuntare</li>
      <li>Quote e iscrizione</li>
      <li>Il deserto com'è davvero: cosa aspettarti</li>
      <li>Le storie di chi c'è stato</li>
    </ul>
    <div class="lm-pages">
      <figure><img src="{{ '/assets/img/guida/copertina.jpg' | relative_url }}?v=3" alt="Copertina della guida" loading="lazy"><figcaption>La copertina</figcaption></figure>
      <figure><img src="{{ '/assets/img/guida/benvenuti.jpg' | relative_url }}?v=3" alt="Pagina di benvenuto di Alessandro Bettini" loading="lazy"><figcaption>Il benvenuto di Alessandro</figcaption></figure>
      <figure><img src="{{ '/assets/img/guida/roadbook.jpg' | relative_url }}?v=3" alt="Pagina sul roadbook" loading="lazy"><figcaption>Leggere il roadbook</figcaption></figure>
      <figure><img src="{{ '/assets/img/guida/packing-list.jpg' | relative_url }}?v=3" alt="Pagina della packing list" loading="lazy"><figcaption>La packing list</figcaption></figure>
    </div>
    <p style="margin-top:24px">In italiano, inglese e spagnolo. La scarichi subito e ti arriva anche via email, in PDF da leggere anche offline.</p>
  </div>
</section>

{% include testimonianze-strip.html %}

<section class="section section-dark lm2-quote">
  <div class="wrap lm2-quote-row">
    <figure><img src="{{ '/assets/img/alessandro.jpg' | relative_url }}" alt="Alessandro Bettini" loading="lazy"></figure>
    <blockquote>
      <p>«Se vieni a pedalare una settimana con noi nel deserto, quando torni sei una persona diversa.»</p>
      <cite><b>Alessandro Bettini</b>Fondatore del Tembaine Desert Rally</cite>
    </blockquote>
  </div>
</section>

<section class="section">
  <div class="wrap lm2-faq">
    <div class="lm2-faq-head">
      <p class="kicker">Prima di scaricarla</p>
      <h2>Quattro risposte veloci</h2>
      <p>Hai un'altra domanda? Trovi tutto nelle <a href="{{ '/faq/' | relative_url }}">domande frequenti</a> o puoi <a href="{{ '/contatti/' | relative_url }}">scriverci</a>.</p>
    </div>
    <div class="faq-group">
      <details open><summary>È gratis?</summary><div><p>Sì. Lasci nome ed email e la scarichi subito.</p></div></details>
      <details><summary>In che formato arriva?</summary><div><p>Un PDF da leggere sul telefono, anche senza rete, o da stampare. Quando la aggiorniamo, il link nella email resta lo stesso.</p></div></details>
      <details><summary>Mi iscrive al rally?</summary><div><p>No. Ti iscrivi solo se e quando vuoi. Ti scriviamo all'apertura delle iscrizioni, il {{ ev.apertura_iscrizioni }}.</p></div></details>
      <details><summary>Ricevo altre email?</summary><div><p>Qualche email sul Tembaine fino all'apertura delle iscrizioni. Ti cancelli con un clic quando vuoi.</p></div></details>
    </div>
  </div>
</section>

<section class="section lm-final">
  <div class="wrap grid-2" style="align-items:center">
    <div>
      <h2>Il primo passo è leggere</h2>
      <p>Nessun impegno: scarichi la guida, la leggi con calma e decidi. Se poi vuoi parlarne, ti rispondiamo noi, non un call center.</p>
    </div>
    {% include form-guida.html pref="b" titolo="Mandami la guida" %}
  </div>
</section>
