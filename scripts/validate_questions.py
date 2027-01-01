#!/usr/bin/env python3
import json, sys
from pathlib import Path
root=Path('app/src/main/assets')
files=sorted(root.glob('questions_cat_*.json'))
errors=[]
if len(files)!=27: errors.append(f'Se esperaban 27 bancos nuevos; encontrados {len(files)}')
for path in files:
    try: data=json.loads(path.read_text(encoding='utf-8'))
    except Exception as exc:
        errors.append(f'{path.name}: JSON inválido: {exc}'); continue
    if not isinstance(data,list): errors.append(f'{path.name}: el banco debe ser una lista'); continue
    if len(data) not in (0,50): errors.append(f'{path.name}: debe tener 0 o exactamente 50 preguntas; tiene {len(data)}')
    for i,q in enumerate(data,1):
        question=q.get('question') or q.get('q') or {}
        if not isinstance(question,dict) or not question.get('es') or not question.get('en'):
            errors.append(f'{path.name} pregunta {i}: falta pregunta ES/EN')
        answers=q.get('answers') or q.get('a') or []
        if not answers: errors.append(f'{path.name} pregunta {i}: faltan respuestas')
        total=0
        for j,a in enumerate(answers,1):
            if isinstance(a,list): errors.append(f'{path.name} pregunta {i}, respuesta {j}: formato antiguo no permitido'); continue
            text=a.get('text',{})
            if not isinstance(text,dict) or not text.get('es') or not text.get('en'):
                errors.append(f'{path.name} pregunta {i}, respuesta {j}: falta texto ES/EN')
            total+=int(a.get('points',0))
        if total!=100: errors.append(f'{path.name} pregunta {i}: los puntos deben sumar 100; suman {total}')
if errors:
    print('VALIDACIÓN DE BANCOS FALLÓ:')
    print('\n'.join('- '+e for e in errors)); sys.exit(1)
print(f'VALIDACIÓN CORRECTA: {len(files)} categorías bilingües; bancos vacíos o completos con 50 preguntas.')
