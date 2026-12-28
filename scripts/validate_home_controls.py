#!/usr/bin/env python3
"""Static regression checks for the four-option Android WebView home screen."""
from html.parser import HTMLParser
from pathlib import Path
import re
ROOT=Path("app/src/main/assets")
HTML=(ROOT/"index.html").read_text(encoding="utf-8")
CSS=(ROOT/"simple-ui.css").read_text(encoding="utf-8")
BOOT=(ROOT/"home-bootstrap.js").read_text(encoding="utf-8")
STUDY=(ROOT/"study-mode.js").read_text(encoding="utf-8")
APP=(ROOT/"app.js").read_text(encoding="utf-8")
BILINGUAL=(ROOT/"bilingual.js").read_text(encoding="utf-8")
CPU=(ROOT/"cpu-opponent.js").read_text(encoding="utf-8")
SETTINGS=(ROOT/"settings.js").read_text(encoding="utf-8")
class Parser(HTMLParser):
 def __init__(self):
  super().__init__();self.stack=[];self.ids={};self.buttons=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs);i=a.get("id")
  if i:self.ids[i]=self.ids.get(i,0)+1
  inside=any("homeActions" in (cl or "").split() for _,cl in self.stack)
  if inside and tag=="button":self.buttons.append(i)
  if tag not in {"area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"}:self.stack.append((tag,a.get("class")))
 def handle_endtag(self,tag):
  for j in range(len(self.stack)-1,-1,-1):
   opened,_=self.stack.pop()
   if opened==tag:break
p=Parser();p.feed(HTML)
expected=["start","cpuStartHome","studyStart","settingsHome"]
assert p.buttons==expected,f"Home buttons incorrect: {p.buttons}"
assert all(p.ids.get(x)==1 for x in ["home","languageToggleHome","start","cpuStartHome","studyStart","settingsHome","study","game","modal"])
duplicates={k:v for k,v in p.ids.items() if v>1};assert not duplicates,f"Duplicate IDs: {duplicates}"
for action in ("run('start'", "run('cpuStartHome'", "run('studyStart'", "run('settingsHome'"): assert action in BOOT, f"Missing handler {action}"
assert "await action();" in BOOT and "reportError(id,err)" in BOOT
assert "async function cpuSetup()" in CPU and "window.DentistasCPU={open:cpuSetup};" in CPU
assert "window.DentistasSettings={open,apply" in SETTINGS
for key in ["settingsLanguage","settingsFontSize","settingsFontFamily","settingsTimer"]:assert key in SETTINGS
assert "async function openStudy()" in STUDY and "await window.DentistasQuestionsReady" in STUDY
assert "window.DentistasStudy={open:openStudy,close:closeStudy,render};" in STUDY
assert "window.DentistasQuestionsReady = questionPoolPromise;" in APP and "async function startNewGame()" in APP
assert "window.DentistasBilingual={" in BILINGUAL
scripts=re.findall(r"<script[^>]+src=['\"]([^'\"]+\.js)['\"]",HTML)
for required in ["app.js","study-mode.js","characters.js","bilingual.js","cpu-opponent.js","settings.js","home-bootstrap.js","menu-controls.js"]:assert required in scripts,f"Missing script {required}"
assert scripts[-1]=="menu-controls.js"
assert "#home .homeActions" in CSS and "grid-template-columns:repeat(2" in CSS
print("Home: 1 vs 1, CPU, study, settings; language/font/size/timer; script order and async bank loading verified.")
