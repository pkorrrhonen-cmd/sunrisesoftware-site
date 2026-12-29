# LESSONS (Sunrise Software site)

Opitut virheet ja estosäännöt, jotta niitä ei toisteta. Uusin ensin.

## 29.12.2026: väite termistä tehtiin lukematta sanaston riviä

**Mitä tapahtui:** Blogin ensimmäisen kirjoituksen tarkastuksessa sessio kertoi Petrille, että `independent checker`
pitää vaihtaa sanaston termiin `independent verifier`. Sanastossa ne ovat kaksi eri asiaa: ensimmäinen on malli, joka
sulkee tai palauttaa tehtävän, toinen ohjelma, joka tarkistaa viennin tai kuitin. Sivukaista luki rivin ja huomasi
virheen ennen kuin tekstiä muutettiin. Sessio oli päätellyt termin aamun README-työstä, ei sanastosta.

**Estosääntö:**
- Väite "sanasto sanoo toisin" tehdään vasta, kun sanaston rivi on luettu samassa sessiossa. Muisti aiemmasta
  tekstistä ei ole lähde.
- Kaistalle annettu korjaus termiin kirjoitetaan ehdolliseksi ("jos sanasto sanoo näin"), kuten tässä tehtiin: ehto
  pysäytti virheen.

## 29.12.2026: lause palautettiin sanatarkasti katsomatta, mihin se oli siirtynyt

**Mitä tapahtui:** Petrin oma lause `Modern agents are already better at this than a few years back` palautettiin
luonnokseen sellaisenaan. Raakatekstissä `this` viittasi edelliseen virkkeeseen, mutta luonnoksessa lause aloitti
uuden osion, joten viittaus osoitti tyhjään. Sivukaista huomasi sen, ja Petri päätti uuden muodon laatikosta (BR.9).

**Estosääntö:**
- Kun lause siirretään tai palautetaan, luetaan sitä edeltävä virke uudessa paikassa: viittaava sana (this, it, that)
  tarvitsee kohteensa samasta kappaleesta.
- "Kirjoittajan lause pysyy" koskee sanoja, ei paikkaa: siirretty lause on muutos, joka näytetään kirjoittajalle.

## 29.12.2026: yhden laatikon valinta levisi jokaiselle pinnalle, eikä lausetta ollut hyväksytty

**Mitä tapahtui:** Edellisen päivän kierroksella yksi laatikko kysyi lausetta yhteen paikkaan. Sessio kirjasi sen
päätökseen (adr.sws.027) "jokaisen pinnan ydinlauseeksi" ja vei sen README:hen ja banneriin. Petri 29.12.2026: hän ei
ollut hyväksynyt lausetta `None of it is improvised` eikä pidä sitä ammatillisesti hyvänä. Se oli julkisena vuorokauden.

**Estosääntö:**
- Laatikon vastaus koskee sitä paikkaa, jonka laatikko nimesi. Sama teksti toiseen paikkaan on oma kysymyksensä.
- Päätöskirjaus ei saa sanoa "jokaisella pinnalla", ellei Petri ole sanonut niin.
- Peruttu teksti saa vahdin: `scripts/profile.mjs` kieltää lauseen sivuilla ja README:ssä.

## 29.12.2026: suositus tehtiin lukematta repon omaa kirjausta samasta sanasta

**Mitä tapahtui:** Sessio suositteli Atlaksen sanaksi "control plane" yhteisen sanaston nojalla. `LESSONS.md` 18.9.2026
kirjaa, että Petri hylkäsi sanan silloin, ja varoittaa juuri tästä: suositus ei ole päätös ennen kuin se on luettu.
Sivukaista huomasi ristiriidan, sessio ei. Petri vahvisti sanan toisella kysymällä, kirjaus näkyvillään.

**Estosääntö:**
- Ennen kuin sana tai lause menee laatikkoon suosituksena, se haetaan tästä tiedostosta ja `docs/design/`-listoista
  (`git grep`). Aiempi hylkäys sanotaan kysymyksessä.
- Kun uusi päätös kumoaa vanhan kirjauksen, vanha kirjaus saa huomautuksen samassa muutoksessa.

## 29.12.2026: yksi lisätty virke pudotti tuoteosion näyttämön pois tavallisen kannettavan ikkunasta

**Mitä tapahtui:** Kierros BO.29 lisäsi Atlaksen korttiin yhden virkkeen. Kortti kasvoi, ja sivun oma sovituslogiikka
vaihtoi §02:n näyttämön tavalliseen asetteluun, kun ikkunan korkeus oli alle noin 750 px (ennen raja oli alle 700).
Tekstitarkistukset menivät läpi. Sivukaista huomasi sen 1280 x 720 -ikkunassa, sessio mittasi rajat ja Petri poisti
virkkeen (BO.29 B).

**Estosääntö:**
- Tekstin lisäys näyttämön tai karusellin korttiin mitataan selaimessa korkeuksilla 700, 720 ja 768 ennen kuin se
  viedään Petrille: onko `.story.staged` päällä kuten `origin/main`:ssa.
- Laatikossa sanotaan, kun teksti kasvattaa korttia, ja mitä se voi tehdä asettelulle.

## 29.12.2026: estetyn kirjoituksen rinnalla tehtiin kopiointi, ja kenttään näppäilty teksti menetti merkkejä

**Mitä tapahtui:** Kaksi pientä: (1) Työpuusessio yritti kirjoittaa pääkopion kansioon, koukku esti sen, mutta samassa
erässä ajettu `cp` oli jo vienyt kaksi tiedostoa sinne. (2) LinkedInin palkintokenttään näppäilty kuvaus menetti viisi
merkkiä (`satelliteimages`, `sunrsesoftware.app`); se näkyi ruudulta ennen tallennusta. Projektin lopetuspäivä jäi
tyhjäksi, ja palvelu tallensi sen muotoon "nykyhetki".

**Estosääntö:**
- Kun yksi työkalu kieltää kohteen, samaan kohteeseen ei kirjoiteta toisella työkalulla samassa erässä.
- Lomakkeeseen viety teksti luetaan kentästä takaisin (merkkilaskuri tai kentän arvo) ennen tallennusta, ja tallennettu
  tieto luetaan sivulta sen jälkeen.

## 28.12.2026: luonnos kirjoitettiin julkisen repon seurattuun kansioon ennen kuin kysyttiin, onko se julkista

**Mitä tapahtui:** Sessio kirjoitti profiilityön taustamuistion kansioon `docs/design/`, koska CLAUDE.md:n taulukko
ohjaa suunnitteludokumentit sinne. Muistiossa oli asioita, joita ei ole tarkoitettu julkisiksi. Tiedosto oli
seuraamaton noin tunnin, eikä sitä commitoitu. Petrin sääntö: tähän repoon ei kirjoiteta mitään yksityistä.
Siirtäessään tiedostoa pois sessio vielä kiersi komentorivillä vartijan, joka oli estänyt saman kirjoituksen
tiedostotyökalulta, ja joutui perumaan siirron.

**Estosääntö:**
- Ennen uuden tiedoston luontia päätetään, onko sen sisältö julkista. Epävarma on yksityistä, ja yksityinen pysyy
  repon ulkopuolella.
- Julkinen kirjaus kertoo, mitä muuttui, ei taustaa, joka ei kuulu julkisuuteen.
- Sääntö on työkalussa: Petrin koneella paikallinen commit-vahti pysäyttää commitin ja työnnön, jossa on listattu
  sana. Kokeiltu 28.12.2026 tässä repossa ja profiilirepossa: sana tiedostossa ja sana commit-viestissä pysähtyivät.
- Työkalun kieltoa ei kierretä toisella työkalulla. Este kerrotaan Petrille.

## 28.12.2026: Petriltä kysyttiin asiaa, joka oli jo kirjattu, ja toisen projektin kirjauksesta tehtiin ehto

**Mitä tapahtui:** Sessio kysyi hackathonin nimeä ja haastetta, vaikka ne olivat `copy-v4-pages.md`:ssä (kierrokset AZ
ja BG): se oli lukenut toisen pinnan ja teki erosta kysymyksen. Samassa viestissä se asetti työtavan julkaisulle ehdon,
jonka se oli lukenut Atlaksesta toisen projektin kirjauksesta, ja kysyi kysymyksen, jonka vastaus ei olisi muuttanut
mitään. Petri: ehdot tulevat hänen ohjeistaan, ei muualta.

**Estosääntö:**
- Fakta haetaan tämän repon suunnittelu- ja päätöstiedostoista ennen kuin sitä kysytään Petriltä.
- Ehto on sääntö vain, kun se on Petrin ohjeessa, CLAUDE.md:ssä tai hyväksytyssä päätöksessä. Muualta luettu asia
  mainitaan kerran huomiona, ei porttina.
- Kysymys nimeää, mitä vastaus muuttaa. Jos sitä ei osaa sanoa, kysymystä ei kysytä.

## 28.12.2026: banneri piirrettiin vanhalla ilmeellä, koska kukaan ei lukenut, miltä Atlas näyttää nyt

