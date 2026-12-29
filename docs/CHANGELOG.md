# CHANGELOG (Sunrise Software site)

Sessiokohtainen muutosloki, uusin ensin. Tila on `BUILD_INFO.json`:ssa, avoimet asiat sen
`next`-listassa, päätökset `decisions/`-kansiossa. Tämä tiedosto kertoo mitä tehtiin ja miksi.

## Sessio 16, blogi (29.12.2026): sivusto sai blogin ja ensimmäisen kirjoituksen (kierrokset BP ja BR)

**Toimeksianto:** Petri: sivustolta puuttuu blogi, jossa hän kertoo järjestelmistään ja työstään. sf3d.fi on syvä pää,
Sunrisen blogi on luettava versio, ja tekoälyhaun pitää voida lukea ja lainata sitä. Suunta tarkentui päivän aikana
(Atlaksen artefakti `SW-SIVUSTO-BLOGI-ATLAS-KAARI-HANDOFF` v1): kirjoitukset seuraavat Atlaksen kaarta ajassa, ja
ensimmäinen kertoo, mikä Atlas on ja miksi se piti rakentaa.

**Päätetty (laatikoissa, `docs/design/blog-v1.md` ja adr.sws.031):**
- **Kierros BP, 21 kohtaa:** nimi `Blog`, osoitteet `/blog/` ja `/blog/<osoite>/`, kirjoitus Markdown-lähteenä
  `docs/blog/`-kansiossa, sivut kirjoittaa repon oma skripti (ei build-vaihetta), laatikot `In short`,
  `Good to know`, `In numbers`, `The deep version` ja `Sources`, päivät `Published` ja `Updated`, Markdown-kopio
  jokaisesta kirjoituksesta, `llms.txt`, syöte, rakenteinen data `BlogPosting` (adr.sws.019:n muutos).
- **Kierros BR, 15 kohtaa** ensimmäisestä kirjoituksesta: vain HomeTeam nimeltä, vuosiluvut pois alusta, viimeinen
  vuosi ja muu työ näkyviin, otsikko ja osoite, lista sallitaan `Good to know` -laatikossa (BR.6), laatikon lähde voi
  olla oma kirjaus sanoin (BR.15), julkaisupäivä on yhdistämispäivä (BR.14).
- **BP.19:** etusivun navigaatioon `Blog` ennen Contactia ja osion §05 loppuun rivi
  `I write about this work, one subject at a time.` linkkeineen `Read the blog →`.

**Rakennettu:** `scripts/blog.mjs` (jäsennin, sivut, syöte, sivukartan rivit, `llms.txt`, itsetesti) ja
`scripts/blog-frame.html`; `blog/index.html`, `blog/feed.xml`, `blog/what-atlas-is/` (sivu ja Markdown-kopio);
`docs/blog/what-atlas-is.md`; `llms.txt`; `robots.txt`:n Content-Signal-rivi; `_headers`; `check-site` tuntee
blogin säännöt, ja `draft: true` yhdessäkin lähteessä kaataa tarkistuksen; etusivun kaksi lisäystä; SEEDin
sivukartta. Toinen kirjoitus (päätöshuone) on luonnoksena omassa paikallisessa haarassaan eikä tässä viennissä.

**Tarkistettu:** `node scripts/check-site.mjs` palauttaa 0 (seitsemän sivua); `blog.mjs --check` ja kolme itsetestiä
läpi; sanavahti 0 löydöstä. Kirjoituksen luvut ja faktat luettu lähteistä 29.12.2026: Atlaksen kalibraatio (442 ja
236), artefaktien määrä, hackathon-sijoitukset etusivulta ja `docs/facts.json`:sta, sf3d.fi:n kolme artikkelia sen
`llms.txt`:stä. Etusivu ja kirjoitus katsottu 1024 ja 375 px:n leveydellä: ei vaakavieritystä, §02:n näyttämö päällä.

**Ei tarkistettu:** Cloudflaren otsakkeet Markdown-kopiolle (näkyvät vasta esikatseluosoitteessa); neljän lähdeviitteen
tiedot; varmistuskerroksen lauseet sen suunnitelmaa vasten; §05:n otsakkeiden kontrasti, jonka sivukaista mittasi
alle rajan jo julkaistulla sivulla (`BUILD_INFO.next`).

**Viety tuotantoon:** PR #64 (squash `4918f52`) yhdistettiin Petrin sanalla 29.12.2026 klo 18.02.59 UTC. Kahden
minuutin sisällä luettu: etusivu, `/blog/` ja `/blog/what-atlas-is/` eroavat päähaarasta vain analytiikkarivillä;
Markdown-kopio, syöte, `llms.txt`, `sitemap.xml` ja `robots.txt` ovat samat kuin päähaarassa; kopio vastaa tyypillä
`text/markdown` ja canonical-otsakkeella; julkaistuilla sivuilla ei ole `noindex`-otsaketta.

**Sessio suljettu 29.12.2026:** kuusi ehdotusta Atlaksen ehdotuskanavaan (adr.sws.027 muutettuna, 028, 029, 030, 031 ja
adr.sws.019:n kaksi muutosta; tunnisteet `BUILD_INFO.json`:ssa), lopetuspaketti `SW-SIVUSTO-KETJUNVAIHTO-16` ja
tilapeili v63. Moduulien ja järjestelmän kuvauksen päivitystä ei lähetetty, koska mallin nykyisiä kenttiä ei luettu.

**Auki:** päätöshuonekirjoitus odottaa Petrin kolmea vastausta; sanaston kolme riviä Atlaksessa (score, SEED, control
plane); Search Console ja Bing Webmaster Tools. Opit: `LESSONS.md`, kaksi kirjausta lisää 29.12.2026.

## Sessio 16 (29.12.2026): profiili sivulle (kierros BO), yhteinen sanasto, kaksi vahtia

**Toimeksianto:** Petri: eilinen profiilityö viedään loppuun samana päivänä. Sivusto, GitHub-profiili ja LinkedIn
kertovat saman tarinan samoilla sanoilla ("kun yksi muuttuu, kaikki muuttuu"), jotta hakukoneet ja tekoälyavustajat
näkevät johdonmukaisuuden. Työtapa uusittiin: pääsessio ja kaksi sivukaistaa omissa työpuissaan, kullakin kirjallinen
sopimus ja mitattavat valmiusehdot; kaistan raportti on väite, jonka pääsessio ajaa ja lukee itse ennen kuin se menee
Petrille.

**Päätetty:**
- **Peruttu lause.** `None of it is improvised` ei ollut Petrin hyväksymä. Se poistettiin GitHubin README:stä ja
  bannerista, ja adr.sws.027 sai muutoskirjauksen. Vahti kieltää sen sivuilla ja README:ssä.
- **Yhteinen sanasto.** Jokainen julkinen pinta käyttää Atlaksen artefaktin `GUIDE-ATLAS-ALAN-TERMIT` termejä
  (CLAUDE.md:n uusi sääntö). Atlas esitellään sanalla `control plane`: Petri vahvisti sen kahdesti, toisen kerran
  18.9.2026 kirjaus näkyvillään, ja vanhat kirjaukset saivat huomautuksen.
- **Kierros BO, 29 kohtaa laatikoissa** (`docs/design/profile-site.md`): vuosi 2025 ja nimike sivulle, otsikot ja
  kuvaukset, henkilön kuvaus, aihepiirit, palkinnot ja osoitteet rakenteiseen dataan (LinkedIn mukaan), johtamislause
  osioon 05, huonesivu sanaston termeille (decision room, participant model, judge model, score), ReviewGlassin
  ensimmäinen julkaisu sen sivulle, alasivujen tekijälle nimi ja nimike, uusi jakokuva.
- **BO.30:** SEED lähti etusivun lauseesta, koska SEED-tiedostoja ei enää käytetä muissa repoissa (paikalliset
  työkopiot luettu: 33 reposta SEED on vain tässä). Tilalle `its working instructions for the agents`.
- **BO.29 kahdesti:** lisätty virke pudotti §02:n näyttämön pois noin 700 - 750 px korkeista ikkunoista. Petri poisti
  virkkeen, ja napin oma teksti on kirjattu poikkeus sanaston sääntöön (adr.sws.029).

**Rakennettu:** viiden sivun tekstit, alatunnisteiden vuosi ja päiväys 29 Dec 2026, `sitemap.xml`, `docs/facts.json`
(profiililohko, SF3D AI Labin rivi, Atlaksen lause, ReviewGlassin tarkistusmerkintä), `images/og-front.jpg` ja sen
piirros `docs/mockups/og-front.html`, `scripts/profile.mjs` ja `scripts/terms.mjs` itsetesteineen, `check-site` ajaa
molemmat. Päätösehdotukset adr.sws.028 ja adr.sws.029 odottavat Petrin hyväksyntää; sanavahti tulostaa osumat eikä
vielä kaada tarkistusta.

**Tämän repon ulkopuolella samana päivänä, Petrin sanalla:** GitHub-profiilin README ja banneri (profiilin commitit
`e286304`, `40ac5bd`, `228f690`: lause vaihdettu, sanaston termit, LinkedIn-linkki); LinkedInin tekstit viety
profiiliin; sanastoartefaktiin lisätty rivi `audit trail` (versio 4).

**Tarkistettu:** `node scripts/check-site.mjs` palauttaa 0 (viisi sivua, 12 tuotetta, profiilivahti, sanavahdin osumia
0 ja yksi nimetty poikkeus `media/rooms-en.vtt`); molemmat itsetestit; sivujen muutosrivit luettu päätöksiä vasten;
etusivu selaimessa leveyksillä 1440 ja 375; näyttämö mitattu korkeuksilla 700, 720 ja 768. Faktat luettu lähteistä:
ReviewGlassin julkaisu `v0.2.2` (27.12.2026, GitHubin julkaisulista), huoneen luku 0,15 (labran artikkelin lähde).

**Viety:** PR #59 yhdistettiin Petrin sanalla 29.12.2026 klo 11:34:56Z (squash `0c6bfaa`), CI ja Cloudflare vihreällä.
Tuotanto luettu kolmen minuutin sisällä: viisi live-sivua eroavat mainista vain analytiikkarivillä, jokaisessa
`data-revised="2026-12-29"`, uusi jakokuva vastaa (200, 104 306 tavua), sivukartassa viisi päiväystä 2026-12-29.
Profiilin README:n tuotetaulukko kirjoitettiin heti perään `docs/facts.json`:sta ja vietiin (profiilin commit
`3d00e62`); `check-site --readme` menee läpi sitä vasten.

**Päätetty viennin jälkeen (laatikot):** adr.sws.028 ja adr.sws.029 hyväksytty, ja sanavahti kaataa nyt tarkistuksen
(osoitettu kopiolla: kielletty ilmaus huonesivulla antaa paluuarvon 1). innovasystems.fi tuotiin hallintaan Petrin
valitsemassa muodossa (adr.sws.030): lähde pysyy omassa repossaan, faktat ovat `docs/facts.json`:n lohkossa `cards` ja
tarkistus `scripts/cards.mjs` ajetaan lipulla `--cards` sessiorutiinissa, ei CI:ssä. Kierroksesta BQ päätettiin BQ.1
(Luviamon julkaisija on Innovasystems Oy) ja BQ.7 (tekoälyrobottien esto pois kortilta). Blogin kierros BP päätettiin
yhtä kohtaa vaille, mitään ei rakennettu: ensimmäiset neljä kirjoitusta ovat Atlas-sarjan aiheet 1, 2, 3 ja 8.

**Kierros BQ kokonaan (laatikot) ja Luviamon julkaisija sivulle:** Luviamon kortin viimeinen virke on
`Built for Nordic small businesses and published by Innovasystems Oy.`, rakenteinen data nimeää julkaisijaksi
Innovasystems Oy:n, ja `luviamo.app` poistui Sunrise Softwaren omista osoitteista (BQ.1, BQ.1b). Näyttämö mitattu
päällä ikkunoissa 1280 x 720 ja 1366 x 700. Kortin tarkistus lukee nyt myös sen `robots.txt`:n ja vertaa sitä faktaan
(`ai_crawlers`). Kortin omat muutokset (BQ.3, BQ.5, BQ.6) tehdään sen omassa repossa omassa sessiossaan; BQ.7
(tekoälyrobottien esto pois) on Petrin teko Cloudflaressa. Blogin kierros BP päätettiin loppuun (BP.21: sanastosivu
myöhemmin), ja blogin kehys ja ensimmäinen luonnos ovat sivuhaarassa odottamassa Petrin lukemista.

**Kortti viety ja Cloudflare korjattu:** kortin omat muutokset (BQ.3, BQ.5, BQ.6) vietiin sen repossa Petrin sanalla, ja
ne luettiin live-kortilta: molemmilla kielillä rakenteinen data ja Petrin tunniste, tuntematon osoite vastaa 404,
sivukartta ja kuvake vastaavat. Kortilta löytyi vika: Cloudflaren sähköpostisuojaus piilotti kolme osoitetta
paikkamerkin taakse. Petrin sanalla Cloudflaren hallintapaneelissa innovasystems.fi:lle: sähköpostisuojaus pois,
tekoälyrobottien koulutus- ja agenttikäytäntö sallivaksi (BQ.7). Luettu jälkeenpäin: `robots.txt`:ssä ei ole kieltoja,
GPTBot ja ClaudeBot saavat vastauksen 200, osoitteet näkyvät. Fakta `ai_crawlers` on `allowed`.

**Ei tarkistettu:** alasivut selaimessa pääsession omin silmin (sivukaista katsoi ne); sanaston muistista kirjatut
lähdeviitteet; se, miltä uusi jakokuva näyttää palveluissa, jotka ovat tallentaneet vanhan.

**Auki:** blogi (kierros BP, selvitys ja mockup sivuhaarassa, ei päätetty), innovasystems.fi:n ylläpito tämän repon
kautta, kahden sanastorivin korjaus Atlaksessa (score, SEED), huonevideon uusi puhe. Opit: `LESSONS.md`, neljä
kirjausta 29.12.2026.

## Sessio 15 (28.12.2026): julkinen profiili yhdelle linjalle, GitHub-profiili uusittu

**Toimeksianto:** Petri: sivusto, GitHub-profiili ja LinkedIn kuvasivat samaa tekijää kolmella nimikkeellä, kahdella
perustamisvuodella ja osin syyskuun tiedoilla. Ne viedään yhdelle linjalle niin, että myös koneet lukevat ne oikein.
Yhtään sivua ei muutettu tässä sessiossa: `version`, `updated` ja alatunnisteen päiväys ovat ennallaan.

**Päätetty (adr.sws.027; kierrokset BH, BI ja BM, `docs/design/profile-readme.md`):** nimike on jokaisella pinnalla
`Full-stack AI Developer`. Johtaminen sanotaan verbinä nimikkeen alla, ei tittelinä. `Founder` ei johda missään, ja
yritys on perustettu 2025, ei 2024 (kumoaa kierroksen GH.21 viimeisen lauseen). Ydinasia Petrin sanoin: mitään ei
rakenneta miten sattuu, järjestelmä kehittyy työn mukana ja kaikki jää lokiin; englanniksi `None of it is improvised`.
Näytön järjestys: Atlas työn johtamisen tapana, hackathonit, kaupalliset tuotteet, muut.

**GitHub-profiili, viety Petrin sanalla ("Vie kaikki"), profiilirepon commit `3ff8988`:**
- README: uusi avaus, Atlas-osio kirjoitettu uudelleen siitä, mikä Atlaksen repon mukaan on rakennettu (toimintakeskus,
  yhteistyötila, hackathonin koodikanava, päätöshuoneet ja kirjanpito), uusi osio `How the work is kept true` vanhojen
  viiden säännön tilalle, Recent-osioon CASSINI-merkintä ja As Prescribedin virke sivun 6.12. päätettyyn muotoon, AvoQ
  omana rivinään otsikolla `In development`. Tuotetaulukko on ennallaan ja täsmää `docs/facts.json`:iin.
- Banneri piirretty uudelleen Atlaksen nykyisellä ilmeellä ja uudella merkillä (fontit, värit ja laatikot luettu
  Atlaksen reposta `3eda4c69`). Ensimmäinen kierros hylättiin, koska se säilytti vanhan bannerin ilmeen (LESSONS).
- Bio, profiilirepon kuvaus, `silent-context`-repon kuvaus, kotisivu ja aiheet sekä tämän repon kotisivu ja aiheet.

**Luettu lähteistä 28.12.2026:** Atlas `origin/main` (BUILD_INFO, merkki, ulkoasun tokenit ja komponentit session
itsensä lukemina; rakennetun ja suunnitellun erottelu sivuketjun lukemana). Kahdeksan tuoterepoa, jotka ovat liikkuneet
6.12. jälkeen, sivuketjun lukemina reposta, ei livesivuilta: kuusi riviä pitää, kaksi ei (alla). LinkedIn-profiili
Petrin selaimessa, vain lukien.

**Löydetty, ei korjattu (sivun omiin kierroksiin, `BUILD_INFO.next`):** sivu sanoo `Est. 2024` ja rakenteinen data
`foundingDate` 2024 ja `jobTitle` Founder. `/reviewglass/` sanoo, ettei asennuspakettia tai julkaisua ole, vaikka
ReviewGlassin repon kirjausten mukaan julkaisu tehtiin 27.12.2026. SF3D AI Labin rivi sanoo `agents`, koodissa on yksi
uutisagentti. README ja sivu ovat perustamisvuodesta tietoisesti eri mieltä, kunnes sivu korjataan.

**Työtapa:** päätökset laatikoina kierroksittain; rakentajina sivuketjut (bannerin kaksi kierrosta, kaksi lähdelukua,
paikallinen commit-vahti), joille sessio kirjoitti sopimuksen ja joiden tuloksen se luki ja ajoi itse ennen näyttämistä.

**Tarkistettu:** `check-site` vihreä (5 sivua, 12 tuotetta, 0 odottavaa) ja `--readme` täsmää uuteen README:hen;
README:n viisi uutta linkkiä vastaavat 200; profiilisivu katsottu github.comissa vaalealla teemalla: banneri piirtyy
upotetuilla fonteilla ja kaikilla 12 laatikolla. Ei katsottu: GitHubin tumma teema ja puhelin.

**Virheet (LESSONS, viisi merkintää):** luonnos väärässä kansiossa, jo kirjatun asian kysyminen ja muualta tuotu ehto,
banneri vanhalla ilmeellä, tyhjäksi luettu osio, ja vahtimattomat faktat kolmella pinnalla.

**Avoinna:** sivun korjaukset yllä; LinkedInin tekstit (luonnos on, mitään ei ole viety); Aikakirja ja Valoviesti
kuvauksiin omalla kierroksellaan; nimikkeelle, vuodelle ja tapahtumille ei ole vielä vahtia. BUILD_INFO 5.22.1.

## Sessioiden välissä (26.12.2026): ReviewGlass 0.2.0 avoimiin kohtiin

**Mitä:** `BUILD_INFO.next`-listan kärkeen yksi kohta. ReviewGlass sai omassa repossaan 26.12.2026 version 0.2.0,
oman merkin, yhtenäisen ulkoasun ja asennuspaketin draft-julkaisuna. Sivu näyttää tuotteen sellaisena kuin se oli
6.12.2026: mockup-kuvat ja og-kuva ovat vanhaa ulkoasua, ja `docs/facts.json` on tarkistettu sen mainista `7136169`.

**Miksi vain kirjaus:** sivuja, kuvia ja faktoja muutetaan vain Petrin kanssa. Kohta kertoo, mitä on tarkistettu
(ReviewGlassin main `eb709cc`) ja mitkä neljä asiaa päätetään yhdessä: mockupin uusi ajo, merkin paikka, tila ja
teksti, latauspainike julkaisun jälkeen.

**Tekijä:** ReviewGlass-sessio Petrin pyynnöstä. `version`, `updated` ja alatunnisteen päiväys ovat ennallaan,
koska mikään sivu ei muuttunut.

## Sessio 14, deploy (6.12.2026): V7 kokonaan livenä, §04 aikajanana (PR #55)

