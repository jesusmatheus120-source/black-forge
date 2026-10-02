"""Remove de messages/*.json os namespaces da narrativa antiga que deixaram
de ser renderizados a 2026-10-01 (incluem "não é inteligência artificial",
"calistenia e treino militar" e copy de roadmap). Removê-los evita que
voltem a ser reutilizados por engano.

PRESERVADO de propósito: `stories.profiles` (os 9 perfis — Direção Mestra
§27, só se removem por decisão explícita) e `method` (usado pelo passo 16
do questionário).
"""
import json, pathlib

RAIZ = pathlib.Path(__file__).resolve().parents[2]
REMOVER = ["hero", "how", "sistema", "planosTeaser", "bfappReveal", "porqueBlackForge",
           "contraste", "planosCompleto", "momentos", "personas", "howItWorks",
           "pricingPage", "faqPage"]

for lang in ("pt", "en", "es"):
    p = RAIZ / "messages" / f"{lang}.json"
    m = json.loads(p.read_text(encoding="utf-8"))
    for ns in REMOVER:
        m.pop(ns, None)
    if "stories" in m:
        m["stories"] = {"profiles": m["stories"]["profiles"]}
    p.write_text(json.dumps(m, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(lang, "namespaces:", len(m))
