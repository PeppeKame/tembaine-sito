---
ref: app
layout: rich
title: Area iscritti e app
intro: "Fino alla partenza segui tutto dalla tua area iscritti. In Tunisia il tuo riferimento è Ride with GPS, l'app gratuita che funziona anche senza rete."
description: Come funzionano l'area iscritti prima della partenza e l'app Ride with GPS durante il Tembaine Desert Rally - documenti, pagamenti, programma, come scaricare l'app e attivare il codice della tua categoria.
hero_img: /assets/img/app-hero.jpg
hero_pos: center 98%
---
{% assign rwgps_ios = "https://apps.apple.com/app/ride-with-gps-bike-navigation/id893687399" %}
{% assign rwgps_android = "https://play.google.com/store/apps/details?id=com.ridewithgps.mobile" %}
<section class="section app-pre">
  <div class="wrap">
    <div class="app-head">
      <div>
        <p class="kicker">Prima di partire</p>
        <h2>La tua area iscritti</h2>
        <p class="lead">Con l'iscrizione crei un account. Da lì segui tutto quello che serve per arrivare pronto, in un posto solo.</p>
        {% if site.portale_attivo %}<a class="btn btn-dark app-cta" href="{{ site.portale_account | relative_url }}"><span class="ic ic-circle-user-round" aria-hidden="true"></span>Entra nell'area iscritti</a>{% endif %}
      </div>
      <div class="app-mock" aria-hidden="true">
        <p class="app-mock-title">I tuoi documenti</p>
        <div class="app-mock-row"><span class="ic ic-file-check"></span><div><b>Certificato medico</b><small>Agonistico ciclismo · scade il 30/06/2028</small></div><em class="st-ok">Approvato</em></div>
        <div class="app-mock-row"><span class="ic ic-id-card"></span><div><b>Passaporto</b><small>N. AB•••••12 · scade il 12/03/2031</small></div><em class="st-wait">In verifica</em></div>
        <div class="app-mock-row"><span class="ic ic-wallet"></span><div><b>Seconda rata</b><small>Entro il 15 settembre</small></div><em class="st-todo">Da pagare</em></div>
      </div>
    </div>
    <ul class="app-feats">
      <li><span class="ic ic-user-round-cog" aria-hidden="true"></span><b>La tua iscrizione</b>Categoria, bici tua o <a href="{{ '/noleggio-e-accompagnatori/' | relative_url }}#noleggio">a noleggio</a>, <a href="{{ '/noleggio-e-accompagnatori/' | relative_url }}#accompagnatori">accompagnatore</a>, taglie e contatto di emergenza, da correggere fino alla scadenza.</li>
      <li><span class="ic ic-wallet" aria-hidden="true"></span><b>I pagamenti</b>Acconto versato, rate e scadenze, sempre sotto controllo.</li>
      <li><span class="ic ic-file-check" aria-hidden="true"></span><b>I documenti</b>Certificato medico e passaporto: carichi foto, numero e scadenza, e vedi lo stato della verifica dello staff.</li>
      <li><span class="ic ic-list-checks" aria-hidden="true"></span><b>I passi da spuntare</b>Liberatoria firmata online, spedizione di bici e cassa, eSIM.</li>
      <li><span class="ic ic-calendar-check" aria-hidden="true"></span><b>Il programma</b>Giorno per giorno, con le informazioni dell'organizzazione.</li>
    </ul>
  </div>
</section>

