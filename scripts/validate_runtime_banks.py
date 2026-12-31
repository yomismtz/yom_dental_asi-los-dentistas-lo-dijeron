#!/usr/bin/env python3
"""Valida exactamente los 47 bancos que carga app.js, admitiendo sus formatos históricos."""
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
warnings = []
total = 0
duplicate_prompts = 0

def normalized(value):
    value = unicodedata.normalize("NFD", str(value or "").strip().casefold())
    value = "".join(ch for ch in value if unicodedata.category(ch) != "Mn")
    return re.sub(r"\s+", " ", value)

def validate_answers(item, filename, index):
    answers = item.get("a")
    if answers is None:
        answers = item.get("answers")

    if isinstance(answers, list):
        if not 3 <= len(answers) <= 7:
            errors.append(f"{filename}:{index}: respuestas deben ser 3-7")
            return
        points = []
        seen = set()
        for pos, answer in enumerate(answers, 1):
            if isinstance(answer, dict):
                label, score = answer.get("text"), answer.get("points")
            elif isinstance(answer, list) and len(answer) >= 2:
                label, score = answer[0], answer[1]
            else:
                errors.append(f"{filename}:{index}: respuesta {pos} tiene formato inválido")
                continue
            key = normalized(label)
            if not key:
                errors.append(f"{filename}:{index}: respuesta {pos} está vacía")
            elif key in seen:
                warnings.append(f"{filename}:{index}: respuesta repetida: {label}")
            seen.add(key)
            if isinstance(score, bool) or not isinstance(score, (int, float)) or score <= 0:
                errors.append(f"{filename}:{index}: puntos inválidos en respuesta {pos}")
            else:
                points.append(score)
        if len(points) == len(answers):
            if sum(points) != 100:
                errors.append(f"{filename}:{index}: los puntos no suman 100")
            elif points.count(max(points)) != 1:
                errors.append(f"{filename}:{index}: debe existir una sola respuesta líder")
        return

    accepted = item.get("accepted_answers")
    weights = item.get("game_weights")
    if not isinstance(accepted, list) or not 3 <= len(accepted) <= 7:
        errors.append(f"{filename}:{index}: falta a/answers o accepted_answers válido")
        return
    if not isinstance(weights, list) or len(weights) != len(accepted):
        errors.append(f"{filename}:{index}: game_weights no coincide con accepted_answers")
        return
    labels = [normalized(x) for x in accepted]
    if any(not x for x in labels):
        errors.append(f"{filename}:{index}: accepted_answers contiene respuestas vacías")
    if len(set(labels)) != len(labels):
        warnings.append(f"{filename}:{index}: accepted_answers contiene respuestas repetidas")
    if any(isinstance(x, bool) or not isinstance(x, (int, float)) or x <= 0 for x in weights):
        errors.append(f"{filename}:{index}: game_weights contiene valores inválidos")
        return
    if sum(weights) != 100 or weights.count(max(weights)) != 1:
        errors.append(f"{filename}:{index}: game_weights debe sumar 100 y tener un único líder")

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

    if isinstance(data, dict) and isinstance(data.get("questions"), list):
        items = data["questions"]
    elif isinstance(data, list):
        items = data
    else:
        errors.append(f"{filename}: raíz debe ser lista o un objeto con questions[]")
        continue

    expected_count = SPECIAL_COUNTS.get(filename, 100)
    if len(items) != expected_count:
        errors.append(f"{filename}: {len(items)} registros; se esperaban {expected_count}")

    seen_questions = set()
    for index, item in enumerate(items, 1):
        total += 1
        if not isinstance(item, dict):
            errors.append(f"{filename}:{index}: registro no es objeto")
            continue
        question = item.get("open_q") or item.get("q") or item.get("question")
        key = normalized(question)
        if not key:
            errors.append(f"{filename}:{index}: falta q/open_q/question")
        elif key in seen_questions:
            duplicate_prompts += 1
        seen_questions.add(key)
        validate_answers(item, filename, index)

if errors:
    print("\n".join(errors))
    if warnings:
        print(f"\nAdvertencias de contenido: {len(warnings)} (primeras 20):")
        print("\n".join(warnings[:20]))
    sys.exit(1)

print(f"OK: {len(EXPECTED)} archivos runtime y {total} registros; formatos y pesos válidos.")
print(f"Prompts repetidos que el runtime deduplica: {duplicate_prompts}.")
if warnings:
    print(f"ADVERTENCIA: {len(warnings)} respuestas repetidas; requieren revisión editorial, no bloquean la validación estructural.")
    print("\n".join(warnings[:20]))