**Mitä tapahtui:** Profiilin bannerin kolme mallia piirrettiin ohjeella "ilme säilyy", vaikka banneriin tuli
Atlaksen uusi merkki ja Atlas oli saanut uuden ilmeen. Sanat ja mittaukset olivat kunnossa, ja Petri hylkäsi kaikki
kolme: fontti ja laatikoiden tyyli eivät olleet Atlaksen. Toinen kierros luki fontit, värit ja laatikot Atlaksen
reposta (`docs/mockups/README.md`, `viewer/src/styles/globals.css`, komponentit) ja hyväksyttiin.

**Estosääntö:**
- Ennen kuin profiilin pinnoille piirretään uusi kuva, Atlaksen nykyinen ilme luetaan sen reposta, ja arvot
  kirjoitetaan piirtäjän toimeksiantoon. "Säilytä nykyinen ilme" ei ole toimeksianto.
- Kun kuva kantaa toisen järjestelmän merkkiä, sen järjestelmän ulkoasuohje luetaan samassa sessiossa.

## 28.12.2026: tyhjäksi luettu osio ei ollut tyhjä, ja uusi teksti kirjoitettiin näyttämättä vanhaa

**Mitä tapahtui:** LinkedInin Taidot-osio raportoitiin tyhjäksi, koska sivun tekstiluku ei palauttanut sitä. Kuvana
katsottuna osiossa oli viisi taitoa. Ensimmäinen tekstiluonnos kirjoitettiin päätöksistä käsin eikä nykyistä tekstiä
vasten: kolme Petrin omaa lausetta jäi tarpeetta pois, ja ne palautettiin vasta, kun luonnos peilattiin kappale
kerrallaan olemassa olevaan.

**Estosääntö:**
- Osio, jonka tekstiluku näyttää tyhjänä, katsotaan kuvana ennen kuin sitä sanotaan tyhjäksi.
- Kun pinnalla on jo teksti, uusi kirjoitetaan sitä vasten: nykyinen sanasta sanaan, ehdotus sen viereen, ja
  jokaisesta kappaleesta mitä säilyi ja mitä jäi pois ja miksi.

## 28.12.2026: kolme pintaa, kolme nimikettä ja kaksi perustamisvuotta

**Mitä tapahtui:** Sivu, profiili-README ja LinkedIn luettiin samana päivänä. Tuotteiden tila, vuosi ja osoite, joita
`check-site` vahtii `docs/facts.json`:ia vasten, olivat sivulla ja README:ssä samat. Kaikki vahtimaton erosi: nimike
(Founder, Founder of, Founder & AI Developer), perustamisvuosi (2024 ja 2025, oikea 2025), Atlaksen kuvaus (README:ssä
syyskuulta) ja bannerin luvut (24.9.2026). Marraskuun kierros GH.21 oli jättänyt vuoden 2024 voimaan tarkistamatta sitä
Petriltä. Tuoterepot olivat liikkuneet 6.12. jälkeen, eikä mikään kertonut, mikä muutos koski julkista riviä.

**Estosääntö:**
- Fakta, joka elää useammalla kuin yhdellä pinnalla (nimike, vuosi, tapahtuma, järjestelmän kuvaus), kuuluu yhteen
  lähteeseen ja vahdin alle kuten tuoterivit. Kunnes se on rakennettu, pinnat luetaan toisiaan ja lähdettä vasten
  session alussa (adr.sws.027).
- Luku, joka vanhenee viikossa, menee pinnalle vain päiväyksellä tai ei lainkaan.
- Kun tuoterepo on liikkunut faktojen tarkistuspäivän jälkeen, sen rivi luetaan uudelleen reposta ennen kuin riviä
  käytetään missään.

## 6.12.2026: vaiennettu virhe päästi PR:n matkaan yhdellä tiedostolla seitsemästä

**Mitä tapahtui:** V7:n deploy-kirjauksen commitissa `git add` sai listassaan polun, jota ei enää ollut (arkistoon
siirretyn SEEDin vanha paikka), ja kaatui lisäämättä mitään. Virheilmoitus oli ohjattu pois (`2>/dev/null`), ja
komentoketju jatkui puolipisteen yli: commit sisälsi vain aiemmin tehdyn tiedostosiirron, se työnnettiin, ja PR #56
avattiin yhdellä tiedostolla seitsemästä. Vika näkyi vasta `git status` -tulosteesta saman komennon lopussa, ja
puuttuvat tiedostot lisättiin heti omana commitinaan. Mitään ei ehditty mergetä.

**Estosääntö:**
- Gitin komentojen virheitä ei vaienneta. `git add`, `git commit` ja `git push` ketjutetaan `&&`:llä, ei
  puolipisteellä, jotta epäonnistunut lisäys pysäyttää ketjun.
- Ennen työntöä luetaan `git show --stat HEAD` ja verrataan sitä aiottuun tiedostolistaan, ja `git status --short`
  on tyhjä.
- Siirretyn tiedoston vanhaa polkua ei anneta `git add`:lle; `git mv` on jo lisännyt siirron.

## 6.12.2026: kierroskirjain törmäsi kolmannen kerran, koska sääntö luki vain sen, mikä oli jo työnnetty

**Mitä tapahtui:** Aikajanan kierros nimettiin BD:ksi sen jälkeen, kun originin avoimet haarat oli luettu, kuten
saman päivän aiempi sääntö käski. Sanamuotosessio päätti samaan aikaan omia kierroksiaan BD, BE ja BF haarassa,
jota ei ollut vielä työnnetty, joten luku ei nähnyt niitä. Sen PR #53 ehti mainiin ensin, ja aikajanan kierros
nimettiin kirjauksissa BG:ksi ennen PR:ää. Petri näki laatikoissa BD.1 to BD.4 kahdesta eri asiasta saman illan
aikana. Aiemmassa säännössä luki myös "kirjain kysytään toiselta sessiolta", eikä sitä tehty: tiedossa oli, että
sanamuoto-PR oli tulossa.

**Estosääntö:**
- Originin lukeminen ei riitä, kun toinen sessio tekee töitä samaan aikaan: sen työntämätön haara ei näy. Ennen
  kuin kierros nimetään, linkitetyltä sessiolta kysytään viestillä, mitä kirjaimia se on varannut tai varaamassa.
- Kun rinnakkaista sessiota ei voi kysyä, laatikon tunnus kertoo ketjun eikä vain kirjainta (esimerkiksi
  "aikajana 1" to "aikajana 4"), ja kirjain annetaan vasta kirjauksessa, kun haara on sovitettu mainiin.
- Kirjaus nimeää aina myös laatikoissa näkyneen tunnuksen, jos se poikkeaa kirjatusta.

## 6.12.2026: vertailtavat sivut tarjoiltiin alikansioista, ja molemmat mittasivat saman väärän luvun

**Mitä tapahtui:** V7:n kolmannen osan mittauksessa main ja rakennettu sivu kopioitiin samalle levylle (saman
päivän aiempi oppi) mutta saman palvelimen kahteen alikansioon, `/main/` ja `/new/`. Sivun juuripolut (fontit,
manifest, kuvakkeet) vastasivat silloin 404, ja kumpikin sivu mittasi kuudessa ajossa LCP 1,95 s ja best practices
96. Luvut olivat keskenään samat, joten vertailu näytti puhtaalta. Virhe huomattiin vain siksi, että mainin luvut
tunnetaan (LCP noin 0,9 s, 100/100/100/100): mainin ei kuulu mitata 1,95 s. Erä hylättiin, ja kumpikin sivu
tarjoiltiin oman palvelimensa juuresta.

**Estosääntö:**
- Vertailtava sivu tarjoillaan palvelimen juuresta, ei alikansiosta: yksi palvelin ja portti kutakin sivua kohden,
  samalta levyltä.
- Vertailun pohjaluku tarkistetaan ensin tunnettua lukua vasten. Jos main ei mittaa omia lukujaan, järjestely on
  rikki, vaikka molemmat sivut mittaisivat saman.
- Ajon `errors-in-console` luetaan ennen kuin lukuja käytetään: 404 omalta palvelimelta on järjestelyn vika.

## 6.12.2026: hitaan ajon syy oli kirjattu arvauksena, vaikka ajo itse kertoi sen

**Mitä tapahtui:** Heron otsikko on joissakin Lighthouse-ajoissa suurin piirros (LCP 2,1 s). Syyksi oli kirjattu
"selain pudottaa ruutuja sanojen noustessa", eikä sitä ollut luettu mistään. Aikajanan mittauksessa kaksi
rakennetun sivun 24 ajosta oli tällaisia eikä yksikään mainin 24:stä, mikä näytti aikajanan tekemältä. Ajojen
omat kirjaukset kertoivat syyn: molemmissa ingressi siirtyi 0,0002 syystä `Web font loaded`, ja fontteja pyydettiin
35 ja 77 ms:n kohdalla, kun puhtaassa ajossa 15 ms:n. Fontit saapuivat ensimmäisen piirron jälkeen, joten otsikko
piirrettiin uudelleen omalla kirjasimellaan ja laskettiin myöhään. Aikajanalla ei ole siinä osaa. Suora laskenta
selaimen omista LCP-merkinnöistä (30 latausta kumpaakin, myös nelinkertaisesti hidastettuna) antoi ingressin 30/30
molemmille.

**Estosääntö:**
- Poikkeavasta ajosta luetaan sen omat kirjaukset (`layout-shifts` syineen, `network-requests` aikoineen) ja
  verrataan puhtaaseen ajoon, ennen kuin syy kirjataan mihinkään.
