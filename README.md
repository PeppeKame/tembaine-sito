# Tembaine Desert Rally · sito vetrina

Sito pubblico di tembainedesertrally.com, pubblicato con **GitHub Pages** (stesso metodo di peppeesposto.cc e Unpaved Roads).
Le iscrizioni, i pagamenti e l'area iscritti stanno nel **portale** su `iscrizioni.tembainedesertrally.com` (WordPress + WooCommerce + plugin `tembaine-portal`).

## Come è fatto

GitHub Pages compila il sito con Jekyll ad ogni push: non serve nessun build in locale.

| Cartella / file | Cosa contiene |
|---|---|
| `_config.yml` | Titolo, indirizzi del portale, email, social |
| `_data/evento.yml` | **Dati dell'edizione in un solo posto**: date, quote, rate, tappe, categorie. Cambi qui e si aggiorna tutto il sito |
| `_data/nav.yml` | Menu principale e menu del piè di pagina |
| `_layouts/` | Struttura delle pagine (`default` = testata e piede, `page` = pagine interne) |
| `_includes/` | Pezzi riusati: testata, piede, fascia iscrizioni, fascia guida, modulo della guida (Brevo), pixel |
| `index.html` | Home |
| `*.md` | Pagine interne, una per file. Il testo si scrive in Markdown |
| `en/`, `es/` | Versioni inglese e spagnola (da tradurre) |
| `assets/` | CSS, JavaScript, immagini |

Segnaposto da sostituire: `[DATE 2027]`, `[DATA]`, `[KM]`, `[PREZZO]`, `[PERCORSO]`, `BREVO_FORM_ACTION_URL`. I riquadri gialli `todo` nelle pagine indicano i testi ancora da scrivere: le fonti sono nel documento Drive "Guida 2027 e inventario dei testi del sito – Tembaine".

## Pubblicare su GitHub Pages (prima volta)

1. Creare il repository `tembaine-sito` su GitHub e fare il push del branch `main`.
2. Su GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → main / (root)**.
3. Il sito è subito visibile su `https://<utente>.github.io/tembaine-sito/`. Finché si lavora a questo indirizzo, in `_config.yml` impostare `baseurl: "/tembaine-sito"`.

## Passaggio al dominio tembainedesertrally.com (al lancio)

1. In `_config.yml` rimettere `baseurl: ""`.
2. Su GitHub: Settings → Pages → Custom domain → `tembainedesertrally.com` (crea il file `CNAME`), poi spuntare **Enforce HTTPS**.
3. Nel DNS del dominio (pannello SiteGround):
   - record **A** per `@` verso 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - record **CNAME** per `www` verso `<utente>.github.io`
   - lasciare il sottodominio `iscrizioni` puntato a SiteGround, dove vive il portale
4. Prima di cambiare il DNS: backup completo del sito WordPress attuale.

## Vedere il sito in locale (facoltativo)

```
bundle install
bundle exec jekyll serve
```
Poi aprire http://localhost:4000.

## Regola di stile (v4, dal 14 dicembre 2026)

Riferimento scelto da Peppe: desertbikerace.org (video in apertura, programma giorno per giorno, footer).

- **Editoriale, foto grandi**: le foto a pieno formato raccontano, il testo accompagna. Sfondo sabbia chiaro, sezioni scure solo per contrasto.
- **Icone sottili a linea** (Lucide, tratto 1.3), un solo colore (ruggine, giallo su scuro), senza riquadri o cerchi colorati. Si generano con `python3 tools/icone.py .`
- **Niente schede chiuse**: blocchi aperti separati da filetti sottili.
- **Home**: video in apertura (`assets/video/hero.mp4`, montaggio di Igor Biddau, dicembre 2026; ricompresso a 1280x720 senza audio), striscia con le tappe e i numeri chiave, poi "La tua settimana, giorno per giorno" (`_includes/settimana.html`).
- **Foto**: solo dalla cartella professionale 2024 (o Soldano quando arrivano), tutte con lo stesso color grade: `python3 tools/grade.py <originali> assets/img`. Mai foto con Peppe; Alessandro solo in Chi siamo.
