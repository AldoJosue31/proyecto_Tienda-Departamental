"""Compara PNG originales por píxel RGB y conserva hashes, tamaños y rectángulos."""
import hashlib
import itertools
import json
from pathlib import Path
import sys
from PIL import Image, ImageChops, __version__

base = Path(sys.argv[1])
diff_dir = Path(sys.argv[2]) if len(sys.argv) > 2 else None
representative = {"USR-07", "USR-08", "USR-10"}
versions = ("v0", "v1", "v2")
scenes = sorted({p.relative_to(base / v).as_posix()
                 for v in versions for p in (base / v / "perfiles").rglob("*.png")})
results = []
for left, right in itertools.combinations(versions, 2):
    for scene in scenes:
        sources = [base / version / scene for version in (left, right)]
        row = {"from": left, "to": right, "scene": scene}
        if not all(p.is_file() for p in sources):
            results.append({**row, "status": "BLOQUEADO"})
            continue
        row["hashes"] = [hashlib.sha256(p.read_bytes()).hexdigest() for p in sources]
        with Image.open(sources[0]) as a, Image.open(sources[1]) as b:
            row["dimensions"] = [a.size, b.size]
            if a.size == b.size:
                delta = ImageChops.difference(a.convert("RGB"), b.convert("RGB"))
                row["changedPixels"] = sum(pixel != (0, 0, 0) for pixel in delta.getdata())
                row["totalPixels"] = a.width * a.height
                row["bounds"] = delta.getbbox()
                profile = Path(scene).parent.name
                if diff_dir and profile in representative:
                    target = diff_dir / f"{left}-{right}-{profile}.png"
                    target.parent.mkdir(parents=True, exist_ok=True)
                    delta.save(target)
                    row["diff"] = target.name
        results.append(row)
print(json.dumps({"pillow": __version__, "comparisons": results}, indent=2))
