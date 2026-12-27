import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from rembg import remove, new_session
from scipy import ndimage

BASE = "/workspace/fabrica-videos-animados/codigo-akashico-es-07/public"
session = new_session("u2net")

def process_explainer(in_path, out_path, max_size=640):
    img = Image.open(in_path).convert("RGBA")
    cut = remove(img, session=session)
    arr = np.array(cut)
    alpha = arr[:, :, 3]
    mask = alpha > 25
    labeled, num = ndimage.label(mask)
    if num > 0:
        sizes = ndimage.sum(mask, labeled, range(1, num + 1))
        max_sz = sizes.max()
        keep = np.zeros_like(mask)
        for idx, sz in enumerate(sizes, start=1):
            if sz >= max_sz * 0.02:
                keep |= (labeled == idx)
        alpha = np.where(keep, alpha, 0).astype(np.uint8)
    arr[:, :, 3] = alpha
    ys, xs = np.where(alpha > 15)
    pad = 16
    y0 = max(0, int(ys.min()) - pad); y1 = min(arr.shape[0], int(ys.max()) + pad)
    x0 = max(0, int(xs.min()) - pad); x1 = min(arr.shape[1], int(xs.max()) + pad)
    cropped = Image.fromarray(arr[y0:y1, x0:x1], mode="RGBA")
    cropped.thumbnail((max_size, max_size), Image.Resampling.LANCZOS)
    cropped.save(out_path, "PNG", optimize=True)
    a = np.array(cropped)[:, :, 3]
    print(f"EXP OK {os.path.basename(out_path)}: {cropped.width}x{cropped.height} transp={np.mean(a==0)*100:.1f}%")

def rounded_scene(in_path, out_path, size=640, radius=70):
    img = Image.open(in_path).convert("RGBA").resize((size, size), Image.Resampling.LANCZOS)
    mask = Image.new("L", (size, size), 0)
    d = ImageDraw.Draw(mask)
    d.rounded_rectangle((6, 6, size - 7, size - 7), radius=radius, fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(3))
    img.putalpha(mask)
    # thin gold rim
    rim = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    rd = ImageDraw.Draw(rim)
    rd.rounded_rectangle((6, 6, size - 7, size - 7), radius=radius, outline=(232, 186, 74, 235), width=8)
    out = Image.alpha_composite(img, rim)
    out.save(out_path, "PNG", optimize=True)
    print(f"SCENE OK {os.path.basename(out_path)}: {out.width}x{out.height}")

process_explainer(f"{BASE}/raw/explainer-bussola.jpg", f"{BASE}/explainer/bussola.png")
rounded_scene(f"{BASE}/raw/explainer-caminho.jpg", f"{BASE}/explainer/caminho.png")
