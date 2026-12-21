"""Lift a mockup off its flat background, for the two-tone cards on Minimal's Work shelf
(projects.js, `shelf.picture`). Needs Pillow. From the repo root:

    python3 scripts/cutout.py public/projects/bricks.jpg public/projects/bricks-cutout.webp
    python3 scripts/cutout.py public/projects/zoset.jpg public/projects/zoset-cutout.webp global

The background is the flat colour at the picture's edge. Only background connected to the edge is
removed, so the same colour inside a screenshot (a maroon button on a maroon background) stays;
`global` removes it everywhere instead, for a picture with no screens (a logo with letters whose
insides are background). Pixels at the boundary get partial alpha and their colour is recovered
from the mix (GIMP's colour-to-alpha), so no fringe of the old colour shows on a new one. Faint
JPEG noise in the background (within NOISE of it) becomes fully transparent, and the mockup's
drop shadow (a darker copy of the background) becomes a neutral black shadow.
"""
import sys
from collections import Counter
from PIL import Image, ImageChops, ImageDraw, ImageFilter

SIZE = (1600, 1000)
TOLERANCE = 10   # how close to the background a pixel must be to count as background for the fill
NOISE = 6        # differences up to this are JPEG noise
RAMP = 6         # alpha fades in over this much more difference, so the noise edge isn't hard
GROW = 3         # boundary pixels around the filled background that also get colour-to-alpha

src, dst = sys.argv[1], sys.argv[2]
everywhere = len(sys.argv) > 3 and sys.argv[3] == 'global'

im = Image.open(src).convert('RGB').resize(SIZE, Image.LANCZOS)
W, H = im.size
px = im.load()
border = [px[x, y] for x in range(0, W, 4) for y in (0, H - 1)] + [px[x, y] for y in range(0, H, 4) for x in (0, W - 1)]
bg = Counter(border).most_common(1)[0][0]

# Largest difference from the background over the three channels, 0..255.
diff = ImageChops.difference(im, Image.new('RGB', SIZE, bg))
r, g, b = diff.split()
dist = ImageChops.lighter(ImageChops.lighter(r, g), b)

SHADOW_TOL = 14    # how far from an exact darker copy of the background a shadow pixel may be
SHADOW_FLOOR = 0.5 # shadows keep at least half the background's brightness; darker is a device
br, bgr, bb = bg
Lb = 0.2126 * br + 0.7152 * bgr + 0.0722 * bb

def shade(r, g, b):
    """How much of the background's brightness the pixel keeps, if it is only a darker copy of it."""
    k = (0.2126 * r + 0.7152 * g + 0.0722 * b) / Lb
    if k < 1 and max(abs(r - k * br), abs(g - k * bgr), abs(b - k * bb)) <= SHADOW_TOL:
        return k
    return None

if everywhere:
    region = Image.new('L', SIZE, 255)
else:
    # Background for the fill: near its colour, or a shadow on it (the mockup's drop shadow).
    near = Image.new('L', SIZE)
    near.putdata([255 if d <= TOLERANCE or ((k := shade(*p)) is not None and k >= SHADOW_FLOOR) else 0
                  for p, d in zip(im.getdata(), dist.getdata())])
    for x, y in [(x, 0) for x in range(0, W, 8)] + [(x, H - 1) for x in range(0, W, 8)] + \
                [(0, y) for y in range(0, H, 8)] + [(W - 1, y) for y in range(0, H, 8)]:
        if near.getpixel((x, y)) == 255:
            ImageDraw.floodfill(near, (x, y), 128)
    region = near.point(lambda v: 255 if v == 128 else 0).filter(ImageFilter.MaxFilter(2 * GROW + 1))

# A pixel that is only a darker copy of the background (the mockup's drop shadow, a dark bezel's
# edge) becomes black at the matching opacity: a neutral shadow on any new colour, where
# colour-to-alpha would bring the shadow back as a glow of the old colour. Anything else gets
# colour-to-alpha against the background, channel by channel.
out = []
for (r, g, b), d, inside in zip(im.getdata(), dist.getdata(), region.getdata()):
    if not inside:
        out.append((r, g, b, 255))
        continue
    if d <= NOISE:
        out.append((br, bgr, bb, 0))
        continue
    ramp = min((d - NOISE) / RAMP, 1.0)
    k = shade(r, g, b)
    if k is not None:
        out.append((0, 0, 0, round((1 - k) * ramp * 255)))
        continue
    a = max(((p - q) / (255 - q or 1)) if p >= q else ((q - p) / (q or 1)) for p, q in zip((r, g, b), bg))
    if a <= 0:
        out.append((br, bgr, bb, 0))
        continue
    rec = tuple(min(max(round(q + (p - q) / a), 0), 255) for p, q in zip((r, g, b), bg))
    out.append(rec + (round(a * ramp * 255),))
out_img = Image.new('RGBA', SIZE)
out_img.putdata(out)
out = out_img
out.save(dst, 'WEBP', quality=90, alpha_quality=100, method=6)
print(f'{dst}: background #{bg[0]:02x}{bg[1]:02x}{bg[2]:02x}, {"global" if everywhere else "edge-connected"}')
