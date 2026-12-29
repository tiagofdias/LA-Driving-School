"""Packs the wood, dirt and rock of the Old West into one sheet of 4 x 4 tiles. Alpha holds the height, for the relief.

    python3 scripts/build-west.py <folder with <name>_diff_1k.jpg and <name>_disp_1k.jpg from Poly Haven (CC0)>
"""
import sys
import numpy as np
from PIL import Image

N = 512
# The order is the layer number in src/engine/west.ts
TILES = ['brown_planks_03', 'brown_planks_07', 'brown_planks_09', 'blue_painted_planks', 'green_rough_planks', 'weathered_brown_planks', 'weathered_plank_siding', 'weathered_planks',
         'wood_planks_grey', 'raw_plank_wall', 'distressed_painted_planks', 'worn_planks', 'dirt_floor', 'dry_ground_rocks', 'sandy_gravel_02', 'aerial_ground_rock']

sheet = Image.new('RGBA', (N * 4, N * 4))
for i, name in enumerate(TILES):
    color = Image.open(f'{sys.argv[1]}/{name}_diff_1k.jpg').convert('RGB').resize((N, N), Image.LANCZOS)
    height = np.asarray(Image.open(f'{sys.argv[1]}/{name}_disp_1k.jpg').convert('L').resize((N, N), Image.LANCZOS)).astype(float)
    lo, hi = np.percentile(height, [1, 99])
    # Never 0: some browsers drop the color of a pixel that is fully clear
    height = np.clip((height - lo) / max(1, hi - lo), 0, 1) * 191 + 64
    tile = Image.merge('RGBA', (*color.split(), Image.fromarray(height.astype('uint8'))))
    sheet.paste(tile, ((i % 4) * N, (i // 4) * N))
sheet.save('public/textures/west.webp', quality=74, alpha_quality=60, method=6)
