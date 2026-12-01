Vuorovahti

Vuorovahti on kuvitteellisen siivousyrityksen työnjohtajalle tehty demo. Sen avulla voi tarkastella päivän työvuoroja ja käsitellä kattamattoman vuoron sijaisuutta.

Demo: https://vuorovahti-shift-beacon.lovable.app/
Lähdekoodi: https://github.com/RasseMyoh/vuorovahti-shift-desk

Ratkaistu ongelma

Kun siivooja ilmoittaa poissaolosta, työnjohtajan pitää löytää vuorolle sopiva sijainen ilman päällekkäisiä varauksia. Demo näyttää, miten kattamaton vuoro voidaan osoittaa vapaalle ja tehtävään sopivalle työntekijälle sekä miten sopimaton valinta estetään.

Toiminnallisuudet

- Päivän työvuorojen, työntekijöiden ja vuorotilanteen tarkastelu.
- Kattamattoman vuoron valinta ja sijaisehdokkaiden näyttäminen.
- Sijaisten sopivuuden tarkistus saatavuuden, tehtävän osaamisvaatimuksen ja päällekkäisten vuorojen perusteella.
- Sopivan sijaisen valinta ja vahvistaminen.
- Päällekkäisen tai muuten sopimattoman sijaisen valinnan estäminen.
- Vuoron tekijän ja tilan päivitys uudelleenjaon jälkeen.
- Tapahtumalokin päivitys onnistuneen uudelleenjaon yhteydessä.
- Esimerkkidatan palauttaminen alkuperäiseen tilaan.

Oma toteutukseni

Käytin Lovablea käyttöliittymän rungon luomiseen. Toteutin ja kytkin itse TypeScriptillä vuoron uudelleenjaon: päällekkäisten vuorojen tarkistuksen, sijaiskelpoisuuden arvioinnin ja vuoron tietojen päivittämisen. Lisäksi kytkin työnkulun käyttöliittymän valintoihin, yhteenvetolukuihin ja tapahtumalokiin.

Teknologiat ja rajaukset

Projekti käyttää Reactia ja TypeScriptiä. Demo käyttää kuvitteellista esimerkkidataa eikä yhdisty oikeisiin henkilötietoihin, yritysjärjestelmiin tai ulkoisiin palveluihin. Muutokset säilyvät demossa selaimen nykyisen istunnon ajan; esimerkkidatan palautus tai sivun uudelleenlataus palauttaa lähtötilanteen.

Testaus

Kokeilin demossa käsin seuraavat tilanteet:

- Sopivan sijaisen valinta ja kattamattoman vuoron uudelleenjako.
- Päällekkäisen vuoron omaavan ehdokkaan estyminen.
- Vuoro, jolle sopivaa sijaista ei löydy.
- Esimerkkidatan palauttaminen uudelleenjaon jälkeen.

Demo käyttää vain fiktiivisiä nimiä, asiakkaita ja työvuoroja.

Rajaukset: Sijaisuuden valinta ja vahvistus toimivat, mutta poissaolon merkitseminen käyttöliittymästä ei ole toteutettu.