<section class="section section-dark app-rwgps">
  <div class="wrap media-split">
    <figure><img src="{{ '/assets/img/app-navigazione.jpg' | relative_url }}" alt="Un rider passa accanto a un vecchio cartello dipinto a mano nel deserto, con le dune dietro" loading="lazy"></figure>
    <div>
      <p class="kicker">Durante il rally</p>
      <h2>In Tunisia il riferimento è Ride with GPS</h2>
      <p>Nel deserto l'area iscritti passa in secondo piano. Tutte le informazioni del rally sono nell'app <a href="https://ridewithgps.com/" target="_blank" rel="noopener">Ride with GPS</a>.</p>
      <ul class="app-points">
        <li><span class="ic ic-calendar-days" aria-hidden="true"></span><div><strong>Il programma</strong>Ogni giorno, con orari e punti di ritrovo.</div></li>
        <li><span class="ic ic-map-pinned" aria-hidden="true"></span><div><strong>Percorsi e mappe</strong>Con punti acqua, ristori e arrivi.</div></li>
        <li><span class="ic ic-bell" aria-hidden="true"></span><div><strong>Avvisi</strong>Cambi di programma sempre aggiornati dallo staff.</div></li>
      </ul>
      <p class="app-offline"><span class="ic ic-wifi-off" aria-hidden="true"></span><span><strong>Funziona anche senza rete.</strong> Una volta scaricato tutto resta sul telefono, anche in modalità aereo: è quello che serve nel deserto.</span></p>
    </div>
  </div>
  <div class="wrap">
    <p class="app-code"><span class="ic ic-qr-code" aria-hidden="true"></span><span>Ogni categoria ha il suo <strong>codice</strong>, uno per la Race e uno per l'Experience. Lo trovi nella tua area iscritti qualche settimana prima della partenza, insieme a un QR da inquadrare.</span></p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="app-dl-head">
      <div>
        <p class="kicker">Come si scarica</p>
        <h2>Pronto in cinque minuti</h2>
        <p>Ride with GPS è gratuita: non serve l'abbonamento a pagamento. Serve un telefono con iOS 16 o Android 9, o più recenti.</p>
      </div>
      <div class="app-stores">
        <a class="store-btn" href="{{ rwgps_ios }}" target="_blank" rel="noopener"><span class="ic ic-apple" aria-hidden="true"></span><span><small>Scarica su</small>App Store</span></a>
        <a class="store-btn" href="{{ rwgps_android }}" target="_blank" rel="noopener"><span class="ic ic-play" aria-hidden="true"></span><span><small>Disponibile su</small>Google Play</span></a>
        <a class="store-btn store-btn-light" href="https://ridewithgps.com/" target="_blank" rel="noopener"><span class="ic ic-globe" aria-hidden="true"></span><span><small>Sito web</small>ridewithgps.com</span></a>
      </div>
    </div>
    <ol class="nol-steps app-steps">
      <li><b>01</b><strong>Scarica l'app</strong>Da App Store o Google Play, con i pulsanti qui sopra.</li>
      <li><b>02</b><strong>Apri la scorciatoia</strong>Tocca Altro (More), poi Apri scorciatoia (Open Shortcut). Se hai già un account non serve uscire.</li>
      <li><b>03</b><strong>Inserisci il codice</strong>Quello della tua categoria, oppure inquadra il QR.</li>
      <li><b>04</b><strong>Scarica tutto a casa</strong>Tocca Scarica (Download) con il Wi-Fi: percorsi, mappe e guida restano sul telefono.</li>
      <li><b>05</b><strong>Ogni sera</strong>Con la rete in hotel o al campo, apri l'app per gli ultimi aggiornamenti.</li>
    </ol>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap media-split rev app-garmin">
    <figure><img src="{{ '/assets/img/app-briefing.jpg' | relative_url }}" alt="Le e-bike a terra sulla sabbia mentre i rider ascoltano il briefing prima della partenza" loading="lazy"></figure>
    <div>
      <p class="kicker">Roadbook e navigatore</p>
      <h2>Race ed Experience navigano in modo diverso</h2>
      <dl class="app-nav">
        <div><dt>Race</dt><dd>Nelle prove speciali si naviga <strong>solo con il roadbook ufficiale</strong>. Niente tracce GPX: né sul telefono né su Garmin, Wahoo o altri navigatori.</dd></div>
        <div><dt>Experience</dt><dd>Oltre al roadbook puoi usare la <strong>traccia GPX</strong>, anche sul tuo Garmin o Wahoo. Nell'app apri il percorso del giorno, tocca i tre puntini e scegli <strong>Esporta GPX</strong>, poi aprilo con Garmin Connect o con l'app Wahoo e sincronizza il dispositivo. Con un Garmin puoi usare anche l'app <a href="https://apps.garmin.com/apps/773bf1d8-9f65-4e50-8517-e13ffd064d54" target="_blank" rel="noopener">Ride with GPS per Connect IQ</a>, che scarica i percorsi senza cavi.</dd></div>
        <div><dt>Per tutti</dt><dd>Ride with GPS è l'app di riferimento per la logistica, il programma e i percorsi che l'organizzazione mette a disposizione.</dd></div>
      </dl>
      <p class="app-offline app-offline-light"><span class="ic ic-battery-charging" aria-hidden="true"></span><span><strong>Il telefono resta il riferimento</strong> per avvisi e cambi di programma: tienilo carico, con un power bank nello zaino.</span></p>
    </div>
  </div>
</section>
