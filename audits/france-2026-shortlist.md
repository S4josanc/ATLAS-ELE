# AtlasELE — primera lista de posibles altas en Francia (5 diciembre 2026)

## Resultados reproducibles
Fuente: API oficial francesa `fr-en-sections-internationales` (curso 2026), cruzada por UAI con `fr-en-annuaire-education`.
- 83 filas de secciones españolas, 71 UAI distintos.
- 45 centros con datos básicos completos; 26 casos para revisar.
- Comparación con los **9.136 registros efectivos del mapa**: 39 candidatos coinciden por UAI, nombre normalizado + ciudad o URL exacta + ciudad; **6 no coinciden por estas claves exactas**.
- **No significa que haya seis instituciones nuevas certificadas.** Una sede puede tener otra variante del nombre o una URL diferente. El mapa no se ha modificado.

## Seis candidatos sin coincidencia exacta

| UAI | Centro | Ciudad | Web oficial | Revisión |
| --- | --- | --- | --- | --- |
| 0061642C | Lycée international de Valbonne | Valbonne | https://civfrance.com/lycee/ | Confirmada sección española en la web del campus; revisar coexistencia con Collège international, que sí aparece en el mapa |
| 0170077S | Collège Pierre Mendès France | La Rochelle | https://etab.ac-poitiers.fr/coll-pmendesfrance-la-rochelle | Sección española confirmada por Académie de Poitiers; verificar campus |
| 0171418Z | Lycée Antoine de Saint-Exupéry | La Rochelle | https://www.lycee-saintexupery-larochelle.fr | Entrada oficial 2026; pendiente revisar programa en web del centro |
| 0291824A | Collège les Quatre Moulins | Brest | https://www.collegelesquatremoulins-brest.ac-rennes.fr/ | Sección española 2026 confirmada por Académie de Rennes y centro; revisar campus |
| 0783547G | Collège international | Saint-Germain-en-Laye | https://lycee-international-stgermain.com/ | **Revisar como parte del mismo campus del lycée internacional** |
| 0783549J | Lycée international | Saint-Germain-en-Laye | https://lycee-international-stgermain.com/ | **Revisar como parte del mismo campus del collège internacional** |

## Política de incorporación
1. No incluir estas fichas automáticamente en `data/`; mantenerlas en revisión.
2. Comprobar coincidencias por dirección física, coordenadas, UAI y variantes de nombre, además de las claves exactas ya calculadas.
3. En Saint-Germain-en-Laye, ambos centros comparten dominio y coordenadas oficiales; decidir si AtlasELE representa cada etapa educativa o la sede física única, antes de añadir marcadores.
4. Si un centro de un mismo campus ya existe, enriquecer su ficha en lugar de crear otro marcador sin justificación.
5. Conservar código UAI y enlaces de procedencia. No confundir la existencia de una sección española con una nueva institución física.

## Fuentes adicionales consultadas
- Ministerio francés: https://data.education.gouv.fr/explore/dataset/fr-en-sections-internationales/
- Directorio de centros: https://data.education.gouv.fr/explore/dataset/fr-en-annuaire-education/
- Valbonne: https://civfrance.com/lycee/si-lycee/si-espagnole/
- Académie de Poitiers (La Rochelle): https://ww2.ac-poitiers.fr/espagnol/spip.php?article706
- Académie de Rennes (Brest): https://www.ac-rennes.fr/les-sections-et-parcours-internationaux-au-sein-des-etablissements-121603
- Ministerio español (Saint-Germain-en-Laye): https://www.educacionfpydeportes.gob.es/francia/seccion-st-germaine-en-laye/quienes-somos/sedes.html

Los archivos completos de candidaturas y comparación se encuentran como artefactos de GitHub Actions en la ejecución del PR #20.
