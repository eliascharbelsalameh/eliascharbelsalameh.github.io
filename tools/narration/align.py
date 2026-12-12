"""Caption cues for a narration clip, without word timestamps.

The script is cut into short caption chunks (sentences, and long sentences at
the comma or colon nearest their middle). Each chunk boundary is first placed
by the share of "spoken length" before it (characters, with digits and
symbols expanded to roughly how long they take to say), then snapped to the
nearest real pause in the audio (a quiet stretch of at least 120 ms) within a
window, keeping the boundaries in order.
"""
import re
import numpy as np
from scipy.io import wavfile

HOP = 160  # 10 ms at 16 kHz


def chunks(text, max_len=100):
    sents = re.split(r"(?<=[.!?])\s+", text.strip())
    out = []
    for s in sents:
        if len(s) <= max_len:
            out.append(s)
            continue
        # split at the comma/colon/semicolon nearest the middle, recursively
        marks = [m.end() for m in re.finditer(r"[,:;](?=\s)", s)]
        if not marks:
            out.append(s)
            continue
        mid = len(s) / 2
        cut = min(marks, key=lambda k: abs(k - mid))
        out.extend(chunks(s[:cut], max_len) + chunks(s[cut:].strip(), max_len))
    return [c for c in out if c]


def spoken_len(s):
    def num(m):
        return "x" * (len(m.group(0)) * 4)
    s = re.sub(r"\d+([.,]\d+)?", num, s)
    s = s.replace("%", "xxxxxxx").replace("$", "xxxxxx").replace("&", "xxx")
    return max(1, len(re.sub(r"\s+", " ", s)))


def pauses(wav_path, thr_db=-40.0, min_len=0.12):
    sr, x = wavfile.read(wav_path)
    x = x.astype(np.float64)
    if x.ndim > 1:
        x = x.mean(axis=1)
    x /= (np.max(np.abs(x)) or 1)
    n = len(x) // HOP
    rms = np.sqrt(np.mean(x[: n * HOP].reshape(n, HOP) ** 2, axis=1))
    db = 20 * np.log10(np.maximum(rms, 1e-7))
    speech = db > thr_db
    first = int(np.argmax(speech))
    last = int(n - np.argmax(speech[::-1]))
    res, run_start = [], None
    for i in range(first, last):
        if not speech[i]:
            if run_start is None:
                run_start = i
        elif run_start is not None:
            if (i - run_start) * HOP / sr >= min_len:
                res.append((run_start * HOP / sr, i * HOP / sr))
            run_start = None
    return first * HOP / sr, last * HOP / sr, res, len(x) / sr


def cues(text, wav_path):
    """Global fit: choose one pause per chunk boundary (in order) so that the
    chunk durations best match their spoken lengths at one overall pace, with
    a bonus for long pauses (sentence ends pause longest) and a cost for long
    pauses left inside a chunk. Dynamic programming over (boundary, pause)."""
    cs = chunks(text)
    t0, t1, ps, dur = pauses(wav_path, min_len=0.07)
    lens = [spoken_len(c) for c in cs]
    K = len(cs)
    if K == 1:
        return [[round(t0, 2), round(t1, 2), cs[0]]], dur
    rate = (t1 - t0) / sum(lens)
    strong = [bool(re.search(r"[.!?:]$", c)) for c in cs]
    # nodes: index 0 = clip start (t0), 1..len(ps) = pauses, last = clip end
    nodes = [(t0, t0, 0.0)] + [(a, b, b - a) for a, b in ps] + [(t1, t1, 0.0)]
    N = len(nodes)

    def seg_cost(k, i, j):
        # chunk k runs from the end of node i to the start of node j
        d = nodes[j][0] - nodes[i][1]
        if d <= 0.25:
            return 1e9
        e = rate * lens[k]
        c = (d - e) ** 2 / max(e, 0.4)
        inside = sum(nodes[m][2] for m in range(i + 1, j) if nodes[m][2] > 0.22)
        return c + 3.0 * inside

    INF = float("inf")
    best = [[INF] * N for _ in range(K + 1)]
    back = [[-1] * N for _ in range(K + 1)]
    best[0][0] = 0.0
    for k in range(K):
        last = k == K - 1
        for i in range(N):
            if best[k][i] == INF:
                continue
            js = [N - 1] if last else range(i + 1, N - 1)
            for j in js:
                c = best[k][i] + seg_cost(k, i, j)
                if not last:   # reward ending this chunk on a long pause
                    c -= (4.0 if strong[k] else 2.0) * nodes[j][2]
                if c < best[k + 1][j]:
                    best[k + 1][j], back[k + 1][j] = c, i
    path, j = [], N - 1
    for k in range(K, 0, -1):
        path.append(j)
        j = back[k][j]
    path = path[::-1]          # node index ending each chunk
    snapped = [(nodes[j][0], nodes[j][1]) for j in path[:-1]]
    out, start = [], t0
    for c, p in zip(cs, snapped + [(t1, t1)]):
        out.append([round(start, 2), round(p[0], 2), c])
        start = p[1]
    return out, dur


if __name__ == "__main__":
    import sys
    text = open(sys.argv[2], encoding="utf-8").read() if len(sys.argv) > 2 else ""
    for c in cues(text, sys.argv[1])[0]:
        print(c)
