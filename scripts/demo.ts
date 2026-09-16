import { calculateHoroscope, AstroInput } from "../lib/core";
import { searchCities, getDefaultCity } from "../lib/data";

// Read optional city name from command-line arguments: e.g. `npm run demo -- Kyauktaw`
const cityQuery = process.argv[2] || "Yangon";
const searchResults = searchCities(cityQuery, 1);
let selectedCity = searchResults[0];

if (!selectedCity) {
  selectedCity = getDefaultCity();
  console.warn(
    `\n⚠️  သတိပေးချက်: "${cityQuery}" ကို ရှာမတွေ့ပါသဖြင့် မူလသတ်မှတ်ထားသော မြို့တော် "${selectedCity.name} (${selectedCity.nameMy})" ဖြင့် တွက်ချက်ထားပါသည်။\n`
  );
}

// Birth input using the selected city
const sampleInput: AstroInput = {
  name: "မောင်မောင်",
  gender: "male",
  year: 1995,
  month: 5,
  day: 15,
  hour: 8,
  minute: 30,
  second: 0,
  cityName: `${selectedCity.name} (${selectedCity.nameMy || selectedCity.country})`,
  latitude: selectedCity.lat,
  longitude: selectedCity.lon,
  timezoneOffset: selectedCity.tzOffset,
};

const result = calculateHoroscope(sampleInput);

console.log("===============================================================");
console.log("       မြန်မာ ရိုးရာ သူရိယသိဒ္ဓန္တ ဇာတာတော် (Myanmar Horoscope)");
console.log("===============================================================");
console.log(`ဇာတာရှင်: ${result.input.name} (${result.input.gender === "male" ? "ကျား" : "မ"})`);
console.log(`မွေးသက္ကရာဇ် (CE): ${result.input.year} ခုနှစ်၊ ${result.input.month} လ၊ ${result.input.day} ရက်`);
console.log(`မွေးဖွားချိန်: ${result.input.hour}:${result.input.minute < 10 ? "0" : ""}${result.input.minute} (ဒေသစံတော်ချိန်)`);
console.log(`မွေးဖွားရာဒေသ: ${result.input.cityName}`);
console.log(`ပထဝီဝင် အနေအထား: လတ္တီတွဒ် ${selectedCity.latDeg}° ${selectedCity.latMin}' ${selectedCity.latDir} | လောင်ဂျီတွဒ် ${selectedCity.lonDeg}° ${selectedCity.lonMin}' ${selectedCity.lonDir}`);
console.log(`ဒေသစံတော်ချိန် ကွာခြားမှု (Timezone): UTC ${selectedCity.tzOffset >= 0 ? "+" : ""}${selectedCity.tzOffset}`);
console.log("---------------------------------------------------------------");
console.log(`မြန်မာသက္ကရာဇ်: ${result.myanmarYear} ခုနှစ်`);
console.log(`နေ့နံ: ${result.weekdayNameMy} (${result.dayLordNameMy})`);
console.log(`မဟာဘုတ်: ${result.mahabote}`);
console.log(`တိထီ (လဆန်း/လဆုတ်): ${result.tithiNameMy} (Tithi #${result.tithi})`);
console.log(`ဟရဂိုဏ်း (Ahargana): ${result.ahargana.toLocaleString()} ရက်`);
console.log(`အယနံသ (Ayanamsha): ${result.ayanamshaDms.formatted}`);
console.log("---------------------------------------------------------------");
console.log("ဂြိုဟ်တို့၏ တည်နေရာများ (Planetary Positions):");
console.log("---------------------------------------------------------------");
console.log("ဂြိုဟ်       | ရာသီ      | အံသာ/လိတ္တာ    | နက္ခတ်        | ပါဒ် | နောက်ပြန်");
console.log("------------+-----------+----------------+---------------+------+---------");

// Print Lagna first
const lag = result.lagna;
console.log(
  `${lag.nameMy.padEnd(10)} | ${lag.signNameMy.padEnd(9)} | ${lag.dms.formatted.padEnd(14)} | ${lag.nakshatraNameMy.padEnd(13)} |  ${lag.pada}   |   -`
);

// Print 9 planets
for (const p of result.planets) {
  const retro = p.isRetrograde ? "(ဝ)" : "   ";
  console.log(
    `${p.nameMy.padEnd(10)} | ${p.signNameMy.padEnd(9)} | ${p.dms.formatted.padEnd(14)} | ${p.nakshatraNameMy.padEnd(13)} |  ${p.pada}   |  ${retro}`
  );
}

console.log("---------------------------------------------------------------");
console.log("ဝိံသောတ္တရီ ဒဿာ မွေးဖွားလက်ကျန် (Birth Dasa Balance):");
console.log(
  `စတင်စိုးမိုးသောဂြိုဟ်: ${result.dasaBalance.rulingLordNameMy} (${result.dasaBalance.rulingLordNameEn})`
);
console.log(
  `ဒဿာလက်ကျန်: ${result.dasaBalance.years} နှစ်၊ ${result.dasaBalance.months} လ၊ ${result.dasaBalance.days} ရက်`
);
console.log("---------------------------------------------------------------");
console.log("၁၂၀ နှစ်တာ မဟာဒဿာ အစဉ်အတန်း (120-Year Mahadasha Timeline):");
console.log("---------------------------------------------------------------");
for (const d of result.dasaTimeline) {
  const isCurrent = result.currentDasaLord?.lordId === d.lordId ? "◄ (လက်ရှိရောက်ဆဲ)" : "";
  console.log(
    `[${d.lordNameMy.padEnd(10)}] ${d.startDate} မှ ${d.endDate} ထိ (${d.durationYears} နှစ်) [အသက် ${d.startAge} မှ ${d.endAge} ထိ] ${isCurrent}`
  );
}
console.log("===============================================================");
