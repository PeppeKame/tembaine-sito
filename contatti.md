---
layout: rich
title: Contatti
intro: "Iscrizioni, categorie, logistica, partnership o stampa: scrivici e ti risponde una persona dello staff."
description: Contatta il Tembaine Desert Rally per informazioni su iscrizioni, categorie, logistica, partnership, sponsor e stampa.
hero_img: /assets/img/contatti-hero.jpg
hero_pos: center 48%
hero_class: hero-compact
---
<section class="section contatti">
  <div class="wrap">
    <div class="contatti-grid">
      <div class="contatti-main">
        <p class="kicker">Scrivici</p>
        <h2>Una domanda sul rally?</h2>
        <p>Rispondiamo di solito entro due giorni lavorativi. Se sei già iscritto, scrivici dalla stessa email dell'iscrizione: ritroviamo subito i tuoi dati.</p>
        <ul class="contatti-list">
          <li><span class="ic ic-mail" aria-hidden="true"></span><div><small>Email</small><a href="mailto:{{ site.email }}">{{ site.email }}</a></div></li>
          <li><span class="ic ic-phone" aria-hidden="true"></span><div><small>Telefono</small><a href="tel:+390697842449">+39 06 9784 2449</a></div></li>
          {% if site.whatsapp and site.whatsapp != "" %}<li><span class="ic ic-smartphone" aria-hidden="true"></span><div><small>WhatsApp</small><a href="https://wa.me/{{ site.whatsapp }}">Scrivici su WhatsApp</a></div></li>{% endif %}
          <li><span class="ic ic-at-sign" aria-hidden="true"></span><div><small>Social</small><a href="{{ site.instagram }}">Instagram</a> · <a href="{{ site.facebook }}">Facebook</a></div></li>
          <li><span class="ic ic-map-pin" aria-hidden="true"></span><div><small>Sede</small>S.S.D. Tembaine Desert Rally, Via della Muratella 1735, 00054 Fiumicino (RM)</div></li>
        </ul>
      </div>
      <aside class="contatti-prima">
        <p class="kicker">Prima di scriverci</p>
        <a class="cprima" href="{{ '/faq/' | relative_url }}"><span class="ic ic-circle-help" aria-hidden="true"></span><div><b>Domande frequenti</b>Livello, batteria, navigazione, viaggio, quote e rimborsi.</div><span class="ic ic-arrow-right" aria-hidden="true"></span></a>
        <a class="cprima" href="{{ '/guida/' | relative_url }}"><span class="ic ic-book-open" aria-hidden="true"></span><div><b>Guida gratuita</b>Tutto il Tembaine in un PDF, in italiano, inglese e spagnolo.</div><span class="ic ic-arrow-right" aria-hidden="true"></span></a>
        {% if site.portale_attivo %}<a class="cprima" href="{{ site.portale_account | relative_url }}"><span class="ic ic-circle-user-round" aria-hidden="true"></span><div><b>Sei già iscritto?</b>Programma, documenti e pagamenti sono nella tua area iscritti.</div><span class="ic ic-arrow-right" aria-hidden="true"></span></a>{% endif %}
      </aside>
    </div>
  </div>
</section>

<section class="section section-alt pkit" id="partner">
  <div class="wrap">
    <div class="pkit-head">
      <p class="kicker">Aziende, partner e stampa</p>
      <h2>Lavoriamo insieme al Tembaine</h2>
      <p>Un evento seguito dalla TV nazionale, raccontato da fotografi e videomaker per tutta la settimana, con 150 persone che vivono il deserto in prima persona. Qui trovi i materiali per conoscerci.</p>
    </div>
    <div class="pkit-grid">
      <article class="pkit-card">
        <span class="ic ic-handshake" aria-hidden="true"></span>
        <h3>Sponsor</h3>
        <p>Per i marchi che vogliono legarsi all'avventura nel Sahara: visibilità sul percorso e nei contenuti, prodotti in prova sul campo, esperienze per clienti e dipendenti.</p>
        <ul><li>Pubblico e numeri delle edizioni</li><li>Copertura media e contenuti prodotti</li><li>Formule di sponsorizzazione</li></ul>
        <details class="pkit-form">
          <summary class="btn btn-dark"><span class="ic ic-presentation" aria-hidden="true"></span>Scarica la presentazione</summary>
          {% include form-sponsor.html %}
        </details>
      </article>
      <article class="pkit-card">
        <span class="ic ic-building-2" aria-hidden="true"></span>
        <h3>Partner tecnici e territoriali</h3>
        <p>Per aziende di bici, componenti e abbigliamento, tour operator e realtà tunisine che vogliono collaborare all'organizzazione o portare i propri clienti.</p>
        <ul><li>Come funziona la collaborazione</li><li>Servizi e forniture che cerchiamo</li><li>Condizioni per gruppi e agenzie</li></ul>
        <a class="btn btn-dark" href="mailto:{{ site.email }}?subject=Partnership%20Tembaine%202027"><span class="ic ic-presentation" aria-hidden="true"></span>Richiedi la presentazione</a>
      </article>
      <article class="pkit-card" id="stampa">
        <span class="ic ic-newspaper" aria-hidden="true"></span>
        <h3>Stampa e media</h3>
        <p>Per giornalisti, testate e creator: tutto quello che serve per raccontare il rally, con foto ad alta risoluzione libere per l'uso editoriale.</p>
        <ul><li>Comunicato stampa 2027</li><li>Foto e video delle edizioni</li><li>Loghi, numeri e contatto stampa</li></ul>
        <a class="btn btn-sun" href="{{ '/stampa/' | relative_url }}"><span class="ic ic-newspaper" aria-hidden="true"></span>Vai all'area stampa</a>
      </article>
    </div>
    <a class="link-arrow" href="{{ '/edizioni-e-media/' | relative_url }}">Cosa hanno scritto di noi: edizioni e media <span class="ic ic-arrow-right" aria-hidden="true"></span></a>
  </div>
</section>
