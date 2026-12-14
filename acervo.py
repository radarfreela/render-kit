"""Acervo no GitHub (14/12): baixa vídeo público do TikTok (download liberado), corta em cenas de 3-8 s,
descarta cena com rosto (YuNet), devolve clipe 720x1280 + tira de 3 quadros para conferência."""
import glob, json, os, subprocess, sys
import cv2
from scenedetect import detect, ContentDetector
det = cv2.FaceDetectorYN.create("yunet.onnx", "", (320, 320), 0.6)
def rosto(fr):
    h, w = fr.shape[:2]; s = 480 / max(h, w); fr = cv2.resize(fr, (int(w * s), int(h * s)))
    det.setInputSize((fr.shape[1], fr.shape[0])); _, f = det.detect(fr)
    return f is not None and len(f) > 0
def um(url, base, out):
    os.makedirs("tmp", exist_ok=True)
    for f in glob.glob("tmp/*"): os.remove(f)
    r = subprocess.run(["yt-dlp", "-q", "-f", "mp4/best[height<=1080]", "--max-filesize", "200M", "-o", "tmp/v.%(ext)s", url], capture_output=True, text=True)
    vs = glob.glob("tmp/v.*")
    if not vs: print("ERRO", url, r.stderr[-200:]); return []
    v = vs[0]
    cenas = [(a.get_seconds(), b.get_seconds()) for a, b in detect(v, ContentDetector(threshold=27))]
    cap = cv2.VideoCapture(v); fps = cap.get(cv2.CAP_PROP_FPS) or 30; tot = cap.get(cv2.CAP_PROP_FRAME_COUNT) / fps
    if not cenas: cenas = [(0.0, tot)]
    # cena longa (plano contínuo) vira pedaços de 6 s
    pec = []
    for a, b in cenas:
        while b - a >= 3: pec.append((a, min(b, a + 6))); a += 6
    res = []; k = 0
    for a, b in pec:
        ruim = False
        for t in [a + (b - a) * f for f in (0.05, 0.2, 0.35, 0.5, 0.65, 0.8, 0.95)]:
            cap.set(cv2.CAP_PROP_POS_MSEC, t * 1000); ok, fr = cap.read()
            if ok and rosto(fr): ruim = True; break
        if ruim: continue
        k += 1; nome = f"{base}-{k:02d}"
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", f"{a:.2f}", "-to", f"{b:.2f}", "-i", v, "-an",
                        "-vf", "scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280", "-c:v", "libx264",
                        "-preset", "veryfast", "-crf", "24", "-pix_fmt", "yuv420p", "-movflags", "+faststart", f"{out}/{nome}.mp4"], check=True)
        d = b - a
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f"{out}/{nome}.mp4", "-vf",
                        f"select='eq(n\\,{int(d*fps*0.15)})+eq(n\\,{int(d*fps*0.5)})+eq(n\\,{int(d*fps*0.85)})',scale=180:320,tile=3x1",
                        "-frames:v", "1", "-vsync", "0", f"{out}/{nome}.jpg"], check=True)
        res.append({"arquivo": nome, "url": url, "ini": round(a, 2), "dur": round(d, 2)})
        if k >= 8: break
    print("ok", base, len(pec), "pedaços,", k, "sem rosto")
    return res
if __name__ == "__main__":
    urls = sys.argv[1].split(); i, n = int(sys.argv[2]), int(sys.argv[3]); out = "out"; os.makedirs(out, exist_ok=True)
    todos = []
    for u in urls[i::n]:
        base = u.split("@")[1].split("/")[0].replace(".", "").replace("_", "") + "-" + u.rstrip("/").split("/")[-1][-5:]
        try: todos += um(u, base, out)
        except Exception as e: print("ERRO", u, e)
    json.dump(todos, open(f"{out}/indice-{i}.json", "w"), indent=1)
