"""tools/fin-texture.py: the weathered court paint for the closing GAME ON. band (client, 30 Nov 2026: "more rustic,
vintage... think like Rucker Park"). Seeded, so every run draws the same court. Writes three files to src/assets/img/:
  fin-wear.webp   the band's surface, a seamless tile: sun-faded patches, grime and paint worn through to asphalt, as
                  cream (lightens) and umber (darkens) over the band's orange (the burnt edges are a CSS gradient, so
                  they fit a band of any shape)
  fin-grit.webp   a small tile repeated across it: specks of aggregate and chipped paint
  fin-cracks.svg  a few hairline cracks with their light lip
The orange itself stays the brand's accent; these only age it. Run: python3 -I tools/fin-texture.py"""
import os
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "src/assets/img")
rng = np.random.default_rng(1974)
UMBER, CREAM = (38, 17, 6), (255, 238, 210)


def smooth(h, w, sigma):
    """periodic smooth noise in [-1, 1]: white noise low-passed in the frequency domain"""
    n = rng.standard_normal((h, w))
    fy, fx = np.fft.fftfreq(h)[:, None], np.fft.fftfreq(w)[None, :]
    f = np.real(np.fft.ifft2(np.fft.fft2(n) * np.exp(-2 * (np.pi * sigma) ** 2 * (fx ** 2 + fy ** 2))))
    return f / (np.abs(f).max() + 1e-9)


def rgba(signed):
    """signed map -> RGBA: negative darkens (umber), positive lightens (cream); |value| is the alpha"""
    a = np.clip(np.abs(signed), 0, 1)
    out = np.zeros(signed.shape + (4,), np.uint8)
    for c in range(3):
        out[..., c] = np.where(signed < 0, UMBER[c], CREAM[c])
    out[..., 3] = (a * 255).round().astype(np.uint8)
    return Image.fromarray(out, "RGBA")


# ---------------------------------------------------------------- the surface: a seamless 960 x 400 tile
H, W = 400, 960
mottle = 0.65 * smooth(H, W, 42) + 0.35 * smooth(H, W, 14)          # sun-faded and grimy patches
faded = np.clip(mottle - 0.18, 0, None) * 0.30                        # cream where the sun bleached it
grime = np.clip(-mottle - 0.22, 0, None) * 0.26                       # umber where dirt settled
chips = (smooth(H, W, 2.2) + 0.55 * np.clip(-mottle, 0, None)) > 0.62  # paint worn through, in the grimy parts
worn = chips * (0.16 + 0.10 * rng.random((H, W)))
surface = faded - grime - worn
rgba(surface).save(os.path.join(OUT, "fin-wear.webp"), "WEBP", quality=70, method=6)

# ---------------------------------------------------------------- grit: a 256 tile of specks, repeated at its own size
T = 256
g = rng.random((T, T))
dark = (g < 0.045) * (0.22 + 0.25 * rng.random((T, T)))               # aggregate showing through
light = (g > 0.978) * (0.14 + 0.16 * rng.random((T, T)))              # flecks of chipped paint
rgba(light - dark).save(os.path.join(OUT, "fin-grit.webp"), "WEBP", lossless=True, method=6)

# ---------------------------------------------------------------- cracks: random walks that wander and fork, 1600 x 600
def walk(x, y, ang, n, out, depth=0):
    pts = [(x, y)]
    for _ in range(n):
        ang += rng.normal(0, 0.32)
        step = rng.uniform(7, 15)
        x, y = x + np.cos(ang) * step, y + np.sin(ang) * step
        pts.append((x, y))
        if depth < 2 and rng.random() < 0.05:
            walk(x, y, ang + rng.choice([-1, 1]) * rng.uniform(0.5, 1.1), int(n * 0.4), out, depth + 1)
    out.append((pts, depth))

cracks = []
for x, y, ang, n in [(40, 520, -0.5, 46), (1560, 70, 2.6, 40), (1180, 590, -1.9, 30), (210, 30, 1.1, 22)]:
    walk(x, y, ang, n, cracks)
paths = []
for pts, depth in cracks:
    d = "M" + " L".join(f"{px:.0f} {py:.0f}" for px, py in pts)
    sw = (1.6, 1.1, 0.8)[depth]
    paths.append(f'<path d="{d}" stroke="rgb{UMBER}" stroke-opacity=".42" stroke-width="{sw}"/>')
    paths.append(f'<path d="{d}" transform="translate(1.2 1.4)" stroke="rgb{CREAM}" stroke-opacity=".22" stroke-width="{sw * 0.8:.2f}"/>')
svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMid slice" '
       'fill="none" stroke-linecap="round" stroke-linejoin="round">' + "".join(paths) + "</svg>")
open(os.path.join(OUT, "fin-cracks.svg"), "w").write(svg)

for f in ("fin-wear.webp", "fin-grit.webp", "fin-cracks.svg"):
    print(f, os.path.getsize(os.path.join(OUT, f)) // 1024, "KB")
