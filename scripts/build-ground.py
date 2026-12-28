"""
Paints the seamless pictures under your wheels. Everything is made from noise that wraps around.

    python scripts/build-ground.py public/textures

asphalt.webp    4 m of old Los Angeles road: stones and fine cracks
concrete.webp   one square of pavement, 1.8 m, with its joint
frond.webp      one palm leaf with see-through edges
noise.webp      soft gray clouds, for everything that must not look repeated
"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

out, rng = sys.argv[1], np.random.default_rng(7)

def clouds(n, power, low=1, high=1e9):
    f = np.hypot(np.fft.fftfreq(n)[:, None], np.fft.fftfreq(n)[None]) * n
    amp = np.where((f >= low) & (f <= high), 1 / np.maximum(f, 1) ** power, 0)
    v = np.fft.ifft2(np.fft.fft2(rng.normal(size=(n, n))) * amp).real
    return (v - v.mean()) / v.std()
def soft(v, k):
    f = np.hypot(np.fft.fftfreq(len(v))[:, None], np.fft.fftfreq(len(v))[None])
    return np.fft.ifft2(np.fft.fft2(v) * np.exp(-(f * k) ** 2 * 20)).real
step = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1))
def save(name, rgb, q=84): Image.fromarray((np.clip(rgb, 0, 1) * 255 + .5).astype(np.uint8)).save(f'{out}/{name}.webp', quality=q, method=6); 

N = 1024
stones = clouds(N, .15, 90, 300); fine = clouds(N, 0, 200); big = clouds(N, 1.6, 1, 40); patch = clouds(N, 1.2, 2, 20)
g = .27 + .035 * stones + .02 * fine + .022 * big
g += .1 * step(1.9, 2.6, stones)                       # pale stones
g -= .018 * step(.6, 1.9, patch)                        # oil
crack = np.abs(clouds(N, 1.5, 3, 60)); line = step(.035, .008, crack) * step(-.1, .7, clouds(N, 1.5, 1, 6))
g -= .05 * line
warm = 1 + .02 * clouds(N, 1.4, 1, 10)
save('asphalt', np.stack([g * 1.015 * warm, g, g * .99 / warm], -1))

n = 1024
c = .62 + .022 * clouds(n, .6, 20) + .03 * clouds(n, 1.5, 1, 20) + .02 * clouds(n, 0, 200)
c -= .1 * step(1.7, 2.3, clouds(n, 1.1, 6, 40))        # gum and drips
c -= .1 * step(.028, .006, np.abs(clouds(n, 1.6, 2, 40))) * step(.9, 1.3, clouds(n, 1.6, 1, 5))
e = np.minimum(np.arange(n), n - 1 - np.arange(n)); edge = np.minimum(e[:, None], e[None])
c *= 1 - .55 * step(9, 4, edge) - .1 * step(70, 0, edge)
c += .05 * np.exp(-((edge - 14) / 5.) ** 2)
save('concrete', np.stack([c * 1.02, c * .995, c * .95], -1))

v = .5 + .17 * clouds(512, 1.5, 1, 90); w = .5 + .17 * clouds(512, 1, 6, 200); u = .5 + .17 * clouds(512, 2, 1, 12)
save('noise', np.stack([v, w, u], -1), 88)

# A fan palm leaf seen from above: stalk at the bottom, blades that split towards the tip
W, H = 1024, 1024; img = Image.new('RGBA', (W, H), (58, 74, 34, 0)); d = ImageDraw.Draw(img)
for i in range(74):
    t = i / 73; y = H * (1 - .06 - .9 * t); L = W * .49 * np.sin(min(1, t * 1.25 + .14) * np.pi * .5) * (1 - max(0, t - .62) * 2.2 ** 1) 
    L = max(L, 30)
    for s in (-1, 1):
        droop = 150 * (1 - t) - 190 * t + rng.normal(0, 14); tip = (W / 2 + s * L * rng.uniform(.88, 1.04), y + droop * .55 - 40)
        base = rng.uniform(.75, 1.15); col = (int(92 * base), int(118 * base), int(48 * base), 255)
        if rng.random() < .07: col = (int(150 * base), int(124 * base), int(66 * base), 255)
        m = ((W / 2 + tip[0]) / 2, (y + tip[1]) / 2 - 20); hw = 8.5 - 3 * t
        d.polygon([(W / 2, y - hw * .5), (m[0], m[1] - hw), tip, (m[0], m[1] + hw), (W / 2, y + hw * .5)], fill=col)
        d.line([(W / 2, y), m, tip], fill=tuple(int(c * 1.25) for c in col[:3]) + (255,), width=2)
d.polygon([(W / 2 - 9, H), (W / 2 + 9, H), (W / 2 + 2, H * .04), (W / 2 - 2, H * .04)], fill=(150, 142, 84, 255))
img = img.resize((512, 512), Image.LANCZOS); a = np.asarray(img).copy(); bg = np.array([78, 98, 42]); a[..., :3] = np.where(a[..., 3:] < 40, bg, a[..., :3]); Image.fromarray(a).save(f'{out}/frond.webp', quality=82, method=6, exact=True)
