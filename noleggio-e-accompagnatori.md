---
ref: noleggio
layout: rich
title: Noleggio e accompagnatori
intro: "Vieni senza la tua e-bike? La trovi pronta in Tunisia. Vuoi portare qualcuno che non pedala? Segue la carovana in jeep e vive il rally con te."
description: Noleggio e-bike preparate per il deserto e formula accompagnatori per chi segue il Tembaine Desert Rally senza pedalare. Cosa comprendono, come si prenotano, quote.
hero_img: /assets/img/noleggio-hero.jpg
hero_pos: 62% 30%
---
{% assign ev = site.data.evento %}
<section class="section nol-intro">
  <div class="wrap">
    <div class="nol-pick">
      <a class="nol-card" href="#noleggio">
        <span class="ic ic-bike" aria-hidden="true"></span>
        <p class="nol-tag">Per chi pedala</p>
        <h2>Noleggio e-bike</h2>
        <p>Un'e-MTB full suspension preparata per la sabbia, pronta alla partenza. Niente bici da spedire.</p>
        <p class="nol-price">{% if ev.quote.noleggio != "" %}<b>{{ ev.quote.noleggio }}</b> in aggiunta alla quota del rally{% else %}<b>Quota 2027 in arrivo</b>{% endif %}</p>
        <span class="nol-go">Scopri il noleggio <span class="ic ic-arrow-down" aria-hidden="true"></span></span>
      </a>
      <a class="nol-card nol-card-dark" href="#accompagnatori">
        <span class="ic ic-car-front" aria-hidden="true"></span>
        <p class="nol-tag">Per chi non pedala</p>
        <h2>Accompagnatori</h2>
        <p>Il tuo compagno, un familiare, un amico: segue la carovana in jeep con le guide locali e vive il rally da dentro.</p>
        <p class="nol-price">{% if ev.quote.accompagnatori != "" %}<b>{{ ev.quote.accompagnatori }}</b> a persona{% else %}<b>Quota 2027 in arrivo</b>{% endif %}</p>
        <span class="nol-go">Scopri la formula <span class="ic ic-arrow-down" aria-hidden="true"></span></span>
      </a>
    </div>
  </div>
</section>

