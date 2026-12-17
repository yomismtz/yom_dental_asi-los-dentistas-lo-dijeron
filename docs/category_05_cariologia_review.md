# Categoría 05 — Cariología

## Alcance y contenido
- 50 reactivos bilingües (español/inglés), IDs CAR-001 a CAR-050.
- 150 opciones de respuesta: tres por reactivo, redactadas específicamente para la pregunta correspondiente.
- Puntuación por reactivo: 40 + 35 + 25 = 100 puntos.
- Traducciones alineadas por índice entre español e inglés.
- Alias vacíos intencionalmente: no se añadieron sinónimos artificiales.

## Validación técnica
- JSON parseable.
- 50 identificadores únicos y consecutivos.
- Categoría uniforme: Cariología.
- Preguntas y opciones en ambos idiomas.
- Entre 3 y 5 opciones por pregunta.
- Suma de puntuación igual a 100 en cada reactivo.
- Estado de revisión conservado como `requires_revision` hasta completar aprobación académica formal.
- Integración de carga en `app.js` y `questions-loader.js` previamente realizada.

## Cobertura temática
Fundamentos y definición de caries; biopelícula y ecología microbiana; azúcares; saliva; desmineralización y remineralización; curva de Stephan; lesiones cavitadas y no cavitadas; actividad y detención; ICDAS; detección y diagnóstico; radiografía; evaluación de riesgo; manejo no operatorio; fluoruro; dentífricos y barniz; selladores; infiltración resinosa; tratamiento restaurador atraumático; remoción selectiva; mínima intervención; caries de primera infancia y radicular; seguimiento; educación e índices epidemiológicos.

## Bibliografía de referencia
- Fejerskov O, Nyvad B, Kidd E, eds. *Dental Caries: The Disease and Its Clinical Management*. 3rd ed. Wiley-Blackwell; 2015.
- World Health Organization. *Global Oral Health Status Report*. 2022.
- ICDAS Foundation. *International Caries Detection and Assessment System: criteria and clinical guide*.
- American Academy of Pediatric Dentistry. *Caries-risk Assessment and Management for Infants, Children, and Adolescents*. Revisión vigente.
- Wright JT, et al. Evidence-based clinical practice guideline on nonrestorative treatments for carious lesions. *JADA*. 2018;149(10):837-849.e19.
- Wright JT, et al. Evidence-based clinical practice guideline for the use of pit-and-fissure sealants. *JADA*. 2016;147(8):631-645.

## Estado académico
Las opciones de respuesta ya fueron individualizadas para evitar la reutilización de respuestas genéricas entre preguntas. Esto constituye una corrección de contenido, no una aprobación académica final. Antes de marcar el banco como aprobado, un odontólogo/docente debe revisar reactivo por reactivo la precisión conceptual, la pertinencia de cada opción, la traducción y la correspondencia de la referencia bibliográfica. Las referencias anteriores son bibliografía base y no se presentan como citas verificadas individualmente para cada reactivo.

## Criterio de cierre
La validación estructural y la compilación Android deben pasar sobre este commit. El estado académico seguirá como `requires_revision` hasta completar la revisión especializada descrita arriba.
