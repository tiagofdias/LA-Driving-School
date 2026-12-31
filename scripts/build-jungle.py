"""Ground, rock, bark and hide of the dinosaurs' world, and its leaves.

    python3 scripts/build-jungle.py <folder with <name>_diff_1k.jpg and <name>_disp_1k.jpg from Poly Haven (CC0)>

jungle.webp  3 x 3 tiles, alpha holds the height for the relief. The hide is painted here.
leaves.webp  four leaves side by side, base at the bottom: fern, cycad, conifer branch and broad leaves, all painted here.
"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

np.seterr(invalid='ignore')
rng = np.random.default_rng(66)
N = 512
# The order is the layer number in src/engine/jungle.ts
TILES = ['brown_mud_03', 'forest_leaves_03', 'mud_forest', 'rocky_terrain_02', 'damp_beach_sand', 'rock_face_03', 'palm_tree_bark', 'metasequoia_bark']

def hide():
    """Scales of many sizes, each a little dome with a dark seam around it."""
    M = N * 2
    ys, xs = np.mgrid[0:M, 0:M].astype(float)
    pts = []
    for r, n in ((52, 60), (30, 900), (19, 5000)):
        for _ in range(n):
            p = rng.uniform(0, M, 2)
            if all(np.hypot(*((np.abs(p - q[:2]) + M / 2) % M - M / 2)) > (r + q[2]) * 0.8 for q in pts): pts.append((*p, r))
    best = np.full((M, M), 9.0); second = best.copy(); tone = np.zeros((M, M))
    for x, y, r in pts:
        dx = (xs - x + M / 2) % M - M / 2; dy = (ys - y + M / 2) % M - M / 2
        d = np.hypot(dx, dy) / r; near = d < best
        second = np.where(near, best, np.minimum(second, d)); tone = np.where(near, rng.uniform(.78, 1.12), tone); best = np.where(near, d, best)
    seam = np.clip((second - best) * 2.2, 0, 1); dome = seam ** .55 * (1 - .25 * np.clip(best, 0, 1.4) ** 2)
    grain = np.asarray(Image.fromarray((rng.random((M, M)) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.6))).astype(float) / 255 - .5
    c = (.3 + .7 * seam ** .6) * tone * (1 + grain * .7)
    rgb = np.stack([c * .62, c * .6, c * .57], -1)
    small = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255).astype('uint8')).resize((N, N), Image.LANCZOS)
    return Image.merge('RGBA', (*small(rgb).split(), small(.25 + .75 * np.clip(dome + grain * .3, 0, 1))))

sheet = Image.new('RGBA', (N * 3, N * 3))
for i, name in enumerate(TILES):
    color = Image.open(f'{sys.argv[1]}/{name}_diff_1k.jpg').convert('RGB').resize((N, N), Image.LANCZOS)
    height = np.asarray(Image.open(f'{sys.argv[1]}/{name}_disp_1k.jpg').convert('L').resize((N, N), Image.LANCZOS)).astype(float)
    lo, hi = np.percentile(height, [1, 99])
    # Never 0: some browsers drop the color of a pixel that is fully clear
    height = np.clip((height - lo) / max(1, hi - lo), 0, 1) * 191 + 64
    sheet.paste(Image.merge('RGBA', (*color.split(), Image.fromarray(height.astype('uint8')))), ((i % 3) * N, (i // 3) * N))
sheet.paste(hide(), (2 * N, 2 * N))
sheet.save('public/textures/jungle.webp', quality=76, alpha_quality=62, method=6)

# --------------------------------------------------------------- leaves
W, H, K = 512, 2048, 2
class Leaf:
    def __init__(s, under):
        s.img = Image.new('RGBA', (W * K, H * K), (*under, 0)); s.d = ImageDraw.Draw(s.img); s.under = under
    def blade(s, x, y, ang, length, wide, color, belly=.4, tip=1.0, rib=1.15):
        """One small leaf from (x, y) in the direction `ang`, with a lit and a shaded half."""
        dx, dy = np.cos(ang), np.sin(ang); t = np.linspace(0, 1, 9)
        w = wide * np.where(t < belly, np.sin(t / belly * np.pi / 2) ** .7, np.cos((t - belly) / (1 - belly) * np.pi / 2) ** tip)
        bend = length * .06 * np.sin(t * np.pi) * rng.uniform(-1, 1)
        cx = x + dx * t * length - dy * bend; cy = y + dy * t * length + dx * bend
        for side, k in ((1, 1.0), (-1, .8)):
            pts = [(a * K, b * K) for a, b in zip(cx, cy)] + [(a * K, b * K) for a, b in zip((cx - dy * w * side)[::-1], (cy + dx * w * side)[::-1])]
            s.d.polygon(pts, fill=(*[int(min(255, c * k)) for c in color], 255))
        s.d.line([(a * K, b * K) for a, b in zip(cx, cy)], fill=(*[int(min(255, c * rib)) for c in color], 255), width=max(1, int(wide * .18 * K)))
    def stalk(s, pts, w0, w1, color):
        for i in range(len(pts) - 1):
            t = i / (len(pts) - 1); r = (w0 + (w1 - w0) * t) * K / 2
            a, b = pts[i], pts[i + 1]; s.d.line([a[0] * K, a[1] * K, b[0] * K, b[1] * K], fill=(*color, 255), width=max(1, int(r * 2)))
    def done(s):
        small = s.img.resize((W, H), Image.LANCZOS); a = np.asarray(small).copy()
        # Under clear pixels lies the color of the leaves, so that no light edge shows
        full = np.asarray(s.img.convert('RGBa').resize((W, H), Image.BOX).filter(ImageFilter.GaussianBlur(6))).astype(float)
        soft = np.where(full[..., 3:] > 2, full[..., :3] / np.maximum(full[..., 3:], 1) * 255, np.array(s.under))
        solid = a[..., 3:] / 255.
        a[..., :3] = np.clip(a[..., :3] * (solid > .5) + soft * (solid <= .5), 0, 255)
        return Image.fromarray(a)
tint = lambda base, spread=.14: tuple(int(np.clip(c * rng.uniform(1 - spread, 1 + spread), 0, 255)) for c in base)

def fern():
    l = Leaf((58, 84, 30)); n = 46
    for i in range(n):
        t = (i + .3) / n; y = H * (.985 - .97 * t); half = 238 * np.sin(np.clip(t * .88 + .1, 0, 1) * np.pi) ** .62 * (1 - .25 * t) + 3
        for side in (-1, 1):
            up = -.22 - .5 * t; yy = y + (6 if side > 0 else -6); m = max(4, int(half / 9.5)); base = np.array((70, 102, 34)) * rng.uniform(.82, 1.15) * (1 + .22 * t)
            end = (W / 2 + side * half * np.cos(up), yy + half * np.sin(up))
            for k in range(m, 0, -1):
                q = k / m; px = W / 2 + (end[0] - W / 2) * q; py = yy + (end[1] - yy) * q + 14 * q * q; long = 21 * (1 - q) ** .55 * min(1, half / 90) + 5
                for s2 in (-1, 1): l.blade(px, py, (up if side > 0 else np.pi - up) + s2 * side * 1.12, long, 4.6, tint(base * (1 + .15 * q), .1), .35)
            l.stalk([(W / 2, yy), ((W / 2 + end[0]) / 2, (yy + end[1]) / 2 + 3.5), (end[0], end[1] + 14)], 3.2, 1.2, (92, 104, 40))
    l.stalk([(W / 2 + 2 * np.sin(i), H - i * H * .975 / 30) for i in range(31)], 9, 2, (104, 88, 44)); return l.done()
def cycad():
    l = Leaf((48, 74, 34)); n = 74
    for i in range(n):
        t = (i + 2) / (n + 2); y = H * (.99 - .955 * t); long = 236 * np.sin(np.clip(t * .98 + .06, 0, 1) * np.pi) ** .5 + 6
        for side in (-1, 1):
            a = -(.32 + .55 * t) + rng.uniform(-.05, .05); l.blade(W / 2, y, a if side > 0 else np.pi - a, long, 9.5, tint((62, 92, 42), .13), .22, .8, 1.3)
    l.stalk([(W / 2, H - i * H * .97 / 20) for i in range(21)], 12, 3, (120, 118, 60)); return l.done()
def conifer():
    l = Leaf((40, 62, 34)); n = 30
    for i in range(n):
        t = (i + 1) / (n + 1); y = H * (.98 - .95 * t); half = 232 * (1 - t) ** .55 * min(1, .35 + t * 3) + 8
        for side in (-1, 1):
            up = -.55 - .25 * t + rng.uniform(-.09, .09); m = max(5, int(half / 5.2)); base = np.array((50, 76, 38)) * rng.uniform(.78, 1.18)
            l.stalk([(W / 2, y), (W / 2 + side * half * np.cos(up), y + half * np.sin(up))], 4, 1.5, (88, 66, 42))
            for k in range(m):
                q = (k + 1) / m; px = W / 2 + side * half * np.cos(up) * q; py = y + half * np.sin(up) * q
                for s2 in (-1, 1): l.blade(px, py, (up if side > 0 else np.pi - up) + s2 * side * rng.uniform(.5, .95), rng.uniform(20, 32) * (1 - .3 * q), 3.0, tint(base * (.85 + .4 * q), .15), .3)
    l.stalk([(W / 2, H - i * H * .96 / 12) for i in range(13)], 13, 3, (84, 62, 42)); return l.done()
def broad():
    l = Leaf((50, 78, 32))
    for i in range(24):
        t = (i + .5) / 24; y = H * (.95 - .9 * t); long = (225 - 95 * t) * rng.uniform(.85, 1.08); side = 1 if i % 2 else -1; a = -.55 - .35 * t + rng.uniform(-.2, .2); a = a if side > 0 else np.pi - a
        c = tint((66, 100, 40), .16); l.blade(W / 2, y, a, long, long * .27, c, .42, 1.15, 1.35)
        for k in range(2, 9):
            q = k / 9.5; w = long * .22 * np.sin(min(1, q * 1.15) * np.pi) ** .6
            for s2 in (-1, 1): px, py = W / 2 + np.cos(a) * long * q, y + np.sin(a) * long * q; l.d.line([px * K, py * K, (px + np.cos(a + s2 * .85) * w) * K, (py + np.sin(a + s2 * .85) * w) * K], fill=(*[int(x * 1.16) for x in c], 255), width=2)
    l.stalk([(W / 2 + 4 * np.sin(i), H - i * H * .94 / 20) for i in range(21)], 10, 3, (92, 80, 46)); return l.done()

out = Image.new('RGBA', (W * 4, H))
for i, f in enumerate((fern, cycad, conifer, broad)): out.paste(f(), (i * W, 0))
out.save('public/textures/leaves.webp', quality=80, alpha_quality=80, method=6, exact=True)
