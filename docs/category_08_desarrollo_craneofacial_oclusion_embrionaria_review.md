# Categoría 8 — Desarrollo craneofacial y de la oclusión en etapa embrionaria

**Estado:** banco creado e integrado; revisión académica individual pendiente. Los reactivos mantienen `review_status: requires_revision` hasta su cotejo por especialista.

- Archivo: `category_08_desarrollo_craneofacial_oclusion_embrionaria.json`.
- 50 reactivos, IDs DEO-001 a DEO-050.
- Español e inglés; tres respuestas aceptadas por reactivo.
- Puntuación: 40 + 35 + 25 = 100 puntos.
- Alias vacíos: no se inventaron sinónimos artificiales.

Cobertura: desarrollo facial y faríngeo, palatogénesis, lengua, maxila y mandíbula, ATM, suturas, odontogénesis, fisuras orofaciales y oclusión primaria.

## Bibliografía base
- Moore KL, Persaud TVN, Torchia MG. The Developing Human: Clinically Oriented Embryology. 11th ed. Elsevier; 2020.
- Schoenwolf GC et al. Larsen's Human Embryology. 6th ed. Elsevier; 2021.
- Nanci A. Ten Cate's Oral Histology: Development, Structure, and Function. 9th ed. Elsevier; 2017.
- Proffit WR et al. Contemporary Orthodontics. 6th ed. Elsevier; 2018.

## Revisión pendiente
1. Verificar cada respuesta y ponderación contra capítulos específicos de embriología y odontogénesis.
2. Revisar cronología embrionaria, derivados de arcos y señalización molecular.
3. Comprobar equivalencia técnica español-inglés.
4. Revisar precisión de la relación entre desarrollo embrionario y establecimiento posterior de la oclusión.
5. Ejecutar auditorías del repositorio y compilación Android antes de distribuir.


## Integración técnica

- Registrado en `app.js` como banco de preguntas.
- Habilitado en `questions-loader.js` para lectura desde Android WebView.
- Commit del cargador Android: `e2a46d288a0f244152f231f843802d47290341af`.
- La compilación correspondiente al commit integrado debe concluir satisfactoriamente antes de distribuir la categoría.
