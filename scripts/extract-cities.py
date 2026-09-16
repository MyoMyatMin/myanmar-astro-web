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

m1 = parse_kv(k4, "M1")
m2 = parse_kv(k4, "M2")
m3 = parse_kv(k5, "M3")
m4 = parse_kv(k5, "M4")
m5 = parse_kv(k6, "M5")
m6 = parse_kv(k6, "M6")
m7 = parse_kv(k7, "M7")

# Modernization mappings for original cities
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

# Comprehensive list of Myanmar Townships and District Capitals
myanmar_towns = [
    # Rakhine State
    ("Kyauktaw", "ကျောက်တော်", 20.8450, 20, 51, "N", 92.9680, 92, 58, "E"),
    ("Mrauk-U", "မြောက်ဦး", 20.5960, 20, 36, "N", 93.1950, 93, 12, "E"),
    ("Kyaukpyu", "ကျောက်ဖြူ", 19.4260, 19, 26, "N", 93.5510, 93, 33, "E"),
    ("Thandwe", "သံတွဲ", 18.4630, 18, 28, "N", 94.3610, 94, 22, "E"),
    ("Toungup", "တောင်ကုတ်", 18.8540, 18, 51, "N", 94.2370, 94, 14, "E"),
    ("Maungdaw", "မောင်တော", 20.8220, 20, 49, "N", 92.3690, 92, 22, "E"),
    ("Minbya", "မင်းပြား", 20.3640, 20, 22, "N", 93.2720, 93, 16, "E"),
    ("Ponnagyun", "ပုဏ္ဏားကျွန်း", 20.3280, 20, 20, "N", 93.0030, 93, 0, "E"),
    ("Gwa", "ဂွ", 17.5890, 17, 35, "N", 94.5770, 94, 35, "E"),
    ("Ann", "အမ်း", 19.7890, 19, 47, "N", 94.0320, 94, 2, "E"),
    ("Ramree", "ရမ်းဗြဲ", 19.0880, 19, 5, "N", 93.8580, 93, 51, "E"),
    ("Myebon", "မြေပုံ", 20.0510, 20, 3, "N", 93.6010, 93, 36, "E"),
    ("Rathedaung", "ရသေ့တောင်", 20.4850, 20, 29, "N", 92.7530, 92, 45, "E"),
    ("Buthidaung", "ဘူးသီးတောင်", 20.8710, 20, 52, "N", 92.5280, 92, 32, "E"),

    # Naypyidaw
    ("Naypyidaw", "နေပြည်တော်", 19.7633, 19, 45, "N", 96.0785, 96, 5, "E"),
    ("Pyinmana", "ပျဉ်းမနား", 19.7400, 19, 44, "N", 96.2130, 96, 13, "E"),
    ("Tatkon", "တပ်ကုန်း", 20.1280, 20, 8, "N", 96.2160, 96, 13, "E"),
    ("Lewe", "လယ်ဝေး", 19.6330, 19, 38, "N", 96.1170, 96, 7, "E"),

    # Mandalay Region
    ("Pyin Oo Lwin", "ပြင်ဦးလွင်", 22.0360, 22, 2, "N", 96.4670, 96, 28, "E"),
    ("Meiktila", "မိတ္ထီလာ", 20.8780, 20, 53, "N", 95.8640, 95, 52, "E"),
    ("Kyaukse", "ကျောက်ဆည်", 21.6030, 21, 36, "N", 96.1360, 96, 8, "E"),
    ("Myingyan", "မြင်းခြံ", 21.4580, 21, 27, "N", 95.3900, 95, 23, "E"),
    ("Bagan", "ပုဂံ", 21.1717, 21, 10, "N", 94.8585, 94, 52, "E"),
    ("Nyaung-U", "ညောင်ဦး", 21.1960, 21, 12, "N", 94.9080, 94, 54, "E"),
    ("Yamethin", "ရမည်းသင်း", 20.4320, 20, 26, "N", 96.1410, 96, 8, "E"),
    ("Mogok", "မိုးကုတ်", 22.9210, 22, 55, "N", 96.5050, 96, 30, "E"),

    # Bago Region
    ("Bago", "ပဲခူး", 17.3360, 17, 20, "N", 96.4800, 96, 29, "E"),
    ("Pyay", "ပြည်", 18.8240, 18, 49, "N", 95.2150, 95, 13, "E"),
    ("Taungoo", "တောင်ငူ", 18.9400, 18, 56, "N", 96.4340, 96, 26, "E"),
    ("Nyaunglebin", "ညောင်လေးပင်", 17.9550, 17, 57, "N", 96.7260, 96, 44, "E"),
    ("Pyu", "ဖြူး", 18.4830, 18, 29, "N", 96.4330, 96, 26, "E"),

    # Ayeyarwady Region
    ("Hinthada", "ဟင်္သာတ", 17.6530, 17, 39, "N", 95.4590, 95, 28, "E"),
    ("Myaungmya", "မြောင်းမြ", 16.6020, 16, 36, "N", 94.9220, 94, 55, "E"),
    ("Maubin", "မအူပင်", 16.7320, 16, 44, "N", 95.6560, 95, 39, "E"),
    ("Pyapon", "ဖျာပုံ", 16.2860, 16, 17, "N", 95.6820, 95, 41, "E"),
    ("Labutta", "လပွတ္တာ", 16.1440, 16, 9, "N", 94.7640, 94, 46, "E"),
    ("Bogale", "ဘိုကလေး", 16.2940, 16, 18, "N", 95.3980, 95, 24, "E"),

    # Shan State
    ("Lashio", "လားရှိုး", 22.9360, 22, 56, "N", 97.7490, 97, 45, "E"),
    ("Muse", "မူဆယ်", 23.9930, 23, 60, "N", 97.9040, 97, 54, "E"),
    ("Tachileik", "တာချီလိတ်", 20.4490, 20, 27, "N", 99.8820, 99, 53, "E"),
    ("Kengtung", "ကျိုင်းတုံ", 21.2910, 21, 17, "N", 99.6050, 99, 36, "E"),
    ("Kalaw", "ကလော", 20.6300, 20, 38, "N", 96.5650, 96, 34, "E"),
    ("Nyaungshwe", "ညောင်ရွှေ", 20.6630, 20, 40, "N", 96.9340, 96, 56, "E"),
    ("Aungban", "အောင်ပန်း", 20.6670, 20, 40, "N", 96.6330, 96, 38, "E"),

    # Mon State
    ("Thaton", "သထုံ", 16.9240, 16, 55, "N", 97.3710, 97, 22, "E"),
    ("Mudon", "မုဒုံ", 16.2570, 16, 15, "N", 97.7170, 97, 43, "E"),
    ("Ye", "ရေး", 15.2440, 15, 15, "N", 97.8540, 97, 51, "E"),
    ("Chaungzon", "ချောင်းဆုံ", 16.4330, 16, 26, "N", 97.5500, 97, 33, "E"),

    # Kayin State
    ("Hpa-An", "ဘားအံ", 16.8900, 16, 53, "N", 97.6340, 97, 38, "E"),
    ("Myawaddy", "မြဝတီ", 16.6890, 16, 41, "N", 98.5090, 98, 31, "E"),
    ("Kawkareik", "ကော့ကရိတ်", 16.5540, 16, 33, "N", 98.2430, 98, 15, "E"),

    # Tanintharyi Region
    ("Dawei", "ထားဝယ်", 14.0830, 14, 5, "N", 98.1960, 98, 12, "E"),
    ("Myeik", "မြိတ်", 12.4380, 12, 26, "N", 98.6010, 98, 36, "E"),
    ("Kawthaung", "ကော့သောင်း", 9.9800, 9, 59, "N", 98.5470, 98, 33, "E"),

    # Sagaing Region
    ("Monywa", "မုံရွာ", 22.1090, 22, 7, "N", 95.1360, 95, 8, "E"),
    ("Sagaing", "စစ်ကိုင်း", 21.8790, 21, 53, "N", 95.9790, 95, 59, "E"),
    ("Shwebo", "ရွှေဘို", 22.5690, 22, 34, "N", 95.6980, 95, 42, "E"),
    ("Kalay", "ကလေး", 23.1970, 23, 12, "N", 94.0580, 94, 3, "E"),
    ("Katha", "ကသာ", 24.1750, 24, 11, "N", 96.3260, 96, 20, "E"),
    ("Tamu", "တမူး", 24.2180, 24, 13, "N", 94.3050, 94, 18, "E"),

    # Magway Region
    ("Magway", "မကွေး", 20.1470, 20, 9, "N", 94.9450, 94, 57, "E"),
    ("Pakokku", "ပခုက္ကူ", 21.3340, 21, 20, "N", 95.0830, 95, 5, "E"),
    ("Minbu", "မင်းဘူး", 20.1800, 20, 11, "N", 94.8770, 94, 53, "E"),
    ("Chauk", "ချောက်", 20.8930, 20, 54, "N", 94.8210, 94, 49, "E"),
    ("Thayet", "သရက်", 19.3170, 19, 19, "N", 95.1830, 95, 11, "E"),
    ("Aunglan", "အောင်လံ", 19.3620, 19, 22, "N", 95.2210, 95, 13, "E"),

    # Kachin State
    ("Myitkyina", "မြစ်ကြီးနား", 25.3830, 25, 23, "N", 97.3960, 97, 24, "E"),
    ("Bhamo", "ဗန်းမော်", 24.2670, 24, 16, "N", 97.2330, 97, 14, "E"),
    ("Putao", "ပူတာအို", 27.3320, 27, 20, "N", 97.4240, 97, 25, "E"),
    ("Hpakant", "ဖားကန့်", 25.6170, 25, 37, "N", 96.3170, 96, 19, "E"),

    # Chin State
    ("Hakha", "ဟားခါး", 22.6450, 22, 39, "N", 93.6060, 93, 36, "E"),
    ("Falam", "ဖလမ်း", 22.9130, 22, 55, "N", 93.6800, 93, 41, "E"),
    ("Tedim", "တီးတိန်", 23.3640, 23, 22, "N", 93.6730, 93, 40, "E"),
    ("Mindat", "မင်းတပ်", 21.3710, 21, 22, "N", 93.9780, 93, 59, "E"),

    # Kayah State
    ("Loikaw", "လွိုင်ကော်", 19.6740, 19, 40, "N", 97.2090, 97, 13, "E"),
    ("Demoso", "ဒီးမော့ဆို", 19.5390, 19, 32, "N", 97.1600, 97, 10, "E"),
]

for town in myanmar_towns:
    name_en, name_my, lat_dec, lat_deg, lat_min, lat_dir, lon_dec, lon_deg, lon_min, lon_dir = town
    if not any(c["name"].upper() == name_en.upper() for c in cities):
        cities.append({
            "id": f"city-mm-{name_en.lower()}",
            "name": name_en,
            "altName": "",
            "nameMy": name_my,
            "country": "Myanmar",
            "lat": lat_dec,
            "latDeg": lat_deg,
            "latMin": lat_min,
            "latDir": lat_dir,
            "lon": lon_dec,
            "lonDeg": lon_deg,
            "lonMin": lon_min,
            "lonDir": lon_dir,
            "tzOffset": 6.5,
            "isMyanmar": True,
        })

# Sort cities: Yangon, Mandalay, Naypyidaw, then all Myanmar cities, then world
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

print(f"Successfully updated cities database with {len(cities)} cities (including Kyauktaw and 50+ Myanmar townships)!")
