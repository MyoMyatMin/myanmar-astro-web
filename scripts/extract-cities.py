import urllib.request
import re
import json
import os

base_url = "https://raw.githubusercontent.com/fossmyanmar/myanmar_astro_horo/main/src/CleanVB6/"

def fetch(filename):
    url = base_url + filename
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req) as resp:
        return resp.read().decode("utf-8", errors="replace")

print("Downloading Kdata4.bas, Kdata5.bas, Kdata6.bas, Kdata7.bas...")
k4 = fetch("Kdata4.bas")
k5 = fetch("Kdata5.bas")
k6 = fetch("Kdata6.bas")
k7 = fetch("Kdata7.bas")

def parse_kv(text, prefix):
    pattern = rf'{prefix}\$\((\d+)\)\s*=\s*"([^"]*)"'
    result = {}
    for match in re.finditer(pattern, text):
        idx = int(match.group(1))
        val = match.group(2).strip()
        result[idx] = val
    return result

m1 = parse_kv(k4, "M1") # City
m2 = parse_kv(k4, "M2") # Country
m3 = parse_kv(k5, "M3") # Lat Deg
m4 = parse_kv(k5, "M4") # Lat Min
m5 = parse_kv(k6, "M5") # Lon Deg
m6 = parse_kv(k6, "M6") # Lon Min
m7 = parse_kv(k7, "M7") # Timezone Offset

# Modernization mappings for colonial/historical names
modern_names = {
    "RANGOON": ("Yangon", "ရန်ကုန်"),
    "YANGON": ("Yangon", "ရန်ကုန်"),
    "MANDALAY": ("Mandalay", "မန္တလေး"),
    "NAYPYIDAW": ("Naypyidaw", "နေပြည်တော်"),
    "BAGAN": ("Bagan", "ပုဂံ"),
    "BAGO": ("Bago", "ပဲခူး"),
    "PEGU": ("Bago", "ပဲခူး"),
    "MAWLAMYINE": ("Mawlamyine", "မော်လမြိုင်"),
    "MOULMEIN": ("Mawlamyine", "မော်လမြိုင်"),
    "PATHEIN": ("Pathein", "ပုသိမ်"),
    "BASSEIN": ("Pathein", "ပုသိမ်"),
    "SITTWE": ("Sittwe", "စစ်တွေ"),
    "AKYAB": ("Sittwe", "စစ်တွေ"),
    "TAUNGGYI": ("Taunggyi", "တောင်ကြီး"),
    "MYITKYINA": ("Myitkyina", "မြစ်ကြီးနား"),
    "PYIN OO LWIN": ("Pyin Oo Lwin", "ပြင်ဦးလွင်"),
    "MAYMYO": ("Pyin Oo Lwin", "ပြင်ဦးလွင်"),
    "MAGWAY": ("Magway", "မကွေး"),
    "MONYWA": ("Monywa", "မုံရွာ"),
    "HPA-AN": ("Hpa-An", "ဘားအံ"),
    "DAWEI": ("Dawei", "ထားဝယ်"),
    "TAVOY": ("Dawei", "ထားဝယ်"),
    "MYEIK": ("Myeik", "မြိတ်"),
    "MERGUI": ("Myeik", "မြိတ်"),
    "PYAY": ("Pyay", "ပြည်"),
    "PROME": ("Pyay", "ပြည်"),
    "MEIKTILA": ("Meiktila", "မိတ္ထီလာ"),
    "LASHIO": ("Lashio", "လားရှိုး"),
    "KALAY": ("Kalay", "ကလေး"),
    "HAKHA": ("Hakha", "ဟားခါး"),
    "LOIKAW": ("Loikaw", "လွိုင်ကော်"),
    "SHWEBO": ("Shwebo", "ရွှေဘို"),
    "THATON": ("Thaton", "သထုံ"),
    "KYAUKPYU": ("Kyaukpyu", "ကျောက်ဖြူ"),
    "THANDWE": ("Thandwe", "သံတွဲ"),
    "BANGKOK": ("Bangkok", "ဘန်ကောက်"),
    "SINGAPORE": ("Singapore", "စင်ကာပူ"),
    "TOKYO": ("Tokyo", "တိုကျို"),
    "LONDON": ("London", "လန်ဒန်"),
    "NEW YORK": ("New York", "နယူးယောက်"),
    "PARIS": ("Paris", "ပါရီ"),
    "DELHI": ("Delhi", "ဒေလီ"),
    "NEW DELHI": ("New Delhi", "နယူးဒေလီ"),
    "KOLKATA": ("Kolkata", "ကာလကတ္တား"),
    "CALCUTTA": ("Kolkata", "ကာလကတ္တား"),
    "BEIJING": ("Beijing", "ပေကျင်း"),
    "KUALA LUMPUR": ("Kuala Lumpur", "ကွာလာလမ်ပူ"),
    "SEOUL": ("Seoul", "ဆိုးလ်"),
    "SYDNEY": ("Sydney", "ဆစ်ဒနီ"),
    "DUBAI": ("Dubai", "ဒူဘိုင်း"),
}

