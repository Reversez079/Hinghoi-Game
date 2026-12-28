#!/usr/bin/env python3
"""รวมเกมกับร่าง S19 เป็นไฟล์เดียวให้ลองขยับเมาส์: python3 drafts/s19/make.py <ไฟล์ปลายทาง.html>"""
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
game = (HERE.parents[1] / "hinghoi-game.html").read_text(encoding="utf-8")
mock = (HERE / "mock.js").read_text(encoding="utf-8")
start = "<script>addEventListener('load',()=>{const w=setInterval(()=>{if(!document.documentElement.hasAttribute('data-ready'))return;clearInterval(w);\n"
at = game.rindex("</body>")
out = game[:at] + start + mock + "\nDraft.open('home',1);},50);});</script>\n" + game[at:]
pathlib.Path(sys.argv[1]).write_text(out, encoding="utf-8")
