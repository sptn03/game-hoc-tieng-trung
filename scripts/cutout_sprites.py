#!/usr/bin/env python3
"""
Auto Background-Removal & Sprite Exporter for Electronics Factory Game.
1. Drop your generated raw images (.png / .jpg / .webp) into: raw_assets/
2. Name each file to match the target sprite ID (e.g. player.jpg, m_mounter.png, ...)
3. Run: python3 scripts/cutout_sprites.py
Output transparent PNGs are automatically saved to: public/sprites/factory/
"""

import glob
import os
import sys
from collections import deque
from concurrent.futures import ProcessPoolExecutor
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW_DIR = os.path.join(ROOT, "raw_assets")
OUT_DIR = os.path.join(ROOT, "public", "sprites", "factory")

os.makedirs(RAW_DIR, exist_ok=True)
os.makedirs(OUT_DIR, exist_ok=True)

# Max dimension (px) by prefix: characters=256px, machines/props=340px
CHAR_NAMES = {
    "player",
    "worker_material",
    "worker_smt",
    "worker_qc",
    "worker_te",
    "director",
    "client_vip",
}


def detect_bg_mode(img: Image.Image) -> str:
    """Detect whether the 4 corners are chroma-green (#00FF00) or pure white (#FFFFFF)."""
    w, h = img.size
    corners = [
        img.getpixel((2, 2)),
        img.getpixel((w - 3, 2)),
        img.getpixel((2, h - 3)),
        img.getpixel((w - 3, h - 3)),
    ]
    green_votes = sum(1 for r, g, b, *_ in corners if g > 140 and g > r + 40 and g > b + 40)
    if green_votes >= 2:
        return "green"
    return "white"


def is_bg_pixel(r: int, g: int, b: int, mode: str) -> bool:
    if mode == "green":
        return g > 130 and g > r + 35 and g > b + 35
    return r > 235 and g > 235 and b > 235


def is_soft_bg_edge(r: int, g: int, b: int, mode: str) -> bool:
    if mode == "green":
        return g > 95 and g > r + 18 and g > b + 18
    return r > 220 and g > 220 and b > 220


def process_sprite(src_path: str, dst_path: str, max_dim: int):
    img = Image.open(src_path).convert("RGBA")
    w, h = img.size
    px = img.load()
    mode = detect_bg_mode(img)

    # 1. Border flood-fill removal (protects interior colors inside ink outlines!)
    visited = bytearray(w * h)
    q = deque()

    def seed(x: int, y: int):
        idx = y * w + x
        if visited[idx]:
            return
        r, g, b, a = px[x, y]
        if a == 0 or is_bg_pixel(r, g, b, mode):
            visited[idx] = 1
            q.append((x, y))

    for x in range(w):
        seed(x, 0)
        seed(x, h - 1)
    for y in range(h):
        seed(0, y)
        seed(w - 1, y)

    while q:
        x, y = q.popleft()
        px[x, y] = (0, 0, 0, 0)
        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= nx < w and 0 <= ny < h:
                idx = ny * w + nx
                if not visited[idx]:
                    r, g, b, a = px[nx, ny]
                    if a == 0 or is_bg_pixel(r, g, b, mode):
                        visited[idx] = 1
                        q.append((nx, ny))

    # 1b. If green-screen, also clear enclosed pure neon-green holes (between legs/handles)
    if mode == "green":
        for y in range(h):
            for x in range(w):
                r, g, b, a = px[x, y]
                if a > 0 and g > 175 and r < 95 and b < 95:
                    px[x, y] = (0, 0, 0, 0)

    # 2. 2-pass edge fringe cleanup & green despill
    for _ in range(2):
        clear_list = []
        despill_list = []
        for y in range(1, h - 1):
            for x in range(1, w - 1):
                r, g, b, a = px[x, y]
                if a == 0:
                    continue
                if (
                    px[x - 1, y][3] == 0
                    or px[x + 1, y][3] == 0
                    or px[x, y - 1][3] == 0
                    or px[x, y + 1][3] == 0
                ):
                    if is_soft_bg_edge(r, g, b, mode):
                        clear_list.append((x, y))
                    elif mode == "green" and g > r and g > b:
                        despill_list.append((x, y, r, g, b, a))
        for x, y in clear_list:
            px[x, y] = (0, 0, 0, 0)
        for x, y, r, g, b, a in despill_list:
            px[x, y] = (r, min(g, (r + b) // 2 + 8), b, a)

    # 3. Tight auto-crop with 6px padding
    bbox = img.getbbox()
    if bbox:
        pad = 6
        img = img.crop(
            (max(0, bbox[0] - pad), max(0, bbox[1] - pad), min(w, bbox[2] + pad), min(h, bbox[3] + pad))
        )

    # 4. Crisp LANCZOS resize
    cw, ch = img.size
    scale = min(max_dim / cw, max_dim / ch)
    if scale < 1.0:
        img = img.resize((max(1, int(cw * scale)), max(1, int(ch * scale))), Image.Resampling.LANCZOS)

    img.save(dst_path, "PNG", optimize=True)
    print(f"[OK:{mode}] {os.path.basename(src_path)} -> public/sprites/factory/{os.path.basename(dst_path)} {img.size}")


def get_target_size(stem: str) -> int:
    if stem in CHAR_NAMES or stem.startswith("char_") or stem.endswith("_sit") or stem.endswith("_work"):
        return 256
    if stem.startswith("item_") or stem.startswith("ui_"):
        return 160
    if (
        stem in {"ext_truck_container", "ext_factory_gate", "mach_wave_solder", "m_reflow"}
        or stem.startswith(("ext_truck", "ext_gate", "mach_reflow"))
    ):
        return 460
    return 340


def _run_job(args):
    process_sprite(*args)


def main():
    force = "--force" in sys.argv[1:]
    files = sorted(
        f
        for ext in ("*.png", "*.jpg", "*.jpeg", "*.webp")
        for f in glob.glob(os.path.join(RAW_DIR, ext))
    )
    if not files:
        print(f"Chưa thấy ảnh nào trong {RAW_DIR}/. Hãy bỏ ảnh raw vào đó rồi chạy lại lệnh này!")
        return

    jobs = []
    skipped = 0
    for src in files:
        stem = os.path.splitext(os.path.basename(src))[0].lower()
        max_dim = get_target_size(stem)
        dst = os.path.join(OUT_DIR, f"{stem}.png")
        if (
            not force
            and os.path.exists(dst)
            and os.path.getsize(dst) > 0
            and os.path.getmtime(dst) >= os.path.getmtime(src)
        ):
            skipped += 1
            continue
        jobs.append((src, dst, max_dim))

    if jobs:
        with ProcessPoolExecutor() as ex:
            list(ex.map(_run_job, jobs))

    print(
        f"\nHoàn tất tách nền {len(jobs)} sprite mới ({skipped} giữ nguyên) vào public/sprites/factory/!"
    )


if __name__ == "__main__":
    main()
