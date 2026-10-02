"""Funde a copy da narrativa do coach em messages/{pt,en,es}.json.

Namespaces novos (home, bfapp, planos, perguntas, comoFunciona, historias)
são SUBSTITUÍDOS por inteiro; nav, auth e footer são fundidos chave a chave.
No fim verifica que as três línguas têm exatamente as mesmas chaves.
Correr a partir da raiz: python3 scripts/copy-narrativa/merge.py
"""
import json, pathlib

RAIZ = pathlib.Path(__file__).resolve().parents[2]
PASTA = pathlib.Path(__file__).parent
SUBSTITUIR = {"home", "bfapp", "planos", "perguntas", "comoFunciona", "historias"}

def fundir(destino, origem):
    for k, v in origem.items():
        if isinstance(v, dict) and isinstance(destino.get(k), dict):
            fundir(destino[k], v)
        else:
            destino[k] = v

def chaves(o, p=""):
    out = set()
    for k, v in o.items():
        out |= chaves(v, p + k + ".") if isinstance(v, dict) else {p + k}
    return out

resultado = {}
for lang in ("pt", "en", "es"):
    caminho = RAIZ / "messages" / f"{lang}.json"
    msgs = json.loads(caminho.read_text(encoding="utf-8"))
    for f in sorted(PASTA.glob(f"{lang}_*.json")):
        novo = json.loads(f.read_text(encoding="utf-8"))
        for ns, conteudo in novo.items():
            if ns in SUBSTITUIR:
                msgs[ns] = conteudo
            else:
                msgs.setdefault(ns, {})
                fundir(msgs[ns], conteudo)
    caminho.write_text(json.dumps(msgs, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    resultado[lang] = chaves(msgs)

base = resultado["pt"]
for lang in ("en", "es"):
    falta, sobra = base - resultado[lang], resultado[lang] - base
    print(f"{lang}: {len(resultado[lang])} chaves · faltam {len(falta)} · a mais {len(sobra)}")
    for k in sorted(falta)[:20]: print("  falta", k)
    for k in sorted(sobra)[:20]: print("  sobra", k)
print(f"pt: {len(base)} chaves")
