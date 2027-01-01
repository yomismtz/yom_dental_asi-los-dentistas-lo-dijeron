#!/usr/bin/env python3
from pathlib import Path
import sys
root=Path('app/src/main/assets')
index=(root/'index.html').read_text(encoding='utf-8')
app=(root/'app.js').read_text(encoding='utf-8')
manifest=Path('app/src/main/AndroidManifest.xml').read_text(encoding='utf-8')
errors=[]
for token in ['questions-loader.js','app.js','game.css']:
    if token not in index: errors.append('Falta recurso: '+token)
for token in ['CATEGORIES=','BIRDS=','MASCOTS=','switchLang','function setup','function drawGame','function strike','function reveal','CARA A CARA','questions_cat_']:
    if token not in app: errors.append('Falta función/configuración: '+token)
if 'screenOrientation=' in manifest: errors.append('La app no debe bloquear la orientación')
if len(list((root/'aves/personajes').glob('*.png'))) != 30: errors.append('Deben existir 30 ilustraciones de aves')
if len(list((root/'aves/sonidos').glob('*.mp3'))) < 20: errors.append('Faltan sonidos de especies existentes')
if errors:
    print('VALIDACIÓN UI FALLÓ:\n'+'\n'.join('- '+x for x in errors));sys.exit(1)
print('VALIDACIÓN UI CORRECTA: app bilingüe, 30 aves, mecánica de rondas y bancos nuevos.')
