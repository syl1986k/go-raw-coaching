# NOCTA webshop

Donkere, moderne webshop met 3 voorbeeldproducten. De eigenaar is geen programmeur en spreekt Nederlands: leg uit in gewone taal, geen jargon.

## Stack
- Gewone HTML, CSS en JavaScript. Geen build, geen npm. `index.html` opent direct in de browser.
- `css/style.css`: alle kleuren staan als variabelen bovenaan (`:root`).
- `js/lines.js`: bewegende lijnen die de muis volgen (canvas `#fx`), met aan/uit-knop.
- `js/cart.js`: winkelmandje, bewaart in localStorage. Producten worden gelezen uit `data-id`, `data-name` en `data-price` op elke `.card` in `index.html`.

## Stijl
- Bijna zwart (`#0a0a0b`), accent limoengroen (`#d4ff3a`), koppen Space Grotesk, tekst Inter.
- Rustig en premium. Geen emoji, geen felle kleurvlakken.
- Knoppen minimaal 44px hoog, goed leesbaar contrast, werkt op telefoon.

## Regels
- Producten, prijzen en teksten zijn verzonnen voorbeelden. Plaatsen met [HAAKJES] moet de eigenaar invullen.
- Geen gezondheids- of andere claims verzinnen.
- Afrekenen is nog niet gekoppeld. Verzin geen betaalgegevens of sleutels; vraag de eigenaar om ze zelf in te voeren.
- Houd het simpel: liever een kleine wijziging dan alles herschrijven.

## Test
Open `index.html` in de browser, of start `python3 -m http.server 4190` in deze map en ga naar http://127.0.0.1:4190.
