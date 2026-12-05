# Central Europe Spanish-teaching schools — 5 December 2026

## Scope and evidence

This reviewed batch adds 16 secondary schools in Berlin and 12 in Austria. The starting map at commit `cf2fef5e9a75b201760e55131833c818e1e8b9c8` contains 9,139 records: 69 in Germany and 21 in Austria. The expected change is +28 records, to 9,167; Germany becomes 85 and Austria 33. These are map-record counts, not a certified total of unique physical institutions worldwide.

Each new record has an official school identifier, a postal address, an official website and an explicit primary-source reference to Spanish in its language provision. Offering an optional subject does not establish that a specific class is running in every academic year.

- Berlin: Spanish provision comes from individual [Senatsverwaltung school portraits](https://www.bildung.berlin.de/Schulverzeichnis/Index.aspx). Official BSN joins identify the corresponding main-site point in the [Geoportal school WFS](https://daten.berlin.de/datensaetze/schulen-wfs-ebc64e18), school year 2026/27. The WFS is licensed under [DL-DE-Zero 2.0](https://www.govdata.de/dl-de/zero-2-0). The general schools PDF currently serves 2027/28, so it was not used to establish current Spanish provision.

- Austria: current school pages confirm Spanish provision and postal addresses; SKZ links identify the official school-site point in [Statistik Austria](https://data.statistik.gv.at/web/meta.jsp?dataset=OGDEXT_SCHULSRV_1). The latest exposed layer is `SCHULEN_2024_25`; a metadata update in August 2026 does not make the underlying points a 2026/27 dataset. Points retain the original four-decimal coordinates. The WFS does not contain street addresses, so current address checks are separate and do not prove a direct historic/current street-address comparison.

All records use `precision: "address"` for an identified school site with a separately verified postal address. They are not labelled as surveyed entrances.

## Duplicate and integration checks

The exact `app.js` loader was executed against the baseline scripts to obtain all 9,139 effective records for candidate screening. This local extraction does not substitute for the Chrome marker-rendering check. The batch was independently checked against all baseline records and within the batch using IDs, normalized names and city aliases (including Wien/Vienna), website hosts, normalized addresses and a 250 m distance screen. No candidate collision or proximity warning remained. Shared websites or nearby schools would require review, not automatic deletion.

All 28 official identifiers join to exactly one relevant WFS feature, with the original coordinate pair preserved. All 28 final school website URLs returned HTTP 200 and were checked against the institution identity on 5 December 2026. These are point-in-time checks.

The app appends the batch after legacy merges and protects existing IDs and normalized name/city/country keys. `audits/capture-effective-inventory.mjs` independently reads the source batch, checks that every new ID occurs once in Chrome with the expected name/address/coordinates/web, verifies marker and displayed totals, and exports whitelisted public records for comparison. The GitHub Actions inventory artifact is the browser evidence.

## Resolved source discrepancies

- **Vienna city label:** Stubenbastei uses `Vienna`, matching the prevalent existing AtlasELE city label. Its official postal address retains `Wien`; this avoids adding a third spelling to city counts.
- **Tagore-Gymnasium, BSN 10Y01:** the WFS spells the name `Tare-Gymnasium` and gives `https://www.tare-gymnasium.de`. The [school portrait](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30799) and [school contact page](https://tagore-gymnasium.de/schulportraet/kontakt/) confirm Tagore, its official identifier/address and the corrected domain. The BSN and geographic point are unchanged.
- **Wald-Gymnasium:** follow the observed redirect to `https://www.wald-gymnasium.de/`.
- **Hans-und-Hilde-Coppi-Gymnasium:** follow the official HTML redirect to `https://www.coppi-gym.de/wp/`.
- **Schauergym Wels:** the old `/sprachen-3/` now redirects to an image; the current `/sprachen/` HTML page supplies the language evidence.
- **Schloss Traunsee:** one school with SKZ 407036, postal address in Gmunden and physical municipality Altmünster. BRG and BORG are not split into separate markers. The [school contact page](https://www.schlosstraunsee.at/service/kontakt/) explicitly gives Altmünster for navigation.

## Germany: Berlin

| BSN | School | Postal address | Spanish evidence |
|---|---|---|---|
| 06Y05 | [Werner-von-Siemens-Gymnasium](https://www.siemens-gymnasium-berlin.de/) | Beskidenstraße 3, 14129 Berlin | [Official portrait](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=29953) |
| 07Y01 | [Robert-Blum-Gymnasium](https://www.robert-blum-schule.de/) | Kolonnenstraße 21, 10829 Berlin | [Official portrait](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=29991) |
| 07Y03 | [Rheingau-Gymnasium](https://www.rheingau-gymnasium.de) | Schwalbacher Straße 3, 12161 Berlin | [Official portrait](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=29993) |
| 01Y02 | [John-Lennon-Gymnasium](https://www.jlgym-berlin.de/jlg/) | Zehdenicker Straße 17, 10119 Berlin | [Official portrait](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30304) |
| 03Y13 | [Felix-Mendelssohn-Bartholdy-Gymnasium](https://www.fmbg-berlin.de/) | Pasteurstraße 7, 10407 Berlin | [Official portrait](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30505) |
| 03Y03 | [Käthe-Kollwitz-Gymnasium](https://www.kaethe-kollwitz-gymnasium.de) | Dunckerstraße 65, 10439 Berlin | [Official portrait](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30510) |
| 10Y11 | [Melanchthon-Gymnasium](https://melanchthon-schule-berlin.de/) | Adele-Sandrock-Straße 73, 12627 Berlin | [Official portrait](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30562) |
| 11Y05 | [Hans-und-Hilde-Coppi-Gymnasium](https://www.coppi-gym.de/wp/) | Römerweg 30, 10318 Berlin | [Official portrait](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30640) |
| 04Y02 | [Wald-Gymnasium](https://www.wald-gymnasium.de/) | Waldschulallee 95, 14055 Berlin | [Official portrait](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30757) |
| 03Y14 | [Primo-Levi-Gymnasium](https://www.plg-berlin.de/) | Pistoriusstraße 133, 13086 Berlin | [Official portrait](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30783) |
| 09Y11 | [Emmy-Noether-Gymnasium](https://www.noether-gymnasium.de/) | Pablo-Neruda-Straße 6, 12559 Berlin | [Official portrait](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30784) |
| 10Y01 | [Tagore-Gymnasium](https://tagore-gymnasium.de/) | Sella-Hasse-Straße 25, 12687 Berlin | [Official portrait](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30799) |
| 10Y02 | [Otto-Nagel-Gymnasium](https://ong.berlin) | Schulstraße 11, 12683 Berlin | [Official portrait](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=30800) |
| 03Y16 | [Robert-Havemann-Gymnasium](https://www.robert-havemann-gymnasium.de/de) | Achillesstraße 79, 13125 Berlin | [Official portrait](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31048) |
| 05Y05 | [Lily-Braun-Gymnasium](https://www.lily-braun-gymnasium.de/) | Münsingerstraße 2, 13597 Berlin | [Official portrait](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31062) |
| 03Y17 | [Inge-Deutschkron-Gymnasium](https://idg.berlin/) | Kopenhagener Straße 83, 13158 Berlin | [Official portrait](https://www.bildung.berlin.de/Schulverzeichnis/Schulportrait.aspx?IDSchulzweig=31199) |

## Austria

| SKZ | School | Postal address | Spanish evidence |
|---|---|---|---|
| 404016 | [BG/BRG Braunau am Inn](https://www.gymbraunau.at/) | Trentinerplatz 1, 5280 Braunau am Inn | [School source](https://www.gymbraunau.at/ausbildung/) |
| 406016 | [BG/BRG Freistadt](https://www.bgfrei.at/) | Zemannstraße 4, 4240 Freistadt | [School source](https://www.bgfrei.at/schulzweige/) |
| 407046 | [BG/BRG Bad Ischl](https://www.gymbadischl.at/) | Grazer Straße 27, 4820 Bad Ischl | [School source](https://www.gymbadischl.at/schulformen-neu-ab-2025-26/) |
| 407016 | [BG/BRG Gmunden](https://www.gymgmunden.at/) | Keramikstraße 28, 4810 Gmunden | [School source](https://info.gymgmunden.at/inhalt/stundentafel-und-unterricht/schulprofil/) |
| 407036 | [BRG/BORG Schloss Traunsee](https://www.schlosstraunsee.at/) | Pensionatstraße 74, 4810 Gmunden | [School source](https://www.schlosstraunsee.at/schule/oberstufe/) |
| 413016 | [BG/BRG Rohrbach](https://www.brgrohrbach.at/) | Hopfengasse 20, 4150 Rohrbach-Berg | [School source](https://www.brgrohrbach.at/?page=schule&show=individualisierung&subpage=ausbildung) |
| 414016 | [Gymnasium Schärding](https://www.gym-schaerding.at/) | Schulstraße 3, 4780 Schärding | [School source](https://www.gym-schaerding.at/gymnasium/) |
| 403036 | [Schauergym – BG/BRG Wels Dr.-Schauer-Straße](https://schauergym.at/) | Dr.-Schauer-Straße 9, 4600 Wels | [School source](https://schauergym.at/sprachen/) |
| 411016 | [BORG Perg](https://www.borg-perg.ac.at/) | Dirnbergerstraße 43, 4320 Perg | [School source](https://www.borg-perg.ac.at/wp-content/uploads/2025/10/F3-Aufnahme.pdf) |
| 601126 | [BG/BRG Graz Oeverseegasse](https://oeversee.at/) | Oeverseegasse 28, 8020 Graz | [School source](https://oeversee.at/spanisch/) |
| 901046 | [GRG 1 Stubenbastei](https://www.stubenbastei.at/) | Stubenbastei 6–8, 1010 Wien | [School source](https://www.stubenbastei.at/fakten) |
| 321026 | [BG/BRG Klosterneuburg](https://bgklosterneuburg.ac.at/) | Buchberggasse 31, 3400 Klosterneuburg | [School source](https://bgklosterneuburg.ac.at/ueber-uns/faecher/sprachen/spanisch) |

## Shared-site warnings for future batches

These are not duplicates of a record in the current map or this batch, but the wider official datasets contain nearby or colocated schools that must be reviewed before a later addition:

| Imported school ID | Other official ID | Warning |
|---|---|---|
| 03Y13 | 03G05, Homer-Grundschule | 28.8 m apart; Pasteurstraße 7 and 10 are different postal addresses. |
| 407046, BG/BRG Bad Ischl | 407488, Bundeshandelsakademie | Identical official coordinate pair; review the campus before adding another marker. |
| 414016, Gymnasium Schärding | 414418, Bundeshandelsakademie | Identical official coordinate pair; review the campus before adding another marker. |

## Data attribution and changes

**Datenquelle: Statistik Austria - data.statistik.gv.at.** Austrian school-site data is reused under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). AtlasELE selects 12 SKZ features, preserves their coordinates, and joins names, postal addresses, websites and Spanish-provision descriptions from the linked primary sources. The Austrian credit and license link are displayed in the map attribution.

Berlin site data: Geoportal Berlin / Senatsverwaltung für Bildung, Jugend und Familie, school year 2026/27, [DL-DE-Zero 2.0](https://www.govdata.de/dl-de/zero-2-0). The Tagore label/domain correction is documented above.

No staff names, email addresses, telephone numbers or internal contacts are included in this batch. The geographic registries alone are not evidence of Spanish provision; the per-school sources above provide that evidence.
