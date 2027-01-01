# CappyQuiz

🌐 **Opis, zrzuty ekranu i wskazówki dla nauczycieli:** [CappyQuiz na CappySoft.pl](https://cappysoft.pl/2026/12/25/cappyquiz/)

Bezpłatne quizy na żywo dla klasy, z kapibarami. Prowadzący pokazuje grę na rzutniku, a uczniowie odpowiadają na telefonach. Bez kont, bez reklam i bez śledzenia.

**Gra:** https://app.cappysoft.pl/CappyQuiz/ · **Dla graczy:** https://app.cappysoft.pl/CappyQuiz/gracz/

## Co jest w środku

- **22 tryby gry**: dla pojedynczych osób, dla drużyn i dla całej klasy razem. Każdy ma w aplikacji krótki opis.
- **15 rodzajów pytań**: jedna lub kilka odpowiedzi, prawda czy fałsz, kolejność, pary, koszyki, liczba, oś, krótka odpowiedź, luki, wzór, miejsce na obrazku, ankieta, ranking i chmura słów.
- **Edytor** z obrazkami, dźwiękiem, wideo, kodem i wzorami oraz podglądem telefonu, rzutnika i wyniku.
- **Ruchome tła na rzutniku**: siedemnaście gotowych (kolorowe wzory, studia teleturnieju, świat kapibar) oraz własny obraz, GIF albo krótkie wideo. Ruch można wyłączyć.
- **Reakcje kapibar** wysyłane z telefonów. Prowadzący może je wyciszyć jednym kliknięciem.
- **Raport** z najtrudniejszymi pytaniami, częstymi błędami i tabelą. Eksport do CSV, JSON i PDF, powtórka z trudnych pytań.
- **Gra bez telefonów** w trybach całej klasy: uczniowie podnoszą kartki A–F, które można wydrukować.
- Polski i angielski, wysoki kontrast, łatwiejszy krój pisma, obsługa klawiaturą.

- **Apel całej szkoły**: każda klasa ma własny pokój, a pokoje klas łączą się z pokojem głównym. Klasa kontra klasa, rocznik kontra rocznik, szkolny boss, turniej klas (losowane pary, kolejne rundy i finał) albo The best of the best (sprint wszystkich uczniów szkoły z podium na końcu). Klasa bez telefonów też może grać.

## Limity

| Gra | Limit |
|---|---|
| Zwykła gra, jeden pokój | do 60 osób |
| Apel | do 60 klas, w każdej do 60 uczniów |
| Gra bez telefonów | bez limitu |

Apel sprawdzono w symulacji na jednym komputerze i lokalnym serwerze: 1015 osób w 35 klasach i 1020 osób w 60 klasach (5 pytań, wynik szkoły w ok. 0,1 s po zamknięciu pytania). To nie była próba na prawdziwych telefonach ani na szkolnym Wi-Fi, dlatego przed apelem zrób próbę w swojej sali. W ustawieniach można podać własny serwer przekaźnika szkoły (`wss://`).

Quiz razem z odpowiedziami trafia na urządzenia wychowawców, ale nie na telefony uczniów.

## Jak zacząć

1. Wybierz przykładowy quiz albo ułóż własny.
2. Kliknij **Graj** i wybierz tryb.
3. Pokaż kod na rzutniku. Uczniowie skanują go telefonem.
4. Prowadź przyciskiem **Dalej** albo spacją.

Żeby na laptopie widzieć notatki i listę graczy, kliknij w czasie gry **Rzutnik** i przeciągnij nowe okno na drugi ekran.

## Czas

Przy wyborze trybu ustawiasz:

- **Czas na czytanie** (domyślnie 10 s): najpierw widać samo pytanie, a odpowiedzi pojawiają się później. Może trwać 3–30 s, wcale albo do Twojego kliknięcia. Nie zabiera czasu na odpowiedź ani punktów za szybkość.
- **Czas na odpowiedź**: taki jak w quizie albo 1,5, 2 lub 3 razy dłuższy.

W czasie gry **Pokaż odpowiedzi** kończy czytanie, **+15 s** dodaje czas, a **Zakończ pytanie** nie czeka na resztę. Gdy odpowiedzą wszystkie podłączone osoby, pytanie kończy się samo. Dodatkowy czas dla jednej osoby jest w Panelu, przy jej pseudonimie.

Apel całej szkoły ma stałe 4 s na czytanie.

## Format tekstowy pytań

```
= Przyroda
? [1] Które zwierzę jest największym gryzoniem?
+ kapibara
- bóbr
> Kapibara waży nawet 60 kg.
?P Kapibary dobrze pływają.
?N Ile to 6 razy 7?
+ 42
?K Ułóż od najmniejszej
1. 3
2. 7
3. 12
```

`+` to dobra odpowiedź, `-` błędna, `>` wyjaśnienie, `=` kategoria. Po znaku `¦` można dodać wersję angielską. Pełny opis z wszystkimi rodzajami pytań jest w zakładce **Pomoc**. Wczytasz też pliki CSV i pytania z CappyVerSus.

## Prywatność

Quizy, wyniki i raporty zostają w przeglądarce prowadzącego. Uczniowie nie zakładają kont i dostają losowe pseudonimy. W czasie gry odpowiedzi płyną zaszyfrowane przez publiczne serwery pośredniczące, które nie znają klucza. Do gry na telefonach potrzebny jest internet. Biblioteka, edytor i gra bez telefonów działają też bez niego.

## Dla programistów

Czysty HTML, CSS i JavaScript, bez zależności i budowania. Otwórz `index.html`.

```
node tools/test.js                        silnik, pytania, import
node tools/przegladarka.js gra            pełna gra z dwoma telefonami w Chrome (także: powrot, edytor)
node tools/tryby-przegladarka.js 0 3      tryby z Kapibotami, część 0 z 3
node tools/apel-przegladarka.js           ekrany apelu: pokój główny, dwie klasy, telefony
FIREFOX=ścieżka node tools/przegladarka.js gra   te same testy w Firefoksie
node tools/apel-test.js 35 29 5           obciążenie apelu: klasy, uczniowie w klasie, pytania
node tools/druk-przegladarka.js           wideo w tle i wydruki
```

---

## English

Free live quizzes for the whole class, with capybaras. The host shows the game on a projector and students answer on their phones. No accounts, no ads, no tracking.

22 game modes, 15 question types, an editor with previews, animated backgrounds (or your own), capybara reactions, reports with CSV and PDF export, and a no-phones mode with printable cards. Switch the language with the **EN** button. The text format for questions is explained under **Help**.

Quizzes and results stay in the host's browser. During a game, answers travel encrypted through public relay servers that do not know the key.

## Program na Windows, macOS i Linux

Gotowe wersje, które działają bez internetu i przeglądarki, są w [wydaniach](https://github.com/thecappiestsoft/CappyQuiz/releases/latest). Nie mają płatnego podpisu, więc przy pierwszym uruchomieniu system pokaże ostrzeżenie.

Buduje je GitHub Actions z folderu [`desktop/`](desktop). Aby wydać nową wersję, podnieś numer `version` w `desktop/package.json` na gałęzi `main`: paczki, tag i wydanie powstaną same.

## Licencja / License

[MIT](LICENSE). © 2026 [CappySoft.pl](https://cappysoft.pl/)

## Dostępność

Stan dostępności (WCAG 2.2 AA) opisuje [DOSTEPNOSC.md](DOSTEPNOSC.md).
