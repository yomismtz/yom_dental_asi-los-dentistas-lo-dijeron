# Categoría 04 — Aparatos dentomaxilares

## Estado técnico
- Banco JSON creado: `app/src/main/assets/category_04_aparatos_dentomaxilares.json`.
- 50 reactivos bilingües, identificadores ADM-001 a ADM-050.
- 150 opciones registradas; la puntuación de cada reactivo suma 100.
- IDs únicos y estructura JSON comprobados tras recuperar el archivo desde GitHub.
- Integración registrada en `app/src/main/assets/app.js` y `app/src/main/assets/questions-loader.js`.
- Estado de revisión: `requires_revision`; no se considera aprobada académicamente.

## Alcance temático
Aparatos fijos y removibles, expansión maxilar, ortopedia funcional, mantenedores y recuperadores de espacio, manejo de hábitos, planos de mordida, férulas, retención, elásticos, resortes, anclaje, higiene, complicaciones y seguimiento.

## Limitación académica importante
Esta versión es un borrador estructural bilingüe. Varias opciones de respuesta son criterios generales de selección, seguridad y seguimiento reutilizados entre preguntas; por ello no deben tratarse todavía como claves específicas y definitivas para cada aparato. Antes de publicar la categoría en el juego se debe sustituir cada conjunto de opciones por respuestas directamente vinculadas con su pregunta, verificar la clave y contrastar cada reactivo con fuentes específicas. Las referencias bibliográficas incluidas son bibliografía candidata, no una validación pregunta por pregunta.

## Bibliografía candidata para revisión
- Proffit WR et al. *Contemporary Orthodontics*. 6th ed. Elsevier; 2019.
- Graber LW et al. *Orthodontics: Current Principles and Techniques*. 7th ed. Elsevier; 2022.
- American Academy of Pediatric Dentistry. *Management of the Developing Dentition and Occlusion in Pediatric Dentistry*, revisión vigente.

## Criterio de cierre
No marcar como terminada hasta completar la revisión académica individual, corregir opciones y claves, ejecutar validaciones específicas de esta categoría y obtener una compilación Android exitosa que incluya el banco.
