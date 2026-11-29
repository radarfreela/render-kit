# Tempo de cada palavra das narrações (faster-whisper, MIT). Roda na nuvem (workflow palavras.yml).
#   python palavras.py <pasta-com-wav> > palavras.json
import glob, json, os, sys, subprocess
import numpy as np
from faster_whisper import WhisperModel
m = WhisperModel('medium', device='cpu', compute_type='int8')
out = {}
for f in sorted(glob.glob(os.path.join(sys.argv[1], '*.wav'))):
    # 29/11: o PyAV novo quebrou o decode_audio do faster-whisper (metadata_errors); o áudio vai decodificado pelo ffmpeg
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 's16le', '-ac', '1', '-ar', '16000', '-'], capture_output=True, check=True).stdout
    segs, _ = m.transcribe(np.frombuffer(pcm, np.int16).astype(np.float32) / 32768, language='pt', word_timestamps=True, beam_size=5, vad_filter=False)
    out[os.path.basename(f)[:-4]] = [{'w': w.word.strip(), 's': round(w.start, 3), 'e': round(w.end, 3)} for s in segs for w in s.words]
json.dump(out, sys.stdout, ensure_ascii=False, indent=1)