cities = []
indices = sorted(list(set(m1.keys()) & set(m2.keys())))

seen_myanmar_cities = set()

for idx in indices:
    city_raw = m1.get(idx, "")
    country_raw = m2.get(idx, "")
    if not city_raw:
        continue

    city_upper = city_raw.upper().strip()
    country_upper = country_raw.upper().strip()
    if country_upper in ["BURMA", "MYANMAR"]:
        country_upper = "MYANMAR"

    name = city_raw.title()
    name_my = ""
    alt_name = ""

    if city_upper in modern_names:
        name = modern_names[city_upper][0]
        name_my = modern_names[city_upper][1]
        if name.upper() != city_upper:
            alt_name = city_raw.title()

    if country_upper == "MYANMAR":
        if name in seen_myanmar_cities:
            continue
        seen_myanmar_cities.add(name)

    try: lat_deg = float(m3.get(idx, 0))
    except: lat_deg = 0.0

    try: lat_min = float(m4.get(idx, 0))
    except: lat_min = 0.0

    try: lon_deg = float(m5.get(idx, 0))
    except: lon_deg = 0.0

    try: lon_min = float(m6.get(idx, 0))
    except: lon_min = 0.0

    try:
        tz_str = m7.get(idx, "0").replace("+", "")
        tz = float(tz_str)
    except: tz = 0.0

    lat_sign = -1.0 if lat_deg < 0 else 1.0
    lat_val = abs(lat_deg) + (lat_min / 60.0)
    lat_dec = round(lat_sign * lat_val, 4)

    lon_sign = -1.0 if lon_deg < 0 else 1.0
    lon_val = abs(lon_deg) + (lon_min / 60.0)
    lon_dec = round(lon_sign * lon_val, 4)

    city_obj = {
        "id": f"city-{idx}",
        "name": name,
        "altName": alt_name,
        "nameMy": name_my,
        "country": country_upper.title(),
        "lat": lat_dec,
        "latDeg": int(abs(lat_deg)),
        "latMin": int(lat_min),
        "latDir": "S" if lat_deg < 0 else "N",
        "lon": lon_dec,
        "lonDeg": int(abs(lon_deg)),
        "lonMin": int(lon_min),
        "lonDir": "W" if lon_deg < 0 else "E",
        "tzOffset": tz,
        "isMyanmar": country_upper == "MYANMAR",
    }
    cities.append(city_obj)

# Ensure Naypyidaw is included
if not any(c["name"].upper() == "NAYPYIDAW" for c in cities):
    cities.append({
        "id": "city-naypyidaw",
        "name": "Naypyidaw",
        "altName": "",
        "nameMy": "နေပြည်တော်",
        "country": "Myanmar",
        "lat": 19.7633,
        "latDeg": 19,
        "latMin": 45,
        "latDir": "N",
        "lon": 96.0785,
        "lonDeg": 96,
        "lonMin": 5,
        "lonDir": "E",
        "tzOffset": 6.5,
        "isMyanmar": True,
    })

# Put Yangon, Mandalay, Naypyidaw first, then other Myanmar cities, then world cities
def sort_key(c):
    if c["name"] == "Yangon": return (0, "")
    if c["name"] == "Mandalay": return (1, "")
    if c["name"] == "Naypyidaw": return (2, "")
    if c["isMyanmar"]: return (3, c["name"])
    return (4, c["name"])

cities.sort(key=sort_key)

output_path = "/Users/m3/Desktop/myanmar-astro-web/lib/data/cities.json"
os.makedirs(os.path.dirname(output_path), exist_ok=True)
with open(output_path, "w", encoding="utf-8") as f:
    json.dump(cities, f, ensure_ascii=False, indent=2)

print(f"Successfully updated and exported {len(cities)} cities to {output_path}!")
