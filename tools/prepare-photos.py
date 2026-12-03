"""Build the portfolio's web images from JPEG originals in the project root (Pillow)."""
from pathlib import Path

from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1]
output = root / "assets" / "portfolio"
output.mkdir(parents=True, exist_ok=True)

for source in sorted(root.iterdir()):
    if source.suffix.lower() not in {".jpg", ".jpeg"}:
        continue
    with Image.open(source) as original:
        photo = ImageOps.exif_transpose(original).convert("RGB")
        for width in sorted({min(size, photo.width) for size in (480, 960, 1600)}):
            height = round(photo.height * width / photo.width)
            scaled = photo.resize((width, height), Image.Resampling.LANCZOS)
            scaled.save(output / f"{source.stem}-{width}.webp", quality=85, method=4)
            scaled.save(output / f"{source.stem}-{width}.jpg", quality=85, optimize=True)
