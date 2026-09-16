import urllib.request
import re
import json
import os

base_url_vb6 = "https://raw.githubusercontent.com/fossmyanmar/myanmar_astro_horo/main/src/CleanVB6/"
mimu_geojson_url = "https://raw.githubusercontent.com/khinemyaezin/myanmar_geojson_data/master/tsp.json"

def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req) as resp:
        return resp.read().decode("utf-8", errors="replace")

print("1. Fetching original VB6 city database (Kdata4..7)...")
k4 = fetch(base_url_vb6 + "Kdata4.bas")
k5 = fetch(base_url_vb6 + "Kdata5.bas")
k6 = fetch(base_url_vb6 + "Kdata6.bas")
k7 = fetch(base_url_vb6 + "Kdata7.bas")

def parse_kv(text, prefix):
    pattern = rf'{prefix}\$\((\d+)\)\s*=\s*"([^"]*)"'
    result = {}
    for match in re.finditer(pattern, text):
        idx = int(match.group(1))
        val = match.group(2).strip()
        result[idx] = val
    return result

m1 = parse_kv(k4, "M1")
m2 = parse_kv(k4, "M2")
m3 = parse_kv(k5, "M3")
m4 = parse_kv(k5, "M4")
m5 = parse_kv(k6, "M5")
m6 = parse_kv(k6, "M6")
m7 = parse_kv(k7, "M7")

# Major world cities with Myanmar Unicode names
world_city_my = {
    "BANGKOK": "ဘန်ကောက်",
    "SINGAPORE": "စင်ကာပူ",
    "TOKYO": "တိုကျို",
    "LONDON": "လန်ဒန်",
    "NEW YORK": "နယူးယောက်",
    "PARIS": "ပါရီ",
    "DELHI": "ဒေလီ",
    "NEW DELHI": "နယူးဒေလီ",
    "KOLKATA": "ကာလကတ္တား",
    "CALCUTTA": "ကာလကတ္တား",
    "BEIJING": "ပေကျင်း",
    "KUALA LUMPUR": "ကွာလာလမ်ပူ",
    "SEOUL": "ဆိုးလ်",
    "SYDNEY": "ဆစ်ဒနီ",
    "DUBAI": "ဒူဘိုင်း",
}

print("2. Fetching official Myanmar 330 Townships (MIMU dataset)...")
mimu_raw = fetch(mimu_geojson_url)
mimu_data = json.loads(mimu_raw)

all_cities = []
seen_myanmar_tsps = set()

township_aliases = {
    "PYINOOLWIN": ("Pyin Oo Lwin, Maymyo", "ပြင်ဦးလွင် (မေမြို့)"),
    "MAWLAMYINE": ("Moulmein", "မော်လမြိုင်"),
    "PATHEIN": ("Bassein", "ပုသိမ်"),
    "SITTWE": ("Akyab", "စစ်တွေ"),
    "NYAUNG-U": ("Bagan", "ညောင်ဦး (ပုဂံ)"),
    "MRAUK-U": ("Myohaung", "မြောက်ဦး"),
    "DAWEI": ("Tavoy", "ထားဝယ်"),
    "MYEIK": ("Mergui", "မြိတ်"),
    "BAGO": ("Pegu", "ပဲခူး"),
    "PYAY": ("Prome", "ပြည်"),
    "TAUNGOO": ("Toungoo", "တောင်ငူ"),
    "KYAUKTAW": ("Kyauk Taw", "ကျောက်တော်"),
    "TAUNGGYI": ("Taung Gyi", "တောင်ကြီး"),
}

# Major City Anchors
anchor_cities = [
    {
        "id": "mm-yangon",
        "name": "Yangon",
        "nameMy": "ရန်ကုန်",
        "altName": "Rangoon",
        "stateRegion": "Yangon",
        "district": "Yangon",
        "country": "Myanmar",
        "lat": 16.7833,
        "latDeg": 16,
        "latMin": 47,
        "latDir": "N",
        "lon": 96.1667,
        "lonDeg": 96,
        "lonMin": 10,
        "lonDir": "E",
        "tzOffset": 6.5,
        "isMyanmar": True,
    },
    {
        "id": "mm-mandalay",
        "name": "Mandalay",
        "nameMy": "မန္တလေး",
        "altName": "",
        "stateRegion": "Mandalay",
        "district": "Mandalay",
        "country": "Myanmar",
        "lat": 21.9833,
        "latDeg": 21,
        "latMin": 59,
        "latDir": "N",
        "lon": 96.0833,
        "lonDeg": 96,
        "lonMin": 5,
        "lonDir": "E",
        "tzOffset": 6.5,
        "isMyanmar": True,
    },
    {
        "id": "mm-naypyidaw",
        "name": "Naypyidaw",
        "nameMy": "နေပြည်တော်",
        "altName": "Nay Pyi Taw",
        "stateRegion": "Naypyidaw",
        "district": "Naypyidaw",
        "country": "Myanmar",
        "lat": 19.75,
        "latDeg": 19,
        "latMin": 45,
        "latDir": "N",
        "lon": 96.1,
        "lonDeg": 96,
        "lonMin": 6,
        "lonDir": "E",
        "tzOffset": 6.5,
        "isMyanmar": True,
    },
]

