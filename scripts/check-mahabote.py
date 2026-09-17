import urllib.request
import re

url = "https://raw.githubusercontent.com/fossmyanmar/myanmar_astro_horo/main/src/CleanVB6/KOUTB.frm"
req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
text = urllib.request.urlopen(req).read().decode("utf-8", errors="replace")
lines = text.splitlines()

labels = []
cur = None

for l in lines:
    l_str = l.strip()
    if l_str.startswith("Begin VB.Label"):
        cur = {"name": l_str}
    elif l_str == "End" and cur is not None:
        if "Caption" in cur:
            labels.append(cur)
        cur = None
    elif cur is not None:
        for prop in ["Caption", "Left", "Top", "Width", "Height", "Index"]:
            m = re.match(rf'{prop}\s*=\s*"?([^"]+)"?', l_str)
            if m:
                cur[prop] = m.group(1).strip()

# Print labels in the table area (Top between 2000 and 4000, Left between 7000 and 10000)
matched = []
for lb in labels:
    try:
        top = int(lb.get("Top", 0))
        left = int(lb.get("Left", 0))
        if 2000 <= top <= 4000 and 7000 <= left <= 10000:
            matched.append((top, left, lb.get("name"), lb.get("Caption", "")))
    except:
        pass

matched.sort(key=lambda x: (x[0], x[1]))
for top, left, name, cap in matched:
    print(f"Top={top:5d}, Left={left:5d}, Name={name:20s}, Caption={repr(cap)}")
