"""Decode published images and record their real dimensions for stable page layout."""
import json
import sys
from pathlib import Path
from PIL import Image

root = Path(sys.argv[1])
metadata = {}
for path in sorted((root / 'assets' / 'images').rglob('*')):
    if path.suffix.lower() not in {'.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif'}:
        continue
    try:
        with Image.open(path) as image:
            image.load()
            metadata['/' + path.relative_to(root).as_posix()] = [image.width, image.height]
    except Exception as error:
        raise SystemExit(f'Invalid image {path.relative_to(root)}: {error}')
print(json.dumps(metadata))
