# Three reviewed duplicate institutions — 6 December 2026

Baseline: main commit `424c8b4009beb00d3109c8426bb990c009c2c7d9`, 9,348 browser-visible records. The review concerns three specific pairs. It is not a general rule for matching institutions with similar names or websites.

| Retired map ID | Canonical map ID | Evidence and retained record |
| --- | --- | --- |
| `SK-000008` | `REC-SK-007` | Both identify Gymnázium Federica Garcíu Lorcu, Hronská 3, Bratislava, and link to `gymhron.sk`. The [school website](https://www.gymhron.sk/) identifies that address and its Slovak–Spanish bilingual programme; [school management/contact details](https://www.gymhron.sk/vedenie-skoly) and the [school register](https://svs.edu.sk/detail-skoly.aspx?id=611014&sr=) agree. Keep the existing record corrected in PR #23, including its name, address, coordinates and address-level precision. |
| `PL-000001` | `PL-DELE-WRO-CASA` | Casa de España and Casa de España Wrocław point to the same official site, the former using its `/es` language path. The [school contact page](https://www.casadeespana.pl/kontakt), its [Spanish-language contact page](https://www.casadeespana.pl/es/contacto/) and the [Cervantes examination-centre directory](https://cracovia.cervantes.es/es/diplomas_espanol/centros_examen_espanol.htm) identify Kilińskiego 32, Wrocław. Keep the existing addressed DELE record and its existing fields. The Gdańsk campus is a separate institution location and is retained. |
| `PL-000007` | `PL-IC-002` | Both records are named Instituto Cervantes de Cracovia and use the same website and coordinates. Cracovia and Kraków are city-name variants. The [official contact page](https://cracovia.cervantes.es/es/contacto_espanol/contacto_espanol.htm) and [Cervantes world directory](https://cervantes.org/es/sobre-nosotros/institucion/sedes-mundo) identify the centre at Kanonicza 12. Keep `PL-IC-002`, its Cervantes classification, and its existing city-level coordinates. This review does not upgrade the coordinates to address-level precision. |

## Behaviour

`data/reviewed-consolidations-20261206.js` records the three explicit ID mappings and their sources. The app validates that each source and target appears exactly once, mappings do not repeat sources or targets, and mappings form no chains or cycles. Validation finishes before any public record is removed or any alias is activated.

The canonical objects and their fields are unchanged. Only the three redundant map records are omitted from the effective inventory. On the baseline alone this gives 9,345 records; a simultaneous school addition batch changes the final total separately.

Old `?institution=...` links resolve to the canonical record. Favorites resolve aliases and deduplicate on read without rewriting local storage. A later favorite action stores canonical IDs and retains unrelated saved IDs, including IDs absent from the current map. Favorites lists and their exports use the canonical map records.

## Validation

`audits/check-institution-aliases.mjs` exports `checkInstitutionAliases({page, baseURL, merges})` for the existing Chrome inventory audit. The caller loads the mapping file independently of the HTML. The helper checks each actual legacy URL, its displayed institution, favorite deduplication, removing a favorite through the UI, re-adding by its old ID and the downloaded favorites CSV. It also checks rejected invalid mappings, unchanged canonical objects, atomic validation and preservation of unrelated saved IDs. It reuses the inventory browser and its error listeners and restores the original favorites afterward.

The full inventory comparison must find exactly these three old IDs absent, all other baseline public records unchanged, and any separately reviewed additions present. A count alone is insufficient proof.

The pre-existing count of 56 possible normalized name/city groups is not expected to decrease by three. These pairs differ by spelling, a longer institution name or a city-name variant, so that simple diagnostic did not catch them. No claim is made that the remaining inventory is globally free of duplicates.

## Deferred findings

International School of Prague has two city-name variants (`CZ-000001` and `CZ-INTL-001`) and merits a separate location review. `FEDELE-INTL-2724`, a Casa de España record in Warsaw without a website, is not consolidated by name alone. The room number for the separate Casa de España Gdańsk campus differs between the school's contact page and the Cervantes directory; it is not changed in this review.
