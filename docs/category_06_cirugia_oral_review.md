# Categoría 06 — Cirugía oral

## Alcance
- 50 preguntas bilingües (español/inglés), IDs CO-001 a CO-050.
- 150 opciones de respuesta, tres por reactivo, redactadas para la pregunta específica.
- Puntuación por pregunta: 40 + 35 + 25 = 100 puntos.
- Traducciones alineadas por índice.
- Sin alias artificiales.
- Estado académico: `requires_revision`.

## Cobertura temática
Evaluación preoperatoria y clasificación ASA; consentimiento informado; prevención de infecciones y esterilización; exodoncia simple y quirúrgica; instrumental; colgajos, incisiones, osteotomía y odontosección; preservación alveolar; hemostasia y suturas; cicatrización; alveolitis; infección odontógena y signos de alarma; comunicación oroantral; terceros molares; riesgo nervioso; evaluación radiográfica e imagen tridimensional; biopsia; pacientes con tratamiento antitrombótico; instrucciones y complicaciones postoperatorias.

## Integración técnica
- Archivo: `app/src/main/assets/category_06_cirugia_oral.json`.
- Registrado en `BANK_FILES` de `app.js`.
- Añadido al patrón de lectura de activos nativos de `questions-loader.js`.
- JSON estructurado con identificadores únicos, tres opciones por reactivo y suma de 100 puntos.

## Bibliografía base
- Hupp JR, Ellis E, Tucker MR. *Contemporary Oral and Maxillofacial Surgery*. 7th ed. Elsevier; 2019.
- Miloro M, et al. *Peterson's Principles of Oral and Maxillofacial Surgery*. 4th ed. Springer; 2022.
- American Association of Oral and Maxillofacial Surgeons. Clinical resources and position papers relevant to third molar management and office-based surgery.
- American Dental Association. Clinical guidance on antibiotic stewardship and management of patients receiving anticoagulant or antiplatelet medications.
- American Society of Anesthesiologists. ASA Physical Status Classification System.

## Límites de revisión
Las referencias son bibliografía base para orientar la revisión temática, no una verificación fuente-por-fuente de cada opción. Los reactivos sobre infección, vía aérea, anticoagulantes, lesiones nerviosas, terceros molares, coronectomía y biopsia requieren revisión especializada antes de utilizarse como material de evaluación clínica. El banco no sustituye protocolos institucionales ni juicio clínico.

## Criterio de cierre
Pendiente: validación automatizada completa, auditoría de traducción, revisión académica reactivo por reactivo y compilación Android exitosa sobre el commit final.
