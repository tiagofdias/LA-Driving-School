"""Packs the wood, carpet and cloth of the driving school into one sheet of 2 x 2 tiles. Alpha holds the height, for the relief.

    python3 scripts/build-room.py <folder with <name>_diff.jpg and <name>_disp.jpg>

From Poly Haven (wood_floor, oak_veneer_01) and ambientCG (Carpet012, Fabric026), all CC0.
"""
import sys
import numpy as np
from PIL import Image

N = 1280
# The order is the layer number in src/engine/room.ts
sheet = Image.new('RGBA', (N * 2, N * 2))
for i, name in enumerate(['floor', 'desk', 'rug', 'cord']):
    color = Image.open(f'{sys.argv[1]}/{name}_diff.jpg').convert('RGB').resize((N, N), Image.LANCZOS)
    height = np.asarray(Image.open(f'{sys.argv[1]}/{name}_disp.jpg').convert('L').resize((N, N), Image.LANCZOS)).astype(float)
    lo, hi = np.percentile(height, [1, 99])
    # Never 0: some browsers drop the color of a pixel that is fully clear
    height = np.clip((height - lo) / max(1, hi - lo), 0, 1) * 191 + 64
    sheet.paste(Image.merge('RGBA', (*color.split(), Image.fromarray(height.astype('uint8')))), ((i % 2) * N, (i // 2) * N))
sheet.save('public/textures/room.webp', quality=62, alpha_quality=60, method=6)
