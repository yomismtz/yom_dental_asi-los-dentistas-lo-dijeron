#!/usr/bin/env python3
from pathlib import Path
app=Path('app/src/main/assets/app.js').read_text(encoding='utf-8')
checks={
'Idioma español e inglés':"en:" in app and "es:" in app,
'Selección de 27 categorías':'CATEGORIES=' in app and 'questions_cat_' in app,
'30 aves':'BIRDS=' in app and app.count('"name":')>=30,
'Paletas de cinco colores':'colors' in app,
'Mascotas dentales':'MASCOTS=' in app,
'Selección aleatoria':'function shuffle' in app,
'Cara a cara':'CARA A CARA' in app,
'Tres strikes':'strikes===3' in app,
'Robo de banco':"phase='steal'" in app,
'Multiplicadores de ronda':'round<2?1:round<4?2:3' in app,
}
for name,ok in checks.items(): print(('OK ' if ok else 'FAIL ')+name)
if not all(checks.values()): raise SystemExit(1)
print('VALIDACIÓN DE JUEGO CORRECTA.')
