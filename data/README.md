# ATLAS ELE public map data

## Poland and Czechia, December 2026 (8 noncapital schools)

- `poland-czech-spanish-20261205.js` contains 8 reviewed additional school records: 3 Czech schools in Brno, Jihlava and Olomouc, and 5 Polish schools in Kielce, Białystok and Toruń. Each entry has a school website, evidence of Spanish teaching and an independently supported address-point coordinate.
- Pre-import matching against the browser-audited **9,340 existing records** found no same-school duplicate. One distinct academy is about 209 m from the I LO in Toruń, so spatial proximity alone must not trigger merging.
- The publication gate requires Chrome to report **9,348 map records / markers / IDs**, with all 8 new records matched and no changes to the previously published 9,340.
- See [documentation and source decisions](../audits/poland-czech-20261205.md). Recorded sites are not surveyed entrances. Totals describe markers, not certified unique physical institutions.

This directory contains the public map datasets. Do not use the old master database count as the current live-map count.

## Chequia y Eslovaquia (5 diciembre 2026, PR #23)

- `cz-sk-spanish-20261205.js`: cuatro centros nuevos de Chequia y tres fichas ya existentes corregidas con identificadores conservados (`CZ-000009`, `REC-SK-008`, `REC-SK-007`). Las webs oficiales documentan la enseñanza de español, y cada localización guarda un enlace de procedencia.
- La auditoría inicial de propuestas comparó siete instituciones con los **9.336 registros** del navegador: cuatro sin coincidencias, tres como actualizaciones, cero altas duplicadas previstas. Se revisó identidad, dominio web, dirección y proximidad hasta 300 m. Las nuevas direcciones no representan necesariamente entradas topografiadas.
- Tras completar la validación del navegador, el objetivo es **9.340 marcadores**, con los 9.336 registros anteriores intactos salvo estas tres correcciones documentadas. El total describe marcadores, no centros físicos únicos.
- [Ficha de decisiones y fuentes](../audits/cz-sk-20261205.md); [datos de procedencia](../audits/cz-sk-candidates-20261205.json).

## December 2026, second Berlin and Austria batch

- `central-europe-spanish-20261205-wave2.js` adds 169 reviewed records: 150 in Berlin and 19 in Austria. The actual app loader produces **9,336 records with distinct IDs**, including Germany 235 and Austria 52, from the browser-confirmed 9,167-record baseline. All 9,167 prior public records are unchanged. The Chrome inventory check is the publication gate for the rendered totals.
- The Berlin review covers all 181 secondary profiles in the selected official Spanish filter, consolidated into 178 BSNs: 150 additions, 17 already mapped and 11 withheld or excluded. Another 15 profiles fall outside the selected school types. This does not claim complete coverage of Germany or all Berlin school types.
- Every accepted record has primary evidence for Spanish provision, an official BSN/SKZ, a checked school website and a postal address. Exact IDs, normalized names, website domains, addresses and nearby sites were screened against all baseline records and within the batch; nearby institutions were reviewed individually.
- The [source audit](../audits/central-europe-20261205-wave2.md) lists all 169 schools, source corrections and withheld cases. The [decision register](../audits/central-europe-20261205-wave2-decisions.json) preserves the complete Berlin screening and independent review decisions.
- Berlin coordinates retain the 2026/27 official main-site points. Austria retains the 2024/25 Statistik Austria points with separately checked current addresses; neither set claims surveyed entrances. The existing Austrian source and CC BY 4.0 map credit applies to this additional selection.
- The browser audit independently reads both reviewed batches and verifies all 197 Central European additions, including their expected addresses, websites and original coordinates. Its public-record export supports a before/after preservation check.

## Historical inventory status (audit reviewed 2026-11-06)
- Last successful browser inventory (2026-11-04): **9,136 map records / markers**; **9,136 distinct record IDs**. This is a marker count, **not a certified count of unique physical institutions**.
- The 18 `spain-verified-*.js` batches contain **6,414 source rows**, all with distinct official-style IDs, a postal address with five-digit postcode, a syntactically valid HTTP(S) website, and numeric coordinates within Spain.
- Distribution of those 6,414 source rows: Catalonia 2,441; Valencian Community 1,622; Madrid 1,532; Castilla y León 733; Aragón 86.
- Exact duplicate IDs, normalized name + city, normalized address + city, exact website URL, or exact coordinate pairs **within those 6,414 rows**: none found in the 2026-11-06 source-data inspection.
- These checks **do not independently establish** that the school websites are live, that coordinates land on the actual campus, that there are no fuzzy duplicates or that the 6,414 records are all separate physical institutions.
- The browser audit has flagged **56 possible same-name/city/country groups among historical records** for human review; these are not 56 confirmed duplicates.
- The prior 3,404-institution count (5,338 master rows minus 1,934 high-confidence duplicates) is historical and must not be presented as the current live-map total.

