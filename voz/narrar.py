# Narração inteira numa tomada só (Gemini TTS, mesma rotina do Universo) + tempo de cada palavra.
#   python3 voz/narrar.py <falas.json (lista de frases)> <pasta de saída> [voz] [atempo]
# Saída: voz.m4a, audio/voz.wav (sem o estalo do fim, acelerada pelo atempo), palavras.json ({"voz": [{w,s,e}]}).
import json, os, re, subprocess, sys, pathlib, time, shutil
RAIZ = pathlib.Path(__file__).resolve().parent.parent
F = json.load(open(sys.argv[1], encoding='utf-8')); P = pathlib.Path(sys.argv[2]).resolve()
VOZ = sys.argv[3] if len(sys.argv) > 3 else 'Charon'; AT = sys.argv[4] if len(sys.argv) > 4 else '1.03'
(P / 'cenas').mkdir(parents=True, exist_ok=True)
json.dump({'estilo': ' ', 'cenas': [{'cena': 'unica', 'texto': '\n\n'.join(F)}], 'limites': {'unica': 9999}},
          open(P / 'narracao.json', 'w'), ensure_ascii=False)
U = P / 'gem' / 'unica.wav'
for tent in range(3):
    r = subprocess.run(['python3', str(RAIZ / 'vozes_gemini.py'), '--textos', str(P / 'narracao.json'), '--voz', VOZ,
                        '--saida', str(P / 'gem'), '--so', 'unica'], cwd=RAIZ, capture_output=True, text=True)
    if U.exists(): break
    print('tentativa', tent + 1, 'falhou:', re.sub(r'AIza[A-Za-z0-9_-]+', '[chave]', r.stdout + r.stderr)[-200:].replace('\n', ' '), flush=True)
    time.sleep(45)
if not U.exists(): raise SystemExit('sem voz (cota?)')
print('tomada única ok', flush=True)
shutil.copy(U, P / 'cenas' / 'f00.wav')
subprocess.run(['python3', str(RAIZ / 'universo/limpar_voz.py'), str(P), AT], check=True)
r = subprocess.run(['python3', str(RAIZ / 'palavras.py'), str(P / 'audio')], capture_output=True, text=True)
if r.returncode: print(r.stderr[-2000:]); raise SystemExit('palavras.py falhou')
(P / 'palavras.json').write_text(r.stdout)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(P / 'audio/voz.wav'), '-c:a', 'aac', '-b:a', '160k', str(P / 'voz.m4a')], check=True)
print('palavras:', len(json.loads(r.stdout)['voz']), flush=True)
