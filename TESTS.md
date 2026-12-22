# Zadání testů AI

Nazev vygenerovaneho souboru: cislotestu_pouzijitymodel_nazetestu.html
Napriklad 1_claude5.6_starship.html

## Prvni test - starship

Vytvoř jeden samostatný HTML soubor (starship.html) s realistickou 3D animací startu rakety Starship a následného návratu prvního stupně Super Heavy, který zachytí ramena startovací věže. Má to působit jako živý přenos, ne jako kreslená animace nebo hra.

TECHNIKA
- Three.js (WebGL) z CDN, vše ostatní v jednom souboru, bez externích modelů, textur a videí. Vše generuj procedurálně.
- Oheň, kouř a pára: GPU částice nebo volumetrické shadery, ne jednoduché kruhy či sprity s viditelnými okraji.
- HDR, tone mapping (ACES), bloom, stíny, atmosférický opar.
- Cíl 60 FPS na běžném notebooku, při poklesu automaticky sniž počet částic.
- Celý let řiď jednou časovou osou: poloha, rychlost, motory, kamery i telemetrie se počítají ze stejného času T.

MODEL (ve správném měřítku, podle letu Flight 5)
- Sestava asi 121 m: Super Heavy asi 71 m, Starship asi 50 m, průměr 9 m.
- Nerezový plášť s odlesky, svary a námrazou, černé tepelné dlaždice na jedné straně lodi, klapky, mezistupňový prstenec, 4 roštová kormidla.
- 33 motorů: 3 uprostřed, 10 v prostředním a 20 ve vnějším kruhu. Každý lze zapnout samostatně.
- Příhradová věž asi 146 m s dvojicí pohyblivých ramen, startovní stůl, nádrže, ploché pobřeží a moře. Světlo krátce po východu slunce.

PRŮBĚH (reálné časy, přibližné)
- T-0:10  odpočet, odpařování, spuštění vodní clony
- T-0:03  postupný zážeh motorů, mohutný oblak páry a prachu do stran
- T+0:00  pomalý, těžký odlepený start, otřesy kamery
- T+1:02  maximální dynamický tlak, kondenzační oblak kolem trupu
- T+2:35  vypnutí většiny motorů, výška asi 65 km, rychlost asi 5 200 km/h
- T+2:41  oddělení za chodu: loď zažehne 6 motorů ještě před odpojením
- T+2:48  otočení stupně a zpětný zážeh 13 motorů, do asi T+3:41
- T+3:45  odhození mezistupňového prstence, pak volný pád řízený roštovými kormidly
- T+6:33  přistávací zážeh asi 1 km nad zemí: 13 motorů, potom jen 3
- T+6:56  stupeň se bočně přisune k věži, téměř se zastaví, ramena se sevřou a zachytí ho pod roštovými kormidly. Motory zhasnou, zůstane dohořívající plamen a kouř.
Nudné úseky zrychli, aby celek trval asi 2,5 minuty. Start, oddělení a zachycení nech v reálném čase. Při zrychlení zobraz násobek rychlosti.

FYZIKA A VZHLED
- Plynulé zrychlování, setrvačnost a náklony. Žádné skoky ani lineární pohyb.
- Plamen motorů na metan: jasné, bíložluté až oranžové jádro s modrofialovým nádechem a rázovými diamanty. S výškou se výrazně rozšiřuje a průsvitní.
- Obloha s výškou přechází z modré do černé, je vidět zakřivení Země.
- Kouř se odráží od země, valí se do stran, unáší ho vítr a osvětlují ho plameny.

KAMERY (automatický střih jako v přenosu)
- Celkový záběr rampy, detail motorů, sledovací teleobjektiv ze země s chvěním a tetelením vzduchu, palubní kamera na stupni mířící dolů, kamera na věži při zachycení.
- Lehké zrno, změny expozice při zážehu, nedokonalé sledování cíle.

GRAFIKA PŘENOSU
- Dole poloprůhledný pruh: čas T+, rychlost v km/h, výška v km, stav paliva LOX a CH4 a schéma motorů, kde svítí právě běžící, zvlášť pro stupeň a loď.
- Časová osa s událostmi a krátké české popisky fází letu.
- Vlastní návrh grafiky, žádná loga ani názvy firem.

ZVUK
- Syntetizovaný přes Web Audio: hluboké dunění a praskání motorů, zpoždění podle vzdálenosti kamery, sonický třesk před přistáním. Spustí se až po kliknutí na „Spustit přenos“.

OVLÁDÁNÍ
- Pauza, restart, posun po časové ose, ruční volba kamery, vypnutí zvuku, celá obrazovka. Funkční i na mobilu.

POSTUP A KONTROLA
1. Nejdřív časová osa a fyzika, potom modely, efekty, kamery a nakonec grafika se zvukem.
2. Stránku otevři v prohlížeči a pořiď snímky v T-0:02, T+0:08, T+1:02, T+2:42, T+3:00, T+6:40 a T+6:56.
3. Snímky kriticky porovnej s tím, jak vypadá skutečný přenos, a oprav nejslabší místa. Zopakuj to alespoň třikrát.
4. Ověř, že v konzoli nejsou chyby, motory ve schématu odpovídají plamenům a stupeň při zachycení neprochází věží ani rameny.

Odevzdej hotový soubor bez zástupných částí a poznámek TODO.

