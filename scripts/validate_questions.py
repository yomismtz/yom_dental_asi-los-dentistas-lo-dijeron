#!/usr/bin/env python3
import glob
import json
import sys
from pathlib import Path

files = sorted(glob.glob('app/src/main/assets/questions*.json'))
errors = []
if not files:
    errors.append('No se encontraron archivos questions*.json')

for filename in files:
    try:
        data = json.loads(Path(filename).read_text(encoding='utf-8'))
    except Exception as exc:
        errors.append(f'{filename}: JSON inválido: {exc}')
        continue
    if not isinstance(data, list):
        errors.append(f'{filename}: el banco debe ser una lista JSON')
    elif data:
        errors.append(f'{filename}: el banco legado debe permanecer vacío; contiene {len(data)} registros')

if errors:
    print('VALIDACIÓN FALLIDA')
    for error in errors:
        print('-', error)
    sys.exit(1)

print(f'VALIDACIÓN CORRECTA: {len(files)} bancos JSON vacíos; listo para cargar los nuevos documentos.')
