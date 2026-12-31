#!/usr/bin/env python3
"""Auditoría editorial y estructural de los 47 bancos cargados por el runtime.

El nombre audit_4700.py se conserva por compatibilidad con invocaciones existentes;
el alcance vigente es de 5,100 registros brutos (45 bancos de 100 y dos de 300).
No sustituye la revisión académica humana ni modifica los bancos.
"""
import json
import re
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path

ASSETS = Path("app/src/main/assets")
BANK_FILES = (
    [ASSETS / f"bank44_original_{n:02d}.json" for n in range(1, 46)]
    + [
        ASSETS / "nomenclatura_etimologia_300.json",
        ASSETS / "laboratorio_ortodoncia_ortopedia_300.json",
    ]
)
EXPECTED_COUNTS = {path.name: (300 if path.name.endswith("_300.json") else 100) for path in BANK_FILES}
REPORT = Path("build/question_audit_5100.json")
REPORT.parent.mkdir(parents=True, exist_ok=True)

PLACEHOLDER_PHRASES = (
    "evaluación sistemática", "correlación clínica", "reevaluación documentada",
    "evaluación contextual", "manejo interdisciplinario", "seguimiento documentado"
)

def norm(value):
    value = unicodedata.normalize("NFD", str(value or ""))
    value = "".join(ch for ch in value if unicodedata.category(ch) != "Mn").casefold()
    return re.sub(r"[^a-z0-9]+", " ", value).strip()

def words(value):
    return [word for word in re.split(r"\s+", str(value).strip()) if word]

summary = {
    "target": {"runtime_files": 47, "records": 5100, "original_banks": 45, "expanded_banks": 2},
    "runtime": {"files_found": 0, "records": 0, "files": {}},
    "answers": {"total": 0, "over_3_words": 0, "with_aliases": 0},
    "issues": {"structural": [], "long_answer_examples": [], "placeholder_examples": []},
    "repetition": {
        "question_text_duplicates": 0, "answer_set_duplicates": 0,
        "most_repeated_answers": []
    },
}
seen_questions = Counter()
answer_sets = Counter()
answer_texts = Counter()
category_stats = defaultdict(Counter)

def load_items(data, filename):
    if isinstance(data, list):
        return data
    if isinstance(data, dict) and isinstance(data.get("questions"), list):
        return data["questions"]
    summary["issues"]["structural"].append(f"{filename}: raíz no es lista ni objeto questions[]")
    return []

def extract_answers(question, prefix):
    raw = question.get("a", question.get("answers"))
    if isinstance(raw, list):
        parsed = []
        for pos, answer in enumerate(raw, 1):
            if isinstance(answer, dict):
                label = answer.get("text", answer.get("answer", ""))
                points = answer.get("points", answer.get("score"))
                aliases = answer.get("aliases", [])
            elif isinstance(answer, list) and len(answer) >= 2:
                label, points = answer[0], answer[1]
                aliases = answer[2] if len(answer) > 2 else []
            else:
                summary["issues"]["structural"].append(f"{prefix}: respuesta {pos} inválida")
                continue
            parsed.append((label, points, aliases if isinstance(aliases, list) else []))
        return parsed

    accepted = question.get("accepted_answers")
    weights = question.get("game_weights")
    if isinstance(accepted, list) and isinstance(weights, list) and len(accepted) == len(weights):
        return [(label, points, []) for label, points in zip(accepted, weights)]

    summary["issues"]["structural"].append(f"{prefix}: falta formato de respuestas reconocido")
    return []

