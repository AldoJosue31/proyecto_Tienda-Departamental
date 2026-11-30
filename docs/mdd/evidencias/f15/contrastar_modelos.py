"""Audita las parejas UML y los hashes de referencia. Ejecutar desde la raíz Git."""
import base64
import collections
import hashlib
import json
import re
import xml.etree.ElementTree as ET
import zlib
from pathlib import Path

uml = Path("models/uml")
files = sorted([*uml.rglob("*.mmd"), *uml.rglob("*.puml")])
assert {p.with_suffix(".svg") for p in files} == set(uml.rglob("*.svg"))
index = (uml / "README.md").read_text(encoding="utf-8")
source_alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_"
translation = str.maketrans(source_alphabet, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/")
counts = collections.Counter()
for source in files:
    svg = source.with_suffix(".svg")
    assert source.relative_to(uml).as_posix() in index and svg.relative_to(uml).as_posix() in index
    content = svg.read_text(encoding="utf-8")
    tree = ET.fromstring(content)
    assert tree.tag == "{http://www.w3.org/2000/svg}svg"
    lines = source.read_text(encoding="utf-8").splitlines()
    if source.suffix == ".puml":
        compressed = re.search(r"<!--SRC=\[(.*?)\]-->", content, re.S).group(1)
        encoded = compressed.replace(" ", "").translate(translation)
        embedded = zlib.decompress(base64.b64decode(encoded + "==="), -15).decode("utf-8")
        normalize = lambda lines: [line.strip() for line in lines if line.strip()]
        assert normalize(lines[1:-1]) == normalize(embedded.splitlines()), source
    else:
        diagram_text = " ".join(tree.itertext())
        for label in re.findall(r'\["([^"]+)"\]', "\n".join(lines)):
            assert label in diagram_text, label
    counts[source.suffix] += 1
print("Parejas editables/SVG indexadas y contrastadas:", dict(counts))
for phase, name in [("f05", "resultado"), ("f06", "resultado"), ("f07", "mutation-hashes")]:
    result = json.loads(Path(f"docs/mdd/evidencias/{phase}/{name}.json").read_text(encoding="utf-8"))
    hashes = result.get("mutation", result)["hashes"]
    for filename, record in hashes.items():
        assert hashlib.sha256(Path(filename).read_bytes()).hexdigest() == record["canonical"], filename
    print(phase, "hashes canónicos reproducidos:", len(hashes))
