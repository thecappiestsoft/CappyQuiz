/* Przykładowe quizy: gotowe do gry, można je skopiować i zmienić. Zapis tekstowy jak w imporcie; po ¦ wersja angielska. */
(() => {
  const KQ = globalThis.KQ, P = KQ.pyt, K = globalThis.KV.kapi, mk = (id, title, subject, tags, text, media = {}) => { const r = P.parse(text); if (r.errors.length) console.error('przykłady: ' + id, r.errors); r.list.forEach((q, i) => { q.id = id + i; }); return P.quiz({ id: 'demo-' + id, title, subject, tags, questions: r.list, media, demo: 1, at: 1 }); };
  const kap = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="-20 -10 240 180"><rect x="-20" y="-10" width="240" height="180" fill="#c9f3e6"/><path d="M-20 140h240v30H-20z" fill="#7fc95a"/><g transform="translate(0 2)">${K.g.body({ c: 0, h: 'mandarin' }, 'ok')}</g></svg>`);
  KQ.DEMO = [
    mk('kapi', 'Kapibary i spółka ¦ Capybaras and friends', 'Przyroda ¦ Nature', ['klasy 4–6 ¦ ages 10–12'], `= Kapibary ¦ Capybaras
? [1] Do jakiej grupy zwierząt należy kapibara? ¦ Which group of animals does the capybara belong to?
+ gryzonie ¦ rodents
- niedźwiedzie ¦ bears
- psy ¦ dogs
- jelenie ¦ deer
* czas 20
> Kapibara to największy żyjący gryzoń świata. ¦ The capybara is the largest living rodent in the world.
?P Kapibary potrafią dobrze pływać. ¦ Capybaras are good swimmers.
* czas 15
> Mają między palcami niewielkie błony, które pomagają w wodzie. ¦ They have small webs between their toes that help in water.
? [2] Na jakim kontynencie kapibary żyją na wolności? ¦ On which continent do capybaras live in the wild?
+ Ameryka Południowa ¦ South America
- Afryka ¦ Africa
- Europa ¦ Europe
- Australia ¦ Australia
?H [1] Dotknij pomarańczy na głowie kapibary. ¦ Tap the orange on the capybara’s head.
%img m:kapi | Rysunek stojącej kapibary ¦ A drawing of a standing capybara
o 0.605 0.17 0.08
* czas 25
= Zwierzęta ¦ Animals
? [2] Które z tych zwierząt to ssaki? ¦ Which of these are mammals?
+ delfin ¦ dolphin
+ nietoperz ¦ bat
- pingwin ¦ penguin
- rekin ¦ shark
* czas 30
> Delfin i nietoperz karmią młode mlekiem. Pingwin to ptak, a rekin to ryba. ¦ Dolphins and bats feed their young with milk. A penguin is a bird and a shark is a fish.
?G [2] Kto ma ile nóg? ¦ Who has how many legs?
[2 nogi ¦ 2 legs] bocian ¦ stork; kura ¦ hen
[4 nogi ¦ 4 legs] kot ¦ cat; żaba ¦ frog
[6 nóg ¦ 6 legs] mrówka ¦ ant; pszczoła ¦ bee
* czas 50
?K [2] Ułóż od najmniejszego do największego. ¦ Sort from smallest to largest.
1. mrówka ¦ ant
2. mysz ¦ mouse
3. kapibara ¦ capybara
4. słoń ¦ elephant
* czas 35
?N [1] Ile nóg ma pająk? ¦ How many legs does a spider have?
+ 8
> Pająki to nie owady. Owady mają 6 nóg. ¦ Spiders are not insects. Insects have 6 legs.
?A Które zwierzę chcesz poznać lepiej? ¦ Which animal would you like to know better?
- kapibarę ¦ the capybara
- wilka ¦ the wolf
- ośmiornicę ¦ the octopus
- sowę ¦ the owl
`, { kapi: kap }),
    mk('mat', 'Matematyka na rozgrzewkę ¦ Maths warm-up', 'Matematyka ¦ Maths', ['klasy 4–6 ¦ ages 10–12'], `= Działania ¦ Operations
? [1] Ile to $7 · 8$? ¦ What is $7 · 8$?
+ 56
- 54
- 48
- 63
* czas 20
* punkty 500
?N [1] Ile to 144 : 12? ¦ What is 144 ÷ 12?
+ 12
?F [2] 2 + 2 · 2 = 8
* czas 20
> Najpierw mnożenie: 2 + 4 = 6. ¦ Multiply first: 2 + 4 = 6.
= Ułamki ¦ Fractions
? [2] Który ułamek jest równy jednej drugiej? ¦ Which fraction equals one half?
%tex \\frac{1}{2} = ?
+ 4/8
- 3/5
- 2/3
- 5/8
?K [2] Ułóż od najmniejszej do największej. ¦ Sort from smallest to largest.
1. 0,25
2. 1/2
3. 0,7
4. 4/5
* czas 40
= Geometria ¦ Geometry
?N [1] Ile stopni mają razem kąty trójkąta? ¦ How many degrees do the angles of a triangle add up to?
+ 180 °
?D [1] Połącz figurę z liczbą boków. ¦ Match the shape with the number of sides.
: trójkąt ¦ triangle => 3
: kwadrat ¦ square => 4
: sześciokąt ¦ hexagon => 6
* czas 35
?T [3] Gdzie na osi leży √50? ¦ Where on the line is √50?
+ 7.07 ± 0.15
t 0 10 0.01
* blisko
> 7 · 7 = 49, więc √50 jest odrobinę większy od 7. ¦ 7 · 7 = 49, so √50 is slightly above 7.
`.replace(/\$/g, '')),
    mk('pl', 'Polska w pigułce ¦ Poland in a nutshell', 'Historia i geografia ¦ History and geography', ['klasy 5–8 ¦ ages 11–14'], `= Geografia ¦ Geography
? [1] Jak nazywa się najwyższe pasmo gór w Polsce? ¦ What is the highest mountain range in Poland?
+ Tatry ¦ Tatras
- Sudety ¦ Sudetes
- Bieszczady ¦ Bieszczady
- Góry Świętokrzyskie ¦ Świętokrzyskie Mountains
?L [1] Wisła wpada do Morza ___. ¦ The Vistula flows into the ___ Sea.
+ Bałtyckiego | Bałtyk | Baltic
* literówki
?N [2] Ile województw jest w Polsce? ¦ How many voivodeships are there in Poland?
+ 16
?T [3] Ile kilometrów ma Wisła? ¦ How long is the Vistula, in kilometres?
+ 1022 ± 80 km
t 200 2000 1
* blisko
= Historia ¦ History
?T [2] W którym roku była bitwa pod Grunwaldem? ¦ In which year was the Battle of Grunwald?
+ 1410 ± 10
t 1200 1600 1
* blisko
? [2] W którym roku Polska przyjęła chrzest? ¦ In which year was Poland baptised?
+ 966
- 1025
- 1364
- 1569
?K [3] Ułóż od najdawniejszego. ¦ Sort from the earliest.
1. Chrzest Polski ¦ Baptism of Poland
2. Bitwa pod Grunwaldem ¦ Battle of Grunwald
3. Konstytucja 3 maja ¦ Constitution of 3 May
4. Odzyskanie niepodległości w 1918 ¦ Independence regained in 1918
* czas 45
?D [2] Kto z czego jest znany? ¦ Who is known for what?
: Mikołaj Kopernik ¦ Nicolaus Copernicus => astronomia ¦ astronomy
: Fryderyk Chopin ¦ Frédéric Chopin => muzyka ¦ music
: Maria Skłodowska-Curie ¦ Marie Skłodowska-Curie => fizyka i chemia ¦ physics and chemistry
* czas 40
`),
    mk('info', 'Komputer bez tajemnic ¦ Computers without secrets', 'Informatyka ¦ Computing', ['klasy 7–8 ¦ ages 13–14', 'szkoła średnia ¦ secondary school'], `= Kod ¦ Code
? [1] Co wypisze ten program? ¦ What will this program print?
~py
for i in range(3):
    print(i, end=" ")
~
+ 0 1 2
- 1 2 3
- 0 1 2 3
- 3 3 3
> range(3) daje liczby 0, 1 i 2. ¦ range(3) gives 0, 1 and 2.
?N [2] Ile to w systemie dziesiętnym: 1010 (dwójkowo)? ¦ What is binary 1010 in decimal?
+ 10
?K [2] Ułóż od najmniejszej jednostki. ¦ Sort from the smallest unit.
1. bit
2. bajt ¦ byte
3. kilobajt ¦ kilobyte
4. megabajt ¦ megabyte
5. gigabajt ¦ gigabyte
* czas 35
= Sprzęt ¦ Hardware
?G [2] Wejście czy wyjście? ¦ Input or output?
[Wejście ¦ Input] klawiatura ¦ keyboard; mikrofon ¦ microphone; myszka ¦ mouse
[Wyjście ¦ Output] monitor ¦ monitor; głośnik ¦ speaker; drukarka ¦ printer
* czas 45
?X [2] Jak w skrócie nazywa się główny procesor komputera? ¦ What is the short name of a computer’s main processor?
+ CPU | procesor
= Bezpieczeństwo ¦ Safety
? [2] Co pomaga chronić konto? ¦ What helps protect an account?
+ długie, unikalne hasło ¦ a long, unique password
+ logowanie dwuetapowe ¦ two-step login
- to samo hasło wszędzie ¦ one password everywhere
- hasło na karteczce na monitorze ¦ a password note on the screen
* czas 30
?F [1] Kłódka przy adresie strony oznacza, że strona na pewno jest uczciwa. ¦ A padlock next to a web address means the site is certainly honest.
> Oznacza tylko szyfrowane połączenie. Oszust też może je mieć. ¦ It only means the connection is encrypted. A scammer can have it too.
`),
    mk('klasa', 'Jak się mamy? ¦ How are we doing?', 'Godzina wychowawcza ¦ Class time', ['bez punktów ¦ no points'], `?A Z jakim nastrojem zaczynasz dzień? ¦ What mood are you starting the day in?
- słonecznym ¦ sunny
- spokojnym ¦ calm
- zachmurzonym ¦ cloudy
- burzowym ¦ stormy
?C Jedno słowo, które pasuje do naszej klasy ¦ One word that fits our class
* czas 40
?R Co najbardziej pomaga w dobrej współpracy? ¦ What helps teamwork the most?
1. słuchanie innych ¦ listening to others
2. poczucie humoru ¦ a sense of humour
3. dotrzymywanie słowa ¦ keeping your word
4. dzielenie się zadaniami ¦ sharing tasks
* czas 50
?A Co robimy na najbliższej wycieczce? ¦ What shall we do on the next trip?
- las i ognisko ¦ forest and bonfire
- muzeum ¦ museum
- park linowy ¦ rope park
- kino ¦ cinema
`),
    mk('zmylki', 'Dziwne słowa ¦ Odd words', 'Język polski ¦ Polish', ['najlepsza fałszywka ¦ best bluff'], `?X [3] Co dawniej znaczyło słowo „białogłowa”? ¦ What did the old Polish word “białogłowa” mean?
+ kobieta | kobieta zamężna | woman
?X [3] Co dawniej znaczyło słowo „krotochwila”? ¦ What did the old Polish word “krotochwila” mean?
+ żart | żarty | joke
?X [3] Czym jest „ambaras”? ¦ What does the Polish word “ambaras” mean?
+ kłopot | kłopotliwa sytuacja | trouble
?X [3] Co dawniej znaczyło słowo „zwierciadło”? ¦ What did the old Polish word “zwierciadło” mean?
+ lustro | mirror
`)
  ];
})();
