# Categoría 05 — Cariología

## Alcance y contenido
- 50 reactivos bilingües (español/inglés), IDs CAR-001 a CAR-050.
- 150 opciones: tres por reactivo, redactadas para la pregunta específica.
- Puntuación por reactivo: 40 + 35 + 25 = 100 puntos.
- Traducciones alineadas por índice entre español e inglés.
- Alias vacíos intencionalmente; no se agregaron sinónimos artificiales.
- Campo de referencia asignado según el tema de cada reactivo.

## Validación técnica
- JSON parseable.
- 50 identificadores únicos y consecutivos.
- Categoría uniforme: Cariología.
- Preguntas y opciones presentes en español e inglés.
- Entre 3 y 5 opciones por pregunta.
- Suma de puntuación igual a 100 en cada reactivo.
- Estado `requires_revision` hasta aprobación académica especializada.
- Integración de carga en `app.js` y `questions-loader.js` previamente realizada.

## Cobertura
Fundamentos; biopelícula y ecología microbiana; azúcares; saliva; desmineralización y remineralización; curva de Stephan; lesiones cavitadas y no cavitadas; actividad y detención; ICDAS; detección y diagnóstico; radiografía; evaluación de riesgo; manejo no operatorio; fluoruro; dentífricos y barniz; selladores; infiltración resinosa; tratamiento restaurador atraumático; remoción selectiva; mínima intervención; caries de primera infancia y radicular; seguimiento; educación e índices epidemiológicos.

## Fuentes consultadas para sustentar el marco de contenido
- Fejerskov O, Nyvad B, Kidd E, eds. *Dental Caries: The Disease and Its Clinical Management*. 3rd ed. Wiley-Blackwell; 2015.
- World Health Organization. *Global Oral Health Status Report*. 2022; *Guideline: Sugars Intake for Adults and Children*. 2015; *Oral Health Surveys: Basic Methods*. 5th ed. 2013.
- ICDAS Foundation. *International Caries Detection and Assessment System: criteria and clinical guide*.
- American Dental Association. *Caries Risk Assessment and Management*; *Dental Sealants*; *Evidence-Based Clinical Practice Guideline on Nonrestorative Treatments for Carious Lesions*.
- American Dental Association / American Academy of Pediatric Dentistry. *Evidence-Based Clinical Practice Guideline for the Use of Pit-and-Fissure Sealants*. JADA; 2016.
- American Academy of Pediatric Dentistry. *Policy on Early Childhood Caries (ECC): Classifications, Consequences, and Preventive Strategies*; *Fluoride Therapy*.

## Límites de la revisión académica
Se corrigió la reutilización de opciones genéricas y se alinearon las referencias bibliográficas por tema. Se contrastó el marco de manejo no operatorio, riesgo y selladores con recursos clínicos de ADA y AAPD. Esto no sustituye una revisión clínica formal reactivo por reactivo por un odontólogo/docente: especialmente deben revisarse matices de microbiología, actividad de lesión, diagnóstico radiográfico, dosis/concentraciones de fluoruro y criterios pediátricos antes de cambiar el estado a aprobado. Las referencias del banco son apoyo temático, no una declaración de que cada frase haya sido validada individualmente contra una fuente primaria.

## Criterio de cierre
La categoría está corregida en contenido y estructura y lista para validación de CI y compilación Android sobre el commit final. El estado académico permanece `requires_revision` hasta completar la aprobación especializada.
