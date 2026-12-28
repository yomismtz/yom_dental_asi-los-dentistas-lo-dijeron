# Revisión de categoría 02: Anatomía dental

**Estado:** Banco creado e integrado; pendiente de validación académica final.  
**Archivo:** `app/src/main/assets/category_02_anatomia_dental.json`  
**Rama:** `ui/simple-functional-interface`

## Inventario

- Exactamente 50 preguntas, IDs únicos `DA-001` a `DA-050`.
- 208 respuestas en total.
- Preguntas y respuestas principales en español e inglés.
- Entre 3 y 5 respuestas por pregunta.
- Cada pregunta suma exactamente 100 puntos.
- Arreglos `a`, `a_en` y `a_aliases_en` alineados.
- Los alias son opcionales; solo se conserva una equivalencia cuando está justificada.

## Temas cubiertos

- Tejidos dentarios, regiones anatómicas y periodonto.
- Superficies, relieves, cúspides, surcos, fosas y rebordes.
- Dentición temporal y permanente; grupos por cuadrante y recambio.
- Morfología de incisivos, caninos, premolares y molares superiores e inferiores.
- Diferencias morfológicas entre molares maxilares y mandibulares.
- Cemento, ligamento periodontal, unión amelocementaria y hueso alveolar.
- Histología y anatomía interna de esmalte, dentina y pulpa.
- Cámara pulpar, conductos radiculares y clasificación de Vertucci.
- Identificación de lateralidad y sistemas de nomenclatura FDI, Universal y Palmer.

## Correcciones editoriales y científicas incorporadas

- Se eliminó una pregunta redundante sobre referencias proximales para mantener exactamente 50 reactivos sin duplicar el contenido de superficies dentarias.
- Se aclaró que la dentición permanente completa con terceros molares presentes comprende 32 dientes.
- Se reformuló la pregunta sobre molares permanentes para describir su erupción distal a los molares temporales y su condición de dientes adicionales, sin presentarlos como reemplazos.
- Se precisó la inserción radicular al alvéolo y la participación de cemento, ligamento periodontal, hueso alveolar propio y fibras perforantes.
- Se ajustaron las preguntas de dentina, esmalte y pulpa para que correspondan a sus elementos y zonas histológicas.
- Se delimitó la pregunta de Vertucci a los tipos I–V, que son los descritos en las opciones.
- Se retiró una respuesta redundante en la pregunta de surcos oclusales.
- Los alias se dejaron vacíos salvo cuando existe una equivalencia real; el «molar de los seis años» se asocia únicamente con la erupción del primer molar permanente.

## Integración técnica

- Se añadió `category_02_anatomia_dental.json` a `BANK_FILES` en `app.js`.
- Se amplió el cargador Android para reconocer el archivo de categoría 02.
- El filtro del juego admite de 2 a 5 respuestas por pregunta.
- Se conserva el banco independiente de categoría 01.

## Fuentes de referencia

- Wheeler's Dental Anatomy, Physiology and Occlusion, 11th ed., Elsevier.
- Woelfel's Dental Anatomy, 9th ed., Lippincott Williams & Wilkins.
- Vertucci FJ. Root canal morphology and its relationship to endodontic procedures. Endodontic Topics. 2005;10:3–29. https://doi.org/10.1111/j.1601-1546.2005.00129.x
- American Dental Association. Tooth eruption charts.

La referencia general de un libro no sustituye la verificación de cada reactivo contra el capítulo correspondiente. El banco queda integrado y estructuralmente validable, pero no se etiqueta como aprobado hasta completar la cotejación académica individual.

## Validación estructural

- JSON válido.
- 50 preguntas y 50 IDs únicos.
- 208 respuestas.
- 3–5 respuestas por pregunta.
- 100 puntos por pregunta.
- Traducciones principales completas y arreglos paralelos alineados.
- Alias opcionales, sin cuota artificial.
