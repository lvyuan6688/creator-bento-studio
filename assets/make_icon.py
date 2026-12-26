# -*- coding: utf-8 -*-
"""生成「七平台变现总控台」Apple / Swiss Bento 极简亮白多尺寸应用图标 app_icon.ico。"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

OUT_DIR = Path(__file__).resolve().parent
OUT_ICO = OUT_DIR / "app_icon.ico"
OUT_PNG = OUT_DIR / "app_icon_preview.png"

S = 1024  # 2x supersampling for razor-sharp anti-aliasing


def linear_gradient_rect(w: int, h: int, c_top: tuple[int, int, int], c_bot: tuple[int, int, int], angle: str = "diag") -> Image.Image:
    grad = Image.new("RGBA", (w, h), (0, 0, 0, 255))
    px = grad.load()
    denom = max(1, (w - 1) + (h - 1)) if angle == "diag" else max(1, h - 1)
    for y in range(h):
        for x in range(w):
            t = ((x + y) / denom) if angle == "diag" else (y / denom)
            r = int(c_top[0] + (c_bot[0] - c_top[0]) * t)
            g = int(c_top[1] + (c_bot[1] - c_top[1]) * t)
            b = int(c_top[2] + (c_bot[2] - c_top[2]) * t)
            px[x, y] = (r, g, b, 255)
    return grad


def paste_rounded_grad(canvas: Image.Image, box: tuple[int, int, int, int], radius: int,
                       c_top: tuple[int, int, int], c_bot: tuple[int, int, int], angle: str = "diag",
                       shadow_rgba: tuple[int, int, int, int] | None = None, shadow_blur: int = 18, shadow_dy: int = 12) -> None:
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    if shadow_rgba:
        sh = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
        sd = ImageDraw.Draw(sh)
        sd.rounded_rectangle([x0, y0 + shadow_dy, x1, y1 + shadow_dy], radius=radius, fill=shadow_rgba)
        sh = sh.filter(ImageFilter.GaussianBlur(shadow_blur))
        canvas.alpha_composite(sh)

    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, w - 1, h - 1], radius=radius, fill=255)
    tile = linear_gradient_rect(w, h, c_top, c_bot, angle=angle)

    # Subtle top inner gloss
    gloss = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    gd = ImageDraw.Draw(gloss)
    gd.rounded_rectangle([6, 6, w - 7, int(h * 0.48)], radius=max(8, radius - 6), fill=(255, 255, 255, 42))
    gloss = gloss.filter(ImageFilter.GaussianBlur(10))
    tile.alpha_composite(gloss)

    canvas.paste(tile, (x0, y0), mask)


def draw_four_point_star(draw: ImageDraw.ImageDraw, cx: int, cy: int, r_out: int, r_in: int, fill=(255, 255, 255, 255)) -> None:
    pts = [
        (cx, cy - r_out),
        (cx + r_in, cy - r_in),
        (cx + r_out, cy),
        (cx + r_in, cy + r_in),
        (cx, cy + r_out),
        (cx - r_in, cy + r_in),
        (cx - r_out, cy),
        (cx - r_in, cy - r_in),
    ]
    draw.polygon(pts, fill=fill)


def main() -> None:
    canvas = Image.new("RGBA", (S, S), (0, 0, 0, 0))

    # 1. Soft outer drop shadow beneath macOS rounded squircle
    base_pad = 72
    base_box = (base_pad, base_pad, S - base_pad, S - base_pad)
    base_r = 196

    sh = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle(
        [base_pad + 4, base_pad + 26, S - base_pad - 4, S - base_pad + 26],
        radius=base_r,
        fill=(15, 23, 42, 68),
    )
    sh = sh.filter(ImageFilter.GaussianBlur(28))
    canvas.alpha_composite(sh)

    # 2. Pure white-to-cool-cloud ceramic tile base
    bw, bh = base_box[2] - base_box[0], base_box[3] - base_box[1]
    base_mask = Image.new("L", (bw, bh), 0)
    ImageDraw.Draw(base_mask).rounded_rectangle([0, 0, bw - 1, bh - 1], radius=base_r, fill=255)
    base_grad = linear_gradient_rect(bw, bh, (255, 255, 255), (235, 241, 250), angle="vert")
    canvas.paste(base_grad, (base_pad, base_pad), base_mask)

    # Crisp subtle border & inner highlight
    d = ImageDraw.Draw(canvas)
    d.rounded_rectangle(base_box, radius=base_r, outline=(212, 223, 239, 255), width=8)
    d.rounded_rectangle([base_pad + 8, base_pad + 8, S - base_pad - 8, S - base_pad - 8],
                        radius=base_r - 8, outline=(255, 255, 255, 220), width=6)

    # 3. Asymmetric Apple Bento 4-Block Matrix inside
    inner = 166
    gap = 38
    avail = S - inner * 2  # 692
    # Row 1: Wide Klein Blue (430) + Vibrant Orange (224)
    # Row 2: Emerald Green (224) + Wide Electric Indigo (430)
    w_wide = 430
    w_narrow = avail - w_wide - gap  # 224
    h_row = (avail - gap) // 2       # 327
    x0, y0 = inner, inner
    tile_r = 74

    # Top-left: Klein Blue wide block
    tl = (x0, y0, x0 + w_wide, y0 + h_row)
    paste_rounded_grad(canvas, tl, tile_r, (59, 130, 246), (29, 78, 216), "diag",
                       shadow_rgba=(29, 108, 245, 95), shadow_blur=18, shadow_dy=14)
    # Crisp white rising trendline + glowing node inside blue block
    d = ImageDraw.Draw(canvas)
    pts = [
        (tl[0] + 72, tl[1] + 228),
        (tl[0] + 162, tl[1] + 178),
        (tl[0] + 236, tl[1] + 204),
        (tl[0] + 346, tl[1] + 104),
    ]
    d.line(pts, fill=(255, 255, 255, 255), width=30, joint="curve")
    for px, py in (pts[0], pts[-1]):
        r = 16
        d.ellipse([px - r, py - r, px + r, py + r], fill=(255, 255, 255, 255))
    # Trend endpoint halo
    ex, ey = pts[-1]
    d.ellipse([ex - 36, ey - 36, ex + 36, ey + 36], fill=(255, 255, 255, 80))
    d.ellipse([ex - 20, ey - 20, ex + 20, ey + 20], fill=(255, 255, 255, 255))

    # Top-right: Vibrant Orange block
    tr = (x0 + w_wide + gap, y0, x0 + avail, y0 + h_row)
    paste_rounded_grad(canvas, tr, tile_r, (251, 146, 60), (234, 88, 12), "diag",
                       shadow_rgba=(234, 88, 12, 85), shadow_blur=16, shadow_dy=12)
    d = ImageDraw.Draw(canvas)
    # Minimal white rising pill bars (Toutiao / analytics nod)
    bx_mid = (tr[0] + tr[2]) // 2
    by_bot = tr[1] + 234
    d.rounded_rectangle([bx_mid - 64, by_bot - 78, bx_mid - 28, by_bot], radius=18, fill=(255, 255, 255, 225))
    d.rounded_rectangle([bx_mid - 16, by_bot - 122, bx_mid + 20, by_bot], radius=18, fill=(255, 255, 255, 245))
    d.rounded_rectangle([bx_mid + 32, by_bot - 156, bx_mid + 68, by_bot], radius=18, fill=(255, 255, 255, 255))

    # Bottom-left: Emerald Green block
    bl = (x0, y0 + h_row + gap, x0 + w_narrow, y0 + avail)
    paste_rounded_grad(canvas, bl, tile_r, (52, 211, 153), (5, 150, 105), "diag",
                       shadow_rgba=(5, 150, 105, 85), shadow_blur=16, shadow_dy=12)
    d = ImageDraw.Draw(canvas)
    # Crisp white checkmark inside green block
    cx, cy = (bl[0] + bl[2]) // 2, (bl[1] + bl[3]) // 2
    chk = [(cx - 56, cy + 4), (cx - 14, cy + 46), (cx + 62, cy - 38)]
    d.line(chk, fill=(255, 255, 255, 255), width=28, joint="curve")
    for px, py in chk:
        d.ellipse([px - 14, py - 14, px + 14, py + 14], fill=(255, 255, 255, 255))

    # Bottom-right: Electric Indigo wide block
    br = (x0 + w_narrow + gap, y0 + h_row + gap, x0 + avail, y0 + avail)
    paste_rounded_grad(canvas, br, tile_r, (129, 140, 248), (79, 70, 229), "diag",
                       shadow_rgba=(79, 70, 229, 95), shadow_blur=18, shadow_dy=14)
    d = ImageDraw.Draw(canvas)
    scx, scy = (br[0] + br[2]) // 2, (br[1] + br[3]) // 2
    draw_four_point_star(d, scx - 24, scy + 4, 88, 28, fill=(255, 255, 255, 255))
    draw_four_point_star(d, scx + 86, scy - 68, 34, 12, fill=(255, 255, 255, 215))

    # 4. Save 512x512 PNG preview + multi-size ICO
    preview = canvas.resize((512, 512), Image.LANCZOS)
    preview.save(str(OUT_PNG), format="PNG")
    # Save ICO using high-quality downsampled frames
    sizes = [(256, 256), (128, 128), (64, 64), (48, 48), (32, 32), (16, 16)]
    canvas.save(str(OUT_ICO), format="ICO", sizes=sizes)
    print("ICON_OK:", OUT_ICO, OUT_ICO.stat().st_size, "bytes | PREVIEW:", OUT_PNG)


if __name__ == "__main__":
    main()