**Deploy:** PR #55 squash-mergetty Petrin sanalla ("Mergeä #55") 20:11:37Z (`930c8e3`), Site checks ja Cloudflare
Pages vihreinä; squash-otsikko annettiin itse. Livenä 20:12:33Z: 20:11:50Z tehty haku sai vielä edellisen sivun, ja
kolme hakua sen jälkeen kantoivat aikajanan. Tämän myötä V7 on kokonaan tuotannossa: näyttämö (PR #45), karuselli
(PR #49) ja aikajana (PR #55).

**Todennettu livestä:** etusivu eroaa mainista `930c8e3` vain analytiikkaskriptillä, `sitemap.xml` on tavulleen
mainin, neljä alasivua eroavat kahdella rivillä kuten ennenkin, ja aikajanan 15 kuvatiedostoa vastaavat 200 repon
tavumäärillä. Erillinen Edge liveosoitteessa 1920x1080, 1440x900, 1280x720, 820x1180 ja 375x812: viiva täyttyy,
solmut syttyvät, kortit nousevat, viisi kuvaa latautuvat, ei vaakavieritystä, puhelimella `innerWidth` 375, ei
konsolivirheitä. Vähennetyllä liikkeellä ja ilman JavaScriptiä (1440 ja 375): viiva täynnä, solmut sytytettyinä,
kortit suorina. Lightbox näppäimistöllä ja jokaisella viidellä kuvalla; yhden ison kuvan haku estettynä pieni kuva
näkyy. Näyttämö on ennallaan neljällä koolla.

**Mitattu livestä (Lighthouse 13.7.0 mobiili, kuusi ajoa):** 100/100/100/100 jokaisessa, FCP ja LCP 1,09 to
1,14 s, ingressi suurin piirros jokaisessa, CLS 0, 226 kt. V7:n ehto (adr.sws.026: sivu pitää 17.11.2026 mitatut
lukunsa) täyttyy. Ennen mergeä esikatselu ja livesivu vuorotellen, 8 ajoa kumpaakin: live 100 ja LCP 1,11 to
1,17 s; esikatselu LCP 1,11 to 1,21 s, suorituskyky 100 seitsemässä ja 99 yhdessä; ingressi kaikissa 16:ssa.

**V7:n sulkeminen (kirjaukset, ei sivumuutoksia):** `docs/SEED-v4.1.0.md` siirrettiin arkistoon, koska V6 ei ole
enää tuotannossa. README:n Status-osio kirjoitettiin V7:lle (se kuvasi V6:ta 13.11.2026 tilassa ja sanoi kolmen
alasivun olevan rakentamatta), ja sen kaksi viittausta V6:n speksiin päivitettiin. CLAUDE.md nimeää arkistoidun
V6:n speksin. SEED v5.3.0:n tila- ja Supersedes-rivit ja kohta 5.5 sanovat V7:n olevan livenä. `check-site.mjs`:n
kommentti viittaa SEEDiin ilman versionumeroa. BUILD_INFOn `page.design_version` on V7.

**Atlas:** `sw-sivusto.STATUS` v58 (v57:n päälle, sen sisältö säilyttäen). Mallin päivitys lähetettiin kerran, kun
kaikki osat olivat livenä: järjestelmäkuvaus (`prop_a72510753b714a28`) ja moduuli `sws.site`
(`prop_98a6911ec5024b7f`), molemmat odottavat Petrin hyväksyntää katselimessa adr.sws.026:n luonnin
(`prop_f3533b7d515446b5`) rinnalla.

**Avoinna V7:n jälkeen (Petrin valinnan mukaan):** heron fonttikilpa omana kierroksenaan; otetaanko lasi
alasivuille; Atlaksen ja Somnuksen omat alasivut ja AvoQ. Petrin katsottavana: lasin kiiltoviiva vaalentaa kortin
vasemman yläkulman tekstiä (karusellin paneeli, aikajanan kortit). Ei mitattu: lasin vierityksen sujuvuus oikealla
puhelimella. Ei katsottu: Firefox ja Safari. BUILD_INFO 5.22.1.

## Sessio 14, V7:n kolmas osa (6.12.2026): §04:n aikajana

**Toimeksianto:** Petrin sana "Aloita aikajana". V7:n kolmas ja viimeinen osa rakennettiin tässä sessiossa haaraan
`claude/v7-timeline` mainista `528bfa0`. Kierros on kirjauksissa BG. Laatikoissa kohdat olivat BD.1 to BD.4:
kirjain luettiin originin avoimilta haaroilta, mutta rinnakkain kulkenut sanamuotosessio ei ollut vielä työntänyt
omiaan, ja sen kierrokset BD to BF ehtivät mainiin ensin (PR #53). Kolmas sama törmäys saman päivän aikana
(LESSONS).

**Rakennettu `index.html`:ään (adr.sws.026, SEED 3.7):** §04 on aikajana: kolme päivättyä merkintää viivalla, jota
aurinko kulkee lukijan kohdalle asti. Viivan solmu syttyy, kun aurinko saavuttaa sen, ja jokainen merkintä on
lasikortti, joka nousee paikalleen vierittäessä. Kortissa on tapahtumarivi aurinkopisteen perässä, otsikko,
kappale, pilleri ja oikealla merkinnän kuvat pieninä kallistettuina kortteina, jotka aukeavat lightboxiin. Osio
sai lukunumeron 04 ja kaksi valokappaletta. CASSINI-merkintä on uusi (kierros AZ: GridGuard, toinen sija, Fingridin
haasteen virke ja kolmen joukkuetoverin nimet); kahden vanhan merkinnän jokainen sana on ennallaan. Vanhat rivit
hiusviivoilla (`.recent`, `.entry`) on poistettu.

**Kierros BG (Petri, kaikki suosituksen mukaan):** neljä asiaa, jotka olivat mockupissa ehdotuksina eikä niitä
kysytty kierroksessa AZ. BG.1 CASSINI-merkinnän päiväys `29 Nov 2026`, tuloksen päivä kuten muissakin. BG.2
tapahtumarivit `12th CASSINI Hackathon · Espoo`, `Since AI 2026 · Turku` ja `AMD Developer Hackathon ACT III`.
BG.3 merkinnän pilleri `Try the demo ↗` osoitteeseen `gridguard.sunrisesoftware.app`. BG.4 joukkuekuvan alt nimeää
joukkueen (ehdotukseni, valittu), muut neljä alt-tekstiä kuten mockupissa. Kirjattu `copy-v4-pages.md`:hen (kohdat
4.12 to 4.23 ja Round BG).

**Kuvat:** viisi kuvaa `images/recent-*`: täysi WebP, JPG-varakuva ja pieni korttitiedosto kustakin
(`docs/mockups/timeline-pictures.py`, joka lukee mockupin jo muokatut kuvat; lähteet pysyvät repon ulkopuolella).
Jokainen kuva katsottiin uudelleen täydessä koossa, koska lightbox avaa sen siinä: ei todistusnumeroa, tilin
nimeä, allekirjoitusta, osoitetta eikä build-merkkijonoa. `apps-v3.md` sai osan F.

**Mitä rakentaminen tarkensi (SEED v5.3.0 kohta 0):** tyylit ovat pysähtynyt sivu (viiva täynnä, solmut
sytytettyinä, kortit suorina), ja skripti merkitsee listan `.live`-tilaan vain kun sivu liikkuu, joten ilman
JavaScriptiä, vähennetyllä liikkeellä ja staattisessa kaappauksessa aikajana näkyy kokonaan ilman omia sääntöjä.
Kuva on nappi, joten näppäimistö tavoittaa sen (Enter avaa, Escape sulkee). Kortilla on pieni tiedosto ja
lightbox avaa täyden (`data-full`). Puhelimella merkinnän kaksi kuvaa pysyvät rinnakkain tekstin alla.

**Lightboxin varmistus:** ensimmäisessä tarkistusajossa yhden ison kuvan haku epäonnistui kerran, ja lightbox jäi
pimeäksi pelkän kuvatekstin kanssa. Lightbox näyttää nyt pienen kuvan, jos täysi ei saavu; koskee myös karusellin
ReviewGlass-korttia. Tarkistettu pakottamalla haku epäonnistumaan.

**Tarkistettu paikallisesti:** `node scripts/check-site.mjs --links` vihreä (93 paikallista tiedostoa, ulkoiset
linkit vastaavat, 12 tuotetta faktoja vasten), sivun skriptit jäsentyvät. Erillinen Edge 1920x1080, 1440x900,
1280x720, 820x1180 ja 375x812: viiva täyttyy, solmut syttyvät, kortit nousevat, kaikki viisi kuvaa latautuvat, ei
vaakavieritystä, puhelimella `innerWidth` 375, ei konsolivirheitä. Vähennetty liike (1440 ja 375) ja ilman
JavaScriptiä (1440 ja 375): viiva täynnä, solmut sytytettyinä, kortit suorina, mikään ei ole piilossa. Lightbox
näppäimistöllä ja jokaisen viiden kuvan klikkauksella: oikea täysi tiedosto ja kuvateksti. Näyttämön mittaus
(kierros BC) ajettiin uudelleen: ennallaan.

**Mitattu (Lighthouse 13.7.0 mobiili, main ja rakennettu sivu vuorotellen, kumpikin oman palvelimensa juuresta
samalta levyltä, 24 ajoa kumpaakin):** saavutettavuus, käytännöt ja SEO 100 jokaisessa ajossa. Main: suorituskyky
100 ja LCP 0,88 to 0,97 s kaikissa 24:ssä, ingressi suurin piirros. Rakennettu sivu: sama 22 ajossa (LCP 0,89 to
0,97 s), ja kahdessa ajossa otsikko suurin piirros (LCP 2,10 s, suorituskyky 97 ja 99). Sivu painaa 215 kt (main
212 kt); aikajanan kuvista yksikään ei lataudu ensilatauksessa.

**Kahden hitaan ajon syy luettiin ajoista:** molemmissa ingressi siirtyi 0,0002 syystä `Web font loaded`, ja
fontteja pyydettiin 35 ja 77 ms:n kohdalla (puhtaassa ajossa 15 ms). Fontit saapuivat ensimmäisen piirron jälkeen,
joten otsikko piirrettiin uudelleen omalla kirjasimellaan ja laskettiin myöhään. Tämä on heron tunnettu tapaus
(mainilla 1/6 aiemmin samana päivänä), eikä aikajanalla ole siinä osaa; aiemmin kirjattu syy "selain pudottaa
ruutuja" oli arvaus. Otanta (2/24 vastaan 0/24) ei kerro, osuuko rakennettu sivu siihen useammin, joten asia
laskettiin suoraan selaimen omista LCP-merkinnöistä: 30 latausta kumpaakin vuorotellen, prosessori sellaisenaan ja
nelinkertaisesti hidastettuna, ingressi 30/30 molemmille molemmilla tavoilla.

**Hylätty erä:** ensimmäisessä mittauksessa sivut olivat saman palvelimen alikansioissa, jolloin juuripolut
(fontit, manifest) vastasivat 404 ja molemmat mittasivat LCP 1,95 s ja best practices 96. Luvut eivät olleet
mainin, joten erä hylättiin (LESSONS).

**Ei mitattu:** lasin vierityksen sujuvuus oikealla puhelimella. **Ei katsottu:** Firefox ja Safari.

**Muut tiedostot:** SEED v5.3.0 (v5.2.0 arkistoon; CLAUDE.md ja README osoittavat uuteen), `look-2026-12.md`
(V7's third section, Round BG), LESSONS neljä merkintää (kierroskirjain, alikansiovertailu, arvattu syy, pimeä lightbox),
BUILD_INFO 5.22.0.

**Main yhdistetty haaraan ennen PR:ää:** Petrin sana PR:lle tuli, kun main oli saanut §03:n sanamuodot ja niiden
deploy-kirjauksen (PR #53 ja #54, `83daba6`). Aikajana commitoitiin ja main yhdistettiin haaraan: `index.html`
yhdistyi itsestään ja eroaa mainista vain aikajanan muutoksilla; ristiriidat olivat kolmessa dokumentissa
(tämä tiedosto, `copy-v4-pages.md`, BUILD_INFO), joissa molemmat puolet säilytettiin, ja mainin SEED-rivi §03:n
kopiokohdista siirrettiin v5.3.0:aan. Portti, skriptien jäsennys ja kaappaukset ajettiin yhdistetylle sivulle
uudelleen. Lighthouse-erät ovat sivusta ennen sanamuotojen yhdistämistä (ne muuttivat vain §03:n tekstejä);
esikatselu mitataan ennen mergeä.

**Avoinna:** Petrin sana mergelle; sitä ennen esikatselun mittaus, sen jälkeen livetarkistus,
deploy-kirjaus ja Atlaksen STATUS. Kun aikajana on livenä, V7 on kokonaan tuotannossa: SEED v4.1.0 arkistoon,
README:n Status-osio ajan tasalle ja Atlaksen `sws.site`-päivitys kerralla. Heron fonttikilpa on oma kierroksensa.

## Sessio 14, deploy (6.12.2026): §03:n sanamuodot livenä (PR #53)

**Deploy:** PR #53 squash-mergetty Petrin sanalla ("Mergeä #53") 19:33:38Z (`d0475e2`), Site checks ja Cloudflare
Pages vihreinä. Livenä 19:33:59Z. Ennen mergeä esikatselu `a5b51341.sunrisesoftware-site.pages.dev` verrattiin
haaraan (etusivu erosi vain analytiikkaskriptillä), ja neljä muuttunutta korttia paneeleineen katsottiin siitä
erillisellä Edgellä 1440 ja 375 px:n leveydellä. Käsin esikatselua ei selattu.

**Todennettu livestä:** etusivu eroaa mainista vain analytiikkaskriptillä, `sitemap.xml` on tavulleen mainin ja
neljä alasivua eroavat kahdella rivillä (analytiikka, kuten ennenkin). Kaikki kymmenen uutta sanamuotoa ovat
sivulla, TilastoSillan yksirivinen myös rakenteisessa datassa, ja seitsemän vanhaa on poissa (`eight-plus`,
`four-season`, `No outbound connection`, `August 2026`, `every device`,
`Finnish defence subcontractors first`). Neljä muuttunutta korttia liveosoitteessa erillisellä Edgellä 1440 ja
375 px:n leveydellä: tekstit paikallaan, puhelimella `innerWidth` 375, ei konsolivirheitä. Lighthousea ei ajettu
tekstimuutokselle; viimeisin mittaus on PR #49:n jälkeen.

**Profiili-README:** Salpan rivi on `docs/facts.json`:ssa kortin sanoin (BF.3). README-taulukko kirjoitettiin
siitä uudelleen (`node scripts/readme-facts.mjs`, yksi rivi muuttui) ja pushattiin profiilirepon mainiin Petrin
sanalla (`3fa4eaf`). `check-site --readme` on taas vihreä.

**Atlaksen peili:** `sw-sivusto.STATUS` v56. BUILD_INFO 5.21.5. Sivua ei muutettu tässä PR:ssä.

**Seuraavaksi:** §04:n aikajana kuvineen. Petrin päätettävänä
yhä: vanhojen kuvaosoitteiden purge ja `source-assets/spectralforge.png`. Katsottavaksi: lasin kiiltoviiva
vaalentaa karusellin paneelin otsikkoa ja kappaleen alkua.

## Sessio 14, §03:n sanamuodot (6.12.2026): kierrokset BD, BE ja BF

**Tausta:** karusellin faktaluku (6.12.2026) asetti viiden §03:n kortin sanamuotoja epäilykseen, ja Petri päätti
kierroksella BB.4, että ne päätetään omassa PR:ssään heti karusellin jälkeen, tuote kerrallaan, Salpa ensin.
Petri katsoi sivun ja antoi sanan commitille ja PR:lle.

**Luettu uudelleen ennen ehdotuksia (sessiossa itse, `origin/main` haun jälkeen ja livesivut):** salpa-defence
`b7e507a` ja salpa-demo `5c76a5e`; tilastosilta `61f3ae9` ja se, mitä `tilastosilta.fi` tarjoaa; virustutka
`f0d2dfd` (päätöskirjaukset ja muutosloki); spectralforge `9902ce1` (sovelluksen säätimet); hometeam `1e6e2bb`.
Se, mitä kunkin tuotteen repo sanoo, kerrottiin Petrille laatikoissa eikä sitä ole kirjoitettu tähän julkiseen
repoon.

**Päätetty (yksitoista laatikkoa, kaikki suosituksen mukaan; `docs/design/copy-v4-pages.md` kohta A4 ja kierrosten
kirjaus):**
- **Salpa Defence (BD.1 to BD.4):** yksirivinen `Local AI for companies whose material cannot leave the building.`;
  kappaleen ensimmäinen virke `Meant for smaller companies; a defence subcontractor is the strictest case.`;
  viimeinen virke `Sales demo in production since July 2026. The product's final form is not decided.`; toinen
  fakta `Nothing leaves unchecked`. Tila `venture` säilyy.
- **TilastoSilta (BE.1, BE.2):** lähteiden määrä ilman lukua kolmessa kohdassa
  (`Free visualisation of Finland's official statistics and Eurostat's EU comparisons.`,
  `Semantic search over the official sources, ...`, `Official sources and Eurostat`) ja vientimuodot
  `PNG, CSV and Excel export`. Yksirivinen on sama myös rakenteisessa datassa.
- **Virustutka (BE.3):** `from a backtest over three seasons`.
- **SpectralForge (BE.4):** korjausvaiheiden luku säilyy; kortin oma kuva näyttää neljä vaihetta päällä.
- **HomeTeam (BF.1, BF.2):** `Adults sign in through an email sent to their address; ...` ja fakta
  `Installable on a phone, a tablet or a computer`. Alasivu `/hometeam/` ei kanna kumpaakaan sanamuotoa, joten
  se ei muutu.
- **Salpan rivi profiili-READMEssa (BF.3):** kortin sanat. `docs/facts.json` kantaa uuden tekstin; README
  kirjoitetaan siitä uudelleen ja pushataan Petrin sanalla tämän PR:n mergen jälkeen.

**Rakennettu:** `index.html` (neljän kortin tekstit ja TilastoSillan kuvaus rakenteisessa datassa), `docs/facts.json`
(Salpan README-teksti ja viiden kortin `checked`-merkinnät). Muut §03:n tekstit ovat ennallaan. Sivun päiväys on
jo 6.12.2026.

**Tarkistettu:** `check-site` vihreä. `--readme` näyttää odotetun eron: profiili-READMEn taulukko eroaa
faktatiedostosta Salpan rivillä, kunnes README on kirjoitettu uudelleen.

**Löydetty ja kirjattu (LESSONS 6.12.2026):** faktatiedoston `checked`-merkintä kertoi kolmesta tuotteesta vain,
että osoite vastaa, ei sitä, mitä väitteitä luettiin.

**Avoinna:** esikatselun katsominen ja Petrin sana mergelle; sitten livetarkistus, deploy-kirjaus ja
profiili-READMEn taulukko. BUILD_INFO 5.21.4.

## Sessio 14, deploy (6.12.2026): kierros BC livenä (PR #50)

**Deploy:** Petrin sana ("Mergeä #50") osui ensin ristiriitaan, koska main oli saanut karusellin (PR #49, `0d2db2e`,
18:51:41Z) PR:n ollessa auki. Main yhdistettiin haaraan (`eae85bb`), portti ja mittaukset ajettiin yhdistetylle
sivulle paikallisesti ja esikatselussa, ja PR #50 squash-mergettiin 19:00:24Z (`6c46f8d`), Site checks ja Cloudflare
Pages vihreinä. Livenä 19:01:20Z; noin puoli minuuttia aiemmin tehty haku sai vielä edellisen sivun, ja kolme hakua
sen jälkeen kantoivat muutoksen. Tuotannon build kantaa myös karusellin.

**Todennettu livestä:** etusivu eroaa mainista `6c46f8d` vain analytiikkaskriptillä, `sitemap.xml` on tavulleen
mainin, neljä alasivua eroavat kahdella rivillä kuten ennenkin. Näyttämö liveosoitteessa 1920x1080, 1440x900,
1280x720 ja 1100x700, neljä tuotetta kullakin: alimman sirun ja tuoteviivan väli 31 to 46 px, yksikään siru ei osu
viivaan, tekstiin, toiseen siruun eikä ikkunan reunaan, ei konsolivirheitä. Sarake (375x812, 1366x650 ja
vähennetty liike): 12 sirua rivissä videon alla, ei vaakavieritystä, ja Luviamon kortti alkaa `Ideate, plan,
produce, publish, track: one platform ...`.

**Ei mitattu tässä kirjauksessa:** karuselli (sen oma deploy-kirjaus on PR #51) eikä Lighthouse PR #50:n jälkeen;
muutos on kaksi CSS-arvoa ja yksi virke.

**Tiedossa:** squash-commitin otsikossa lukee "kierros BB", koska GitHub otti sen haaran ensimmäisestä commitista;
kirjaus on BC (LESSONS 6.12.2026). Karusellin deploy-kirjaus (PR #51, `c51fc2d`) mergettiin mainiin tämän
kirjauksen ollessa auki; main yhdistettiin tähän haaraan. BUILD_INFOn `deploy`-lohko kantaa uusimman tuotantoon
menneen PR:n eli #50:n, ja karusellin oma livetarkistus on sen merkinnässä alla ja `next`-listassa.

**Atlas:** `sw-sivusto.STATUS` v55. V54 kirjoitettiin karusellin v53:n päälle niin, että sen sisältö säilyi; v55
korjasi avoimien PR:ien rivin, kun PR #51 oli mergetty. BUILD_INFO 5.21.3. Sivua ei muutettu tässä PR:ssä.

## Sessio 14, kierros BC (6.12.2026): §02:n näyttämön sirut kortin alle ja Luviamon ensimmäinen virke

Näyttämön rakentamisesta jäi Petrille kolme asiaa (`BUILD_INFO.next`): vasen siru oli videon kuvan päällä, ja
faktatarkistus oli nostanut kaksi sanamuotoa. Petri pyysi kierroksen ("Aloita kierros BC") ja päätti kaikki
kolme laatikoilla suosituksen mukaan. Kierros on kirjattu `docs/design/look-2026-12.md`:hen (Round BC). Laatikoissa
kohdat olivat BB.1 to BB.3; karusellin sessio ehti käyttää tunnuksen BB mainissa (PR #49), joten kirjaus on BC.

**BC.1, sirun paikka: C, kaksi alempaa sirua kortin alle.** Vasen siru oli kortin vasemmassa reunassa viidenneksen
korkeudella ja peitti 5200 to 7900 px² kuvasta: Luviamon videon tekstitysrivin alun ja Somnuksen ja Atlaksen
videoiden piirrettyä tekstiä. Kolme vaihtoehtoa kuvattiin rakennetulta sivulta (1440x900, vertailukuva
`docs/mockups/flow-5/rounds/round-BC-chips.jpg`) ja mitattiin jokaisella näyttämökoolla. Valitussa vasen siru
on kortin alareunalla ja kolmas rivin alempana (`left:-14px;bottom:-18px` ja `right:7%;bottom:-60px`), koska
Somnuksen kaksi sirua ovat yhdessä korttia leveämmät. Vaihtoehto B (ylemmäs vasempaan reunaan) olisi vain
siirtänyt peiton kuvan keskelle.

**BC.2, Luviamon ensimmäinen virke: luku pois, verbit jäävät.** Ennen: `Five rooms: ideate, plan, produce,
publish, track. A single platform that learns ...`. Nyt: `Ideate, plan, produce, publish, track: one platform
that learns the brand voice and carries it through the whole lifecycle, publishing to Facebook, Instagram and
newsletters. Built for Nordic small businesses.` (ehdotukseni, valittu). Luettu luviamo.appin englanninkieliseltä
sivulta 6.12.2026: pääotsikko luettelee yhä viisi verbiä, ja ominaisuusosio sanoo `Six modules, one login.`
(Ideate, Plan, Produce, Publish, Messaging, Track). "Rooms" oli tämän sivun oma sana. `copy-v3.md` kohta 2.23.

**BC.3, Somnuksen viimeinen virke: ennallaan.** `In September 2026 its audio research became part of how
MasterForge prepares a track.` on sama virke kuin kortilla pyörivän videon kohtauksessa 7 (AO.2) ja profiilin
README:ssä (GH.19), ja sen perusta (spectralforge-api `tools/v19/README.md`: ääni-instrumentit kopioitiin
Somnuksesta 29.8.2026) on ennallaan.

**Tarkistettu paikallisesti:** `node scripts/check-site.mjs` vihreä (5 sivua, 12 tuotetta faktoja vasten), sivun
skriptit jäsentyvät. Näyttämö mitattu 1920x1080, 1440x900, 1280x720 ja 1100x700, neljä tuotetta kullakin: alimman
sirun ja tuoteviivan väli 31 to 46 px, yksikään siru ei osu viivaan, tekstiin, toiseen siruun eikä ikkunan
reunaan, ei konsolivirheitä. Sama sovelluksen selainpaneelissa 1024x768: väli 66 px, ei osumia. Sarake (375x812, 1366x650 ja vähennetty liike): 12 sirua näkyvissä rivissä videon
alla kuten ennen, ei vaakavieritystä. Ei vielä katsottu Cloudflaren esikatselusta eikä livestä.

**Muut tiedostot:** SEED v5.2.0 kohta 3.7 (sirujen paikat), BUILD_INFO 5.21.1 (`next`: kaksi kohtaa suljettu).
Mockupit `flow-1` to `flow-5` jäävät kierrostensa tallenteiksi vanhalla virkkeellä.

**Main yhdistetty haaraan ennen mergeä:** PR #50 oli auki, kun main sai karusellin (PR #49, `0d2db2e`), ja Petrin
sana mergelle ("Mergeä #50") osui ristiriitaan. Main yhdistettiin haaraan: `index.html` yhdistyi itsestään ja eroaa
mainista vain tämän kierroksen kolmella rivillä; ristiriidat olivat kolmessa dokumentissa (tämä tiedosto,
`look-2026-12.md`, BUILD_INFO), joissa molemmat puolet säilytettiin. Sirujen kuvaus siirtyi SEED v5.2.0:aan, ja
arkistoitu v5.1.0 on kuten mainissa. Yhdistetyllä sivulla portti on vihreä ja näyttämön ja sarakkeen mittaukset
antavat samat luvut kuin ennen yhdistämistä.

## Sessio 14, deploy (6.12.2026): V7:n toinen osa livenä (PR #49)

**Deploy:** PR #49 squash-mergetty Petrin sanalla ("Mergeä #49") 18:51:41Z (`0d2db2e`), Site checks ja Cloudflare
Pages vihreinä. Livenä 18:52:00Z. Ennen mergeä esikatselu `acbf93f4.sunrisesoftware-site.pages.dev` verrattiin
haaraan (etusivu erosi vain analytiikkaskriptillä) ja kuvattiin erillisellä Edgellä 1440x900, 1280x720 ja 375x812,
myös vähennetyllä liikkeellä ja ilman JavaScriptiä: karuselli toimi kuten paikallisesti. Lighthouse esikatselusta
viisi ajoa: suorituskyky ja saavutettavuus 100, LCP 1,10 to 1,16 s, CLS 0. Esikatselun parhaat käytännöt 96 ja SEO
69 ovat esikatseluosoitteen omia: analytiikkaskriptin lähetys estyy siltä ja Cloudflare merkitsee esikatselut
`noindex`. Käsin esikatselua ei selattu eikä oikealla puhelimella kokeiltu.

**Todennettu livestä:** etusivu eroaa mainista vain analytiikkaskriptillä, `sitemap.xml` on tavulleen mainin, neljä
alasivua eroavat kahdella rivillä (analytiikka, kuten ennenkin), neljä videota vastaavat 206, uudet kuvat 200.
Erillinen Edge liveosoitteessa: napit, nuolinäppäimet, nimilista, raahaus, sivukortin klikkaus, pyyhkäisy, lightbox
kuvatekstillä ja Escape, ReviewGlassin täysikokoinen kuva, Salpan merkki ja leima; kaappaukset 1440x900, 1280x720,
375x812, vähennetyllä liikkeellä ja ilman JavaScriptiä; mikään ei piilossa, puhelimella `innerWidth` 375, heron
muotokuva näkyvissä jokaisessa tilassa, ei konsolivirheitä.

**Mitattu livestä (Lighthouse 13.7.0 mobiili, viisi ajoa):** 100/100/100/100 jokaisessa, FCP ja LCP 1,11 to 1,20 s,
suurin piirros ingressi jokaisessa, CLS 0, sivun paino 223 kt.

**Vanhat kuvaosoitteet:** julkaisun omassa osoitteessa kaikki kuusi poistettua tiedostoa antavat 404. Livedomainilla
kolme vastaa yhä Cloudflaren reunavälimuistista (`cf-cache-status: HIT`, enintään seitsemän päivää):
`images/product-spectralforge.webp`, `images/shot-ultragravel.webp` ja `images/shot-ultragravel-preview.webp`.
Purge URL:lla hallintapaneelista poistaa ne heti; se on Petrin toimi.

**Atlaksen peili:** `sw-sivusto.STATUS` v53. Moduulin `sws.site` ja järjestelmäkuvauksen päivitys lähetetään
kerran, kun V7:n kaikki osat ovat livenä. BUILD_INFO 5.21.2. Sivua ei muutettu tässä PR:ssä. Ennen mergeä tähän
PR:ään yhdistettiin main, joka oli saanut kierroksen BC (PR #50); molempien merkinnät säilyvät.

**Seuraavaksi:** sanamuoto-PR (kierros BB.4, Salpa ensin), sitten §04:n aikajana kuvineen. Petrin päätettävänä:
vanhojen kuvaosoitteiden purge ja `source-assets/spectralforge.png`.

## Sessio 14, V7:n toinen osa (6.12.2026): §03:n karuselli

**Toimeksianto:** V7:n toinen osa rakennettiin omassa sessiossaan haaraan `claude/v7-carousel` (mainista
`ff4f214`). Petri katsoi sivun ja antoi sanan commitille ja PR:lle. Ennen commitia haara sovitettiin mainin
`f7b66f2` päälle: main oli saanut session aikana heron muutoksen ja sen deploy-kirjauksen (PR #47 ja #48, kierros
BA.1).

**Rakennettu `index.html`:ään (adr.sws.026, SEED 3.7):** §03 on kahdeksan lasikortin karuselli. Rivi vierittyy
selaimen omalla vierityksellä ja snapilla, keskimmäinen kortti on lukijaa päin ja muut kääntyvät pois. Rivin alla
on kaksi nappia ja kahdeksan nimen lista, ja niiden alla yksi lasipaneeli keskimmäisen kortin kappaleelle,
faktoille ja linkeille. Osio sai lukunumeron 03 ja kaksi valokappaletta. Jokainen §03:n teksti on ennallaan:
skripti siirsi nimet, tilat, yksiriviset, kappaleet, faktat ja linkit laatikoista kortteihin ja varmisti, ettei
yhtään jäänyt pois. Ainoa pois jäänyt teksti on Salpan esikatselun kuvateksti (`salpa defence · access denied`),
koska Salpan kuva ei aukea. Laatikoiden ja esikatselun tyylit ja skripti on poistettu, samoin kaikki
canvas-piirrokset ja niitä piirtänyt jatkuva ruutuluuppi (Salpan kortti näyttää merkin ja leiman). Sivun
vieritysluuppiin ei tullut toista luuppia: karuselli päivittyy oman rivinsä vierityksestä ja asettelun
yhteydessä. §04 on ennallaan.

**Tarkistimet:** `scripts/facts.mjs` lukee §03:n tuotteet korteista (nimi h3:sta, vuosi ja tila mono-riviltä;
`docs/facts.json`:ssa paikka `card`). Sen itsetesti sai korttitapaukset ja tapauksen, joka todistaa, ettei vanhoja
laatikoita enää lueta tuotteiksi. `check-site` seuraa `data-full`-viittausta (lightboxin täysikokoinen kuva), ja
viittausten itsetestissä on sille oma rivi.

**Tuotefaktat luettu uudelleen (apuagentti, vain luku; päälöydökset luettu sessiossa uudelleen samoista
tiedostoista):** kymmenen repoa `origin/main` haun jälkeen ja livesivut. Hashit ja luetut tiedostot ovat
`docs/facts.json`:ssa. Ultra Gravel, SF3D AI Lab ja ReviewGlass pitävät kokonaan. Viiden kortin sanamuotoja jäi
epäilykseen (Salpa Defence, TilastoSilta, Virustutka, SpectralForge, HomeTeam; lista `BUILD_INFO.next`:ssä ja
`docs/design/look-2026-12.md`:ssä). Yhtään ei muutettu. Se, mitä kunkin tuotteen repo sanoo tilalla, on session
muistiossa Petrille eikä tässä julkisessa repossa.

**Kierros BB (Petri, kaikki suosituksen mukaan):** BB.1 Ultra Gravelin kuvasta rajattiin otsikkorivi pois, koska
lightbox teki sen build-merkkijonon luettavaksi. BB.2 SpectralForgen kuvasta rajattiin yläpalkki pois, koska siinä
näkyi kirjautuneen tilin osoite. Uudet tiedostot saivat uudet nimet (`docs/mockups/carousel-pictures.py`), vanhat
ja käyttämättömäksi jäänyt esikatselurajaus on poistettu, ja kolmen mockupin kuvapolut osoittavat uusiin. BB.3
hero leikkaa muotokuvan hehkun (`overflow-x: clip`): puhelimella sivu oli 380 px leveä 375 px:n ruudulla, mainilla
V6:sta asti. BB.4 epäilyksessä olevat sanamuodot päätetään omassa PR:ssään heti tämän jälkeen.

**Tarkistettu:** `check-site --links --readme` vihreä (12 tuotetta, profiili-README täsmää). Erillinen Edge
1440x900: napit, nuolinäppäimet, nimilista, raahaus, sivukortin klikkaus, lightbox kuvatekstillä ja Escape,
ReviewGlassin täysikokoinen kuva, Salpan merkki ja leima. 375x812 kosketuksella: pyyhkäisy kortti kerrallaan,
pystypyyhkäisy vierittää sivua, napautus avaa kuvan. Kaappaukset 1440x900, 1280x720, 375x812, vähennetyllä
liikkeellä ja ilman JavaScriptiä: mikään ei piilossa, ei vaakavieritystä, puhelimella `innerWidth` 375, ei
konsolivirheitä.

**Mitattu (Lighthouse 13.7.0 mobiili, rakennettu sivu ja main samasta kansiosta samalla pakkaavalla palvelimella,
kuusi ajoa kumpaakin vuorotellen, sovitettu sivu mainia `f7b66f2` vasten):** saavutettavuus, parhaat käytännöt ja
SEO 100 ja CLS 0 jokaisessa ajossa kummallakin; suorituskyky 99 tai 100 (main 98 to 100); FCP ja LCP 0,89 to
1,01 s ja suurin piirros ingressi jokaisessa ajossa (main 0,89 to 1,02 s, ja yhdessä ajossa 2,1 s heron otsikko
suurimpana piirroksena, tunnettu ilmiö); sivun paino 209 kt (main 210 kt). Kolme aiempaa erää samana päivänä
vanhaa mainia vasten antoi saman kuvan: sivu ennen kierrosta BB seitsemällä ajolla (heron leikkaus yksinään
samoin), sen jälkeen kuudella (yhdessä suorituskyky 99) ja lightboxin kuvatekstin kanssa kuudella. Kaksi
ensimmäistä erää hylättiin: rakennettu sivu tarjoiltiin työpuusta eri levyltä kuin main, ja sen palvelin vastasi
välillä hitaasti (LESSONS). Vierityksen sujuvuutta
oikealla puhelimella ei ole mitattu, eikä Firefoxia ja Safaria katsottu.

**Rakentaessa tarkentui (SEED v5.2.0, kohta 0; v5.1.0 arkistoon):** nimilista on yhdellä rivillä 1024 px:stä;
ilman JavaScriptiä napit, nimet ja paneeli eivät näy ja rivi alkaa sivun vasemmasta reunasta; lightbox avaa
täysikokoisen kuvan, ja sen kuvateksti on koko ruudun levyinen ja keskitetty (pitkä kuvateksti rivittyi puhelimella
puoleen leveyteen); kuvat haetaan ennakkoon vasta kun lukija kääntää riviä; rivi ei snappaa matkalla korttiin.

**Löydetty ja kirjattu (LESSONS 6.12.2026, neljä merkintää):** mittauksen vertailtavat sivut tarjoiltiin eri
levyiltä; puhelimen 380 px hyväksyttiin vertailulukuna kysymättä syytä; lightbox teki vanhojen kuvien pikkutekstin
luettavaksi; main haettiin vain session alussa, joten kierros kysyttiin Petriltä kirjaimella BA, jonka main oli
jo saanut (kirjauksissa kierros on BB), ja ensimmäinen mittaus tehtiin vanhaa mainia vasten. Mittaus ja
tarkistukset tehtiin uudelleen sovitetulle sivulle uutta mainia vasten; yllä olevat luvut ovat siitä.

**Avoinna:** Petrin sana commitille, PR:lle ja mergelle; sen jälkeen esikatselu, livetarkistus, deploy-kirjaus ja
Atlaksen STATUS. Sanamuoto-PR heti perään (BB.4). Petrin päätettävänä erikseen: `source-assets/spectralforge.png`
ja vanhojen kuvaosoitteiden reunavälimuisti. Sitten §04:n aikajana. BUILD_INFO 5.21.0.

## Sessio 14, deploy (6.12.2026): heron muutos livenä (PR #47)

**Deploy:** PR #47 squash-mergetty Petrin sanalla ("Mergeä #47") 18:08:04Z (`2ceed72`), Site checks ja Cloudflare
Pages vihreinä. Livenä 18:08:21Z. Sekuntia myöhemmin tehty haku sai vielä edellisen sivun toiselta
reunapalvelimelta; muutaman minuutin päästä kolme hakua kolmesta kantoi muutoksen.

**Todennettu livestä:** etusivu eroaa mainista vain analytiikkaskriptillä, `sitemap.xml` on tavulleen mainin, neljä
alasivua eroavat kahdella rivillä kuten ennenkin. Pakotettu koe liveosoitteessa
(`docs/mockups/hero-lcp/lcp-forced.py`, kahdeksan latausta kutakin): kuva heti: ingressi seitsemän kertaa ja otsikko
kerran; kuva 0,6 s ja 1,5 s myöhässä: ingressi 8/8 kummassakin. Muotokuva ei ollut suurin piirros yhdessäkään 24
latauksesta ja päätyi näkyväksi jokaisessa. Heron seitsemän tilannetta toimivat livessä, ja näyttämö videoineen
toimii kaikilla koilla kuten ennen muutosta.

**Mitattu livestä (Lighthouse 13.7.0 mobiili, kuusi ajoa):** 100/100/100/100, FCP ja LCP 1,06 to 1,16 s, CLS 0
kaikissa kuudessa.

**Tiedossa ja jätetty ennalleen:** otsikko voi olla suurin piirros, jos selain pudottaa ruutuja sanojen noustessa
(kerran 24 pakotetusta latauksesta livessä, noin 0,6 s:ssa; ei kertaakaan päivän 75 Lighthouse-ajossa
Cloudflaressa). Kierroksen vaihtoehto F sulkisi sen sanojen nousun hinnalla; Petrin ratkaistava, jos se näkyy
mittauksessa.

**Atlas:** `sw-sivusto.STATUS` v52. BUILD_INFO 5.20.3. Sivua ei muutettu tässä PR:ssä. Karusellisessiolle
(oma haaransa) on kerrottu, että main siirtyi ja että se yhdistää mainin ennen omaa PR:äänsä.

## Sessio 14, heron suurin piirros (6.12.2026): kierros BA.1, muotokuvan häivytys odottaa kuvaa

**Petri:** "Näytä vaihtoehdot". V7:n mittauksessa löytynyt heron satunnainen hidas LCP (99 pistettä, 1,7 to 2,2 s)
vietiin päätettäväksi. Tätä kirjoitettaessa muutos on haarassa `claude/hero-lcp` commitoimatta.

**Syy:** ingressi näkyy ensimmäisestä piirrosta ja lasketaan siinä. Otsikko ja muotokuva ovat läpinäkyviä, kunnes
skripti aloittaa häivytyksen, eikä selain laske elementtiä, jonka ensimmäinen piirto on läpinäkyvä. Kun kuva saapuu
vasta häivytyksen alettua, sen ensimmäinen piirto näkyy ja se lasketaan suurimmaksi piirrokseksi, myöhään.

**Viisi vaihtoehtoa mitattu ennen kysymistä** (`docs/mockups/hero-lcp/build.mjs`, Lighthouse 13.7.0 mobiili,
paikallinen palvelin, viisi ajoa kutakin vuorotellen): A sivu sellaisenaan: LCP 0,93 to 1,07 s neljässä, 1,73 s
yhdessä. B otsikko ja muotokuva ilman häivytystä ja C muotokuva ilman häivytystä: 1,73 s kaikissa viidessä, koska
muotokuva on silloin aina suurin piirros. E muotokuvan häivytys odottaa kuvaa: 0,89 to 0,97 s kaikissa viidessä.
F otsikko ilman häivytystä: 0,88 to 1,02 s kaikissa viidessä, mutta ei koske muotokuvaa. Häivytyksen poisto olisi
siis tehnyt jokaisesta ajosta hitaan.

**Kierros BA.1 (Petri, suosituksen mukaan):** muotokuvan häivytys odottaa kuvaa. Rakennettu `index.html`:ään:
kuvio ei ole enää skriptin yleisissä paljastuksissa (`data-reveal-img`), ja häivytys alkaa kaksi ruutua kuvan
saapumisen jälkeen, heti jos kuva epäonnistuu, eikä lainkaan ilman liikettä. Otsikon sanojen nousu on ennallaan:
sen myöhäinen piirto nähtiin vain paikallisella palvelimella, ei kertaakaan Cloudflaren 33 ajossa.

**Tarkistettu:** `check-site` vihreä, skripti jäsentyy. Muotokuva päätyy täysin näkyväksi liikkeellä (412 ja 1440
px), vähennetyllä liikkeellä, staattisessa kaappauksessa, kuvan saapuessa 1,5 s myöhässä, kuvan epäonnistuessa ja
ilman JavaScriptiä. Lighthouse paikallisesti, nykyinen ja rakennettu vuorotellen, kuusi ajoa kumpaakin:
100/100/100/100 ja ingressi suurimpana piirroksena kaikissa kahdessatoista (hidasta ajoa ei sattunut tähän erään
kummallekaan). Varsinainen todiste on PR:n esikatselu Cloudflaressa, joka mitataan ennen mergeä.

**Esikatselussa (PR #47):** otanta ei erottanut sivuja: nykyinen julkaisu ja esikatselu vuorotellen, 14 ajoa
kumpaakin, olivat kaikki puhtaita (LCP 1,06 to 1,19 s, ingressi, 100, CLS 0). Siksi kilpailu pakotettiin: muotokuvan
kuvaa viivästettiin ja selaimen omat `largest-contentful-paint`-merkinnät luettiin. Nykyinen julkaisu laskee
muotokuvan aina, kun kuva on myöhässä (0,74 s ja 1,66 s viiveillä 0,6 s ja 1,5 s): syy on näytetty, ei päätelty.
Ensimmäinen rakennus sulki sen mutta avasi pienemmän aukon: jo saapunut mutta purkamaton kuva piirtyi ensimmäisen
kerran häivytyksen alettua (muotokuva kahdessa latauksessa kolmesta, kun kuva tuli heti). **Tarkennus:** häivytys
odottaa kuvan purkua (`img.decode()`), ja läpinäkyvä kuvio on omalla tasollaan (`will-change: opacity`).
Tarkennettuna ingressi oli paikallisesti suurin piirros 18 latauksessa 18:sta, mutta Cloudflaressa heti saapunut
kuva laskettiin yhä kahdesti kuudesta: häivytys ehti alkaa ennen sivun ensimmäistä näytettyä ruutua. **Kolmas
rakennus:** häivytys alkaa, kun kuva on purettu ja selain on raportoinut ensimmäisen piirron
(`first-contentful-paint`), kaksi ruutua myöhemmin, ja siinä on sama 0,15 s viive kuin ennen muutosta. Cloudflaressa
ingressi 24 latauksessa 24:stä (kuva heti, 0,6 s ja 1,5 s myöhässä), paikallisesti 24/24, ja muotokuva päätyi
näkyväksi jokaisessa; nykyinen julkaisu laski samassa kokeessa myöhäisen muotokuvan 8/8. Yli viiden sekunnin
merkintää (kone jumissa, kun karusellisessio mittasi samaan aikaan) ei lasketa tulokseksi.

**Mitä muutos ei tee:** se ei tuo muotokuvaa ihmiselle aiemmin. Se poistaa mittauksesta sattuman. SEED v5.1.0
kohdat 3.3 ja 5.5. BUILD_INFO 5.20.0.

## Sessio 14, deploy (6.12.2026): V7:n ensimmäinen osa livenä (PR #45)

**Deploy:** PR #45 squash-mergetty Petrin sanalla ("Mergeä #45") 16:40:57Z (`037a3d3`), Site checks ja Cloudflare
Pages vihreinä. Livenä 16:41:59Z. Ennen mergeä esikatselu `18bbc0f0.sunrisesoftware-site.pages.dev` verrattiin
haaraan (etusivu erosi vain analytiikkaskriptillä) ja kuvattiin erillisellä Edgellä kaikilla kuudella koolla:
näyttämö, laattapino ja videot toimivat kuten paikallisesti. Käsin sitä ei selattu eikä oikealla puhelimella kokeiltu.

**Todennettu livestä:** etusivu eroaa mainista vain analytiikkaskriptillä, `sitemap.xml` on tavulleen mainin, neljä
alasivua eroavat kahdella rivillä (analytiikka, kuten ennenkin), neljä videota vastaavat 206. Erillinen Edge
liveosoitteessa: näyttämö 1440, 1280 ja 1100 px:n leveydellä ja jokainen video käynnissä, kun sen laatta on edessä;
laattapino 375 px:n leveydellä, matalassa ikkunassa ja vähennetyllä liikkeellä; mikään ei piilossa, ei
konsolivirheitä.

**Mitattu livestä (Lighthouse 13.7.0 mobiili, viisi ajoa):** neljässä 100/100/100/100, FCP ja LCP 1,10 to 1,16 s,
CLS 0, kuten 17.11. Yhdessä suorituskyky 99 ja LCP 2,13 s, koska suurin piirros oli muotokuva. Vertailu: vanha ja
uusi julkaisu vuorotellen omista Cloudflare-osoitteistaan, 14 ajoa kumpaakin: muotokuva oli suurin piirros vanhalla
kerran ja uudella kahdesti, muuten LCP noin 1,1 s. Ilmiö on siis V6:n heron oma (muotokuva ja otsikko häivytetään
sisään ensimmäisen piirron jälkeen). Otos ei näytä, että näyttämö olisi lisännyt sitä, eikä riitä sulkemaan pientä
eroa pois. Ehdotus Petrille `next`-listassa.

**Atlaksen peili:** `sw-sivusto.STATUS` v51. Moduulin `sws.site` ja järjestelmäkuvauksen päivitys lähetetään kerran,
kun V7:n kaikki osat ovat livenä. BUILD_INFO 5.19.1. Sivua ei muutettu tässä PR:ssä.

**Seuraavaksi:** §03:n karuselli (sitä ennen §03:n kahdeksan tuotteen faktat luetaan uudelleen), sitten §04:n
aikajana kuvineen. Petrin katsottavana: heron LCP-ehdotus, sirun paikka Luviamon videon tekstin päällä, ja kaksi
§02:n sanamuotoa (Luviamon "Five rooms", Somnuksen äänitutkimuslause).

## Sessio 14, V7:n ensimmäinen osa (6.12.2026): §02:n näyttämö, lasi ja aurinkokisko

**Petri:** "Tee tämä tehtävä tässä". V7:n ensimmäinen osa rakennettiin samassa sessiossa haaraan `claude/v7-stage`
(mainista `8dbf29e`). Tätä kirjoitettaessa mitään ei ole commitoitu: Petri katsoo sivun ensin.

**Rakennettu `index.html`:ään (adr.sws.026, SEED 3.7):** lasipinta ja valokappaleet, §02:n lukunumero, oikean reunan
aurinkokisko ja §02 kiinnittyvänä näyttämönä: neljä tuotetta vuorottelevat lasikorttipinona, spec-rivi on kolmena
lasisiruna, alla eteneminen nimillä. Jokainen §02:n teksti on ennallaan (rakennusskripti varmisti, että vanhan osion
kappaleet, nimet ja linkit ovat uudessa). §03 ja §04 ovat ennallaan. Vanhat laatta- ja kehystyylit, laattojen
vieritysparallaksi ja vanha videokäsittelijä poistettu; näyttämön koodi on sivun omassa vieritysluupissa.
Artikkelin luokka on yhä `plate`, joten faktatarkistin lukee sivun muuttamatta.

**Tuotefaktat luettu uudelleen (apuagentti, vain luku):** MasterForge `3a42f1b`, Luviamo `0a218e17`, somnus
`6353046`, atlas `4182d2f`, kaikki `origin/main` 6.12.2026, sekä masterforge.app, luviamo.app, sf3d.fi ja
connect.sunrisesoftware.app (200). Kaikki §02:n väitteet pitävät; luettu on kirjattu `docs/facts.json`:iin.
Kaksi sanamuotoa nousi Petrin katsottavaksi eikä niitä muutettu: Luviamon "Five rooms" (sen oma sivu nimeää
15.10.2026 alkaen kuusi moduulia) ja Somnuksen äänitutkimuslause (perustuu 15.11. lukuun).

**Tarkistettu:** `check-site --links` vihreä. Kaikki neljä videota toistuvat vuorollaan näyttämöllä sekä sovelluksen
selaimessa (paneeli näkyvissä) että erillisessä Edgessä; klikkaus antaa äänen, toinen mykistää. Kaappaukset
1440x900, 1280x720 ja 1100x700 (näyttämö), 1366x650 ja 375x812 (laattapino) sekä vähennetyllä liikkeellä (mikään ei
piilossa, mikään ei liiku). Puhelimella ei vaakavieritystä.

**Mitattu (Lighthouse 13.7.0 mobiili, pakkaava paikallinen palvelin, uusi sivu ja main vuorotellen):**
saavutettavuus, parhaat käytännöt ja SEO 100 ja CLS 0 jokaisessa ajossa kummallakin; suorituskyky 99 tai 100
kummallakin; FCP 0,94 to 0,99 s (main 0,91 to 0,98 s); sivun paino 213 kt (main 208 kt). LCP on useimmissa ajoissa
ingressi noin 0,95 s:ssa ja osassa heron otsikko 2,1 s:ssa: uudella sivulla kolmessa ajossa kahdestatoista,
mainilla kahdessa yhdeksästä. Se on V6:n oma ilmiö (otsikon sanat nousevat ensimmäisen piirron jälkeen), ei
näyttämön. Ensimmäiset kolme ajoa kummallakin olivat puhtaita, ja ilmiö näkyi vasta lisäajoissa. Vierityksen
sujuvuutta oikealla puhelimella ei ole mitattu.

**Rakentaessa tarkentui (SEED v5.1.0, kohta 0; v5.0.0 arkistoon):** näyttämö otetaan käyttöön vain, kun pisin
tuote mahtuu sille (1280x720:ssä Atlaksen toinen nappi osui etenemisriviin); laattojen videot eivät enää liiku
vierityksen mukana; valokappaleet rajataan vaakasuunnassa; siru sumentaa taustaansa vain näyttämöllä; kisko nimeää
luvun vasta 1500 px:stä; lukuvalo seuraa edessä olevaa tuotetta.

**Löydetty ja korjattu matkalla (LESSONS 6.12.2026, kolme merkintää):** valokappaleet levensivät sivun puhelimella
647 px:iin, ja sama luku oli jo mockupin tarkistuksessa luettu ohi; mockupissa nähty "vain yksi video toistuu"
johtui piilossa olleesta selainpaneelista, ei sivusta; komentorivin backtick kirjoitti sivun skriptiin rikkinäisen
rivin, jonka jäsennystarkistus pysäytti heti. Lisäksi sivun oma versiovahti pysäytti kommenttini "v5.0.0", ja
selainpaneelin koon vaihtuminen ilman resize-tapahtumaa jätti näyttämön väärään tilaan: vieritysluuppi tarkistaa nyt
ruudun koon ja asettelee näyttämön uudelleen, jos se on muuttunut.
Mockupin kokoaja lukee nyt etusivun sellaisena kuin se oli ennen V7:ää (`8dbf29e`).

**Avoinna:** Petri katsoo sivun, sitten commit ja PR hänen sanallaan, esikatselu ja merge. Heron otsikon LCP-ilmiö
on ehdotuksena `next`-listassa. Seuraavat osat: §03:n karuselli, sitten §04:n aikajana kuvineen. BUILD_INFO 5.19.0.

## Sessio 14, deploy (6.12.2026): PR #43 livenä, Atlaksen peili

**Deploy:** PR #43 squash-mergetty Petrin sanalla ("Mergeä #43") 14:38:51Z (`7cfbcb8`), Site checks ja Cloudflare
Pages vihreinä. Livenä 14:40:09Z. Ennen mergeä esikatselu `328165ee.sunrisesoftware-site.pages.dev` verrattiin haaran
tiedostoihin (etusivu erosi vain analytiikkaskriptillä, sitemap sama); selaimessa sitä ei katsottu työpöytä- ja
puhelinleveydellä, merkintä katsottiin paikallisesti 1024 ja 375 px:n leveydellä.

**Todennettu livestä:** etusivu eroaa mainista vain Cloudflaren analytiikkaskriptillä ja kantaa korjatun virkkeen
("Synthetic data only. The code is public, and so is the demo."), pillerin demoon ja päiväyksen Revised 6 Dec 2026.
`sitemap.xml` ja kaksi mockupin kuvaa ovat tavulleen mainin, neljä alasivua eroavat kahdella rivillä (analytiikka,
kuten ennenkin), demon osoite vastaa 200. Lighthousea ei ajettu yhden virkkeen muutokselle.

**Atlaksen peili:** `sw-sivusto.STATUS` v50. Lähetetty create adr.sws.026 (`prop_f3533b7d515446b5`, pending).
Luettu samalla: malli kantaa V6:n kuvauksen, neljä moduulia ja stackin self-hosted-fonts, ja adr.sws.025:n create
sekä 18.11. päivitykset (012, 001) ovat tilassa promoted (22.11.2026). `next`-listan vanhentuneet Atlas-rivit
päivitetty sen mukaan. BUILD_INFO 5.18.2. Sivua ei muutettu tässä PR:ssä.

**Seuraavaksi:** Petri hyväksyy adr.sws.026:n katselimessa. V7 rakennetaan Petrin kanssa osio kerrallaan, kukin
mitattuna ennen mergeä: lasi, aurinkokisko ja §02:n näyttämö ensin.

## Sessio 14 (6.12.2026): sivu tarinaksi, Flow 5 ja kierros AY

**Petrin toimeksianto:** tuotteiden esittely on "hieman vanhanaikainen". Lasimorfismia, leijuvia kortteja ja
korttikaruselli, lisää futuristista liikettä, sivu joka elää selatessa ja vie itsensä läpi "kuin hyvä tarina
kuvituksineen". Hackathon-tulokset ja AMD ACT III -osallistumistodistus recent-osaan; kuvat ja materiaali
pyynnöstä.

**Tarkistettu:** Since AI 2026 (kolmas viidestätoista) ja AMD ACT III (As Prescribed) ovat sivulla 12.11.2026
alkaen (`index.html`, main `eb220f0`). CASSINI-hackathonia (GridGuard, Espoo 27. to 29.11.2026) ei ole sivulla
eikä repossa. Sen tulokselle (Fingridin haasteen voitto, toinen sija kokonaiskilpailussa, Petrin sana) ei
löytynyt luettavaa lähdettä: Atlaksen `cassini-2026` STATUS v19 päättyy lauantai-iltaan 28.11. ennen pitchejä.
`gridguard.sunrisesoftware.app` vastaa (302 omaan esittelykierrokseensa). Since AI -todistus on PDF:nä
`hackathons`-kansiossa repon ulkopuolella.

**Mockup Flow 5:** `docs/mockups/flow-5.html`, jonka `docs/mockups/flow-5/build.mjs` kokoaa livesivun
`index.html`:stä vaihtamalla osiot §02 to §04 mockupin omiin (`sections.html`, `style.css`, `script.js`); tekstit
ovat sivun omat. Lasikortit valokappaleiden päällä, §02 kiinnittyvänä näyttämönä, §03 karusellina yhdellä
tietopaneelilla, §04 aikajanana kuvapaikoin, oikeassa reunassa aurinkokisko ja osioiden takana lukunumerot.
Katsottu selainpaneelissa 1440 ja 375 px:n leveydellä; puhelimella aikajanan kortti ylitti ruudun ja korjattiin.
Näyttämöllä vain MasterForgen video nähtiin käynnissä, muut eivät olleet latautuneet kolmessa sekunnissa:
tarkistetaan rakennetulta sivulta.

**Kierros AY (Petri, kaikki suosituksen mukaan, `docs/design/look-2026-12.md`):** AY.1 §02 on näyttämö
(puhelimella, matalassa ikkunassa ja vähennetyllä liikkeellä lasilaattojen pino); AY.2 §03 on karuselli ja yksi
tietopaneeli; AY.3 §04 on aikajana, jonka merkinnässä on kuva (todistus, diplomi tai kaappaus); AY.4 liike on
täysi sillä ehdolla, että etusivu pitää 17.11. mitatut lukunsa (100/100/100/100, LCP 1,1 s, CLS 0).

**Kirjattu:** adr.sws.026 (accepted, ei rakennettu); `docs/SEED-v5.0.0.md` V7:n speciksi (osiot 0, 2, 3.7, 4,
5.5, 5.6, 7 ja 8), v4.1.0 kuvaa tuotantoa kunnes V7 on livenä; `docs/SEED-v3.0.0.md` arkistoon, koska V6 on
ollut livenä 13.11.2026 alkaen; CLAUDE.md ja README osoittavat uuteen SEEDiin. BUILD_INFO 5.18.0. Sivua ei
muutettu, check-site vihreä.

**Myöhemmin samana päivänä, lähde ja kuvat:** Petri antoi tuloksen osoitteen, Since AI -todistuksen (PDF),
kuvakaappauksen AMD ACT III -todistuksen sivusta (ainoa kappale: lablabin latauslinkki ei enää toimi) ja tiimikuvan
CASSINI-hackathonista, sekä luvan etsiä lisää kansioista. Luvat ovat kunnossa; todistuksista poistetaan se, mikä ei
kuulu verkkosivulle, ja pienkuvat riittävät.

- **Luettu `cassini.eu/hackathons/Finland`:** "2nd place: Team GridGuard", voittajat julkistettu sunnuntaina 29.11.
  Fingridin haasteen ensimmäistä sijaa sivu ei kerro, eikä Atlaksen `cassini-2026` (säie päättyy 29.11. klo 13.44Z
  ennen pitchejä): se on Petrin sana, ja kierros AZ kysyy, kantaako sivu sen.
- **Kuvat** (`docs/mockups/flow-5/pictures.py`, tulokset `docs/mockups/flow-5/media/`, lähteet repon ulkopuolella):
  tiimikuva rajattuna neljään (sivullinen jää rajauksen ulkopuolelle), GridGuardin julkisen demon ruutu rajattuna
  otsakkeen alta (otsakkeen pienessä tekstissä on koontinumeroita), Since AI -todistus ilman numeroa ja
  allekirjoituslohkoja, AMD ACT III -todistus rajattuna todistuksen kasvoihin (tilinimi, tunniste ja allekirjoitus
  jäävät ulkopuolelle, mitään ei maalattu), ja `AMD act3/video/final`-kansiosta löytynyt As Prescribedin demovideon
  otsikkoruutu. Mockupissa kuvat ovat pieniä kallistettuja kortteja, jotka aukeavat isoina; katsottu 1440 ja 375 px.
- **Löytö: livesivu on väärässä As Prescribedista.** Sivu sanoo "it was never opened to the public". As
  Prescribedin oma BUILD_INFO (16.10.2026) kirjaa julkisen repon ja demon `asprescribed.sunrisesoftware.app`, ja
  molemmat vastaavat 6.12.2026. Väite luettiin 11.11. Atlaksen kuvauksesta. Korjausehdotus copy-v4-pages 4.20 ja
  4.21, omana PR:nään Petrin kanssa. LESSONS 6.12.2026.
- **Kierros AZ valmisteltu, ei kysytty** (copy-v4-pages 4.12 to 4.22): CASSINI-merkinnän otsikko ja teksti, kolmen
  merkinnän kuvat, As Prescribedin korjaus.

**Kierros AZ (Petri, kaikki suosituksen mukaan; copy-v4-pages, Round AZ):** AZ.1 otsikko `GridGuard, second place
at the CASSINI Hackathon in Finland`; AZ.2 teksti Fingrid-lauseen ja kolmen tiimiläisen nimen kanssa (Fingrid-lauseen
lähde on Petrin sana); AZ.3 kaikki viisi kuvaa; AZ.4 As Prescribedin lause korjataan nyt ja pilleri vie demoon.
AZ.1 to AZ.3 tulevat sivulle V7:n aikajanan mukana; mockup näyttää ne päätettyinä.

**Sivun muutos (AZ.4), tässä haarassa, ei commitoitu eikä livenä:** §04:n As Prescribed -merkinnän viimeinen virke
on nyt `Synthetic data only. The code is public, and so is the demo.` ja sen alla pilleri `Try the demo ↗`
osoitteeseen `asprescribed.sunrisesoftware.app`. Revisio 6 Dec 2026 (alatunniste, sitemapin etusivu,
`BUILD_INFO.updated`). Tarkistettu: `check-site --links` vihreä (uusi osoite vastaa 200), merkintä katsottu
paikallisesti 1024 ja 375 px:n leveydellä. Uuden estosäännön mukaan merkinnän muut väitteet luettiin samalla
As Prescribedin README:stä: terveysraita, 14. to 18.10.2026, kolme tarkistusta, ristiriita pysäyttää ohjelman ja
synteettinen data pitävät. BUILD_INFO 5.18.1.

**Avoinna:** PR ja merge Petrin sanalla, esikatselu työpöytä- ja puhelinleveydellä ennen mergeä ja livetarkistus sen
jälkeen. Sitten V7:n rakentaminen osio kerrallaan, kukin mitattuna ennen mergeä. Atlaksen peili (STATUS, ehdotus
adr.sws.026:sta) on tekemättä.

## Sessio 13, päätös (18.11.2026): sulkutoimet

**Session 13 kokonaisuus** (päätökset Petrin kanssa päätöslaatikoilla, kierrokset AS to AX): livenä tässä repossa
PR:t #32 (Atlas- ja Somnus-videoiden tekstitys), #34 (vuodet 2026 →), #36 (livetarkistusten löydökset, adr.sws.024 ja
025), #39 (julisteet laatan lähellä, Monon esilataus pois) ja #40 (muotokuvan kehys), kirjauksineen #33, #35, #37, #38
ja #41; labrassa #52 ja #53 (Somnus B1 ja sen labramuistiinpano, sf3d.fi). Etusivu mittasi livestä viidesti
100/100/100/100, LCP 1,1 s, CLS 0 (15.11.: 82/94, LCP 4,0 s). Kolme LESSONS-merkintää.

**Sulkutoimet 18.11.:** Atlaksesta luettu, että Petri hyväksyi 17.11. kuusi ehdotusta 18.11. klo 13:14Z. Samalla
huomattu aukko: adr.sws.025:n ehdotus sanoi 001:n ja 012:n jäävän ennalleen, mutta PR #39 merkitsi ne 025:llä
muutetuiksi. Lähetetty kaksi päivitystä (012 `prop_0d6a4a63293141c9`, 001 `prop_6e566ec2f93d4258`, pending).
`next`-lista siivottu: labran #50/#51-rivit ja "Somnus ja Atlas jäljellä" -rivi merkitty tehdyiksi, Atlas-rivit
päivitetty. Sivua ei muutettu. BUILD_INFO 5.17.4, Atlaksen `sw-sivusto.STATUS` v49. **Seuraavan session alussa:**
Petri hyväksyy kaksi päivitystä katselimessa; Atlaksen repo soveltaa 30 + 6 + 2 ehdotusta omassa sessiossaan;
tämän sivuston seuraava ketju on Petrin valittava (Atlaksen ja Somnuksen omat alasivut K.3, tai AvoQ).

## Sessio 13, myöhemmin (17.11.2026): PR N livenä ja muotokuvan kehys (kierros AX, PR O)

**Deploy:** PR #39 squash-mergetty Petrin sanalla ("Mergeä #39") 18:57:09Z (`d9a222f`), livenä 18:57:30Z. Livesivu
eroaa mainista vain Cloudflaren analytiikkaskriptillä. Lighthouse mobiili livestä kolmesti: kahdesti 100, LCP 1,1 s ja
CLS 0; kerran 91, LCP 2,6 s ja CLS 0,141 (`section#connection`). Yhdessäkään ajossa julisteita ei ladattu
ensimmäisen ruudun aikana.

**Syy:** huonon ajon filminauhassa 375 ms:n kohdalla muotokuva puuttuu ja §01:n merkki näkyy jo, 750 ms:n kohdalla
muotokuva tulee ja työntää §01:n noin 400 px alas. Muotokuvan kehyksellä ei ole omaa leveyttä (`justify-self:center`
kutistaa sen sisältöönsä), ja kuvalla ilman `width`- ja `height`-attribuutteja ei ole kokoa latauksen aikana. Ladattuna
tai epäonnistuneena (alt-teksti) kehys on 320 × 439, joten vika näkyy vain, kun kuva tulee ensimmäisen piirron jälkeen.
Se ei ollut fonttien vaihto, jonka PR M:n kirjaus arvioi todennäköisimmäksi.

**Kierros AX (Petri, suosituksen mukaan):** `.portrait`-sääntöön `width:100%`. Lopullinen asettelu mitattu samaksi
412, 768, 1024 ja 1440 px:n leveydellä (sijainti, koko, §01:n paikka). LESSONS 17.11.2026. BUILD_INFO 5.17.3.

**Deploy:** PR #40 squash-mergetty Petrin sanalla ("Mergeä #40") 19:08:54Z (`2c58eed`), livenä 19:09:15Z. Livesivu
eroaa mainista vain Cloudflaren analytiikkaskriptillä. Lighthouse mobiili livestä viidesti: suorituskyky,
saavutettavuus, parhaat käytännöt ja SEO 100 joka ajossa, FCP 1,1 s, LCP 1,1 s, CLS 0. Esikatselua ei katsottu ennen
mergeä; asettelu mitattiin paikallisesti neljällä leveydellä.

## Sessio 13, myöhemmin (17.11.2026): etusivun LCP (kierros AW, PR N)

Petri: "Jatketaan etusivun muotokuvan häivytyksellä". Ennen kysymistä mitattu (Lighthouse 13.6.0 mobiili, kolme
ajoa kustakin, paikallinen pakkaava palvelin): sivu nyt 3,3 s, muotokuva ilman häivytystä 3,3 s, ilman §02:n
videojulisteita 2,25 s, lisäksi ilman JetBrains Monon esilatausta 0,9 s. Häivytys ei siis ollut syy, vaikka PR M:n
kirjaus niin arvioi: simuloidulla 1,5 Mbit/s yhteydellä ennen LCP:tä ladataan noin 400 kt, joista 188 kt on kaukana
alhaalla olevien laattojen julisteita. **Kierros AW (kaikki suosituksen mukaan):** julisteet ladataan laatan
lähellä (`data-poster`, 800 px), Monon esilataus pois etusivulta, häivytys pidetään. Rakennettu ja mitattu samoin:
LCP 0,88 to 0,93 s, suorituskyky 100, saavutettavuus 100, CLS 0; selaimessa kukin juliste haetaan laatan lähestyessä
ja videot toimivat. SEED päivitetty. Samalla adr.sws.001 ja 012 merkitty adr.sws.025:llä muutetuiksi tiedostoissaan
ja indeksissä: Atlas-sivuketju huomasi, että ne puhuivat yhä Google Fontsista. BUILD_INFO 5.17.2.

## Sessio 13, sivuketju (17.11.2026): Atlaksen peili

**Tehty** sivuketjussa, jonka session 13 pääketju avasi viemään session päätökset Atlaksen peiliin. Haara
`claude/atlas-mirror-s13` mainista `803c82b`. Sivua ei muutettu.

**Luettu Atlaksesta:** malli `sw-sivusto` on yhä ennallaan: päätökset adr.sws.001 ja 002, moduulit `sws.site` ja
`sws.deployment`, stackissa `google-fonts`. 15.11.2026 lähetetyt 30 ehdotusta ovat kaikki tilassa `approved`
(Petri 15.11.2026 klo 18:16:23Z to 18:17:29Z), eikä yksikään ole `applied` tai `promoted`: malli ei ole vielä saanut
niitä, vaan ne odottavat Atlaksen repon soveltamiscommitia. Kaikki 30 mahtuivat `atlas_list_proposals`:n uusimpaan
100 riviin, ja ne rivit, joiden päälle uudet rakentuvat, luettiin kokonaan `atlas_get_proposal`illa.

**Lähetetty** (author code, yksi kerrallaan, 15.11. erän muodossa; tunnisteet ja soveltamisjärjestys
`BUILD_INFO.atlas_proposals_2026_11_17`):

- create adr.sws.024 ja adr.sws.025 tiedostoista mainissa `803c82b`; 025 linkittää myös `sws.checks`:iin, koska sen
  toinen seuraus on check-siten muutos.
- update adr.sws.010: Record-rivin tila "amended by adr.sws.024", rakennettu 15.11. createn päälle (sama tapa kuin
  adr.sws.005:n päivityksessä).
- update `sws.site`: 15.11. päivityksen rajapinta kulutti yhä Google Fontsia; nyt ei mitään, ja hyväksyntään kaksi
  riviä (WCAG AA -tekstitokenit, fontit `fonts/`:sta).
- update `sws.checks`: "missing local file" tarkennettu (srcset-, `data-poster`-, `url()`- ja `fonts/`-viittaukset) ja
  lukijan itsetesti omaksi hyväksyntäriviksi.
- update järjestelmän stack: `google-fonts` tilalle `self-hosted-fonts`. Tätä ei pyydetty erikseen, mutta se oli
  suora ristiriita adr.sws.025:n kanssa.

**Tarkistettu mainista `803c82b`:** viidellä sivulla kuusi `@font-face`-sääntöä ja kolme `/fonts/`-preloadia, ei
yhtään `googleapis`-viittausta millään sivulla (404 käyttää fonttipinoja lataamatta), `--sun-ink` ja #66717B
kaikilla viidellä sivulla ja `404.html`:ssä, `_headers` antaa `/fonts/*`:lle vuoden immutable-välimuistin,
check-siten viittauslukija ja sen itsetesti.

**Ei lähetetty:** adr.sws.012 ("self-hosting is decided with the page") ja adr.sws.001 ("no dependency beyond Google
Fonts") puhuvat yhä Google Fontsista, mutta niiden tiedostoja ei muutettu session 13 aikana, joten peiliin ei keksitty
muutosta. BUILD_INFO 5.17.1, Atlaksen `sw-sivusto.STATUS` v47.

## Sessio 13 (17.11.2026): Atlas-videon tekstitys näkyviin

**Alku:** main `3ba2aba`, ei committeja edellä eikä jäljessä, ei avoimia PR:iä. Labran PR #50 on mergetty
(15.11.2026 18:01Z), #51 (B1) odottaa yhä Petriä.

**Vika:** Petri näki livesivulla Atlas-laatan tekstityksen leikkautuvan alareunasta, Somnuksessa tekstit näkyivät.
Tarkistettu: livetiedostot `atlas-explainer.mp4`, sen juliste ja `somnus-explainer.mp4` ovat tavu tavulta samat kuin
repossa (SHA-256), molemmat 1280x800 ja SAR 1:1, ja kummankin tekstit ovat riveillä 752 ja 784 välillä 800:sta
(ffmpeg, signalstats koko videon yli neljä kertaa sekunnissa). Laatta on 16:10 kuten video. Ensimmäinen katsominen ei
toistanut vikaa. Petrin kuvakaappaus näytti kuvan noin 6 % laattaa suurempana, ja syy löytyi etusivun skriptistä:
vierityksen parallaksi asettaa jokaisen laatan videolle `translateY(c * 22px) scale(1.06)`. Pelkkä suurennus leikkaa
24 riviä 800:sta, siirto enintään 11 px lisää. Somnuksessa sama kaista, joten sama vika, vain vähemmän näkyvänä.

**Kierros AS (Petri):** parallaksi pois vain tekstitetyiltä videoilta (Atlas ja Somnus, `data-captioned`); MasterForge
ja Luviamo pitävät sen. Suositus olisi ollut parallaksi pois kaikilta videolaatoilta. Kirjattu
`docs/design/copy-v4-pages.md`:hen.

**PR K:** `index.html`: kaksi `data-captioned`-attribuuttia ja `frames`-lista `.frame:not([data-captioned])`;
alatunniste ja sitemapin lastmod 2026-11-17. Tarkistettu paikallisesti liike päällä: Atlas ja Somnus ilman muunnosta,
MasterForge yhä parallaksilla, Atlas 44 s kohdalla teksti kokonaan näkyvissä, 375 px ilman vaakavieritystä ja
konsolivirheitä. BUILD_INFO 5.16.4.

**Deploy:** PR #32 squash-mergetty Petrin sanalla ("Mergeä se") 13:46:33Z (`b4962f2`), Site checks ja Cloudflare
Pages vihreinä; livenä 13:47:02Z (build 821713f0). Livesivu eroaa mainista vain Cloudflaren analytiikkaskriptillä,
`data-revised` ja sitemapin lastmod 2026-11-17. Esikatselu-URL:ia ei katsottu ennen mergeä; muutos tarkistettiin
paikallisesti.

**Vuosiluvut (PR L):** Petri: "Jatketaan sivun vuosiluvuilla 2026 →". Päätös oli tehty jo 15.11.2026
(profile-readme GH.9, Petrin sanoin "Kaikki tuotteet on siis 2026 puolelta"), joten sitä ei kysytty uudelleen.
MasterForge-laatan tila `Live · paying customers · 2024 →` muuttui muotoon `... · 2026 →`, TilastoSillan laatikko
`2024 →` muotoon `2026 →` ja SpectralForgen laatikko `2025 →` muotoon `2026 →`. Yrityksen `Est. 2024` ja
`foundingDate` pysyvät (GH.21). `docs/facts.json`:n kolme pending-tietuetta poistettu samassa muutoksessa; vartija
kaatui ensin oikein ("pending record ... is stale: remove it") ja meni läpi poiston jälkeen, 0 pending.
`copy-v3.md`:n rivit 2.4, 3.11 ja 3.36 päivitetty. Tarkistettu paikallisesti selaimessa: jokaisella tuotteella
`2026 →`. BUILD_INFO 5.16.5.

**Deploy:** PR #34 squash-mergetty Petrin sanalla ("Mergeä #34") 13:53:30Z (`c7d9019`), Site checks ja Cloudflare
Pages vihreinä; livenä 13:54:05Z (build 2449585d). Livesivu eroaa mainista vain Cloudflaren analytiikkaskriptillä, ja
jokainen tuotevuosi on livenä `2026 →`. Esikatselu-URL:ia ei katsottu ennen mergeä; muutos tarkistettiin
paikallisesti.

**Livetarkistusten löydökset (PR M, kierrokset AT to AV):** Petri: "Jatketaan Lighthousen löydöksillä". Kaikki
15.11. löydökset tarkistettiin ensin mainista `8f8d96c` (yhä voimassa) ja mitattiin uudelleen livestä (mobiili LCP
4,2 s, ingressin piirtoviive 1 433 ms, Google Fontsin CSS estää 766 ms, CLS 0). Kontrastiskannaus todellisia taustoja
vasten löysi enemmän kuin Lighthouse: oranssi `--sun-deep` jää rajan alle noin 34 tekstissä (myös taglinet), harmaa
`--text-meta` noin 30:ssä. Vertailukuvat `docs/mockups/contrast/`. Kymmenen päätöstä laatikoilla, kaikki suosituksen
mukaan: favicon `%20`, `<main>`, laatikot `<h3><button>`, js-portti, `--text-meta` #66717B, `--sun-ink` #9E5F1E alle
24 px:n teksteille (adr.sws.024, muuttaa 010:tä), ingressi ilman häivytystä, fontit omalta palvelimelta (adr.sws.025,
Petri antoi luvan latauksiin vastauksessaan), pienemmät kuvaleveydet ja CLS:n uusintamittaus.

**Rakennettu:** viisi sivua ja `404.html`; kuusi woff2-tiedostoa (122 kt) ja kolme OFL-lisenssiä `fonts/`:iin;
`_headers` `/fonts/*`; `docs/mockups/srcset-variants.py` ja kymmenen pienempää kuvaa uusilla nimillä. Ingressi
häivytyksettä kaikilla viidellä sivulla, koska /rooms/:n LCP oli sama ingressi. Videon julisteella ei ole srcsetiä,
joten /rooms/ saa pienemmät julisteet nimellä. Muotokuvan srcset-kuvaus korjattu 880w:stä tiedoston 798w:hen.
`check-site` seuraa nyt srcset-, `data-poster`-, `url()`- ja `fonts/`-viittauksia itsetestin kanssa (84 viittausta,
ennen 43); puuttuva srcset-kuva ja fontti kaatavat sen (kokeiltu). SEED (paletti, kirjasimet, liike, pino), README,
adr.sws.010:n tila tiedostossa ja indeksissä.

**Tarkistettu paikallisesti:** ilman JavaScriptiä etusivu piilotti ennen 79/79 elementtiä, nyt 0; laatikot avautuvat
ja ovat yhtä korkeita kuin ennen (84 px); fontit tulevat `/fonts/`:sta, Googleen ei pyyntöjä; puhelinleveydellä ei
vaakavieritystä, ja srcset valitsee pienet versiot. Lighthouse mobiili paikallisesti: saavutettavuus 100 kaikilla
viidellä sivulla (ennen 94 to 95), ei renderöintiä estäviä pyyntöjä, FCP 1,2 s. Etusivun LCP-elementti on nyt
muotokuva, jonka oma häivytys pitää LCP:n 3,6 s:ssa; siitä ei päätetty, se on seuraava kysymys. BUILD_INFO 5.17.0.

**Deploy:** PR #36 squash-mergetty Petrin sanalla ("Mergeä #36") 15:38:22Z (`5e8fa5c`); livenä 15:38:54Z (build
123ab023). Esikatselu tarkistettiin ennen mergeä pyynnöillä (fontit, lisenssit ja uudet kuvat 200, vuoden
immutable-otsake fonteilla), ei selaimessa. Viisi livesivua eroaa mainista vain Cloudflaren analytiikkaskriptillä;
kuusi fonttia 200 `font/woff2` (buildin aikana kysytty 404 ei jäänyt välimuistiin). Lighthouse mobiili livestä:
etusivu suorituskyky 91 (ennen 85), saavutettavuus 100 (94), FCP 1,1 s (1,7), LCP 3,5 s (4,2), CLS 0 kahdessa
ajossa; /rooms/ 100 ja 100, LCP 0,9 s (4,1). AV.2 tehty: CLS 0. Etusivun LCP-elementti vaihtelee ajojen välillä
ingressin ja muotokuvan välillä.

## Sessio 12, päätös (15.11.2026): sulkutoimet

**Session 12 kokonaisuus** (päätökset Petrin kanssa päätöslaatikoilla): Atlas- ja Somnus-laatat ovat nyt sf3d.fi-labran
selitysvideoita (kierrokset AK–AR, adr.sws.022). Atlas-laatta on PR #24 ja Somnus-laatta PR #27, molemmat livenä ja
todennettu livestä, ja jokainen §02:n laatta on nyt video. Avoin lista jaettiin neljään sivuketjuun, ja kaikki on
mergetty: Atlaksen yhteys ja peili (PR #23), profiili-README ja faktalähde (PR #26, #28, adr.sws.014), Cloudflare ja
livesivu (PR #30, adr.sws.023: sähköpostipiilotus pois, Web Analytics päällä) sekä ReviewGlassin diff-vika
ReviewGlassin listalle (ReviewGlass PR #40). Labran osuus on PR:issä Sunrisesoftware-app/sf3d-ai-lab #50 (A1:n
sivustoleikkaus) ja #51 (B1), ja ne odottavat Petrin mergeä.

**Sulkutoimet:** tässä repossa ei ole avoimia PR:iä eikä ristiriitoja, ja main on `53846ff`. LESSONS-merkintä tältä
päivältä on jo kirjattu (kysymyksen arvioitu luku, AL.1); sivuketjut kirjasivat omansa. Profiili-README luettiin
sivua vasten profiilisivuketjussa, ja sen Somnus-rivi korjattiin samoilla faktoilla kuin Somnus-video. BUILD_INFO
5.16.3; Atlaksen `sw-sivusto.STATUS` v43. **Seuraavan session alussa:** Atlaksen katselin (30 sws-ehdotusta), sitten
labran PR:t #50 ja #51, B1:n labramuistiinpano, DOC-9, sivun vuosiluvut 2026 → sekä Lighthousen ja validaattorin
löydökset, yhdessä Petrin kanssa.

## Sessio 12, sivuketju (15.11.2026): Atlaksen yhteys ja peili

**Tehty Petrin kanssa** sivuketjussa, jonka session 12 pääketju avasi avoimen listan kahdelle
Atlas-asialle (Petri 15.11.2026: korjaus A "Ok, ajetaan tämä", peili "sivuketjulla kuntoon"). Haara
`claude/atlas-mirror-18911d`. Sivua ei muutettu.

**A. Staattinen bearer.** Inventaario ennen yhtään poistoa: 173 `.mcp.json`-tiedostoa
`E:\projects\sunrisesoftware\*`:n alla (36 repojen juuressa, loput worktreissa). Korjauksen kohdetta,
`atlas`-HTTP-merkintää otsakkeella `Bearer ${ATLAS_MCP_TOKEN}`, ei ollut enää yhdessäkään: juuren 28
tiedostoa ovat `{"mcpServers": {}}`, useimmat tyhjennetty 20.9.2026 klo 16.47, diagnoosia seuraavana
päivänä. Samaa staattista otsaketta käyttää Atlaksen oma `atlas-code`-ovi (Atlaksen repo, sen worktreet
ja neljä kloonia, gitin seuraama, Atlaksen sessio 142, 23.9.2026; lisäksi fysiologia-tutkimus ja
huone-paikka-avoq ja -h2), ja `enabledMcpjsonServers: ["atlas"]` osuu nyt vain Atlaksen repon paikalliseen
stdio-palvelimeen. `ATLAS_MCP_TOKEN` on käyttäjätasolla, ja worker hyväksyi sen (HTTP 200; ilman
otsaketta 401 ja OAuth-tarjous). `~/.claude.json`:ssa ei ole mcpServers-merkintöjä. **Kierros (Petri,
suositus):** A kirjataan tehdyksi 20.9.2026 alkaen, eikä mitään poisteta: `atlas-code`, ympäristömuuttuja
ja settingsin rivi jäävät, koska Atlaksen oma ovi ja paikallinen palvelin käyttävät niitä, ja token oli
13.11. varareitti, kun liitin ei toiminut. Petri kuittasi samalla, että Atlas toimii OAuth-liittimellä;
tämä sivuketju teki kaiken Atlas-työnsä sen kautta. Uudelleenkäynnistystä ei tarvita, koska mikään
asetus ei muuttunut. Varmuuskopioita ei tarvittu samasta syystä.

**B. Peili.** Luettu Atlaksesta: mallissa `sw-sivusto` vain adr.sws.001 ja 002 sekä moduulit sws.site ja
sws.deployment, ja kuvaukset kertovat yhä V4.5:n cabinet-dark-sivusta; ehdotuskanavassa (82 riviä) ei
yhtään sws-ehdotusta. Mainissa päätökset 001–021; 022 on pääsession commitissa `feabd23` (kierros AK,
videopäätös), ja Cloudflare-sivuketju siirtyi varaamaltaan 022:lta 023:een. **Ristiriita repon sisällä:** indeksi `decisions/README.md` sanoi 003, 004 ja 005 hyväksytyiksi
18.9.2026, mutta tiedostot sanoivat yhä open ja proposed. **Kierros (Petri, suositus; ensimmäinen
vastaus "Something else" ilman tekstiä, kysytty uudelleen):** tila ja teksti kuntoon lähteistä (SEED
v3.0.0, adr.sws.013): 003 "The SF3D history is a claim, a lead and a cryo chamber behind a button", 004
accepted ja muutettu 015:llä, 005 "Atlas is on the page as an instrument, and its plate is drawn";
indeksin rivit samoiksi. Ehdotettu teksti korjattiin yhdestä kohdasta ennen kirjoittamista: `images/`:ssä
on 11 SF3D-kuvaa, ei kymmentä, joten lukumäärä jäi pois. 005:n seurauksiin vaihtui vanhan SVG:n ja
lukujen päivitysohjeen tilalle piirroksen paikka (`sketches.atlas`) ja oikean mockupin mahdollisuus.
README:n adr.sws.004-rivi päivitetty.

**Ehdotukset Atlakseen** (kaikki `pending`, author code, yksi kerrallaan, tunnisteet BUILD_INFO:n
avaimessa `atlas_proposals_2026_11_15`): 19 päätöstä adr.sws.003–021 kunkin tiedoston sisällöstä
(kappaleet yhdistetty, listat omille riveilleen, otsaketaulukko Record-kappaleeseen, linkit vain tämän
järjestelmän moduuleihin, muut linkit Record-riville); 008 ja 014 tilassa proposed kuten repossa.
Viimeisenä pääsession pyynnöstä adr.sws.022 commitista `feabd23`, jonka Source-rivi nimeää tuon commitin,
kunnes tiedosto on mainissa.

**Ajautuma** (luettu 15.11.2026 mainista `a943a9f`): perustaso `muuttui`, 9 uutta ja 1 poistunut rivi:
kahdeksan kattamatonta skriptiä (`docs/mockups/` build-look.py, shoot.py, hometeam-capture.py,
hometeam-images.py, reviewglass-mockup.py, reviewglass/tauri-mock.js; `scripts/` check-site.mjs, icons.py)
ja docStatus no-doc → no-module-lines (CLAUDE.md syntyi 17.9., perustaso on 17.8.). **Kierros (Petri,
suositus):** malli kuntoon, sitten perustaso. Ehdotettu: moduulit sws.checks (infra, `scripts`) ja
sws.mockups (design, `docs/mockups`), sws.siten päivitys V6:een (alasivut ja `404.html` kenttään
`alsoCovers`, perustelu ja hyväksymisehdot SEED v4.1.0:sta ja sivuilta tarkistettuina) ja järjestelmän
kuvaus V6:een. Perustason hyväksyntä (`detect-drift sw-sivusto --accept-baseline`,
`baselines/sw-sivusto/drift.json`) tehdään omassa sessiossa Atlaksen repoon, kun Petri on ylentänyt
ehdotukset (Petri, suositus).

**Main eteni kesken (illalla 15.11.):** PR:t #24–#30 (Atlas- ja Somnus-videot, adr.sws.022 mainiin, adr.sws.014
hyväksyttynä ja rakennettuna, PR J:n deploy-kirjaus, Cloudflare-sivuketju ja adr.sws.023) tekivät PR #23:sta
konfliktisen. Haara rakennettiin uudelleen mainin päälle ja rebasattiin kahdesti, kun main siirtyi kesken
(lopuksi `9998040`): päätöstiedostojen commit sellaisenaan, ja kirjaukset kirjoitettiin uudelleen mainin
tiedostoja vasten (LESSONS 15.11.2026: oma muutos uuden pohjan päälle). Poistot tarkistettiin `git diff
--stat`:lla ennen jokaista pushia: ensimmäinen yritys olisi poistanut PR #29:n deploy-kirjauksen, koska
toinen worktree oli siirtänyt jaetun `origin/main`-refin checkoutin jälkeen.
**Peili päivitetty mainin mukaan** viidellä päivitysehdotuksella (kaikki pending; luodut eivät olleet vielä
ylennettyjä): adr.sws.014 kokonaan mainin tekstistä; adr.sws.005:n seuraukset ja Amended by -rivi (022 korvasi
piirroksen videolla); adr.sws.022:n Source-rivi mainiin; sws.site (kaikki §02-kuvaajat videoita,
faktatarkistus); sws.checks (`scripts/facts.mjs` ja `readme-facts.mjs`). **Repossa:** adr.sws.005 sai rivin
"Amended by adr.sws.022" ja indeksi tilan "accepted, amended by 022"; README:n Documents-kohta ohjaa SEED
v4.1.0:aan; SEED v4.1.0 §8 kertoo ehdotusten ja bearer-reitin tilan. **adr.sws.023** (Cloudflare-sivuketju,
PR #30) vietiin Atlakseen mainista heti, kun se oli siellä; livesivulta todennettu samana iltana, että
sähköpostipiilotus on pois ja Web Analyticsin beacon paikallaan. Kanavassa on nyt 30 sws-ehdotusta.

**Tarkistettu:** `check-site` vihreä viidellä sivulla ja faktat ok; ehdotusten faktat luettu repon
tiedostoista, sivuilta ja SEED v4.1.0:sta samassa sessiossa (päivitykset mainista `ef4d661`, 023 mainista
`9998040`). Atlaksen `sw-sivusto.STATUS` päivitetty. BUILD_INFO 5.16.2. Sivua ei muutettu; `updated` ja
alatunnisteen päiväys ovat mainin. Kaksi LESSONS-merkintää.

**Odottaa Petriä:** 30 ehdotuksen ylennys Atlaksen katselimessa (luonnit ensin, päivitykset niiden
jälkeen; tunnisteet `BUILD_INFO.atlas_proposals_2026_11_15`); sen jälkeen perustason sessio Atlaksen
repoon.

## Sessio 12, sivuketju (15.11.2026): Cloudflare ja livesivu

Petri niputti avoimen listan Cloudflare- ja livesivuasiat omaksi sivuketjukseen. Yhtään sivua ei muutettu.
Muutokset tehtiin Cloudflaren dashboardissa (Petri, sivuketjun antamin askelin) ja dokumentteihin.

**Tunnukset:** koneen wrangler-kirjautuminen (OAuth) on voimassa, mutta sen oikeudet ovat vain zone read,
account read ja pages write (`wrangler whoami`). Välimuistin tyhjennys, Web Analytics ja vyöhykkeen asetukset
eivät onnistu sillä, joten ne menivät dashboardin kautta. Claude in Chrome ei ollut yhteydessä. Tokenia ei
pyydetty eikä tulostettu.

**1. Vanha klippi reunalta.** Ennen: `media/masterforge-eq.mp4` ja `media/masterforge-eq-poster.jpg` vastasivat
livedomainilta `HIT` (Age 49,7 h ja 26 h), Pagesin oma osoite jo 404. Petri tyhjensi molemmat URL:t (Caching >
Configuration > Custom Purge > URL). Jälkeen: molemmat 404 (`BYPASS`), uusi `masterforge-chain.mp4` 206.

**2. Web Analytics** Pages-projektin kytkimellä (Metrics > Web Analytics > Enable), päätöslaatikossa valittu
vyöhykkeen automaattisen asennuksen sijaan (adr.sws.023). Kytkin tulee voimaan vasta seuraavassa deployssa:
17.13Z:n deploy (`bd9e35c`, 36f0df04) oli ilman beaconia, ja beacon tuli 17.55Z:n deployssa (`59c971b`, PR #28,
2a46682a). **Todennettu** sekä siitä että sitä seuranneesta `ef4d661`:n deploysta (PR #27, e2e66412): viidellä
livesivulla on ennen `</body>`:ia `<!-- Cloudflare Pages Analytics --><script defer
src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon=...>`, ja `beacon.min.js` vastaa 200.
Selaimessa (sisäänrakennettu selain) beacon raportoi osoitteeseen `https://cloudflareinsights.com/cdn-cgi/rum`
(204), eikä konsolissa ole yhtään viestiä. Beacon on myös production-aliaksessa ja esikatseluissa (f95b0282)
samalla tokenilla, joten esikatselukäynnit lasketaan omilla hostnimillään. Sivustolla ei ole CSP:tä
(ei `_headers`:ssa eikä meta-tagina), joten mikään ei estä beaconia. Cloudflaren ohjeen mukaan automaattinen
injektio raportoisi samaan originiin, mutta Pagesin injektio raportoi cloudflareinsights.comiin: päätöksen
CSP-huomio korjattiin mittauksen mukaan ennen kirjausta.

**3. Lighthouse 13.6.0 ja Nu HTML -validaattori** livesivulla, headless Edge, yksi ajo kustakin. Ensimmäinen
ajo tehtiin mainin `a943a9f` aikaan (noin 10.37Z). Koska etusivu muuttui päivän aikana kahdesti (Atlas- ja
Somnus-videot), ajo uusittiin `ef4d661`:n tuotantodeploysta (e2e66412, beacon mukana, noin 18.01Z).
Taulukossa on uusinta:

| Sivu | Mobiili perf / a11y | Desktop perf / a11y | BP / SEO |
|---|---|---|---|
| / | 82 / 94 | 99 / 94 | 100 / 100 |
| /silent-context/ | 94 / 94 | 100 / 94 | 100 / 100 |
| /rooms/ | 86 / 94 | 100 / 94 | 100 / 100 |
| /reviewglass/ | 93 / 100 | 100 / 95 | 100 / 100 |
| /hometeam/ | 94 / 95 | 100 / 95 | 100 / 100 |

Ensimmäisessä ajossa mobiilin suorituskyky oli 86, 95, 93, 95 ja 94 ja desktopin 100 kaikilla. Yksittäisen
ajon mobiili-LCP vaihtelee jopa sekunnin. Nu antoi molemmilla kerroilla saman tuloksen: jokaisella viidellä
sivulla sama virhe (rivi 24, SVG-faviconin data-URI:ssa 26 välilyöntiä), ja etusivulla lisäksi 8 huomautusta
(§03:n `article`-laatikot ilman otsikkoa).

Lighthouse: `--text-meta #8B96A0` paperilla on 2,81:1 (vaatimus 4,5:1), etusivulta puuttuu `<main>`, etusivun
mobiili-CLS on 0,13, ja kuvat ovat isompia kuin näytetään. Mobiilin LCP on 3,0 to 4,1 s. Etusivulla ja
`/rooms/`:ssa LCP-elementti on heron `p.lede`, jonka `data-reveal`-häivytys pitää noin 1,3 to 1,4 s
renderöintiviivettä. Google Fontsin CSS estää renderöinnin noin 760 ms. Uusinnasta alkaen beacon näkyy
jokaisella sivulla: `beacon.min.js` on 10 KiB, ja Lighthouse merkitsee sen "legacy JavaScriptiksi" ja yhden
päivän välimuistiksi, mutta tiedosto on Cloudflaren eikä sivuston hallinnassa. Lähdekoodista lisäksi: ilman
JavaScriptiä `[data-reveal]` jää `opacity:0`:aan kaikilla sivuilla. Mitään ei korjattu: kahdeksan ehdotusta
on `BUILD_INFO.next`issä, tehtäväksi yhdessä Petrin kanssa. Mittaukset ovat `BUILD_INFO.live_checks_2026_11_15`:ssa.

**4. Sähköpostiosoitteiden piilotus** (Email Address Obfuscation) selitettiin Petrille. Se korvasi
livesivulla molemmat `mailto:`-linkit `/cdn-cgi/l/email-protection`-osoitteilla, näytti §06:ssa
`[email protected]` ja lisäsi purkuskriptin (1,2 kt). Ilman JavaScriptiä heron linkki vei Cloudflaren
"Email Protection" -sivulle (404). Esikatseluissa piilotusta ei ollut. Suoja oli käytännössä nolla, koska
osoite oli silti selkokielisenä rakenteisessa datassa ja heron meta-rivillä (`<wbr>` rikkoo tunnistuksen).
Päätöslaatikko: **pois koko vyöhykkeeltä** (suositus, adr.sws.023). Petri käänsi sen pois. **Todennettu:**
viidellä livesivulla ei ole `email-protection`-linkkiä eikä purkuskriptiä, ja etusivulla on kaksi
`mailto:`-linkkiä kuten repossa.

**Päätös:** adr.sws.023. Numero 022 oli jo pääsession videopäätöksellä (`feabd23`), ja Atlas-sivuketju huomasi
törmäyksen (LESSONS). **Tarkistettu tässä sessiossa:** livedomain, production-alias ja esikatselu (curl ja
selain), `_headers`, viiden sivun lähde (rivi 24, `[data-reveal]`, `<main>`), wranglerin oikeudet ja
Cloudflaren ohjeet (Pages Web Analytics, Web Analytics FAQ, Email Address Obfuscation, Purge by single-file).
Profiilin README:tä ei tarvinnut lukea uudelleen: tämä sivuketju ei muuttanut tuotteita, tiloja eikä vuosia.
Versio ja `updated` pysyvät, koska yksikään sivu ei muuttunut.

## Sessio 12, sivuketju, päätös (15.11.2026): PR #26 yhdistetty ja README pushattu

Petrin sanasta "Yhdistä ja pushaa": PR #26 squash-yhdistetty (`bd9e35c`, 17.13.37Z), kun Site checks ja
Cloudflare Pages olivat vihreät ja main ei ollut siirtynyt; mainin puu sama kuin haaran. Heti perään
profiili-README `0d1653b` pushattu `pkorrrhonen-cmd/pkorrrhonen-cmd`:n mainiin (fast-forward `9d00a67`:stä,
17.13.59Z), kuten GH.22 päätti. **Todennettu:** GitHubin palvelema README vastaa `docs/facts.json`:ia
(`check-site --readme` GitHubista haettua tiedostoa vasten), GitHub piirtää kolme taulukkoa, merkintä ei näy,
`family-map.svg` vastaa 404, eikä renderöidyssä sivussa ole työnantajan sovelluksia eikä Quaesitoria.
Livesivut ennallaan (`data-revised` 2026-11-15 etusivulla, alasivuilla omansa). BUILD_INFO 5.15.1.

## Sessio 12, sivuketju (15.11.2026): profiili-README ja faktalähde

**Tehtävä:** Petrin päätökset 15.11.: profiili-README siivotaan tekstit yhdessä läpikäyden ("siivotaan tämä,
katsotaan tekstit yhdessä läpi ennen muokkausta"), ja adr.sws.014 tehdään ("kyllä, tee tämä"). Sivuketju
omassa worktreessaan haarassa `claude/profile-facts-dacbab`; sivua ei muokattu.

**Luettu ja tarkistettu:** profiili-README (`pkorrrhonen-cmd/pkorrrhonen-cmd`, origin/main `9d00a67`, push
24.9.2026) rivi riviltä etusivua ja neljää alasivua vasten. Jokainen tila tuotteen omasta reposta (`git fetch`,
origin/main) tai livesivulta: MasterForgen hintalohko (Free, Starter, Pro ja kertakrediitit, eli kolme tasoa),
SpectralForgen palvelema bundle (suljettu beta), Quaesitorin BUILD_INFO (tuotannossa 1.10.2026 alkaen),
Virustutkan README (THL ja ECDC), Salpa-demon BUILD_INFO, kalastuksen viimeisin commit 1.9.2026, VitalTrackin
BUILD_INFO (toisen version suunnitelma, ei koodia; ensimmäinen versio vastaa yhä), Somnuksen README ja
`TOPOLOGIA.md` (tarkistettu boksilla 14.11.), kymmenen livesivua 200. Atlaksen `portfolio`-generaattori luettu:
se nimeää jokaisen pois jätetyn järjestelmän tarkoituksella. Kaikki lähteet `BUILD_INFO.sources_checked_2026_11_15_profile`.

**Päätetty Petrin kanssa** päätöslaatikoilla, kierrokset GH-A–GH-G (`docs/design/profile-readme.md`, GH.1–GH.22),
useimmat suositusten mukaan:
- **Isot linjat (GH-A):** faktat `docs/facts.json`:iin tähän repoon (JSON, ei jäsennintä); generaattori
  kirjoittaa READMEn koko tuotetaulukon merkkien väliin; `check-site` tarkistaa sivun CI:ssä ja READMEn
  sessiorutiinissa (`--readme`); perhekartta pois READMEsta, kunnes Atlas osaa jättää järjestelmän pois nimeämättä.
- **Mitä README kantaa (GH-B):** Day work ilman työnantajan sovelluksia; Quaesitor, kal.app ja VitalTrack pois,
  jotta README kertoo samat tuotteet kuin sivu; Recent-osio (Since AI 2026 ja AMD-hackathon); "A decade" eikä
  "Two decades".
- **Taulukko ja rivit (GH-C, GH-D):** kolme taulukkoa sivun ryhmin, State-sarake sivun sanoin; MasterForge kolme
  tasoa; tilasanat pois kuvauksista; ReviewGlassin live diff rakennettuna; Salpa sivun päivätyllä tilalla;
  HomeTeam, Somnus ja Atlas omille riveilleen. **Petrin korjaus omin sanoin:** "Kaupalliset toiminnot tai
  julkaisut on 2026 puolella joten käytetään sitä vuosilukuna. Kaikki tuotteet on siis 2026 puolelta." Sivun
  vanhat vuodet (MasterForge ja TilastoSilta 2024, SpectralForge 2025) jäävät odottaviksi (GH.21).
- **Somnus ja Atlas (GH-E–GH-G):** Somnuksen rivi kolmannella kierroksella sen mukaan, mikä oikeasti ajetaan:
  kielitehdas, pienten mallien tutkimusalusta, CI ja turvaskannaukset osalle repoista, ja syyskuun äänitutkimus
  menneenä (Smart Preparation ajetaan SpectralForgen palvelimella). GH-E liioitteli huoneiden lokaaleja malleja,
  GH-F (AK.3:n sanat) äänityön nykyhetkeä ja CI:n laajuutta; pääsession samana päivänä lukemat faktat tulivat
  ennen pushia. Infrastructure-lauseesta pois "always-on": ajot klo 8–22. Atlas "a workspace of my own",
  ei enää "control plane".

**Rakennettu:** `docs/facts.json` (12 tuotetta, kukin lähteineen); `scripts/facts.mjs` (sivun tilarivien luku,
vertailu, READMEn taulukko ja itsetesti 11 tapauksella); `scripts/readme-facts.mjs` (`--print`, kirjoitus,
`--check`); `check-site.mjs`: faktatarkistus CI:ssä (ryhmä, tilasanat, vuosi, osoite, lisenssi, alasivun tila,
järjestys, ei tuotetta ilman faktaa; faktojen sanat sivun sääntöjä vasten) ja `--readme`. adr.sws.014 `accepted`,
`decisions/README.md`, CLAUDE.md (faktasääntö ja sessiorutiinin kohta 3), README (skriptit, ajo), SEED v4.1.0
5.8 ja 8.

**Todennettu:** `node scripts/check-site.mjs` vihreä viidellä sivulla, kolme odottavaa eroa näkyvissä;
`--readme` profiilirepon READMEa vasten vihreä. Itsetesti on commitoitu ja ajetaan joka ajossa. Kertaluontoisesti
(ei todisteena): oikean sivun kopioilla tarkistus kaatui muutettuun tilaan, vuoteen, poistettuun laatikkoon,
vanhentuneeseen odottavaan merkintään, alasivun tilaan, linkkiin ja lisenssiin, ja rikotulla vertailulla
moduulin oma itsetesti kaatui. Rebase `origin/main`iin (PR #24) ennen PR:ää; LESSONS-ristiriita ratkaistu
pitämällä molemmat merkinnät.

**Profiili-README:** commit `0d1653b` profiilirepon haarassa `readme-facts-2026-11-15`: generoitu taulukko,
päätetyt tekstit, perhekartan osio ja `family-map.svg` pois. Pushataan mainiin vasta, kun tämä PR on yhdistetty
(GH.22).

**LESSONS:** kolme merkintää: kaksi pintaa olivat samaa mieltä väärästä vuodesta; ehdotus lainasi toista pintaa,
ei tuotetta; squash siirtyneen mainin päälle peruu toisen session commitin (huomattiin ennen PR:ää). **Avoinna (`BUILD_INFO.next`):** READMEn push; sivun kolme vuotta yhdessä Petrin kanssa; Atlaksen
generaattori, joka laskee pidätetyn järjestelmän nimeämättä, ja perhekartan paluu. Quaesitorin syy poistua
sivulta ("no longer developed", 18.9.) ei enää vastaa sen repoa; kirjattu, ei muutosta.

## Sessio 12 (15.11.2026): Atlas- ja Somnus-laatat videoiksi (kierrokset AK–AR, PR I ja PR J)

**Alkutarkistus:** sessio 11 oli kokonaan laskeutunut: `origin/main` `a943a9f`, haara ei edellä eikä
jäljessä. `BUILD_INFO.next`:n kärki oli Petrin valinta Somnuksen ja Atlaksen välillä.

**Petrin linja:** etusivun Somnus- ja Atlas-kuvaajat tehdään videoiksi, joista selviää mitä ne ovat ja mitä
ne tekevät: noin 60 s:n vaakavideot samalla tyylillä kuin sf3d.fi:n huonevideot, "what is Atlas" ja "what is
Somnus".

**Löydetty labrasta:** `sf3d-ai-lab`issa on 29.10. päätetty selityssarja (`docs/VIDEO-SERIES-PLAN.md` v0.2,
labran D-40–D-46): Atlas-linja A1–A4 ja Somnus-linja B1–B4, enintään 60 s, yksi arkinen vertauskuva,
Somnus-videoissa ei kustannus- eikä energialukuja. A1 "Why I Built Atlas" on valmis ja livenä sf3d.fi:ssä
(63,6 s, 16:9 ja 9:16, Petrin oma ääni) ja kertoo käytännössä mikä Atlas on. B1 "Why There Is an AI Server in
My Home" on suunniteltu mutta tekemättä. Kitti renderöi 7.11. alkaen minkä tahansa parillisen kuvakoon.

**Löydetty kuvaajista:** A1:n ruuduissa on vasemmassa yläkulmassa labran otsake, juuri kuvaajan oman
kuvatekstin kohdalla; 16:10-kehys leikkaa 16:9-kuvasta 5 % kummastakin reunasta ennen parallaksia; luvut
on luettu 29.10. Atlaksen mallissa on yhä 25 järjestelmää, joten A1:n puhuttu "twenty-five" pitää (moduuleja
358, ruudussa 344). Somnus-kuvaajan leipäteksti ja spec-rivi (`Three-tier funnel · local first`) kertovat
kolmiportaisesta suppilosta, jonka Tier 0 on ollut pois 25.10. alkaen (Somnuksen BUILD_INFO 14.11.,
TIER-5); kone ajaa nyt Laya-FI-linjaa ja luotainkokeita kahdella kortilla.

**Kierros AK** (neljä kysymystä): AK.1 Atlas-kuvaajaan A1:n sivustoleikkaus: renderöidään uudelleen omista
kohtauksistaan 16:10:nä, 64 px:n turva-alue, ei labran otsaketta, luvut luetaan ja päivätään
renderöintipäivänä, Petrin ääniraita sellaisenaan; AK.2 Somnus-video tehdään labrassa sarjan osana B1
(lähteet tekopäivänä, ydinlause Petriltä, hänen äänensä, labramuistiinpano ja 16:10-sivustoleikkaus); AK.3
Petrin omin sanoin: Somnus ei ole enää alkuperäinen idea, vaan kone kuvataan palvelimena kaikkeen laskentaan,
tarkistamiseen ja työhön (esimerkiksi CI-tarkistukset, MasterForgeen tuotteiksi siirtyvä äänikehitys,
kielitehdas koulutusmateriaalille, tutkimusalusta lokaaleille malleille), yleishyödyllisenä työkaluna ja
tutkimusinstrumenttina, ja toisesta tulevasta koneesta (tavoitteena kolme palvelinta) yksi lause; AK.4 Atlas
ensin, molemmat etusivun kuvaajiin, alasivut `/atlas/` ja `/somnus/` myöhemmin omana ketjunaan. AK.1, AK.2
ja AK.4 suositusten mukaan.

**Kirjattu:** `copy-v4-pages.md` kierros AK; `adr.sws.022` (muuttaa piirrettyjen instrumenttien sääntöä ja
adr.sws.005:n kansikuvaa); apps-v3 A.4 ja A.6 merkitty korvattaviksi; SEED v4.1.0:n 3.5 ja 8.4; CLAUDE.md:n
sääntö piirretyistä instrumenteista viittaa adr.sws.022:een. **Jatkoon:** AK.3:n esimerkit tarkistetaan
ennen kuvakäsikirjoitusta siitä, mikä oikeasti ajossa on (LESSONS 13.11.), ja toisen koneen lause
kirjoitetaan tekstikierroksella muotoon, jonka sivun säännöt sallivat (ei "coming soon"). Atlaksen
sivustoleikkauksen tekstikierrokselle AL: ruudun lähderivit (A1:ssä `Connect's guide v8` luetaan
adr.sws.015:tä vasten), oikean alakulman rivi kuvaajan pillerin alla, poltetut tekstitykset mykässä
silmukassa, postikuva, kuvateksti ja `aria-label`. Kierroksen AK kirjaus ei muuttanut sivuja; Atlas-laatta muutti etusivun myöhemmin samana päivänä (alla). BUILD_INFO 5.13.0.

**Petrin vastaukset avoimeen listaan (15.11.2026):** reunavälimuistin tyhjennys Coden kautta jos mahdollista;
ReviewGlassin tumman teeman vika kirjataan ReviewGlass-repon backlogiin omasta ketjusta; Atlaksen mallin
ehdotukset ja ajautuma kuntoon sivuketjussa; staattisen bearerin poisto ajetaan ("Ok, ajetaan tämä");
adr.sws.014 tehdään; profiili-README siivotaan, tekstit katsotaan yhdessä ennen muokkausta; Web Analytics
otetaan käyttöön (Code tai Petri käsin); Lighthouse ja HTML-validaattori ajetaan; AvoQ sivulle myöhemmin, muut
(SCC2, VitalTrack, Fysiologia tutkimus) erikseen kun aika on; sähköpostisuojauksesta tarkennus ja päätös sen
mukaan. Asiat niputettiin neljään sivuketjuun (Cloudflare ja livesivu; ReviewGlassin backlog; Atlaksen yhteys
ja peili; profiili-README ja faktalähde), ja tämä ketju jatkaa Atlaksen koeleikkausta labrassa.

**Atlaksen koeleikkaukset ja kierrokset AL ja AM (15.11.2026).** Labran worktree `claude/a1-site-cut`
(`origin/main` `6b86ab0`). Koeleikkaus 1 ilman labran koodimuutoksia: A1:n kahdeksan kohtausta nauhoitettiin
uudelleen Petrin äänen hetkillä ilman labran otsaketta, ja final tehtiin 1920x1080-kuvasta ja 120 px:n
tekstitysnauhasta (1920x1200 eli 16:10, 63,6 s). Se katsottiin laatassa sivun kopiossa scratchpadissa (repon
sivua ei muutettu) 1440 ja 375 px:n leveydellä. **AL** (kaikki suositukset): nauha kuvan värissä, tekstitys
isompana yhdellä rivillä, sf3d.fi nimettynä "this siten" tilalle, ohjeen versio pois lähderiviltä, laatan
kuvateksti `Why I built Atlas · 1 min`. Kysymyksessä AL.1 oli virhe: siinä luki "noin 48 px", vaikka
koeleikkauksen tekstitys oli jo noin 46 px. Päätöksen tarkoitus toteutettiin 64 px:nä ja kerrottiin Petrille.
Koeleikkaus 2: labraan datavariantti `?variant=site` (omat `.site.json`-tiedostot, joten A1:n julkaistut
tiedostot pysyvät), valinnainen otsake ja `final.py`:hin nauhan väri ja yksirivinen tekstitys; luvut
luettiin 15.11. (25 · 358 · 288; 484/449; 72/62; 180 huonetta, 121 vahvisti). Kaksi ottoa jumittui koneella
ja otettiin uudelleen. **Löydetty:** A1:n kohtaus 7 yhdistää 500 rivin huoneet ja H1:n poikkeamat kaikista
huoneista. Ne osuivat 29.10. lähes yhteen, mutta tänään sama koodi näyttäisi 180 / 98. Lisäksi Petrin ääni
sanoo "nearly all ... held", vaikka luku on 62/72. Puhelimella laatan kuvateksti peitti taulun
"ATLAS"-otsakkeen. **AM** (kaikki suositukset): Petri äänittää lohkon 7 uudelleen ("most of those ...
held"), huonerivi samoista riveistä (180 · 59), taulun otsake pois sivustoversiosta (tehty, kohtaukset 2–6
otettu uudelleen), sivun tiedosto 1280x800 CRF 22, postikuva 29,5 s. Odottaa Petrin lohkoa 7.

**Atlas-laatta rakennettu (kierros AN, PR I, 15.11.2026).** Petrin uusi lohko 7 (oma ääni, 9,04 s) liitettiin
29.10. raitaan vanhan lohkon tilalle äänenvoimakkuus täsmättynä (−0,14 dB) ja kohdistettiin uudelleen (fit cost
0,22). Kohtaus 7 otettiin uudelleen hetkellä 5,5, ja final on 63,8 s. Sivun tiedosto `media/atlas-explainer.mp4`
(1280x800, CRF 22, 2,12 Mt) ja postikuva 29,5 s:n kohdalta. Laatta: video, kuvateksti `Why I built Atlas · 1 min`,
`aria-label` AL.4, ▶, `Access-protected`-pilleri; piirros, sen skripti ja vanhan kaavion käyttämättömät
`.atlas`-tyylit poistettiin. Tarkistettu paikallisesti 1440 ja 375 px:n leveydellä: soi mykkänä näkyvissä,
klikkaus soittaa alusta äänen kanssa, toinen mykistää, ei vaakavieritystä eikä konsolivirheitä. **AN** (kaikki
suositukset): laatta rakennettuna, leipäteksti pysyy, labran PR nyt
([Sunrisesoftware-app/sf3d-ai-lab#50](https://github.com/Sunrisesoftware-app/sf3d-ai-lab/pull/50)), sivuston PR nyt ja
esikatselu ennen mergea. LESSONSiin kysymyksen arvioidusta luvusta (AL.1). Profiili-README: sivu muutti Atlaksen
esitystapaa, ei tilaa eikä vuosia, joten uutta eroa ei synny. BUILD_INFO 5.14.0, `updated` ja alatunniste 2026-11-15.

**Esikatselu ja deploy (PR I):** PR #24:n esikatselu (`9140d3aa`) oli tavu tavulta sama kuin haara, ja se
katsottiin headless-Edgellä 1440 px:n ja 375 px:n leveydellä laite-emuloinnilla (video soi, `scrollWidth` 375, ei
sivuvirheitä). PR #24 squash-mergattiin Petrin sanasta ("Merge kun vihreä") 15.11.2026 klo 12:23:09Z (`99245a2`), kun
Site checks ja Cloudflare Pages olivat vihreät. Tuotantobuild `66c2014a`, ja livesivu tarjosi uuden videon klo
12:23:34Z. Livestä ja deployn omasta osoitteesta todennettu: `media/atlas-explainer.mp4` ja sen postikuva,
sitemap ja neljä alasivua tavu tavulta samat kuin main. Deployn etusivu on sama kuin main, ja livesivu eroaa siitä
vain Cloudflaren sähköpostisuojauksen osalta (`data-revised` 2026-11-15, Atlas-video mukana, ei Atlas-canvasta).
Video vastaa osapyyntöön 206 ja tuntematon osoite 404. Atlaksen `sw-sivusto.STATUS` v38. BUILD_INFO 5.14.1.

**Somnus-video suunniteltu (kierrokset AO ja AP, 15.11.2026).** Petrin sanasta "Aloitetaan Somnus". Faktat
luettiin Atlaksesta (`somnus.KUVAUS` v16, konetila ja korttijono 15.11.) ja kahdella lukevalla selvityksellä: Somnuksen
repo (`19d8bb5`) ja muut repot, jotka kutsuvat konetta. Petrin neljästä esimerkistä tarkistukset ovat ajossa (Atlaksen
CI ja tietoturvaskannaus Somnuksen runnerilla, viimeksi 15.11.; AvoQ lainaa R9700:aa käsin), mutta vain Atlakselle.
Ääni on mennyttä aikaa: syyskuun 2026 stemmierottelu ja analyysi päätyivät MasterForgen palvelinketjun vaiheeksi, joka
ajetaan toisella palvelimella, ja musiikin generointi pysäytettiin 8.10. Kielitehdas on ajossa tänään, ja luotainraita
on ajossa. **Löydetty:** etusivun Somnus-laatan "always on" (kolmesti) ei pidä, koska kone ajaa klo 8–22 ja on yöt
kiinni 31.10. alkaen. Sama koskee sf3d.fi:n About-sivun "around the clock" -kohtaa, josta kirjattiin labran BACKLOGiin
DOC-9. Toinen kone on suunniteltu (kaksi RX 6900 XT:tä), mutta se ei ole vielä tullut. "Kolmesta palvelimesta" ei ole
dokumenttia. Profiili-README-sivuketjulle kerrottiin samat faktat ennen sen pushia. **AO** (kaikki suositukset):
ydinlause työkoneena ja instrumenttina, ääni menneessä muodossa, työpäivä klo 8–22, toinen kone suunniteltuna ilman
"kolmea". Labraan haara `claude/b1-somnus-explainer`, jossa `video/somnus-explainer/`: lähteet S1–S14,
kuvakäsikirjoitus ja kertojateksti v0, 8 kohtausta ja 176 sanaa. **AP** (kaikki suositukset): v0 hyväksytty
rakennettavaksi, ei vertauskuvaa, kohtaus 3 näyttää jonon ja varauksen, ja molemmat kehykset tehdään yhdessä. Sivuja
ei muutettu. BUILD_INFO 5.15.0.

**Somnus-videon ohjeleikkaus ja kuvalukko (kierros AQ, 15.11.2026).** Rakennettu labrassa kitillä (haara
`claude/b1-somnus-explainer`, `e6055c9`): kittiin uudet osat `machine`, `dayStrip` ja `job`, kahdeksan kohtausta ja
kahdeksan ottoa (150–511 ruutua, ei jumittuneita). Ohjeraita on Windowsin äänellä (76,4 s, fit cost 0,31), ja
ohjeleikkaukset tehtiin molempiin kehyksiin (69,4 s). Ruudut luettiin: ei lukuja datatiedoston ulkopuolelta, ei kuluja
eikä osoitteita, ja laatan kulmat ovat tyhjät. Petrin äänellä A1 lyheni 0,85-kertaiseksi, joten B1:n arvio on noin
59 s. **AQ** (kaikki suositukset): kohtauksessa 3 Laya 7900 XT:llä ja R9700 ottaa jonon työn ja varauksen, kolme
pientä korjausta, poikkeamat (siniset rastit, nimettömät tuoteruudut) hyväksytty, kuva lukittu korjauksin. Seuraavaksi
Petrin ääni ElevenLabsilla kahdeksasta lohkosta. Sivuja ei muutettu.

**Somnus-laatta videoksi (kierros AR, PR J, 15.11.2026).** Petrin ääni (oma ääni Magnificin ja ElevenLabsin V3:n
kautta, 67,8 s) kohdistettiin -35 dB:llä (fit cost 0,18), otot nauhoitettiin uudelleen hänen hetkilleen, ja molemmat
finaalit tehtiin: 67,1 s, josta puhetta 56,3 s. **AR** (pituus Petrin valinnalla, muut suositusten mukaan): 67 s
hyväksyttiin A1:n poikkeuksen tapaan, postikuvaksi kohtauksen 2 kolme kaistaa, kuvateksti `What Somnus does · 1 min`
ja uusi `aria-label`, ja laatan tag, leipäteksti ja spec ilman "always on" -ilmausta ja suppiloa. Sivu:
`media/somnus-explainer.mp4` (1280x800, 2,34 Mt) ja postikuva, laatta video-kehyksenä, molemmat `sketches.somnus`
-piirrokset ja `SOMNUS_TASKS` poistettu. Nyt jokainen §02:n laatta on video, ja CLAUDE.md:n sääntö piirretyistä
instrumenteista päivitettiin vastaamaan sitä (adr.sws.022). Tarkistettu paikallisesti 1440 ja 375 px:n leveydellä, ja
`check-site` on vihreä faktatarkistuksineen. Main (sivuketjun PR #26) yhdistettiin haaraan ristiriidat ratkaisten.
Magnificin MCP-liitin ei näkynyt tässä sessiossa; ääniohjeet on kirjattu muistiin. BUILD_INFO 5.16.0.

**Esikatselu ja deploy (PR J):** PR #27:n esikatselu (`f95b0282`) oli tavu tavulta sama kuin haara yhtä riviä
lukuun ottamatta: Cloudflaren Web Analyticsin beaconin, jonka Pages lisää itse. Se katsottiin headless-Edgellä 1440 ja
375 px:n leveydellä. Mainiin tuli välissä sivuketjun PR:t #26 ja #28, ja BUILD_INFOn ristiriidat ratkaistiin kahdesti.
PR #27 squash-mergattiin Petrin sanasta ("Merge") 15.11.2026 klo 17:58:53Z (`ef4d661`), kun Site checks ja Cloudflare
Pages olivat vihreät. Tuotantobuild oli `e2e66412`, ja livesivu tarjosi Somnus-videon klo 17:59:36Z. Livestä ja
deployn omasta osoitteesta todennettu: Somnus- ja Atlas-video, postikuva ja sitemap tavu tavulta samat kuin main.
Etusivu ja neljä alasivua eroavat mainista vain beacon-rivin osalta, eli Web Analytics on päällä, ja sähköpostisuojauksen
muunnos ei enää näy livessä. Video vastaa osapyyntöön 206 ja tuntematon osoite 404. Atlaksen `sw-sivusto.STATUS` v39.
BUILD_INFO 5.16.1.

**Tarkistettu tässä sessiossa:** tämän repon CHANGELOG, BUILD_INFO ja LESSONS; labran `origin/main`
`6b86ab0` (sarjasuunnitelma, BUILD_INFO, CHANGELOG, A1:n kuvakäsikirjoitus), A1:n finaali ffprobella
(1920x1080, 63,59 s, 3 179 382 tavua), sen SRT (16 riviä) ja ruutuarkki; Somnuksen `origin/main` `19d8bb5`
(BUILD_INFO 14.11.); Atlaksen malli (`atlas_list_systems` 15.11.). Profiili-README: tämä sessio ei muuttanut
tuotteiden tiloja eikä vuosia sivulla, joten uutta eroa ei synny.

## Sessio 11, päätös (14.11.2026): sulkutoimet

**Session 11 kokonaisuus** (kaikki yhdessä Petrin kanssa, kaikki suositukset hyväksytty): ReviewGlassin
mockup (kierrokset AE, AF, AG; adr.sws.021; PR #17, #18, #19) ja MasterForge-video (kierrokset AH, AI, AJ;
PR #20, #21). Molemmat livenä ja todennettu livestä. MasterForgen kompositoriin (`masterforge/data/video
creation/src_video/`, paikallinen) lisättiin vaaka-asettelu, ja se on kirjattu sen `AD-VIDEO-PLAN-2026-08.md`
§15:een.

**Sulkutoimet:** LESSONS-merkinnät kolmesta opista (kuvan teksti ohittaa sivun vahdit; kuvaajan video
katsotaan sivulla; poistettu tiedosto vastaa yhä 200). Profiilin README (push 24.9.2026) luettu sivua vasten:
tämä sessio ei muuttanut tuotteiden tiloja eikä vuosia, eikä uusia eroja syntynyt (ReviewGlassin "and later a
live diff" on jo listalla). Deploy-kirjaukset tehtiin PR:inä, koska suora push mainiin estettiin.
BUILD_INFO 5.12.2; Atlaksen `sw-sivusto.STATUS` päivitetty. **Avoinna:** Petri valitsee seuraavaksi Somnuksen
tai Atlaksen; ReviewGlassin tumman teeman diff-vika odottaa Petrin sanaa omasta sessiosta; adr.sws.020 ja 021
lisätty Atlaksen mallin avoimiin ehdotuksiin.

## Sessio 11, jatko 3 (14.11.2026): MasterForge-video etusivulle (kierros AJ, PR H)

**Tehty yhdessä Petrin kanssa** Petrin sanasta "Aloitetaan AJ". Haara `claude/masterforge-video-page`
suunnitelmahaaran päältä, ja koko ketju (AH, AI, AJ) kootaan PR #20:een.

**Sivu.** §02:n MasterForge-kuvaaja: `frame clip` ja sen canvas vaihtuivat `frame video dark` -kehykseen,
jossa on ketjuvideo, kuvateksti `Auto-Master · measure, repair, master`, ▶, Visit-pilleri ja `aria-label` AI.3.
Luviamon id:hen sidottu äänikoodi yleistettiin kaikkiin videokehyksiin, ja siihen otettiin klipin
puhelinkorjaus (toiston uusinta ensimmäisestä kosketuksesta). `.frame.clip`-tyyli ja -skripti sekä
`sketches.masterforge` ja sen alias `sketches.spectralforge` poistettiin, koska mikään ei enää piirtänyt niitä.
Media: `media/masterforge-chain.mp4` (2,30 Mt) ja postikuva; vanha EQ-klippi ja sen postikuva poistettiin
(AJ.4).

**Kaksi korjausta rakentaessa.** Sivun parallaksi skaalaa kuvaajan median 1,06-kertaiseksi, joten
reunoilta leikkautuu noin 3 %, ja ensimmäisessä versiossa videon oikean yläkulman tekstin loppu katosi.
Vaaka-asettelun sisältö pidetään nyt 64 px:n päässä sivuista (luonnos 4). Puhelimella kehyksen oma
kuvateksti, joka ei skaalaudu videon mukana, osui videon `AI MUSIC MASTERING` -tekstiin, joten se poistettiin
vaaka-asettelusta. Luonnos 4: kaikki portit läpi, ääni raaka 0,995 → korjattu 0,997 → masteroitu 0,999.

**Kierros AJ** (neljä kysymystä, kaikki suositukset hyväksytty): AJ.1 raidan oikeus on Petrillä; AJ.2 kuvaaja
rakennettuna; AJ.3 Visit-pilleri pysyy; AJ.4 vanha klippi pois `media/`:sta.

**Tarkistettu paikallisesti:** headless Edge 1440 px ja 375 px laite-emuloinnilla: molemmat videokehykset
soivat mykkinä näkyvissä, klikkaus kytkee äänen, puhelimella `scrollWidth` 375, ei sivuvirheitä; etusivun
skripti jäsentyy. `check-site` vihreä viidellä sivulla. BUILD_INFO 5.12.0.

**Esikatselu ja deploy:** PR #20:n esikatselu (`9dcdc177`) oli tavu tavulta sama kuin haara ja katsottiin
1440 ja 375 px:n leveydellä (video soi mykkänä, klikkaus kytkee äänen). PR #20 squash-mergattu Petrin sanasta
14.11.2026 11:17Z (`c08eee2`) CI:n ollessa vihreä. Cloudflaren tuotantobuild (`4f2b35cb`) valmistui 11:17:48Z,
ja uusi video vastasi livessä 11:17:51Z. Livestä todennettu: alasivut, sitemap, `media/masterforge-chain.mp4`,
sen postikuva ja Luviamon video tavu tavulta samat kuin main; etusivulla uusi video eikä vanhaa
clip-kehystä tai piirrosta, ja se eroaa mainista vain Cloudflaren sähköpostisuojauksen osalta; tuntematon
osoite 404. **Huomio:** poistettu `media/masterforge-eq.mp4` vastaa yhä 200 Cloudflaren reunavälimuistista
(`_headers` antaa medialle `immutable` ja vuoden `max-age`, välimuistin kopio noin 26 h vanha); deploy itse
vastaa 404, eikä sivu viittaa siihen. Tyhjennys on dashboard-toimi, ei välttämätön. Atlaksen
`sw-sivusto.STATUS` v34. BUILD_INFO 5.12.1.

## Sessio 11, jatko 2 (14.11.2026): MasterForge-video suunniteltu (kierros AH, ei sivumuutosta)

**Petrin linja:** etusivun MasterForge-kuvaaja on ruma, koska siinä on vain EQ-näkymä eikä siitä selviä mistä
sovelluksesta on kyse; sen pitää näyttää visuaalisemmin mitä MasterForge tekee, lyhyenä videona. Suunnitellaan
ensin.

**Luettu:** nykyinen kuvaaja (apps-v3 A.1: 1720x444 EQ-kaappaus, 12,5 s, 3,4 Mt); MasterForgen repo
(`origin/main` `d7d27f2`): `docs/product.md` ja paikallinen, gitin ulkopuolinen mainosvideotyö
`data/video creation/`: kompositori (`src_video/`, vain 1080x1920) ja neljä 28,7 s:n pystyvarianttia tuotteen
omista kaappauksista, biittileikkaukset ja korrelaatiolla varmennettu raaka → masteroitu -ääni. Starterista on
vain markkinointikortti, ei kaappausta. Kuvakäsikirjoitukset 16:10-kehykseen renderöintien omista ruuduista:
`docs/mockups/masterforge/round-AH-storyboards.jpg`.

**Kierros AH** (neljä kysymystä, kaikki suositukset hyväksytty): AH.1 tarina on ketju (mittaa, korjaa, masteroi,
raaka vs. masteroitu, logo); AH.2 oma 16:10-vaakaleikkaus noin 15–18 s, otsikot MasterForgen typografialla,
alle 4 Mt; AH.3 mykkä silmukka ja oikea ääni napista kuten Luviamon kehyksessä; AH.4 tehdään MasterForgen omalla
videoputkella, johon lisätään vaaka-asettelu, ja tulos kopioidaan `media/`-kansioon. apps-v3 A.1 merkitty
korvattavaksi. **Ennen rakentamista:** vaaka-asettelu kompositoriin, ketjun kolmivaiheinen ääni, raidan
julkaisuoikeus tälle sivulle varmistettava. **Tekstikierros AI:** videon otsikot, kehyksen kuvateksti,
`aria-label`, ääninapin sanat ja se, sopiiko kuvaajan leipäteksti (ilmaistaso mittaa ensin) Auto-Masterin
ketjuun. Sivuja ei muutettu. BUILD_INFO 5.11.0.

**Koeleikkaus samana päivänä** Petrin sanasta "Aloitetaan". MasterForgen kompositoriin
(`masterforge/data/video creation/src_video/`, paikallinen, ei gitissä) lisättiin vaaka-asettelu
`MF_LAYOUT=landscape` (1280x800, paneeli vasemmalla, otsikko oikealla) ja variantti `variant_site.py`:
mittaus, korjaus ja Pro Masterin EQ suurennuslaseineen, raaka vs. masteroitu ja sulkukortti. Ilman
ympäristömuuttujaa kaikki 9:16-arvot ovat entiset; muutettu koodi laski variantien A ja D aikajanat
samoiksi kuin niiden tallennetut renderit, eikä niitä renderöity uudelleen. Vaakarenderöinti ylikirjoitti
ensin yhteisen `plate.png`:n, joten tausta tallentuu nyt asettelun mukaan ja 9:16-tausta palautettiin
samasta siemenestä. `verify_ad.py` tehtiin asettelutietoiseksi; kolmivaiheisen äänen keskijakso alkaa
nyt ensimmäisen vaihdon jälkeen, koska kiinteä 6 s:n katse taaksepäin olisi lyhyessä ketjussa mitannut
raakaa. **Luonnos 2:** 16,67 s, kaikki portit läpi, leikkaukset biitillä 0,0 ms, ääni raaka 0,995 →
korjattu 0,997 → masteroitu 0,999, −15,05 LUFS ja −1,35 dBTP; sivustoversio CRF 22 = 2,25 Mt. Ruutuarkki
`docs/mockups/masterforge/site-chain-draft2-sheet.jpg`; video katsottavaksi samassa kansiossa, ei
commitoitu. Otsikot ovat paikkatekstejä tekstikierrokseen AI asti. Kirjattu myös MasterForgen
`AD-VIDEO-PLAN-2026-08.md` §15:een.

**Tekstikierros AI** (neljä kysymystä, kaikki suositukset hyväksytty), väitteet luettu ensin MasterForgen
ajosivun vaiheteksteistä ja etusivulta: AI.1 videon otsikot tuotteen omin sanoin ja sulku `Hear the difference.`
/ `Free to try at masterforge.app`; AI.2 kehyksen kuvateksti `Auto-Master · measure, repair, master`; AI.3 ääni
kuten Luviamon kehyksessä (▶, klikkaus soittaa alusta äänen kanssa, ` · sound on`) ja `aria-label`
`MasterForge in 17 seconds: a track measured, repaired by SpectralForge, finished by Pro Master, and the raw and mastered spectra compared. Click to play with sound.`; AI.4 kuvaajan leipäteksti pysyy. Luonnos 3 renderöitiin päätetyllä sulkukortilla: kaikki portit läpi, 16,67 s, sivustoversio
2,35 Mt (katselukopio `docs/mockups/masterforge/site-chain-draft3.mp4`, ei commitoitu).
**Seuraavaksi rakennuskierros AJ:** raidan julkaisuoikeus, Visit-pillerin paikka, postikuva ja vanhan
EQ-klipin poisto.

## Sessio 11, jatko (14.11.2026): ReviewGlassin mockup sivuille (kierros AG, PR G)

**Tehty yhdessä Petrin kanssa** Petrin sanasta "Rakennetaan nyt", kun PR #17 oli mergattu (`f2193b4`, CI ja
Cloudflare vihreät, livesivut ennallaan). Haara `claude/reviewglass-mockup-page` mainista.

**Kuva.** `docs/mockups/reviewglass-mockup.py` ReviewGlassin `origin/main` `2654ab4`:n kopiota vasten (ei
muuttunut kierroksen AE jälkeen). 2x-lähde `source-assets/ReviewGlass mockup 2x.png`, sivun kuva
`images/reviewglass-mockup.webp` (1640x922, 171 kt) ja JPG-varakuva (207 kt). WebP:n teksti katsottiin 1:1.

**Sivut.** `/reviewglass/`: piirroksen canvas vaihtui kuvaksi (alt AF.2, kuvateksti AF.1), ja piirroksen
skripti (43 riviä) poistettiin. Etusivun §03 ReviewGlass-laatikko: `data-peek` uusi kuva, `data-cap` AF.3, iso
kuva canvasin tilalle, ja molemmat `sketches.reviewglass`-piirrokset poistettiin (varhainen suurennuslasi oli
jo jälkimmäisen yliajama). `index.html` ja `reviewglass/index.html` muuttuivat, joten niiden alatunnisteet ja
sitemapin `lastmod` ovat 2026-11-14, samoin `BUILD_INFO.updated`.

**Kierros AG** (neljä kysymystä, kaikki suositukset hyväksytty; `round-AG-page.jpg`, `round-AG-aim.jpg`):
AG.1 sivu rakennettuna, AG.2 puhelimella sama kuva, AG.3 laatikko rakennettuna, AG.4 lasi tähtää kaksi riviä
ylemmäs. Kokeen tähtäyksellä lasissa näkyivät isolla itsetestin merkkijonot (`'Luviamo v0.385'`, `'Atlas v0.9'`,
`'MasterForge 4.44'`). Ne ovat koodia, mutta adr.sws.015 pitää tuoteversiot poissa sivulta, joten osoitin
siirrettiin rikkinäiselle riville. Nyt lasissa näkyvät rikkinäinen kuvio, korjauksen kommentit ja uusi kuvio,
ja testijonot jäävät paneelin ja diff-ikkunan pieneen tekstiin. Tämä on skriptin oletus (`POINT`).

**Tarkistettu paikallisesti:** 1440 px: kuva 820x461, kuvateksti AF.1, sivulla ei canvasia; laatikko aukeaa
kuvan kanssa, hover-esikatselu näyttää kuvan ja kuvatekstin AF.3; ei konsolivirheitä. 375 px laite-emuloinnilla
`scrollWidth` 375 molemmilla sivuilla, mikään `main`-elementissä ei ylitä reunaa. `check-site` vihreä viidellä
sivulla (39 paikallista tiedostoa). BUILD_INFO 5.10.0.

**Esikatselu ja deploy:** PR #18:n esikatselu (`c2394a68`) oli tavu tavulta sama kuin haara ja katsottiin 1440 ja
375 px:n leveydellä. PR #18 squash-mergattu Petrin sanasta 14.11.2026 05:57Z (`0f656c5`) CI:n ollessa vihreä.
Cloudflaren tuotantobuild (`3b892b1e`) valmistui 05:57:33Z, ja `/reviewglass/` tarjosi revision 2026-11-14
05:57:40Z. Livestä todennettu: `/reviewglass/`, `/hometeam/`, `/rooms/`, `/silent-context/`, sitemap ja
molemmat kuvatiedostot tavu tavulta samat kuin main; etusivulla `data-revised="2026-11-14"` ja uusi kuva eikä
`sketches.reviewglass`-piirrosta, ja se eroaa mainista vain Cloudflaren sähköpostisuojauksen kahdessa
mailto-linkissä ja sen skriptissä; tuntematon osoite 404. Atlaksen `sw-sivusto.STATUS` v30. BUILD_INFO 5.10.1.

## Sessio 11 (14.11.2026): ReviewGlassin mockupin tapa ja tekstit päätetty (kierrokset AE ja AF, ei sivumuutosta)

**Alkutarkistus:** session 10 työ on perillä. Avoimia PR:iä ei ole, `main` on `5bb069a` ja CI vihreä.
Livestä: `/silent-context/`, `/rooms/`, `/reviewglass/`, `/hometeam/` ja sitemap tavu tavulta samat kuin main,
`data-revised="2026-11-13"`; `check-site` vihreä viidellä sivulla. Atlaksen `sw-sivusto.STATUS` v27 löytyi.

**Petri valitsi ketjun:** ReviewGlassin mockup (13.11. linja: oikeat mockupit piirrosten tilalle tuote kerrallaan).
Luettu ReviewGlassin reposta (`origin/main` `2654ab4`): README, BUILD_INFO, `glass.rs` (lasi, halo ja etsin
kutsuvat `WDA_EXCLUDEFROMCAPTURE`, joten kaappaus ei näe niitä, ja ilman sitä lasi näyttäisi itsensä sisällään)
ja SvelteKit-sivut `glass`, `diffwin`, `dock` ja `halo`. Lasi-sivu pyytää ytimeltä kuvan (`glass_frame`:
16 tavun otsake ja lähdepikselit 1:1) ja zoomaa sen omalla canvasillaan; kaikki muukin kulkee Taurin `invoke`n kautta.

**Koe A.** ReviewGlassin mainin kopio repon ulkopuolella, riippuvuudet linkitettyinä ReviewGlassin checkoutista,
oma Vite toisessa portissa. Jokainen sivu avattiin Edgessä niin, että `docs/mockups/reviewglass/tauri-mock.js`
korvaa Taurin ytimen: lasin kuvat leikataan lavastetusta näytöstä lavastetun osoittimen ympäriltä 200 %:lla,
diff-ikkuna saa tämän repon commitin `2aef4d2` ensimmäisen hunkin (versiovahdin korjaus 11.11.2026), telakka
38 %:n kiintiön. Lavastettu näyttö on kaksi sessiopaneelia, joiden teksti on kirjoitettu kuvaa varten ja esittää
korjauksen uudelleen. Ikkunat aseteltiin kuten Windows ne asettelee, ja kuvaa verrattiin livepiirrokseen
(`docs/mockups/reviewglass/round-AE-method.jpg`). Kaksi korjausta kokeen aikana: lasin palkki rivittyi 960 px:n
leveydellä (lasi 1060 px:iin), ja lasi suunnattiin korjauksen kommenttiriveihin, jotta suurennos kertoo tarinan.

**Löytyi ReviewGlassista:** tummassa Windows-teemassa Diff-näkymän tuoreimman muokkauksen rivit piirtyvät
vaalealla tekstillä keltaiselle merkille, mitattu `#ececec` pohjalla `#fff1a8`, eli lukukelvottomasti. Vaalea
teema on oikein. Korjaus kuuluu ReviewGlassin repoon (BUILD_INFO.next).

**Kierros AE yhdessä Petrin kanssa** (neljä kysymystä, kaikki suositukset hyväksytty, `copy-v4-pages.md`):

- **AE.1** tapa: ReviewGlassin oma käyttöliittymä lavastetulla datalla; skripti `docs/mockups/reviewglass-mockup.py`
  tekee kuvan uudelleen, kun käyttöliittymä muuttuu.
- **AE.2** lasin lukema näyttö: lavastettu uudelleenesitys session 6 versiovahdista oikealla diffillä; ei oikeaa
  keskustelua, ei yksityistä koodia, ei Claude-sovelluksen ulkoasun jäljittelyä.
- **AE.3** paikka: sekä `/reviewglass/`-sivun pääkuva (RG.8) että etusivun §03 ReviewGlass-laatikko.
- **AE.4** teema: vaalea nyt, tumman teeman vika ReviewGlassin omana työnä.

**Päätös:** adr.sws.021 (hyväksytty). CLAUDE.md:n piirrettyjen instrumenttien sääntö nimeää enää Somnuksen ja
Atlaksen; apps-v3 B.5 korvattu; RG.8:n väline korvattu (kuvateksti ja nimilappu päätetään kierroksella AF).
SEED v4.1.0 (luvut 2.2, 3.5, 5.2, 7 ja 8; iteraatiolokiin lisättiin myös puuttunut `/hometeam/`-rivi),
mockups-README ja päätösindeksi päivitetty. Skripti ajettiin repon versiona kopiota vasten ja se tuotti saman
kuvan kuin koe. Sivuja ei muutettu, joten alatunnisteen päivä, `BUILD_INFO.updated` ja sitemap pysyvät
13.11.2026:ssa. BUILD_INFO 5.9.0.

**Kierros AF samana aamuna** (neljä kysymystä, kaikki suositukset hyväksytty): RG.8:n kuvateksti
`ReviewGlass's own windows over a staged session, not a capture: the glass hides itself from every capture, so that it never magnifies itself.`, kuvan alt-teksti (sama kuva sivulla ja laatikossa) `ReviewGlass over two coding sessions: at the top the glass shows the newest edit at 200 percent, the diff window on its left marks the edit's nine new lines in yellow, an orange ring marks the pointer, and the dock in the corner shows the quota at 38 percent.`,
laatikon hover-kuvateksti `reviewglass · its own windows over a staged session` ja rajaus: koko näyttö kuten kokeessa. Alt-tekstin jokainen väite
tarkistettiin kuvasta. **Seuraavaksi PR G** yhdessä Petrin kanssa: kuva skriptillä ReviewGlassin mainista,
`/reviewglass/`-sivun pääkuva ja §03-laatikon kuva, piirroksen koodi pois kummastakin.

## Sessio 10, jatko 2 (13.11.2026): `/hometeam/`-sivu (kierros AD, PR F)

**Tehty yhdessä Petrin kanssa** Petrin sanasta "Rakennetaan nyt". Rakennusaikaiset valinnat kysyttiin
yhdellä laatikkokierroksella (AD, neljä kysymystä, kuvana `docs/mockups/hometeam/round-AD-page.jpg`), ja
kaikki neljä hyväksyttiin rakennettuina. Työ on haarassa `claude/hometeam-page`.

**Kaappaukset nimet vaihdettuina.** HomeTeamin `mockups/` ja kuvakansio kopioitiin tämän repon
ulkopuolelle, ja kopiota muokattiin (Y.3, AD.2): lapsen tervehdys ja lasten laatat saivat avatar-eläintensä
nimet (Kettu, Pingviini, Pupu), sukunimirivi poistettiin, `Hei, Petri!` jäi, ja pistetaulun valitun
vaihtoehdon (N2) alapalkista poistettiin rakentamaton "Ruoka". Viisi näkymää kaapattiin 2x-tarkkuudella
Playwrightilla (`docs/mockups/hometeam-capture.py`). Ensimmäisessä kaappauksessa mockupin oma varjo näkyi
kulmissa puoliläpinäkyvänä, joten varjo kytkettiin pois kaappauksen ajaksi. Kuvat tehtiin skriptillä
`docs/mockups/hometeam-images.py`: viisi WebP-kuvaa PNG-varakuvineen, 2x-lähteet `source-assets/`-kansioon
ja etusivun laatikon 16:9-kuva. Jakokuva on `docs/mockups/og-hometeam.html`:stä.

**Sivu.** `hometeam/index.html` on rakennettu `/reviewglass/`-sivun kehykselle. Rakennusskripti luki
tekstit HT.1–HT.16 osasta E ja pysähtyi, jos jokin rivi ei ollut päätetty. Kaksi virhettä korjattiin
ennen kierrosta: skripti luki ensin otsikoksi sarakkeen nimen `<title>`, ja kiitosrivi peri leipätekstin
koon. **Etusivu:** HomeTeam-laatikossa on nyt lapsen Tänään-näkymä piirroksen tilalla, linkki
`How my family uses it →` ja kuvateksti `hometeam · a child's today, a design mockup`. Piirroksen koodi
poistettiin, ja sitemap nimeää viisi osoitetta.

**Tarkistettu paikallisesti:** 1024 ja 1440 px: ei vaakavieritystä eikä konsolivirheitä, fontit ja kaikki
viisi kuvaa latautuvat, JSON-LD jäsentyy. 375 px laite-emuloinnilla: `scrollWidth` 375, mikään `main`-
elementissä ei ylitä reunaa, kuvapari 160 px:n levyisinä rinnakkain, rivi allekkain. Etusivun laatikko
375 px:n leveydellä linkkeineen ja kuvineen. `check-site` vihreä viidellä sivulla (37 paikallista
tiedostoa). Yhdessäkään commitoitavassa tekstitiedostossa ei ole sukunimeä eikä lasten nimiä, ja kuvat
katsottiin näkymä kerrallaan. BUILD_INFO 5.8.0.

**Deploy:** PR #16 squash-mergattu Petrin sanasta 13.11.2026 18:15Z (`b8be8f2`) CI:n ollessa vihreä.
Cloudflaren tuotantobuild (`943681b8`) valmistui 18:16:12Z, ja `/hometeam/` vastasi 200 kello 18.16Z.
Livestä todennettu: `/hometeam/`, `/silent-context/`, `/rooms/`, `/reviewglass/` ja sitemap (viisi osoitetta)
tavu tavulta samat kuin main; seitsemän uutta kuvaa (viisi näkymää, laatikon kuva, jakokuva) samat;
etusivulla linkki `How my family uses it →` ja `data-revised="2026-11-13"`, ja se eroaa mainista vain
Cloudflaren sähköpostisuojauksen kahdessa mailto-linkissä ja sen skriptissä; tuntematon osoite 404.
Atlaksen `sw-sivusto.STATUS` v27.

## Sessio 10, jatko (13.11.2026): `/hometeam/`-sivun tekstit päätetty (kierrokset AA–AC, ei sivumuutosta)

**Tehty yhdessä Petrin kanssa** kolmella laatikkokierroksella (AA–AC, 12 kysymystä). Kaikki
suositukset hyväksyttiin sellaisinaan, joten `/hometeam/`-sivun kohdat HT.1–HT.16 ovat nyt päätetty
(`copy-v4-pages.md` osa E):

- **AA** leipäteksti: `What it does` (Today, Wallet ja talous, pelikerros), `Why it exists`
  (ensimmäisen version kaksi opetusta ja perheen äänestys), `Where it stands` (käytössä 29.9.2026 alkaen,
  vain sallitut osoitteet, yksityinen repo, data EU:ssa, sovellus suomeksi); kolmen kuvan kuvatekstit.
- **AB** `<title>` `HomeTeam: the application my family runs the week on · Petri Korhonen`, kuvaus,
  aihemerkki `HomeTeam · my own family`, todistelohkon rivi `No public link: ...`.
- **AC** jakokuva muiden sivujen rakenteella, JSON-LD:ssä vain `WebPage` (C.3 pysyy), etusivun linkki
  `How my family uses it →` ja kuvan kuvateksti, kiitosrivi fonteille (OFL) ja Fluent Emoji -kuville
  (MIT; lisenssi luettu `microsoft/fluentui-emoji`-reposta).

Jokainen väite on luettu samana päivänä HomeTeamin reposta ja koodista (osan E kaksi listaa). Sivuja ei
muutettu. BUILD_INFO 5.7.0. **Seuraavaksi PR F:** `/hometeam/`-sivu rakennetaan yhdessä Petrin kanssa.

## Sessio 10 (13.11.2026): `/hometeam/`-ketju alkoi, kuvitus ja ensimmäiset tekstit päätetty (kierrokset Y–Z), etusivun HomeTeam-laatikon virhe korjattu

**Alkutarkistus palvelukatkojen päivänä:** session 9 työ meni perille. Avoimia PR:iä ei ole; `main` on
`e5bc2d2` ja CI vihreä jokaisessa session 9 commitissa. Cloudflare Pages raportoi onnistuneen buildin
commiteille `975dda7`, `f8ac691` ja `e5bc2d2`. Livestä: `/silent-context/`, `/rooms/`, `/reviewglass/` ja
sitemap tavu tavulta samat kuin main, `og-reviewglass.jpg` ja `og-rooms.jpg` 200, `data-revised="2026-11-13"`,
`/hometeam/` 404. Etusivu eroaa mainista vain Cloudflaren sähköpostisuojauksen kahdessa mailto-linkissä ja
sen skriptissä (jo `BUILD_INFO.next`:ssä). Atlaksen `sw-sivusto.STATUS` v22 löytyi. Työpuissa ei ole
keskeneräistä: vanhan työpuun kaksi commitia ovat PR #8:n pää, joka on squash-mergattu.

**Kierros Y yhdessä Petrin kanssa** Petrin sanasta "hometeam repossa on paljon mockuppeja, joten käytetään
niitä kuvituksessa sivulla". Luettu HomeTeamin reposta (`origin/main` `1c98b23`, muuttunut viimeksi
10.10.2026, joten osan A3 faktat 11.11. pitävät): `mockups/README.md` ja sen 21 mockupin taulukko.
Kymmenen mockupia kuvattiin 1440 px:n leveydellä, ja valituista vaihtoehdoista leikattiin yhdeksän
ehdokasnäkymän arkki. Arkki jäi scratchpadiin, koska kolmessa näkymässä on oikeita nimiä (perheen sukunimi
ja kolmen lapsen etunimet), ja tämä repo on julkinen. Päätökset (`copy-v4-pages.md`, kierros Y):

- **Y.1** pääkuvana lapsen ja aikuisen Tänään rinnakkain, leipätekstin jälkeen Wallet, pistetaulu ja
  aarresaari; pysäytyskuvat 2x, WebP + PNG.
- **Y.2** näkymät suomeksi sellaisinaan, jokaisen alla englanninkielinen kuvateksti, ja sivulla rivi siitä,
  että sovellus on suomeksi.
- **Y.3** `Hei, Petri!` saa jäädä; sukunimi ja lasten nimet vaihdetaan mockupien omiin nimimerkkeihin
  kaappauskopiossa repon ulkopuolella. Mikään nimellinen kuva tai lähdetiedosto ei tule repoon.
- **Y.4** etusivun HomeTeam-laatikon piirros (B.3, 11.11.) vaihtuu lapsen Tänään-näkymään PR F:ssä.

**Päätös:** adr.sws.020 (hyväksytty) sallii HomeTeamille mockup-näkymät ja kirjaa nimisäännön. CLAUDE.md:n
piirrettyjen instrumenttien sääntö ei enää nimeä HomeTeamia, ja siihen kirjattiin Petrin linja muille
tuotteille. SEED v4.1.0 (luvut 2.2, 7 ja 8), apps-v3 (HomeTeamin rivi ja B.6b) ja päätösindeksi päivitetty.
**Seuraavaksi** tekstikierros Z: kuvatekstit, suomen kieli -rivi, miten sivu sanoo näkymien olevan
suunnitelmia eikä tuotannon kaappauksia, ja fonttien (OFL) ja Fluent Emoji -kuvien (MIT) maininta. BUILD_INFO 5.6.0.

**Kierros Z ja virhe livesivulla.** Ennen tekstikierrosta `/hometeam/`-sivun faktat luettiin HomeTeamin
koodista eikä vain kuvauksista (`routes.tsx`, `moduleOptions.ts`, `i18n.ts`, `apps/api/src/family/index.ts`,
BACKLOG, `product.md`, `v1-reference.md`; `app.hometeam.fi` ja `hometeam.fi` 200). Löytyi virhe:
etusivun HomeTeam-laatikko (3.43, livenä 12.11. alkaen) lupaa ateriat ja kauppalistan, joita ei ole
rakennettu (`/ruoka` on paikkamerkki, kauppalistalla ei ole sivua, KOORD-2 ja -3 kohdassa "Myöhemmin").
11.11. tarkistus luki README:n kuvauksen, joka on suunnitelma; LESSONS 13.11.2026. `/hometeam/`-sivun
tekstiehdotukset HT.1–HT.16 kirjoitettiin osaan E (`HT.n`, koska `H.n` ovat `/silent-context/`-sivun
kierroksen H päätöksiä), ja faktat kahtena listana: rakennettu ja tuotannossa, ei rakennettu.
Kierros Z (neljä kysymystä, kaikki suositukset hyväksytty):

- **Z.1** laatikon leipäteksti korjataan heti omalla PR:llä: `A shared Today view for the day's tasks and
  the family calendar, and an economy ...` (muu teksti ennallaan). Etusivun muu osa odottaa PR F:ää.
- **Z.2** h1 `The application my family runs the week on. My children voted on how it looks.`
- **Z.3** ingressi ehdotuksen mukaan (HT.6).
- **Z.4** pääkuvan kuvateksti `Design mockups, not captures: a child's Today and a parent's, in Finnish
  as the application is. A capture would show my family's own week.`
- **Z.5** (kysytty, kun PR #14:n esikatselua katsottiin) laatikon piirros lupasi samaa: alarivi
  `TASKS · CALENDAR · MEALS · SHOPPING · HOMECOIN` ja tehtävät `Tacos for dinner` ja `Milk, bread, apples`.
  Korjattu samaan PR:ään: alarivi `TASKS · CALENDAR · WALLET · HOMECOIN`, tehtävät `Take out the rubbish` ja
  `Make the bed`.

**Sivumuutos:** `index.html`:n HomeTeam-laatikon leipäteksti (Z.1) ja piirroksen alarivi ja kaksi tehtävää (Z.5). Alatunnisteen päivä on jo 2026-11-13,
joten se ja sitemap pysyvät. Profiilin README (push 24.9.2026) mainitsee HomeTeamin vain perhekartassa
eikä lupaa aterioita, joten F2 pysyy ennallaan. BUILD_INFO 5.6.1. **Seuraavaksi** kierrokset AA alkaen:
HT.1–HT.4 ja HT.9–HT.16.

**Deploy:** PR #14 squash-mergattu Petrin sanasta 13.11.2026 17:43Z (`bac9f62`). Cloudflaren tuotantobuild
(`0df20e7a`) valmistui 17:43:53Z, ja livesivu tarjosi korjatun laatikon 17:44Z. Livestä todennettu:
laatikon teksti ja piirroksen alarivi ja tehtävät uudet, aterioita ja kauppalistaa ei mainita missään
(ainoa osuma on piirroksen koodikommentti, joka kertoo korjauksesta), `data-revised="2026-11-13"`.
Etusivu eroaa mainista vain Cloudflaren sähköpostisuojauksen kahdessa mailto-linkissä ja sen skriptissä.
`/silent-context/`, `/rooms/`, `/reviewglass/` ja sitemap tavu tavulta samat kuin main. Atlaksen
`sw-sivusto.STATUS` v24.

## Sessio 9, päätös (13.11.2026): ketju paketoitu, seuraavaksi `/hometeam/`

**Petrin linja ketjun lopuksi:** "Oikeat mockupit sovelluksesta täytyy saada sivuille, mutta review glass
kohdalla se täytyy rakentaa muuten kuin kuvankaappauksella koska itse suurennuslasi katoaa kun otetaan
kuvankaappaus." Tarkistettu ReviewGlassin reposta: lasi, sen halo ja etsin sulkevat itsensä pois
kaappauksesta (`WDA_EXCLUDEFROMCAPTURE`, jotta lasi ei kuvaa itseään), ja kaappaukseen näkyvät vain dokki
ja sen laatikko (adr.rg.025). Linja muuttaa CLAUDE.md:n piirrettyjen instrumenttien sääntöä ja apps-v3:n
kohtaa B.5, joten tapa päätetään Petrin kanssa tuote kerrallaan ja kirjataan päätöstiedostoon. Siihen asti
`/reviewglass/` pitää piirroksen (RG.8, X.1). Kirjattu `BUILD_INFO.next`:iin, SEEDin lukuun 8 ja
`copy-v4-pages.md`:n osan D loppuun.

**Session 9 tulos:** `/rooms/` (PR #10 ja #11) ja `/reviewglass/` (PR #12 ja #13) ovat livenä ja livestä
todennettuja; nimi ReviewGlass kirjattiin pysyväksi myös ReviewGlassin repoon ja Atlakseen. **Seuraava
ketju** aloittaa `/hometeam/`-sivun tekstikierroksesta (`copy-v4-pages.md` osa E), ja oikea mockup on
mukana alusta asti. BUILD_INFO 5.5.1; sivuihin ei koskettu, joten alatunnisteen päivä ja sitemap pysyvät.
Atlaksen `sw-sivusto.STATUS` v22.

## Sessio 9, jatko 3 (13.11.2026): `/reviewglass/`-sivu (kierros X, PR E)

**Tehty yhdessä Petrin kanssa** Petrin sanasta "Rakennetaan /reviewglass/-sivu". Rakennusaikaiset valinnat
kysyttiin yhdellä laatikkokierroksella (X, kolme kysymystä, kuvana
`docs/mockups/reviewglass/round-X-page.jpg`), ja kaikki kolme hyväksyttiin rakennettuina. Työ on haarassa
`claude/reviewglass-page`.

**Deploy, ensimmäinen yritys:** PR #13 squash-mergattu 13.11.2026 15:28Z Petrin sanasta (`1ad52ba`) CI:n ollessa
vihreä. Cloudflaren tuotantobuild käynnistyi 15:28:55Z mutta jäi tilaan "Building", koska Cloudflaren
Workers API -häiriö alkoi 15:31Z (tilasivu: korjaus asennettu 15:42Z). Kello 16.09Z deploymentin oma osoite
`d3236b51.sunrisesoftware-site.pages.dev` antoi 404:n kaikille poluille, ja Pagesin API vastasi 503 "no
healthy upstream". Live jäi edelliseen revisioon ehjänä: etusivu ei linkittänyt uuteen sivuun, eikä
sitemap nimennyt sitä. Tämä kirjaus mainiin käynnistää uuden tuotantobuildin samalle sisällölle.

**Deploy:** kirjauscommitin `975dda7` build (`3ae502fd`) jäi ensin jonoon jumiutuneen buildin taakse ja vei
sivun tuotantoon 16:30Z; `d3236b51` ei valmistunut koskaan. Livestä todennettu 16:30Z alkaen: `/reviewglass/`
200 ja tavu tavulta sama kuin main, kanoninen osoite, `og:image`, `data-revised="2026-11-13"`, JSON-LD
WebPage ja SoftwareSourceCode; `images/og-reviewglass.jpg` `image/jpeg` ja sama; sitemap neljällä
osoitteella ja sama; `/rooms/` ja `/silent-context/` samat; tuntematon osoite 404. Etusivulla linkki
`How the glass works →`, fakta `Screen pixels never leave the machine` (vanha poissa) ja `#reviewglass`
rakenteisessa datassa; etusivu eroaa mainista vain Cloudflaren sähköpostisuojauksen kahdessa
mailto-linkissä ja sen skriptissä, jotka ovat jo `BUILD_INFO.next`:ssä. Lasin liikettä ei nähty
selaimessa, koska selainpaneeli oli piilossa; se jää Petrin silmälle. Atlaksen `sw-sivusto.STATUS` v21.

**Sivu.** `reviewglass/index.html` rakennettu kohdista RG.1–RG.14 sanasta sanaan `/rooms/`-sivun
kehyksellä. Rakennusskripti luki tekstit `copy-v4-pages.md`:n osasta D ja pysähtyi, jos jokin rivi ei
ollut päätetty. Päämediana on etusivun §03-piirros 16:9-kehyksessä sarakkeen levyisenä, piirrettynä
sivun omalla kopiolla etusivun canvas-koodista (X.1). Ensin näkyy etusivun pysäytyskuva, ja lasi liikkuu
vain kehyksen ollessa näkyvissä; liikettä vähentäessä ja `?static=1`:llä näkyy pelkkä pysäytyskuva.
Jakokuva `images/og-reviewglass.jpg` on tehty `/rooms/`-kuvan tapaan, ja h1 on kolmella käsin katkaistulla
rivillä, joista viimeinen `--sun-deep`-värissä (X.3). **Etusivu:** ReviewGlass-laatikon toinen fakta on nyt
`Screen pixels never leave the machine` (RG.15), koska vanha `Nothing leaves the machine` ei pidä paikkaansa
Explainin etäversion ollessa päällä. Laatikkoon tuli linkki `How the glass works →` ennen repolinkkiä:
työpöydällä rinnakkain ja puhelimella allekkain (RG.14, X.2). Rakenteiseen dataan tuli
`SoftwareSourceCode` `#reviewglass` (RG.13), ja sitemap nimeää neljä osoitetta. Etusivun muut tekstit
eivät muuttuneet.

**Tarkistettu rakennuspäivänä:** ReviewGlassin repo `origin/main` `2654ab4` (kierroksen jälkeen vain
oma nimikirjaukseni): README ja BUILD_INFO (sessio 11), GitHubin API (julkinen, Apache-2.0, ei julkaisuja
eikä tageja, kielet). RG.9–RG.11 pitävät sellaisinaan. **Profiilin README** (`pkorrrhonen-cmd`, 24.9.2026)
sanoo ReviewGlassista "and later a live diff", vaikka live diff on rakennettu ja sivu sanoo niin. README
on Petrin, joten ero kirjattiin `BUILD_INFO.next`:iin.

**Tarkistettu paikallisesti:** 1440 px: ei vaakavieritystä, ei konsolivirheitä, fontit latautuvat,
JSON-LD jäsentyy (WebPage, SoftwareSourceCode), piirros täyttää 820x461-kehyksen. 375 px laite-emuloinnilla:
`scrollWidth` 375, mikään ei ylitä reunaa, navissa vain aurinkomerkki; etusivun laatikon linkit allekkain.
`node scripts/check-site.mjs` vihreä: neljä sivua, 30 paikallista tiedostoa.

**Korjattu kesken:** otin vertailukuvan puhelinsarakkeen ensin `shoot.py`:llä 375 px:n leveydellä, vaikka
LESSONS 13.11. kieltää sen. Kuvassa teksti leikkautui oikeasta reunasta. Huomasin sen ennen kuin kuva
näytettiin Petrille, otin sarakkeen uudelleen selainpaneelista, ja nyt `shoot.py` kieltäytyy alle 500 px:n
leveydestä. SEED v4.1.0:n 2.2, 3.6, 4, 5.2, 7 ja 8 päivitetty; copy-v3:n 3.24 ja 3.24b osoittavat
korvaaviin kohtiin. BUILD_INFO 5.5.0.

## Sessio 9, jatko 2 (13.11.2026): `/reviewglass/`-sivun tekstit päätetty (kierrokset S–W, ei sivumuutosta)

**Tehty yhdessä Petrin kanssa** viidellä laatikkokierroksella (S–W, 18 kysymystä), kohdat RG.1–RG.15
`copy-v4-pages.md`:n osassa D. Sivua ei rakennettu. Kierros R jätettiin väliin, koska R.n ovat
`/rooms/`-sivun kohtia, ja kohdat ovat RG.n eivätkä G.n, joka sekoittuisi silent-contextin kierrokseen G.

**Päätetty.** Isot linjat ensin (S): sivu tehdään nyt, koska **Petrin mukaan nimi ReviewGlass on ja pysyy**,
ja ReviewGlassin repon merkintä nimen avoimuudesta (adr.rg.008 *proposed*, NAME-CLEARANCE, README:n
"gated on the name") oli vanha; AvoQ:ta ei mainita (K.4). Petrin pyynnöstä päätös kirjattiin samana
päivänä myös ReviewGlassiin ja Atlakseen: adr.rg.008 hyväksytty mallissa (Atlas #673, `a757696`,
molemmat workerit deployattu) ja ReviewGlassin README, CLAUDE.md, BUILD_INFO ja NAME-CLEARANCE
korjattu (`2654ab4`); spec seuraa versiossa 0.5. Claude Code nimetään ja README:n
riippumattomuuslause sanotaan. Päämedia on §03:n piirros suurennettuna. **Etusivun laatikon fakta
`Nothing leaves the machine` oli epätosi**, kun Explainin etäversio on päällä, ja se korjataan sivun
mukana muotoon `Screen pixels never leave the machine` (RG.15). Otsikko on "A glass for reading what the
AI agent writes, while it is writing." Runko: What it does, What it keeps, and what it does not, Where it
stands. Todisteena repo, etusivulle laatikkoon linkki `How the glass works →`, rakenteinen data
WebPage ja SoftwareSourceCode (myös etusivulle).

**Korjattu kesken kierroksen:** merkitsin statusrivin (RG.7) päätetyksi kierroksella S, vaikka sitä ei
ollut kysytty; palautin sen luonnokseksi ja kysyin kierroksella U ennen kuin mitään rakennettiin.

**Tarkistettu tässä sessiossa:** ReviewGlassin repo `origin/main` (`45609db`): README, BUILD_INFO
(sessio 10, 12.11.), CHANGELOG (172 testiä), ADR:t 001–036 (otsikot ja 006, 007, 024 päätösosat),
NAME-CLEARANCE; GitHubin API (julkinen, Apache-2.0, ei julkaisuja eikä tageja, kielet); Atlas
`reviewglass.STATUS` v38; etusivun piirroksen koodi (mitä aria-label kuvaa). **Ristiriita kirjattu:**
repon README sanoo repon julkiseksi 17.9.2026, tämän sivuston LESSONS 18.9. illalla; sivu ei tarvitse
päivää. `node scripts/check-site.mjs` vihreä. SEED v4.1.0:n 2.2, 4 ja 8 päivitetty. BUILD_INFO 5.4.2.

## Sessio 9, jatko (13.11.2026): `/rooms/`-sivu ja sen mediat (kierrokset P ja Q, PR D)

**Tehty yhdessä Petrin kanssa** kahdella laatikkokierroksella (P, neljä kysymystä, vertailukuvana
`docs/mockups/rooms/round-P-media.jpg`; Q, kaksi kysymystä, kuvana `docs/mockups/rooms/round-Q-page.jpg`).
Työ on haarassa `claude/rooms-pr-d`.

**Sivu.** `rooms/index.html` rakennettu kohdista R.1–R.14 sanasta sanaan `silent-context`-sivun kehyksellä;
muuttuivat vain statusrivin pallo (infrastruktuurin meri, kuten Atlas-laatassa), videolohko ja yksi lyhyt
skripti. R.12:n luvut luettiin Atlaksesta uudelleen rakennuspäivänä noin klo 12.30, eivätkä ne olleet
muuttuneet (335 ja 90, ensimmäinen testi 20/20 ilman kumoutuneita, tiukempi 0/20, Jev 272/309).
Etusivun Atlas-laattaan tuli nappi `How the decision rooms work →` hiljaisen tekstin eteen, ja sitemap
nimeää kolme osoitetta. **Päätetty rakentaessa (kierros Q), molemmat kuten rakennettu:** työpöydällä
16:9-video sarakkeen levyisenä ja kuvateksti sarakkeen reunassa, puhelimella (alle 600 px) 9:16-leikkaus
posteineen 420 px:n kehyksessä ja kuvateksti keskellä, leikkauksen valitsee skripti kerran latautuessa
ja ilman JavaScriptiä toistuu 16:9 (Q.1); Atlas-laatan napit vierekkäin linkki ensin, puhelimella
allekkain (Q.2). Pystyleikkaus ja sen posteri ovat videon `data-src`- ja `data-poster`-määritteissä, joten
`check-site.mjs` tarkistaa niiden olemassaolon. SEED v4.1.0:n luvut 2.2, 3.6, 7 ja 8 päivitetty.
BUILD_INFO 5.4.0.

**Tarkistettu paikallisesti:** 1440 px: ei vaakavieritystä, ei konsolivirheitä, kolme fonttia latautuu,
JSON-LD jäsentyy (WebPage, VideoObject), 16:9-video toistuu 1920x1080:na ja ensimmäinen tekstitysrivi
näkyy, `.vtt` tulee `text/vtt`:nä. 375 px laite-emuloinnilla: `scrollWidth` 375, mikään ei ylitä reunaa,
9:16-leikkaus ja sen posteri valittu, navissa vain aurinkomerkki; etusivun Atlas-napit allekkain.
Kelausta ei voitu kokeilla paikallisesti, koska Pythonin palvelin ei vastaa osapyyntöihin; se
tarkistetaan esikatselussa. `node scripts/check-site.mjs` vihreä: kolme sivua, 29 paikallista tiedostoa.

**Mediat (kierros P).** Videot kopioitiin sellaisinaan (P.1): `media/rooms-en.mp4` (1920x1080, 6 448 529
tavua) ja `media/rooms-en-916.mp4` (1080x1920, 5 855 181 tavua). Ne olivat jo verkkovalmiita (moov ennen
mdatia) ja samaa kokoluokkaa kuin silent-contextin uudelleenkoodattu video, eikä pienempi kuva olisi
pitänyt huoneen pientä mono-tekstiä luettavana. Posteriksi molempiin leikkauksiin BLIND-kortti 23
sekunnin kohdalta (P.2): huoneen tehtävä ja vaihtoehdot ja rivi "Not in the task: the owner's choice, a
recommendation.", eli ingressin asia yhdellä silmäyksellä; ei huoneen tulosta (sf3d.fi:n posteri,
tiheä 820 px:n kehyksessä) eikä loppukorttia (tyhjä 16:9:ssä ja näyttää yhden tuomarin). Jakokuva
`images/og-rooms.jpg` luonnoksen mukaan (P.3): h1 58 px:nä neljällä käsin katkaistulla rivillä, toinen
lause `--sun-deep`-värissä, lähde `docs/mockups/og-rooms.html`. Tekstitys `media/rooms-en.vtt` on labran
tiedosto sellaisenaan ja päällä oletuksena (P.4), koska videossa ei ole tekstiä kuvassa.

**Deploy:** PR #11 squash-mergattu 13.11.2026 12:26Z (`3192d6b`) Petrin sanasta CI:n ollessa vihreä
(Site checks ja Cloudflare Pages). Ennen mergea preview `claude-rooms-pr-d.sunrisesoftware-site.pages.dev`
tarkistettu: sivut, sitemap, posterit, jakokuva ja `.vtt` tavu tavulta samat kuin paikallisesti
tarkistetut, `.vtt` `text/vtt`:nä, pystyleikkaus toistuu tekstityksen kanssa puhelinleveydellä, ei
konsolivirheitä, tuntematon osoite 404. Livestä todennettu 12:27Z alkaen: `/rooms/` 200 ja tavu tavulta
sama kuin main, kanoninen osoite, `og:image`, `data-revised="2026-11-13"`, JSON-LD WebPage ja VideoObject;
molemmat videot 206 osapyyntöön (`content-range bytes 0-1023/6448529` ja `/5855181`, `video/mp4`,
immutable) ja tavu tavulta samat; `.vtt` `text/vtt`; posterit ja jakokuva `image/jpeg` ja samat; etusivun
Atlas-laatassa nappi `/rooms/`-sivulle; sitemap kolmella osoitteella; `/nonexistent-xyz/` 404. Kelaus
kokeiltu livessä selaimessa: 54,8 sekunnin kohdalla näkyy oikea tekstitysrivi. Päivä ei siirtynyt, joten
`uploadDate` 2026-11-13 pitää. Atlaksen `sw-sivusto.STATUS` v19.

**Medioista tarkistettu:** molemmat videot SHA-256:lla samoiksi kuin labran tiedostot ja `sf3d-media.pages.dev`:n
julkaisemat; atomijärjestys (faststart) tiedostosta; posterit ja jakokuva silmällä tehdyistä tiedostoista;
`.vtt` 27 riviä, UTF-8 ilman BOMia, LF. `node scripts/check-site.mjs` vihreä. SEED v4.1.0:n 5.2 ja 8
päivitetty. BUILD_INFO 5.3.2.

## Sessio 9 (13.11.2026): `/rooms/`-sivun tekstit päätetty (kierrokset K–O, ei sivumuutosta)

**Tehty yhdessä Petrin kanssa** viidellä laatikkokierroksella (K–O, 19 kysymystä), kohdat R.1–R.15
`copy-v4-pages.md`:n osassa C. Sivua ei rakennettu: se tehdään yhdessä, kun mediat ovat valmiit.

**Päätetty.** Otsikko on "Before I settle how my software is built, I ask a panel of AI models for a
second opinion." Ensimmäinen luonnos ("Before AI builds something hard to undo, ...") hylättiin (K.1):
sivu ei saa näyttää siltä, että rakentaminen on tekoälyn, vaikka koodin kirjoittaakin malli, koska työ
tehdään rakenteen varassa, ja tekstin on oltava helppotajuinen. Petrin suunta oli paneeli, jossa kaksi
eri malliperheen agenttia ja kaksi tuomarimallia antavat toisen mielipiteen; "settle" eikä "decide",
koska huone tarkistaa jo tehdyn valinnan sokkona ja erimielisyydessä päätän uudelleen. Ingressi kertoo
paneelin ensin ja sanoo lopuksi, että Atlaksessa paneelia kutsutaan huoneeksi. Statusrivi
`In use · 2026 →` kuten etusivun Atlas-laatassa. Runko: How a room is built (alan nimet selkeän lauseen
perässä, Clef sanottuna koekäytössä olevaksi), The room in the video (huone R-G, työpenkki nimeämättä),
The challenger (paholaisen asianajaja ja dialektinen inkvisitio lähteineen ja Nemethin varoitus), What
the record shows, and what it cannot (luvut, ensimmäisen ennakkorekisteröidyn testin raja, tiukempi
testi, tuomarin lempeys; luvut luetaan uudelleen rakennuspäivänä). Video näytetään sellaisenaan, ääni
sanotaan generoiduksi ilman työkalun nimeä, ja tekstitys on labran `rooms-en.vtt` sellaisenaan.
Todisteina kaksi huoneartikkelia. Etusivulle Atlas-laattaan nappi `How the decision rooms work →`.
Rakenteinen data WebPage ja VideoObject, `uploadDate` kuten J.4.

**Päätetty samalla, sivun ulkopuolelta (K.3):** Atlas ja Somnus tarvitsevat kumpikin oman alasivun.
Etusivulla ne ovat tuotteina, mutta piirretyt instrumentit ja kertomukset eivät tee niitä
ymmärrettäviksi; niiden tekstit ja tuotteet arvioidaan erikseen, kun sen aika on (`BUILD_INFO.next`).
Siksi `/rooms/` ei linkitä `why-i-built-atlas`-artikkelia.

**Löydetty tarkistaessa:**
1. **SEEDin 2.2 todistelista oli väärä.** `blind-to-anything-taken-away` (27.8.2026) on Somnuksen
   äänidetektorista, ei huoneista; se tuli listaan 11.11. otsikkonsa takia. Korjattu SEED v4.1.0:n lukuihin 2.2 ja 4
   tässä PR:ssä, ja LESSONSiin estosääntö.
2. **Videoiden polku oli kansion vajaa.** Renderit ovat `sf3d-ai-lab/media/publish/rooms/`-kansiossa, ja
   labran git ohittaa `media/`-kansion, joten ne ovat paikallisia renderöintejä (myös
   `sf3d-media.pages.dev/rooms/`, 200). SEED 5.2 ja 8 sekä `BUILD_INFO.next` korjattu tässä PR:ssä.
3. **"Noin joka viides" on vanhentunut.** 24.10. huone oli eri mieltä 30:ssä 147:stä; 13.11. 90:ssä
   335:stä, noin joka neljännessä. Ensimmäinen ennakkoon lukittu testi (H1) ei enää odota: se luki 20
   toteumaansa, eikä yksikään kumoutunut kummassakaan ryhmässä, joten se ei erottanut varmaa huonetta
   epävarmasta. Tiukempi H1 v4 (lukittu 27.10.) oli 0/20.

**Tarkistettu tässä sessiossa:** neljä artikkelia labran `origin/main`ista ja livestä (kaikki 200);
Atlas `ATLAS-HUONEET-KAR-ARV-20261031` v1 kokonaan (sanasto, 28 lähdettä; sanaa Delphi ei ole);
`atlas_decision_calibration` (limit 500) 13.11. noin klo 11.15; Atlaksen päätökset adr.atlas.043
(huoneen rakenne 22.9.), 072 (protokolla päälle 15.10.) ja 116 (haastaja 30.10.); `atlas.STATUS` v283;
huone R-G:n faktat artikkelista, labran `video/rooms/sources.md`:stä ja työpenkin reposta (ensimmäinen
gate-commit `c392dfb` 18.10. lukitsi julkaisuehdokkaan ja sääntötiedoston tiivisteen); molemmat videot
ffprobella (`rooms-en.mp4` 1920x1080, 118,08 s, 6 448 529 tavua; `rooms-en-916.mp4` 1080x1920,
5 855 181 tavua; ei tekstitystä kuvassa) ja kuvakoosteena; `rooms-en.vtt` (27 riviä). Profiili-README
ennallaan 24.9. jälkeen eikä mainitse huoneita; sivua ei muutettu, joten uutta eroa ei synny.
`node scripts/check-site.mjs` vihreä. BUILD_INFO 5.3.1.

## Sessio 8 (13.11.2026): `/silent-context/`, sivuston ensimmäinen alasivu, ja sen mediat (PR C)

**Tehty yhdessä Petrin kanssa** kahdella laatikkokierroksella (I ja J, `copy-v4-pages.md`).

**Mediat (kierros I).** Since AI -pystyvideo koodattiin uudelleen ffmpegillä: `media/silent-context-916.mp4`,
720x1280, H.264 High 3.1, CRF 25, BT.709, AAC 128 kb/s, faststart, 5,55 MB (lähde 1080x1920, 15,7 MB).
Videon pieni mono-teksti tarkistettiin luettavaksi tässä koossa. Posteri on avausruutu 1,5 sekunnin
kohdalta (oma kuva Turun salista videon otsikon alla), ei loppukortti eikä karttakohtaus. Jakokuva
`images/og-silent-context.jpg` (1200x630) on aiheleima ja otsikko aamutaivaalla `og-cover.jpg`:n
rakenteella, nyt sivuston omilla fonteilla (etusivun kuva tehtiin 18.9. Bahnschrift-sijaisfontilla);
lähde `docs/mockups/og-silent-context.html`. Pystyvideolle 9:16-kehys kaikilla leveyksillä, ja etusivun
merkintä 1 saa vain pillerin, ei pikkukuvaa.

**Sivu.** `silent-context/index.html` rakennettu kohdista SC.1–SC.14 sanasta sanaan: kehys etusivulta
(paletti, taivas, navi, paljastukset, lukuvalo, ranta), otsikkolohko, video posterineen, neljä runko-osiota,
todisteet (koodi ja demo) ja rakenteinen data (WebPage, SoftwareSourceCode, VideoObject). Todisteiden
osoitteista jätettiin pois nuolet, joita päätetyssä tekstissä SC.13 ei ole. Etusivulle merkinnän 1 pilleri
`Read the whole thing ↗` ja sama `SoftwareSourceCode`-entiteetti. Alaviitteet, sitemap (nyt kaksi
osoitetta) ja `BUILD_INFO.updated` 2026-11-13. BUILD_INFO 5.3.0.

**Päätetty rakentaessa (kierros J), kaikki kuten rakennettu:** rannalla vain vesi, takaisin-pilleri ja
alaviite (ei yhteystietolohkoa); sarake vasemmassa reunassa sanamerkin linjassa, ja puhelimella alle
420 px navissa pelkkä aurinkomerkki, koska sanamerkki ja takaisin-linkki eivät mahdu samalle riville;
statusrivin pallo aurinko, koska rivi on tulos eikä tuoteasteikon sana; VideoObjectin nimi videon oma
otsikko "What I built at Since AI" ja `uploadDate` 2026-11-13.

**SEED v4.1.0:** luku 3.6 kapeni viidessä kohdassa (pystyvideon kehys, §04:n posteri vain 16:9-videolle,
tuloksen aurinkopallo, alasivun navi puhelimella, alasivun ranta), 5.2 ja 5.8 päivitetty. v4.0.0
arkistoon. CLAUDE.md ja README osoittavat uuteen versioon; README:n tilaosio oli jäänyt 11.11. tilaan
("V6 is specified and not built") ja korjattiin.

**`check-site.mjs` tarkistaa nyt jokaisen sivun, jonka sitemap nimeää:** paikalliset tiedostot sivun
omasta hakemistosta tai juuresta, head, kanoninen osoite sivun omaan osoitteeseen, JSON-LD jäsentyy,
ajatusviivat, versionumerot, kielletyt merkkijonot, alaviitteen päivä sivun omaa `lastmod`ia vasten.
Gate kaatuu, jos levyllä on alasivu jota sitemap ei nimeä, jos etusivu ei linkitä alasivua tai jos
alasivulta puuttuu takaisin-painike. Kokeiltu rikottuun kopioon: viisi istutettua vikaa, viisi
kiinni. `--links` kysyy GETillä, kun palvelin kieltää HEADin (demo vastaa HEADiin 405).

**Tarkistettu tässä sessiossa:** `pkorrrhonen-cmd/silent-context` GitHubin API:sta (julkinen, MIT,
Python, tagi `submission` osoittaa `f36d5b1`:hen, README:n testiluvut 160, 13/13, 1/16 ja toistot
0, 0, 0, 1, 1), demo (GET 200, `/health` ok), lähdevideo ja koodattu video ffprobella, video
toistuu selaimessa 720x1280, `node scripts/check-site.mjs --links` (11 ulkoista linkkiä 200).
Profiili-README (`github.com/pkorrrhonen-cmd`) tarkistettu sivua vasten: ennallaan 24.9. jälkeen, eikä
mainitse Silent contextia eikä Since AI:ta, joten ero F6 on nyt README:n puolella (`copy-v4-pages.md` osa F).
Paikallisesti 1440 px ja 375 px: ei vaakavieritystä (scrollWidth 375), ei konsolivirheitä, fontit
latautuvat, JSON-LD kolme entiteettiä alasivulla.

**Deploy:** PR #9 squash-mergattu 13.11.2026 09:06Z (`0baab20`) Petrin sanasta CI:n ollessa vihreä
(Site checks ja Cloudflare Pages). Ennen mergea preview `30102275.sunrisesoftware-site.pages.dev`
tarkistettu: sen `/silent-context/`, etusivu ja video ovat tavu tavulta samat kuin paikallisesti
tarkistetut tiedostot. Preview-osoite vastaa videon osapyyntöön koko tiedostolla (200), samoin kuin
nykyiselle MasterForge-klipille, joten se on `pages.dev`:n ominaisuus. Livestä todennettu 09:06:48Z
alkaen: `/silent-context/` 200 ja tavu tavulta sama kuin tarkistettu tiedosto, kanoninen osoite, `og:image`
ja `data-revised="2026-11-13"`, JSON-LD kolme entiteettiä (WebPage, SoftwareSourceCode, VideoObject);
video 206 osapyyntöön (`content-range bytes 0-1023/5550573`, `video/mp4`, immutable) ja tavu tavulta sama;
posteri ja jakokuva 200 `image/jpeg`; etusivun pilleri vie `/silent-context/`-sivulle ja sen graafissa on
10 entiteettiä SoftwareSourceCode mukaan lukien; sitemap kahdella osoitteella ja `lastmod` 2026-11-13;
tuntematon osoite `/nonexistent-xyz/` 404. Päivä ei siirtynyt, joten `uploadDate` 2026-11-13 pitää.

## Sessio 7 (12.11.2026): PR B, ensimmäinen V6-muutos etusivulle

**Tehty yhdessä Petrin kanssa** tekstien pohjalta, jotka päätettiin 11.11. (`docs/design/copy-v4-pages.md`):
uusi osio **§04 Recent** "What I have been building, with dates." kahdella päivätyllä merkinnällä
(Since AI 2026, 8 Nov; As Prescribed, 18 Oct), Approach ja Correspondence numeroitu §05:ksi ja §06:ksi,
naviin **Recent** Productsin ja Approachin väliin, **HomeTeamin laatikko** ReviewGlassin jälkeen
(tila "in use · my own family", ei linkkiä, piirretty Today-näkymä: viisi geneeristä tehtävää
kuittautuu ja jokainen lähettää kolikon lompakkoon), headiin kuvakelinkit ja manifesti,
`max-image-preview:large`, `og:image:alt` ja `twitter:image:alt`, ja rakenteinen data adr.sws.019:n
mukaan (WebSite, Organization sameAs-listalla ja logolla, viisi SoftwareApplicationia, SF3D AI Lab
WebSitena, Person). Vanha käyttämätön HomeTeam-luonnos (putki ja kolikot) korvattiin. Alaviite,
`BUILD_INFO.updated` ja sitemapin lastmod 2026-11-12. BUILD_INFO 5.2.0.

**Päätetty rakentaessa (kierros D):** SF3D AI Lab tyypitetään WebSiteksi eikä sovellukseksi, koska se
on tutkimuslaboratorion sivusto; eilinen suositukseni oli väärä (LESSONS 12.11.2026). Kolme lisäystä
hyväksytty: `twitter:image:alt`, `Organization.logo` ja `publisher` sovelluksille.

**Ei vielä:** merkinnän 1 linkki `/silent-context/`-sivulle ja merkintöjen posterit tulevat sivun
omassa PR:ssä, koska sivua ei ole ja linkki vastaisi 404.

**Tarkistettu:** `node scripts/check-site.mjs` vihreä. Korjattu versiovahti löysi ensimmäisellä
oikealla ajollaan "SEED v4.0.0" -merkkijonon omasta CSS-kommentistani, ja se poistettiin. Rakenteinen
data jäsentyy (9 entiteettiä). Paikallisesti työpöytä- ja puhelinleveydellä: §04, navi, HomeTeamin
laatikko ja piirros, ei vaakavieritystä (375 px), ei konsolivirheitä, laatikoiden järjestys ja osioiden
numerot päätetyt.

**Deploy:** PR #7 squash-mergattu 12.11.2026 13:47Z (`14d267d`) Petrin sanasta CI:n ollessa vihreä
(Site checks ja Cloudflare Pages). Ennen mergea preview `c4e2b76a.sunrisesoftware-site.pages.dev`
tarkistettu: sen `index.html` on tavu tavulta sama kuin paikallisesti tarkistettu tiedosto, osiot §01:stä §06:een,
kuvakkeet ja manifesti oikeilla tyypeillä, tuntematon osoite 404, JSON-LD 9 entiteettiä. Livestä
todennettu noin minuutin kuluttua: `data-revised="2026-11-12"`, osiot §01:stä §06:een ja niiden joukossa §04 Recent, navissa
Products, Recent, Approach, Contact, HomeTeamin laatikko ja piirros, `og:image:alt`, `twitter:image:alt`
ja `max-image-preview:large`, kuvakelinkit headissa, `/favicon.ico` `image/vnd.microsoft.icon`, PNG-kuvakkeet
`image/png`, `/site.webmanifest` `application/manifest+json`, `/nonexistent-xyz.html` 404, sitemapin
`lastmod` 2026-11-12, JSON-LD jäsentyy 9 entiteetiksi (WebSite, Organization, viisi SoftwareApplicationia,
SF3D AI Lab WebSitena, Person).

**Havainto, ei muutos:** tuotantoverkkotunnuksen sivu eroaa repon tiedostosta vain Cloudflaren
sähköpostiosoitteiden suojauksen verran: vyöhyke korvaa kaksi `mailto`-linkkiä `/cdn-cgi/l/email-protection`
-osoitteella ja lisää purkuskriptin. Preview-osoitteessa (`pages.dev`) suojausta ei ole. Sama näkyy jo
arkistoidussa `docs/archive/concept-v3.html`:ssä, joten asetus on ollut päällä aiemminkin. Ilman
JavaScriptiä yhteystieto näkyy muodossa "[email protected]"; päätetäänkö asetuksesta, on Petrin asia
(BUILD_INFO.next).

**Iltapäivällä: `/silent-context/`-sivun tekstit päätetty** neljällä kierroksella (E–H, 15 kysymystä,
kohdat SC.1–SC.14 `copy-v4-pages.md`:ssä). Otsikko on "An agent that knows where its advice came
from." ja statusrivi "Built 6 to 8 Nov 2026 · third of fifteen". Osiot ovat ingressi, What Elisa
asked, What Silent context does, What I measured, and what I did not, sekä Why third, in my own
reading omin sanoin ilman joukkueiden nimiä. Video näytetään sellaisenaan, vaikka sen kohtauksessa 3
näkyy tulostaulu nimineen ja summineen; sivun teksti ei nimeä kumpaakaan. Todisteissa ovat koodi ja
hostattu demo. Jakokuvassa on aiheleima ja otsikko. Rakenteinen data: WebPage, SoftwareSourceCode
(myös etusivulle) ja VideoObject; adr.sws.019 täydennetty sallimaan alasivun oma video. SEED v4.0.0
luvut 2.2, 5.3 ja 8 päivitetty: `/silent-context/` rakennetaan ensimmäisenä alasivuna, kun sen
mediat ovat valmiit.

**Tarkistettu tekstejä varten 12.11.:** `pkorrrhonen-cmd/silent-context` (README, CHANGELOG,
hosting.md, tagit ja commitit), poistettu retrospektiivi repon historiasta (`da250e8`), Atlas
`SINCEAI-2026-HACKATHON-TAKEAWAY` v1, videotiedosto ffprobella ja kuvakoosteena, HTTP-pyynnöt
demoon (200 ja `/health` ok) ja tapahtuman sivulle (`sinceai.ai` 200). **Löydetty:** retrospektiivi
poistettiin reposta 8.11. illalla, joten 11.11. kirjattu todistepolku ja rivin A.4 viittaus olivat
vääriä; korjattu ja kirjattu LESSONSiin. Sivua ei muutettu. BUILD_INFO 5.2.1.

## Sessio 6 (11.11.2026): tilannetarkastus, sivuston omat tiedostot ja SEED v4.0.0 (ei sivumuutosta)

**Lähtökohta:** Petri palasi Since AI 2026 -tapahtumasta (Turku 6.-8.11.), jossa Silent context
oli kolmas viidestätoista Elisan haasteessa. Pyyntö: saada tulos näkyville, tarkistaa koko
projektin tila Atlasta vasten, ja laittaa SEO, GEO ja pienkuvake kuntoon.

**Tarkistettu tässä sessiossa** (ei muistista): Atlaksen statukset kaikista 25 järjestelmästä
11.11., `atlas_get_workspace sw-sivusto`, livesivun otsakkeet ja resurssit HTTP-pyynnöillä,
`node scripts/check-site.mjs --links` (kymmenen ulkoista linkkiä 200), sinceai2026-repo ja sen
video (1080x1920, 77,8 s, 15,7 MB), `github.com/pkorrrhonen-cmd/silent-context` julkinen,
sf3d.fi:n julkaistut huoneartikkelit ja `sf3d-ai-lab/media/publish/` renderöidyt videot.

**Löydetty, kolme merkittävää:**
1. **Jokainen tuntematon osoite vastasi 200:lla ja koko etusivulla** (94 886 tavua). `/favicon.ico`,
   `/apple-touch-icon.png` ja `/site.webmanifest` palauttivat HTML:ää. Soft 404 hakukoneelle, eikä
   sivustolla ollut kuvaketta missään selaimen välilehden ulkopuolella, koska ainoa favicon oli
   inline-SVG data-URI, jota ei voi hakea osoitteesta.
2. **adr.sws.015:n versiovahti ei ollut koskaan lauennut.** `check-site.mjs`:n regexistä olivat
   kadonneet kenoviivat jo sessiossa 4, eli kuvio ei voinut osua mihinkään. Seitsemän viikkoa
   mainissa. LESSONS 11.11.2026.
3. **Sivu oli seitsemän viikkoa jäljessä tuotetyöstä:** kaksi hackathontulosta, HomeTeam
   tuotannossa 10.10. alkaen, AvoQ ja SCC2 eivät näy sivulla, eikä uutisosiota ollut olemassa.

**Päätetty Petrin kanssa kolmessa laatikkokierroksessa** (`docs/design/review-2026-11.md`,
jokainen rivi tilalla): **sivusto lakkaa olemasta yksi sivu** (adr.sws.018). Etusivulle lyhyet
jutut ja uusi päivätty osio §04 Recent, esiteltävät asiat omille sivuilleen `/rooms/`,
`/reviewglass/`, `/silent-context/` ja `/hometeam/`, joista palataan painikkeella etusivulle.
Huonejärjestelmä kerrotaan tieteen nimillä (multi-agent debate, devil's advocate, dialectical
inquiry, LLM-as-a-judge, pre-registration, maximin), lähteenä Atlaksen
`ATLAS-HUONEET-KAR-ARV-20261031`; sanaa "Delphi" ei käytetä ilman lähdettä. Video kopioidaan
tänne ja pitkä evidenssi jää sf3d.fi:hin. Rakenteinen data nimeää tuotteet (adr.sws.019, muuttaa
18.9. päätöstä). HomeTeam saa oman laatikon §03:een. Tekniset korjaukset omaan PR:ään ensin.

**Tehty (PR A, index.html ei muutu):** `404.html`; `scripts/icons.py` ja sen tuotokset
(`favicon.ico` 16/32/48, `icon-192`, `icon-512`, `icon-maskable-512`, `apple-touch-icon`,
`site.webmanifest`) samasta aurinkomerkistä kuin inline-favicon; `_headers`-säännöt niille;
`sitemap.xml` lastmod 2026-09-20; versiovahti korjattu ja sille itsetesti samaan tiedostoon
(neljä osuvaa, neljä ei-osuvaa merkkijonoa); kaksi uutta CI-tarkistusta (sitemapin lastmod ja
kanoninen osoite, sivuston omien tiedostojen olemassaolo). `docs/SEED-v4.0.0.md` kirjoitettu,
`adr.sws.017`, `018` ja `019` kirjattu, ja `adr.sws.016` lisätty päätösindeksiin josta se puuttui.

**Tekstit (sama sessio, PR B:n osalta valmis):** ennen tekstejä luettiin hometeam-repo
(tuotannossa app.hometeam.fi 29.9. alkaen, mutta kirjautuminen vain sallituilla osoitteilla, joten
asteikon sana on In use eikä Live), todettiin SpectralForgen `BetaGatePage.tsx` yhä repossa
(closed beta pitää) ja verrattiin profiili-README sivuun: kuusi eroa, ei yhtään sivumuutosta,
listattu `copy-v4-pages.md`:n osaan F. Niistä yksi on vanha avoin asia, README nimeää työnantajan
ja kaksi sen sovellusta.

`docs/design/copy-v4-pages.md` kirjoitettu ja **PR B:n tekstit päätetty kolmessa laatikkokierroksessa
(23 kohtaa)**: §04 Recent -otsikko "What I have been building, with dates.", kaksi päivättyä
merkintää (Since AI 8.11., As Prescribed 18.10.), ei palkintorahaa eikä voittajien nimiä
etusivulle, HomeTeamin laatikko ReviewGlassin jälkeen tilalla "in use · my own family", ilman
linkkiä ja piirretyllä instrumentilla, navin kohta "Recent", og:image:alt otsikkona, ja kuusi
tuotetta joille tulee SoftwareApplication-merkintä (adr.sws.019 täydennetty).

**Ei tehty, seuraaviin sessioihin:** PR B etusivulle (tekstit valmiina), alasivujen tekstit omina
kierroksinaan, mediat (Since AI -videon uudelleenkoodaus 720x1280, huonevideon kopiointi, OG-kuva
per alasivu) ja yksi PR per alasivu. Järjestys on SEED v4.0.0 luvussa 8.

**Deploy:** PR #6 squash-mergattu 11.11.2026 19:43Z (`2aef4d2`) CI:n ollessa vihreä (Site checks ja
Cloudflare Pages). Ennen mergea preview `803057f6.sunrisesoftware-site.pages.dev` tarkistettu: 404-sivu
puhelin- ja työpöytäleveydellä, tuntematon osoite 404. Cloudflare Pages julkaisi noin 30 sekunnissa;
livestä todennettu: `/favicon.ico` 200 `image/vnd.microsoft.icon`, `/icon-192.png` ja
`/apple-touch-icon.png` 200 `image/png`, `/site.webmanifest` 200 `application/manifest+json`,
`/nonexistent-xyz.html` **404**, etusivu 200 ja `data-revised="2026-09-20"` ennallaan, sitemapin
`lastmod` 2026-09-20. Työ jatkuu 12.11.2026 PR B:stä.

## Sessio 5 (27.9.2026): SCC2:n asennuskuvakkeet /scc/-polkuun (ei sivumuutosta)

**Tehty:** SCC2-sovelluksen neljä asennuskuvaketta (192, 512, maskattava 512 ja 180 px
apple-touch-icon) kansioon `scc/` ja niille `_headers`-sääntö (välimuisti vuorokausi,
`Access-Control-Allow-Origin: *`). Syy: SCC2 on Cloudflare Accessin takana, ja Chrome hakee
asennuskuvakkeet ilman evästeitä, joten ne eivät voi olla sovelluksen omassa osoitteessa
(adr.sws.016, Petrin valinta 27.9.2026). Kuvakkeet tehdään scc2-repossa (`scripts/kuvakkeet.mjs`,
kuvake: kolikko ja numero 1 mustepohjalla, kaksoisviiva).

**Tarkistettu:** `index.html` ei muutu, joten alaviitteen päiväys ja `BUILD_INFO.updated` pysyvät;
`node scripts/check-site.mjs` vihreä.

## Sessio 4 (20.9.2026): tuoteversiot pois sivulta (adr.sws.015)

**Petrin havainto:** sivulla luki Luviamo v0.385, tuotannossa oli jo 0.388. Käsin kirjoitettu
versionumero vanhenee päivässä eikä mikään sivulla päivitä sitä, joten kaikki tuoteversiot
poistetaan. Pyyntö: etsi, listaa, poista yhtenä koontina.

**Löydetty ja listattu 8 kohtaa** (head, JSON-LD ja alt-tekstit puhtaat): heron metasolu
"Latest release · MasterForge 4.44 · 16 Sep 2026", tilarivit MasterForge v4.44, Luviamo v0.385,
Atlas v0.9, Virustutka v0.24, SpectralForge v2.0, ja Atlas-laudan piirretyt kortit "MasterForge ·
Starter v2" ja "Virustutka · v0.24". Yksi laatikkokierros (3 kysymystä): koonti hyväksytty,
metasolu vaihtuu "Email · pete@sunrisesoftware.app" (pysyvä fakta; Since 2024 olisi ollut kolmas
Est.-maininta), laudan kortit "MasterForge · free tier rebuilt" ja "Virustutka · autumn season".

**Tehty:** 8 korvausta index.html:ään, footer 20 Sep 2026. Tilarivit nyt "Live · paying customers
· 2024 →", "Live · 2026 →", "In use · 2026 →", "live", "closed beta"; päiväys jää, versio ei.
`check-site` kieltää `v1.2`-muotoiset merkkijonot ja "<tuote> 1.2" koko tiedostosta (kattaa myös
canvas-korttien datan); regex testattu positiivisilla ja negatiivisilla (CSS-luvut, "1335.90 pts",
`version="1.0"` eivät osu). Päätöstietue adr.sws.015 accepted, adr.sws.004 merkitty muutetuksi
("versio tai päiväys" → päiväys), sääntö SEEDiin (0, 4), CLAUDE.md:hen, copy-v3 (0.9, 2.4, 2.20,
2.27, 3.3, 3.36) ja apps-v3 (A.6 kortit). BUILD_INFO 5.0.2.

**Deploy:** PR #4 squash-mergattu, Cloudflare Pages deployasi; livestä todennettu data-revised 2026-09-20 ja ettei tarjoillussa HTML:ssä ole yhtään v1.2-muotoista tai "<tuote> 1.2" -merkkijonoa. Atlas sw-sivusto.STATUS v8 kirjoitettu OAuth-connectorilla.

## Sessio 3 (19.9.2026): palautekierros V5-livesivuun, 14 kohtaa päätöslaatikoilla

**Lähtökohta:** chat luki livesivun ja GitHub-profiilin tekstinä ja jätti Atlakseen palautteen
`SW-SIVUSTO-MSG-PALAUTE-V5` (art_cbd6dba3d59a4f8b): 5 vahvuutta, 14 korjauskohtaa kolmessa
luokassa (A ristiriidat sivun ja profiili-READMEn välillä, B tekniset, C tekstit) ja yksi
rakenteellinen huomio (jaetut faktat yhdestä lähteestä). Luettu OAuth-connectorin kautta.

**Tarkistettu ennen päätöksiä (ei muistista):** ReviewGlassin repo julkinen 18.9. 16:51Z,
Apache-2.0, BUILD_INFO sessio 4 pre-alpha; SpectralForgen live-appi näyttää käyttäjälle ilman
oikeutta "Closed Beta"-portin (`src/pages/BetaGatePage.tsx`), package.json 2.0.0; Luviamon video
5 118 732 tavua luviamo.appissa; Ultra Gravelin repo 0.1.0, livesivulla ei versionumeroa;
GitHub-profiili täytetty (nimi, bio, 2 julkista repoa, README bannerilla ja taulukolla); SF3D:n
vuodet: sivun 2006–2016 on korjattu arvo (LESSONS 17.9., check-site kieltää 2008), README sanoi
2008. Palautteen väitteistä yksi (A2) osoitti siis READMEen, ei sivuun.

**Päätetty Petrin kanssa kolmessa laatikkokierroksessa** (`docs/design/feedback-v5.md`, jokainen
rivi tilalla): ReviewGlass "Built for my own daily use. Open source, Apache-2.0." + repolinkki
laatikkoon; SpectralForge "closed beta · v2.0"; yksi tila-asteikko Live / In use / Closed beta /
Pre-alpha / Venture, versio heti tilan perään (Luviamo "Live · v0.385 · 2026 →", Atlas "In use ·
v0.9 · 2026 →"); MasterForge "paying customers · 2024 →" (Petri: vuosien pitää täsmätä yhtiöön,
2023 ei voi jäädä); kryokammion lukema "Lowest probe reading"; §01 kohta 03 sai toisen lauseen
"Patient data, audit trails and the security review are part of the product, not a layer added
afterwards."; Luviamon tagline nimeää työkaluluokat ("ideation, copy, visuals, scheduling,
publishing and measurement in one place"); 7 GHz -väite ankkuroitu ("And in 2026 no desktop
processor on sale…"); creed pysyy molempine lauseineen; Quaesitor pysyy poissa (päätetty 18.9.).
Tekniset: `#peek img` ja `#lightboxImg` saivat läpinäkyvän 1×1-paikkamerkin src:ksi; Luviamon
video kopioitu `media/luviamo-intro.mp4`; molemmat klipit `preload="none"`.

**Sivu muokattu yhdessä suunnittelun päätteeksi:** 14 korvausta `index.html`:ään, footer 19 Sep
2026, `check-site` vihreä (skripti kattaa nyt myös `media/`-viittaukset ja `poster`-attribuutit:
19 paikallista tiedostoa). Katsottu paikallisesti selaimessa: ReviewGlass-laatikko linkkeineen,
molemmat videot toistuvat näkyviin tullessaan `preload="none"`:lla, kryokammio puhelinleveydellä.

**Profiili-README** (`pkorrrhonen-cmd/pkorrrhonen-cmd`, eri repo, Petrin luvalla): SF3D 2006 to
2016 ja MasterForge paying customers since 2024, commit 8e190e8, pushattu. Työnantajan sovellusten
nimet READMEssä jäävät Petrin päätettäväksi (kohta 4).

**Rakenteellinen huomio kirjattu** `adr.sws.014`:ksi (proposed): sivun ja READMEn jakamat faktat
(tila, versio, alkuvuosi, lisenssi, url) yhdestä lähteestä, check-site vertaa sivua siihen ja
READMEn tuotetaulukko generoidaan siitä. Toteutus myöhemmin.

**Dokumentit:** copy-v3 rivit 1.9, 2.4, 2.20, 2.22, 2.27, 3.23, 3.24 (+3.24b linkki), 3.36, 4.8,
4.10; apps-v3 Luviamon lähde; SEED 3.4 (probe reading), 4 (tila-asteikko sääntöihin), 5.2
(video paikallinen), 7 (V5 live, palautekierros), 8 (next). `BUILD_INFO` 5.0.1, `updated`
19.9.2026, `sources_checked_2026_09_19`, `next` uusiksi (profiili-rivi sulkeutui).

**Deploy:** PR #2 squash-mergattu mainiin (9d85c02) Petrin pyynnöstä, Cloudflare Pages deployasi noin puolessa minuutissa; livestä todennettu data-revised 2026-09-19, muuttuneet tekstit ja molemmat klipit (206 range-pyyntöön). Petri: MasterForge 2024 on ok. Bearer-poisto A ajetaan päivän päätteeksi.

**Mobiilikorjaus (Petri puhelimelta: MasterForgen EQ oli vanha piirros kultaisilla palkeilla):** video oli `opacity:0` kunnes `canplay`, ja puhelin joka ei käynnistä `play()`-kutsua ilman elettä ei koskaan antanut sitä, joten alla oleva canvas-luonnos jäi näkyviin. Nyt video posterinsa (oikea EQ-ruutu) kanssa näkyy heti, `ready` tulee `playing`-tapahtumasta, ja toisto yritetään uudelleen ensimmäisellä kosketuksella, osoittimella tai vierityksellä sekä välilehden palatessa. Todennettu paneelin mobiiliemulaatiossa: posteri näkyy ilman toistoa, vieritys käynnistää klipin. PR #3.

**Atlas-yhteyden 401 selvitetty** (Petrin pyyntö): projektitason `.mcp.json` (24 repoa, pvm
9.8.2026) määrittelee `atlas`-palvelimen staattisella bearerilla `${ATLAS_MCP_TOKEN}`; muuttuja on
Windowsin käyttäjätason ympäristömuuttuja, jonka arvo ei enää vastaa MCP-workerin `MCP_TOKEN`-
secretiä; `~/.claude/settings.json` kytkee sen päälle (`enabledMcpjsonServers`). OAuth-connector
on toiminut koko ajan. Ehdotettu poisto (kaikki kolme paikkaa), ei ajettu ilman Petrin sanaa.

## Sessio 2 (18.9.2026 aamu): Petrin vastaukset Flow 1:een, Flow 2 rakennettu

**Petrin vastaukset:** sivu on pitkä ja harva, tiivistetään hieman; kuvan yläreuna häivytetään
paremmin; hover-esikatselu hyvä mutta kaksinkertaisena, eikä se saa seurata kursoria plus-painikkeen
lähellä; plus reagoi lähestymiseen kasvamalla; toiminnot houkuttelevia ja responsiivisia. Liike
riittää mutta animoidummin: sumuverho väistyy ja aurinko nousee valaisemaan kohtaa jota katsotaan;
navin aurinko "nerokas", pidetään. Meri hieman vaaleampi: seisot rannalla aamuauringossa.
Ylikellotus otsikkotasolla selvänä, kuvat ja lisätieto painikkeen takana kryokammiona, joka tuo
kylmän kontrastin lämpimään sivuun; otsikko kertoo heti että nesteheliumilla on kellottanut vain
kourallinen ihmisiä. Tuotteet interaktiivisemmiksi ja eläviksi: Luviamon esittelyvideo, MasterForgen
palkit liikkuvat, Virustutkan kartta värjäytyy, Ultra Gravelin reitti piirtyy, Somnuksessa kaavat
leijuvat. "Yksi vilkaisu ja ymmärrys syntyy lukematta mitään."

**Tehty:** `docs/mockups/flow-2.html` toteuttaa jokaisen kohdan (taulukko briefissä, luku "Round 3").
Uutta: lukuvalo (sky-kerroksen lämmin ellipsi hakeutuu luettavan osion otsikkoon), pysäköity
esikatselu (540 px, rivin oikeassa reunassa plussan vieressä), kasvava plus (0.62 → 1.4 lähestyessä),
rantagradientti ja auringon polku vedessä, kryokammio (kylmä paneeli, sumu-canvas, lukemat, nauha),
elävät tuotelaatat canvas-piirroksina (11 kpl) ja Luviamon oikea esittelyvideo (poster kopioitu
Luviamo-reposta, video striimataan luviamo.appista). Atlas-kaavion kontrasti korjattu. Mitattu
paneelissa: esikatselu asettuu rivin kohdalle, plus skaalautuu 1.36:een kursorin lähellä. Kaksi
korjattua vikaa: esikatselun sijainti laskettiin väärästä juuresta, ja `all:unset`-nappi katkaisi
CSS-muuttujan periytymisen (skaala nyt inline-transformina).

**Petrin luenta Flow 2:sta (aamupäivä):** miltei kaikki kohdallaan. Kolme korjausta: heroon enemmän
vaaleaa, punertava hehku peitti muotokuvan; kryokammion Close-nappi oli tekstin päällä; footerissa
kimallusviivat osuivat otsikoihin ja linkkeihin. Tekstisisältö ja piirretyt kuvat jätetään nyt
huomiotta, vain toiminnallisuus katsotaan; iso tekstiremontti tulee fonttivaiheen jälkeen.

**Korjattu ja mitattu paneelista:** orbit siirretty muotokuvan vasemmalle puolelle ja vaimennettu,
aamugradientti vaaleammaksi, lukuvalo pois herosta kokonaan, kursorivalo sammuu muotokuvan
sarakkeessa, muotokuvan yläreuna yhtyy paperiin; Close omalle riville kammion yläreunaan (ei
enää päällekkäin labelin tai otsikon kanssa); kimallukset vain vedessä tekstin yläpuolella
(100 px väli mitattuna), linkkien riviväli väljemmäksi.

**Muotokuva (Petri: "ihminen näkyy kokonaan"):** häivytysmaski ja multiply-sekoitus peittivät kasvot
ja katkaisivat pään. Ratkaisu: hahmo irrotettu studiotaustasta (`docs/mockups/media/petri-cutout.webp`,
175 kB; väriedellisyys + suurin yhtenäinen alue + pehmennetty reuna + alareunan häivytys, ei
erillistä mallia, skripti CHANGELOGin rivillä toistettavissa numpy/scipy/Pillow'lla). Herossa ei
enää maskia, peittoa eikä sekoitusta; takana pehmeä lämmin hehku, vartalo häipyy paperiin alhaalla,
parallax kevennetty ettei pää poistu kehyksestä.

**Hero kuitattu, fonttikierros aloitettu:** `docs/mockups/type-1.html` näyttää kuusi kirjasinparia
Flow 2:n heron ja yhden osion päällä samassa valossa; ylälaidan nauha vaihtaa parin ja labelien
tyylin (mono tai leipäfontti). Parit ja perustelut briefissä ("Type round"): 1 Newsreader + Albert
Sans (rauhallinen editoriaalinen serif), 2 Instrument Serif + Sans (kapea, persoonallinen),
3 Bricolage Grotesque + Figtree (groteski jolla on luonne), 4 Familjen Grotesk + Public Sans
(pohjoismainen, hiljainen), 5 Gloock + Golos (yksi rohkea ele otsikoissa), 6 Young Serif + Onest
(lämmin, käsintehdyn oloinen). Kaikki Google Fontsista, saatavuus tarkistettu. Kuvat pareittain ja
kaksi vertailuarkkia (herot, osiot).

**Fontti päätetty (adr.sws.012):** Petri valitsi parin 4, Familjen Grotesk + Public Sans: "ainoa
varteenotettava vaihtoehto, helppo lukea ja neutraali, sopii tähän hyvin". Viety Flow 2:een koko
sivun läpi: Familjen Grotesk 400 otsikoissa, tuotenimissä, säännöissä, §01:n lauseissa, ideologia-
lauseessa ja sähköpostissa; Public Sans 300–600 leivässä ja UI:ssa; JetBrains Mono labeleissa
toistaiseksi (mono vai sans päätetään erikseen, kytkin type-1.html:ssä). Kursiivia ei käytetä,
korostus värillä. Kaappaukset päivitetty.

**Tekstikeräys (Petrin pyyntö):** kaikki Flow 2:n tekstit kerätty yhdeksi numeroiduksi rakenteeksi
`docs/design/copy-v3.md`: 7 osaa (kehys, §01, §02, §03, SF3D ja kryokammio, §04, §05 ja footer,
sivun mukana kulkevat metat), jokainen tekstinpätkä omalla numerollaan ja tilalla (draft / OK / edit /
drop / later). Sovellusosiot merkitty `[apps]`, koska niiden joukko ja kuvaukset käydään erikseen
sovellusnäkymäremontissa; kal.app ja HomeTeam merkitty `drop` Petrin ohjeen mukaan (ei käytössä),
VitalTrack, sisäiset työkalut ja SpectralForge `later`. Otsikolle ja ideologialauseelle kolme
vaihtoehtoa. Muokkaus numero kerrallaan; kun kaikki on OK, tekstit ovat valmiit.

**Tekstilista käyty läpi kysymyslaatikoilla, 4 kohtaa kerrallaan (Petrin toive), 18.9. iltapäivä.**
Kaikki 7 osaa päätetty; 0 draft-riviä jäljellä, 7 `later`-riviä kuuluvat sovelluskierrokseen
(laattojen kuvatekstit, Atlas-kaavion labelit, Open-pilleri, alt-tekstit, rakenteinen data).
Keskeiset päätökset: otsikko "Understand the human first. Then build the better product for
them." (suunta: ohjelmistoja ihmisille, 20 vuotta ihmisten kanssa, ei koodausta kellarissa); lede
"The world is open. Wherever better software is needed, from audio to public health, I build it.";
Founder metarivillä; navi Products · Approach · Contact; §01 intro ilman "stably"-sanaa (ärsyttävä
suomalaiselle), ala 01 viestinnän ymmärryksellä, ala 04 ilman agentteja. **Rakennepäätös §02:** kaksi
ryhmää, Commercial products (MasterForge, Luviamo) ja Tools and research instruments (Somnus, Atlas);
**Quaesitor putoaa pois** (ei enää kehitetä, Somnus on tutkimusydin); Somnukseen AMD-maininta
tarkasti "AMD R9700 sample program · white paper in progress"; Atlas kuvataan projektinhallintana,
yhteistyönä, kirjastona ja lisämuistina, työn tukirakenteena. Spec-rivit ilman tekniikkanimiä
kaikissa tuotteissa. **§03 joukko:** Virustutka, Ultra Gravel, TilastoSilta, SF3D AI Lab, ReviewGlass,
Salpa Defence, SpectralForge (tuotanto, ei beta); pois Kalastus, HomeTeam, Quaesitor Security,
VitalTrack, sisäiset työkalut. SF3D: otsikko väitteenä, Petrin oma johdanto, nappi ilman
lämpötilaa. §04: "How the work gets done.", säännöt kokonaan uusiksi (ihminen ensin, järjestelmästä
paras irti, sameness is not a business model), ideologialause pidetään, menetelmäkohdat pidetään.
§05: "Let's talk." ja Petrin ydinajatus avoimuudesta. Footer ilman "Independent". Labelit mono.

**Välitarkistus (Petrin pyyntö): Flow 3** = Flow 2 päätetyillä teksteillä ja rakenteella
(`docs/mockups/flow-3.html`, kuvat työpöytä ja puhelin). 50 tekstivaihtoa, Quaesitor-laatta ja
viisi laatikkoa poistettu, Somnus-laatta ja SpectralForge-rivi lisätty, ryhmäotsikot §02:een.
Tarkistettu: yhtään pudotettua nimeä tai kiellettyä sanaa ei jäänyt runkoon. Laatat ja kuvat ovat
yhä paikanpitäjiä sovelluskierrokseen.

**Petrin luenta Flow 3:sta (ilta):** hyvällä mallilla; kaksi otsikkoa olivat jääneet minun
sanoikseni ilman yhteistä päätöstä (§02 "control plane" vanhasta Atlas-kuvauksesta, §03 "Smaller").
Käyty läpi: §02 "Products people pay for, and the instruments behind them.", §03 "More products,
tools and instruments." (instruments kattaa SpectralForgen kutsuttavana palveluna, Salpan ja labin).
Kryokammion teksti kirjoitettiin kokonaan uusiksi Petrin suunnasta: rajojen rikkominen, ennätykset
ja kilpailu, teknologian kehitys jonka teollisuus rakensi meidän takiamme (virransyötöt, markkinan
tuotteet), valmistajien edustaminen tapahtumissa, ja 7 GHz jota yksikään vakiona myytävä
pöytäkoneprosessori ei vieläkään saavuta. Helium −269 °C tekstissä, mitattu lukema −234 °C
lukemissa. Flow 3 päivitetty ja kuvat uusittu.

**Sovellusnäkymäremontti (ilta, kysymyslaatikoilla):** lista `docs/design/apps-v3.md`, kaikki kohdat
päätetty. §02-laatat: MasterForge = oikea Pro Master -EQ-tallenne loopilla (mainosvideotyön klippi,
12,5 s, 3,4 MB, kopioitu `docs/mockups/media/`); Luviamo = esittelyvideo, klikkaus toistaa äänellä;
Somnus = räkkipaneeli (kolmesta luonnoksesta `somnus-plate.html` valittu 3: GPU-mittarit ja elävä
työlista kuudella tehtävällä: audio separation, research funnel, Atlas compute, Salpa processor,
local inference, research engine "what Quaesitor did, now local"), Petrin linjaus: Somnus on
työjuhta ja suppilo vain yksi tehtävä; Atlas = työtilalauta (Projects, Waiting on, Decided,
kumppani, puhelin, kirjasto). Pilleri "Visit ↗". **Laatikoissa vain oikeaa tuotetta:** Virustutka
ja SpectralForge kaappaus molemmissa, Ultra Gravel reittikaappaus (Petri otti 18.9.: 67 km silmukka Tampereen ympäri, 816 m nousua, 79 % soraa; rajattu 16:9 laatikkoon ja esikatseluun), TilastoSilta ja
SF3D AI Lab kaappaukset, Salpa brändikäsikirjan logo (kopioitu `media/`) ja hoverilla "ACCESS
DENIED", ReviewGlass mockup tekstiruudusta (lasi ja lukukehikko sumennettujen palstojen päällä).
Kryonauha kahdeksan kuvaa, LN₂ ja Taiwan ensin. Rakenteinen data vain Organization ja Person.
OG-kuva: otsikko auringonnousupaperilla. Flow 4 katsotaan koko sivuna kerralla.

**Opit:** näytön ulkopuolinen canvas ei saa kokoa `getBoundingClientRect`istä taustavälilehdellä
ja rAF ei etene; korjattu piirtämällä ensimmäinen kehys heti ja ajastinvarmistuksella (somnus-plate,
flow-2, flow-3). Ultra Gravelin kartta-UI ei ohjaudu ulkoa (ei globaalia karttakahvaa, ei
reitti-URLia), joten aito reittikuva otetaan käsin.

**Flow 4 rakennettu** (`docs/mockups/flow-4.html`, 17 vaihtoa Flow 3:een): MasterForgen EQ-tallenne
loopilla (varaluonnos alla, häivytys kun klippi on valmis, toisto vain näkyvissä; kuvasuhde 3,9:1
rajautuu 16:10-kehyksessä keskikaistaan, joka näyttää käyrän ja spektrin), Luviamon video klikkaus
äänelle, Somnus-räkkipaneeli, Atlas-työtilalauta (kolme saraketta korteilla, kumppanin puhelin,
kirjastohylly), Visit-pillerit; laatikot: Virustutkan kartta, Petrin Ultra Gravel -reitti,
TilastoSilta ja sf3d.fi kaappaukset, ReviewGlass-mockup (sumennetut palstat, lukukehikko, lasi),
Salpan logo kuusenvihreällä ja ACCESS DENIED -leima hoverilla, SpectralForgen kuvakaappaus;
kryonauha uudessa järjestyksessä. Tarkistettu paneelista: klippi toistuu (1720×444), kaikki
canvasit piirtyvät, yksi muuttujavirhe (ReviewGlass) korjattu. Kuvat työpöytä ja puhelin.

**Flow 4 hyväksytty (Petri: "huima parannus edelliseen versioon, olemme valmiita"; huomio: EQ-säädön
kapea kaista klipissä on sivuseikka, laajempi tallenne voi korvata sen myöhemmin).** adr.sws.013.
**SEED v3.0.0 kirjoitettu** Flow 4:stä: pääversio (suunnan vaihto), sivuarkkitehtuuri V5, paletti A'
tokeneineen, typografia, sky ja valo (liikejärjestelmä), komponentit (hero, laatta, ryhmälabel,
laatikko, kryokammio, approach, ranta, lightbox, nauhat), elävät laatat ja piirretyt instrumentit,
sisältöindeksi copy-v3.md:hen, assetit sivulle, head ja SEO, suorituskyky, saavutettavuus, CI,
iteraatioloki ja seuraavat askeleet. SEED v2.0.0 ja v2.1.0-luonnos arkistoitu. CLAUDE.md ja README
päivitetty viittaamaan v3.0.0:aan; CLAUDE.md:n sivusäännöt päivitetty (SF3D kryokammiona, laatat
oikeaa tuotetta, spec-rivit ilman tekniikkanimiä, kysymyslaatikkomenetelmä).

**Sivu rakennettu (Petri: "tehdään vielä tuo").** `index.html` kirjoitettu Flow 4:stä (47 vaihtoa):
sivun assetit (muotokuva 880 ja 440 px WebP + PNG, laatikkokaappaukset WebP + JPG, EQ-klippi
`media/masterforge-eq.mp4` ja poster, Luviamon poster, Salpa-SVG, OG-kuva 1200×630 Bahnschrift-
sijaisfontilla, inline-SVG-favicon nousevalla auringolla); head (description, canonical,
theme-color, Open Graph, Twitter card, JSON-LD Organization + Person); oikeat linkit kaikkialle
(GitHub neljästi, tuotteet, sf3d.fi, mailto); alt-tekstit joka kuvalle; skip-linkki ja
focus-visible; `data-revised="2026-09-18"` footerissa. Korvatut kuvat poistettu (product-quaesitor,
-masterforge, -luviamo), studiomuotokuvan lähde siirretty `source-assets/`. **check-site vihreä.**
Paneelista: ei konsolivirheitä, 16/16 kuvaa latautuu, molemmat videot valmiina. Paino 5,2 MB, josta
3,4 MB on klippi joka latautuu vasta näkyvissä; HTML 91 kB. Kaappaukset `docs/mockups/v5-*.png`.
BUILD_INFO 5.0.0.

**Commit, PR ja deploy (Petri: "commit ja deploy / merge liveen").** Haara pushattu, PR #1 avattu.
Mainiin oli tullut 17.9. commit (perustajatiedot karsittu julkisiin faktoihin, lisenssi, repo
julkiseksi), joten sama linja tähän: koko repo skannattu ja työnantajan sovellusten nimet,
kumppanien etunimet ja muiden projektien sisäiset tilat poistettu kaikista jäljitetyistä
tiedostoista (yksi oli Atlas-laudan korttitekstissä script-lohkossa, jota CI ei tarkistanut;
kieltolista tarkistaa nyt koko tiedoston), arkistoidut SEEDit ja concept-v3 karsittu, README:n
lisenssikappale. Rebase mainin päälle (README-konflikti ratkaistu haaran versioon). CI vihreä,
Cloudflare Pages -esikatselu katsottu paneelista (ei virheitä, kuvat ja videot latautuvat,
puhelinleveys kunnossa). Squash-merge mainiin 18.9. 16:34 UTC. **V5 livenä** noin 40 s myöhemmin:
todennettu title, og:image, data-revised, assetit (muotokuva, klippi, OG, robots, sitemap) ja
turvaotsakkeet.

**Ketjun paketointi (Petri: "paketoidaan tämä ketju ja tehdään lopetusdokumentaatio").** Petri
huomasi, että päätösten pilkkominen neljän laatikon eriin tehosti päätöksentekoa: sivukysymykset
vähenivät ja päätös muotoutui vaihtoehtoja vertaillessa, ja pyysi tutkimaan ilmiötä ja kirjaamaan
työtavan Atlakseen muiden repojen käyttöön. Tutkittu (verkko): Hickin laki, valintaylikuorma
(Iyengar ja Lepper 2000), työmuistin nelosraja (Cowan 2001), päätösväsymys (Danziger 2011 ja sen
kritiikki), oletusvaihtoehdon vaikutus (Johnson ja Goldstein 2003), Raiffan hajota ja kokoa,
Delphi, yksi kysymys kerrallaan -lomakkeet. Menetelmällä ei ole yhtä vakiintunutta nimeä; perheen
nimeksi **päätöslaatikot**. Kirjoitettu `docs/design/decision-method.md` (mitä tehtiin, viisi
ilmiötä, nimi, ainoa virhe ja sen sääntö, seitsemän kohdan ohje muihin repoihin, lähteet) ja
`docs/SESSION-CLOSE-2026-09-18.md` (ketjun tulos, kierrokset, päätökset, opit, avoimet). Atlakseen
viety artefakti `SUNRISE-TYOTAPA-PAATOSLAATIKOT` (art_8b3182d865124b2e, v1, draft, system
sw-sivusto) OAuth-connectorin kautta; projektitason MCP-merkintä hylkää tokenin edelleen (401).
CLAUDE.md:n päätöslaatikkosääntö viittaa nyt menetelmädokumenttiin.

**Seuraava:** Petrin luenta livesivusta puhelimella ja työpöydällä; korjaukset uuteen haaraan
mainista. Atlas-ehdotukset, GitHub-profiili, Web Analytics, Lighthouse.
Aiemmin kirjattu seuraava askel oli: sovellusnäkymäremontti (elävät laatat, laatikkokuvat, Atlas-kaavio uuden kuvauksen mukaan,
joukon lopputarkistus), sitten SEED v3.0.0.

## Sessio 1, päätös (17.9.2026 myöhään illalla): Flow 1 on oikea suunta

**Petri:** "Erittäin hyvä. Hiotaan tätä huomenna ja vastaan kysymyksiin tarkemmin. Tämä mockup on
juuri oikea suunta." Kirjattu adr.sws.011:ksi. Kierros 2:n mockup `docs/mockups/flow-1.html` on
tästä eteenpäin sivun referenssi; sitä hiotaan yhdessä 18.9. alkaen, sitten fonttikierros, sitten
tekstit ja sisältö, sitten SEED v3.0.0 ja vasta sitten sivu.

**Session lopputila:** sivu, gitin kuvat ja sivun asset-tiedostot koskemattomia. Työpuussa
committoimatta: dokumentaatio, päätökset 001-011, CI-tarkistus, SEED v2.1.0 -luonnos, brief,
mockupit ja kuvat (`docs/mockups/`, mukaan lukien `shots/` live-sivuista) sekä työpuun kopio
muotokuvasta (`images/Petri.jpg`, ei stagettu) ja `.claude/launch.json` (paikallinen palvelin
paneelia varten, ei stagettu). Commit tehdään kun Petri sanoo. Atlas `sw-sivusto.STATUS` v3
kirjoitettu.

**Kuvakaappausten opit** (tallennettu myös `docs/mockups/README.md`): headless Edge palaa ennen
kuin kuva on kirjoitettu, joten skripti odottaa tiedoston valmistumista ennen profiilin poistoa;
paneeli lataa `file://`-sivun data-URL:na ilman kuvia, joten mockupit katsotaan paikallisen
palvelimen kautta (`python -m http.server 8765`); staattinen kaappaus on yksi korkea viewport,
joten `?static=1` poistaa vh-mitoitukset.

## Sessio 1, jatko 2 (17.9.2026 ilta): look-kierros 1 päätetty, kierros 2 (elementit, liike, flow)

**Petrin vastaukset** (adr.sws.010): A hieman C:hen; fontti vaihtuu (Fraunces on koukeroinen serif,
joka on nyt jokaisessa LLM-sivustossa; katsotaan erikseen), mono-labelit samassa; footer saumaton
siirtymä; muotokuva herossa reunat häivytettyinä; liikkuva hehku; ylipäänsä enemmän animaatiota,
hiirellä esiin vedettävät galleriat, parallax. Järjestys: väri, sitten elementit, liike ja flow,
sitten fontit ja tekstit, sisältö ohessa. Sivun pitää välittää: mielikuvitus on raja, rakenna ja
nauti maailmasta.

**Tehty:** paletti A′ ja kierros 2:n konsepti briefiin (sivu on yksi aamu: ensisäde ylhäällä,
selkeä aamupaperi keskellä, avomeri alhaalla). Kuvakaappaukset live-tuotteista laatikoita varten
(`docs/mockups/shots/`, `docs/mockups/shoot.py`). Kierros 2:n mockup `docs/mockups/flow-1.html`:
sky-kerros valon etenemisellä, liikkuva hehku ja kursoria seuraava lämpö, häivytetty muotokuva,
navin aurinko nousee vierityksen mukana, sanoittain nousevat otsikot, tuotelaatat parallaxilla,
elävä Atlas-kaavio, kabinetin laatikot (hover vetää, klikkaus avaa, raahattava nauha), SF3D
filminauhana (sijoitus auki), lähestymistavan säännöt ja ideologialause, sivu liukuu mereen.
Fontti tarkoituksella neutraali paikanpitäjä (DM Sans). `?static=1` kuvia varten.

## Sessio 1, jatko (17.9.2026 ilta): uusi ilmesuunta, look-kierros 1

**Petrin linjaus:** tumma teema on 2026 AI-sivustojen perusasia; Luviamon brändäys on perheen
paras eikä lue kielimallin tekemältä; sivusto suunnitellaan Sunrise-ajatuksella: lämmin paletti,
auringonnousu meren takaa (ensimmäiset säteet silmiin, lämpö kasvoille), Luviamon koivumetsän
tapaan tunnelmana, ei kuvina. Suunnan vaihto on SEED-pääversio (v3), ja se päätetään mockupeista.

**Tehty:** Luviamon ilme luettu lähteistä (SEED §10 ja §11, site-tokenit, app/theme.css, live-sivu):
vaalea pohja, Fraunces ilman kursiivia, DM Sans, yksi kultainen aksentti, valo-orbit ja loivat
gradientit, tumma vihreä vain navissa ja footerissa. Brief `docs/design/look-2026-09.md`: siirto
auringonnousuun (paperi, horisonttigradientti, aurinko-aksentti, meri-harmaansininen toissijaisena,
Fraunces + DM Sans + mono vain arkistolabeleissa) ja kuusi kysymystä. Look-kierros 1:
`docs/mockups/build-look.py` tuottaa kolme varianttia samasta näkymästä (A Ensisäde, B Lämpö
kasvoilla, C Aamu-usva meren yllä) ja kuvat työpöytä 1440 px ja puhelin 390 px headless Edgellä.
Muotokuva (`images/Petri.jpg`, kopio työpuussa, ei gitissä) herossa multiply-sekoituksella. Kuvat
lähetetty Petrille. Oppi: Edge headless tarvitsee oman `--user-data-dir`in, muuten käynnissä oleva
selain ottaa kutsun eikä kuvaa synny.

**Ei tehty:** sivua, SEED v3:a tai päätöksiä. Seuraava: Petrin luenta kuvista ja vastaukset
briefin kysymyksiin, sitten kierros 2 (yksi variantti koko sivun läpi).

## Sessio 1 (17.9.2026): dokumentaatio talon standardiin, sivun uudistus suunnitelmaksi

**Lähtötilanne.** Sivu on V4.5 (18.4.2026) eikä sitä ole muutettu sen jälkeen. Repo sisälsi
READMEn, SEED v2.0.0:n ja arkistokansion; ei CHANGELOGia, BUILD_INFOa, LESSONSia, päätöstietueita,
CLAUDE.md:tä eikä CI:tä. Atlaksen malli `sw-sivusto` kantoi kaksi ADR:ää joita repo ei.

**Petrin linjaukset sessiossa:** (1) dokumentaatio Atlaksen ja Luviamon tasolle; (2) kellotushistoria
vielä enemmän piiloon pieneksi sivuhuomioksi; (3) sivu peilataan nykytilaan, Atlas näkyviin
yhteistyön työkaluna (työtila ja Atlas Connect); (4) työnantajan sovelluksia ei näytetä ennen
erillistä lupaa; (5) ulkoasu tarkastellaan hackathon-vierailijan silmin (Since AI); (6) linkki
julkiseen GitHub-profiiliin samaan pakettiin; (7) **sivun muokkaukset vain yhdessä sovitusti ja
suunnittelun päätteeksi.**

**Tehty (dokumentaatio ja työkalut):**
- `CLAUDE.md`: työtavat, dokumenttien paikat, sivun säännöt (voimassa kun päätös hyväksytty),
  sessiorutiini, Atlas-peilaus, sääntö sivun yhteismuokkauksesta.
- `docs/decisions/`: adr.sws.001 ja 002 tuotu Atlaksesta repoon; 003 (historia sivuhuomioksi,
  ehdotettu muoto), 004 (päivätyt tilat, ehdotus), 005 (Atlas §02.4 ja piirretty kansi, ehdotus),
  006 (työnantajan sovellukset pidätetty, hyväksytty), 007 (GitHub-linkki, hyväksytty; osoite vahvistetaan),
  008 (React-siirtymä pois roadmapilta, ehdotus), 009 (dokumentaatiostandardi, hyväksytty).
- `docs/LESSONS.md`: kolme oppia (suhteellinen aikailmaus, jonossa ollut korjaus ilman paikkaa,
  Atlas tiesi enemmän kuin repo).
- `docs/BUILD_INFO.json`: tila, 17.9. tarkistetut lähteet tuotteittain, `next`-lista.
- `scripts/check-site.mjs` ja `.github/workflows/ci.yml`: riippuvuudeton tarkistus (kuvaviittaukset,
  head-metat, ei ajatusviivoja, kielletyt merkkijonot, footerin revisiopäivä = BUILD_INFO.updated,
  GitHub-linkin esiintymät). **Punainen V4.5:llä tarkoituksella**: portti kantaa uudistuksen säännöt.
- `docs/SEED-v2.1.0.md` (LUONNOS): tarkistettu nykytila, ulkoasukatselmus, ehdotettu sivuarkkitehtuuri
  V4.6, koko ehdotettu copy osioittain, tekniset lisäykset ja luku 7: Petrin päätettävät asiat.
- `README.md` uusittu talon muotoon (Status, Layout, Develop, Deploy, Documents).

**Tarkistettu 17.9.2026** (lähde ja päivä `BUILD_INFO.sources_checked_2026_09_17`): MasterForge
4.44.0 (16.9.), Quaesitor 2.13.27, Luviamo 0.385.0 tuotannossa (16.9.), SpectralForge 2.0.0,
Atlas 0.9.185 (sessio 135, 12.9.), Virustutka live, Ultra Gravel live, TilastoSilta live, sf3d.fi
live, ReviewGlass pre-alpha (17.9.), Salpa-demo tuotannossa (22.8.), Somnus (17.9.), Kalastus
(1.9.), Quaesitor Security sisäinen (20.8.). HEIJASTE ja BrightFeed: ei jälkeä missään repossa.
GitHub `pkorrrhonen-cmd`: 0 julkista repoa.

**Korjaus samana iltana (Petrin palaute):** ketju lähti liian lujaa: sessio alkoi kirjoittaa sivua ja
ehdotti SF3D-kuvien poistoa ennen kuin pelisäännöistä oli sovittu. Linjaukset: (a) sivua ei muokata
ennen kuin muutoksista on katsottu yhdessä mockup-kuvat; (b) SF3D:tä ei poisteta, sen rooli ja
näkyvyys suunnitellaan uudelleen (adr.sws.003 avoin, vaihtoehdot A/B/C SEED 4.4); (c) kysymyslista
(SEED luku 7) käsitellään vasta alkuselvitysten jälkeen; (d) `images/Petri.jpg` (16.8.2026) on tuotu
pääkansioon sivulla käytettäväksi, sijoitus mockupeista. Atlas-yhteys: session alussa raportoitu 401 koski projektitason
MCP-määritystä ("atlas", staattinen bearer-otsake, jonka palvelin hylkää; OAuth-varapolku ei
käynnisty kun otsake on asetettu). Claude.ai:n OAuth-connector "Atlas" oli koko ajan yhdistetty (30
työkalua); sessio luki virheilmoituksen väärin. Atlas luetaan connectorin kautta.

**Atlas luettu 17.9. illalla (connector):** kokonaiskuva v3 (6.9.2026), kaikkien 20 järjestelmän
statukset ja sivuston työtila. Erot paikallisiin tarkistuksiin `BUILD_INFO.atlas_read_2026_09_17`:
Quaesitor tuotannossa 2.13.34 (checkout jäljessä), Virustutka v0.24.0 ja liikennevalo määritelty
uudelleen, TilastoSilta v2 odottaa cutoveria, Luviamon laskutus livenä 15.8. alkaen, MasterForgen
Atlas-status on repoa jäljessä, Somnus-boksi alhaalla komponenttivaihtoa varten. Sivuston oma
status oli v1 26.7.2026 ja kantoi odottavan raiteen: **sivustogeneraatio Atlaksen STATUS-datasta**
(SEED 5.5 vaihtoehtona käsin ylläpidetyille päivätyille tiloille). Työtilassa ei ollut opasta,
aikajanaa, päätöksiä eikä viestejä. Kokonaiskuva nimeää Since AI:n jo Atlaksen puolella.
`sw-sivusto.STATUS` v2 kirjoitettu 17.9. illalla; ADR-ehdotukset Atlakseen yhtenä kierroksena kun
suunnitelma on sovittu.

**Ei tehty, tarkoituksella:** `index.html`, `images/`, OG-kuva, `_headers`, `robots.txt`,
`sitemap.xml`. Ne kuuluvat sivun pakettiin, joka muokataan yhdessä suunnittelun päätteeksi.
`sw-sivusto.STATUS` peilataan connectorin kautta alkuselvitysten päätteeksi (`next`).

## Historia ennen sessiota 1 (SEED v2.0.0:n iteraatiolokista)

- V1 (2024 Q4): SaaS-tyylinen yhden sivun landing, neljä tuotekorttia. Julkaistu, vanhentui.
- SEED v1.0 (25.3.2025): uudistuksen suunnittelu alkoi.
- V2, V3, V3 revised (16.4.2026): editoriaalinen sävy, eri fontit; hylätty tai korvattu.
- V4 (17.4.2026): Observatory × Atelier, Fraunces + Inter, cabinet dark, §-osiot. Suunta vahvistettu.
- V4.1 - V4.4 (17.4.2026): neljä alaa, SF3D-kuvat, proof rail, lightbox.
- **V4.5 (18.4.2026): tuotekannet, SpectralForge featured. LUKITTU.** Initial commit bc3e463.
- Kesäkuu 2026: tuotanto Cloudflare Pagesin Git-integraatioon, domain siirretty (todennettu 13.6.2026).
