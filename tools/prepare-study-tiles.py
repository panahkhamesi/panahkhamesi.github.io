"""Generate Deep Zoom pyramids for the catalog entries selected by render.mjs."""
import json
from math import ceil
from pathlib import Path
import subprocess

from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1]
tile_size = 512
catalog = subprocess.check_output(["node", root / "tools/render.mjs", "--study-sources"], text=True)
for entry in json.loads(catalog):
    filename, width, height = (entry[key] for key in ("filename", "width", "height"))
    source = root / filename
    directory = root / "assets" / "studies" / source.stem
    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original).convert("RGB")
        if image.size != (width, height):
            raise ValueError(f"Check catalog dimensions for {filename}: {image.size}")
        for view in entry["previews"]:
            x, y, w, h = view.get("region", [0, 0, 1, 1])
            region = image.crop((round(x * width), round(y * height),
                                 round((x + w) * width), round((y + h) * height)))
            previews = root / "assets" / "studies" / "previews" / view["work"]
            previews.mkdir(parents=True, exist_ok=True)
            for size in (120, 960):
                preview = region.copy()
                preview.thumbnail((size, size), Image.Resampling.LANCZOS)
                preview.save(previews / f"{view['view']}-{size}.jpg", quality=90, subsampling=0)
        highest = (max(image.size) - 1).bit_length()
        for level in range(highest + 1):
            divisor = 2 ** (highest - level)
            w, h = ceil(width / divisor), ceil(height / divisor)
            scaled = image if divisor == 1 else image.resize((w, h), Image.Resampling.LANCZOS)
            folder = directory / str(level)
            folder.mkdir(parents=True, exist_ok=True)
            for x in range(0, w, tile_size):
                for y in range(0, h, tile_size):
                    bounds = (max(0, x-1), max(0, y-1), min(w, x+tile_size+1), min(h, y+tile_size+1))
                    tile = scaled.crop(bounds)
                    tile.save(folder / f"{x // tile_size}_{y // tile_size}.jpg", quality=92, subsampling=0)
