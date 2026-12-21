"""Turn narration recordings into the site's listen-button files.

    python tools/narration/process.py <folder of recordings>

The folder holds one MP3 per clip and language, named <key>.<lang>.mp3, where
<key> is a key of "clips" in tools/narration/scripts.json (an entry id such as
entry-self-balancing-robot-2024-03, or section-intro, section-rover, ...) and
<lang> is en or fr: the recordings of those texts, made with the voices and
models noted in scripts.json (ElevenLabs).

For each clip and language it
  - trims the silence at both ends (keeping a short margin), brings the clip
    to one loudness (EBU R128: -18 LUFS, peaks under -1.5 dBTP) so that no
    clip is louder than the next, and encodes it as mono 64 kb/s MP3:
    assets/audio/<key without "entry-">.<lang>.mp3
  - times caption cues on the finished audio (align.py)
then writes assets/js/narration.js: each clip's duration, cues, a fingerprint
of its audio file (the page adds it to the file's address, so a clip recorded
again is never played from a browser's stale copy) and, for a timeline card, a
fingerprint of the card's text, which `node tools/build.mjs` compares to warn
when a card changes after its narration was recorded.

A clip with no recording keeps what narration.js already has for it, so one
clip can be redone on its own.

Needs ffmpeg on the PATH, Node (for the fingerprints) and Python 3 with numpy
and scipy.
"""
import hashlib, json, os, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from align import cues  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(HERE))
OUT_DIR = os.path.join(ROOT, "assets", "audio")
MANIFEST = os.path.join(ROOT, "assets", "js", "narration.js")
LOUD = "loudnorm=I=-18:TP=-1.5:LRA=11"
LANGS = ("en", "fr")


def trim_points(src, tmp):
    """first and last moment above -45 dBFS (10 ms RMS), with a margin"""
    import numpy as np
    from scipy.io import wavfile
    w = os.path.join(tmp, "probe.wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-ac", "1", "-ar", "16000", w], check=True)
    sr, x = wavfile.read(w)
    x = x.astype(np.float64) / 32768
    n = len(x) // 160
    rms = np.sqrt(np.mean(x[: n * 160].reshape(n, 160) ** 2, axis=1))
    on = 20 * np.log10(np.maximum(rms, 1e-7)) > -45
    first, last = int(np.argmax(on)), int(n - np.argmax(on[::-1]))
    return max(0.0, first * 0.01 - 0.08), min(len(x) / sr, last * 0.01 + 0.25)


def card_prints():
    """{entry id: fingerprint of its text}, from tools/build.mjs"""
    js = ("import('./tools/build.mjs').then(m => { const D = m.loadData(), ids = m.entryIds(D.timeline);"
          " const o = {}; D.timeline.forEach((it, i) => { o[ids[i]] = m.narrationPrint(it); });"
          " console.log(JSON.stringify(o)); })")
    r = subprocess.run(["node", "--input-type=module", "-e", js], cwd=ROOT, capture_output=True, text=True, check=True)
    return json.loads(r.stdout)


def load_manifest():
    if not os.path.exists(MANIFEST):
        return {}
    s = open(MANIFEST, encoding="utf-8").read()
    s = s[s.index("window.NARRATION = ") + len("window.NARRATION = "):].rstrip().rstrip(";")
    return json.loads(s).get("clips", {})


def main(raw_dir):
    scripts = json.load(open(os.path.join(HERE, "scripts.json"), encoding="utf-8"))
    prints = card_prints()
    old = load_manifest()
    os.makedirs(OUT_DIR, exist_ok=True)
    tmp = tempfile.mkdtemp()
    clips, done = {}, 0
    for key, texts in scripts["clips"].items():
        entry = dict(old.get(key, {}))
        for lang in LANGS:
            src = os.path.join(raw_dir, f"{key}.{lang}.mp3")
            if not os.path.exists(src):
                continue
            stem = key[len("entry-"):] if key.startswith("entry-") else key
            dst = os.path.join(OUT_DIR, f"{stem}.{lang}.mp3")
            a, b = trim_points(src, tmp)
            af = f"atrim=start={a:.3f}:end={b:.3f},asetpts=N/SR/TB,{LOUD}"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-af", af, "-ac", "1", "-ar", "44100",
                            "-c:a", "libmp3lame", "-b:a", "64k", "-map_metadata", "-1", dst], check=True)
            wav = os.path.join(tmp, "final.wav")
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", dst, "-ac", "1", "-ar", "16000", wav], check=True)
            cs, dur = cues(texts[lang], wav)
            entry[lang] = {"d": round(dur, 2), "c": cs}
            done += 1
        if key in prints and any(os.path.exists(os.path.join(raw_dir, f"{key}.{l}.mp3")) for l in LANGS):
            entry["h"] = prints[key]
        if entry:
            clips[key] = entry
    for key in prints:
        if key not in scripts["clips"]:
            print(f"note: {key} has no script in scripts.json")
    # every clip's fingerprint (v), which the site adds to the file's address:
    # a clip recorded again gets a new address, so no browser plays the old
    # file from its cache
    for key, entry in clips.items():
        stem = key[len("entry-"):] if key.startswith("entry-") else key
        for lang in LANGS:
            f = os.path.join(OUT_DIR, f"{stem}.{lang}.mp3")
            if lang in entry and os.path.exists(f):
                entry[lang]["v"] = hashlib.md5(open(f, "rb").read()).hexdigest()[:8]
    meta = {"voices": {l: f"{v['voice']} (ElevenLabs), {v['model']}" for l, v in scripts["voices"].items()}}
    js = ("/* Generated by tools/narration/process.py: do not edit by hand.\n"
          "   What the listen buttons play: for every timeline card (by entry id) and\n"
          "   page section, in English and French, the clip's duration in seconds\n"
          "   (d), its caption cues [start, end, text] (c) and a fingerprint of the\n"
          "   audio file (v), which the page adds to the file's address so that a\n"
          "   clip recorded again is never played from a stale cache; for a card, h is a\n"
          "   fingerprint of its text when the clip was recorded (tools/build.mjs\n"
          "   warns when the card has changed since). The audio files are\n"
          "   assets/audio/<key without entry->.<lang>.mp3. */\n"
          "window.NARRATION = " + json.dumps({"meta": meta, "clips": clips}, ensure_ascii=False, separators=(",", ":")) + ";\n")
    open(MANIFEST, "w", encoding="utf-8", newline="\n").write(js)
    size = sum(os.path.getsize(os.path.join(OUT_DIR, f)) for f in os.listdir(OUT_DIR))
    print(f"{done} recordings processed; {len(clips)} clips in narration.js; assets/audio {size / 1e6:.1f} MB")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
