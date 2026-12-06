"""talk.py voice.(mp3|wav|m4a) talk.json [fps]
Turns a voice recording into a per-frame mouth-open envelope (0..1) for zkchar lip sync."""
import sys, json, subprocess, numpy as np
src, out = sys.argv[1], sys.argv[2]
fps = int(sys.argv[3]) if len(sys.argv) > 3 else 30
sr = 16000
raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', src, '-ac', '1', '-ar', str(sr), '-f', 's16le', '-'],
                     capture_output=True, check=True).stdout
x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
hop = sr // fps
n = len(x) // hop
rms = np.array([np.sqrt(np.mean(x[i*hop:(i+1)*hop]**2) + 1e-9) for i in range(n)])
db = 20 * np.log10(rms)
floor, peak = np.percentile(db, 20), np.percentile(db, 97)
env = np.clip((db - floor - 6) / max(1, peak - floor - 6), 0, 1)
# light smoothing so the mouth doesn't flicker
sm = np.convolve(env, [0.25, 0.5, 0.25], 'same')
json.dump([round(float(v), 3) for v in sm], open(out, 'w'))
print(f'{n} frames, {n/fps:.2f}s')
