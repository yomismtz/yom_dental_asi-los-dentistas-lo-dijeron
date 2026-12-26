# Categoría 7 — Datos curiosos de odontología

Estado: banco creado; revisión académica individual pendiente. No marcar como aprobado hasta cotejar cada clave con su fuente y revisión especializada.

- Archivo independiente: `category_07_datos_curiosos_odontologia.json`.
- 50 preguntas, IDs DC-001 a DC-050.
- Español e inglés; 3 respuestas aceptadas por pregunta.
- Puntuación: 40 + 35 + 25 = 100.
- Alias vacíos: no se inventan sinónimos artificiales.
- `review_status: requires_revision` en todos los reactivos.

Cobertura: esmalte, dentina, pulpa, cemento, periodonto, dentición, morfología, desarrollo, saliva, biofilm y microbiota oral.

## Fuentes base
- American Dental Association. MouthHealthy. Tooth: anatomy and tissues. https://www.mouthhealthy.org/all-topics-a-z/tooth
- NIH. Advanced imaging reveals structure of tooth enamel. 2020. https://www.nih.gov/news-events/nih-research-matters/advanced-imaging-reveals-structure-tooth-enamel
- NIDCR. The Tooth Decay Process. https://www.nidcr.nih.gov/health-info/tooth-decay/more-info/tooth-decay-process
- Farci F, Soni A. Histology, Tooth. StatPearls. NCBI Bookshelf; 2023. https://www.ncbi.nlm.nih.gov/books/NBK572055/
- Physiology, Tooth. StatPearls. NCBI Bookshelf. https://www.ncbi.nlm.nih.gov/books/NBK538475/
- Morris AL, Tadi P. Anatomy, Head and Neck, Teeth. StatPearls. NCBI Bookshelf; 2023. https://www.ncbi.nlm.nih.gov/books/NBK557543/
- Anatomy, Permanent Dentition. StatPearls. NCBI Bookshelf. https://www.ncbi.nlm.nih.gov/books/NBK570590/
- InformedHealth.org. How do teeth and the periodontium work? NCBI Bookshelf; 2026. https://www.ncbi.nlm.nih.gov/books/NBK279619/
- WHO. Oral health. https://www.who.int/news-room/fact-sheets/detail/oral-health

## Pendientes
1. Verificación individual de respuestas y ponderaciones.
2. Revisión de equivalencia español-inglés.
3. Revisión de duplicidad con Anatomía, Fisiología y Cariología.
4. Verificación final de fuentes y revisión por especialista.
5. Validación técnica y compilación Android tras integrar el banco.


## Integración técnica

- Registrado en `app.js` como banco de preguntas.
- Habilitado en `questions-loader.js` para lectura desde Android WebView.
- Commit de integración del cargador: `4aae3de7bc51b519f1120038104cabf04e238e92`.
- La compilación y validación automatizada del commit integrado debe completarse antes de declarar la categoría lista para distribuir.