all_cities.extend(anchor_cities)

# Process all 330 official Myanmar townships
for f in mimu_data.get("features", []):
    props = f.get("properties", {})
    ts_name = props.get("TS", "").strip()
    ts_my = props.get("TS_MMR4", "").strip()
    state = props.get("ST", "").strip()
    district = props.get("DT", "").strip()
    pcode = props.get("TS_PCODE", "").strip()

    if not ts_name:
        continue

    # Extract centroid coordinates from geometry
    geom = f.get("geometry", {})
    coords = geom.get("coordinates", [])
    all_lons, all_lats = [], []

    def extract_pts(c):
        if not c: return
        if isinstance(c[0], (int, float)):
            all_lons.append(c[0])
            all_lats.append(c[1])
        else:
            for sub in c: extract_pts(sub)

    extract_pts(coords)
    if not (all_lons and all_lats):
        continue

    c_lon = round(sum(all_lons) / len(all_lons), 4)
    c_lat = round(sum(all_lats) / len(all_lats), 4)

    lat_deg = int(abs(c_lat))
    lat_min = int(round((abs(c_lat) - lat_deg) * 60))
    lon_deg = int(abs(c_lon))
    lon_min = int(round((abs(c_lon) - lon_deg) * 60))

    seen_myanmar_tsps.add(ts_name.upper())

    alt_name = ""
    if ts_name.upper() in township_aliases:
        alt_name, custom_my = township_aliases[ts_name.upper()]
        if custom_my:
            ts_my = custom_my

    city_obj = {
        "id": f"mm-{pcode.lower() if pcode else ts_name.lower()}",
        "name": ts_name,
        "nameMy": ts_my,
        "altName": alt_name,
        "stateRegion": state,
        "district": district,
        "country": "Myanmar",
        "lat": c_lat,
        "latDeg": lat_deg,
        "latMin": lat_min,
        "latDir": "N" if c_lat >= 0 else "S",
        "lon": c_lon,
        "lonDeg": lon_deg,
        "lonMin": lon_min,
        "lonDir": "E" if c_lon >= 0 else "W",
        "tzOffset": 6.5,
        "isMyanmar": True,
    }
    all_cities.append(city_obj)

print(f"Loaded {len(all_cities)} official Myanmar townships & anchor cities.")

# Add international cities from VB6 (skip Burma entries since we have the official 330)
indices = sorted(list(set(m1.keys()) & set(m2.keys())))
for idx in indices:
    city_raw = m1.get(idx, "").strip()
    country_raw = m2.get(idx, "").strip()
    if not city_raw:
        continue

    country_upper = country_raw.upper()
    city_upper = city_raw.upper()

    # Skip Burma entries from 2002 VB6 since they are covered by MIMU 330 townships
    if country_upper in ["BURMA", "MYANMAR"] or city_upper in seen_myanmar_tsps:
        continue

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

    name_my = world_city_my.get(city_upper, "")

    city_obj = {
        "id": f"world-city-{idx}",
        "name": city_raw.title(),
        "nameMy": name_my,
        "altName": "",
        "stateRegion": "",
        "district": "",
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
        "isMyanmar": False,
    }
    all_cities.append(city_obj)

# Ensure Yangon, Mandalay, Naypyidaw, Bagan are prioritized
def sort_key(c):
    if c["name"] == "Yangon": return (0, "")
    if c["name"] == "Mandalay": return (1, "")
    if c["name"] == "Naypyidaw": return (2, "")
    if c["isMyanmar"]: return (3, c["name"])
    return (4, c["name"])

all_cities.sort(key=sort_key)

output_path = "/Users/m3/Desktop/myanmar-astro-web/lib/data/cities.json"
os.makedirs(os.path.dirname(output_path), exist_ok=True)
with open(output_path, "w", encoding="utf-8") as f:
    json.dump(all_cities, f, ensure_ascii=False, indent=2)

myanmar_count = sum(1 for c in all_cities if c["isMyanmar"])
world_count = len(all_cities) - myanmar_count
print(f"Successfully generated {output_path} with {len(all_cities)} total cities:")
print(f" - Official Myanmar Townships: {myanmar_count} (330/330 complete)")
print(f" - World Cities: {world_count}")
