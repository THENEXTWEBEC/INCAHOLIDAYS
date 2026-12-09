"""Create responsive WebP assets from the original, caption-matched Andes photographs."""
from pathlib import Path
import sys
from PIL import Image, ImageOps
import pillow_heif

pillow_heif.register_heif_opener()
root, output = map(Path, sys.argv[1:3])
output.mkdir(parents=True, exist_ok=True)
photos = [
  [
    "Adventure in the heart of Ecuador.heic",
    "banos-adventure"
  ],
  [
    "Day Tours Quito_ World heritage(1).jpg",
    "quito-historic-center"
  ],
  [
    "Day Tours Quito_ World heritage(2).jpg",
    "quito-equator"
  ],
  [
    "Day Tours Quito_ World heritage(3).jpg",
    "quito-baroque-interior"
  ],
  [
    "Day Tours Quito_ World heritage.jpg",
    "quito-night"
  ],
  [
    "Ecuador land of sun(1).jpg",
    "volcano-sunset"
  ],
  [
    "Ecuador land of sun(2).JPG",
    "llamas"
  ],
  [
    "Ecuador land of sun(3).jpg",
    "local-portrait"
  ],
  [
    "Ecuador land of sun(4).jpg",
    "cloud-mountains"
  ],
  [
    "Ecuador land of sun.jpg",
    "cloud-forest-hike"
  ],
  [
    "Fascinating Cuenca, El Cajas.HEIC",
    "cuenca-el-cajas"
  ],
  [
    "Fascinating Cuenca- Exploring cuenca .HEIC",
    "cuenca-cathedral"
  ],
  [
    "Fascinating Cuenca- Inca Trail.JPG",
    "ingapirca"
  ],
  [
    "Fascinating Cuenca-Exploring cuenca.HEIC",
    "cuenca-architecture"
  ],
  [
    "Fascinating Cuenca-Exploring cuencaJPG.jpg",
    "cuenca-rooftops"
  ],
  [
    "Fascinating Cuenca.jpg",
    "cuenca-sunset"
  ],
  [
    "Haciendas tour.jpg",
    "crater-lake"
  ],
  [
    "adventure in the heart Baños.jpg",
    "banos-waterfall"
  ],
  [
    "adventure in the heart of ecuador(1).WEBP",
    "banos-courtyard"
  ],
  [
    "adventure in the heart of ecuador.JPG",
    "banos-basilica"
  ],
  [
    "adventure in the heart.WEBP",
    "banos-volcano"
  ],
  [
    "day tour experience colorful market .jpg",
    "market-crafts"
  ],
  [
    "day tour experience colorful market(1).jpg",
    "market-local-flavors"
  ],
  [
    "day tour experience colorful market.PNG",
    "highland-volcano"
  ],
  [
    "day tour experience colorful market.jpg",
    "market-produce"
  ],
  [
    "day tour experience colorful markets(1).jpg",
    "market-music"
  ],
  [
    "day tour experience colorful markets.jpg",
    "market-wool"
  ],
  [
    "hacienda .jpeg",
    "hacienda-bedroom"
  ],
  [
    "hacienda(2).WEBP",
    "hacienda-dining-room"
  ],
  [
    "hacienda(2).jpeg",
    "hacienda-interior"
  ],
  [
    "hacienda(3).jpeg",
    "hacienda-courtyard-blue"
  ],
  [
    "hacienda.WEBP",
    "hacienda-horses"
  ]
]

for filename, slug in photos:
    variants = [output / f"andes-{slug}.webp", output / f"andes-{slug}-800.webp"]
    if all(path.exists() and path.stat().st_mtime >= (root / filename).stat().st_mtime for path in variants):
        continue
    with Image.open(root / filename) as source:
        image = ImageOps.exif_transpose(source).convert("RGB")
        for width in (1600, 800):
            variant = image.copy()
            variant.thumbnail((width, width), Image.Resampling.LANCZOS)
            suffix = "" if width == 1600 else "-800"
            variant.save(output / f"andes-{slug}{suffix}.webp", "WEBP", quality=78, method=6)
print(f"Optimized {len(photos)} Andes photographs with responsive variants.")
