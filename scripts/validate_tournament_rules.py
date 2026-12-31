#!/usr/bin/env python3
"""Comprueba que las reglas publicadas coincidan con el contrato del runtime."""
import re
from pathlib import Path

ASSETS = Path("app/src/main/assets")
app = (ASSETS / "app.js").read_text(encoding="utf-8")
v2 = (ASSETS / "v2.js").read_text(encoding="utf-8")
specialties = (ASSETS / "specialties.js").read_text(encoding="utf-8")
careo = (ASSETS / "careo.js").read_text(encoding="utf-8")
readme = Path("README.md").read_text(encoding="utf-8")

def require(condition, message):
    if not condition:
        raise SystemExit("ERROR: " + message)

require(re.search(r"const\s+GAME_SIZE\s*=\s*8\s*;", app), "GAME_SIZE debe ser 8")
require(re.search(r"const\s+TURN_SECONDS\s*=\s*30\s*;", app), "el tiempo inicial debe ser 30 s")
require(re.search(r"if\s*\(index\s*<=\s*1\)\s*return\s*1\s*;\s*if\s*\(index\s*<=\s*3\)\s*return\s*2\s*;\s*return\s*3\s*;", app), "multiplicadores deben ser ×1/×2/×3 por bloques")
require("[10,15,20,30].includes(Number(s.timer))" in v2, "configuración debe aceptar 10, 15, 20 y 30 s")
require("timerRemaining=v2TimerSeconds" in v2, "temporizador V2 debe usar el tiempo configurado")
require("let remaining=v2TimerSeconds" in careo, "careo debe usar el tiempo configurado")
require("Cada partida tiene <b>8 rondas</b>" in specialties, "instrucciones visibles deben indicar 8 rondas")
require("rondas 5–8 <b>×3</b>" in specialties, "instrucciones visibles deben indicar multiplicador ×3")
require("<b>10, 15, 20 o 30 segundos</b>" in specialties, "instrucciones visibles deben describir opciones de tiempo")
require("8 rondas" in readme and "rondas 5–8, **×3**" in readme, "README debe reflejar rondas y multiplicadores")
require("10, 15, 20 o 30 segundos" in readme, "README debe documentar tiempos configurables")
require("47 archivos de banco" in readme and "5,100 registros brutos" in readme, "README debe describir inventario runtime")
print("OK: reglas runtime, instrucciones y README coinciden.")
