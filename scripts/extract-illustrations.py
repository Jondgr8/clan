"""Cut the five tribe illustrations out of the supplied screenshot.

usage: python3 scripts/extract-illustrations.py <screenshot.webp>

Each crop spans the full card-panel height, so an <img> at 100% panel height
lands exactly where the design puts it. Only needed until original exports exist.
"""
import sys
from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

OUT = Path(__file__).resolve().parent.parent / "src/assets/tribes"
W, H, INSET, TOL, UPSCALE = 220, 229, 6, 9, 2
PANELS = {  # name: (panel centre x, panel top y)
    "education": (248, 352), "government": (672, 352),
    "transportation": (248, 737), "faith": (672, 737), "real-estate": (248, 1158),
}
shot = Image.open(sys.argv[1]).convert("RGB")
for name, (cx, top) in PANELS.items():
    crop = shot.crop((cx - W // 2, top, cx + W // 2, top + H))
    px = np.array(crop).astype(int)
    bg = np.median(px[INSET:-INSET, INSET:INSET + 8].reshape(-1, 3), axis=0)
    near = np.abs(px - bg).max(axis=2) <= TOL
    clear = np.zeros((H, W), bool)
    clear[:INSET] = clear[-INSET:] = True
    clear[:, :INSET] = clear[:, -INSET:] = True
    queue = deque(zip(*np.where(clear)))
    while queue:  # flood the backdrop inwards; enclosed areas stay untouched
        y, x = queue.popleft()
        for ny, nx in ((y+1, x), (y-1, x), (y, x+1), (y, x-1)):
            if 0 <= ny < H and 0 <= nx < W and near[ny, nx] and not clear[ny, nx]:
                clear[ny, nx] = True
                queue.append((ny, nx))
    px[clear] = bg
    size = (W * UPSCALE, H * UPSCALE)
    rgb = Image.fromarray(px.astype("uint8")).resize(size, Image.LANCZOS)
    rgb = rgb.filter(ImageFilter.UnsharpMask(1.6, 60, 2))
    alpha = Image.fromarray((~clear * 255).astype("uint8")).filter(ImageFilter.MaxFilter(3))
    rgb.putalpha(alpha.resize(size, Image.BICUBIC))
    rgb.save(OUT / f"{name}.webp", quality=92, method=6)
    print(name, "#%02x%02x%02x" % tuple(int(v) for v in bg))
