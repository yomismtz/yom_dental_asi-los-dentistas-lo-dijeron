#!/usr/bin/env python3
"""Valida exactamente los 47 bancos declarados por app.js y sus dos formatos runtime."""
import json
import re
import sys
import unicodedata
from pathlib import Path

ASSETS = Path("app/src/main/assets")
EXPECTED = (
    [f"bank44_original_{n:02d}.json" for n in range(1, 46)]
    + ["nomenclatura_etimologia_300.json", "laboratorio_ortodoncia_ortopedia_300.json"]
)
SPECIAL_COUNTS = {
    "nomenclatura_etimologia_300.json": 300,
    "laboratorio_ortodoncia_ortopedia_300.json": 300,
}
errors = []
total = 0
duplicate_prompts = 0

def normalized(value):
    return re.sub(r"\s+", " ", str(value or "").strip().casefold())

def validate_answers(item, path, index):
    answers = item.get("a")
    if isinstance(answers, list):
        if not 3 <= len(answers) <= 7:
            errors.append(f"{path}:{index}: a debe tener 3-7 respuestas")
            return
        points = []
        seen = set()
        for pos, answer in enumerate(answers, 1):
            if not isinstance(answer, list) or len(answer) < 2:
                errors.append(f"{path}:{index}: respuesta {pos} debe ser [texto, puntos]")
                continue
            label, score = answer[0], answer[1]
            key = normalized(label)
            if not key or key in seen:
                errors.append(f"{path}:{index}: respuesta {pos} vacía o duplicada")
            seen.add(key)
            if isinstance(score, bool) or not isinstance(score, (int, float)) or score <= 0:
                errors.append(f"{path}:{index}: puntos inválidos en respuesta {pos}")
            else:
                points.append(score)
        if len(points) == len(answers):
            if sum(points) != 100:
                errors.append(f"{path}:{index}: los puntos de a no suman 100")
            elif points.count(max(points)) != 1:
                errors.append(f"{path}:{index}: a debe tener un único valor líder")
        return

    accepted = item.get("accepted_answers")
    weights = item.get("game_weights")
    if not isinstance(accepted, list) or not 3 <= len(accepted) <= 7:
        errors.append(f"{path}:{index}: falta a o accepted_answers válido")
        return
    if not isinstance(weights, list) or len(weights) != len(accepted):
        errors.append(f"{path}:{index}: game_weights no coincide con accepted_answers")
        return
    labels = [normalized(x) for x in accepted]
    if any(not x for x in labels) or len(set(labels)) != len(labels):
        errors.append(f"{path}:{index}: accepted_answers contiene respuestas vacías o duplicadas")
    if any(isinstance(x, bool) or not isinstance(x, (int, float)) or x <= 0 for x in weights):
        errors.append(f"{path}:{index}: game_weights contiene valores inválidos")
        return
    if sum(weights) != 100 or weights.count(max(weights)) != 1:
        errors.append(f"{path}:{index}: game_weights debe sumar 100 y tener un único líder")

for filename in EXPECTED:
    path = ASSETS / filename
    if not path.is_file():
        errors.append(f"{filename}: archivo faltante")
        continue
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except Exception as exc:
        errors.append(f"{filename}: JSON inválido: {exc}")
        continue
    if not isinstance(data, list):
        errors.append(f"{filename}: la raíz debe ser una lista")
        continue
    expected_count = SPECIAL_COUNTS.get(filename, 100)
    if len(data) != expected_count:
        errors.append(f"{filename}: {len(data)} registros; se esperaban {expected_count}")
    seen_questions = set()
    for index, item in enumerate(data, 1):
        total += 1
        if not isinstance(item, dict):
            errors.append(f"{filename}:{index}: registro no es objeto")
            continue
        question = item.get("open_q") or item.get("q")
        key = normalized(question)
        if not key:
            errors.append(f"{filename}:{index}: falta q/open_q")
        elif key in seen_questions:
            duplicate_prompts += 1
        seen_questions.add(key)
        validate_answers(item, filename, index)

if errors:
    print("\n".join(errors))
    sys.exit(1)
print(f"OK: {len(EXPECTED)} archivos runtime y {total} registros; formatos y pesos válidos. {duplicate_prompts} prompts repetidos quedan sujetos a la deduplicación ya aplicada por el runtime.")
