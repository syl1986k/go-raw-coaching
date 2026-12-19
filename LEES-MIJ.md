# GO RAW Coaching: przeczytaj mnie

## Jak otworzyć sklep
Kliknij dwa razy `index.html`. Sklep otworzy się w przeglądarce. Nic nie jest w internecie.

Linie w tle się nie ruszają? Kliknij u góry **Animatie: uit**.

## Co działa
- Strona główna, osobna strona każdego pakietu i koszyk. W koszyku jest zawsze jeden pakiet, wybór innego go zastępuje.
- Zamówienie ze sprawdzaniem pól i potwierdzenie na końcu.
- To **zamówienie próbne**: nikt nic nie płaci, a dane klienta nie są zapisywane.

## Co gdzie zmienić
Otwórz plik w edytorze tekstu, zmień tekst, zapisz i odśwież stronę.

| Co | Gdzie |
|---|---|
| Pakiety, ceny, opisy, zdjęcia | `js/producten.js` |
| Dane firmy i numer WhatsApp | `js/instellingen.js` |
| Duży napis i trzy kroki na stronie głównej | `index.html` |
| Start i rezygnacja | `starten-en-stoppen.html` |
| Kontakt, prywatność, regulamin | `contact.html`, `privacy.html`, `voorwaarden.html` |
| Kolory | góra pliku `css/style.css` |

Cenę za miesiąc i oszczędność sklep liczy sam.

## Czego brakuje do prawdziwej sprzedaży
1. Dane firmy i numer WhatsApp.
2. Twoje zasady: kiedy zaczyna się coaching, jak szybko odpisujesz, co po ostatnim miesiącu, kiedy zwracasz pieniądze.
3. Regulamin i prywatność sprawdzone przez prawnika, także zasady dla danych o zdrowiu.
4. Sprawdzenie, czy wolno używać nazwy GO RAW Coaching.
5. Konto do płatności, np. Mollie lub Stripe. Nie wpisuj haseł ani kluczy na czacie ani w tych plikach.
6. Sposób odbierania zamówień, adres strony i miejsce w internecie. Wtedy trzeba też usunąć `noindex` z każdej strony.

## Stary sklep z elektroniką
Leży cały w folderze `oude-versie-elektronica`. Otwórz w nim `index.html`.
