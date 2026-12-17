# Revisión de categoría 01: Anatomía de cabeza y cuello

**Estado:** En revisión; no aprobada bajo el estándar actual.  
**Archivo:** `app/src/main/assets/category_01_anatomia_cabeza_cuello.json`  
**Rama:** `ui/simple-functional-interface`

## Alcance y contenido

- Se conservan exactamente 50 preguntas, con IDs `HNC-001` a `HNC-050`.
- Preguntas y respuestas principales en español e inglés.
- Cobertura: cráneo, forámenes, nervios craneales, músculos faciales y masticatorios, lengua, cavidad oral, paladar, glándulas salivales, irrigación arterial y anatomía cervical.
- Se consolidaron dos pares de respuestas en HNC-001 y HNC-002 para respetar el máximo de cinco respuestas por pregunta sin eliminar los elementos anatómicos evaluados.
- Todas las preguntas tienen entre 2 y 5 respuestas y los puntos de cada pregunta suman 100.

## Requisito de sinónimos pendiente

El estándar vigente exige exactamente cinco formas alternativas por cada respuesta, con esta distribución: una forma de una palabra, una expresión coloquial común y tres tecnicismos equivalentes. También exige cinco equivalentes en inglés por respuesta.

**Este requisito todavía no está cumplido.** Las listas de sinónimos están incompletas y no se deben considerar aprobados los reactivos hasta completar y revisar clínicamente esas alternativas. Por esa razón, los 50 reactivos conservan el estado `requires_revision`.

## Integración técnica

- El archivo de categoría se añadió a `BANK_FILES` en `app.js`.
- El cargador Android reconoce el nombre del archivo.
- El filtro del banco admite preguntas con 2 a 5 respuestas.
- Las traducciones principales `q_en` y `a_en` están presentes; las listas inglesas de sinónimos requieren completar la revisión.

## Fuentes

Cada reactivo conserva sus referencias en el campo `source`. Se emplearon referencias de StatPearls/NCBI Bookshelf relacionadas con cráneo, forámenes, cara, músculos faciales y masticatorios, cavidad oral, lengua, glándulas salivales y regiones cervicales.

## Validación estructural actual

- JSON válido.
- 50 preguntas.
- 50 IDs únicos.
- Entre 2 y 5 respuestas por pregunta.
- Puntos por pregunta: 100.
- Traducciones principales presentes.
- Sinónimos español/inglés: pendientes.
- Estado de aprobación: pendiente.

No se declara la categoría terminada ni aprobada hasta completar las cinco alternativas por respuesta y verificar su equivalencia semántica en ambos idiomas.