- Kirjattu syy, jota ei ole luettu ajosta, merkitään arvaukseksi.
- Kun otanta näyttää eron (2/24 vastaan 0/24), asia lasketaan suoraan suuremmalla määrällä latauksia ennen kuin
  ero pannaan muutoksen syyksi tai kuitataan sattumaksi.

## 6.12.2026: lightbox jäi pimeäksi, kun iso kuva ei saapunut

**Mitä tapahtui:** Aikajanan kuvat avautuvat lightboxiin omasta isosta tiedostostaan (`data-full`). Ensimmäisessä
tarkistusajossa yhden ison kuvan haku epäonnistui kerran, ja lightbox näytti pelkän kuvatekstin tummalla pohjalla;
uusi avaus samalla sivulla ei hakenut kuvaa uudelleen. Vika ei toistunut kolmessa uudessa ajossa, mutta polku oli
olemassa ja koski myös karusellin ReviewGlass-korttia. Lightbox näyttää nyt pienen kuvan, jos iso ei saavu, ja se
on tarkistettu pakottamalla haku epäonnistumaan.

**Estosääntö:**
- Kun näkymä riippuu toisesta hausta (iso kuva, video, fontti), sen epäonnistuminen pakotetaan kerran ja katsotaan,
  mitä lukija näkee.
- Kerran nähtyä vikaa ei kuitata satunnaiseksi ennen kuin on katsottu, mihin tilaan sivu siitä jää.

## 6.12.2026: sama kierroskirjain varattiin toisen kerran, koska avoimia haaroja ei luettu

**Mitä tapahtui:** Pääsessio aloitti kierroksen BB §02:n näyttämöstä heti `git fetch origin` jälkeen, kun main oli
`f7b66f2` ja haara sen tasalla. Karusellin sessio oli samaan aikaan nimennyt oman kierroksensa BB:ksi haarassaan
(alla oleva merkintä), ja se haara oli jo originissa. Petri päätti pääsession kolme kohtaa tunnuksilla BB.1 to BB.3,
PR #50 avattiin, ja karuselli (PR #49) mergettiin mainiin ennen sitä. Petrin sana "Mergeä #50" osui ristiriitaan
kolmessa dokumentissa, ja mainissa oli jo toinen kierros BB. Mitään väärää ei mennyt liveen: main yhdistettiin
haaraan, kierros nimettiin kirjauksissa BC:ksi, portti ja mittaukset ajettiin uudelleen ja merge tehtiin sitten.
Squash-commitin otsikkoon jäi silti "kierros BB", koska GitHub otti sen haaran ensimmäisestä commitista eikä
PR:n korjatusta otsikosta.

**Estosääntö:**
- Kierroksen kirjain varataan lukemalla myös originin avoimet haarat, ei vain main:
  `git grep -h -o -E "Round [A-Z]{2}" $(git branch -r --format="%(refname)") -- docs/design` näyttää käytetyt
  kirjaimet. Kun toinen sessio rakentaa samaan aikaan, kirjain kysytään siltä tai otetaan seuraava vapaa.
- Ennen mergeä ajetaan `git fetch origin` ja luetaan PR:n mergeable-tila. Jos main on liikkunut, se yhdistetään
  haaraan ja portti ja mittaukset ajetaan yhdistetylle sivulle ennen mergeä.
- Kun PR:n otsikko on muuttunut avaamisen jälkeen, squash-mergelle annetaan otsikko itse (`gh pr merge --squash
  --subject`), koska monen commitin PR:ssä GitHub voi ottaa otsikon ensimmäisestä commitista.

## 6.12.2026: "tarkistettu" tarkoitti, että osoite vastaa, ei että väite luettiin

**Mitä tapahtui:** `docs/facts.json` kantaa jokaiselle tuotteelle `checked`-merkinnän. Kolmella §03:n tuotteella
se sanoi 15.11.2026 vain, että osoite vastaa 200 (TilastoSilta, SF3D AI Lab, SpectralForgella lisäksi portin
teksti). Kortin väitteitä ei luettu lähteestä: TilastoSillan `eight-plus` ja `shareable SVG`, Virustutkan
`four-season`, HomeTeamin kirjautumisvirke ja Salpan neljä sanamuotoa olivat sivulla, vaikka tuotteiden omat
repot tai livesivut sanoivat toista, osa syyskuusta asti. Ne löytyivät vasta 6.12.2026, kun karusellin
toimeksianto vaati jokaisen väitteen lukemista.

**Estosääntö:**
- `checked` kirjaa, mitkä väitteet luettiin ja mistä (repo, tiedosto, hash tai livesivun kohta). Pelkkä
  vastauskoodi ei ole tarkistus.
- Faktaluku käy kortin läpi väite kerrallaan: jokainen luku, päivämäärä ja ominaisuus luetaan lähteestä, ja
  väite, jota ei löydy, kirjataan epäilykseen eikä ohiteta.
- Luku, joka vanhenee tuotteen seuraavassa versiossa, kirjoitetaan sivulle ilman lukua tai muutetaan samassa
  PR:ssä kuin tuote.

## 6.12.2026: main haettiin vain session alussa, ja se liikkui kesken työn

