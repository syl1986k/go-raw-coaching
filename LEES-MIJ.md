# GO RAW Coaching: przeczytaj mnie

## Jak otworzyć sklep
Kliknij dwa razy `index.html`. Sklep otworzy się w przeglądarce.

Wersja próbna jest też w internecie: https://syl1986k.github.io/go-raw-coaching/. Zmiany w tym folderze pojawią się tam dopiero wtedy, gdy poprosisz Claude o ich opublikowanie.

Linie w tle się nie ruszają? Kliknij u góry **Animatie: uit**.

## Darkform i GO RAW
Darkform (darkform.nl) to blog z poradami. GO RAW Coaching to sklep obok niego, w którym kupuje się coaching z Larrym. Larry to **AI, nie człowiek**, i sklep mówi o tym wprost. Na zdjęciu jest model.

## Co działa
- Strona główna: Larry, pakiety, przykładowy plan, pytania przez WhatsApp i najczęstsze pytania.
- Pakiet na 3 miesiące ma napis „Onze aanrader” (nasza rekomendacja).
- Osobna strona każdego pakietu i koszyk. W koszyku jest zawsze jeden pakiet, wybór innego go zastępuje.
- Zamówienie ze sprawdzaniem pól i potwierdzenie na końcu.
- To **zamówienie próbne**: nikt nic nie płaci, a dane klienta nie są zapisywane.

## Co gdzie zmienić
Otwórz plik w edytorze tekstu, zmień tekst, zapisz i odśwież stronę.

| Co | Gdzie |
|---|---|
| Pakiety, ceny, opisy, zdjęcia | `js/producten.js` |
| Dane firmy, numer WhatsApp, czas odpowiedzi i inne ustalenia z klientem | `js/instellingen.js` |
| Duży napis, Larry, przykładowy plan, trzy kroki i najczęstsze pytania | `index.html` |
| Start i rezygnacja | `starten-en-stoppen.html` |
| Kontakt, prywatność, regulamin | `contact.html`, `privacy.html`, `voorwaarden.html` |
| Kolory | góra pliku `css/style.css` |

Cenę za miesiąc i oszczędność sklep liczy sam.

## Twoje decyzje
Wpisz je w `js/instellingen.js`, w części `afspraken`. Pojawią się same na wszystkich stronach.
1. Kto odpisuje na WhatsApp: Larry (AI) czy człowiek?
2. Jak szybko odpisujesz i w jakie dni?
3. Jak szybko klient dostaje pierwszą wiadomość i gotowy plan? Kiedy zaczyna się jego okres?
4. Co dzieje się po ostatnim miesiącu?
5. Czy zgadzasz się na wiek od 18 lat? To tylko propozycja.

Już ustalone: Larry przygotowuje plan, a człowiek sprawdza każdy plan, zanim dostanie go klient. Tak jest napisane w sklepie, więc tak musi też być naprawdę.

Sprawdź też, czy to się zgadza: przy 1 miesiącu plan się nie zmienia, przy 2 miesiącach może się zmienić raz, przy 3 miesiącach dwa razy. Zmienisz to w `js/producten.js`.

Przykładowy plan treningu i jedzenia to propozycja. Niech zobaczy go ktoś, kto zna się na treningu i żywieniu.

## Opinie klientów
W sklepie nie ma opinii, bo nie ma jeszcze klientów. Prawdziwe opinie dodamy później, tylko za zgodą tych osób. Nie wymyślamy ich.

## Czego brakuje do prawdziwej sprzedaży
1. Dane firmy i numer WhatsApp.
2. Twoje decyzje z listy wyżej i zasady zwrotu pieniędzy.
3. Działający Larry. Na Darkform ma teraz tylko gotowe odpowiedzi i nie jest połączony z WhatsApp.
4. Regulamin i prywatność sprawdzone przez prawnika, także zasady dla danych o zdrowiu i dla AI.
5. Sprawdzenie, czy wolno używać nazwy GO RAW Coaching.
6. Konto do płatności, np. Mollie lub Stripe. Nie wpisuj haseł ani kluczy na czacie ani w tych plikach.
7. Sposób odbierania zamówień i adres strony. Wtedy trzeba też usunąć `noindex` z każdej strony.

## Stary sklep z elektroniką
Leży cały w folderze `oude-versie-elektronica`. Otwórz w nim `index.html`.