def audit_items(items, filename):
    summary["runtime"]["files"][filename] = len(items)
    expected = EXPECTED_COUNTS[filename]
    if len(items) != expected:
        summary["issues"]["structural"].append(
            f"{filename}: {len(items)} registros; se esperaban {expected}"
        )

    for index, question in enumerate(items, 1):
        prefix = f"{filename}:{index}"
        summary["runtime"]["records"] += 1
        if not isinstance(question, dict):
            summary["issues"]["structural"].append(f"{prefix}: registro no es objeto")
            continue

        category = str(question.get("cat", question.get("category", ""))).strip()
        difficulty = str(question.get("difficulty", "")).strip()
        category_stats[category]["total"] += 1
        if difficulty:
            category_stats[category][difficulty] += 1

        prompt = question.get("q") or question.get("open_q") or question.get("question") or ""
        if not norm(prompt):
            summary["issues"]["structural"].append(f"{prefix}: pregunta vacía")
        else:
            seen_questions[norm(prompt)] += 1

        answers = extract_answers(question, prefix)
        if not 3 <= len(answers) <= 7:
            summary["issues"]["structural"].append(f"{prefix}: respuestas fuera de 3-7")
            continue

        points = []
        answer_set = []
        for label, score, aliases in answers:
            label = str(label or "").strip()
            if not label:
                summary["issues"]["structural"].append(f"{prefix}: respuesta vacía")
                continue
            summary["answers"]["total"] += 1
            if aliases:
                summary["answers"]["with_aliases"] += 1
            count = len(words(label))
            if count > 3:
                summary["answers"]["over_3_words"] += 1
                if len(summary["issues"]["long_answer_examples"]) < 100:
                    summary["issues"]["long_answer_examples"].append(
                        {"file": filename, "id": question.get("id"), "answer": label, "words": count}
                    )
            normalized_answer = norm(label)
            answer_texts[normalized_answer] += 1
            answer_set.append(normalized_answer)
            if any(norm(phrase) in normalized_answer for phrase in PLACEHOLDER_PHRASES):
                if len(summary["issues"]["placeholder_examples"]) < 100:
                    summary["issues"]["placeholder_examples"].append(
                        {"file": filename, "id": question.get("id"), "answer": label}
                    )
            if isinstance(score, bool) or not isinstance(score, (int, float)) or score <= 0:
                summary["issues"]["structural"].append(f"{prefix}: puntos inválidos")
            else:
                points.append(score)

        if len(points) == len(answers):
            if sum(points) != 100:
                summary["issues"]["structural"].append(f"{prefix}: puntos no suman 100")
            elif points.count(max(points)) != 1:
                summary["issues"]["structural"].append(f"{prefix}: líder empatado")
        answer_sets[tuple(sorted(answer_set))] += 1

for path in BANK_FILES:
    if not path.is_file():
        summary["issues"]["structural"].append(f"{path.name}: archivo faltante")
        continue
    summary["runtime"]["files_found"] += 1
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except Exception as exc:
        summary["issues"]["structural"].append(f"{path.name}: JSON inválido: {exc}")
        continue
    audit_items(load_items(data, path.name), path.name)

summary["repetition"]["question_text_duplicates"] = sum(n - 1 for n in seen_questions.values() if n > 1)
summary["repetition"]["answer_set_duplicates"] = sum(n - 1 for n in answer_sets.values() if n > 1)
summary["repetition"]["most_repeated_answers"] = [
    {"answer": answer, "count": count}
    for answer, count in answer_texts.most_common(30)
]
summary["answers"]["over_3_words_percent"] = round(
    100 * summary["answers"]["over_3_words"] / max(1, summary["answers"]["total"]), 2
)
summary["categories"] = {key: dict(value) for key, value in sorted(category_stats.items())}
summary["status"] = {
    "runtime_files_ok": summary["runtime"]["files_found"] == 47,
    "runtime_count_ok": summary["runtime"]["records"] == 5100,
    "structural_ok": not summary["issues"]["structural"],
}
REPORT.write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
print(json.dumps({
    "runtime_files": summary["runtime"]["files_found"],
    "runtime_records": summary["runtime"]["records"],
    "answers": summary["answers"]["total"],
    "answers_over_3_words": summary["answers"]["over_3_words"],
    "placeholder_examples_found": len(summary["issues"]["placeholder_examples"]),
    "question_text_duplicates": summary["repetition"]["question_text_duplicates"],
    "answer_set_duplicates": summary["repetition"]["answer_set_duplicates"],
    "structural_issues": len(summary["issues"]["structural"]),
    "report": str(REPORT),
    "status": summary["status"],
}, ensure_ascii=False, indent=2))