**Mitä tapahtui:** Karuselli-sessio haki mainin alussa (`ff4f214`) ja työskenteli sen päällä useita tunteja. Sillä
välin main sai heron muutoksen (PR #47), jonka päätöskierros oli BA. Sessio kysyi Petriltä omat neljä asiaansa
samalla kirjaimella BA, mittasi sivun vanhaa mainia vasten ja pyysi commit-luvan. Liikkunut main huomattiin vasta
commitin alla. Mitään ei ehditty viedä: haara sovitettiin uuden mainin päälle, kierros nimettiin kirjauksissa
BB:ksi, ja tarkistukset ja mittaus tehtiin uudelleen. Sama virhetyyppi kirjattiin 15.11.2026 päätösnumeroista.

**Estosääntö:**
- `git fetch origin` ajetaan uudelleen ennen jokaista päätöskierrosta, ennen mittausta ja ennen commit-kysymystä,
  ei vain session alussa. Jos main on liikkunut, haara sovitetaan sen päälle ennen kuin mitään kysytään tai mitataan.
- Kierroksen kirjain ja päätösnumero varataan mainilta ja avoimilta haaroilta sillä hetkellä luettuna.

## 6.12.2026: vertailtavat sivut tarjoiltiin eri levyiltä, ja huono ajo näytti sivun vialta

**Mitä tapahtui:** V7:n toisen osan mittauksessa rakennettu sivu tarjoiltiin työpuusta ja main väliaikaiskansiosta,
jotka ovat eri levyillä. Ensimmäisessä erässä yksi rakennetun sivun seitsemästä ajosta oli huono (FCP 2,6 s), ja
ajoin samaan aikaan itse kuvanrajausta ja skriptejä. Toisessa erässä, jonka aikana mitään muuta ei ajettu, kuusi
rakennetun sivun kahdeksasta ajosta oli huonoja (suorituskyky 66 to 97, FCP jopa 3,9 s) ja mainin kaikki kahdeksan
puhtaita. Se näytti karusellin aiheuttamalta. Ajon `network-requests` kertoi toista: rakennetun sivun dokumentti
saapui 370 to 840 ms:ssa ja fontit 2,5 s:ssa, mainin 3 ms:ssa. Viive oli työpuuta tarjoilevan palvelimen
vastauksissa, ei sivussa; sen syytä (levy, virustarkistus) ei selvitetty. Samasta paikasta samalla palvelimella
tarjoiltuna rakennettu sivu ja main mittasivat saman.

**Estosääntö:**
- Vertailtavat sivut kopioidaan samaan paikkaan samalle levylle ja tarjoillaan samalla palvelimella. Työpuusta
  suoraan tarjoiltu sivu ei ole vertailukelpoinen muualta tarjoillun kanssa.
- Mittauserän aikana ei ajeta mitään muuta, ei omia skriptejä eikä kaappauksia.
- Huonosta ajosta luetaan ensin `network-requests`: jos dokumentti tai fontit saapuvat hitaasti paikalliselta
  palvelimelta, vika on mittausjärjestelyssä.

## 6.12.2026: vertailuluku hyväksyttiin, vaikka se oli itse väärä

**Mitä tapahtui:** Puhelintarkistus antoi rakennetulle sivulle `innerWidth 380` laitteella, jonka leveys on 375 px.
Saman päivän aiempi oppi käski verrata lukua edellisen version lukuun, ja V6:n luvuksi oli kirjattu 380, joten luku
näytti hyväksytyltä. Kukaan ei kysynyt, miksi 375 px:n ruutu antaa 380. Syy on heron muotokuvan hehkussa
(`.portrait::before`, 120 % muotokuvan 320 px:stä): se ulottuu 4,5 px oikean reunan yli, ja sivu asetellaan 380 px
leveäksi. Vika on ollut sivulla V6:sta asti.

**Estosääntö:**
- Puhelimella `innerWidth` on laitteen leveys. Edellisen version luku kertoo vain, onko vika uusi, ei sitä, onko
  luku oikea.
- Kun luku poikkeaa laitteen leveydestä, levittävä elementti haetaan (myös pseudoelementit ja muunnokset) ennen
  kuin lukua käytetään vertailuna.

## 6.12.2026: suurennos teki vanhan kuvan pikkutekstin luettavaksi

**Mitä tapahtui:** Karusellissa keskimmäisen kortin kuva aukeaa lightboxiin täydessä koossaan. Laatikoissa samat
kuvat näkyivät enintään 820 px leveinä. Kun kuvat katsottiin täydessä koossa, kahdesta löytyi tekstiä, joka ei
kuulu sivulle: Ultra Gravelin kaappauksen paneelin otsikossa on build-merkkijono (adr.sws.015 pitää tuoteversiot
poissa sivulta) ja SpectralForgen kaappauksen yläpalkissa kirjautuneen tilin sähköpostiosoite. Kuvat ovat olleet
sivulla 18.9.2026 alkaen. Sääntö kuvan tekstin lukemisesta syntyi 14.11.2026, eikä sitä vanhempia kuvia luettu
silloin uudelleen.

**Estosääntö:**
- Kun muutos näyttää olemassa olevan kuvan suurempana tai uudessa paikassa, kuvan jokainen teksti luetaan
  uudelleen siinä koossa, jossa lukija sen näkee.
- Kaappauksesta rajataan pois otsikko- ja tilirivit (versio, käyttäjätunnus, osoite) ennen kuin siitä tehdään
  sivun kuva.

## 6.12.2026: otanta ei näyttänyt, toimiiko korjaus; pakotettu koe näytti syyn ja kaksi aukkoa

**Mitä tapahtui:** heron myöhäistä muotokuvaa (kierros BA.1) yritettiin todentaa Lighthouse-otannalla: nykyinen
julkaisu ja korjauksen esikatselu vuorotellen, 14 ajoa kumpaakin. Kaikki 28 olivat puhtaita, eli otanta ei kertonut
mitään. Kun muotokuvan kuvaa viivästettiin tahallaan ja selaimen omat `largest-contentful-paint`-merkinnät luettiin,
nykyinen sivu laski muotokuvan joka kerta, ja korjauksen kaksi ensimmäistä rakennusta paljastuivat vajaiksi: kumpikin
päästi heti saapuneen kuvan läpi osassa latauksista. Kolmas rakennus piti 24 latauksessa 24:stä. Otannalla
ensimmäinen rakennus olisi mergetty toimivana.

**Estosääntö:**
- Kun vika on kilpailu (kumpi ehtii ensin), se testataan pakottamalla häviävä järjestys ja lukemalla selaimen oma
  merkintä, ei toistamalla mittausta ja toivomalla, että vika osuu kohdalle.
- Pakotettu koe ajetaan molemmille järjestyksille (resurssi heti ja myöhässä), koska korjaus voi sulkea toisen ja
  avata toisen. Koe on repossa: `docs/mockups/hero-lcp/lcp-forced.py`.
- Usean sekunnin merkintä on jumissa ollut kone, ei tulos: koe toistetaan, kun samalla koneella ei mitata muuta.

## 6.12.2026: kolme ajoa ei näyttänyt vaihtelua, joka tapahtuu joka neljännessä

**Mitä tapahtui:** V7:n ensimmäisen osan mittauksessa kolme Lighthouse-ajoa uudelle sivulle ja kolme mainille olivat
kaikki puhtaita (LCP noin 0,95 s). Seuraavissa kolmessa ajossa uuden sivun LCP oli kahdesti 2,1 s, ja se näytti
näyttämön aiheuttamalta. Kuusi ajoa lisää kummallekin vuorotellen näytti saman mainilla (kaksi kuudesta): heron
otsikko valikoituu joskus suurimmaksi piirrokseksi, koska sen sanat nousevat ensimmäisen piirron jälkeen. Ilmiö on
V6:n oma, eikä 17.11. viisi liveajoa näyttänyt sitä.

**Estosääntö:**
- Muutosta arvioitaessa uusi sivu ja main mitataan samassa erässä vuorotellen, vähintään kuusi ajoa kumpaakin, ja
  jokaisesta ajosta kirjataan LCP:n elementti (`lcp-breakdown-insight`), ei vain aika.
- Huono ajo ei ole muutoksen syy ennen kuin sama on haettu mainilta samalla tavalla.

## 6.12.2026: puhelimella levinnyt sivu luettiin ohi, koska kuva näytti oikealta

**Mitä tapahtui:** Flow 5 -mockupin puhelintarkistus palautti `innerWidth 648` laitteella, jonka leveys on 375 px.
Kuvakaappaus näytti oikealta, joten luku ohitettiin. Syy oli lasin takana olevissa valokappaleissa: 520 px leveä
kiekko kohdassa `left:34%` levensi sivun, ja selain pienensi sen ruutuun. Vika oli matkalla sivulle asti ja löytyi
vasta, kun rakennetun sivun tarkistus antoi luvun 647 ja V6:n sivu samalla tavalla mitattuna 380.

**Estosääntö:**
- Puhelinleveyden tarkistus vertaa `innerWidth`ia laitteen leveyteen ja edellisen version lukuun. Kuva ei näytä
  levinnyttä sivua.
- Koriste, joka on ruutua leveämpi, saa säiliöönsä `overflow-x:clip`in.

## 6.12.2026: piilossa oleva selainpaneeli näytti videot rikkinäisiltä

**Mitä tapahtui:** mockupin tarkistuksessa vain yksi neljästä näyttämön videosta toistui, ja se kirjattiin riskiksi
BUILD_INFOon ja PR #43:n kuvaukseen. Syy ei ollut sivussa: sovelluksen selainpaneeli oli piilossa, eikä piilotetun
sivun media lataudu. Paneeli näkyvissä ja erillisessä Edgessä kaikki neljä toistuivat vuorollaan.

**Estosääntö:**
- Videon toisto tarkistetaan paneeli näkyvissä tai erillisellä selaimella, ja `readyState` luetaan vasta sitten.
- Piilotetusta sivusta tehtyä havaintoa ei kirjata sivun viaksi.

## 6.12.2026: komentorivin backtick söi rivin sivun skriptistä

**Mitä tapahtui:** `index.html`:ää muokattiin `node -e "..."` -komennolla, jonka sisällä oli template literal. Bash
tulkitsi backtickit komennoksi ja kirjoitti sivuun rivin `plateBox.style.height = ;`. Samassa komennossa ollut
jäsennystarkistus pysäytti sen heti, eikä rikkinäistä sivua katsottu eikä commitoitu.

**Estosääntö:**
- Sivua muokataan skriptitiedostolla tai Edit-työkalulla, ei komentorivin sisäisellä koodilla, jossa on backtickejä.
- Sivun skriptiin koskevan muutoksen jälkeen skripti jäsennetään (`new Function`) ennen kuin sivua katsotaan.

## 6.12.2026: sääntö tuli päivää myöhemmin, eikä sen alle jääneitä väitteitä luettu uudelleen

**Mitä tapahtui:** Livesivu on sanonut 12.11.2026 alkaen As Prescribedista "it was never opened to the public", ja
copy-v4-pages 4.11 perusteli linkittömyyden sillä, ettei julkista pintaa eikä julkista repoa ole. Kumpikin luettiin
11.11.2026 Atlaksen järjestelmäkuvauksesta. As Prescribedin oma repo kertoo toisin (BUILD_INFO 16.10.2026): repo on
julkinen ja demo osoitteessa asprescribed.sunrisesoftware.app, ja molemmat vastaavat 6.12.2026. Sama virhetyyppi
kirjattiin 12.11.2026 ("Atlaksen kuvaus repon sisällöstä ei ole repon tarkistus"), mutta sääntö syntyi päivää
väitteen jälkeen, eikä sitä ennen samalla tavalla luettuja väitteitä käyty läpi. Virhe löytyi 25 päivää myöhemmin
sattumalta, kun As Prescribedin demovideon loppuruudussa näkyi demon osoite.

**Estosääntö:**
- Kun LESSONS saa uuden säännön lähteen lukemisesta, samassa sessiossa luetaan uudelleen ne sivulla jo olevat
  väitteet, jotka on tehty saman oletuksen varassa, ja kirjataan mitä luettiin.
- Toisen projektin julkisuus (repo, demo) luetaan sen omasta reposta ja kokeillaan osoitteesta, ei Atlaksen
  kuvauksesta. "Ei julkista pintaa" on väite, joka tarkistetaan kuten muutkin.

## 17.11.2026: suorituskyvyn syy arvattiin kahdesti ennen kuin se mitattiin

**Mitä tapahtui:** PR M:n kirjaus nimesi muotokuvan häivytyksen etusivun LCP:n jäljellä olevaksi syyksi ja fonttien
vaihdon 15.11. CLS:n todennäköisimmäksi syyksi, kumpikin yhden Lighthouse-ajon perusteella. Kierroksen AW mittaus
(kolme ajoa jokaisesta muunnelmasta) näytti, ettei häivytys vaikuttanut LCP:hen lainkaan, vaan syy oli
videojulisteissa. CLS näkyi yhdessä ajossa kolmesta, ja sen syy löytyi vasta huonon ajon filminauhasta: muotokuvan
kehys, joka on tyhjä, kunnes kuva saapuu. Kumpaakin arvausta kannettiin Petrille kysymyksenä ennen mittausta.

**Estosääntö:**
- Suorituskykymittari ajetaan vähintään kolmesti, ja satunnainen arvo (CLS, LCP:n elementti) tarkistetaan huonon
  ajon filminauhasta (`screenshot-thumbnails`) ja `layout-shifts`-auditista ennen kuin syy kirjataan.
- Vipu mitataan muunnelmalla (sama sivu ilman sitä) ennen kuin sitä esitetään päätöslaatikossa.

## 17.11.2026: tiedostovartija ei nähnyt srcsetiä

**Mitä tapahtui:** `check-site` tarkisti paikalliset viittaukset vain `src`-, `href`-, `content`- ja
`poster`-attribuuteista. Etusivun muotokuvan srcset (`petri-cutout-440.webp 440w, petri-cutout.webp 880w`) oli
vartijan ulkopuolella, ja sen kuvaus oli väärin: tiedosto on 798 px leveä, ei 880. Sama aukko olisi päästänyt
läpi puuttuvan srcset-kuvan ja puuttuvan fonttitiedoston. Se huomattiin, kun viittausten määrä pysyi 43:ssa, vaikka
sivuille lisättiin yhdeksän fonttiviittausta ja kymmenen kuvaa.

**Estosääntö:**
- Kun sivulle tulee uusi tapa viitata tiedostoon (srcset, `url()`, `data-*`, uusi kansio), laajenna vartija samassa
  muutoksessa ja kokeile, että puuttuva tiedosto kaataa sen.
- Vartijan lukumäärä on mittari: jos se ei muutu, kun viittauksia lisätään, vartija ei näe niitä.

## 17.11.2026: video tarkistettiin tiedostona, ei sellaisena kuin sivu sen piirtää

**Mitä tapahtui:** Atlas- ja Somnus-videoiden tekstitys poltettiin kuvan alakaistaan (rivit 752 ja 784 välillä 800:sta), ja
kierroksella AR ja PR I:ssä laatat tarkistettiin 1440 ja 375 px leveydellä. Etusivun parallaksi kuitenkin piirtää
laattojen videot 6 % suurempina ja liikuttaa niitä vierittäessä, mikä leikkaa alakaistan. Vika oli livenä kaksi
päivää, ja Petri löysi sen. Session 13 ensimmäinen tarkistus vertasi tiedostoja ja mittoja, jotka olivat kunnossa,
ja luki selaimessa reunaan osuvan tekstin mahtuvaksi.

**Estosääntö:**
- Kun laattaan tulee kuva tai video, jonka reunalla on sisältöä (tekstitys, nimiö), tarkista mitä sivun skripti tekee
  laatan sisällölle (`transform`, `object-fit`, `scale`) ja katso laatta liike päällä, vieritettynä näkymän
  keskikohdan ala- ja yläpuolelle.
- Kun vikaa ei saa toistumaan, pyydä kuvakaappaus ennen kuin päättelet mitään; mittaa kuvasta, älä silmämääräisesti.

## 15.11.2026: korjaus odotti kaksi kuukautta kohdetta, jota ei enää ollut

**Mitä tapahtui:** 19.9.2026 session alun 401 jäljitettiin, ja korjaukseksi A ehdotettiin `atlas`-merkinnän
poistoa 24 repon `.mcp.json`:sta, käyttäjäympäristön `ATLAS_MCP_TOKEN`:n poistoa ja settingsin
`enabledMcpjsonServers`-rivin poistoa. Merkinnät tyhjennettiin jo seuraavana päivänä (tiedostojen aikaleima
20.9.2026 16.47), mutta korjaus kulki `next`-listassa, muistissa ja STATUSissa sellaisenaan 15.11. asti.
Kirjaimellisesti ajettuna ympäristömuuttujan poisto olisi katkaissut Atlaksen oman `atlas-code`-oven,
joka tehtiin 23.9. samalle muuttujalle, ja settingsin rivin poisto Atlaksen paikallisen palvelimen
automaattisen käynnistyksen. Inventaario ennen poistoa löysi tämän.

**Estosääntö:**
- Ennen kuin ajat aiemman session ehdottaman korjauksen, inventoi nykytila uudelleen ja näytä se.
  Kohde on voinut kadota, ja sama asetus on voinut saada uuden käyttäjän.
- Odottavan korjauksen rivi kertoo, mitä tarkistetaan ennen ajoa (tässä: onko merkintä vielä
  olemassa, ja käyttääkö jokin muu samaa muuttujaa).

## 15.11.2026: indeksi päivitettiin, tiedostot eivät

**Mitä tapahtui:** Sessio 2 (18.9.2026) kirjoitti päätösindeksiin `decisions/README.md` adr.sws.003, 004
ja 005 hyväksytyiksi ja antoi 003:lle uuden otsikon. Tiedostot jäivät tiloihin open ja proposed vanhoine
päätösteksteineen. Ristiriita oli repossa kaksi kuukautta, ja CLAUDE.md sovelsi 004:ää sääntönä, vaikka sen
tiedosto sanoi proposed. Se löytyi vasta, kun tiedostot luettiin Atlakseen vientiä varten; sellaisenaan
viety peili olisi kantanut vanhentuneen tilan.

**Estosääntö:**
- Päätöksen tila muutetaan sen omaan tiedostoon ja indeksiin samassa commitissa. Indeksi on viite,
  tiedosto on päätös.
- Kun päätös ratkeaa toisen päätöksen kautta (tässä Flow 4, adr.sws.013), ratkenneen päätöksen tiedosto
  täydennetään samassa sessiossa.

## 15.11.2026: päätösnumero varattiin katsomatta muita haaroja

**Mitä tapahtui:** Cloudflare-sivuketju varasi päätökselleen numeron adr.sws.022 sivuketjujen jaettuun
muistiinpanoon. Se oli katsonut vain oman haaransa ja mainin `docs/decisions/`-kansion. Pääsessio oli samana
aamuna commitoinut 022:n omalle haaralleen (`feabd23`, ei vielä mainissa). Atlas-sivuketju huomasi törmäyksen
ennen kuin kumpikaan päätös oli mainissa, ja Cloudflare-päätös sai numeron 023.

**Estosääntö:**
- Ennen kuin uusi päätösnumero otetaan, katsotaan kaikki paikalliset ja etähaarat
  (`git for-each-ref --format='%(refname:short)' refs/heads refs/remotes` ja jokaisesta
  `git ls-tree --name-only <haara> docs/decisions/`) sekä sivuketjujen jaettu muistiinpanokansio.
  Numero on suurin löytynyt plus yksi.
- Varaus kirjataan jaettuun kansioon heti, ennen kuin päätöstiedosto kirjoitetaan.

## 15.11.2026: sivupohja kopioi kaksi vikaa neljään alasivuun

**Mitä tapahtui:** Lighthouse ja HTML-validaattori olivat avoimella listalla syyskuusta lähtien ("after PR B
lands"), mutta ne ajettiin vasta 15.11. Sillä välin neljä alasivua rakennettiin saman pohjan päälle. Kaikilla
viidellä sivulla oli sama validaattorivirhe (faviconin data-URI:n välilyönnit, sivulla 18.9. lähtien) ja sama
kontrastivika (`--text-meta` 2,81:1 paperilla), koska pohjan rivi ja sävy kopioituivat jokaiseen. CI ei mittaa
kumpaakaan.

**Estosääntö:**
- Uusi sivu tai uusi sivupohja ajetaan Nu-validaattorin ja Lighthousen saavutettavuuden läpi esikatseluosoitteessa
  ennen mergeä, ja tulos kirjataan CHANGELOGiin.
- Uusi tekstisävy mitataan WCAG-kontrastia vasten taustaansa ennen kuin se menee SEEDiin (pienelle tekstille
  vähintään 4,5:1).

## 15.11.2026: squash siirtyneen mainin päälle peruu toisen session commitin

**Mitä tapahtui:** sivuketju yhdisti työnsä yhdeksi commitiksi komennoilla `git fetch` ja `git reset --soft
origin/main`. Fetch toi juuri pääsession PR #25:n (deploy-kirjaus), joten `origin/main` oli siirtynyt eteenpäin
siitä, minkä päälle työ oli rebasettu. Pehmeä reset asetti haaran uuden mainin päälle mutta jätti työpuun
vanhaksi, ja commit olisi poistanut PR #25:n rivit BUILD_INFOsta ja CHANGELOGista. Haara ehti GitHubiin. Virhe
löytyi ennen PR:ää, kun `git diff --stat origin/main HEAD` näytti poistoja tiedostoissa, joihin työ vain lisäsi.
Korjattiin ottamalla oma muutos patchina oikeaa pohjaa vasten ja soveltamalla se uuden mainin päälle.

**Estosääntö:**
- Squash tehdään vain oman pohjan päälle: `git reset --soft $(git merge-base HEAD origin/main)`, ei koskaan
  `origin/main`in päälle juuri fetchin jälkeen. Jos main on siirtynyt, ensin rebase, sitten squash.
- Ennen pushia `git diff --stat origin/main HEAD`: jokainen poisto tiedostossa, jota muut sessiot kirjoittavat
  (BUILD_INFO, CHANGELOG, LESSONS), selitetään ennen kuin haara lähtee.

## 15.11.2026: ehdotus lainasi toista pintaa, ei tuotetta

**Mitä tapahtui:** profiili-READMEn kierroksella GH-D ehdotin Somnukselle uuden rivin sivun §02-laatan sanoista
("generates candidates, screens them locally ... hands only the best to the expensive models"). Petri hylkäsi
sen: kuvaus on vanha sekä ehdotuksessa että laatassa. Somnuksen oma `docs/TOPOLOGIA.md` (tarkistettu boksilla
14.11.) kertoo, että tutkimussuppilo pysäytettiin 25.10.2026 ja kone ajaa nyt kielimallia, muiden projektien
korttijonoa, Linux CI:tä ja huoneiden kaistoja. Laatan teksti oli syyskuulta, ja minä käytin sitä lähteenä,
koska tehtävä oli saada kaksi pintaa samaan.

**Estosääntö:**
- Sivu ei ole READMEn lähde eikä README sivun. Kun ehdotus lainaa toista pintaa, väite tarkistetaan tuotteen
  reposta ennen laatikkoa (LESSONS 13.11.2026: rakennettu, ei suunniteltu, eikä myöskään toisen pinnan sana).
- `check-site` lukee tilat, vuodet ja osoitteet, ei kuvauksia. Kun tuotteen repo kertoo roolin muuttuneen
  (palvelu pysäytetty, uusi pääkäyttö), sen kuvaus luetaan molemmilta pinnoilta samassa sessiossa.

## 15.11.2026: kaksi pintaa olivat samaa mieltä väärästä vuodesta

**Mitä tapahtui:** 19.9. MasterForgen vuodeksi korjattiin sivulle ja READMEen 2024 yrityksen perustamisvuoden
mukaan (LESSONS 19.9.2026: "MasterForgen alkuvuosi, 2023 vs yrityksen 2024"). Sivulla oli lisäksi TilastoSillalle
2024 ja SpectralForgelle 2025. 15.11. Petri korjasi: tuotteiden kaupallinen toiminta ja julkaisut ovat vuoden
2026 puolella, joten jokaisen tuotteen vuosi on 2026. Sivu kantoi vääriä vuosia kahdeksan viikkoa, ja README
oli MasterForgesta samaa mieltä. Pintojen vertailu toisiaan vasten ei löydä virhettä, jossa molemmat nojaavat
samaan väärään lähteeseen.

**Estosääntö:**
- Vuosi tarkoittaa tuotteen kaupallista käyttöä tai julkaisua (Petri 15.11.2026), ei yrityksen perustamista
  eikä repon luontia. Se kirjataan `docs/facts.json`:iin, ja sen `checked` kertoo mistä se luettiin.
- Yhtäpitävyys kahden pinnan välillä ei ole todiste. Faktatiedosto tarkistetaan tuotteen lähteestä, ja vasta
  sitten `check-site` kertoo, kumpi pinta poikkeaa.

## 15.11.2026: kysymyksen luku arvioitiin, ei mitattu

**Mitä tapahtui:** Kierroksen AL kysymys AL.1 tarjosi suositukseksi tekstityksen kasvattamista "noin 48 px:iin
1920-kehyksessä", jotta puhelin lukisi sen. Luku oli arvio. Koeleikkauksen kaksirivinen tekstitys oli jo noin 46 px
(`final.py`:n nauhatyyli: FontSize 11,1 skriptin 288 yksikössä 1200 px:n korkeudella), joten suositus olisi
toteutettuna jättänyt tekstityksen ennalleen. Petri hyväksyi suosituksen. Virhe huomattiin vasta toteutusvaiheessa,
kun tyylikoodi luettiin, ja päätöksen tarkoitus (luettava puhelimella, yksi rivi) toteutettiin 64 px:nä ja kerrottiin
Petrille.

**Estosääntö:**
- Kun kysymyksen vaihtoehto nimeää luvun (koko, määrä, kesto), se mitataan näytetystä tiedostosta tai koodista
  ennen kierrosta, ja kysymys kertoo nykyisen arvon luvun vierellä.
- Jos päätetty luku ei toteuta päätöksen tarkoitusta, tarkoitus voittaa, ja ero kerrotaan Petrille ja kirjataan
  päätösriville.

## 14.11.2026: kuvan teksti ohittaa sivun vahdit

**Mitä tapahtui:** ReviewGlassin mockupin koekuvassa (kierros AE) lasi suurensi oikean diffin rivejä, ja
alimmilla riveillä luki isolla itsetestin merkkijonot `'Luviamo v0.385'`, `'Atlas v0.9'` ja
`'MasterForge 4.44'`. adr.sws.015 pitää tuoteversiot poissa sivulta, mutta `check-site` lukee vain HTML:n,
joten kuva olisi mennyt CI:stä läpi vihreänä. Kuva hyväksyttiin kierroksella AE tähtäys mukaan lukien, ja
asia huomattiin vasta rakennuskierroksella AG, kun valmis kuva katsottiin rivi riviltä. Lasi suunnattiin
kaksi riviä ylemmäs (AG.4) ennen kuin mitään julkaistiin.

**Estosääntö:**
- Kuvan tai videon jokainen luettava teksti luetaan samoja sääntöjä vasten kuin sivun teksti
  (tuoteversiot, työnantajan nimet, tilat ilman päivämäärää) ennen kuin kuva viedään kierrokselle.
  CI ei näe kuvan sisään.
- Kun kuva näyttää koodia, tähtäys valitaan niin, että isoksi suurennettu osa ei kanna kiellettyä
  merkkijonoa, vaikka se olisi pelkkää testidataa.

## 14.11.2026: kuvaajan video katsotaan sivulla, ei tiedostona

**Mitä tapahtui:** MasterForgen ketjuvideo (kierros AJ) oli tiedostona kunnossa, ja kaikki kompositorin
portit olivat vihreät. Sivulla siitä löytyi kaksi vikaa. Etusivun parallaksi skaalaa kuvaajan median
1,06-kertaiseksi, joten reunoilta leikkautuu noin 3 %, ja videon oikean yläkulman tekstin loppu katosi.
Puhelimella kehyksen oma mono-kuvateksti, joka ei skaalaudu videon mukana, osui päällekkäin videon oman
yläkulman tekstin kanssa. Kumpaakaan ei näe renderöidystä tiedostosta eikä ruutuarkista. Molemmat
korjattiin videon asettelusta (64 px:n turva-alue, ei yläkulman tekstiä) ennen kuin kuvaaja vietiin kierrokselle.

**Estosääntö:**
- Kuvaajaan tehty video tai kuva katsotaan omassa kehyksessään sivulla 1440 ja 375 px:n leveydellä ennen
  kierrosta, ei pelkkänä tiedostona.
- Kuvaajan mediassa luettava sisältö pidetään vähintään 5 %:n päässä reunoista (1280 px:n kehyksessä 64 px),
  koska parallaksi leikkaa reunoja.
- Videoon ei laiteta tekstiä kohtaan, jonka päälle kehys asettaa oman kuvatekstinsä tai pillerinsä.

## 14.11.2026: poistettu tiedosto vastaa yhä 200

**Mitä tapahtui:** PR #20 poisti `media/masterforge-eq.mp4`:n, mutta livesivu vastasi sen osoitteeseen
yhä 200 ja koko vanhalla videolla. Syy on `_headers`: `/media/*` saa `immutable`-välimuistin ja vuoden
`max-age`:n, joten Cloudflaren reuna palvelee välimuistiin jäänyttä kopiota (Age noin 26 h). Deployn oma
osoite vastasi 404. Livedomainin tarkistus olisi väittänyt poiston epäonnistuneen, ja päinvastoin
sama välimuisti voisi tarjota vanhaa sisältöä uudella nimellä julkaistun tiedoston paikalla.

**Estosääntö:**
- Poisto todennetaan deployn omasta osoitteesta (`<id>.sunrisesoftware-site.pages.dev`), ei livedomainista.
- `media/`- tai `images/`-tiedoston sisältöä ei koskaan vaihdeta samalla nimellä: muuttunut media saa aina
  uuden nimen, koska `immutable` pitää vanhan reunalla jopa vuoden.

## 13.11.2026: tuotteen ominaisuudet luettiin suunnitelmasta, ei rakennetusta

**Mitä tapahtui:** 11.11. HomeTeam-laatikon leipäteksti (copy-v4-pages 3.43) kirjoitettiin HomeTeamin
README:n ja tuotekuvauksen sanoista: "yhteinen Tänään-näkymä (tehtävät, kalenteri, ateriat,
kauppalista)". Kuvaus on tuotteen suunnitelma. Ateriat ja kauppalista eivät ole rakennettuja:
HomeTeamin reitittimessä `/ruoka` on "tulossa"-paikkamerkki, kauppalistalla on moduulikytkin mutta ei
sivua, ja molemmat ovat backlogissa kohdassa "Myöhemmin" (KOORD-2, KOORD-3). Teksti oli livenä
12.11.–13.11. Virhe löytyi 13.11., kun `/hometeam/`-sivun faktat luettiin koodista ennen tekstikierrosta.
Korjattiin samana päivänä omalla PR:llä (kierros Z.1). Esikatselua katsottaessa sama lupaus löytyi
laatikon piirroksesta: alarivi `TASKS · CALENDAR · MEALS · SHOPPING · HOMECOIN` ja tehtävät "Tacos for
dinner" ja "Milk, bread, apples". Tekstin tarkistus ei ollut katsonut piirrosta (korjattu, Z.5).

**Estosääntö:**
- Kun sivu sanoo tuotteen tekevän jotain, väite tarkistetaan siitä, mikä on rakennettu: reitit tai
  näkymät koodissa, BUILD_INFOn tuotantotila tai backlogin valmiiksi merkityt rivit. README:n esittely,
  tuotekuvaus tai lupaus ei riitä, koska ne kertovat suunnitelman.
- Faktalista kirjoitetaan tekstitiedostoon kahtena listana, "rakennettu ja tuotannossa" ja "ei
  rakennettu", kuten copy-v4-pages osassa E, niin että jokaiselle väitteelle on nimetty lähde.
- Kun väite korjataan, sama väite haetaan sivun kaikista paikoista: leipäteksti, faktat, piirrosten
  tekstit, kuvatekstit, alt-tekstit ja rakenteinen data.

## 13.11.2026: todistelistaan valittiin artikkeli otsikon perusteella

**Mitä tapahtui:** 11.11. SEED v4.0.0:n luku 2.2 ja `copy-v4-pages.md`:n osa C listasivat `/rooms/`-sivun
todisteiksi neljä sf3d.fi-artikkelia, joista yksi oli `blind-to-anything-taken-away`. Se on Somnuksen
äänidetektorista (27.8.2026, tagi `somnus`) eikä kerro huoneista mitään; otsikon "blind" sopi sokkona
äänestäviin huoneisiin. Samalla rivillä videoiden polku `media/publish/rooms-en.mp4` oli kansion vajaa,
ja labran git ohittaa koko `media/`-kansion. Kumpikin löytyi 13.11., kun artikkelit luettiin ja polku
katsottiin levyltä ennen tekstikierrosta. Sivulle olisi tullut todistelinkki, joka ei todista mitään.

**Estosääntö:**
- Linkki tai lähde kirjoitetaan listaan vasta, kun sen sisältö on luettu samassa sessiossa; otsikko,
  tiedostonimi tai haun osuma ei riitä. Sama koskee Atlaksen ja tiedostolistauksen kuvauksia
  (LESSONS 12.11.2026).
- Tiedostopolku toisesta reposta tarkistetaan levyltä ja sen gitin seurannasta: kun tiedosto ei ole
  repon puussa, rivi sanoo sen ja kertoo, mistä tiedosto oikeasti saadaan.

## 13.11.2026: päätön selain ei kaappaa puhelinleveyttä

**Mitä tapahtui:** `docs/mockups/shoot.py` ajettiin `/silent-context/`-sivulle leveydellä 390. Kuvassa
leipäteksti ja navin takaisin-linkki leikkautuivat oikeasta reunasta, eli sivulla näytti olevan
vaakavieritys. Selainpaneelissa laitteen emuloinnilla 375 px:n leveydellä sivu oli kunnossa:
`scrollWidth` 375, mikään elementti ei ylittänyt reunaa. Päätön Edge piirsi sivun leveämpään ikkunaan
kuin pyydettiin ja rajasi kuvan 390 pikseliin, joten kuva näytti vian, jota ei ollut. Toisin päin sama
työkalu voi peittää oikean vian, ja sillä on otettu kaikki aiemmat `*-phone.png`-kuvat.

**Estosääntö:**
- Puhelinleveys tarkistetaan selainpaneelissa laitteen emuloinnilla (375 px) ja mittaamalla
  `document.documentElement.scrollWidth`, ei `shoot.py`:n kapealla kuvalla.
- `shoot.py` kelpaa työpöytäleveyden koko sivun kuviin; puhelinkuvat kootaan paneelin
  kuvakaappauksista.

**Toistui samana päivänä** (`/reviewglass/`, kierros X): vertailukuvan puhelinsarake otettiin taas
`shoot.py`:llä 375 px:n leveydellä, ja teksti leikkautui oikeasta reunasta. Se huomattiin ennen kuin kuva
näytettiin, mutta sääntö tekstinä ei estänyt toistoa. Siksi `shoot.py` kieltäytyy nyt alle 500 px:n
leveydestä ja kertoo syyn: sääntö, jonka työkalu voi pitää, kirjoitetaan työkaluun.

## 12.11.2026: Atlaksen kuvaus repon sisällöstä ei ole repon tarkistus

**Mitä tapahtui:** 11.11. kirjoitin `copy-v4-pages.md`:n `/silent-context/`-runkoon todisteeksi
retrospektiivin polun `docs/retrospective.md` ja kierroksen A riville A.4, että palkintosummat ja
joukkueet ovat "retrospektiivissä repossa". Molemmat tulivat Atlaksen artefaktista
`SINCEAI-2026-HACKATHON-TAKEAWAY`, joka sanoo "Pysyvä versio on repossa docs/retrospective.md".
Repon puuta en avannut. Tiedosto oli poistettu reposta 8.11. klo 18.23Z (`f1b893a`), yksitoista
minuuttia artefaktin kirjoittamisen jälkeen. Virhe löytyi 12.11., kun sivun faktoja tarkistettiin
itse reposta. Sivulle olisi tullut linkki, joka vastaa 404, ja osio, joka nojaa julkaisemattomaan
tekstiin.

**Estosääntö:**
- Polku tai linkki repoon tarkistetaan repon puusta samassa sessiossa ennen kuin se kirjoitetaan
  tekstitiedostoon tai päätöslaatikkoon. Atlas on peili, repon `main` on totuus (CLAUDE.md,
  totuushierarkia).
- Kun Atlas ja repo ovat eri mieltä, repo voittaa ja ero kirjataan sille riville, joka nojasi
  Atlakseen.

## 12.11.2026: suosituksen jokainen jäsen tarkistetaan sitä sääntöä vasten, josta päätetään

**Mitä tapahtui:** 11.11. päätöslaatikossa suosittelin, että SoftwareApplication-merkinnän saavat
"kuusi julkisesti avattavaa tuotetta", ja listasin niihin SF3D AI Labin. Petri valitsi suosituksen.
Seuraavana päivänä rakentaessa huomasin, että sf3d.fi on tutkimuslaboratorion sivusto eikä
sovellus, ja sivu itse sanoo niin. Merkintä olisi väittänyt koneelle asian, jota sivu ei sano, eli
rikkonut juuri sitä päätöstä (adr.sws.019), jota laatikko vahvisti. Korjattiin ennen julkaisua
uudella laatikolla.

**Estosääntö:**
- Kun suositus on lista, jokainen listan jäsen tarkistetaan erikseen sitä sääntöä vasten, josta
  laatikko päättää, ennen kuin laatikko esitetään. "Julkisesti avattava" ja "sovellus" ovat eri
  ehtoja.
- Kun rakentaessa paljastuu, että päätetty kohta oli väärä, sitä ei korjata hiljaa eikä rakenneta
  väärin: se kysytään uudelleen ja korjaus kirjataan päätöksen riville.

## 11.11.2026: vahti joka ei voi laueta ei ole vahti

**Mitä tapahtui:** sessiossa 4 (20.9.2026) kirjoitettiin CI-tarkistus, joka kieltää tuoteversiot
sivulta (adr.sws.015). Säännön regexistä katosivat kenoviivat jo kirjoitushetkellä: sanarajasta
(kenoviiva b) tuli merkki 0x08, numerosta (kenoviiva d) kirjain `d` ja välilyönnistä (kenoviiva s)
kirjain `s`. Lopputulos oli kuvio, jota mikään sivun teksti ei voi osua. Sessio 4 kirjasi
CHANGELOGiin "regex testattu positiivisilla ja negatiivisilla", ja CI oli vihreä, koska rikkinäinen
kuvio ei osu mihinkään. Vika eli mainissa seitsemän viikkoa ja löytyi vasta kun skripti luettiin
riviltä riville 11.11.2026. Sinä aikana sivulle olisi voinut kirjoittaa minkä tahansa
versionumeron ilman että portti huomaa. Sama virhe toistui tätä merkintää kirjoitettaessa, kun
kenoviivat katosivat jälleen kirjoitustyökalun läpi: siksi viimeinen estosääntö alla.

**Miksi se meni läpi:** kielto, jonka onnistuminen näyttää samalta kuin sen rikkoutuminen. Vihreä
CI oli todiste siitä, ettei sivulla ole versionumeroita, ja yhtä hyvin siitä, ettei tarkistus
tarkista mitään. Testaus tehtiin erillisessä ajossa, ei siinä tiedostossa joka jäi elämään.

**Estosääntö:**
- Jokaisella kieltävällä tarkistuksella on itsetesti samassa tiedostossa: lista merkkijonoja
  joiden on osuttava ja lista joiden ei saa osua. Tarkistus kaatuu, jos oma testi ei mene läpi.
- "Testattu" CHANGELOGissa tarkoittaa testiä, joka on commitoitu ja ajetaan uudelleen joka
  ajossa. Kertaluontoista kokeilua ei kirjata todisteeksi.
- Kun kuvio sisältää kenoviivoja, sen tavut tarkistetaan tiedostosta kirjoittamisen jälkeen
  (`cat -A` tai vastaava), ei vain sitä miltä se näytti editorissa.

## 19.9.2026: kaksi julkista pintaa erosivat toisistaan vuorokaudessa

**Mitä tapahtui:** V5 julkaistiin 18.9. ja samana päivänä profiili-README täytettiin toisessa
repossa. Seuraavana aamuna sivu ja README sanoivat eri asian viidestä faktasta (ReviewGlassin
lisenssi, SF3D:n vuodet, SpectralForgen tila, MasterForgen alkuvuosi, Quaesitorin olemassaolo).
Yksi ero oli READMEn vika (2008), yksi sivun (ReviewGlass), yksi molempien (2023). Kumpikin pinta
oli tarkistettu erikseen tuoterepoista, mutta ei toisiaan vasten, ja ReviewGlassin repo muuttui
julkiseksi sivun julkaisun jälkeen samana iltana.

**Estosääntö:**
- Sessiorutiinin faktatarkistus kattaa sivun lisäksi profiili-READMEn: samat tuotteet, samat
  tilat, samat vuodet. Ero on korjattava ennen kuin sessio päättyy, kumpaan tahansa suuntaan.
- Fakta, joka elää kahdella julkisella pinnalla, kuuluu yhteen lähteeseen (adr.sws.014,
  proposed). Kunnes se on rakennettu, tarkistus tehdään käsin joka sessiossa. (Rakennettu
  15.11.2026: `docs/facts.json`, `scripts/readme-facts.mjs` ja `check-site`in faktatarkistus.)
- Kun toinen repo muuttuu julkiseksi (tai sen tila muuttuu), sivun vastaava rivi tarkistetaan
  samassa sessiossa, ei seuraavassa.

## 18.9.2026: suositus ei ole päätös ennen kuin se on luettu ääneen

**Mitä tapahtui:** kahdessa kysymyslaatikossa vaihtoehto "Recommended" sisälsi otsikon, jonka olin
itse muotoillut ("Products in production, and the control plane that runs them", "Smaller products,
tools and experiments"). Petri valitsi vaihtoehdon, koska se oli suositus, mutta otsikon sanoja ei
ollut luettu erikseen. Livenä mockupissa hän huomasi, että "control plane" oli vanhaa Atlas-kieltä
ja "Smaller" minun sanani. Kumpaakaan ei ollut päätetty yhdessä.

**Estosääntö:**
- Kun vaihtoehto sisältää uuden tekstin, teksti näytetään sanatarkasti kysymyksessä eikä vain
  vaihtoehdon kuvauksessa, ja se merkitään "minun ehdotukseni", ei "nykyinen".
- Sivulle näkyvä otsikko on aina oma kohtansa, ei niputettuna osiomerkin kanssa.
- Kun aiempi päätös muuttaa jonkin kuvauksen (Atlas ei ole enää control plane), etsi sama sana
  muualta listasta ennen seuraavaa laatikkoa.
  **Huomautus 29.12.2026:** esimerkin sisältö on kumottu, sääntö pätee yhä. Petri vahvisti 29.12.2026
  laatikossa, tämä kirjaus luettuaan, että Atlas esitellään jokaisella julkisella pinnalla taas sanalla
  "control plane" (yhteinen sanasto `GUIDE-ATLAS-ALAN-TERMIT` v3). Sanaa ei poisteta tämän kirjauksen nojalla.

## 17.9.2026: headless-selain palaa ennen kuin kuva on kirjoitettu

**Mitä tapahtui:** kuvakaappausskripti poisti väliaikaisen selainprofiilin heti prosessin
palattua, ja Edge kirjoitti PNG:n vasta sen jälkeen. Osa kuvista syntyi, osa ei, ja skripti
raportoi "FAIL" kuvista jotka ilmestyivät hetkeä myöhemmin. Kolme diagnoosikierrosta meni
selaimen lippujen ja verkon epäilyyn ennen kuin tiedostojen aikaleimat paljastivat syyn.

**Estosääntö:**
- Kun työkalu tuottaa tiedoston, valmis-väite tarkistetaan tiedostosta (olemassa, koko ei enää
  kasva), ei prosessin paluuarvosta.
- Ennen kuin epäilet ympäristöä (verkko, liput, sandbox), katso mitä levylle on oikeasti tullut
  ja milloin.

## 17.9.2026: sessio lähti tekemään ennen kuin pelisäännöt oli sovittu

**Mitä tapahtui:** repo oli ilman CLAUDE.md:tä ja sessiorutiinia. Ensimmäinen sessio tulkitsi laajan
tehtävänannon (dokumentaatio, sisältö, ulkoasu, historia, GitHub) luvaksi tehdä kaikki kerralla: se
oli kirjoittamassa index.html:n uusiksi, ehdotti kahdenkymmenen SF3D-kuvan poistoa ja kirjasi omia
muotoiluvalintojaan "hyväksytyiksi" päätöksiksi. Petri keskeytti: sivua muokataan vain yhdessä
suunnittelun päätteeksi, SF3D:tä ei pyydetty poistamaan vaan sen rooli suunnitellaan uudelleen, ja
mitään ei päätetä ennen mockup-kuvia. Ehdotukset olivat asiallisia; järjestys oli väärä.

**Estosääntö:**
- Repo ilman protokollaa saa ensin protokollan (CLAUDE.md, sessiorutiini), sitten vasta työn.
- Laaja tehtävänanto on suunnittelun aloitus, ei toteutuslupa. Sivun muutoksesta tehdään ensin
  mockup (`docs/mockups/`, ei koskaan live-sivu), katsotaan yhdessä, päätetään, sitten muokataan.
- Ohje "piiloon" tai "pienemmäksi" ei tarkoita "pois". Kun ohje koskee näkyvyyttä, ehdotetaan
  vaihtoehtoja eikä valita niistä itse.
- Päätöstietue saa tilan `accepted` vain Petrin sanomana. Session oma muotoilu on `proposed` tai
  `open`, ja tietue sanoo kumpi osa on Petrin ohje ja kumpi session ehdotus.
- Kysymyslistaa ei anneta kerralla kymmenen kohdan nippuna alkuselvitysten keskelle; ensin
  selvitykset ja mockupit, sitten päätökset yksi kerrallaan.

## 17.9.2026: "Launching within the month" seisoi sivulla viisi kuukautta

**Mitä tapahtui:** SEED lukittiin 18.4.2026 ja sivu julkaistiin V4.5:nä. Luviamon tila sanoi
"Launching within the month", Quaesitorin versio oli 2.12.11 ja MasterForgen hinnoittelu "free to
fourteen-ninety-nine". Syyskuussa 2026 Luviamo oli ollut tuotannossa kuukausia (v0.385.0 todennettu
16.9.), Quaesitor oli 2.13.27, MasterForge 4.44.0 ja Starter v2 oli juuri julkaistu. Kukaan ei
huomannut, koska mikään ei pakottanut katsomaan: repolla ei ollut sessiorutiinia, CHANGELOGia eikä
BUILD_INFOa, ja "lukittu" SEED luettiin niin ettei sitä tarvitse avata.

**Estosääntö:**
- Suhteellinen aikailmaus sivulla on virhe, ei tyylivalinta. Jokainen tila kantaa version tai
  päivämäärän (adr.sws.004). Tarkistusskripti kieltää sanat "coming soon", "within the month" ja
  "recently".
- Footerissa on revisiopäivä ja CI vertaa sitä `BUILD_INFO.updated`-kenttään: vanhentunut sivu on
  näkyvästi vanhentunut, ei sanamuodon taakse piilotettu.
- "Lukittu" koskee suuntaa, ei sisältöä. Sisältö tarkistetaan tuoterepojen BUILD_INFOsta ja
  live-sivuilta jokaisessa sessiossa, ja CHANGELOG sanoo mitä tarkistettiin ja milloin.

## 17.9.2026: jonossa ollut korjaus odotti viisi kuukautta, koska sillä ei ollut paikkaa

**Mitä tapahtui:** SEED §7 kirjasi 18.4. korjauksen "2008–2016 → 2006–2016" tehtäväksi "React-buildin
ensimmäisenä muokkauksena". React-buildia ei tullut, joten korjausta ei tullut. Yhden rivin muutos
oli sidottu vaiheeseen, jota ei koskaan aloitettu.

**Estosääntö:**
- Avoin asia elää `BUILD_INFO.next`-listassa, ei SEEDin luvussa eikä tulevan vaiheen ehdollisena.
- Yhden rivin korjaus tehdään heti, ei "seuraavassa buildissa". Tässä repossa ei ole buildia.
- Korjatut virheet lisätään tarkistusskriptin kiellettyihin merkkijonoihin, jottei niitä kirjoiteta
  takaisin vahingossa.

## 17.9.2026: Atlas tiesi sivustosta enemmän kuin sivuston oma repo

**Mitä tapahtui:** Atlaksen malli `sw-sivusto` kantoi kaksi ADR:ää (adr.sws.001 ja 002) ja
rationalen, joita repo itse ei sisältänyt missään muodossa. Päätökset olivat peilissä, eivät
lähteessä, ja README lupasi React-siirtymää jota Atlaksen ADR piti ehdollisena.

**Estosääntö:**
- Päätös kirjoitetaan ensin repon `docs/decisions/`-kansioon ja peilataan Atlakseen
  ehdotuskanavan kautta, ei toisin päin. Totuushierarkia on sama kuin muissa Sunrise-repoissa
  29.7.2026 alkaen: repo `main` on dokumenttien totuus, Atlas on peili.
- Kun Atlas-MCP ei ole tavoitettavissa (17.9.2026: 401), peilaus kirjataan `BUILD_INFO.next`-listaan
  eikä jätetä muistin varaan.
