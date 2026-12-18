# Revisión de categoría 03: Anestesia dental

**Estado:** Banco creado e integrado; pendiente de cotejación académica individual.  
**Archivo:** `app/src/main/assets/category_03_anestesia_dental.json`  
**Rama:** `ui/simple-functional-interface`

## Inventario
- 50 reactivos, IDs DAA-001 a DAA-050.
- Preguntas y respuestas en español e inglés.
- Entre 3 y 5 respuestas por reactivo; cada pregunta suma exactamente 100 puntos.
- Campos bilingües y arreglos paralelos alineados; no se fuerzan sinónimos artificiales.
- Revisión académica pendiente.

## Cobertura
Fundamentos y mecanismo de acción; anestésicos tipo amida y éster; lidocaína, articaína, mepivacaína, prilocaína y bupivacaína; vasoconstrictores; evaluación preoperatoria, cálculo de dosis y seguridad de inyección; bloqueos mandibulares y maxilares; anestesia palatina e infiltraciones; técnicas intraligamentaria, intraósea e intrapulpar; comprobación del éxito; complicaciones locales, reacciones psicógenas y toxicidad sistémica; consideraciones cardiovasculares, embarazo y pacientes pediátricos; manejo de agujas y cartuchos; registro clínico y prevención de mordeduras de tejidos blandos.

## Fuentes base
- Malamed SF. *Handbook of Local Anesthesia*. 7th ed. Elsevier.
- Becker DE, Reed KL. *Essentials of Local Anesthetic Pharmacology*.
- AAPD. *Use of Local Anesthesia for Pediatric Dental Patients*.
- ASRA. *Local Anesthetic Systemic Toxicity Checklist*.
- CDC. *Guidelines for Infection Control in Dental Health-Care Settings*.
- ACOG. *Oral Health Care During Pregnancy and Through the Lifespan*.
- Hargreaves KM, Berman LH. *Cohen's Pathways of the Pulp*. 12th ed.
- Fichas técnicas vigentes de cada formulación.

Las fuentes generales no sustituyen la verificación de cada afirmación con el capítulo o ficha técnica correspondiente. Las dosis máximas y recomendaciones clínicas deben cotejarse con el etiquetado local vigente; este banco es material didáctico y no una instrucción de prescripción.

## Integración técnica
Banco independiente agregado a `BANK_FILES`; cargador Android actualizado para reconocer categoría 03.

## Validación estructural
JSON válido; 50 preguntas e IDs únicos; 3–5 respuestas por pregunta; 100 puntos por pregunta; traducciones y arreglos paralelos alineados. Estado académico: pendiente de cotejación individual.
