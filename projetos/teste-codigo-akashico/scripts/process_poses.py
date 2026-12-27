import os
import glob
import numpy as np
from PIL import Image, ImageFilter
from rembg import remove, new_session
from scipy import ndimage

BASE_DIR = "/workspace/fabrica-videos-animados/teste-codigo-akashico/public"
session = new_session("u2net")

def clean_and_outline(in_path, out_path, outline_px=11):
    img = Image.open(in_path).convert("RGBA")
    # Remove background with rembg
    cut = remove(img, session=session, alpha_matting=True,
                 alpha_matting_foreground_threshold=240,
                 alpha_matting_background_threshold=15,
                 alpha_matting_erode_size=8)
    arr = np.array(cut)
    alpha = arr[:, :, 3]

    # Keep only the largest connected component to eliminate any stray floating specks
    mask = alpha > 40
    labeled, num = ndimage.label(mask)
    if num > 0:
        sizes = ndimage.sum(mask, labeled, range(1, num + 1))
        largest = int(np.argmax(sizes)) + 1
        keep = (labeled == largest)
        # Close tiny internal pinholes inside the dress/hair
        keep = ndimage.binary_fill_holes(keep)
        # Clean alpha outside largest component
        alpha = np.where(keep, alpha, 0).astype(np.uint8)
        # Harden interior alpha gently so dress isn't semi-transparent
        alpha = np.where(alpha > 180, 255, alpha).astype(np.uint8)
    arr[:, :, 3] = alpha

    # Tight crop around character with padding for white outline
    ys, xs = np.where(alpha > 20)
    pad = outline_px + 12
    y0 = max(0, int(ys.min()) - pad)
    y1 = min(arr.shape[0], int(ys.max()) + pad)
    x0 = max(0, int(xs.min()) - pad)
    x1 = min(arr.shape[1], int(xs.max()) + pad)
    cropped = arr[y0:y1, x0:x1]

    # Add padding on left/right/top if close to border, keep bottom flush if cropped at bottom of photo
    H, W = cropped.shape[:2]
    top_pad = outline_px + 8
    side_pad = outline_px + 8
    bot_pad = 0  # waist-up portrait touches bottom edge cleanly
    canvas_h = H + top_pad + bot_pad
    canvas_w = W + 2 * side_pad
    padded = np.zeros((canvas_h, canvas_w, 4), dtype=np.uint8)
    padded[top_pad:top_pad+H, side_pad:side_pad+W] = cropped

    # Build smooth crisp white outline around alpha using Euclidean distance transform
    fg_bin = padded[:, :, 3] > 128
    dist = ndimage.distance_transform_edt(~fg_bin)
    # Smooth anti-aliased outline ring
    outline_alpha = np.clip((outline_px + 0.8 - dist) * 255.0 / 1.6, 0, 255).astype(np.uint8)
    # Do not draw outline below the bottom edge (already flush)

    out_rgba = np.zeros((canvas_h, canvas_w, 4), dtype=np.uint8)
    # White outline layer (slightly warm ivory-white #F8F6F0 for cohesive look)
    out_rgba[:, :, 0] = 250
    out_rgba[:, :, 1] = 248
    out_rgba[:, :, 2] = 242
    out_rgba[:, :, 3] = outline_alpha

    # Alpha-composite foreground over white outline
    fg_img = Image.fromarray(padded, mode="RGBA")
    bg_img = Image.fromarray(out_rgba, mode="RGBA")
    final_img = Image.alpha_composite(bg_img, fg_img)

    # Resize to consistent height (960px) preserving aspect ratio
    target_h = 960
    scale = target_h / final_img.height
    target_w = int(round(final_img.width * scale))
    final_img = final_img.resize((target_w, target_h), Image.Resampling.LANCZOS)
    final_img.save(out_path, "PNG", optimize=True)

    # Verification stats
    fa = np.array(final_img)[:, :, 3]
    transparent_pct = float(np.mean(fa == 0) * 100.0)
    corner_max = int(max(fa[0, 0], fa[0, -1]))
    print(f"OK {os.path.basename(out_path)}: {target_w}x{target_h}, transparent={transparent_pct:.1f}%, top_corners_alpha={corner_max}")

os.makedirs(os.path.join(BASE_DIR, "poses"), exist_ok=True)
for i in range(1, 7):
    in_p = os.path.join(BASE_DIR, f"pose{i}-orig.jpg")
    out_p = os.path.join(BASE_DIR, "poses", f"apresentadora_0{i}.png")
    clean_and_outline(in_p, out_p, outline_px=11)