## France December 2026 additions (PR #20)
- Three separately documented centres with official UAI IDs, confirmed Spanish international sections, school websites and Onisep records: `FR-UAI-0170077S` (La Rochelle), `FR-UAI-0171418Z` (La Rochelle), `FR-UAI-0291824A` (Brest).
- Source coordinates are **street-level geocodes**, not independently surveyed campus entrances, so location precision is conservatively labelled `city`.
- Browser inventory on the PR branch (2026-12-05): **9,139 map records, 9,139 marker IDs**. This is +3 over the previously published 9,136-record baseline; it is not a certified worldwide total of physical institutions.
- Valbonne and Saint-Germain-en-Laye cases remain withheld to avoid possible shared-campus duplicates.
- Audit sources: `audits/france-2026-shortlist.md` and GitHub Actions' France comparison artifacts.

## Verification rules
Use official centre IDs where available. Preserve existing IDs and backup files. For each campus verify the exact postal address, location of that physical site and official website. Shared educational domains and rural-school-group websites must not be treated as proof of duplicate campuses. Do not automatically merge or delete homonymous schools or primary/secondary schools at nearby addresses.

## Germany and Austria December 2026 additions
- `central-europe-spanish-20261205.js` contains 28 reviewed Spanish-teaching schools: 16 in Berlin and 12 in Austria, identified by official BSN or SKZ codes.
- Explicit Spanish-provision sources, current postal addresses, official websites and location provenance are documented in [`audits/central-europe-20261205.md`](../audits/central-europe-20261205.md). Website destinations were checked on 2026-12-05, including corrections to stale directory links.
- Duplicate screening against all 9,139 baseline map records and within the batch found no ID/name/address/domain collision or site within 250 m. Existing records and IDs were preserved. The browser-confirmed increment was +28, to 9,167 map records; Germany went from 69 to 85 and Austria from 21 to 33.
- Berlin coordinates are official main-site points for 2026/27. Austrian points come from the latest exposed Statistik Austria layer, 2024/25, with current school addresses checked separately. Precision is `address`, not a surveyed entrance claim.
- Austrian location data attribution: **Datenquelle: Statistik Austria - data.statistik.gv.at**, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The map displays the source and license credit. Field selection and joins are documented in the audit.
- The browser inventory checks every imported ID and its expected address, website and coordinates, and includes only whitelisted public fields in its downloadable record snapshot.

## Reproducible inventory
Run `node audits/capture-effective-inventory.mjs` from the repository root in an environment with Playwright and Chrome installed. This captures the **browser-effective** count, possible duplicate groups and coordinate/address matches, and writes `audits/effective-inventory.json`. See the GitHub Actions inventory check for the last successful run. Source-row counts alone are not a substitute for this browser test.

## Privacy
Private/internal email fields, private contacts, internal notes and teacher data are never exported here. Teachers are added only through voluntary registration.

## Polonia y consolidación de duplicados (6 diciembre 2026)

`poland-schools-20261206.js` añade 13 liceos con oferta oficial de español 2026/27: cuatro en Kraków, cuatro en Poznań, tres en Wrocław y dos en Gdańsk. Cada ficha incluye dirección, punto de sede y fuentes. Los documentos de admisión describen oferta, sin garantizar la apertura de cada grupo optativo. [Auditoría y limitaciones](../audits/poland-schools-20261206.md); [fuentes y cruces por registro](../audits/poland-schools-20261206-decisions.json).

`reviewed-consolidations-20261206.js` unifica tres pares confirmados mediante IDs explícitos. Las fichas conservadas mantienen sus campos; los IDs retirados siguen funcionando en enlaces compartidos y favoritos. La lectura de favoritos no reescribe el almacenamiento. El cambio no aplica fusiones por similitud de nombre. [Decisiones](../audits/reviewed-consolidations-20261206.md).

Base: 9.348 registros. La combinación de 13 altas y 3 duplicados unificados debe producir **9.358** registros, marcadores e IDs. Antes de publicar se exige la auditoría de Chrome, la conservación de las 9.345 fichas restantes y pruebas de enlaces antiguos, favoritos y exportación CSV. Los resultados efectivos se adjuntan al PR.
