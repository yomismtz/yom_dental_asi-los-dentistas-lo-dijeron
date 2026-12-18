# Revisión de categoría 01: Anatomía de cabeza y cuello

**Estado:** Revisión de contenido y estructura completada; pendiente de validación académica final antes de aprobar.  
**Archivo:** `app/src/main/assets/category_01_anatomia_cabeza_cuello.json`  
**Rama:** `ui/simple-functional-interface`

## Inventario

- 50 preguntas, IDs únicos `HNC-001` a `HNC-050`.
- 172 respuestas en total.
- Preguntas y respuestas principales en español e inglés.
- Entre 2 y 5 respuestas por pregunta.
- Cada pregunta suma exactamente 100 puntos.
- Arreglos de respuestas y traducciones alineados; alias español/inglés alineados.

## Criterio de alias

No existe una cuota de sinónimos. Se agregan solo variantes que puedan ser aceptadas sin cambiar el significado anatómico:
- Forma corta o abreviada, cuando sea inequívoca.
- Término coloquial o tradicional, cuando sea realmente equivalente.
- Hasta tres tecnicismos alternativos como sugerencias opcionales.

Los campos de alias pueden quedar vacíos. No se agregan repeticiones, traducciones mecánicas ni términos que designen estructuras diferentes. La revisión actual conserva solo alias que tienen una equivalencia defendible, como «maxilar inferior» para mandíbula, «glándula submaxilar» para submandibular y «diente del axis/dens» para el proceso odontoides.

## Correcciones de contenido realizadas

- **HNC-014:** se precisó «vientre frontal del músculo occipitofrontal» en lugar de «frontal», para evitar confusión con el hueso frontal; se ajustó la traducción inglesa.
- **HNC-016:** se especificó «músculo temporal» para distinguirlo del hueso temporal.
- **HNC-029:** se completaron los límites de la cavidad oral, incluyendo el límite anterior (labios), el techo (paladar duro y blando) y los límites laterales; se ajustaron las puntuaciones a 20 puntos por respuesta.
- **HNC-043:** se corrigió la pregunta para referirse a la inervación por el asa cervical en conjunto, sin atribuirla exclusivamente a su raíz inferior.

## Integración técnica

- El archivo está incorporado en `BANK_FILES` de `app.js`.
- El cargador reconoce el nombre del archivo.
- El filtro de preguntas admite de 2 a 5 respuestas.

## Fuentes y control académico

Cada reactivo conserva una referencia en el campo `source`, principalmente capítulos de StatPearls/NCBI Bookshelf sobre cráneo, forámenes, cara, músculos, lengua, cavidad oral, glándulas salivales y regiones cervicales. La presencia de una referencia no sustituye la verificación de cada afirmación contra el texto fuente. La aprobación académica final requiere esa comprobación.

## Validación estructural de esta revisión

- JSON válido.
- 50 preguntas y 50 IDs únicos.
- 172 respuestas.
- 2–5 respuestas por pregunta.
- 100 puntos por pregunta.
- Traducciones principales y arreglos paralelos alineados.
- Alias opcionales; no hay un mínimo obligatorio.
