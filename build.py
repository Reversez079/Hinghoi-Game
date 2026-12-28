#!/usr/bin/env python3
"""รวมทั้งเกมเป็นไฟล์เดียว hinghoi-game.html เปิดจากไฟล์ได้โดยไม่มีเน็ต ใช้: python3 build.py"""
import pathlib
import os
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent
OUT = ROOT / "hinghoi-game.html"
LIMIT_MB = 8  # งบใน docs/code.md

def read(path):
    return (ROOT / path).read_text(encoding="utf-8")

def main():
    html = re.sub(r"<!--web.*?<!--/web-->\n", "", read("index.html"), flags=re.S)  # ของที่ใช้เฉพาะบนเว็บ
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: f"<style>\n{read(m[1])}</style>", html)
    # </script> ในข้อความของโค้ดจะปิดแท็กก่อนเวลา
    html = re.sub(r'<script src="([^"]+)"></script>', lambda m: "<script>\n" + read(m[1]).replace("</script", "<\\/script") + "</script>", html)
    left = re.findall(r'(?:src|href)="(?!#)[^"$]+"', html)
    if left or re.search(r"\b(?:fetch\(|import\s)|https?://(?!www\.w3\.org)", re.sub(r"base64,[A-Za-z0-9+/=]+", "", html)):
        sys.exit(f"ยังมีของที่ต้องโหลดจากข้างนอก: {left}")
    # เขียนไฟล์ชั่วคราวแล้วสลับชื่อ ชุดทดสอบที่รันพร้อมกันจะไม่เปิดเจอไฟล์ที่เขียนค้างครึ่งเดียว
    tmp = OUT.with_name(f"{OUT.name}.{os.getpid()}.tmp")
    tmp.write_text(html, encoding="utf-8")
    os.replace(tmp, OUT)
    mb = OUT.stat().st_size / 1e6
    print(f"{OUT.name} {mb:.2f} MB")
    if mb > LIMIT_MB:
        sys.exit(f"ใหญ่เกิน {LIMIT_MB} MB")

if __name__ == "__main__":
    main()
