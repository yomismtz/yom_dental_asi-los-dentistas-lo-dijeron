# Revisión de categoría 01: Anatomía de cabeza y cuello

**Estado:** En revisión; no aprobada todavía.  
**Archivo:** `app/src/main/assets/category_01_anatomia_cabeza_cuello.json`  
**Rama:** `ui/simple-functional-interface`

## Alcance y contenido

- Se conservan exactamente 50 preguntas, con IDs `HNC-001` a `HNC-050`.
- Preguntas y respuestas principales en español e inglés.
- Cobertura: cráneo, forámenes, nervios craneales, músculos faciales y masticatorios, lengua, cavidad oral, paladar, glándulas salivales, irrigación arterial y anatomía cervical.
- Se consolidaron dos pares de respuestas en HNC-001 y HNC-002 para respetar el máximo de cinco respuestas por pregunta sin eliminar los elementos anatómicos evaluados.
- Todas las preguntas tienen entre 2 y 5 respuestas y los puntos de cada pregunta suman 100.

## Criterio vigente para sinónimos y alias

No se exige un número fijo de sinónimos por respuesta. Se incorporan únicamente equivalencias reales, reconocibles y útiles para aceptar distintas formas de respuesta:

- Una forma breve o abreviada, cuando exista y no genere ambigüedad.
- Una expresión coloquial o de uso común, cuando identifique el mismo concepto sin perder precisión.
- Hasta tres tecnicismos adicionales como sugerencias opcionales; no son obligatorios.

Si una respuesta anatómica no tiene un sinónimo breve o coloquial válido, su lista puede permanecer vacía. No se deben crear variantes artificiales, repetir la respuesta original ni aceptar términos que designen otra estructura. La equivalencia inglesa se añade únicamente cuando corresponda de forma semánticamente fiel.

## Integración técnica

- El archivo de categoría se añadió a `BANK_FILES` en `app.js`.
- El cargador Android reconoce el nombre del archivo.
- El filtro del banco admite preguntas con 2 a 5 respuestas.
- Las traducciones principales `q_en` y `a_en` están presentes.
- Los alias español/inglés deben revisarse con el criterio flexible descrito arriba.

## Fuentes

Cada reactivo conserva sus referencias en el campo `source`. Se emplearon referencias de StatPearls/NCBI Bookshelf relacionadas con cráneo, forámenes, cara, músculos faciales y masticatorios, cavidad oral, lengua, glándulas salivales y regiones cervicales. La verificación individual de cada referencia y de la exactitud anatómica sigue formando parte de la revisión.

## Validación estructural

- JSON válido.
- 50 preguntas.
- 50 IDs únicos.
- Entre 2 y 5 respuestas por pregunta.
- Puntos por pregunta: 100.
- Traducciones principales presentes.
- Sinónimos: criterio flexible; solo equivalencias reales, sin cuota obligatoria.
- Estado de aprobación: pendiente de revisión científica y lingüística final.
