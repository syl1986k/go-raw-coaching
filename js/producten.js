/* ============================================================
   JOUW PAKKETTEN
   Dit is de enige plek voor namen, prijzen, teksten en beelden.
   Pas hier iets aan, sla op en ververs de pagina: de hele winkel
   (startpagina, pakketpagina, mandje, afrekenen) verandert mee.

   ZO WERKT HET
   - Verander alleen de tekst tussen de 'aanhalingstekens'.
   - Een apostrof in je tekst? Schrijf dan \' (bijvoorbeeld 'foto\'s').
   - De prijs is een getal met een PUNT: 90 of 89.95 (geen euroteken).
   - Bij 'maanden' zet je hoe lang het pakket duurt. De winkel rekent
     daarmee zelf de prijs per maand en het voordeel uit.
   - Laat de komma's aan het eind van elke regel staan.
   - Verander de id liever niet: die staat in de link van de pagina.

   EIGEN FOTO'S
   1. Zet je foto in de map afbeeldingen/producten, bijv. training-1.jpg.
      Vierkant werkt het mooist, ongeveer 1400 bij 1400 pixels.
   2. Verander 'bestand' naar die naam.
   3. Zet 'illustratie' op false. Dan verdwijnt het label "Illustratie".

   NIEUW PAKKET
   Kopieer een heel blok van { tot en met }, en geef het een nieuwe id.
   ============================================================ */

// Dit zit in ELK pakket. Het staat op de startpagina en bij de beelden van elk pakket.
window.INHOUD = [
  {
    naam: 'Gymschema',
    tekst: 'Een trainingsschema dat past bij jouw doel, ervaring en aantal trainingsdagen.',
    afbeelding: { bestand: 'training.webp', illustratie: true, omschrijving: 'Zwarte kettlebell met een limoengroene ring' }
  },
  {
    naam: 'Voedingsplan op maat',
    tekst: 'Een plan dat aansluit op je doel en op wat je graag eet.',
    afbeelding: { bestand: 'voeding.webp', illustratie: true, omschrijving: 'Donkere kom met een groene appel en blauwe bessen' }
  },
  {
    naam: 'Contact via WhatsApp',
    tekst: 'Stel je vragen en vertel hoe het gaat.',
    afbeelding: { bestand: 'contact.webp', illustratie: true, omschrijving: 'Telefoon met een gesprek en een kleine grafiek' }
  }
];

window.PRODUCTEN = [

  {
    id: '1-maand',
    naam: '1 maand',
    soort: 'Start',
    maanden: 1,
    prijs: 90,
    kort: 'Kennismaken met coaching. Je krijgt een gymschema en een voedingsplan voor één maand.',
    uitleg: [
      'Wil je eerst ervaren hoe coaching werkt? Begin dan met één maand. Je vertelt wat je doel is en krijgt een schema en een voedingsplan die daarbij passen.',
      'Heb je onderweg een vraag over een oefening of een maaltijd? Stuur een bericht via WhatsApp.'
    ],
    specificaties: [
      ['Duur', '1 maand'],
      ['Training', 'Gymschema op maat'],
      ['Voeding', 'Voedingsplan op maat'],
      ['Contact', 'Via WhatsApp']
    ],
    afbeeldingen: [
      { bestand: 'maand-1.webp', illustratie: true, omschrijving: 'Halter met één schijf aan elke kant' }
    ]
  },

  {
    id: '2-maanden',
    naam: '2 maanden',
    soort: 'Doorpakken',
    maanden: 2,
    prijs: 150,
    kort: 'Meer tijd om ritme te vinden. Na de eerste maand kan je plan worden aangepast.',
    uitleg: [
      'In twee maanden heb je tijd om te wennen aan je trainingen en je voeding.',
      'Na de eerste maand kijken we samen wat goed gaat en wat anders mag. Je plan kan daarna worden aangepast.'
    ],
    specificaties: [
      ['Duur', '2 maanden'],
      ['Training', 'Gymschema op maat'],
      ['Voeding', 'Voedingsplan op maat'],
      ['Aanpassen', 'Kan elke maand'],
      ['Contact', 'Via WhatsApp']
    ],
    afbeeldingen: [
      { bestand: 'maand-2.webp', illustratie: true, omschrijving: 'Halter met twee schijven aan elke kant' }
    ]
  },

  {
    id: '3-maanden',
    naam: '3 maanden',
    soort: 'Volhouden',
    maanden: 3,
    prijs: 210,
    kort: 'De langste begeleiding en de laagste prijs per maand. Je plan kan elke maand mee veranderen.',
    uitleg: [
      'Met drie maanden heb je de meeste tijd om aan je doel te werken.',
      'Elke maand kijken we hoe het gaat. Je gymschema en voedingsplan kunnen dan mee veranderen.'
    ],
    specificaties: [
      ['Duur', '3 maanden'],
      ['Training', 'Gymschema op maat'],
      ['Voeding', 'Voedingsplan op maat'],
      ['Aanpassen', 'Kan elke maand'],
      ['Contact', 'Via WhatsApp']
    ],
    afbeeldingen: [
      { bestand: 'maand-3.webp', illustratie: true, omschrijving: 'Halter met drie schijven aan elke kant' }
    ]
  }

];
