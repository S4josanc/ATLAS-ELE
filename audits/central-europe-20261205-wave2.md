# AtlasELE: Berlín y Austria, segundo lote del 5 de diciembre de 2026

## Alcance y recuentos

El lote incorpora 169 registros de centros con oferta documentada de español: 150 en Berlín y 19 en Austria. La base es el inventario real del navegador de la versión `5de955aea8d51e0091d626121d52241fe67e074a`: 9.167 registros, incluidos 85 de Alemania y 33 de Austria. La incorporación prevista deja 9.336 registros, 235 en Alemania y 52 en Austria. Son recuentos del mapa; no certifican el número mundial de instituciones físicas distintas.

Cada alta tiene un identificador escolar oficial, una web comprobada, dirección postal y evidencia primaria de español. Se representa una institución en su sede principal, no cada programa ni todas sus sedes. Una asignatura optativa o una oferta del directorio no garantiza que un grupo concreto esté abierto en todos los cursos.

## Berlín: revisión completa del alcance seleccionado

La búsqueda parte del [filtro de español del directorio educativo de Berlín](https://www.bildung.berlin.de/Schulverzeichnis/SchulListe.aspx?IDSprache=5), con el curso 2026/27 seleccionado. Se revisaron todos los perfiles de secundaria general y superior identificados en ese filtro, incluidos los programas de secundaria profesional. El alcance no comprende todos los tipos escolares del directorio ni el conjunto de Alemania.

| Etapa | Cantidad |
| --- | ---: |
| Perfiles devueltos por el filtro | 196 |
| Perfiles de tipos fuera del alcance seleccionado | 15 |
| Perfiles de secundaria revisados | 181 |
| Repeticiones de programa consolidadas por BSN | 3 |
| Identificadores BSN distintos revisados | 178 |
| Centros ya presentes en AtlasELE | 17 |
| Altas aceptadas | 150 |
| Casos excluidos o pendientes de resolver | 11 |

El [registro de decisiones](central-europe-20261205-wave2-decisions.json) conserva el estado de cada BSN y los 15 perfiles fuera de alcance. Las fichas oficiales acreditan español; el registro geográfico por sí solo no lo acredita. El PDF general que sirve actualmente el directorio corresponde a 2027/28 y no se utiliza para atribuir oferta actual de español.

Las coordenadas se unen por BSN al [WFS de escuelas del Geoportal de Berlín](https://gdi.berlin.de/services/wfs/schulen?service=WFS&version=2.0.0&request=GetFeature&typeNames=schulen:schulen&outputFormat=application/json&srsName=EPSG:4326), curso 2026/27. Se mantienen los puntos originales de la sede principal. La precisión `address` indica una sede con domicilio identificado; no supone una entrada levantada sobre el terreno.

### Centros de Berlín incorporados

La web del nombre es el destino oficial comprobado. La ficha enlazada documenta español y la identidad escolar; las correcciones de dirección y enlaces se detallan más abajo y en el registro de decisiones.

| BSN | Centro y web | Dirección postal | Español: ficha oficial |
| --- | --- | --- | --- |
| 01B01 | [OSZ Banken, Immobilien und Versicherungen](https://www.osz-biv.de) | Alt-Moabit 10, 10557 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30373) |
| 01B03 | [OSZ Kommunikations-, Informations- und Medientechnik](https://www.oszkim.de/wp/) | Osloer Straße 23, 13359 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30382) |
| 01K02 | [Ernst-Schering-Schule](https://ernst-schering-schule.de/) | Lütticher Straße 47, 13353 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30694) |
| 01K03 | [Ernst-Reuter-Schule](https://www.ersberlin.de) | Stralsunder Straße 57, 13355 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30518) |
| 01K04 | [Heinrich-von-Stephan-Gemeinschaftsschule](https://hvs-schule-berlin.de) | Neues Ufer 6, 10553 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30357) |
| 01K06 | [Herbert-Hoover-Schule (Integrierte Sekundarschule)](https://www.hhs-berlin.de) | Pankstraße 18, 13357 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30401) |
| 01P16 | [Berlin Metropolitan School (Integrierte Sekundarschule)](https://metropolitanschool.com/) | Linienstraße 122, 10115 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30120) |
| 01P18 | [Bilinguale Schule Phorms Berlin Mitte](https://berlin-mitte.phorms.de) | Ackerstraße 76, 13355 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30407) |
| 01P22 | [Berlin Cosmopolitan School](https://www.cosmopolitanschool.de/de/) | Rückerstraße 9, 10119 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=29975) |
| 01P23 | [Evangelische Schule Berlin Zentrum (Gemeinschaftsschule)](https://www.ev-schule-zentrum.de) | Wallstraße 32, 10179 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30311) |
| 01Y07 | [Französisches Gymnasium](https://www.fg-berlin.eu) | Derfflingerstraße 7, 10785 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30362) |
| 01Y12 | [Gymnasium Tiergarten](https://gymnasium-tiergarten.de/) | Altonaer Straße 26, 10555 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31104) |
| 02B02 | [Hans-Böckler-Schule (OSZ Konstruktionsbautechnik)](https://www.osz-kt.de/) | Lobeckstraße 76, 10969 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30599) |
| 02B04 | [OSZ Handel 1](https://www.oszhandel.de) | Wrangelstraße 98, 10997 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30583) |
| 02K01 | [Ellen-Key-Schule](https://ellen-key-schule.de/) | Rüdersdorfer Straße 20, 10243 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30231) |
| 02K04 | [Bergmannkiez-Gemeinschaftsschule](https://bergmannkiez-gemeinschaftsschule.de) | Gneisenaustraße 7, 10961 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30590) |
| 02K05 | [Schule am Königstor (Integrierte Sekundarschule)](https://www.schuleamkoenigstor.de) | Weinstraße 3, 10249 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30513) |
| 02K07 | [Georg-Weerth-Schule](https://www.georg-weerth-schule.de) | Eckertstraße 16A, 10249 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30411) |
| 02K08 | [Refik-Veseli-Schule (Integrierte Sekundarschule)](https://refik-veseli-schule.eu/) | Skalitzer Straße 55, 10997 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30759) |
| 02K09 | [Albrecht-von-Graefe-Schule (Integrierte Sekundarschule)](https://www.albrecht-von-graefe-schule.de) | Graefestraße 85, 10967 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30905) |
| 02K10 | [Ferdinand-Freiligrath-Schule (Integrierte Sekundarschule)](https://www.ferdinand-freiligrath-schule.de) | Bergmannstraße 64, 10961 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30227) |
| 02P07 | [Campus Berufsbildung e.V.](https://www.campus-berlin.de/friedrichstrasse/) | Friedrichstraße 231, 10969 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30340) |
| 02Y05 | [Dathe-Gymnasium](https://www.dathe-gymnasium.de) | Helsingforser Straße 11, 10243 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30230) |
| 02Y07 | [Robert-Koch-Gymnasium](https://www.robert-koch-gymnasium.berlin) | Dieffenbachstraße 60, 10967 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30587) |
| 03K01 | [Kurt-Schwitters-Schule](https://www.kurt-schwitters.schule) | Greifswalder Straße 25, 10405 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31023) |
| 03K03 | [Konrad-Duden-Schule (Integrierte Sekundarschule)](https://www.isskd.de) | Rolandstraße 35, 13156 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30515) |
| 03K04 | [Gustave-Eiffel-Schule](https://www.gustave-eiffel-schule.de/index.php) | Hanns-Eisler-Straße 78, 10409 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30678) |
| 03K05 | [Heinz-Brandt-Schule](https://www.heinz-brandt-schule.de/) | Langhansstraße 120, 13086 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30597) |
| 03K06 | [Reinhold-Burger-Schule](https://www.reinhold-burger-schule.de) | Neue Schönholzer Straße 32, 13187 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30606) |
| 03K08 | [Hagenbeck-Schule](https://hagenbeck-schule.de/) | Gustav-Adolf-Straße 60, 13086 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30598) |
| 03K11 | [Wilhelm-von-Humboldt-Gemeinschaftsschule](https://wvh-gemeinschaftsschule.de) | Erich-Weinert-Straße 70, 10439 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30558) |
| 03P03 | [Schulen Christburg Campus Prenzlauer Berg](https://www.corrie-ten-boom-schule.de/) | Christburger Straße 14, 10405 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30877) |
| 03P10 | [Katholische Theresienschule (Gymnasium)](https://theresienschule.de/) | Behaimstraße 29, 13086 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30656) |
| 03P13 | [Freie Schule Pankow (Integrierte Sekundarschule)](https://www.freie-schule-pankow.de) | Grabbeallee 66, 13156 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30808) |
| 03P20 | [SchuleEins (Gemeinschaftsschule)](https://pankower-fruechtchen.de/schuleeins/) | Berliner Straße 120, 13187 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30191) |
| 03P22 | [Klax International School (Gemeinschaftsschule)](https://klax.de/de/schule) | Neumannstraße 13A, 13189 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31041) |
| 03P28 | [Platanus Schule Berlin (Gemeinschaftsschule)](https://www.platanus-schule.de) | Berliner Straße 12, 13187 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30734) |
| 03P30 | [Freie Waldorfschule am Prenzlauer Berg](https://www.waldorfschule-am-prenzlauer-berg.de/) | Gürtelstraße 16, 10409 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31081) |
| 03P32 | [Montessori-Gemeinschaftsschule Berlin Buch](https://www.montessori-berlin-buch.de) | Wiltbergstraße 90, 13125 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31124) |
| 03P37 | [Berlin Bilingual School (Integrierte Sekundarschule)](https://berlin-bilingual-school.de/en) | Granitzstraße 38A, 13189 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31205) |
| 03Y04 | [Heinrich-Schliemann-Gymnasium](https://hsg-berlin.de/) | Dunckerstraße 64, 10439 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30511) |
| 03Y10 | [Rosa-Luxemburg-Gymnasium](https://www.rosa-luxemburg-gymnasium.de) | Kissingenstraße 12, 13189 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30650) |
| 03Y15 | [Max-Delbrück-Gymnasium](https://max-delbrueck-gymnasium.de) | Kuckhoffstraße 2, 13156 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30649) |
| 04A08 | [Sportschule im Olympiapark - Poelchau-Schule](https://www.sportschule-olympiapark.de) | Prinz-Friedrich-Karl-Weg 1, 14053 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30999) |
| 04B02 | [Hans-Litten-Schule (OSZ Recht und Wirtschaft)](https://www.hans-litten-schule.de/) | Danckelmannstraße 26, 14059 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30982) |
| 04B05 | [Anna-Freud-Schule (OSZ Sozialwesen)](https://www.anna-freud-osz.de) | Halemweg 22, 13627 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30158) |
| 04K02 | [Friedensburg-Schule](https://www.fosberlin.eu/home/) | Goethestraße 8, 10623 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30252) |
| 04K03 | [Robert-Jungk-Schule](https://www.robert-jungk-oberschule.de/) | Sächsische Straße 58, 10707 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30498) |
| 04K05 | [Paula-Fürst-Schule (Gemeinschaftsschule)](https://paula-fuerst-gemeinschaftsschule.de/) | Sybelstraße 20, 10629 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30774) |
| 04K06 | [Schule am Schloss (Integrierte Sekundarschule)](https://www.schuleamschloss.de/) | Schloßstraße 55A, 14059 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30250) |
| 04P04 | [Katholische Schule Liebfrauen (Gymnasium)](https://ksliebfrauen.de) | Ahornallee 33, 14050 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30753) |
| 04P20 | [Rackow-Schulen Berlin](https://rackow-schulen.de/berlin/) | Fasanenstraße 81, 10623 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30886) |
| 04P24 | [Moser-Schule - Schweizer Gymnasium](https://www.moserschule.de/de) | Badenallee 31, 14052 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30300) |
| 04P41 | [Freudberg-Gemeinschaftsschule](https://www.freudbergschule.org/) | Bundesallee 35, 10717 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31213) |
| 04Y03 | [Sophie-Charlotte-Gymnasium](https://scgberlin.de/) | Sybelstraße 2, 10629 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30758) |
| 04Y04 | [Gottfried-Keller-Gymnasium](https://www.gks-berlin.de/) | Olbersstraße 38, 10589 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30534) |
| 04Y05 | [Herder-Gymnasium](https://www.herder-gymnasium.eu) | Westendallee 45, 14052 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30228) |
| 04Y07 | [Friedrich-Ebert-Gymnasium](https://feoberlin.de) | Blissestraße 22, 10713 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31079) |
| 05B01 | [OSZ TIEM (Technische Informatik, Industrieelektronik und EnergieManagement)](https://www.osztiem.de) | Goldbeckweg 8, 13599 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30389) |
| 05K01 | [Martin-Buber-Oberschule (Integrierte Sekundarschule)](https://martin-buber-oberschule.de/) | Im Spektefeld 33, 13589 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30672) |
| 05K02 | [Carlo-Schmid-Oberschule (Integrierte Sekundarschule)](https://www.carlo-schmid-oberschule.de) | Lutoner Straße 15, 13581 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30674) |
| 05K03 | [Bertolt-Brecht-Oberschule (Integrierte Sekundarschule)](https://www.brecht-oberschule.de/) | Wilhelmstraße 10, 13595 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30404) |
| 05K04 | [Heinrich-Böll-Oberschule (Integrierte Sekundarschule)](https://boell-schule.de) | Am Forstacker 9, 13587 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30675) |
| 05K05 | [B.-Traven-Gemeinschaftsschule](https://www.btg-schule.de) | Recklinghauser Weg 26, 13583 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30405) |
| 05K06 | [Wolfgang-Borchert-Schule (Integrierte Sekundarschule)](https://borchertschule-spandau.de) | Blumenstraße 13, 13585 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31056) |
| 05K07 | [Schule an der Jungfernheide (Integrierte Sekundarschule)](https://www.schule-an-der-jungfernheide.de/) | Lenther Steig 1, 13629 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31057) |
| 05K08 | [Schule an der Haveldüne (Integrierte Sekundarschule)](https://havelduene.berlin/) | Jaczostraße 53, 13595 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31058) |
| 05Y01 | [Freiherr-vom-Stein-Gymnasium](https://steingymnasium.de/) | Galenstraße 40, 13597 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31059) |
| 05Y02 | [Kant-Gymnasium](https://www.kant-gymnasium-berlin.de/) | Bismarckstraße 54, 13585 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31060) |
| 05Y03 | [Margot-Friedländer-Gymnasium](https://mfgym.de/) | Am Landschaftspark Gatow 40, 14089 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30685) |
| 05Y04 | [Carl-Friedrich-von-Siemens-Gymnasium](https://cfvsiemens.de/) | Jungfernheideweg 79, 13629 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31061) |
| 06B02 | [Louise-Schroeder-Schule (OSZ Bürowirtschaft und Verwaltung)](https://www.osz-louise-schroeder.de) | Lippstädter Straße 9, 12207 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30023) |
| 06K02 | [Wilma-Rudolph-Schule (Integrierte Sekundarschule)](https://www.wilma-rudolph.de) | Am Hegewinkel 2A, 14169 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=29955) |
| 06K03 | [Kopernikus-Schule (Integrierte Sekundarschule)](https://kopernikus-oberschule.de/) | Lepsiusstraße 24, 12163 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30017) |
| 06K04 | [Bröndby-Schule (Integrierte Sekundarschule)](https://www.broendby.de/de/) | Dessauerstraße 63, 12249 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30018) |
| 06K08 | [Max-von-Laue-Schule](https://max-von-laue-oberschule.de/) | Dürerstraße 27, 12203 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30178) |
| 06K10 | [Helene-Lange-Schule (Integrierte Sekundarschule)](https://www.helene-lange-schule-steglitz.de) | Lauenburger Straße 110, 12169 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31113) |
| 06K11 | [Anna-Essinger-Gemeinschaftsschule](https://aegs.de) | Tietzenweg 101, 12203 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31201) |
| 06P06 | [Königin-Luise-Stiftung](https://www.koenigin-luise-stiftung.de/) | Podbielskiallee 78, 14195 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=29971) |
| 06P11 | [Private Kant-Schule](https://www.kant-oberschule.de/) | Körnerstraße 11, 12169 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30148) |
| 06P13 | [Gemeinschaftsschule nach der Pädagogik Berthold Ottos](https://berthold-otto-schule.de) | Holbeinstraße 21, 12203 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30958) |
| 06P20 | [Freie Schule Anne-Sophie Berlin](https://www.freie-schule-anne-sophie.de/de/berlin/start_b/start_b.php) | Clayallee 328, 14169 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31089) |
| 06Y01 | [Schadow-Gymnasium](https://schadow-gymnasium-berlin.de) | Beuckestraße 27, 14163 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=29932) |
| 06Y02 | [Droste-Hülshoff-Gymnasium](https://droste-berlin.de) | Schönower Straße 8, 14165 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=29933) |
| 06Y04 | [Dreilinden-Gymnasium](https://dreilinden-gymnasium.de/) | Dreilindenstraße 49, 14109 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=29952) |
| 06Y06 | [Beethoven-Gymnasium](https://www.beethoven-gymnasium.eu/) | Barbarastraße 9, 12249 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30179) |
| 06Y07 | [Paulsen-Gymnasium](https://www.paulsen-gymnasium.de/) | Gritznerstraße 57, 12163 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30171) |
| 06Y08 | [Hermann-Ehlers-Gymnasium](https://hermann-ehlers-schule.de) | Elisenstraße 3, 12169 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30181) |
| 06Y09 | [Fichtenberg-Gymnasium](https://www.fichtenberg-gymnasium.de/) | Rothenburgstraße 18, 12165 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30933) |
| 06Y12 | [Willi-Graf-Gymnasium](https://willi-graf-gymnasium.de) | Ostpreußendamm 166, 12207 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30936) |
| 07B03 | [OSZ Lotis (Logistik, Touristik und Steuern)](https://www.osz-lotis.de) | Dudenstraße 35, 10965 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=29995) |
| 07K01 | [Sophie-Scholl-Schule](https://sophie-scholl-schule.eu) | Elßholzstraße 34, 10781 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30187) |
| 07K02 | [Carl-Zeiss-Schule](https://www.carl-zeiss-oberschule.de/) | Barnetstraße 12, 12305 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30173) |
| 07K05 | [Solling-Schule](https://www.solling-schule.de/) | Alt-Marienfelde 52, 12277 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30039) |
| 07K06 | [Georg-von-Giesche-Schule](https://gvg.georg-von-giesche-schule.de) | Hohenstaufenstraße 47, 10779 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=29990) |
| 07K07 | [Johanna-Eck-Schule (Integrierte Sekundarschule)](https://johanna-eck-schule.de) | Ringstraße 103, 12105 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30036) |
| 07K09 | [Gustav-Langenscheidt-Schule](https://gustav-langenscheidt-schule.de/) | Belziger Straße 43, 10823 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=29988) |
| 07K12 | [Friedenauer Gemeinschaftsschule](https://friedenauer-gemeinschaftsschule.de/) | Rubensstraße 63, 12157 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31109) |
| 07P13 | [Deutsch Skandinavische Gemeinschaftsschule](https://dsg-schule.de) | Machonstraße 54, 12105 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31117) |
| 07P18 | [Johannes-Schule Berlin](https://johannes-schule-berlin.de/) | Monumentenstraße 13A, 10829 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31202) |
| 07Y02 | [Rückert-Gymnasium](https://rueckert-gymnasium-berlin.de/) | Mettestraße 8, 10825 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=29992) |
| 07Y05 | [Luise-Henriette-Gymnasium](https://luise-henriette-berlin.de/) | Germaniastraße 4, 12099 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30040) |
| 07Y06 | [Askanisches Gymnasium](https://www.askanisches-gymnasium.de/) | Kaiserin-Augusta-Straße 19, 12103 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30841) |
| 08B04 | [OSZ Informations- und Medizintechnik](https://www.oszimt.de) | Haarlemer Straße 23, 12359 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30095) |
| 08K06 | [Fritz-Karsen-Schule (Gemeinschaftsschule)](https://www.fritz-karsen.de) | Onkel-Bräsig-Straße 76, 12359 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30052) |
| 08K08 | [Gemeinschaftsschule auf dem Campus Rütli](https://www.campusruetli.de) | Rütlistraße 41, 12045 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31047) |
| 08K12 | [Kepler-Schule](https://kepler-schule.de) | Bildhauerweg 9, 12355 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31044) |
| 08K13 | [Gemeinschaftsschule Campus Efeuweg](https://gemeinschaftsschule.campus-efeuweg.de/) | Efeuweg 34, 12357 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31187) |
| 08P03 | [Evangelische Schule Neukölln (Integrierte Sekundarschule)](https://www.evangelische-schule-neukoelln.de/) | Mainzer Straße 47, 12053 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30106) |
| 08P04 | [Katholische Schule Sankt Marien](https://marienschule-berlin.de) | Donaustraße 58, 12043 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30108) |
| 08Y02 | [Albert-Schweitzer-Gymnasium](https://www.die-schweitzer.de/hp/) | Karl-Marx-Straße 14, 12043 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31051) |
| 08Y05 | [Leonardo-da-Vinci-Gymnasium](https://www.leonardo-da-vinci-gymnasium.de) | Christoph-Ruden-Straße 3, 12349 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31035) |
| 08Y06 | [Hannah-Arendt-Gymnasium](https://hag-berlin.net/) | Elfriede-Kuhr-Straße 17, 12355 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30236) |
| 09K07 | [Sophie-Brahe-Gemeinschaftsschule](https://sophie-brahe-schule.de) | Am Plänterwald 17, 12435 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30116) |
| 09K08 | [Schule an der Dahme (Integrierte Sekundarschule)](https://www.dahmeschule.de) | Glienicker Straße 24, 12557 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30676) |
| 09K09 | [Grünauer Gemeinschaftsschule](https://gruenauer-schule.de) | Walchenseestraße 40, 12527 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30643) |
| 09P06 | [Montessori Campus Berlin Köpenick (Gemeinschaftsschule)](https://montessori-cbk.de/) | Köpenzeile 125, 12557 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30484) |
| 09P07 | [Evangelische Schule Köpenick (Gymnasium)](https://www.ev-schule-koepenick.de) | Grüne Trift 169, 12557 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30713) |
| 09P09 | [BEST-Sabel-Oberschule](https://best-sabel.de/schule/gymnasium-iss-koepenick/) | Lindenstraße 1, 12555 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30075) |
| 09Y04 | [Anne-Frank-Gymnasium](https://anne-frank-schule-berlin.de/start.html) | Uranusstraße 15, 12524 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30123) |
| 09Y06 | [Gerhart-Hauptmann-Gymnasium](https://www.ghs-berlin.de/) | Bruno-Wille-Straße 37, 12587 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30574) |
| 10B01 | [Oscar-Tietz-Schule (OSZ Handel II)](https://www.oscar-tietz-schule.de) | Marzahner Chaussee 231, 12681 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30956) |
| 10K02 | [Ernst-Haeckel-Schule](https://www.haeckel-schule.de/) | Luckenwalder Straße 53, 12629 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30847) |
| 10K11 | [Marcana-Schule (Gemeinschaftsschule)](https://marcana-schule.de) | Flämingstraße 16, 12689 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31181) |
| 10P12 | [Freie Schule Berlin Mahlsdorf](https://www.freie-schule-mahlsdorf.de/) | Elsenstraße 13A, 12623 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=29940) |
| 11B02 | [Max-Taut-Schule (OSZ Gebäude, Umwelt, Technik)](https://www.max-taut-schule.de) | Fischerstraße 36, 10317 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30792) |
| 11K01 | [Alexander-Puschkin-Schule](https://www.puschkinschule.eu/) | Massower Straße 37, 10315 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30811) |
| 11K02 | [Mildred-Harnack-Schule](https://mildred-harnack-schule.de/) | Schulze-Boysen-Straße 12, 10365 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30812) |
| 11K04 | [Gutenberg-Schule](https://www.gutenberg-oberschule-berlin.de) | Sandinostraße 10, 13055 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30765) |
| 11K06 | [Schule am Rathaus](https://schuleamrathaus.de) | Rathausstraße 8, 10367 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30818) |
| 11K07 | [Vincent-van-Gogh-Schule (Integrierte Sekundarschule)](https://www.vincent-van-gogh-schule.de/) | Wustrower Straße 26, 13051 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30773) |
| 11K08 | [Schule-am-Tierpark (Integrierte Sekundarschule)](https://schule-am-tierpark.de/) | Sewanstraße 223, 10319 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30820) |
| 11K10 | [Grüner Campus Malchow (Gemeinschaftsschule)](https://gcm.schule/dev/gcmofficial/) | Malchower Chaussee 2, 13051 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30629) |
| 11K11 | [Paul-Schmidt-Schule (Integrierte Sekundarschule)](https://www.paul-schmidt-schule.de/) | Malchower Weg 54, 13053 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31106) |
| 11Y02 | [Johann-Gottfried-Herder-Gymnasium](https://www.jgherder.de/) | Franz-Jacob-Straße 8, 10369 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30635) |
| 11Y09 | [Barnim-Gymnasium](https://www.barnim-gymnasium.net) | Ahrensfelder Chaussee 41, 13057 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30762) |
| 12K01 | [Julius-Leber-Schule](https://www.jls-berlin.de) | Treskowstraße 26, 13507 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30881) |
| 12K02 | [Bettina-von-Arnim-Schule](https://www.bettina-schule.de) | Senftenberger Ring 49, 13435 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30867) |
| 12K03 | [Max-Beckmann-Schule (Integrierte Sekundarschule)](https://mbo-berlin.de) | Auguste-Viktoria-Allee 37, 13403 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30519) |
| 12K04 | [Paul-Löbe-Schule](https://www.paul-loebe-schule.de) | Lindauer Allee 23, 13407 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30780) |
| 12K09 | [Carl-Benz-Schule (Integrierte Sekundarschule)](https://carl-benz-oberschule.de/) | Heidenheimer Straße 53, 13467 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30870) |
| 12K10 | [Carl-Bosch-Schule](https://www.carlbosch.de) | Frohnauer Straße 74, 13467 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30684) |
| 12K12 | [Campus Hannah Höch (Gemeinschaftsschule)](https://www.campus-hannah-hoech.de) | Finsterwalder Straße 52, 13435 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31171) |
| 12P04 | [Katholische Schule Salvator](https://salvator.net/) | Fürst-Bismarck-Straße 8, 13469 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30687) |
| 12P07 | [Private Goethe-Schulen](https://goethe-gymnasium.bifiz.de/) | Wittenauer Straße 112, 13435 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=29986) |
| 12P11 | [Alternativschule Berlin (Gemeinschaftsschule)](https://new.alternativschule-berlin.de/) | Bondickstraße 8, 13469 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31098) |
| 12Y01 | [Friedrich-Engels-Gymnasium](https://www.feg.berlin) | Emmentaler Straße 67, 13407 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30775) |
| 12Y02 | [Europäisches Gymnasium Bertha-von-Suttner](https://www.bertha-von-suttner.de) | Reginhardstraße 172, 13409 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30776) |
| 12Y06 | [Schulfarm Insel Scharfenberg](https://insel-scharfenberg.de/) | Schwarzer Weg 101, 13505 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30865) |
| 12Y07 | [Romain-Rolland-Gymnasium](https://www.romain-rolland-gymnasium.eu) | Place Molière 4, 13469 Berlin | [Fuente](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30872) |

### Diferencias de fuente resueltas

En siete centros, el número del WFS omite la letra A que sí aparece en la ficha escolar y en una fuente actual de la propia escuela. Se conserva el punto oficial y se publica el domicilio completo:

| BSN | Dirección utilizada | Fuente escolar |
| --- | --- | --- |
| 03P37 | Granitzstraße 38A, 13189 Berlin | [Fuente](https://berlin-bilingual-school.de/de/about/school-profile) |
| 10P12 | Elsenstraße 13A, 12623 Berlin | [Fuente](https://www.freie-schule-mahlsdorf.de/) |
| 02K07 | Eckertstraße 16A, 10249 Berlin | [Fuente](https://www.georg-weerth-schule.de) |
| 07P18 | Monumentenstraße 13A, 10829 Berlin | [Fuente](https://johannes-schule-berlin.de/impressum) |
| 03P22 | Neumannstraße 13A, 13189 Berlin | [Fuente](https://klax.de/de/schule/termine) |
| 04K06 | Schloßstraße 55A, 14059 Berlin | [Fuente](https://www.schuleamschloss.de/) |
| 06K02 | Am Hegewinkel 2A, 14169 Berlin | [Fuente](https://www.wilma-rudolph.de) |

Las webs antiguas, mal escritas o demasiado generales se sustituyeron únicamente cuando una fuente oficial enlazaba o identificaba el destino correcto. El registro de decisiones conserva el valor original y la resolución. Entre los casos revisados están Vincent-van-Gogh, Haeckel, Rückert, Hans-Litten y Waldorf Prenzlauer Berg.

- **Goethe, 12P07:** la ficha dirigía a la primaria. El enlace de navegación de esa escuela y el del operador conducen al [Gymnasium](https://goethe-gymnasium.bifiz.de/), cuyo domicilio coincide. Gymnasium e ISS se consolidan en un registro por BSN.
- **Solling, 07K05:** la portada contiene únicamente una imagen. Se comprobó visualmente el [folleto enlazado desde la web](https://www.solling-schule.de/img0.png), que identifica la escuela, el domicilio y la optativa de español. No se trató una página sin título HTML como si fuera un dominio vacío.
- **Christburg, 03P03:** el [operador](https://www.christburg-campus.de/kontakt) sitúa la secundaria Corrie-ten-Boom en el edificio 14B del campus registrado como Christburger Straße 14. Se añade un único punto de institución y se enlaza la [web de la secundaria](https://www.corrie-ten-boom-schule.de/).
- **Tierpark, 11K08:** la [página de contacto](https://schule-am-tierpark.de/kontakt/) identifica Sewanstraße 223 como Standort A. No se crea otro marcador por el Standort B.
- **Bilingual, Klax y BEST-Sabel Köpenick:** se conserva una sola sede principal por identificador aunque las fuentes mencionen otros edificios o niveles. Los enlaces finales llevan a páginas de las escuelas correspondientes.

### Once centros de Berlín fuera del lote

| BSN | Centro | Decisión y fuente |
| --- | --- | --- |
| 04P35 | Mentora Gymnasium (KEIN Schulbetrieb) | La ficha indica «KEIN Schulbetrieb», sin actividad escolar; tampoco hay correspondencia en el WFS. [Fuente 1](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31084) |
| 04P47 | Privates Europa-Gymnasium Berlin | Número de calle sin conciliar: Haubachstraße 5 en la ficha y 8 en el WFS. [Fuente 1](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31325); [Fuente 2](https://gdi.berlin.de/services/wfs/schulen?service=WFS&version=2.0.0&request=GetFeature&typeNames=schulen:schulen&outputFormat=application/json&srsName=EPSG:4326) |
| 06P18 | Bilinguale Schule Phorms Berlin Süd | Número de calle sin conciliar: Harry-S.-Truman-Allee 3 en la ficha y 2 en el WFS. [Fuente 1](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30741); [Fuente 2](https://gdi.berlin.de/services/wfs/schulen?service=WFS&version=2.0.0&request=GetFeature&typeNames=schulen:schulen&outputFormat=application/json&srsName=EPSG:4326) |
| 07K13 | Minna-Cauer-Schule (Integrierte Sekundarschule) | Direcciones distintas: Eisenacher Straße 53 y Alt-Tempelhof 53, con códigos postales diferentes. [Fuente 1](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31138); [Fuente 2](https://gdi.berlin.de/services/wfs/schulen?service=WFS&version=2.0.0&request=GetFeature&typeNames=schulen:schulen&outputFormat=application/json&srsName=EPSG:4326) |
| 07P01 | Katholische Schule Sankt Franziskus (Integrierte Sekundarschule) | Sin correspondencia inequívoca en el WFS consultado. [Fuente 1](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30200) |
| 09K03 | Mediencampus Altglienicke (Integrierte Sekundarschule) | Las fuentes actuales discrepan entre Dahmestraße 45 y Kalker Straße 7 como sede principal. [Fuente 1](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30118); [Fuente 2](https://www.berlin.de/ba-treptow-koepenick/politik-und-verwaltung/aemter/schul-und-sportamt/schule/weiterfuehrende-schulen-in-treptow-koepenick-1626581.php); [Fuente 3](https://www.berlin.de/ba-treptow-koepenick/aktuelles/pressemitteilungen/2026/pressemitteilung.1724438.php) |
| 09P22 | BEST-Sabel Berufsakademie | Traslado de la enseñanza profesional en 2026/27; las coordenadas antiguas de Lindenstraße 42 no se reutilizan. [Fuente 1](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31330); [Fuente 2](https://best-sabel.de/best-sabel-allgemein/best-sabel-fokussiert-sich-auf-kita-und-schule-in-berlin/); [Fuente 3](https://best-sabel.de/schule/gymnasium-iss-koepenick/) |
| 10K10 | Wolfgang-Amadeus-Mozart-Schule (Gemeinschaftsschule) | No se confirmó la web operativa: portada y página escolar devolvieron HTTP 503. [Fuente 1](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30926); [Fuente 2](https://www.mozart-schule.berlin/); [Fuente 3](https://www.mozart-schule.berlin/schule) |
| 12B02 | Emil-Fischer-Schule (OSZ Ernährung und Lebensmitteltechnik) | Comparte edificio con Ernst-Litfaß; pendiente acordar una representación de la sede compartida. [Fuente 1](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30858); [Fuente 2](https://efs.berlin/schulleben/aktuelles/826-einschulungstermine-2025); [Fuente 3](https://ernst-litfass-schule.de/bildungsgaenge/berufliches-gymnasium) |
| 12B03 | Ernst-Litfaß-Schule (OSZ Mediengestaltung und Medientechnologie) | Comparte edificio con Emil-Fischer; ambos se retienen en esta incorporación. [Fuente 1](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30682); [Fuente 2](https://efs.berlin/schulleben/aktuelles/826-einschulungstermine-2025); [Fuente 3](https://ernst-litfass-schule.de/bildungsgaenge/berufliches-gymnasium) |
| 12Y08 | Thomas-Mann-Gymnasium | No se confirmó la web operativa: los accesos comprobados devolvieron HTTP 503. Esto no cuestiona la identidad del centro. [Fuente 1](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30866); [Fuente 2](https://tmgberlin.de/) |


## Austria: 19 centros verificados

Revisión del 5 de diciembre de 2026. Se seleccionaron 19 centros de seis estados federados a partir de páginas de las propias escuelas y de autoridades educativas. Cada registro reúne evidencia explícita de enseñanza de español, una dirección postal comprobada y su identificador escolar oficial, SKZ. La oferta de optativas o módulos se describe como tal, sin dar por abierta una clase concreta en 2026/27.

El contraste con la base de 9.167 registros, incluidos los 33 de Austria, revisó identificadores, nombres, dominios, direcciones y proximidad. La revisión independiente confirmó las 19 correspondencias únicas por SKZ y no encontró duplicados existentes ni internos. Se revisaron también los centros vecinos y se retuvieron los casos de ubicación compartida o sin resolver.

### Centros y fuentes

El enlace del SKZ documenta la identidad del centro. Las coordenadas de la última columna se expresan como latitud, longitud.

| SKZ | Centro | Ciudad | Dirección postal | Español | Dirección | Coordenadas 2024/25 |
| --- | --- | --- | --- | --- | --- | --- |
| [101016](https://www.gymnasium-eisenstadt.at/edupay/) | BG/BRG/BORG Eisenstadt – Gymnasium Kurzwiese | Eisenstadt | Kurzwiese, 7000 Eisenstadt | [Oferta](https://www.gymnasium-eisenstadt.at/bildungsangebot/gymnasium/) | [Fuente](https://www.gymnasium-eisenstadt.at/edupay/) | 47.8488, 16.5310 |
| [108016](https://www.bildungsserver.com/schulfuehrer/schule/bgbrgborg-oberpullendorf-franz-liszt/info/) | BG/BRG/BORG Oberpullendorf – Franz Liszt | Oberpullendorf | Gymnasiumstraße 21, 7350 Oberpullendorf | [Oferta](https://www.brgop.at/unterstufe/) | [Fuente](https://www.brgop.at/impressum/) | 47.5057, 16.5015 |
| [201046](https://www.bildung-ktn.gv.at/dam/jcr%3A8a433103-d2d1-49b1-bc83-8769070ab893/3.%20Verordnungsblatt%20der%20Bildungsdirektion%20f%C3%BCr%20K%C3%A4rnten%20aus%202026..pdf) | BG/BRG Lerchenfeld | Klagenfurt | Lerchenfeldstraße 22, 9020 Klagenfurt | [Oferta](https://www.bglerchenfeld.at/gymnasium/) | [Fuente](https://www.bglerchenfeld.at/) | 46.6268, 14.2992 |
| [202026](https://www.bildung-ktn.gv.at/dam/jcr%3A8a433103-d2d1-49b1-bc83-8769070ab893/3.%20Verordnungsblatt%20der%20Bildungsdirektion%20f%C3%BCr%20K%C3%A4rnten%20aus%202026..pdf) | BG/BRG Villach St. Martin | Villach | St. Martiner-Straße 7, 9500 Villach | [Oferta](https://www.it-gymnasium.at/aktivitaeten/sprachen/spanisch/) | [Fuente](https://www.it-gymnasium.at/aktivitaeten/sprachen/spanisch/) | 46.6143, 13.8371 |
| [205036](https://www.18plus.at/_Resources/Persistent/d/1/8/d/d18d257c8e44f840d63b0fe7b57371f280ece106/18plus_Schulen_2025_2026.pdf) | Bundesgymnasium Tanzenberg | St. Veit an der Glan | Tanzenberg 1, 9063 Maria Saal | [Oferta](https://www.tanzenberg.at/blank-6) | [Fuente](https://www.tanzenberg.at/cookies) | 46.7115, 14.3443 |
| [306016](https://www.bildung-noe.gv.at/dam/jcr%3Ac60365c2-e58c-46c4-a8d5-493268a1f25f/VOBL_19_2025_approbiert.pdf) | BG/BRG Baden Biondekgasse | Baden | Biondekgasse 6, 2500 Baden | [Oferta](https://www.biondekgasse.at/schulzweige-am-bg-brg-biondekgasse) | [Fuente](https://www.biondekgasse.at/) | 48.0099, 16.2459 |
| [306026](https://frauengasse.eu/informationen/infos-fuer-erstklaesslerinnen/) | BG/BRG Baden Frauengasse | Baden | Frauengasse 3–5, 2500 Baden | [Oferta](https://frauengasse.eu/schulprofil/typeninformationen-stundentafeln/) | [Fuente](https://frauengasse.eu/informationen/infos-fuer-erstklaesslerinnen/) | 48.0071, 16.2345 |
| [306036](https://www.bildung-noe.gv.at/dam/jcr%3Ac60365c2-e58c-46c4-a8d5-493268a1f25f/VOBL_19_2025_approbiert.pdf) | BG/BRG Berndorf | Berndorf | Sportpromenade 19, 2560 Berndorf | [Oferta](https://bg-berndorf.at/index.php/das-bg-brg-stellt-sich-vor/schwerpunkte-unterstufe) | [Fuente](https://bg-berndorf.at/index.php/impressum) | 47.9485, 16.1023 |
| [317026](https://keimgasse.at/impressum/) | BG/BRG Keimgasse | Mödling | Franz Keim-Gasse 3, 2340 Mödling | [Oferta](https://keimgasse.at/wahlpflichtfaecher/) | [Fuente](https://keimgasse.at/impressum/) | 48.0852, 16.2922 |
| [501016](https://www.bildung-sbg.gv.at/schule-unterricht/schulsuche/501016.html?view=details) | Akademisches Gymnasium Salzburg | Salzburg | Sinnhubstraße 15, 5020 Salzburg | [Preparación DELE](https://www.akadgym.salzburg.at/dele/) | [Fuente](https://www.akadgym.salzburg.at/kontakt-2/) | 47.7942, 13.0341 |
| [502016](https://www.bildung-sbg.gv.at/schule-unterricht/schulsuche/502016.html?view=details) | BG/BRG Hallein | Hallein | Schützengasse 3, 5400 Hallein | [Oferta](https://www.brghallein.salzburg.at/2023/06/gymnasium-realgymnasium/) | [Fuente](https://www.brghallein.salzburg.at/) | 47.6784, 13.0933 |
| [503036](https://bildung-sbg.gv.at/schule-unterricht/schulsuche/503036.html?view=details) | Bundesgymnasium Seekirchen | Seekirchen am Wallersee | Wallerseestraße 63, 5201 Seekirchen am Wallersee | [Oferta](https://bg-seekirchen.at/sprachen-sporttheorie/) | [Fuente](https://bg-seekirchen.at/kontakt/) | 47.8988, 13.1262 |
| [601036](https://www.akademisches-graz.at/wp-content/uploads/Medien_Datenbank/Dokumente/Dokumente_2025_26/Mehrschulenkurse_AHS_voraussichtliches_Angebot_2025_26.pdf) | BG/BRG Graz Kirchengasse | Graz | Kirchengasse 5, 8010 Graz | [Oferta](https://www.gym-kirchengasse.at/uebersicht/) | [Fuente](https://www.gym-kirchengasse.at/) | 47.0818, 15.4400 |
| [617026](https://www.18plus.at/_Resources/Persistent/d/1/8/d/d18d257c8e44f840d63b0fe7b57371f280ece106/18plus_Schulen_2025_2026.pdf) | BG/BRG Weiz | Weiz | Offenburger Gasse 23, 8160 Weiz | [Oferta](https://www.bgweiz.at/gymnasium-mit-stundentafel/) | [Fuente](https://www.bgweiz.at/kontakt/) | 47.2207, 15.6338 |
| [620016](https://www.brg-judenburg.ac.at/wp-content/uploads/2022/09/Entschuldigungsformular_neu-1.pdf) | BG/BRG Judenburg | Judenburg | Lindfeldgasse 10, 8750 Judenburg | [Oferta](https://www.brg-judenburg.ac.at/unterstufe/sprachenangebot-unterstufe/) | [Fuente](https://www.brg-judenburg.ac.at/unterstufe/sprachenangebot-unterstufe/) | 47.1692, 14.6705 |
| [701056](https://bg-sillgasse.tsn.at/gymnasium-sillgasse) | BG/BRG Innsbruck Sillgasse | Innsbruck | Sillgasse 10, 6020 Innsbruck | [Oferta](https://bg-sillgasse.tsn.at/unsere-schule/oberstufe/stundentafel-oberstufe) | [Fuente](https://bg-sillgasse.tsn.at/gymnasium-sillgasse) | 47.2675, 11.3993 |
| [701086](https://www.tirol.gv.at/bildung/uebersicht-aller-tiroler-schulen/schule/701086/) | Reithmanngymnasium Innsbruck | Innsbruck | Reithmannstraße 1+3, 6020 Innsbruck | [Oferta](https://www.reithmann.tsn.at/schulzweige/europagymnasium/) | [Fuente](https://www.reithmann.tsn.at/kontakt/) | 47.2707, 11.4153 |
| [707016](https://bildung-tirol.gv.at/tiroler-schulen/schule/707016) | BG/BRG Lienz | Lienz | Maximilianstraße 11, 9900 Lienz | [Oferta](https://www.gymlienz.at/gym-sprachen/) | [Fuente](https://www.gymlienz.at/gym-sprachen/) | 46.8344, 12.7720 |
| [708016](https://bildung-tirol.gv.at/tiroler-schulen/schule/708016) | BRG Reutte | Reutte | Gymnasiumstraße 10, 6600 Reutte | [Oferta](https://brg-reutte.tsn.at/sites/default/files/2024-10/brg-reutte-oberstufe-infofolder.pdf) | [Fuente](https://bildung-tirol.gv.at/tiroler-schulen/schule/708016) | 47.4905, 10.7256 |

### Coordenadas y criterios de dirección

Los puntos proceden de la capa `SCHULEN_2024_25` de Statistik Austria ([WFS](https://www.statistik.at/gs-open/ATLAS_SCHULE_OPEN/ows?service=WFS&version=2.0.0&request=GetFeature&typeNames=ATLAS_SCHULE_OPEN:SCHULEN_2024_25&outputFormat=application/json&srsName=EPSG:4326); [metadatos y licencia](https://data.statistik.gv.at/web/meta.jsp?dataset=OGDEXT_SCHULSRV_1)). Se conservaron las coordenadas publicadas, con cuatro decimales, mediante unión exacta por SKZ. Son puntos de sede escolar del curso 2024/25; no identifican una entrada concreta. El WFS no incluye la calle, que se comprobó por separado en las fuentes de la tabla.

Licencia de las coordenadas: **CC BY 4.0**. Atribución: **Datenquelle: Statistik Austria - data.statistik.gv.at**.

Se mantiene la etiqueta Klagenfurt ya utilizada en AtlasELE. En Tanzenberg, el municipio del punto oficial es St. Veit an der Glan y la dirección postal es Maria Saal. Eisenstadt publica «Kurzwiese» sin número de edificio. Para Reithmanngymnasium se conserva el domicilio completo de la escuela, Reithmannstraße 1+3. La evidencia de Salzburg acredita preparación del DELE; no se le atribuye la condición de centro examinador.

### Seis centros retenidos

Estos casos quedan fuera del lote. La proximidad por sí sola no prueba que dos instituciones sean la misma; exige resolver su ubicación antes de incorporarlas.

| SKZ | Centro | Motivo concreto |
| --- | --- | --- |
| 317036 | BG/BRG Perchtoldsdorf | Comparte exactamente el punto [WFS 2024/25](https://www.statistik.at/gs-open/ATLAS_SCHULE_OPEN/ows?service=WFS&version=2.0.0&request=GetFeature&typeNames=ATLAS_SCHULE_OPEN:SCHULEN_2024_25&outputFormat=application/json&srsName=EPSG:4326) con la Mittelschule 317082 y la Volksschule 317201. Pendiente distinguir las sedes. |
| 506026 | BG/BRG Zell am See | Comparte exactamente el punto [WFS 2024/25](https://www.statistik.at/gs-open/ATLAS_SCHULE_OPEN/ows?service=WFS&version=2.0.0&request=GetFeature&typeNames=ATLAS_SCHULE_OPEN:SCHULEN_2024_25&outputFormat=application/json&srsName=EPSG:4326) con la Bundeshandelsakademie 506418 y la Höhere Bundeslehranstalt 506419. Pendiente resolver la ubicación compartida. |
| 610016 | BG/BRG Leibnitz | La escuela publica [dos edificios](https://www.gym-leibnitz.at/kontakt/), Wagnastraße 6 y Klostergasse 18. No se resolvió dónde se imparte español; el [directorio municipal](https://sozialatlas.leibnitz.at/cat/bg-brg/) sitúa también la BHAK/BHAS en Klostergasse 18. |
| 705016 | BG/BRG Kufstein | El [directorio educativo](https://bildung-tirol.gv.at/tiroler-schulen/schule/705016) indica Maderspergerstraße 3 y una [fuente municipal](https://kufstein.gv.at/Kufsteiner_Kurzparkzonenabgabenverordnung_2) identifica el edificio como Schillerstraße 2. Pendiente conciliar ambas direcciones con el punto de 2024/25. |
| 505016 | Bundesgymnasium Tamsweg | El punto [WFS 2024/25](https://www.statistik.at/gs-open/ATLAS_SCHULE_OPEN/ows?service=WFS&version=2.0.0&request=GetFeature&typeNames=ATLAS_SCHULE_OPEN:SCHULEN_2024_25&outputFormat=application/json&srsName=EPSG:4326) está a unos 54 m de tres centros: 505013, 505121 y 505428. No se completó la revisión de la sede ni la comprobación específica de español. |
| 620036 | BG/BRG Knittelfeld | La [información escolar de 2026/27](https://gym-knittelfeld.at/index.php?catid=2&id=591%3Ainformationen-zur-1-schulwoche-im-schuljahr-2025-26&view=article) distribuye clases entre el edificio principal y el campus compartido con la escuela de música. Se retiene por la ubicación compartida, aunque la [oferta de español](https://gym-knittelfeld.at/images/docs-standard/lernen/oberstn.pdf) está documentada. |


## Duplicados y sedes próximas

La revisión contrasta las altas con los 9.167 registros públicos exportados desde el navegador y entre sí. Comprueba identificadores, nombres normalizados y variantes de ciudad, dominios, direcciones y distancias. La proximidad es una señal para revisar, no una prueba automática de duplicidad. Las coincidencias de campus se deciden con fuentes institucionales; no se separan dos marcadores solo porque existan dos códigos escolares.

Se revisaron individualmente estas cinco parejas próximas y se mantuvieron sus sedes distintas. Las conclusiones se basan en los domicilios, identificadores y descripciones oficiales, sin inspección física del terreno:

| Identificadores | Distancia aproximada | Motivo para mantener las sedes distintas | Fuentes |
| --- | ---: | --- | --- |
| 08Y02 / 08P03 | 210.6 m | Karl-Marx-Straße 14 y Mainzer Straße 47; códigos, dominios y domicilios diferentes. | [Fuente 1](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31051); [Fuente 2](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30106) |
| 06K10 / 06Y08 | 148.9 m | Lauenburger Straße 110 y Elisenstraße 3–4. El distrito las describe como escuelas vecinas; la cooperación no implica una sola sede. | [Fuente 1](https://www.berlin.de/ba-steglitz-zehlendorf/politik-und-verwaltung/aemter/schul-und-sportamt/schulen/artikel.87803.php); [Fuente 2](https://www.berlin.de/ba-steglitz-zehlendorf/aktuelles/pressemitteilungen/2025/pressemitteilung.1558728.php) |
| 02B04 / 02K08 | 158.0 m | Wrangelstraße 98 y Skalitzer Straße 55; códigos, tipos escolares y domicilios distintos. | [Fuente 1](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30583); [Fuente 2](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30759) |
| 03P28 / 03P20 | 46.1 m | Berliner Straße 12 y 120–121, con operadores distintos. Platanus identifica su sede en el antiguo edificio de correos. | [Fuente 1](https://www.platanus-schule.de/platanus/standorte/); [Fuente 2](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30734); [Fuente 3](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30191) |
| 03Y04 / 03Y03 | 95.3 m | Heinrich-Schliemann y el Käthe-Kollwitz ya existente tienen edificios y propiedades escolares distintos en Dunckerstraße; lo corroboran la historia escolar y el presupuesto del distrito. | [Fuente 1](https://hsg-berlin.de/unsere-schule/geschichte.html); [Fuente 2](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30510); [Fuente 3](https://www.berlin.de/sen/finanzen/haushalt/downloads/haushaltsplaene-der-bezirke/33_ba_pankow_26_27.pdf?ts=1771317797) |

BEST-Sabel Berufsakademie y la pareja Emil-Fischer/Ernst-Litfaß quedan fuera por los motivos documentados arriba. En Austria, los puntos de los 19 centros aceptados no colisionan con registros existentes o entre sí; las fuentes de Judenburg, Weiz y Reutte distinguen también sus vecinos escolares más cercanos.

## Comprobación de la integración

La validación de estructura e identidad acepta 169 de 169 registros sin errores. La ejecución local del cargador real de `app.js`, con la interfaz sustituida para la prueba, produce 9.336 IDs distintos. La comparación campo por campo conserva los 9.167 registros anteriores: identificador, nombre, ciudad, país, domicilio, web, precisión, latitud, longitud y tipo. Los 24 avisos del cargador son idénticos a los de la versión de partida.

La prueba local del cargador no acredita el renderizado. El control de publicación es `ATLAS effective inventory check`, ejecutado en Chrome por GitHub Actions. Lee por separado los dos archivos de datos revisados, exige IDs no vacíos y únicos, y comprueba la presencia exacta de las 197 altas centroeuropeas acumuladas —28 anteriores y 169 nuevas— con sus direcciones, webs y coordenadas. También contrasta registros, marcadores y contador visible, y mantiene las comprobaciones de los datos españoles.

El artefacto `atlas-effective-inventory` contiene el inventario del navegador con campos públicos seleccionados. Antes de integrar la PR se compara con la base de 9.167 registros y se revisan los errores JavaScript y peticiones fallidas. El resultado observado y el enlace a la ejecución quedan registrados en la PR. Después se comprueban el despliegue y los archivos servidos por el sitio público.

## Fuentes geográficas, licencia y privacidad

Berlín: Geoportal Berlin / Senatsverwaltung für Bildung, Jugend und Familie, curso 2026/27, [DL-DE-Zero 2.0](https://www.govdata.de/dl-de/zero-2-0). Se seleccionan 150 BSN y se conservan sus coordenadas; las correcciones de textos y enlaces proceden de las fuentes escolares indicadas.

Austria: **Datenquelle: Statistik Austria - data.statistik.gv.at**, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se seleccionan 19 SKZ de la capa 2024/25, se conservan sus puntos y se unen nombres, domicilios, webs y oferta de español de las fuentes enlazadas. La atribución y licencia se muestran también en el mapa. Una fecha reciente de actualización de los metadatos no cambia el curso de la capa.

Los 169 destinos web escolares finales respondieron HTTP 200 durante la revisión del 5 de diciembre de 2026 y se contrastaron con la identidad institucional. Es una comprobación de ese momento, no una garantía de disponibilidad futura. No se exportan nombres de personal, correos, teléfonos, contactos privados ni notas internas.
