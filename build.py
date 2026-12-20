"""Assemble index.html (un seul fichier, autonome) depuis src/ et vendor/.

  uv run --project C:/Users/alex/git/famille-cles C:/Users/alex/git/famille-cles/build.py

La version vient du fichier VERSION ; l'estampille de construction porte la date
UTC et, si le depot en a un, l'abrege du commit. L'empreinte SHA-256 affichee a
la fin est celle a comparer entre membres pour s'assurer d'avoir le meme fichier.
"""
from __future__ import annotations

import hashlib
import json
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def read(rel: str) -> str:
  return (ROOT / rel).read_text(encoding="utf-8")


def git_stamp() -> str:
  try:
    out = subprocess.run(
      ["git", "-C", str(ROOT), "describe", "--always", "--dirty"],
      capture_output=True, text=True, timeout=20,
    )
    return out.stdout.strip() if out.returncode == 0 else ""
  except (OSError, subprocess.SubprocessError):
    return ""


def main() -> int:
  version = read("VERSION").strip()
  # fr_mots.json = fr_long.json moins fr_exclus.json (mots grossiers ou penibles a dire a voix haute)
  source = json.loads(read("vendor/fr_long.json"))
  excluded = set(json.loads(read("vendor/fr_exclus.json")))
  words = json.loads(read("vendor/fr_mots.json"))
  if words != [w for w in source if w not in excluded] or len(set(words)) != len(words):
    print("vendor/fr_mots.json ne correspond pas a fr_long.json moins fr_exclus.json", file=sys.stderr)
    return 1
  stamp = datetime.now(timezone.utc).strftime("%Y-%m-%d")
  commit = git_stamp()
  build = f"{stamp} {commit}".strip()

  parts = {
    "/*__QRCODE__*/": read("vendor/qrcode.js"),
    "/*__JSQR__*/": read("vendor/jsqr.js"),
    "/*__BLS__*/": read("vendor/bls.js"),
    "/*__CORE__*/": read("src/core.js"),
    "/*__UI__*/": read("src/ui.js"),
    "__WORDS__": json.dumps(words, ensure_ascii=False, separators=(",", ":")),
  }
  html = read("src/app.html")
  for mark, body in parts.items():
    if "</script" in body.lower():
      print(f"« </script » dans le bloc {mark} : il fermerait la balise", file=sys.stderr)
      return 1
    if html.count(mark) != 1:
      print(f"repere {mark} : {html.count(mark)} occurrence(s), 1 attendue", file=sys.stderr)
      return 1
    html = html.replace(mark, body)
  html = html.replace("__VERSION__", version).replace("__BUILD__", build)

  out = ROOT / "index.html"
  data = html.encode("utf-8")
  out.write_bytes(data)
  print(f"{out.as_posix()}  v{version} ({build})  {len(data):,} octets")
  print(f"sha256 {hashlib.sha256(data).hexdigest()}")
  return 0


if __name__ == "__main__":
  sys.exit(main())
