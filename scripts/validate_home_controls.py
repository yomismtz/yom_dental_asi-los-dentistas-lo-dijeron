#!/usr/bin/env python3
"""Static regression checks for the Android WebView home screen."""
from html.parser import HTMLParser
from pathlib import Path
import re

ROOT = Path("app/src/main/assets")
HTML = ROOT / "index.html"
CSS = (ROOT / "simple-ui.css").read_text(encoding="utf-8")
BOOT = (ROOT / "home-bootstrap.js").read_text(encoding="utf-8")
STUDY = (ROOT / "study-mode.js").read_text(encoding="utf-8")
BILINGUAL = (ROOT / "bilingual.js").read_text(encoding="utf-8")

class HomeParser(HTMLParser):
    VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}
    def __init__(self):
        super().__init__()
        self.stack = []
        self.ids = {}
        self.classes = set()
        self.home_buttons = []
        self.language_inside_actions = False
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        element_id = attrs.get("id")
        if element_id:
            self.ids[element_id] = self.ids.get(element_id, 0) + 1
        self.classes.update((attrs.get("class") or "").split())
        inside_actions = any(
            opened_id == "homeActions" or "homeActions" in (classes or "").split()
            for _, opened_id, classes in self.stack
        )
        if inside_actions and tag == "button":
            self.home_buttons.append(element_id)
        if element_id == "languageToggleHome" and inside_actions:
            self.language_inside_actions = True
        if tag not in self.VOID:
            self.stack.append((tag, attrs.get("id"), attrs.get("class")))
    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            opened_tag, _, _ = self.stack.pop()
            if opened_tag == tag:
                break

parser = HomeParser()
parser.feed(HTML.read_text(encoding="utf-8"))
for required in ("home", "languageToggleHome", "start", "studyStart", "help", "study", "game", "modal"):
    assert parser.ids.get(required) == 1, f"ID {required}: se esperaba exactamente una aparición"
duplicates = {element_id: count for element_id, count in parser.ids.items() if count > 1}
assert not duplicates, f"IDs HTML duplicados: {duplicates}"
assert "homeActions" in parser.classes, "Falta la clase .homeActions"
assert not parser.language_inside_actions, "El botón EN no debe estar dentro de .homeActions"
assert parser.home_buttons == ["start", "studyStart", "help"], f"Orden/estructura de botones inesperada: {parser.home_buttons}"

for action in ("run('start'", "run('studyStart'", "run('help'", "run('languageToggleHome'"):
    assert action in BOOT, f"Falta enlace explícito de acción: {action}"
assert "window.DentistasStudy={open:openStudy,close:closeStudy,render};" in STUDY, "Modo estudio no expone acciones al controlador"
assert "window.DentistasGameActions = { start: startNewGame, help: showHelp };" in (ROOT / "app.js").read_text(encoding="utf-8"), "Acciones del juego no están expuestas"
assert "window.DentistasCharacterActions = { setup: showCharacterSetup };" in (ROOT / "characters.js").read_text(encoding="utf-8"), "Configuración de equipos no está expuesta"
assert "window.DentistasBilingual={" in BILINGUAL and "function toggle()" in BILINGUAL, "Selector bilingüe no expone toggle"
assert "await action();" in BOOT, "El controlador debe esperar acciones asíncronas y capturar sus errores"
assert "reportError(id,error)" in BOOT, "Los errores de interacción deben mostrarse al usuario"
APP = (ROOT / "app.js").read_text(encoding="utf-8")
assert "window.DentistasQuestionsReady = questionPoolPromise;" in APP, "No se expone la carga del banco de preguntas"
assert "async function startNewGame()" in APP, "El inicio de partida debe esperar la carga del banco"
assert "dentistas-questions-ready" in APP, "La carga del banco debe notificar su finalización"
assert "async function openStudy()" in STUDY and "await window.DentistasQuestionsReady" in STUDY, "Modo estudio debe esperar el banco antes de renderizar"
assert "questionPoolError" in APP, "Los fallos de carga deben quedar diagnosticados"
assert "#home.home{position:relative!important}" in CSS, "La portada debe ser el contenedor de posicionamiento del botón EN"
assert "#home #languageToggleHome" in CSS and "position:absolute!important" in CSS, "El botón EN debe tener posición independiente"

scripts = re.findall(r'<script[^>]+src=["\']([^"\']+\.js)["\']', HTML.read_text(encoding="utf-8"))
for required in ("app.js", "study-mode.js", "characters.js", "bilingual.js", "home-bootstrap.js"):
    assert required in scripts, f"Falta script {required}"
assert scripts.index("home-bootstrap.js") == len(scripts) - 1, "home-bootstrap.js debe cargar al final"

print("Portada: IDs únicos, botones independientes, acciones reales, promesas, carga del banco y orden de módulos verificados.")
