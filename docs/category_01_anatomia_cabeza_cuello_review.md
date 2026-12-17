# Revisión de categoría 01: Anatomía de cabeza y cuello

**Estado:** 50 reactivos aprobados  
**Archivo:** `app/src/main/assets/category_01_anatomia_cabeza_cuello.json`  
**Rama:** `ui/simple-functional-interface`

## Inventario y clasificación

- Se revisaron los 12 bancos depurados: 2,536 reactivos.
- No había una categoría independiente denominada `Anatomía de cabeza y cuello`.
- Los 25 reactivos etiquetados como `Anatomía dental` se excluyeron de esta categoría para conservar la separación temática.
- Se identificaron contenidos anatómicos dentro de `Fisiología` (glándulas salivales, músculos masticatorios e inervación). No se copiaron mecánicamente: los conceptos se reformularon con enfoque anatómico y se evitaron duplicaciones literales. Los bancos de trabajo originales permanecen intactos para la depuración posterior de Fisiología oral.

## Resultado

- Exactamente 50 reactivos nuevos, IDs `HNC-001` a `HNC-050`.
- Preguntas y respuestas en español e inglés.
- Entre 2 y 6 respuestas aceptadas por reactivo.
- Los puntos de cada reactivo suman 100.
- Sinónimos añadidos cuando existe una variante terminológica útil.
- Cada reactivo incluye fuente y estado `approved`.
- Se cubren cráneo, forámenes, nervios craneales, músculos faciales y masticatorios, lengua, cavidad oral, paladar, glándulas salivales, irrigación arterial y anatomía cervical.

## Fuentes de referencia

Se utilizaron capítulos de StatPearls/NCBI Bookshelf: Anatomy, Head and Neck: Skull; Skull Foramen; Face; Facial Muscles; Mastication Muscles; Oral Cavity; Tongue; Salivary Glands; Suprahyoid Muscle; Anterior Cervical Region; y Posterior Cervical Region. Los enlaces individuales están incluidos en el campo `source` de cada reactivo.

## Validación técnica

- JSON válido.
- 50 IDs únicos.
- 50/50 traducciones completas.
- 50/50 reactivos con 2–6 respuestas.
- 50/50 sumas de puntos = 100.
- 50/50 fuentes presentes.
- 50/50 estado `approved`.

**Integración:** este archivo de categoría se mantiene separado de los 12 bancos activos. No se ha añadido todavía a `BANK_FILES`; la integración en el juego se realizará al terminar la revisión de las 27 categorías, para no mezclar categorías aprobadas con bancos todavía pendientes. No se declara compilación ni APK en esta etapa.
