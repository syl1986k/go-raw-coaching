/* ============================================================
   INSTELLINGEN VAN JE WINKEL
   Je bedrijfsgegevens en je afspraken met klanten.
   Wat je hier invult, verschijnt vanzelf op alle pagina's.
   Zolang er [HAAKJES] staan, ziet een bezoeker dat het nog niet is geregeld.
   ============================================================ */

window.INSTELLINGEN = {

  // Jouw gegevens. Vervang alles tussen de [HAAKJES].
  bedrijf: {
    naam:     '[JOUW BEDRIJFSNAAM]',
    adres:    '[STRAAT EN HUISNUMMER]',
    plaats:   '[POSTCODE EN PLAATS]',
    email:    '[JOUW E-MAILADRES]',
    telefoon: '[JOUW TELEFOONNUMMER]',
    whatsapp: '[JOUW WHATSAPP-NUMMER]',
    kvk:      '[KVK-NUMMER]',
    btw:      '[BTW-NUMMER]'
  },

  // Jouw afspraken met klanten. Vul alleen in wat je echt kunt nakomen.
  afspraken: {
    // Larry is een AI. Een mens kijkt de plannen na voordat een klant ze krijgt.
    wieControleert: 'Een mens kijkt elk plan na voordat je het krijgt.',
    // Krijgt een klant op WhatsApp antwoord van Larry (AI) of van een mens?
    wieAntwoordt:   '[IN TE VULLEN: LARRY (AI) OF EEN MENS]',
    antwoordtijd:   '[IN TE VULLEN: ANTWOORDTIJD]',
    dagen:          '[IN TE VULLEN: DAGEN EN TIJDEN]',
    // Hoe snel na de bestelling hoort een klant iets, en hoe snel is het plan klaar?
    eersteBericht:  '[IN TE VULLEN: HOE SNEL JE CONTACT OPNEEMT]',
    planKlaar:      '[IN TE VULLEN: HOE SNEL HET PLAN KLAAR IS]',
    start:          '[IN TE VULLEN: OP WELKE DAG DE PERIODE BEGINT]',
    naAfloop:       '[IN TE VULLEN: STOPT DE COACHING VANZELF, OF KUN JE VERLENGEN?]',
    // Een voorstel. Akkoord? Haal dan [VOORSTEL] weg.
    leeftijd:       'vanaf 18 jaar [VOORSTEL]'
  }

};
