#!/usr/bin/env python3
"""Собирает public/ из src/: подставляет {{КЛЮЧ}} из config.json. Без зависимостей."""
import json, pathlib, re, shutil

ROOT = pathlib.Path(__file__).parent
cfg = json.loads((ROOT / "config.json").read_text(encoding="utf-8"))
cfg["PRICE_FMT"] = f'{int(cfg["PRICE"]):,}'.replace(",", " ")
src, out = ROOT / "src", ROOT / "public"
shutil.rmtree(out, ignore_errors=True)
shutil.copytree(src, out)
partials = {p.stem: p.read_text(encoding="utf-8") for p in (ROOT / "partials").glob("*.html")}
for f in out.rglob("*"):
    if f.suffix not in (".html", ".js", ".css", ".txt", ".xml"):
        continue
    t = f.read_text(encoding="utf-8")
    t = re.sub(r"\{\{>(\w+)\}\}", lambda m: partials[m.group(1)], t)
    t = re.sub(r"\{\{(\w+)\}\}", lambda m: cfg[m.group(1)], t)
    f.write_text(t, encoding="utf-8")
left = [str(f) for f in out.rglob("*.html") if "[ЗАПОЛНИТЬ" in f.read_text(encoding="utf-8")]
print("built", sum(1 for _ in out.rglob("*")), "files;", "незаполнено в:" if left else "все поля заполнены", *left)
