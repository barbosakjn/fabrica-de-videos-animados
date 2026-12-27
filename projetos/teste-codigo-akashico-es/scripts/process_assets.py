import os
import numpy as np
from PIL import Image
from rembg import remove, new_session
from scipy import ndimage

BASE_DIR = "/workspace/fabrica-videos-animados/teste-codigo-akashico-es/public"
session = new_session("u2net")

def process_pose(in_path, out_path, outline_px=10):
    img = Image.open(in_path).convert("RGBA")
    cut = remove(
        img, session=session, alpha_matting=True,
        alpha_matting_foreground_threshold=240,
        alpha_matting_background_threshold=15,
        alpha_matting_erode_size=7
    )
    arr = np.array(cut)
    alpha = arr[:, :, 3]
    mask = alpha > 40
    labeled, num = ndimage.label(mask)
    if num > 0:
        sizes = ndimage.sum(mask, labeled, range(1, num + 1))
        largest = int(np.argmax(sizes)) + 1
        keep = ndimage.binary_fill_holes(labeled == largest)
        alpha = np.where(keep, alpha, 0).astype(np.uint8)
        alpha = np.where(alpha > 180, 255, alpha).astype(np.uint8)
    arr[:, :, 3] = alpha

    ys, xs = np.where(alpha > 20)
    pad = outline_px + 10
    y0 = max(0, int(ys.min()) - pad)
    y1 = min(arr.shape[0], int(ys.max()) + pad)
    x0 = max(0, int(xs.min()) - pad)
    x1 = min(arr.shape[1], int(xs.max()) + pad)
    cropped = arr[y0:y1, x0:x1]

    H, W = cropped.shape[:2]
    top_pad = outline_px + 8
    side_pad = outline_px + 8
    canvas_h = H + top_pad
    canvas_w = W + 2 * side_pad
    padded = np.zeros((canvas_h, canvas_w, 4), dtype=np.uint8)
    padded[top_pad:top_pad+H, side_pad:side_pad+W] = cropped

    fg_bin = padded[:, :, 3] > 128
    dist = ndimage.distance_transform_edt(~fg_bin)
    outline_alpha = np.clip((outline_px + 0.8 - dist) * 255.0 / 1.6, 0, 255).astype(np.uint8)

    out_rgba = np.zeros((canvas_h, canvas_w, 4), dtype=np.uint8)
    out_rgba[:, :, 0] = 255
    out_rgba[:, :, 1] = 253
    out_rgba[:, :, 2] = 247
    out_rgba[:, :, 3] = outline_alpha

    final_img = Image.alpha_composite(
        Image.fromarray(out_rgba, mode="RGBA"),
        Image.fromarray(padded, mode="RGBA")
    )
    target_h = 960
    scale = target_h / final_img.height
    target_w = int(round(final_img.width * scale))
    final_img = final_img.resize((target_w, target_h), Image.Resampling.LANCZOS)
    final_img.save(out_path, "PNG", optimize=True)
    fa = np.array(final_img)[:, :, 3]
    print(f"POSE OK {os.path.basename(out_path)}: {target_w}x{target_h}, transp={np.mean(fa==0)*100:.1f}%")

def process_explainer(in_path, out_path, max_size=640):
    img = Image.open(in_path).convert("RGBA")
    cut = remove(img, session=session)
    arr = np.array(cut)
    alpha = arr[:, :, 3]
    # Remove tiny noise specks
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
    y0 = max(0, int(ys.min()) - pad)
    y1 = min(arr.shape[0], int(ys.max()) + pad)
    x0 = max(0, int(xs.min()) - pad)
    x1 = min(arr.shape[1], int(xs.max()) + pad)
    cropped = Image.fromarray(arr[y0:y1, x0:x1], mode="RGBA")
    cropped.thumbnail((max_size, max_size), Image.Resampling.LANCZOS)
    cropped.save(out_path, "PNG", optimize=True)
    print(f"EXP OK {os.path.basename(out_path)}: {cropped.width}x{cropped.height}")

for i in range(1, 6):
    process_pose(
        os.path.join(BASE_DIR, "raw", f"pose{i}.jpg"),
        os.path.join(BASE_DIR, "poses", f"apresentadora_0{i}.png"),
        outline_px=10
    )

for name in ["livro", "vela", "caderno"]:
    process_explainer(
        os.path.join(BASE_DIR, "raw", f"explainer-{name}.jpg"),
        os.path.join(BASE_DIR, "explainer", f"{name}.png"),
        max_size=640
    )
