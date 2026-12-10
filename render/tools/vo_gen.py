# Free voiceover via edge-tts (Microsoft neural voices). Writes public/vo/<id>/S<n>.mp3 + words.json
import asyncio, json, os, sys
import edge_tts
VOICE = os.environ.get('VOICE', 'en-US-AndrewMultilingualNeural')
RATE = os.environ.get('RATE', '+12%')
async def one(text, path):
    c = edge_tts.Communicate(text, VOICE, rate=RATE, boundary='WordBoundary')
    words = []
    with open(path, 'wb') as f:
        async for ch in c.stream():
            if ch['type'] == 'audio': f.write(ch['data'])
            elif ch['type'] == 'WordBoundary':
                words.append([ch['text'], ch['offset'] / 1e7, (ch['offset'] + ch['duration']) / 1e7])
    return words
async def main():
    jobs = json.load(open('render/vo_jobs.json'))
    for vid, segs in jobs.items():
        d = f'render/public/vo/{vid}'; os.makedirs(d, exist_ok=True)
        out = {}
        for i, t in enumerate(segs, 1):
            for attempt in range(4):
                try:
                    out[f'S{i}'] = await one(t, f'{d}/S{i}.mp3'); break
                except Exception as e:
                    print('retry', vid, i, e); await asyncio.sleep(3)
        json.dump(out, open(f'{d}/words.json', 'w'))
        print('done', vid)
asyncio.run(main())
