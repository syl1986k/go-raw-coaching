# GO RAW Coaching (map: Nocta-webshop)

Donkere, moderne proefwinkel met 3 coachingspakketten (1, 2 of 3 maanden: € 90, € 150, € 210), lokaal volledig te doorlopen. De eigenaar is geen programmeur: leg uit in gewone taal, geen jargon, en in de taal waarin de eigenaar schrijft (meestal Pools). De winkel zelf is Nederlands.
De vroegere elektronicawinkel "Nocta" staat compleet in `oude-versie-elektronica/`. Niet aanpassen en niet online zetten.

## Stack
- Gewone HTML, CSS en JavaScript. Geen build, geen npm. Alles moet werken door dubbelklikken (file://): dus geen fetch van lokale bestanden en geen ES-modules.
- `js/producten.js`: enige plek voor pakketten (naam, prijs, `maanden`, teksten, afbeeldingen) en `window.INHOUD` (wat in elk pakket zit). Prijs per maand en voordeel worden uitgerekend.
- `js/instellingen.js`: bedrijfsgegevens. In HTML via `data-vul="email"`.
- `js/layout.js`: bovenbalk, voet en hulpjes (`window.WINKEL`). Bedragen zijn intern altijd centen.
- `js/cart.js`: mandje in een `<dialog>`, op elke pagina. Er past precies één pakket in, een ander kiezen vervangt het. localStorage `goraw-mandje` = pakket-id; onbekende inhoud wordt genegeerd. Knop met `data-in-mandje="id"` werkt overal.
- `js/lines.js`: bewegende lijnen (canvas `#fx`), keuze in localStorage `goraw-animatie`, standaard uit bij prefers-reduced-motion.
- `js/kaart.js`, `start.js`, `product.js`, `afrekenen.js`, `bevestiging.js`: per pagina. Volgorde van scripts: producten, instellingen, layout, lines, cart, dan de pagina.
- `product.html?id=1-maand` is één pagina voor alle pakketten.
- `css/style.css`: kleuren als variabelen bovenaan (`:root`). Lettertypen lokaal in `fonts/` met OFL-licentie.
- Afbeeldingen: zelf gerenderde illustraties (webp, doorzichtige achtergrond). Bij `illustratie: true` hoort een `-klein.webp` ernaast; echte foto's (`illustratie: false`) hebben die niet nodig.

## Stijl
- Bijna zwart (`#0a0a0b`), accent limoengroen (`#d4ff3a`), koppen Space Grotesk, tekst Inter.
- Rustig en premium. Geen emoji, geen felle kleurvlakken.
- Knoppen minimaal 44px hoog, goed leesbaar contrast, werkt op telefoon.

## Regels
- Prijzen, duur, WhatsApp-contact en maandelijks aanpassen komen van de eigenaar. De overige teksten zijn een voorstel. Plaatsen met [HAAKJES] moet de eigenaar invullen.
- Geen gezondheids-, afval- of resultaatclaims verzinnen. Vraag in de winkel niet naar gezondheidsgegevens.
- Afrekenen is een PROEFBESTELLING en moet dat zichtbaar zeggen. Verzin geen betaalgegevens of sleutels; vraag de eigenaar om ze zelf in te voeren. Sleutels horen nooit in deze bestanden.
- Bewaar persoonsgegevens nergens, ook niet in localStorage of de link. De bevestiging krijgt alleen pakket en bedrag (sessionStorage).
- Geen reviews, klantaantallen, keurmerken, nep-kortingen of aftellers.
- Infopagina's blijven gemarkeerd als concept en elke pagina houdt `noindex` totdat de eigenaar echt open wil.
- Houd het simpel: liever een kleine wijziging dan alles herschrijven.

## Test
Open `index.html` in de browser, of start `python3 -m http.server 4190` in deze map en ga naar http://127.0.0.1:4190.
Loop na een wijziging de route na op 1400 en 390 breed: pakket, mandje, ander pakket kiezen, verwijderen, afrekenen met fouten, bevestiging, mandje leeg.
