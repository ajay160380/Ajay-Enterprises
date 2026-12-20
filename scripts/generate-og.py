#!/usr/bin/env python3
"""Generate 1200x630 Open Graph preview image from hero image."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "images" / "hero-worker-grinding.webp"
if not SRC.exists():
    SRC = ROOT / "public" / "images" / "hero-worker-grinding.jpg"
OUT = ROOT / "public" / "images" / "og-image.jpg"

TW, TH = 1200, 630

with Image.open(SRC) as im:
    im = im.convert("RGB")
    src_ratio = im.width / im.height
    tgt_ratio = TW / TH
    if src_ratio > tgt_ratio:
        new_h = TH
        new_w = int(TH * src_ratio)
    else:
        new_w = TW
        new_h = int(TW / src_ratio)
    im = im.resize((new_w, new_h), Image.Resampling.LANCZOS)
    left = (new_w - TW) // 2
    top = (new_h - TH) // 2
    im = im.crop((left, top, left + TW, top + TH))

# Subtle dark gradient overlay on the left for text readability
overlay = Image.new("RGBA", (TW, TH), (0, 0, 0, 0))
draw = ImageDraw.Draw(overlay)
for x in range(TW):
    alpha = int(max(0, min(215, 215 * (1 - x / (TW * 0.85)))))
    draw.line([(x, 0), (x, TH)], fill=(11, 11, 13, alpha))

composed = Image.alpha_composite(im.convert("RGBA"), overlay).convert("RGB")
cdraw = ImageDraw.Draw(composed)

try:
    font_title = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 64)
    font_sub = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial.ttf", 28)
    font_tag = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Bold.ttf", 20)
except OSError:
    font_title = ImageFont.load_default()
    font_sub = ImageFont.load_default()
    font_tag = ImageFont.load_default()

cdraw.rectangle([72, 168, 128, 174], fill=(209, 74, 31))
cdraw.text((146, 158), "GORAKHPUR  ·  CUSTOM FABRICATION", fill=(240, 168, 60), font=font_tag)
cdraw.text((72, 210), "AJAY ENTERPRISES", fill=(255, 255, 255), font=font_title)
cdraw.text((72, 300), "Iron Gates  ·  Grills  ·  Aluminium Windows", fill=(225, 225, 230), font=font_sub)
cdraw.text((72, 344), "SS & Glass Railings  ·  Structural Steel Sheds", fill=(225, 225, 230), font=font_sub)
cdraw.text((72, 430), "Siktaur, Khorabar, Gorakhpur  ·  +91 99369 21634", fill=(180, 180, 188), font=font_tag)

composed.save(OUT, "JPEG", quality=86, optimize=True)
print(f"Generated {OUT} ({OUT.stat().st_size // 1024} KB)")
