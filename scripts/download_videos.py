import re
import os
import urllib.request
import urllib.error
from concurrent.futures import ThreadPoolExecutor, as_completed

BASE = "https://size-assets.com/product"
OUT_DIR = "public/videos"
SLUGS = [
    "pop-out", "vertigo-four", "recap-one", "recap-two", "card-deck", "universe-one", "blurred-orb",
    "machine", "jump-rope-one", "jump-rope-two", "railway-one", "side-to-side", "vertigo-one", "wave-frames-one",
    "cine-grid-one", "distorted-orb", "recap-three", "random-slides", "spinning-wheel-one", "cinematic-orb-two",
    "bento-bundle", "epic-display-bundle", "tv-show-bundle", "smooth-slide-bundle",
    "decameron", "bounceback", "run", "call-me-jeff",
]

os.makedirs(OUT_DIR, exist_ok=True)

video_re = re.compile(r'(https?://player\.vimeo\.com/progressive_redirect/[^"\'\\]+)')

def fetch(slug):
    url = f"{BASE}/{slug}/"
    try:
        with urllib.request.urlopen(url, timeout=20) as resp:
            html = resp.read().decode("utf-8", errors="ignore")
        matches = video_re.findall(html)
        if not matches:
            return slug, None, "no video found"
        video_url = matches[0].replace("\\", "")
        out_path = os.path.join(OUT_DIR, f"{slug}.mp4")
        urllib.request.urlretrieve(video_url, out_path)
        size = os.path.getsize(out_path)
        return slug, out_path, f"downloaded {size} bytes"
    except Exception as e:
        return slug, None, str(e)

if __name__ == "__main__":
    with ThreadPoolExecutor(max_workers=8) as ex:
        futures = {ex.submit(fetch, slug): slug for slug in SLUGS}
        for future in as_completed(futures):
            slug, path, msg = future.result()
            print(f"{slug}: {msg}")