<section class="section section-alt" id="noleggio">
  <div class="wrap">
    <div class="nol-head">
      <p class="kicker">Noleggio e-bike</p>
      <h2>La bici la trovi in Tunisia, pronta per la sabbia</h2>
      <p class="lead">Spedire la propria e-bike nel deserto non è per tutti: imballo, trasporto, il rischio di danni. Con il noleggio trovi alla partenza un'e-MTB scelta, controllata e preparata dall'organizzazione per i chilometri e la sabbia del Tembaine.</p>
    </div>

    <h3 class="nol-sub">La bici</h3>
    <ul class="spec-grid">
      <li><span class="ic ic-bike" aria-hidden="true"></span><b>Full suspension</b>Biammortizzata, per affrontare terreni sabbiosi e piste pietrose.</li>
      <li><span class="ic ic-battery-full" aria-hidden="true"></span><b>Batteria da almeno 750 Wh</b>Le prove speciali sono dimensionate proprio su questa capacità: finisci le tappe più lunghe senza ansia.</li>
      <li><span class="ic ic-zap" aria-hidden="true"></span><b>Motore da 250 W</b>Assistenza fino a 25 km/h, a norma EN 15194.</li>
      <li><span class="ic ic-ruler" aria-hidden="true"></span><b>Regolata su di te</b>Taglia e set-up in base ad altezza e peso che ci indichi all'iscrizione.</li>
    </ul>

    <div class="nol-two">
      <div>
        <h3 class="nol-sub">Cosa comprende</h3>
        <ul class="tick-list">
          <li>La bici consegnata controllata, carica e regolata prima del prologo</li>
          <li>L'assistenza meccanica all'arrivo di ogni tappa, come per tutti i concorrenti</li>
          <li>La ricarica delle batterie al campo, ogni sera</li>
          <li>Le piccole regolazioni sul posto con il team tecnico</li>
          <li>Nessuna bici da imballare e spedire: nella cassa metti solo la tua attrezzatura</li>
        </ul>
      </div>
      <div>
        <h3 class="nol-sub">Cosa resta a te</h3>
        <ul class="tick-list tick-no">
          <li>Pedali, sella e manopole tue, se preferisci le tue abitudini</li>
          <li>Casco, zaino idrico e il kit di riparazione personale</li>
          <li><strong>Gli eventuali danni alla bici</strong>: sono a carico di chi la noleggia</li>
          <li>Il rispetto delle condizioni di noleggio, che ricevi entro il 30 giugno 2027</li>
        </ul>
      </div>
    </div>

    <h3 class="nol-sub">Come si prenota</h3>
    <ol class="nol-steps">
      <li><b>01</b><strong>All'iscrizione</strong>Nel portale scegli "e-bike a noleggio" quando ti iscrivi al rally. L'acconto resta di 500 €: i 490 € del noleggio si aggiungono alle due rate.</li>
      <li><b>02</b><strong>Taglia e set-up</strong>Indichi altezza e peso: ci servono per assegnarti la taglia giusta.</li>
      <li><b>03</b><strong>Il ritiro</strong>La trovi pronta in Tunisia prima del prologo, con il team tecnico per le ultime regolazioni.</li>
      <li><b>04</b><strong>La riconsegna</strong>La lasci all'arrivo dell'ultima tappa. Riparti leggero.</li>
    </ol>
    <div class="nol-notes">
      <p class="nol-note"><span class="ic ic-triangle-alert" aria-hidden="true"></span> <span><strong>Le biciclette a noleggio sono 50</strong> e si assegnano in ordine di iscrizione: se ti serve, prenotala subito insieme al tuo posto.</span></p>
      <p class="nol-note nol-note-strong"><span class="ic ic-shield-alert" aria-hidden="true"></span> <span><strong>Gli eventuali danni alla bici sono a carico di chi la noleggia.</strong> La normale usura non la paghi. Entro il 30 giugno 2027 ti mandiamo le condizioni di noleggio con il listino dei ricambi: se non le accetti, passi alla bici tua e ti rimborsiamo per intero i 490 €. Alla consegna e alla riconsegna controlliamo la bici insieme a te.</span></p>
    </div>

    <div class="faq-group nol-faq">
      <details><summary>Posso scegliere marca e modello?</summary><div><p>No: le bici sono quelle della flotta del rally, scelte per affidabilità e autonomia nel deserto. Ti assegniamo il modello e la taglia giusti per te.</p></div></details>
      <details><summary>La bici a noleggio basta per la Race?</summary><div><p>Sì. Ha le stesse caratteristiche richieste dal <a href="{{ '/regolamento/' | relative_url }}">regolamento</a> e l'assistenza tecnica è la stessa delle bici dei concorrenti.</p></div></details>
      <details><summary>Posso provarla prima del rally?</summary><div><p>Stiamo lavorando per portare la flotta anche alle giornate di <a href="{{ '/road-to-tembaine/' | relative_url }}">Road to Tembaine</a> in primavera, così da provarla in Italia.</p></div></details>
      <details><summary>E se la bici si danneggia?</summary><div><p>I danni sono a carico di chi noleggia. La normale usura (pastiglie, copertoni consumati dalla sabbia) è coperta; rotture dovute a cadute o a un uso scorretto si pagano secondo il listino dei ricambi delle condizioni di noleggio, che ricevi entro il 30 giugno 2027. Il nostro team tecnico ti aiuta comunque a ripartire subito.</p></div></details>
      <details><summary>E se cambio idea?</summary><div><p>Per il noleggio valgono le stesse regole della quota del rally: l'acconto dell'iscrizione non è rimborsabile, di quanto hai versato per il noleggio ti restituiamo l'80% fino al 30 settembre 2027 e il 50% fino al 31 ottobre 2027. Dopo, nessun rimborso. Trovi tutto nelle <a href="{{ '/rimborsi/' | relative_url }}">regole di rimborso</a>.</p></div></details>
    </div>
  </div>
</section>

