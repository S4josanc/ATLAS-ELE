# AtlasELE — Polonia y Chequia fuera de las capitales (5 diciembre 2026)

## Alcance y resultados

Ocho nuevas instituciones que imparten español: **3 en Chequia** (Brno, Jihlava, Olomouc) y **5 en Polonia** (Kielce, Białystok, Toruń).

La base es el [inventario real del navegador](https://github.com/S4josanc/ATLAS-ELE/actions/runs/47573319717) con **9.340 registros**. Las nuevas fichas usan direcciones contrastadas, sitios web de sus centros, pruebas expresas de enseñanza de español e identificadores registrales cuando se han contrastado. **Objetivo tras auditoría: 9.348 marcadores.** Los totales no prueban el número de campus únicos del mundo.

## Incorporaciones en Chequia

| ID | Centro y ciudad | Dirección, coordenadas y fuente | Evidencia actual de español |
|---|---|---|---|
| CZ-REDIZO-600013464 | [Gymnázium Brno, Křenová](https://www.gymkren.cz/) | [Registro ČŠI](https://portal.csicr.cz/School/600013464), Křenová 304/36; [punto de dirección](https://rejstriky.finance.cz/adresa-brno-krenova-304-36-19208669) | [Seminarios de español 2026/27](https://www.gymkren.cz/volitelne-seminare) |
| CZ-REDIZO-600014746 | [Gymnázium Jihlava](https://www.gymnaziumjihlava.cz/) | [Registro ČŠI](https://portal.csicr.cz/School/600014746), Jana Masaryka 1560/1; [punto de dirección](https://www.podnikatel.cz/rejstrik/adresa/jana-masaryka-1560-1-jihlava-58601-12344702/) | [Oferta escolar: español como segundo idioma](https://www.gymnaziumjihlava.cz/skola/studium/prijimaci-zkousky/o-skole-pro-uchazece/) |
| CZ-REDIZO-600016927 | [Gymnázium Olomouc – Hejčín](https://www.gytool.cz/) | [Registro ČŠI](https://portal.csicr.cz/School/600016927), Tomkova 314/45; [punto de dirección](https://www.mesec.cz/rejstrik-firem/adresni-misto-olomouc-314-77900-23296151) | [Departamento de español, actividades de 2026](https://www.gytool.cz/o-skole/predmetove-komise/spanelsky-jazyk/aktuality-2/) |

El centro de Olomouc enseña en varias edificaciones: se utiliza **una sola entrada** para la sede de Tomkova, no un marcador por edificio. La precisión `address` identifica el domicilio; los puntos no son entradas medidas sobre el terreno.

## Incorporaciones en Polonia

| ID | Centro y ciudad | Dirección y coordenadas | Evidencia actual de español |
|---|---|---|---|
| PL-LO-KIELCE-III | [III LO C. K. Norwida, Kielce](https://3lo.kielce.eu/) | Jagiellońska 4; [punto](https://dostepnemiejsce.pl/pl/000109065/iii-liceum-ogolnoksztalcace-z-oddzialami-integracyjnymi-im-cypriana-kamila-norwida-w-kielcach) | [Informator Kuratorium 2026/27, p. 62](https://sp7.kielce.eu/sites/default/files/u5/informator-2026-2027-oferta-edukacyjna-liceow-ogolnoksztalcacych-wojewodztwo-swietokrzyskie-1.pdf#page=62) |
| PL-RSPO-5756 | [I LO S. Żeromskiego, Kielce](https://zeromski.kielce.eu/) | Ściegiennego 15; [punto](https://dostepnemiejsce.pl/pl/000109065/i-liceum-ogolnoksztalcace-im-stefana-zeromskiego-w-kielcach), [RSPO 5756](https://rspo.gov.pl/institutions/5756) | [Informator 2026/27, p. 58](https://sp7.kielce.eu/sites/default/files/u5/informator-2026-2027-oferta-edukacyjna-liceow-ogolnoksztalcacych-wojewodztwo-swietokrzyskie-1.pdf#page=58) |
| PL-LO-KIELCE-V | [V LO P. Ściegiennego, Kielce](https://5lo.kielce.eu/) | Marszałkowska 96; [punto](https://dostepnemiejsce.pl/pl/000109065/v-liceum-ogolnoksztalcace-im-ks-piotra-sciegiennego-w-kielcach) | [Informator 2026/27, p. 66](https://sp7.kielce.eu/sites/default/files/u5/informator-2026-2027-oferta-edukacyjna-liceow-ogolnoksztalcacych-wojewodztwo-swietokrzyskie-1.pdf#page=66) |
| PL-LO-BIALYSTOK-I | [I LO A. Mickiewicza, Białystok](https://www.ilo.pl/) | Brukowa 2; [punto](https://dostepnemiejsce.pl/pl/000106972/i-liceum-ogolnoksztalcace-im-adama-mickiewicza-w-bialymstoku) | [Reclutamiento 2026/27 del propio instituto](https://www.ilo.pl/a/rekrutacja) |
| PL-RSPO-7670 | [I LO M. Kopernika, Toruń](https://www.1lo.torun.pl/) | Zaułek Prosowy 1; [punto](https://dostepnemiejsce.pl/pl/000101375/i-liceum-ogolnoksztalcace-im-mikolaja-kopernika), [municipio](https://bip.torun.pl/artykuly/32596/szkoly-ponadpodstawowe) | [Horario escolar 1A vigente desde septiembre 2026](https://www.1lo.torun.pl/1lo/plan/plany/o17.html) |

Las ciudades, escuelas, direcciones y coordenadas se contrastaron separadamente. Los documentos de admisión describen **ofertas de lenguas**, que no garantizan la apertura de cada combinación optativa para todos los alumnos. No se recogen datos de estudiantes ni de docentes.

## Control de duplicados

Se cruzaron las ocho fichas con los **9.340 registros del mapa** por ID, nombre normalizado, dominio, ciudad, dirección y geodistancia hasta 350 m. Ninguna coincidió con la **misma institución**. Solo el I LO M. Kopernika de Toruń queda a unos **209 m** de `PL-DELE-TOR-KL`, una academia de idiomas distinta; mantener ambas entradas es correcto.

Conservar todos los IDs existentes. No eliminar ni fusionar los 56 grupos históricos de posibles nombres coincidentes: no son 56 duplicados confirmados. Cualquier coincidencia no exacta posterior deberá revisarse con evidencia documental.

## Puerta de publicación

1. Cargar las ocho fichas de `data/poland-czech-spanish-20261205.js` de forma aditiva.
2. En Chrome, comprobar **9.348 marcadores, 9.348 IDs, 9.348 en contador** y ocho fichas coincidentes campo a campo.
3. Verificar que la base conserva los 9.340 registros históricos y que no hay errores JS ni peticiones fallidas.
4. Fusionar el PR después de que GitHub Actions marque la revisión en verde; comprobar después el despliegue.

Este documento guarda procedencia y decisiones. La sola existencia del archivo no constituye publicación.
