# Bancos de preguntas bilingües

Hay 27 archivos independientes: `questions_cat_01_*.json` a `questions_cat_27_*.json`. Todos comienzan vacíos deliberadamente. Cada categoría requiere exactamente 50 preguntas para habilitarse.

## Formato por pregunta
```json
[
  {
    "id": "ANAT-001",
    "question": {
      "es": "Menciona una estructura anatómica del diente.",
      "en": "Name an anatomical structure of a tooth."
    },
    "answers": [
      {"text":{"es":"Esmalte","en":"Enamel"},"points":35},
      {"text":{"es":"Dentina","en":"Dentin"},"points":30}
    ]
  }
]
```

Cada pregunta y cada respuesta debe tener traducción española e inglesa. Los puntos deben provenir de la encuesta y sumar 100 por pregunta. Ordenar respuestas de mayor a menor puntuación. No introducir contenido de bancos anteriores.
