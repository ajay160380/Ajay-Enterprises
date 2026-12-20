#!/usr/bin/env python3
"""Convert images in public/images to WebP (max width 1600px, quality ~78) and remove .png originals."""
from pathlib import Path
from PIL import Image

IMAGES_DIR = Path(__file__).resolve().parent.parent / "public" / "images"
MAX_WIDTH = 1600
QUALITY = 78

for path in sorted(IMAGES_DIR.iterdir()):
    if path.suffix.lower() not in {".png", ".jpg", ".jpeg"}:
        continue
    out_path = path.with_suffix(".webp")
    with Image.open(path) as img:
        has_alpha = img.mode in ("RGBA", "LA") or ("transparency" in img.info)
        img = img.convert("RGBA" if has_alpha else "RGB")
        if img.width > MAX_WIDTH:
            new_h = int(img.height * (MAX_WIDTH / img.width))
            img = img.resize((MAX_WIDTH, new_h), Image.Resampling.LANCZOS)
        img.save(out_path, "WEBP", quality=QUALITY, method=6)
        print(f"Converted {path.name} -> {out_path.name} ({img.width}x{img.height}, {out_path.stat().st_size // 1024} KB)")
    if path.suffix.lower() == ".png":
        path.unlink()
        print(f"Deleted original PNG: {path.name}")
