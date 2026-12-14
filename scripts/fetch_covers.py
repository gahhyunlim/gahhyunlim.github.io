"""assets/data.js(작업곡 데이터)가 참조하는 벅스 앨범 커버(covers/숫자.jpg) 중 없는 것만 벅스에서 받아 저장."""
import os, re, sys, time, urllib.request
html = open("assets/data.js", encoding="utf-8").read()
ids = sorted(set(re.findall(r'["/](\d{5,9})\.jpg"', html)))
os.makedirs("covers", exist_ok=True)
got, fail = 0, []
for i in ids:
    path = f"covers/{i}.jpg"
    if os.path.exists(path):
        continue
    url = f"https://image.bugsm.co.kr/album/images/500/{int(i)//100}/{i}.jpg"
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        data = urllib.request.urlopen(req, timeout=20).read()
        if len(data) < 1000:
            raise ValueError("too small")
        open(path, "wb").write(data); got += 1
        time.sleep(0.2)
    except Exception as e:
        fail.append(f"{i}: {e}")
print(f"referenced {len(ids)}, downloaded {got}, failed {len(fail)}")
for f in fail: print("FAIL", f)
