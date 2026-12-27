"""Đọc {tên file: câu} từ stdin, ghi file .m4a vào thư mục đích. Được gọi bởi scripts/build-voice.mjs."""
import json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from piper_tts import PiperVoice, SynthesisConfig

SPEED = SynthesisConfig(length_scale=1.2)  # chậm hơn mặc định cho bé 4 tuổi
SAY = {"sticker": "xì tích cơ", "logic": "lô gích"}  # từ mượn viết lại theo cách đọc
TAIL = 0.05  # giây yên lặng cuối câu; Android tự thêm khoảng 0,5 giây giữa hai câu (đo trên Tab A7)

out = sys.argv[1]
voice = PiperVoice.load("build/voice/voice.onnx", config_path="build/voice/voice.onnx.json")
rate = voice.config.sample_rate


def make(item):
    name, text = item
    said = re.sub("|".join(SAY), lambda m: SAY[m[0].lower()], text, flags=re.I)
    x = np.concatenate([chunk.audio_float_array for chunk in voice.synthesize(said, SPEED)])
    loud = np.flatnonzero(np.abs(x) > 0.01)
    if not len(loud):
        return f"IM LẶNG: {text}"
    x = x[max(0, loud[0] - rate // 50): loud[-1] + rate // 20]
    seconds = len(x) / rate
    x = x * min(0.12 / np.sqrt(np.mean(x**2)), 0.9 / np.abs(x).max())  # các câu to đều nhau, không vỡ tiếng
    x = np.concatenate([x, np.zeros(int(TAIL * rate))])
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(rate), "-ac", "1", "-i", "-", "-c:a", "aac", "-b:a", "64k",
                    "-movflags", "+faststart", os.path.join(out, name)], input=(x * 32767).astype("<i2").tobytes(), check=True)
    pace = seconds / len(said.split())
    return f"nhịp lạ {pace:.2f} giây/tiếng, nên nghe lại: {text}" if not 0.13 < pace < 0.6 else None


with ThreadPoolExecutor(4) as pool:
    for note in filter(None, pool.map(make, json.load(sys.stdin).items())):
        print(note)
