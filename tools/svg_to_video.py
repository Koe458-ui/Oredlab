import io
import sys
from pathlib import Path

import av
from PIL import Image
from playwright.sync_api import sync_playwright

W, H, FPS = 1920, 1080, 30
ONLY = {a.removesuffix(".svg").lower() for a in sys.argv[1:]}

out_dir = Path("assets/MP4")
out_dir.mkdir(parents=True, exist_ok=True)

svgs = [
    p for p in sorted(Path("assets/svg").glob("*.svg"))
    if p.name != "logo.svg" and (not ONLY or p.stem.lower() in ONLY)
]
if not svgs:
    raise SystemExit("No matching SVGs found in assets/svg/")

with sync_playwright() as p:
    browser = p.chromium.launch(args=["--no-sandbox", "--disable-dev-shm-usage"])
    page = browser.new_page(viewport={"width": W, "height": H}, device_scale_factor=1)

    for svg in svgs:
        html = (
            "<!doctype html><html><head><style>"
            f"html,body{{margin:0;padding:0;width:{W}px;height:{H}px;overflow:hidden;background:#02040a}}"
            f"svg{{display:block;width:{W}px;height:{H}px}}"
            f"</style></head><body>{svg.read_text(encoding='utf-8')}</body></html>"
        )
        page.set_content(html)

        loop_ms = page.evaluate("""() => {
            let maxMs = 0;
            for (const a of document.getAnimations({subtree: true})) {
                a.pause();
                const t = a.effect.getTiming();
                if (typeof t.duration === 'number' && Number.isFinite(t.duration) && t.duration > 0) {
                    const eff = (t.direction === 'alternate' || t.direction === 'alternate-reverse')
                        ? t.duration * 2 : t.duration;
                    if (eff > maxMs) maxMs = eff;
                }
            }
            return maxMs;
        }""") or 6000

        n_frames = max(1, round((loop_ms / 1000) * FPS))
        out_mp4 = out_dir / f"{svg.stem}.mp4"
        print(f"Rendering {svg.name}: {W}x{H} @ {FPS}fps, {loop_ms/1000:.1f}s ({n_frames} frames)")

        container = av.open(str(out_mp4), mode="w", options={"movflags": "+faststart"})
        stream = container.add_stream("libx264", rate=FPS)
        stream.width, stream.height = W, H
        stream.pix_fmt = "yuv420p"
        stream.options = {"crf": "23", "preset": "slow", "profile": "high", "level": "4.1"}

        for i in range(n_frames):
            t = (i / FPS) * 1000
            page.evaluate(
                "(t) => { for (const a of document.getAnimations({subtree: true})) a.currentTime = t; }",
                t,
            )
            im = Image.open(io.BytesIO(page.screenshot(type="jpeg", quality=95))).convert("RGB")
            for pkt in stream.encode(av.VideoFrame.from_image(im)):
                container.mux(pkt)

        for pkt in stream.encode():
            container.mux(pkt)
        container.close()
        print(f"  -> {out_mp4} ({out_mp4.stat().st_size / 1024:.0f} KB)")

    browser.close()