# GO RAW Coaching (map: Nocta-webshop)

Winkel naast de blog Darkform (darkform.nl, project `~/orca/projects/Darkform`): hier koop je coaching met Larry, de AI-coach van Darkform. Supplementen komen misschien later; toon daar nu niets over.
Donkere, moderne proefwinkel met 3 coachingspakketten (1, 2 of 3 maanden: € 90, € 150, € 210), lokaal volledig te doorlopen. De eigenaar is geen programmeur: leg uit in gewone taal, geen jargon, en in de taal waarin de eigenaar schrijft (meestal Pools). De winkel zelf is Nederlands.
De vroegere elektronicawinkel "Nocta" staat compleet in `oude-versie-elektronica/`. Niet aanpassen en niet online zetten.

## Stack
- Gewone HTML, CSS en JavaScript. Geen build, geen npm. Alles moet werken door dubbelklikken (file://): dus geen fetch van lokale bestanden en geen ES-modules.
- `js/producten.js`: enige plek voor pakketten (naam, prijs, `maanden`, teksten, afbeeldingen) en `window.INHOUD` (wat in elk pakket zit). Prijs per maand en voordeel worden uitgerekend. `aanrader: true` geeft het label "Onze aanrader", `verschil` de regels op de kaart. `type: 'coaching'` is de soort: `WINKEL.pakketten` bevat alleen die soort, dus een later ander type komt niet vanzelf op de startpagina of in de voet.
- `js/instellingen.js`: `bedrijf` (gegevens) en `afspraken` (antwoordtijd, dagen, wie controleert, leeftijd). In HTML via `data-vul="email"` of `data-vul="antwoordtijd"`. Vul zulke afspraken nooit los in de HTML in.
- `js/layout.js`: bovenbalk, voet en hulpjes (`window.WINKEL`). Bedragen zijn intern altijd centen.
- `js/cart.js`: mandje in een `<dialog>`, op elke pagina. Er past precies één pakket in, een ander kiezen vervangt het. localStorage `goraw-mandje` = pakket-id; onbekende inhoud wordt genegeerd. Knop met `data-in-mandje="id"` werkt overal.
- `js/lines.js`: bewegende lijnen (canvas `#fx`), keuze in localStorage `goraw-animatie`, standaard uit bij prefers-reduced-motion.
- `js/kaart.js`, `start.js`, `product.js`, `afrekenen.js`, `bevestiging.js`: per pagina. Volgorde van scripts: producten, instellingen, layout, lines, cart, dan de pagina.
- `product.html?id=1-maand` is één pagina voor alle pakketten.
- `index.html` bevat de secties Larry, voorbeeldplan, WhatsApp en veelgestelde vragen (`<details>`). `afbeeldingen/larry.webp` is een uitsnede van `img/coach.jpg` van Darkform.
- `css/style.css`: kleuren als variabelen bovenaan (`:root`). Lettertypen lokaal in `fonts/` met OFL-licentie.
- Afbeeldingen: zelf gerenderde illustraties (webp, doorzichtige achtergrond). Bij `illustratie: true` hoort een `-klein.webp` ernaast; echte foto's (`illustratie: false`) hebben die niet nodig.

- De `?v=...` achter css en js in elke pagina voorkomt dat bezoekers oude bestanden zien. Verhoog hem op alle pagina's bij elke publicatie.

## Stijl
- Bijna zwart (`#0a0a0b`), accent limoengroen (`#d4ff3a`), koppen Space Grotesk, tekst Inter.
- Rustig en premium. Geen emoji, geen felle kleurvlakken.
- Knoppen minimaal 44px hoog, goed leesbaar contrast, werkt op telefoon.

## Regels
- Vastgesteld door de eigenaar: Larry maakt een opzet, een mens kijkt elk plan na voordat de klant het krijgt. Noem daarbij geen naam, diploma of beroepstitel. Wie op WhatsApp antwoordt, antwoordtijd en dagen zijn nog open.
- Larry is een AI-coach, geen mens. Zeg dat overal waar zijn naam staat. Bij de foto staat altijd dat het een model is. Verzin geen diploma's, ervaring, levensverhaal of resultaten, en wek niet de indruk dat een mens de coach is.
- Link alleen naar Darkform-artikelen die bestaan (`https://darkform.nl/#blog-kracht`, `#blog-eten`, `#blog-slaap`, `#blog-stijf`, `#blog-langzaam`).
- Het voorbeeldplan blijft gelabeld als voorbeeld, zonder calorieën, hoeveelheden op maat of beloofd resultaat.
- Deze map staat publiek op GitHub Pages. Pushen zet wijzigingen meteen online: alleen doen als de eigenaar dat vraagt.
- Prijzen, duur, WhatsApp-contact en maandelijks aanpassen komen van de eigenaar. De overige teksten zijn een voorstel. Plaatsen met [HAAKJES] moet de eigenaar invullen.
- Geen gezondheids-, afval- of resultaatclaims verzinnen. Vraag in de winkel niet naar gezondheidsgegevens.
- Afrekenen is een PROEFBESTELLING en moet dat zichtbaar zeggen. Verzin geen betaalgegevens of sleutels; vraag de eigenaar om ze zelf in te voeren. Sleutels horen nooit in deze bestanden.
- Bewaar persoonsgegevens nergens, ook niet in localStorage of de link. De bevestiging krijgt alleen pakket en bedrag (sessionStorage).
- Geen reviews, klantaantallen, keurmerken, nep-kortingen of aftellers.
- Infopagina's blijven gemarkeerd als concept en elke pagina houdt `noindex` totdat de eigenaar echt open wil.
- Houd het simpel: liever een kleine wijziging dan alles herschrijven.

## Test
Open `index.html` in de browser, of start `python3 -m http.server 4190` in deze map en ga naar http://127.0.0.1:4190.
Loop na een wijziging de route na op 1400 en 390 breed: pakket, mandje, ander pakket kiezen, verwijderen, afrekenen met fouten, bevestiging, mandje leeg. Open ook de veelgestelde vragen met Tab, Enter en spatie.