<section class="section" id="accompagnatori">
  <div class="wrap">
    <div class="acc-grid">
      <figure class="acc-photo"><img src="{{ '/assets/img/accompagnatori.jpg' | relative_url }}" alt="Una rider e un accompagnatore abbracciati al traguardo" loading="lazy"></figure>
      <div>
        <p class="kicker">Accompagnatori</p>
        <h2>Vivi il rally da dentro, senza salire in bici</h2>
        <p class="acc-flag"><span class="ic ic-car-front" aria-hidden="true"></span> L'accompagnatore non pedala: segue la carovana sulle jeep dell'organizzazione.</p>
        <p>Il Tembaine è un viaggio prima ancora che una gara. Chi parte con un rider può portare con sé una persona che vuole vivere il deserto da vicino: il compagno o la compagna, un familiare, un amico, il proprio meccanico di fiducia. Non serve nessuna esperienza sportiva.</p>
        <p>Ogni giorno gli accompagnatori viaggiano sulle jeep guidate da guide locali esperte, lungo gli stessi itinerari della gara. E la sera non sono spettatori: fanno parte della carovana, tra campi, hotel e serate con i rider e lo staff.</p>
      </div>
    </div>

    <h3 class="nol-sub">La giornata dell'accompagnatore</h3>
    <ol class="acc-day">
      <li><span class="ic ic-flag" aria-hidden="true"></span><strong>La partenza</strong>Al via con i rider, la mattina.</li>
      <li><span class="ic ic-coffee" aria-hidden="true"></span><strong>Il ristoro</strong>A metà della prova speciale, nel cuore del deserto.</li>
      <li><span class="ic ic-trophy" aria-hidden="true"></span><strong>L'arrivo</strong>Al traguardo ad aspettare il tuo rider.</li>
      <li><span class="ic ic-sunset" aria-hidden="true"></span><strong>La sera</strong>Al campo o in hotel, con tutta la carovana.</li>
    </ol>

    <div class="nol-two acc-incl">
      <div>
        <h3 class="nol-sub">La quota comprende</h3>
        <ul class="tick-list">
          <li>Volo andata e ritorno da Roma Fiumicino alla Tunisia</li>
          <li>Tutti i trasferimenti del programma e il posto sulle jeep dell'organizzazione</li>
          <li>Pernottamenti con il gruppo, tassa di ingresso nel deserto</li>
          <li>Colazione, spuntino a pranzo e cena</li>
          <li>Trasporto dei bagagli da tappa a tappa</li>
          <li>Assistenza sanitaria di base</li>
          <li>SIM tunisina, welcome pack e la partecipazione a tutti i momenti del rally</li>
        </ul>
      </div>
      <div>
        <h3 class="nol-sub">Non comprende</h3>
        <ul class="tick-list tick-no">
          <li>La partecipazione in bici, cronometraggio e classifiche</li>
          <li>Assistenza meccanica dedicata e tesseramenti sportivi</li>
          <li>Il viaggio per arrivare a Roma e ripartire</li>
          <li>Bevande extra, mance e spese personali</li>
        </ul>
        <div class="acc-price"><small>Quota accompagnatore</small><b>{% if ev.quote.accompagnatori != "" %}{{ ev.quote.accompagnatori }}{% else %}In arrivo{% endif %}</b><span>Più bassa di quella di un concorrente: non comprende i costi della gara.</span></div>
      </div>
    </div>

    <h3 class="nol-sub">Come si aggiunge un accompagnatore</h3>
    <ol class="nol-steps">
      <li><b>01</b><strong>Dalla tua iscrizione</strong>Nella pagina di iscrizione del portale aggiungi "accompagnatore" insieme al tuo posto. Fino a 5 per iscrizione.</li>
      <li><b>02</b><strong>I suoi dati</strong>Nome, contatti e documento di viaggio: ci servono per voli, alloggi e jeep.</li>
      <li><b>03</b><strong>Il pagamento</strong>Per l'accompagnatore non c'è acconto: la sua quota si divide in parti uguali sulle tue due rate, entro il 15 aprile e il 15 settembre.</li>
      <li><b>04</b><strong>Si parte insieme</strong>Stesso volo, stessi campi, stessa carovana.</li>
    </ol>
  </div>
</section>
