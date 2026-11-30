const CLOUD_DB_URL = "https://maktabos-7172b-default-rtdb.firebaseio.com/maktabos_db.json";
const SESSION_KEY = "maktabos_active_uid_v1";

const ICONS = {
  home: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  chat: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  task: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
  test: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  ai: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  rank: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  store: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
  cert: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`,
  news: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  user: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  admin: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  fire: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
  camera: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`
};

function notify(msg, type = "info") {
  const stack = document.getElementById("toastStack");
  if (!stack) return;
  const el = document.createElement("div");
  el.className = "toast" + (type === "success" ? " success" : type === "error" ? " error" : "");
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateY(-8px)";
    el.style.transition = "all 0.22s ease";
    setTimeout(() => el.remove(), 240);
  }, 3000);
}

const CLASSES = ["5-sinf", "6-sinf", "7-sinf", "8-sinf", "9-sinf", "10-sinf", "11-sinf"];
const SUBJECTS = [
  "Matematika", "Fizika", "Kimyo", "Biologiya", "Informatika va IT",
  "Ona tili", "Adabiyot", "Ingliz tili", "Rus tili",
  "O'zbekiston tarixi", "Jahon tarixi", "Geografiya",
  "Huquqshunoslik", "Iqtisodiyot asoslari", "Astronomiya"
];

const SUBJECT_QUESTION_BANK = {
  "Matematika": [
    {"q":"Kvadrat tenglama ax² + bx + c = 0 ning diskriminanti qaysi formula bilan topiladi?","options":["D = b² - 4ac","D = b² + 4ac","D = a² - 4bc","D = 2b - 4ac"],"correct":0,"points":7},
    {"q":"To'g'ri burchakli uchburchakning katetlari 6 sm va 8 sm bo'lsa, gipotenuzani toping.","options":["10 sm","14 sm","12 sm","48 sm"],"correct":0,"points":8},
    {"q":"Logarifm log₂(32) ning qiymati nechaga teng?","options":["5","4","6","16"],"correct":0,"points":7},
    {"q":"Aylana uzunligi L qaysi formula orqali hisoblanadi?","options":["L = 2πR","L = πR²","L = 4πR","L = πR"],"correct":0,"points":6},
    {"q":"7 ning kvadrati nechaga teng?","options":["49","14","21"],"correct":0,"points":5},
    {"q":"80 ning choragi nechaga teng?","options":["20","40","16"],"correct":0,"points":6},
    {"q":"3x + 4 = 19 bo‘lsa, x ni toping.","options":["5","6","4"],"correct":0,"points":7},
    {"q":"Tomonlari 5 va 9 sm bo‘lgan to‘g‘ri to‘rtburchakning perimetri qancha?","options":["28 sm","45 sm","14 sm"],"correct":0,"points":7},
    {"q":"240 ning 15 foizi qancha?","options":["36","24","48"],"correct":0,"points":8},
    {"q":"Ikki sonning yig‘indisi 35, ayirmasi 7. Katta son nechaga teng?","options":["21","18","28"],"correct":0,"points":9},
    {"q":"Narx avval 20% oshib, keyin 20% pasaydi. U dastlabki narxning necha foizi bo‘ldi?","options":["96%","100%","80%"],"correct":0,"points":10},
    {"q":"2/3 va 1/4 yig‘indisini toping.","options":["11/12","3/7","5/12"],"correct":0,"points":8}
  ],
  "Fizika": [
    {"q":"Nyutonning ikkinchi qonuni formulasi qaysi?","options":["F = m · a","F = m / a","E = m · c²","P = m · g · h"],"correct":0,"points":6},
    {"q":"Xalqaro birliklar tizimida (SI) elektr tok kuchining birligi nima?","options":["Amper (A)","Volt (V)","Om (Ω)","Vatt (W)"],"correct":0,"points":5},
    {"q":"Yorug'likning vakuumdagi tarqalish tezligi taxminan nechaga teng?","options":["300 000 km/s","150 000 km/s","340 m/s","3 000 km/s"],"correct":0,"points":6},
    {"q":"Zichlikni topish formulasi qaysi?","options":["ρ = m / V","ρ = m · V","ρ = V / m","ρ = F / S"],"correct":0,"points":6},
    {"q":"Harorat qaysi asbob bilan o‘lchanadi?","options":["Termometr","Ampermetr","Dinamometr"],"correct":0,"points":5},
    {"q":"Bir kilovatt necha vatt?","options":["1000","100","10"],"correct":0,"points":6},
    {"q":"60 metrni 12 sekundda bosib o‘tgan jismning o‘rtacha tezligi qancha?","options":["5 m/s","12 m/s","72 m/s"],"correct":0,"points":7},
    {"q":"Massasi 3 kg jismga 2 m/s² tezlanish beradigan natijaviy kuch qancha?","options":["6 N","1,5 N","5 N"],"correct":0,"points":7},
    {"q":"12 V kuchlanish 4 Ω qarshilikka berilsa, tok kuchi qancha?","options":["3 A","48 A","8 A"],"correct":0,"points":8},
    {"q":"2 A tok 6 Ω qarshilikdan o‘tayotganda ajraladigan quvvat qancha?","options":["24 W","12 W","3 W"],"correct":0,"points":9},
    {"q":"Tinch holatdan 2 m/s² doimiy tezlanish bilan 4 s harakatlangan jism qancha yo‘l bosadi?","options":["16 m","8 m","32 m"],"correct":0,"points":10},
    {"q":"200 g modda 50 sm³ hajm egallaydi. Zichligi qancha?","options":["4 g/sm³","0,25 g/sm³","150 g/sm³"],"correct":0,"points":8}
  ],
  "Kimyo": [
    {"q":"Suvning kimyoviy formulasi qaysi?","options":["H₂O","CO₂","NaCl","H₂SO₄"],"correct":0,"points":5},
    {"q":"Mendeleyev davriy jadvalida Kislorodning tartib raqami necha?","options":["8","6","16","12"],"correct":0,"points":6},
    {"q":"Osh tuzining kimyoviy nomi nima?","options":["Natriy xlorid (NaCl)","Kaliy permanganat","Kalsiy karbonat","Sulfat kislota"],"correct":0,"points":5},
    {"q":"Havoning asosiy qismini (taxminan 78%) qaysi gaz tashkil qiladi?","options":["Azot (N₂)","Kislorod (O₂)","Vodorod (H₂)","Geliy (He)"],"correct":0,"points":6},
    {"q":"Fe qaysi element belgisi?","options":["Temir","Ftor","Fosfor"],"correct":0,"points":5},
    {"q":"CO₂ molekulasida nechta kislorod atomi bor?","options":["2","1","3"],"correct":0,"points":6},
    {"q":"CaCO₃ formula birligida jami nechta atom bor?","options":["5","3","4"],"correct":0,"points":7},
    {"q":"Neytral atomda protonlar soni qaysi zarrachalar soniga teng?","options":["Elektronlar","Neytronlar","Molekulalar"],"correct":0,"points":7},
    {"q":"2H₂ + O₂ → 2H₂O bo‘yicha 4 mol H₂ uchun necha mol O₂ kerak?","options":["2","4","8"],"correct":0,"points":8},
    {"q":"NaCl eritmasida 5 g tuz va 45 g suv bor. Tuzning massa ulushi qancha?","options":["10%","5%","20%"],"correct":0,"points":9},
    {"q":"12 g uglerod 32 g kislorod bilan to‘liq reaksiyaga kirishdi. Necha gramm CO₂ hosil bo‘ldi?","options":["44 g","20 g","32 g"],"correct":0,"points":10},
    {"q":"H=1 va O=16 bo‘lsa, suvning molyar massasi qancha?","options":["18 g/mol","17 g/mol","32 g/mol"],"correct":0,"points":8}
  ],
  "Biologiya": [
    {"q":"O'simliklarda fotosintez jarayoni hujayraning qaysi organoidida kechadi?","options":["Xloroplastlarda","Mitoxondriyada","Ribosomada","Yadroda"],"correct":0,"points":6},
    {"q":"Odam yuragi nechta kameradan iborat?","options":["4 ta","2 ta","3 ta","5 ta"],"correct":0,"points":5},
    {"q":"Irsiy axborotni saqlovchi va nasldan-naslga o'tkazuvchi molekula nima?","options":["DNK","Kraxmal","Glyukoza","Sellyuloza"],"correct":0,"points":6},
    {"q":"Qonning ivishida qaysi qon shaklli elementlari ishtirok etadi?","options":["Trombotsitlar","Eritrotsitlar","Leykotsitlar","Plazma"],"correct":0,"points":7},
    {"q":"O‘simlik tuproqdan suvni asosan qaysi a’zosi orqali oladi?","options":["Ildiz","Gul","Urug‘"],"correct":0,"points":5},
    {"q":"Odam tanasida gaz almashinuvi asosan qaysi a’zoda sodir bo‘ladi?","options":["O‘pka","Jigar","Buyrak"],"correct":0,"points":6},
    {"q":"Qaysi juftlik bir turga mansub organizmlar guruhini va uning yashash hududini ta’riflaydi?","options":["Populyatsiya — bir hududdagi bir tur vakillari","Ekotizim — faqat bir tur","Tur — bitta organizm"],"correct":0,"points":7},
    {"q":"Eritrotsitlar tarkibida kislorodni tashuvchi oqsil nima?","options":["Gemoglobin","Insulin","Keratin"],"correct":0,"points":7},
    {"q":"Barg og‘izchalari yopilganda suv bug‘lanishi odatda qanday o‘zgaradi?","options":["Kamayadi","Ko‘payadi","Doim ikki baravar bo‘ladi"],"correct":0,"points":8},
    {"q":"O‘t → chigirtka → qurbaqa zanjirida chigirtkalar keskin kamaysa, dastlab qurbaqaga qanday ta’sir qiladi?","options":["Ozuqasi kamayadi","Ozuqasi ortadi","Fotosintezi tezlashadi"],"correct":0,"points":9},
    {"q":"Ikki geterozigota Aa × Aa chatishtirilsa, aa genotipining kutilgan ulushi qancha?","options":["25%","50%","75%"],"correct":0,"points":10},
    {"q":"Fotosintez tajribasida yorug‘lik ta’sirini tekshirish uchun nimani o‘zgartirish kerak?","options":["Faqat yorug‘lik sharoitini","Suv va haroratni birga","Faqat o‘simlik turini"],"correct":0,"points":8}
  ],
  "Informatika va IT": [
    {"q":"1 kibibayt (KiB) necha baytga teng?","options":["1024 bayt","1000 bayt","512 bayt","256 bayt"],"correct":0,"points":6},
    {"q":"Veb-sahifalarning tuzilishini yaratish uchun qaysi belgilash tili ishlatiladi?","options":["HTML","Python","SQL","C++"],"correct":0,"points":5},
    {"q":"Ikkilik sanoq tizimida qaysi raqamlar ishlatiladi?","options":["0 va 1","1 va 2","0 dan 9 gacha","0 dan 7 gacha"],"correct":0,"points":5},
    {"q":"Kompyuterning vaqtinchalik tezkor xotirasi nima deb ataladi?","options":["RAM (OZU)","HDD","SSD","CPU"],"correct":0,"points":5},
    {"q":"CSS nimani belgilaydi?","options":["Sahifa ko‘rinishini","Tarmoq manzilini","Protsessor tezligini"],"correct":0,"points":5},
    {"q":"Bir bayt necha bit?","options":["8","4","16"],"correct":0,"points":6},
    {"q":"Ikkilik 101 soni o‘nlikda qancha?","options":["5","3","6"],"correct":0,"points":7},
    {"q":"JavaScriptda 17 % 5 ifodasi nimaga teng?","options":["2","3","5"],"correct":0,"points":7},
    {"q":"[3, 7, 9] massivida indeks 1 dagi qiymat qancha?","options":["7","3","9"],"correct":0,"points":8},
    {"q":"s=0 bo‘lsa, 1 dan 4 gacha barcha butun sonlarni s ga qo‘shgach s qancha bo‘ladi?","options":["10","6","15"],"correct":0,"points":9},
    {"q":"Tashqi sikl 3 marta, har safar ichki sikl 4 marta ishlasa, ichki amal jami necha marta bajariladi?","options":["12","7","16"],"correct":0,"points":10},
    {"q":"CSS gridda 3 ta teng ustun uchun qaysi qiymat mos?","options":["repeat(3, 1fr)","repeat(1, 3px)","auto 3px"],"correct":0,"points":8}
  ],
  "Ona tili": [
    {"q":"O'zbek tilida nechta unli tovush bor?","options":["6 ta","5 ta","8 ta","10 ta"],"correct":0,"points":5},
    {"q":"Kim? Nima? Qayer? so'roqlariga javob bo'luvchi so'z turkumi qaysi?","options":["Ot","Sifat","Fe'l","Ravish"],"correct":0,"points":6},
    {"q":"Gapning bosh bo'laklari qaysilar?","options":["Ega va kesim","Aniqlovchi va to'ldiruvchi","Hol va undalma","Sifat va son"],"correct":0,"points":6},
    {"q":"Ma'nodosh so'zlar tilshunoslikda nima deb ataladi?","options":["Sinonimlar","Antonimlar","Omonimlar","Paronimlar"],"correct":0,"points":6},
    {"q":"«Uzun» so‘zining zid ma’nolisi qaysi?","options":["Qisqa","Baland","Yirik"],"correct":0,"points":5},
    {"q":"«Bolalar» so‘zidagi -lar nimani bildiradi?","options":["Ko‘plikni","Egalikni","Kelishikni"],"correct":0,"points":6},
    {"q":"«Men kitobni o‘qidim» gapida tushum kelishigidagi so‘z qaysi?","options":["Kitobni","Men","O‘qidim"],"correct":0,"points":7},
    {"q":"«U sekin yurdi» gapida «sekin» qaysi so‘roqqa javob bo‘ladi?","options":["Qanday tarzda?","Qayerga?","Qachon?"],"correct":0,"points":7},
    {"q":"«Bog‘imizda» so‘zidagi -imiz qanday qo‘shimcha?","options":["Egalik","Ko‘plik","Kelishik"],"correct":0,"points":8},
    {"q":"«Bahor keldi va gullar ochildi» gapida nechta grammatik asos bor?","options":["2","1","3"],"correct":0,"points":9},
    {"q":"«Bolalarimizdan» so‘zidagi qo‘shimchalar qaysi tartibda?","options":["Ko‘plik, egalik, kelishik","Egalik, ko‘plik, kelishik","Kelishik, egalik, ko‘plik"],"correct":0,"points":10},
    {"q":"«Yoz» so‘zi faslni ham, yozish buyrug‘ini ham bildiradi. Bu qanday hodisa?","options":["Shakldoshlik","Zid ma’nolilik","Ma’nodoshlik"],"correct":0,"points":8}
  ],
  "Adabiyot": [
    {"q":"'Xamsa' asarining muallifi kim?","options":["Alisher Navoiy","Zahiriddin Muhammad Bobur","Abdulla Qodiriy","Cho'lpon"],"correct":0,"points":6},
    {"q":"'O'tkan kunlar' romani kimning qalamiga mansub?","options":["Abdulla Qodiriy","Oybek","G'afur G'ulom","O'tkir Hoshimov"],"correct":0,"points":5},
    {"q":"'Boburnoma' asari qaysi janrda yozilgan?","options":["Memuar (esdalik) nasr","Doston","Drama","Masal"],"correct":0,"points":7},
    {"q":"'Shum bola' qissasining muallifi kim?","options":["G'afur G'ulom","Xudoyberdi To'xtaboyev","Said Ahmad","Erkin Vohidov"],"correct":0,"points":6},
    {"q":"Ikki misradan tashkil topgan she’riy birlik nima?","options":["Bayt","Bob","Parda"],"correct":0,"points":5},
    {"q":"Dramada qahramonlarning o‘zaro suhbati nima deyiladi?","options":["Dialog","Portret","Manzara"],"correct":0,"points":6},
    {"q":"«Yuzi oydek» birikmasida qaysi vosita qo‘llangan?","options":["O‘xshatish","Mubolag‘a","Tazod"],"correct":0,"points":7},
    {"q":"Masalning yakunida odatda nima ifodalanadi?","options":["Ibratli xulosa","Muallif manzili","Asar mundarijasi"],"correct":0,"points":7},
    {"q":"«Shamol daraxtga sir aytdi» satrida qanday tasvir vositasi bor?","options":["Jonlantirish","Tazod","Sanash"],"correct":0,"points":8},
    {"q":"«Kulgan yuzim, yig‘lagan dilim» satrida asosiy badiiy usul qaysi?","options":["Tazod","Tashbeh","Takror"],"correct":0,"points":9},
    {"q":"Hikoyachi voqeani «men» tilidan aytsa va faqat o‘zi ko‘rganini bilsa, bu qaysi bayon usuli?","options":["Cheklangan birinchi shaxs bayoni","Hamma narsani biluvchi hikoyachi","Dramatik dialog"],"correct":0,"points":10},
    {"q":"Asarda voqealar eng keskin tus olgan nuqta qanday ataladi?","options":["Kulminatsiya","Ekspozitsiya","Epilog"],"correct":0,"points":8}
  ],
  "Ingliz tili": [
    {"q":"'Book' so'zining ko'plik shakli qaysi?","options":["Books","Bookes","Bookies","Book"],"correct":0,"points":5},
    {"q":"'She ___ a student' gapida nuqtalar o'rniga to'g'ri fe'lni qo'ying.","options":["is","are","am","be"],"correct":0,"points":6},
    {"q":"'Apple' so'zining o'zbekcha tarjimasi nima?","options":["Olma","Nok","Uzum","Anor"],"correct":0,"points":5},
    {"q":"'Yesterday' so'zi qaysi zamonga ishora qiladi?","options":["Past Simple (O'tgan zamon)","Future Simple","Present Continuous","Present Perfect"],"correct":0,"points":6},
    {"q":"«Child» so‘zining ko‘pligini tanlang.","options":["Children","Childs","Childes"],"correct":0,"points":5},
    {"q":"«He ___ football every Sunday.»","options":["plays","play","playing"],"correct":0,"points":6},
    {"q":"«We ___ to school yesterday.»","options":["went","go","going"],"correct":0,"points":7},
    {"q":"«My bag is ___ than yours.»","options":["heavier","heaviest","heavy"],"correct":0,"points":7},
    {"q":"«She has lived here ___ 2020.»","options":["since","for","during"],"correct":0,"points":8},
    {"q":"«If it rains tomorrow, we ___ at home.»","options":["will stay","stayed","would have stayed"],"correct":0,"points":9},
    {"q":"«By the time I arrived, the train ___.» Avvalroq tugagan harakatni belgilang.","options":["had left","will leave","is leaving"],"correct":0,"points":10},
    {"q":"«They built this house in 1990» gapining mos majhul nisbat shakli qaysi?","options":["This house was built in 1990.","This house builds in 1990.","They were built in 1990."],"correct":0,"points":8}
  ],
  "Rus tili": [
    {"q":"'Школа' so'zining o'zbekcha tarjimasi nima?","options":["Maktab","Kitob","O'quvchi","Sinf"],"correct":0,"points":5},
    {"q":"'Учитель' so'zi qaysi rodga (jinsga) tegishli?","options":["Мужской род","Женский род","Средний род","Множественное число"],"correct":0,"points":6},
    {"q":"'Доброе утро' iborasining ma'nosi nima?","options":["Xayrli tong","Xayrli kech","Xayr","Rahmat"],"correct":0,"points":5},
    {"q":"Rus alifbosida nechta harf mavjud?","options":["33 ta","26 ta","29 ta","31 ta"],"correct":0,"points":6},
    {"q":"«Книга» so‘zining ko‘plik shakli qaysi?","options":["Книги","Книгу","Книгой"],"correct":0,"points":5},
    {"q":"«Я ___ в школе».","options":["учусь","учится","учишься"],"correct":0,"points":6},
    {"q":"«Вчера она ___ письмо».","options":["написала","напишет","пишу"],"correct":0,"points":7},
    {"q":"«Я иду к ___».","options":["другу","друга","другом"],"correct":0,"points":7},
    {"q":"«Мы говорим о ___».","options":["школе","школу","школой"],"correct":0,"points":8},
    {"q":"«Он гордится своим ___».","options":["братом","брата","брату"],"correct":0,"points":9},
    {"q":"«Если бы у меня было время, я ___ в музей».","options":["пошёл бы","пойду","иду"],"correct":0,"points":10},
    {"q":"«У меня нет ___».","options":["тетради","тетрадь","тетрадью"],"correct":0,"points":8}
  ],
  "O'zbekiston tarixi": [
    {"q":"O'zbekiston Respublikasining Davlat mustaqilligi qachon e'lon qilingan?","options":["1991-yil 31-avgust","1992-yil 8-dekabr","1991-yil 18-noyabr","1990-yil 20-iyun"],"correct":0,"points":6},
    {"q":"Amir Temur qaysi yili Samarqand taxtiga o'tirgan?","options":["1370-yil","1336-yil","1405-yil","1380-yil"],"correct":0,"points":7},
    {"q":"Mirzo Ulug'bek Samarqandda rasadxonani qaysi asrda qurdirgan?","options":["XV asrda","XIV asrda","XVI asrda","XIII asrda"],"correct":0,"points":7},
    {"q":"O'zbekiston Respublikasi Konstitutsiyasi qachon qabul qilingan?","options":["1992-yil 8-dekabr","1991-yil 1-sentabr","1993-yil 2-mart","1994-yil 1-iyul"],"correct":0,"points":6},
    {"q":"«Boburnoma»ni kim yozgan?","options":["Bobur","Ulug‘bek","Beruniy"],"correct":0,"points":5},
    {"q":"Rasadxona qaysi fan rivojiga xizmat qilgan?","options":["Astronomiya","Tilshunoslik","Musiqa"],"correct":0,"points":6},
    {"q":"1405-yil qaysi asrga kiradi?","options":["XV","XIV","XVI"],"correct":0,"points":7},
    {"q":"Arxeolog sopol idish topdi. Bu qanday manba?","options":["Moddiy","Og‘zaki","Audio"],"correct":0,"points":7},
    {"q":"1370-yil bilan 1405-yil orasida necha yil bor?","options":["35","45","25"],"correct":0,"points":8},
    {"q":"Karvon yo‘lida shaharlarning o‘sishiga nima yordam bergan?","options":["Savdo va xizmatlarga talab","Bozorlarning yopilishi","Yo‘llarning uzilishi"],"correct":0,"points":8},
    {"q":"Qadimiy tanga orqali qaysi ma’lumotni bevosita o‘rganish mumkin?","options":["Undagi hukmdor nomi va belgilarni","Shaharning aniq aholi sonini","Hosilning aniq miqdorini"],"correct":0,"points":9},
    {"q":"Bir voqea haqida ikki solnomada turli sana berilgan. Eng asosli yo‘l qaysi?","options":["Manbalar yaratilgan vaqt va boshqa dalillarni solishtirish","Faqat uzunroq matnni tanlash","Sanalar o‘rtachasini olish"],"correct":0,"points":10}
  ],
  "Jahon tarixi": [
    {"q":"Qadimgi Misr ehromlari (piramidalari) qaysi daryo vodiysida joylashgan?","options":["Nil daryosi","Dajla daryosi","Hind daryosi","Amazonka"],"correct":0,"points":5},
    {"q":"Ikkinchi Jahon urushi nechanchi yilda yakunlangan?","options":["1945-yilda","1941-yilda","1939-yilda","1918-yilda"],"correct":0,"points":6},
    {"q":"Xristofor Kolumb Amerika qit'asiga qaysi yili yetib borgan?","options":["1492-yilda","1498-yilda","1519-yilda","1453-yilda"],"correct":0,"points":7},
    {"q":"Birlashgan Millatlar Tashkiloti (BMT) qachon tashkil etilgan?","options":["1945-yil 24-oktabr","1919-yil","1950-yil","1939-yil"],"correct":0,"points":7},
    {"q":"Olimpiya o‘yinlari qadimda qayerda paydo bo‘lgan?","options":["Yunonistonda","Misrda","Xitoyda"],"correct":0,"points":5},
    {"q":"Qadimgi Rimda lotin yozuvidagi X nimani bildirgan?","options":["10","5","50"],"correct":0,"points":6},
    {"q":"1789-yil qaysi asrga to‘g‘ri keladi?","options":["XVIII","XVII","XIX"],"correct":0,"points":7},
    {"q":"Yozuv paydo bo‘lishidan oldingi hayotni qaysi dalil orqali o‘rganish mumkin?","options":["Mehnat qurollari","Gazeta maqolasi","Bosma kitob"],"correct":0,"points":7},
    {"q":"Miloddan avvalgi 300-yil va 200-yildan qaysi biri avval kelgan?","options":["300-yil","200-yil","Ikkalasi bir vaqtda"],"correct":0,"points":8},
    {"q":"Bosmaxonaning rivojlanishi bilim tarqalishiga qanday yordam berdi?","options":["Kitob nusxalarini ko‘paytirdi","O‘qishni chekladi","Yozuvni bekor qildi"],"correct":0,"points":8},
    {"q":"1918-yildan 1945-yilgacha qancha vaqt o‘tdi?","options":["27 yil","37 yil","17 yil"],"correct":0,"points":9},
    {"q":"Urush davridagi kundalik va keyin yozilgan darslikni solishtirganda qaysi xulosa asosli?","options":["Kundalik bevosita guvohlik berishi mumkin, uni boshqa manbalar bilan tekshirish kerak","Eski manba doim xatosiz","Darslik doim birlamchi manba"],"correct":0,"points":10}
  ],
  "Geografiya": [
    {"q":"Yer yuzidagi eng katta okean qaysi?","options":["Tinch okeani","Atlantika okeani","Hind okeani","Shimoliy Muz okeani"],"correct":0,"points":5},
    {"q":"Dunyodagi eng baland tog' cho'qqisi qaysi?","options":["Everest (Jomolungma)","Hazrati Sulton","Elbrus","Kilimanjaro"],"correct":0,"points":5},
    {"q":"O'zbekiston nechta davlat bilan chegaradosh?","options":["5 ta","4 ta","6 ta","3 ta"],"correct":0,"points":7},
    {"q":"Yer sharida nechta materik mavjud?","options":["6 ta","5 ta","7 ta","4 ta"],"correct":0,"points":6},
    {"q":"Ekvator Yerni qaysi yarimsharlarga ajratadi?","options":["Shimoliy va janubiy","Sharqiy va g‘arbiy","Yozgi va qishki"],"correct":0,"points":5},
    {"q":"Kompasning N belgisi nimani anglatadi?","options":["Shimol","Janub","G‘arb"],"correct":0,"points":6},
    {"q":"Xaritada 1 sm 5 km ga teng. 3 sm necha km?","options":["15","8","1,5"],"correct":0,"points":7},
    {"q":"Daryoning dengizga quyiladigan joyi nima deyiladi?","options":["Mansab","Manba","Dovon"],"correct":0,"points":7},
    {"q":"1:100 000 masshtabda 1 sm joyda qancha masofani bildiradi?","options":["1 km","10 km","100 km"],"correct":0,"points":8},
    {"q":"Balandlik chiziqlari bir-biriga juda yaqin bo‘lsa, yonbag‘ir qanday?","options":["Tik","Tekis","Botiqsiz"],"correct":0,"points":8},
    {"q":"Hududda 120 000 kishi 300 km² da yashaydi. Zichlik qancha?","options":["400 kishi/km²","40 kishi/km²","360 kishi/km²"],"correct":0,"points":9},
    {"q":"1:200 000 masshtabda borish yo‘li 4 sm, qaytish yo‘li 5 sm. Umumiy masofa qancha?","options":["18 km","9 km","90 km"],"correct":0,"points":10}
  ],
  "Huquqshunoslik": [
    {"q":"O'zbekiston Respublikasida oliy yuridik kuchga ega asosiy qonun nima?","options":["Konstitutsiya","Mehnat kodeksi","Soliq kodeksi","Fuqarolik kodeksi"],"correct":0,"points":5},
    {"q":"O'zbekiston fuqarolari necha yoshdan saylash huquqiga ega bo'ladilar?","options":["18 yoshdan","16 yoshdan","21 yoshdan","25 yoshdan"],"correct":0,"points":6},
    {"q":"Bola huquqlari to'g'risidagi Konvensiyaga ko'ra necha yoshgacha bo'lgan shaxs bola hisoblanadi?","options":["18 yoshgacha","14 yoshgacha","16 yoshgacha","12 yoshgacha"],"correct":0,"points":6},
    {"q":"Huquqiy qoida nima uchun xizmat qiladi?","options":["Jamiyatdagi munosabatlarni tartibga solish uchun","Ob-havoni belgilash uchun","Masofani o‘lchash uchun"],"correct":0,"points":5},
    {"q":"Sudda ko‘rgan voqeasi haqida ma’lumot beruvchi shaxs kim?","options":["Guvoh","Tarjimon","Kotib"],"correct":0,"points":6},
    {"q":"Qaysi biri majburiyatga misol?","options":["Kelishilgan ishni bajarish","Kutubxonadan kitob tanlash","Sayr joyini tanlash"],"correct":0,"points":7},
    {"q":"Shartnomada «muddat» nimani bildiradi?","options":["Bajarish uchun belgilangan vaqtni","Tomonning ismini","Mahsulot rangini"],"correct":0,"points":7},
    {"q":"Sinf qoidasida «kitobni 7 kunda qaytaring» deyilgan. Bu qaysi talab?","options":["Muddatga rioya qilish","Narx belgilash","Muallifni tanlash"],"correct":0,"points":8},
    {"q":"Dalil bilan taxmin o‘rtasidagi farq qaysi javobda to‘g‘ri?","options":["Dalil tekshiriladigan ma’lumotga asoslanadi","Taxmin har doim dalildan kuchli","Ikkalasi aynan bir xil"],"correct":0,"points":8},
    {"q":"Shartnomada «5 dona daftar» yozilgan. Qaysi holat miqdor shartiga mos?","options":["5 dona topshirildi","3 dona topshirildi","1 dona topshirildi"],"correct":0,"points":9},
    {"q":"Ikki tomon kelishuv matnini turlicha izohladi. Muhokamani nimadan boshlash asosli?","options":["Matnning tegishli bandini va tomonlarning dalillarini solishtirishdan","Faqat baland gapirgan tomonni tinglashdan","Matnni o‘qimasdan xulosa qilishdan"],"correct":0,"points":10}
  ],
  "Iqtisodiyot asoslari": [
    {"q":"Bozorda tovar va xizmatlarga bo'lgan ehtiyoj va xarid qobiliyati nima deyiladi?","options":["Talab","Taklif","Inflyatsiya","Soliq"],"correct":0,"points":6},
    {"q":"O'zbekiston Respublikasining milliy valyutasi nima?","options":["So'm","Tenge","Rubl","Manat"],"correct":0,"points":5},
    {"q":"Daromadlarning xarajatlardan ortiq qismi nima deb ataladi?","options":["Foyda","Zarar","Kredit","Qarz"],"correct":0,"points":6},
    {"q":"Mahsulotni yaratadigan tomon kim?","options":["Ishlab chiqaruvchi","Iste’molchi","Sayyoh"],"correct":0,"points":5},
    {"q":"Jamg‘arma nima?","options":["Kelajak uchun ajratilgan mablag‘","Faqat qarz","Faqat soliq"],"correct":0,"points":6},
    {"q":"Daromad 80 ming, xarajat 65 ming so‘m. Qancha ortadi?","options":["15 ming","25 ming","145 ming"],"correct":0,"points":7},
    {"q":"10 dona daftar 40 ming so‘m bo‘lsa, bittasi qancha?","options":["4 ming","5 ming","400 so‘m"],"correct":0,"points":7},
    {"q":"100 ming so‘mlik mahsulotga 15% chegirma berildi. Narx qancha bo‘ldi?","options":["85 ming","95 ming","75 ming"],"correct":0,"points":8},
    {"q":"Taklif bir xil qolganda talab ortsa, boshqa sharoitlar teng bo‘lganda narxga qanday bosim bo‘ladi?","options":["Ko‘tarilish tomonga","Tushish tomonga","Albatta nolga"],"correct":0,"points":8},
    {"q":"Tushum 240 ming, jami xarajat 180 ming so‘m. Foyda tushumning qancha qismi?","options":["25%","33%","60%"],"correct":0,"points":9},
    {"q":"Doimiy xarajat 60 ming so‘m. Bir mahsulot narxi 10 ming, o‘zgaruvchan xarajati 4 ming. Xarajatlarni qoplash uchun nechtasi sotilishi kerak?","options":["10","6","15"],"correct":0,"points":10}
  ],
  "Astronomiya": [
    {"q":"Quyosh sistemasidagi eng katta sayyora qaysi?","options":["Yupiter","Saturn","Yer","Mars"],"correct":0,"points":5},
    {"q":"Yerning tabiiy yo'ldoshi nima?","options":["Oy","Fobos","Titan","Venera"],"correct":0,"points":5},
    {"q":"Quyoshga eng yaqin joylashgan sayyora qaysi?","options":["Merkuriy","Venera","Mars","Uran"],"correct":0,"points":6},
    {"q":"Quyosh qanday osmon jismi?","options":["Yulduz","Sayyora","Yo‘ldosh"],"correct":0,"points":5},
    {"q":"Yer o‘z o‘qi atrofida aylanishi nimaga sabab bo‘ladi?","options":["Kun va tun almashishiga","Oy tutilishining har kuni bo‘lishiga","Yil davomiyligiga"],"correct":0,"points":6},
    {"q":"Yer Quyosh atrofida taxminan qancha vaqtda aylanadi?","options":["Bir yilda","Bir sutkada","Bir haftada"],"correct":0,"points":7},
    {"q":"Yorug‘lik yili nimaning birligi?","options":["Masofa","Vaqt","Massa"],"correct":0,"points":7},
    {"q":"Quyosh tutilganda qaysi jism Yer bilan Quyosh orasida turadi?","options":["Oy","Mars","Venera"],"correct":0,"points":8},
    {"q":"Oy tutilishi paytida Oy qaysi jism soyasiga kiradi?","options":["Yer","Quyosh","Merkuriy"],"correct":0,"points":8},
    {"q":"Yulduz 4 yorug‘lik yili uzoqlikda. Uning hozir ko‘ringan nuri qachon chiqqan?","options":["Taxminan 4 yil avval","Hozirgina","4 kun avval"],"correct":0,"points":9},
    {"q":"Yorug‘lik tezligi 300 000 km/s bo‘lsa, 900 000 km ga borib qaytgan signalning jami yo‘l vaqti qancha?","options":["6 s","3 s","9 s"],"correct":0,"points":10}
  ]
};

const STORE_CATALOG = [
  { id: "cert_gold_honor", type: "certificate", name: "Oltin Faxriy Yorliq", price: 1200, tier: "Oltin Daraja", desc: "Maktab miqyosidagi eng yuqori natija uchun muhr uchun joy ajratilgan PDF sertifikat" },
  { id: "cert_olympiad_master", type: "certificate", name: "Fan Olimpiadasi G'olibi Diplomi", price: 1200, tier: "Maxsus Diplom", desc: "Aniq va tabiiy fanlardan yuqori natija ko'rsatgan o'quvchi uchun rasmiy PDF diplom" },
  { id: "cert_director_award", type: "certificate", name: "Maktab Direktori Tashakkurnomasi", price: 1200, tier: "Oliy Maqom", desc: "Maktab hayotidagi faollik uchun imzo uchun joy ajratilgan PDF hujjat" },
  { id: "cert_grand_scholar", type: "certificate", name: "Yilning Eng Yaxshi Bilimdoni", price: 1200, tier: "Grand Sertifikat", desc: "1200+ ball to'plagan mutlaq yetakchi o'quvchi uchun maxsus PDF sertifikat" },

  { id: "fr_gif_emerald", type: "frame", gifKey: "gif_emerald", name: "Zumrad", price: 200, desc: "To‘q yashil va kumush hoshiyalar." },
  { id: "fr_gif_lightning", type: "frame", gifKey: "gif_lightning", name: "Safir", price: 320, desc: "Ko‘k emal va nafis ichki chiziq." },
  { id: "fr_gif_crown", type: "frame", gifKey: "gif_crown", name: "Zarhal", price: 450, desc: "Ikki qator zarhal hoshiya." },
  { id: "fr_gif_fire", type: "frame", gifKey: "gif_fire", name: "Bronza", price: 600, desc: "Mis va bronza rangli hoshiya." },
  { id: "fr_gif_galaxy", type: "frame", gifKey: "gif_galaxy", name: "Ametist", price: 750, desc: "Binafsha emal, och kumush qirra." },
  { id: "fr_gif_diamond", type: "frame", gifKey: "gif_diamond", name: "Platina", price: 1000, desc: "Grafit va platina rangli qo‘sh hoshiya." },

  { id: "ti_1", type: "title", name: "Yosh Tadqiqotchi", price: 120, desc: "Ismingiz yonida ko'rinadigan maxsus unvon" },
  { id: "ti_2", type: "title", name: "Aniq Fanlar Ustasi", price: 220, desc: "Matematika va fizika bilimdonlari unvoni" },
  { id: "ti_3", type: "title", name: "Sinf Sardori", price: 320, desc: "Guruh va sinf yetakchisi maqomi" },
  { id: "ti_4", type: "title", name: "Maktab Faxri", price: 500, desc: "Maktab reytingi yulduzi unvoni" },
  { id: "ti_5", type: "title", name: "IlmNuri Afsonasi", price: 900, desc: "Eng kamyob oliy darajadagi unvon" }
];

const AI_TOPICS = [
 {title:"IlmNuri nima?",matches:/ilmnuri|platforma|sayt haqida/,answer:"IlmNuri — o‘quvchilar, ustozlar va maktab ma’muriyati uchun raqamli ta’lim platformasi. Unda vazifalar, testlar, chatlar, e’lonlar, reyting va mukofotlar mavjud."},
 {title:"Ball yig‘ish",matches:/ball|ochko|missiya/,answer:"Fan testlari, vazifalar va kunlik missiyalar orqali ball to‘plang. Joriy balans profilingizda ko‘rinadi."},
 {title:"Reyting",matches:/reyting|top reyting/,answer:"Top reyting bo‘limida haftalik va umumiy natijalarni kuzating."},
 {title:"Sertifikat",matches:/sertifikat|diplom/,answer:"1200 ball yig‘ib mukofotlar bo‘limida sertifikat olish imkoniyati mavjud."},
 {title:"Vazifalar",matches:/vazifa|topshiriq/,answer:"Vazifalar bo‘limida ustoz topshiriqlari va muddatlar ko‘rinadi. Vazifani ochib javobingizni yuboring."},
 {title:"Testlar",matches:/test/,answer:"Testlar bo‘limida sinf va fan bo‘yicha test tanlang. Ballar test yakunida hisoblanadi."},
 {title:"Chat va guruhlar",matches:/chat|guruh|kanal/,answer:"Chatlar bo‘limida sizga tegishli suhbatlar mavjud. Yangi suhbat uchun + tugmasini bosing."},
 {title:"Profil sozlamalari",matches:/profil|avatar|login|parol|sozlama/,answer:"Profil bo‘limida ma’lumotlar, avatar va sozlamalarni boshqaring. Parolingizni hech kimga bermang."},
 {title:"E’lonlar",matches:/elon|bildirishnoma/,answer:"Maktab e’lonlari bo‘limida rasmiy xabarlar joylanadi. Telefon bildirishnomalarini shu bo‘lim orqali yoqing."},
 {title:"Ilovani o‘rnatish",matches:/ornat|pwa|yangilanish/,answer:"Profil orqali Ilovani o‘rnatish tugmasidan foydalaning. Yangi versiyalar avtomatik tekshiriladi."},
 {title:"Mukofotlar",matches:/mukofot|ramka|unvon/,answer:"Mukofotlar bo‘limida ballga ramka va unvon oling, profil orqali faollashtiring."}
];
function questionPoints(question) {
  return Number.isInteger(question.points) && question.points >= 5 && question.points <= 10 ? question.points : 10;
}

function testPoints(questions) {
  return questions.reduce((total, question) => total + questionPoints(question), 0);
}

function buildInitialTests() {
  const bank = [];
  CLASSES.forEach((grade, gradeIndex) => {
    SUBJECTS.forEach(subject => {
      const pool = SUBJECT_QUESTION_BANK[subject];
      // The original three positions are retained for saved mistake indices.
      const originalSize = ["Huquqshunoslik","Iqtisodiyot asoslari","Astronomiya"].includes(subject) ? 3 : 4;
      for (let topic = 1; topic <= 10; topic++) {
        const chosen = [0,1,2].map(offset => (topic + offset) % originalSize);
        for (let offset = 0; chosen.length < 10; offset++) {
          const index = (gradeIndex + topic * 3 + offset) % pool.length;
          if (!chosen.includes(index)) chosen.push(index);
        }
        const questions = chosen.map((index, position) => {
          const item = pool[index];
          const shift = (gradeIndex + topic + index + position) % item.options.length;
          const options = item.options.slice(shift).concat(item.options.slice(0,shift));
          return {...item, options, correct:(item.correct - shift + options.length) % options.length};
        });
        bank.push({id:"sys_t_" + (bank.length+1),subject,grade,title:`${subject} — ${topic}-mavzu nazorat testi`,authorName:null,maxPoints:testPoints(questions),questions});
      }
    });
  });
  return bank;
}

const DEFAULT_DB = {
  users: [],
  rooms: [
    {
      id: "r_general", name: "IlmNuri Rasmiy Kanali", type: "channel",
      desc: "Barcha o'quvchi va ustozlar uchun umumiy axborot kanali",
      creator: "Administrator", members: ["u_admin"],
      pinned: "IlmNuri platformasiga xush kelibsiz! Kunlik missiyalar va testlar orqali ball yig'ing."
    }
  ],
  messages: {
    "r_general": [
      {
        id: "m_1", senderId: "u_admin", senderName: "Bosh Administrator",
        text: "IlmNuri tizimi ishga tushirildi. Barcha o'quvchilarga omad tilaymiz!",
        time: "09:00", reactions: { "Ajoyib": 1, "Foydali": 0 }, reactedBy: { "Ajoyib": ["u_admin"], "Foydali": [] }, replyTo: null
      }
    ]
  },
  tasks: [],
  announcements: [
    {
      id: "ann_1",
      title: "IlmNuri Raqamli Ekotizimi Ishga Tushdi",
      body: "O'quvchilar kunlik missiyalar, fan testlari (har bir savolga 5–10 ball) va vazifalarni bajarib ball to'plashlari, 1200 ball yig'ib rasmiy PDF sertifikatlar hamda ramkalarni qo'lga kiritishlari mumkin.",
      author: "Ma'muriyat", date: "2026-11-25", views: ["u_admin"]
    }
  ],
  certificates: [],
  customTests: []
};

let STATIC_TESTS = buildInitialTests();
const cloneData = v => v === undefined ? undefined : JSON.parse(JSON.stringify(v));
function readCachedDB(){try{return JSON.parse(localStorage.getItem("maktabos_db_v4"));}catch{return null;}}
let DB = normalizeDB(readCachedDB() || cloneData(DEFAULT_DB));

// Only explicit account creations may add a user missing from the server.
const pendingUserIds = new Set(DB.pendingUserIds || []);
delete DB.pendingUserIds;
const restoredChanges=Array.isArray(DB.pendingChanges)?DB.pendingChanges.filter(x=>x&&x.before&&x.after):[];
delete DB.pendingChanges;
let syncBaseline=cloneData(DB);
if(!restoredChanges.length)syncBaseline.users=syncBaseline.users.filter(u=>!pendingUserIds.has(u.id));
let pendingChanges=restoredChanges;
let lastSyncError = 0;
let syncQueue = Promise.resolve();
let syncJobs = 0;
let currentUser = null;
let currentView = "dashboard";
let navigationVersion = 0;
let chatThreadOpen = false;
let activeRoomId = "r_general";
let replyTarget = null;
let rankingTab = "weekly";
let adminTab = "users";
let adminSearch = "";
let adminRoleFilter = "all";
let adminStatusFilter="all",adminSort="name",adminPage=1;
let lastCloudSync=0,cloudConnected=false;
let cloudIssue="",cloudFailures=0,nextCloudRetry=0;

function calculateSpentPoints(user) {
  if (typeof user.spentPoints === "number" && user.spentPoints > 0) return user.spentPoints;
  let sum = 0;
  (user.owned || []).forEach(id => {
    const it = STORE_CATALOG.find(x => x.id === id);
    if (it) sum += it.price;
  });
  return sum;
}

function getTotalEarnedPoints(user) {
  return (user.points || 0) + calculateSpentPoints(user);
}

function normalizeDB(data) {
  if (!data || typeof data !== "object") data = JSON.parse(JSON.stringify(DEFAULT_DB));
  const records = Object.values(data.users || {}).filter(u => u && typeof u.id === "string");
  const deleted = new Set(Array.isArray(data.deletedUserIds) ? data.deletedUserIds : []);
  for (const u of records) if (u.deleted === true) deleted.add(u.id);
  data.deletedUserIds = [...deleted];
  data.users = records.filter(u => !deleted.has(u.id));
  const asList = value => Object.values(value || {}).filter(x => x != null);
  data.rooms = asList(data.rooms);
  if (!data.rooms.length) data.rooms = cloneData(DEFAULT_DB.rooms);
  if (!data.messages || typeof data.messages !== "object") data.messages = JSON.parse(JSON.stringify(DEFAULT_DB.messages));
  for (const id of Object.keys(data.messages)) data.messages[id] = asList(data.messages[id]);
  if (!data.messages.r_general) data.messages.r_general = [];
  data.tasks = asList(data.tasks);
  for (const t of data.tasks) t.submissions = asList(t.submissions);
  data.announcements = asList(data.announcements);
  for (const a of data.announcements) a.views = asList(a.views);
  data.certificates = asList(data.certificates);
  data.customTests = asList(data.customTests);

  for (const room of data.rooms) {
    room.members = Object.values(room.members || {}).filter(id => !deleted.has(id));
  }

  // Update only original, system-authored labels in previously saved records.
  const general = data.rooms.find(room => room.id === "r_general");
  const defaults = DEFAULT_DB.rooms[0];
  for (const field of ["name", "pinned"]) {
    if (general && general[field] === defaults[field].replace("IlmNuri", "MaktabOS")) general[field] = defaults[field];
  }
  const announcement = data.announcements.find(item => item.id === "ann_1");
  const launchTitle = DEFAULT_DB.announcements[0].title;
  if (announcement?.body === DEFAULT_DB.announcements[0].body.replace("5–10 ball","10 ball")) announcement.body = DEFAULT_DB.announcements[0].body;
  if (announcement?.title === launchTitle.replace("IlmNuri", "MaktabOS")) announcement.title = launchTitle;
  for (const message of Object.values(data.messages.r_general)) {
    if (message?.senderId !== "u_admin") continue;
    if (message.senderName === "MaktabOS Tizimi") message.senderName = "IlmNuri Tizimi";
    const welcome = DEFAULT_DB.messages.r_general[0].text;
    if (message.id === "m_1" && message.text === welcome.replace("IlmNuri", "MaktabOS")) message.text = welcome;
  }

  data.users.forEach(u => {
    if (u.activeTitle === "MaktabOS Afsonasi") u.activeTitle = "IlmNuri Afsonasi";
    if (!Array.isArray(u.owned)) u.owned = [];
    if (!Array.isArray(u.solvedTests)) u.solvedTests = [];
    if (!Array.isArray(u.claimedMissions)) u.claimedMissions = [];
    if (typeof u.points !== "number") u.points = 0;
    if (typeof u.weeklyPoints !== "number") u.weeklyPoints = 0;
    if (typeof u.spentPoints !== "number") u.spentPoints = calculateSpentPoints(u);
    if (u.activeFrame && !u.activeFrame.startsWith("gif_")) u.activeFrame = "";
  });
  return data;
}

// Three-way reconciliation: only locally changed fields are written.
const sameData = (a,b) => JSON.stringify(a) === JSON.stringify(b);
function mergeLocalEdits(base,local,remote,field=""){
  if(sameData(base,local)) return cloneData(remote);
  if(local===undefined) return undefined;
  if(Array.isArray(local)&&(Array.isArray(base)||base===undefined)){
    const before=base||[], latest=Array.isArray(remote)?remote:[];
    const all=[...before,...local,...latest];
    const key=["id","studentId"].find(k=>all.length&&all.every(x=>x&&typeof x==="object"&&typeof x[k]==="string"));
    if(key){
      const old=new Map(before.map(x=>[x[key],x])), edited=new Map(local.map(x=>[x[key],x]));
      const result=new Map(latest.map(x=>[x[key],cloneData(x)]));
      for(const [id,v] of old){
        if(!edited.has(id))result.delete(id);
        else if(result.has(id))result.set(id,mergeLocalEdits(v,edited.get(id),result.get(id)));
      }
      for(const [id,v] of edited)if(!old.has(id)&&!result.has(id))result.set(id,cloneData(v));
      return [...result.values()];
    }
    if(["members","views","owned","solvedTests","claimedMissions","deletedUserIds"].includes(field)){
      const removed=new Set(before.filter(x=>!local.includes(x)));
      return [...new Set([...latest.filter(x=>!removed.has(x)),...local.filter(x=>!before.includes(x))])];
    }
    return cloneData(local);
  }
  if(local&&typeof local==="object"&&!Array.isArray(local)){
    const old=base&&typeof base==="object"?base:{};
    const result=remote&&typeof remote==="object"&&!Array.isArray(remote)?cloneData(remote):{};
    for(const k of new Set([...Object.keys(old),...Object.keys(local)])){
      if(["__proto__","constructor","prototype"].includes(k)||sameData(old[k],local[k]))continue;
      const v=mergeLocalEdits(old[k],local[k],result[k],k);
      if(v===undefined)delete result[k];else result[k]=v;
    }
    return result;
  }
  return cloneData(local);
}
function captureLocalChanges(){
  const snapshot=cloneData(DB);
  if(!sameData(syncBaseline,snapshot)){pendingChanges.push({before:syncBaseline,after:snapshot});syncBaseline=snapshot;}
}
function applyPending(remote,changes){
  let result=normalizeDB(cloneData(remote)||cloneData(DEFAULT_DB));
  const deleted=new Set(result.deletedUserIds);
  for(const edit of changes)result=mergeLocalEdits(edit.before,edit.after,result);
  result.deletedUserIds=[...new Set([...deleted,...(result.deletedUserIds||[])])];
  return normalizeDB(result);
}
function cloudHTTPError(response,operation){
  const error=new Error(operation+" HTTP "+response.status);
  error.status=response.status;error.operation=operation;return error;
}
function recordCloudFailure(error){
  cloudConnected=false;
  const status=error?.status;
  if(!navigator.onLine)cloudIssue="Internet ulanmagan";
  else if(status===401||status===403)cloudIssue="Firebase ruxsati rad etildi (HTTP "+status+"). Authentication va Rules tekshirilishi kerak";
  else if(status===404)cloudIssue="Firebase bazasi topilmadi (HTTP 404)";
  else if(status===400)cloudIssue="Firebase so‘rovni qabul qilmadi (HTTP 400)";
  else if(status===429)cloudIssue="So‘rovlar chegarasiga yetildi (HTTP 429)";
  else if(status>=500)cloudIssue="Firebase vaqtincha ishlamayapti (HTTP "+status+")";
  else if(error?.name==="TimeoutError"||error?.name==="AbortError")cloudIssue="Server javobi kechikdi";
  else if(error?.message==="Missing ETag")cloudIssue="Server versiya identifikatorini bermadi (ETag)";
  else if(error?.message==="Empty database")cloudIssue="Serverdagi baza bo‘sh; yozish xavfsizlik uchun to‘xtatildi";
  else if(error?.message==="Conflict")cloudIssue="Bir vaqtdagi o‘zgarishlar to‘qnashdi; qayta uriniladi";
  else if(error instanceof TypeError)cloudIssue="Firebase tarmoq so‘rovi bajarilmadi (internet, DNS yoki CORS)";
  else cloudIssue="Sinxronizatsiya xatosi ("+(error?.operation||"ma’lumotni qayta ishlash")+")";
  cloudFailures++;
  nextCloudRetry=Date.now()+Math.min(60000,2000*2**Math.min(cloudFailures,5));
  console.warn("IlmNuri Firebase:",error);
  updateCloudIndicator();
}
function markCloudSuccess(){
  lastCloudSync=Date.now();cloudConnected=true;cloudIssue="";cloudFailures=0;nextCloudRetry=0;lastSyncError=0;updateCloudIndicator();
}
function updateCloudIndicator(){
 const button=document.getElementById("cloudConnectionStatus");if(!button)return;
 button.dataset.connected=String(cloudConnected);
 button.textContent=cloudConnected?(pendingChanges.length?"Sinxronlanmoqda…":"● Server ulangan"):"● "+(cloudIssue||"Server tekshirilmoqda");
 button.title=cloudIssue||"Server bilan ulanish holati";
}
function syncWarning(){
 updateCloudIndicator();
 if(!lastSyncError||Date.now()-lastSyncError>120000){lastSyncError=Date.now();notify(cloudIssue||"Server bilan sinxronizatsiya tasdiqlanmadi.","error");}
}
async function retryCloudNow(){
 nextCloudRetry=0;
 const ok=pendingChanges.length||pendingUserIds.size?await pushToCloud():await pullFromCloud(false);
 if(ok&&currentUser){notify("Server bilan aloqa tiklandi.","success");navigate(currentView);}
}


async function pullForPage() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    return await pullFromCloud(true, controller.signal);
  } finally {
    clearTimeout(timeout);
  }
}

function cacheDatabase() {
  try { localStorage.setItem("maktabos_db_v4", JSON.stringify({...DB,pendingUserIds:[...pendingUserIds],pendingChanges})); } catch (error) { console.warn("IlmNuri cache",error); }
}

// Keep a redacted record at the original ID so older clients also carry the
// deletion through their user-by-ID merges. Active rosters never include it.
function deletedUserRecord(id) {
  return {id, deleted:true, role:"deleted", banned:true, name:"O‘chirilgan hisob", login:""};
}

function acceptCloudSnapshot(remote) {
  captureLocalChanges();
  DB = applyPending(remote,pendingChanges);
  syncBaseline = cloneData(DB);
  for (const id of DB.deletedUserIds) pendingUserIds.delete(id);
  cacheDatabase();
  if (currentUser) {
    const active = DB.users.find(u => u.id === currentUser.id);
    if (active && !active.banned) currentUser = active;
    else logout();
  }
}

function queueSync(job) {
  syncJobs++;
  const next = syncQueue.then(job).finally(() => { syncJobs--; });
  syncQueue = next.catch(() => {});
  return next;
}

async function pullFromCloud(silent = true, signal) {
  if (!CLOUD_DB_URL) return false;
  return queueSync(async () => {
    try {
      const res = await fetch(CLOUD_DB_URL, {cache:"no-store", signal:signal || AbortSignal.timeout(12000)});
      if (!res.ok) throw cloudHTTPError(res,"read");
      const snapshot = await res.json();
      if (!snapshot || typeof snapshot !== "object") throw new Error("Empty database");
      acceptCloudSnapshot(snapshot);
      markCloudSuccess();
      return true;
    } catch (error) {
      recordCloudFailure(error);
      if (!silent || currentUser) syncWarning();
      return false;
    }
  });
}

async function updateCloud(change, onSaved) {
  if (!CLOUD_DB_URL) return false;
  return queueSync(async () => {
    try {
      const signal = AbortSignal.timeout(18000);
      for (let attempt = 0; attempt < 4; attempt++) {
        const read = await fetch(CLOUD_DB_URL, {cache:"no-store", signal, headers:{"X-Firebase-ETag":"true"}});
        const etag = read.headers.get("ETag");
        if(!read.ok)throw cloudHTTPError(read,"read");
        if(!etag)throw new Error("Missing ETag");
        const next = change(await read.json());
        if (!next) return false;
        const write = await fetch(CLOUD_DB_URL, {
          method:"PUT", signal, headers:{"Content-Type":"application/json", "If-Match":etag},
          body:JSON.stringify(next)
        });
        if (write.status === 412) continue;
        if(!write.ok)throw cloudHTTPError(write,"write");
        onSaved(next);
        markCloudSuccess();
        return true;
      }
      throw new Error("Conflict");
    } catch(error){recordCloudFailure(error);}
    return false;
  });
}

async function pushToCloud(resetWeekly = false) {
  captureLocalChanges();
  cacheDatabase();
  let batch=[];
  const ok=await updateCloud(remote=>{
    if(!remote||typeof remote!=="object")throw new Error("Empty database");
    batch=pendingChanges.slice();
    const merged=applyPending(remote,batch);
    const {deletedUserIds,...payload}={...remote,...merged};
    delete payload.pendingUserIds;
    if(resetWeekly)for(const u of payload.users)u.weeklyPoints=0;
    payload.users=[...payload.users,...deletedUserIds.map(deletedUserRecord)];
    return payload;
  },saved=>{
    pendingChanges.splice(0,batch.length);
    for(const u of saved.users)pendingUserIds.delete(u.id);
    acceptCloudSnapshot(saved);
  });
  if(!ok)syncWarning();
  return ok;
}
function saveDB(){
 captureLocalChanges();cacheDatabase();
 if(!navigator.onLine||Date.now()<nextCloudRetry){updateCloudIndicator();return Promise.resolve(false);}
 return pushToCloud(false);
}

async function manualCloudPull() {
  const ok = await pullFromCloud(false);
  if (ok) {
    notify("Ma'lumotlar yangilandi", "success");
    if (currentUser) navigate(currentView);
  }
}

let refreshRunning=false,lastRefreshAttempt=0;
async function refreshSharedData(force=false){
 if((!currentUser&&!pendingChanges.length)||syncJobs||refreshRunning||document.hidden||!navigator.onLine)return;
 if(!force&&Date.now()<nextCloudRetry)return;
 if(!force&&Date.now()-lastRefreshAttempt<(currentView==="admin"?1800:4000))return;
 lastRefreshAttempt=Date.now();refreshRunning=true;
 try{
  const ok=pendingChanges.length||pendingUserIds.size?await pushToCloud():await pullFromCloud(true);
  if(ok&&currentUser){
   updateTopbar();
   const box=document.getElementById("mainContent"),view=currentView,version=view==="chats"?chatListVersion():viewDataVersion(view);
   const field=document.activeElement,preserve=view==="admin"&&field?.matches("[oninput='filterAdminUsers(this)']"),cursor=preserve?field.selectionStart:null;
   if(document.getElementById("modalBackdrop").classList.contains("hidden")&&(!field?.matches("input,textarea,select,[contenteditable=true]")||preserve)&&box.dataset.liveVersion!==version){
    const renderers={admin:renderAdmin,ranking:renderRanking,dashboard:renderDashboard,chats:renderChats,tasks:renderTasks,announcements:renderAnnouncements,student_certs:renderStudentCertsForTeacher,profile:renderProfile};
    if(renderers[view]){renderers[view](box);box.dataset.liveVersion=version;}
    if(preserve){const input=box.querySelector("[oninput='filterAdminUsers(this)']");input?.focus({preventScroll:true});input?.setSelectionRange(cursor,cursor);}
   }
  }
 }finally{refreshRunning=false;updateAdminSyncStatus();}
}
setInterval(()=>refreshSharedData(),2000);
window.addEventListener("online",()=>{nextCloudRetry=0;refreshSharedData(true);});
window.addEventListener("offline",()=>{cloudConnected=false;cloudIssue="Internet ulanmagan";updateCloudIndicator();});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)refreshSharedData(true);});
function updateAdminSyncStatus(){
 const node=document.getElementById("adminLiveStatus");if(!node)return;
 node.dataset.connected=String(cloudConnected);
 node.textContent=cloudConnected?"● Server ulangan · "+new Date(lastCloudSync).toLocaleTimeString("uz-UZ"):"● "+(cloudIssue||"Server bilan aloqa tekshirilmoqda");
}
function viewDataVersion(view){
  if(view==="profile")return JSON.stringify(currentUser && [currentUser.id,currentUser.name,currentUser.login,currentUser.profileInfo,currentUser.sharedExtras,currentUser.points,currentUser.activeFrame,currentUser.activeTitle]);
  if(view==="announcements")return JSON.stringify(DB.announcements);
  if(view==="tasks")return JSON.stringify(DB.tasks);
  if(view==="student_certs")return JSON.stringify(DB.certificates);
  if(view==="dashboard")return JSON.stringify([DB.tasks,DB.announcements,rosterVersion()]);
  if(view==="admin")return JSON.stringify([DB.tasks,DB.rooms,DB.certificates,DB.announcements,rosterVersion()]);
  return rosterVersion();
}

async function restoreSessionOnLoad() {
  const loader = document.getElementById("bootLoader");
  updateCloudIndicator();
  const verifyId = new URLSearchParams(location.search).get('verify');
  if (verifyId) { loader.hidden = true; return showCertificateVerification(verifyId); }
  const savedUid = localStorage.getItem(SESSION_KEY);
  if (savedUid) {
    const cachedUser = DB.users.find(u => u.id === savedUid);
    if (cachedUser && !cachedUser.banned) {
      currentUser = cachedUser;
      await enterApp();
    }
  }
  loader.hidden = true;
  const synced = await pullForPage();
  if (synced && savedUid && localStorage.getItem(SESSION_KEY) === savedUid) {
    const freshUser = DB.users.find(u => u.id === savedUid);
    if (freshUser && !freshUser.banned) {
      currentUser = freshUser;
      if (document.getElementById("appScreen").classList.contains("hidden")) {
        await enterApp();
      } else {
        updateTopbar();
        if (currentView === "ranking") renderRanking(document.getElementById("mainContent"));
        if (currentView === "dashboard") renderDashboard(document.getElementById("mainContent"));
      }
    } else {
      localStorage.removeItem(SESSION_KEY);
      if (currentUser) logout();
    }
  }
}

function getAllTests() {
  return [...(DB.customTests || []), ...STATIC_TESTS];
}

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"}[ch]));
}

function memberLink(id, label) {
  const matches = id ? DB.users.filter(u => u.id === id) : DB.users.filter(u => u.name === label);
  if (matches.length !== 1) return safeText(label);
  return `<button type="button" class="member-name" data-member="${safeText(matches[0].id)}">${safeText(matches[0].name)}</button>`;
}

function renderAvatarHTML(user, sizePx = 42, fontPx = 16, interactive = true) {
  const frame = STORE_CATALOG.find(i => i.type === "frame" && i.gifKey === user.activeFrame);
  const inner = user.avatarImg
    ? `<img src="${safeText(user.avatarImg)}" alt="" />` : safeText(user.name.charAt(0).toUpperCase());
  const tag = interactive ? "button" : "span";
  const attrs = interactive ? `type="button" data-member="${safeText(user.id)}" aria-label="${safeText(user.name)} profilini ochish"` : "";
  return `<${tag} ${attrs} class="avatar-circle member-avatar ${frame ? frame.gifKey : ""}" style="width:${sizePx}px;height:${sizePx}px;font-size:${fontPx}px">${inner}</${tag}>`;
}

const profileFields = [
  ["school", "Maktab"], ["interests", "Qiziqishlar"], ["subjects", "Sevimli fanlar"],
  ["goals", "O‘quv maqsadlari"], ["about", "O‘zim haqimda"]
];

const extraProfileFields = [["birthday", "Tug‘ilgan kun", "date"], ["languages", "Tillar", "text"], ["club", "To‘garak", "text"]];

function localProfileExtras() {
  try { return JSON.parse(localStorage.getItem("ilmnuri.profile." + currentUser.id)) || {}; }
  catch { return {}; }
}

function ownProfileExtras() {
  return {...localProfileExtras(), ...currentUser.sharedExtras};
}

function setExtraVisibility(key, input) {
  const extras = ownProfileExtras();
  try { localStorage.setItem("ilmnuri.profile." + currentUser.id, JSON.stringify(extras)); }
  catch { input.checked = !input.checked; return notify("Qurilmaga saqlab bo‘lmadi.", "error"); }
  const shared = {...currentUser.sharedExtras};
  if (input.checked) shared[key] = extras[key] || "";
  else delete shared[key];
  currentUser.sharedExtras = shared;
  DB.users.find(u => u.id === currentUser.id).sharedExtras = shared;
  saveDB();
}

function openMember(id) {
  if (!currentUser) return;
  const u = DB.users.find(person => person.id === id);
  if (!u) return;
  const awards = STORE_CATALOG.filter(item => item.type !== "certificate" && u.owned?.includes(item.id)).map(item => item.name);
  const certificates = DB.certificates.filter(c => c.studentId === id);
  const values = {...u.profileInfo, ...u.sharedExtras};
  const info = [...profileFields, ...extraProfileFields].filter(([key]) => values[key]);
  const role = {student:"O‘quvchi",teacher:"O‘qituvchi",homeroom:"Sinf rahbari",admin:"Administrator"}[u.role];
  openModal(`<header class="member-head">${renderAvatarHTML(u,64,24,false)}<div><h2>${safeText(u.name)}</h2>
    <p>${[role,u.grade,u.subject,u.activeTitle].filter(Boolean).map(safeText).join(" · ")}</p></div></header>
    <dl class="member-stats"><div><dt>Ball</dt><dd>${Number(u.points)||0}</dd></div><div><dt>Yechilgan testlar</dt><dd>${u.solvedTests?.length||0}</dd></div></dl>
    ${info.length ? `<dl class="member-info">${info.map(([k,l]) => `<div><dt>${l}</dt><dd>${safeText(values[k])}</dd></div>`).join("")}</dl>` : ""}
    <h3>Mukofotlar</h3><div class="award-list">${awards.map(a=>`<span class="badge">${safeText(a)}</span>`).join("")}
    ${certificates.map(c=>`<button class="btn-secondary" data-certificate="${safeText(c.id)}">${safeText(c.title)}</button>`).join("")}
    ${!awards.length && !certificates.length ? "<p>Hali mukofot olinmagan.</p>" : ""}</div>
    <div class="member-actions"><button class="btn-secondary" onclick="closeModal()">Yopish</button>
    ${id === currentUser.id ? '<button class="btn-primary" onclick="openEditProfileModal()">Ma’lumot kiritish</button>' : `<button class="btn-primary" data-chat="${safeText(id)}">Chat yozish</button>`}</div>`);
}

document.addEventListener("click", event => {
  const button = event.target.closest("[data-member],[data-chat],[data-certificate]");
  if (!button || !currentUser) return;
  if (button.dataset.member) openMember(button.dataset.member);
  else if (button.dataset.chat) startDirectChat(button.dataset.chat);
  else openCertPdfModal(button.dataset.certificate);
});

(function initSelects() {
  const sel = document.getElementById("regSubject");
  SUBJECTS.forEach(s => {
    const opt = document.createElement("option");
    opt.value = s; opt.textContent = s;
    sel.appendChild(opt);
  });
})();

function switchAuthTab(tab) {
  document.getElementById("tabRegBtn").classList.toggle("active", tab === "register");
  document.getElementById("tabLoginBtn").classList.toggle("active", tab === "login");
  document.getElementById("registerForm").classList.toggle("hidden", tab !== "register");
  document.getElementById("loginForm").classList.toggle("hidden", tab !== "login");
}

function toggleRegFields() {
  const role = document.getElementById("regRole").value;
  document.getElementById("regClassWrap").classList.toggle("hidden", role === "teacher");
  document.getElementById("regSubjectWrap").classList.toggle("hidden", role !== "teacher");
}

async function handleRegister(e) {
  e.preventDefault();
  const btn = document.getElementById("regSubmitBtn");
  btn.disabled = true;
  btn.textContent = "Saqlanmoqda...";

  if (!await pullFromCloud(false)) { btn.disabled=false; btn.textContent="IlmNuriga qo‘shilish"; return; }

  const name = document.getElementById("regName").value.trim();
  const role = document.getElementById("regRole").value;
  const grade = document.getElementById("regClass").value;
  const subject = document.getElementById("regSubject").value;
  const login = document.getElementById("regLogin").value.trim();
  const pass = document.getElementById("regPass").value.trim();

  if (DB.users.some(u => u.login.toLowerCase() === login.toLowerCase())) {
    notify("Bu login band! Boshqa login tanlang.", "error");
    btn.disabled = false;
    btn.textContent = "IlmNuriga qo‘shilish";
    return;
  }

  const today = new Date().toISOString().slice(0, 10);
  const newUser = {
    id: "u_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    name, login, pass, role,
    grade: role !== "teacher" ? grade : "",
    subject: role === "teacher" ? subject : "",
    points: 0,
    spentPoints: 0,
    weeklyPoints: 0,
    streak: 1,
    lastLoginDate: today,
    avatarImg: "",
    owned: [],
    activeFrame: "",
    activeTitle: "",
    solvedTests: [],
    claimedMissions: [],
    banned: false
  };

  pendingUserIds.add(newUser.id);
  DB.users.push(newUser);
  if (!DB.rooms[0].members.includes(newUser.id)) {
    DB.rooms[0].members.push(newUser.id);
  }

  if (role === "homeroom") {
    const roomId = "r_class_" + grade.replace(/\W/g, "");
    if (!DB.rooms.some(r => r.id === roomId)) {
      const classStudents = DB.users.filter(u => u.grade === grade).map(u => u.id);
      DB.rooms.push({
        id: roomId,
        name: `${grade} — Sinf Rahbari Guruhi`,
        type: "group",
        desc: `${grade} o'quvchilari va sinf rahbari (${name}) rasmiy guruhi`,
        creator: name,
        members: classStudents,
        pinned: `${grade} rasmiy guruhi faoliyatini boshladi.`
      });
      DB.messages[roomId] = [];
    }
  } else if (role === "student") {
    const roomId = "r_class_" + grade.replace(/\W/g, "");
    const existingRoom = DB.rooms.find(r => r.id === roomId);
    if (existingRoom && !existingRoom.members.includes(newUser.id)) {
      existingRoom.members.push(newUser.id);
    }
  }

  currentUser = newUser;
  const registered=await pushToCloud(false);
  btn.disabled = false;
  btn.textContent = "IlmNuriga qo‘shilish";
  if(!registered){currentUser=null;return;}

  if (currentUser?.id !== newUser.id) return;
  localStorage.setItem(SESSION_KEY, newUser.id);
  notify(`Xush kelibsiz, ${name}!`, "success");
  enterApp();
}

async function handleLogin(e) {
  e.preventDefault();
  const btn = document.getElementById("loginSubmitBtn");
  btn.disabled = true;
  btn.textContent = "Tekshirilmoqda...";

  if (!await pullFromCloud(false)) { btn.disabled=false; btn.textContent="Kabinetga Kirish"; return; }

  const login = document.getElementById("loginUser").value.trim();
  const pass = document.getElementById("loginPass").value.trim();
  const found = DB.users.find(u => u.login === login && u.pass === pass);

  btn.disabled = false;
  btn.textContent = "Kabinetga Kirish";

  if (!found) {
    notify("Login yoki parol noto'g'ri!", "error");
    return;
  }
  if (found.banned) {
    notify("Sizning hisobingiz Administrator tomonidan vaqtincha bloklangan!", "error");
    return;
  }
  const today = new Date().toISOString().slice(0, 10);
  currentUser = found;
  if (found.lastLoginDate !== today) {
    found.streak = (found.streak || 0) + 1;
    found.lastLoginDate = today;
    await pushToCloud(false);
  }
  if (currentUser?.id !== found.id) return;
  localStorage.setItem(SESSION_KEY, found.id);
  notify(`Xush kelibsiz, ${found.name}!`, "success");
  enterApp();
}

function logout() {
  resetViewLoader();
  window.disconnectPhoneAlerts?.();
  closeModal();
  currentUser = null;
  localStorage.removeItem(SESSION_KEY);
  document.getElementById("appScreen").classList.add("hidden");
  document.getElementById("authScreen").classList.remove("hidden");
  notify("Tizimdan chiqildi");
}

function enterApp() {
  queueMicrotask(() => window.openPendingAnnouncements?.());
  document.getElementById("authScreen").classList.add("hidden");
  document.getElementById("appScreen").classList.remove("hidden");
  updateTopbar();
  renderSidebarMenu();
  renderBottomNav();
  return navigate("dashboard");
}

function toggleMobileSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
  document.getElementById("sidebarOverlay").classList.toggle("show");
}

function updateTopbar() {
  updateCloudIndicator();
  currentUser = DB.users.find(u => u.id === currentUser.id) || currentUser;
  document.getElementById("topUserName").innerHTML = memberLink(currentUser.id, currentUser.name);
  let sub = "";
  let roleTxt = "";
  if (currentUser.role === "student") {
    sub = `${currentUser.points} ball • ${currentUser.streak || 1} kun seriya`;
    roleTxt = currentUser.activeTitle || `${currentUser.grade} o'quvchisi`;
  } else if (currentUser.role === "teacher") {
    sub = `${currentUser.subject}`;
    roleTxt = "Fan o'qituvchisi";
  } else if (currentUser.role === "homeroom") {
    sub = `${currentUser.grade} rahbari`;
    roleTxt = "Sinf rahbari";
  } else {
    sub = "Super Admin";
    roleTxt = "Boshqaruv markazi";
  }
  document.getElementById("topUserSub").textContent = sub;
  document.getElementById("topRoleBadge").textContent = roleTxt;
  document.getElementById("topAvatarHolder").innerHTML = renderAvatarHTML(currentUser, 36, 14);
}

function renderSidebarMenu() {
  const nav = document.getElementById("navMenu");
  const r = currentUser.role;
  const pendingCerts = DB.certificates.filter(c => !c.delivered).length;

  const items = [
    { id: "dashboard", label: "Bosh Sahifa", icon: ICONS.home },
    { id: "chats", label: "Chatlar va Kanallar", icon: ICONS.chat },
    { id: "tasks", label: "Vazifalar", icon: ICONS.task, badge: DB.tasks.length || null },
    { id: "tests", label: "Fan Testlari", icon: ICONS.test },
    { id: "ai", label: "AI Ustoz", icon: ICONS.ai },
    { id: "ranking", label: "Top Reyting", icon: ICONS.rank }
  ];

  if (r === "student") {
    items.push({ id: "store", label: "Mukofotlar Do'koni", icon: ICONS.store });
  }
  if (r === "teacher" || r === "homeroom" || r === "admin") {
    items.push({ id: "student_certs", label: "O'quvchilar Sertifikatlari", icon: ICONS.cert, badge: pendingCerts || null });
  }
  items.push({ id: "announcements", label: "Maktab E'lonlari", icon: ICONS.news });
  items.push({ id: "profile", label: "Profil va Mukofotlarim", icon: ICONS.user });
  if (r === "admin") {
    items.push({ id: "admin", label: "Super Admin Paneli", icon: ICONS.admin, badge: DB.users.length });
  }

  nav.innerHTML = items.map(it => `
    <button class="nav-item ${currentView === it.id ? 'active' : ''}" ${currentView === it.id ? 'aria-current="page"' : ""} onclick="navigate('${it.id}')">
      <div class="nav-item-left">${it.icon}<span>${it.label}</span></div>
      ${it.badge ? `<span class="nav-pill">${it.badge}</span>` : ''}
    </button>
  `).join("");
}

function renderBottomNav() {
  const bnav = document.getElementById("mobileBottomNav");
  const quick = currentUser.role === "admin"
    ? [
        { id: "dashboard", label: "Asosiy", icon: ICONS.home },
        { id: "admin", label: "Admin", icon: ICONS.admin },
        { id: "chats", label: "Chatlar", icon: ICONS.chat },
        { id: "ranking", label: "Reyting", icon: ICONS.rank },
        { id: "profile", label: "Profil", icon: ICONS.user }
      ]
    : [
        { id: "dashboard", label: "Asosiy", icon: ICONS.home },
        { id: "chats", label: "Chatlar", icon: ICONS.chat },
        { id: "ranking", label: "Reyting", icon: ICONS.rank },
        { id: "tests", label: "Testlar", icon: ICONS.test },
        { id: "profile", label: "Profil", icon: ICONS.user }
      ];
  bnav.innerHTML = quick.map(q => `
    <button class="bnav-btn ${currentView === q.id ? 'active' : ''}" ${currentView === q.id ? 'aria-current="page"' : ""} onclick="navigate('${q.id}')">
      ${q.icon}
      <span>${q.label}</span>
      <span class="bnav-bar"></span>
    </button>
  `).join("");
}

function resetViewLoader() {
  document.getElementById("viewLoader").hidden = true;
  return ++navigationVersion;
}

function showViewLoader(label) {
  const host = document.getElementById("viewLoader");
  if (!host.firstElementChild) host.append(document.querySelector("#bootLoader .ilm-loader").cloneNode(true));
  host.querySelector(".ilm-loader-message").textContent = label;
  host.hidden = false;
}

async function navigate(viewId, openChat = false) {
  const version = resetViewLoader();
  if(viewId==="admin"&&currentUser?.role!=="admin")viewId="dashboard";
  if (viewId !== "chats" || currentView !== "chats") chatThreadOpen = openChat;
  currentView = viewId;
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarOverlay").classList.remove("show");
  renderSidebarMenu();
  renderBottomNav();
  updateTopbar();
  const box = document.getElementById("mainContent");

  // Render immediately and refresh the snapshot without blocking navigation.
  if (["ranking","admin","chats","tasks","announcements","profile"].includes(viewId) && !syncJobs && navigator.onLine) {
    const previous = viewId === "chats" ? chatListVersion() : viewDataVersion(viewId);
    pullForPage().then(ok => {
      if (!ok || version !== navigationVersion || !currentUser) return;
      updateTopbar();
      if (document.activeElement?.matches("input,textarea,select") ||
          !document.getElementById("modalBackdrop").classList.contains("hidden")) return;
      if (previous === (viewId === "chats" ? chatListVersion() : viewDataVersion(viewId))) return;
      if(viewId==="ranking")renderRanking(box);
      else if(viewId==="admin")renderAdmin(box);
      else if(viewId==="chats")renderChats(box);
      else if(viewId==="tasks")renderTasks(box);
      else if(viewId==="announcements")renderAnnouncements(box);
      else if(viewId==="profile")renderProfile(box);
    });
  }

  if (currentView !== viewId) return;
  box.dataset.page = viewId;
  if (viewId === "dashboard") {
    renderDashboard(box);
    window.scrollTo(0, 0);
  }
  else if (viewId === "chats") renderChats(box);
  else if (viewId === "tasks") renderTasks(box);
  else if (viewId === "tests") renderTests(box);
  else if (viewId === "ai") renderAI(box);
  else if (viewId === "ranking") renderRanking(box);
  else if (viewId === "store") renderStore(box);
  else if (viewId === "student_certs") renderStudentCertsForTeacher(box);
  else if (viewId === "announcements") renderAnnouncements(box);
  else if (viewId === "profile") renderProfile(box);
  else if (viewId === "admin") renderAdmin(box);
  box.dataset.liveVersion=viewId==="chats"?chatListVersion():viewDataVersion(viewId);
}

/* ================= 1. BOSH SAHIFA ================= */
const homeMonths = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];

function homeDeadline(value, today) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return {order:Infinity,label:"Muddat belgilanmagan"};
  const time = Date.parse(value+"T00:00:00Z");
  if (!Number.isFinite(time) || new Date(time).toISOString().slice(0,10) !== value) return {order:Infinity,label:"Muddat belgilanmagan"};
  const days = (time-today)/86400000;
  const label = days < 0 ? `${-days} kun kechikkan` : days === 0 ? "Bugun" : days === 1 ? "Ertaga" :
    `${Number(value.slice(8))}-${homeMonths[Number(value.slice(5,7))-1]} ${value.slice(0,4)}`;
  return {order:time,label};
}

async function openDashboardTask(id) {
  await navigate("tasks");
  const task = document.getElementById("home-task-"+id);
  if (!task) return;
  task.scrollIntoView({block:"center"});
  task.focus({preventScroll:true});
}

function homeTaskList(items, heading, empty, action) {
  return `<section class="card home-agenda">
    <div class="home-section-head"><h3>${heading} <span>${items.length}</span></h3><button type="button" class="member-name" onclick="navigate('tasks')">Barcha vazifalar</button></div>
    ${items.length ? `<ul>${items.slice(0,3).map(({task,detail})=>`<li>
      <div><strong>${safeText(task.title)}</strong><small>${safeText(task.subject)} · ${safeText(detail)}</small></div>
      <button type="button" class="btn-secondary" data-task="${safeText(task.id)}" onclick="openDashboardTask(this.dataset.task)">${action}</button></li>`).join("")}</ul>` : `<p class="home-empty">${empty}</p>`}
  </section>`;
}

function homeStats(items) {
  return `<dl class="home-stats">${items.map(([label,value,note])=>`<div><dt>${safeText(label)}</dt><dd>${safeText(value)}${note ? `<small>${safeText(note)}</small>` : ""}</dd></div>`).join("")}</dl>`;
}

function renderDashboard(box) {
  box.dataset.roster = rosterVersion();
  const r = currentUser.role;
  const date = new Date();
  const today = Date.UTC(date.getFullYear(),date.getMonth(),date.getDate());
  const weekdays = ["yakshanba", "dushanba", "seshanba", "chorshanba", "payshanba", "juma", "shanba"];
  const displayDate = `${date.getDate()}-${homeMonths[date.getMonth()]}, ${weekdays[date.getDay()]}`;
  const action = (view,label,icon) => `<button type="button" class="home-shortcut" onclick="navigate('${view}')">${ICONS[icon]} ${label}</button>`;
  const header = (title,subtitle) => `<header class="ilm-page-head home-header"><div><h2 class="page-title">${safeText(title)}</h2><p class="page-sub">${safeText(subtitle)}</p></div><time>${safeText(displayDate)}</time></header>`;
  if (r === "student") {
    const earned = getTotalEarnedPoints(currentUser);
    const students = DB.users.filter(u=>u.role==="student").sort((a,b)=>getTotalEarnedPoints(b)-getTotalEarnedPoints(a)||a.name.localeCompare(b.name,"uz"));
    const rank = students.findIndex(u=>u.id===currentUser.id)+1;
    const tasks = DB.tasks.filter(t=>!t.submissions?.some(s=>s.studentId===currentUser.id)).map(task=>{
      const deadline=homeDeadline(task.deadline,today);
      return {task,order:deadline.order,detail:deadline.label};
    }).sort((a,b)=>a.order-b.order);
    const dayKey = date.toISOString().slice(0,10);
    const missions = [
      {id:"m_login_"+dayKey,title:"Kunlik tashrif",reward:15,done:true},
      {id:"m_test_"+dayKey,title:"Fan testini yechish",reward:25,done:(currentUser.solvedTests||[]).length>0},
      {id:"m_chat_"+dayKey,title:"Maktab kanalida qatnashish",reward:15,done:(DB.messages["r_general"]||[]).some(m=>m.senderId===currentUser.id)}
    ];
    const claimed = currentUser.claimedMissions || [];
    box.innerHTML = header(`Salom, ${currentUser.name}`, [currentUser.grade,`${Math.floor(earned/150)+1}-daraja`,`${currentUser.streak||1} kunlik seriya`].filter(Boolean).join(" · "))
      + homeTaskList(tasks,"Topshiriladigan vazifalar","Hozircha topshiriladigan vazifa yo‘q.","Ochish")
      + `<nav class="home-shortcuts" aria-label="Tezkor o‘tish">
        ${action("announcements","E’lonlar","news")}${action("store","Mukofotlar","store")}${action("ai","AI ustoz","ai")}
      </nav>`
      + homeStats([["Balans",`${currentUser.points} ball`,`Jami ${earned} ball`],["Reyting",`${rank}-o‘rin`,`${students.length} o‘quvchi orasida`],["Sertifikat",`${Math.min(100,Math.round(currentUser.points/1200*100))}%`,"Maqsad · 1 200 ball"]])
      + `<section class="card"><h3>Kunlik missiyalar</h3>${missions.map(m=>`<div class="ilm-work-row"><div>${m.title}<small class="home-reward">+${m.reward} ball</small></div>
      ${claimed.includes(m.id)?'<span class="badge badge-green">Olingan</span>':m.done?`<button class="btn-gold" onclick="claimMission('${m.id}',${m.reward})">Ballni olish</button>`:'<span class="badge">Jarayonda</span>'}</div>`).join("")}</section>`;
  } else if (r==="teacher" || r==="homeroom") {
    const own=DB.tasks.filter(t=>t.teacherId===currentUser.id);
    const reviews=own.map(task=>({task,count:(task.submissions||[]).filter(x=>x.grade===null).length}))
      .filter(x=>x.count).sort((a,b)=>b.count-a.count).map(x=>({...x,detail:`${x.count} ta ish baholanmagan`}));
    box.innerHTML = header(currentUser.name, r==="teacher" ? `${currentUser.subject || "Fan"} o‘qituvchisi` : `${currentUser.grade || "Sinf"} rahbari`)
      + homeTaskList(reviews,"Tekshirish navbati","Tekshiriladigan ishlar yo‘q.","Tekshirish")
      + `<nav class="home-shortcuts" aria-label="Ustoz amallari"><button class="home-shortcut" onclick="navigate('tasks').then(openCreateTaskModal)">${ICONS.task} Vazifa berish</button><button class="home-shortcut" onclick="navigate('tests').then(openCreateTestModal)">${ICONS.test} Test tuzish</button>${action("student_certs","Sertifikatlar","cert")}${action("ranking","Reyting","rank")}</nav>`
      + homeStats([["Baholanmagan",`${reviews.reduce((n,x)=>n+x.count,0)} ta`],["Topshiriladigan sertifikat",`${DB.certificates.filter(c=>!c.delivered).length} ta`],["Mualliflik testlari",`${(DB.customTests||[]).filter(t=>t.authorId===currentUser.id).length} ta`]]);
  } else {
    const learners = DB.users.filter(u=>u.role==="student").length;
    const teachers = DB.users.filter(u=>["homeroom","teacher"].includes(u.role)).length;
    box.innerHTML = header("Maktab boshqaruvi","Ma’muriyat kabineti")
      + `<nav class="home-shortcuts" aria-label="Boshqaruv amallari">${action("admin","Admin paneli","admin")}<button class="home-shortcut" onclick="navigate('admin').then(openAdminCreateUserModal)">${ICONS.user} Yangi foydalanuvchi</button><button class="home-shortcut" onclick="navigate('admin').then(openAdminBroadcastModal)">${ICONS.news} Ommaviy e’lon</button></nav>`
      + homeStats([["Foydalanuvchilar",`${DB.users.length} nafar`,`${learners} o‘quvchi · ${teachers} ustoz`],["Suhbatlar",`${DB.rooms.length} ta`],["Berilgan sertifikat",`${DB.certificates.length} ta`]]);
  }
}

function claimMission(missionId, reward) {
  if (!currentUser.claimedMissions) currentUser.claimedMissions = [];
  if (currentUser.claimedMissions.includes(missionId)) return;
  currentUser.claimedMissions.push(missionId);
  currentUser.points += reward;
  currentUser.weeklyPoints = (currentUser.weeklyPoints || 0) + reward;
  saveDB();
  updateTopbar();
  notify(`Missiya bajarildi! +${reward} ball qo'shildi.`, "success");
  renderDashboard(document.getElementById("mainContent"));
}

/* ================= 2. CHATLAR VA KANALLAR ================= */
function visibleChatRooms() {
  return DB.rooms.filter(room => currentUser.role === "admin" || room.id === "r_general" || room.members?.includes(currentUser.id));
}

function lastChatActivity(room) {
  const id = DB.messages[room.id]?.at(-1)?.id || "";
  // Existing messages have a millisecond timestamp in their ID; older seed messages do not.
  return Number(/^m_(\d{13})/.exec(id)?.[1] || 0);
}

function chatListVersion() {
  return JSON.stringify(visibleChatRooms().map(room => {
    const messages = DB.messages[room.id] || [];
    return [room.id, room.name, room.pinned, messages.length, messages.at(-1)?.id];
  }));
}

function chatDraftKey(roomId) {
  return "ilmnuri.chatDraft." + JSON.stringify([currentUser.id,roomId]);
}

function readChatDraft(roomId) {
  try { return localStorage.getItem(chatDraftKey(roomId)) || ""; }
  catch { return ""; }
}

function updateChatDraft(input) {
  const value = input.value;
  try {
    const key = chatDraftKey(input.dataset.room);
    if (value) localStorage.setItem(key,value);
    else localStorage.removeItem(key);
  } catch { /* The composer stays usable when local storage is unavailable. */ }
  input.form.querySelector(".ilm-send").disabled = !value.trim();
  const row = input.closest(".ilm-chat").querySelector(".ilm-room.selected");
  if (row) {
    const preview = row.querySelector("[data-draft-preview]");
    preview.hidden = !value.trim();
    preview.lastElementChild.textContent = value.trim();
    row.querySelector("[data-last-preview]").hidden = !preview.hidden;
  }
}

function chatRoomType(room) {
  if (room.type === "direct" || room.type === "channel") return room.type;
  return "group";
}

function filterChatList(control) {
  const sidebar = control.closest(".chat-sidebar");
  const input = sidebar.querySelector("#chatRoomSearch");
  const query = input.value.trim().toLocaleLowerCase("uz");
  const activeFilter = control.dataset.filter || sidebar.dataset.filter;
  sidebar.dataset.filter = activeFilter;
  sidebar.querySelectorAll("button[data-filter]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === activeFilter));
  });
  let matches = 0;
  sidebar.querySelectorAll(".ilm-room").forEach(button => {
    const inCategory = activeFilter === "all" || button.dataset.kind === activeFilter;
    button.hidden = !inCategory || !button.dataset.search.includes(query);
    if (!button.hidden) matches++;
  });
  const empty = sidebar.querySelector(".ilm-no-matches");
  empty.hidden = matches > 0;
  empty.textContent = query ? "Qidiruvga mos suhbat topilmadi." :
    activeFilter === "all" ? "Hozircha suhbat yo‘q." : "Bu bo‘limda hozircha suhbat yo‘q.";
  if (control.dataset.filter) sidebar.querySelector(".chat-list").scrollTop = 0;
}

function revealCreatedChat(type) {
  const sidebar = document.querySelector(".ilm-chat .chat-sidebar");
  if (!sidebar) return;
  sidebar.querySelector("#chatRoomSearch").value = "";
  if (sidebar.dataset.filter !== "all") sidebar.dataset.filter = type;
}

function openChatCreateMenu() {
  openModal(`<section class="ilm-new-chat" role="dialog" aria-modal="true" aria-labelledby="newChatHeading">
    <h3 id="newChatHeading">Yangi suhbat</h3>
    <button type="button" onclick="openDirectChatModal()">${ICONS.user}<span>Shaxsiy chat</span></button>
    <button type="button" onclick="openCreateRoomModal('group')">${ICONS.chat}<span>Guruh yaratish</span></button>
    <button type="button" onclick="openCreateRoomModal('channel')">${ICONS.news}<span>Kanal yaratish</span></button>
    <button type="button" class="btn-secondary" onclick="closeModal();document.querySelector('.ilm-chat-fab')?.focus()">Bekor qilish</button>
  </section>`);
  document.querySelector(".ilm-new-chat button").focus();
}

function renderChats(box) {
  const rooms = visibleChatRooms().sort((a,b) => lastChatActivity(b) - lastChatActivity(a));
  const activeRoom = rooms.find(r => r.id === activeRoomId) || rooms[0];
  if (activeRoom && activeRoom.id !== activeRoomId) { activeRoomId = activeRoom.id; replyTarget = null; }
  const msgs = activeRoom ? DB.messages[activeRoomId] || [] : [];
  const oldInput = box.querySelector("#chatInput");
  const sameRoom = oldInput?.dataset.room === activeRoomId;
  const draft = sameRoom ? oldInput.value : readChatDraft(activeRoomId);
  const previousList = sameRoom && box.querySelector("#chatMsgList");
  const readingHistory = previousList?.clientHeight > 0 && previousList.scrollHeight - previousList.clientHeight - previousList.scrollTop > 60;
  const scrollTop = readingHistory ? previousList.scrollTop : null;
  const filters = [["all","Barchasi"],["direct","Shaxsiy"],["group","Guruhlar"],["channel","Kanallar"]];
  const counts = {all:rooms.length, direct:0, group:0, channel:0};
  for (const room of rooms) counts[chatRoomType(room)]++;
  const oldSidebar = box.querySelector(".chat-sidebar");
  const activeFilter = oldSidebar?.dataset.filter || "all";
  const focusedFilter = oldSidebar?.contains(document.activeElement) ? document.activeElement.dataset.filter : null;
  const filterScroll = oldSidebar?.querySelector(".ilm-chat-filters")?.scrollLeft || 0;
  const oldSearch = box.querySelector("#chatRoomSearch");
  const query = oldSearch?.value || "";
  const searching = oldSearch && oldSearch === document.activeElement;
  const sideScroll = box.querySelector(".chat-list")?.scrollTop || 0;
  const typing = sameRoom && document.activeElement === oldInput;
  const peer = room => room.type === "direct" && room.members?.includes(currentUser.id)
    ? DB.users.find(u => u.id === room.members.find(id => id !== currentUser.id)) : null;
  const kind = room => room.type === "channel" ? "Kanal" : room.type === "direct" ? "Shaxsiy suhbat" : "Guruh";
  const contact = activeRoom && peer(activeRoom);
  box.innerHTML = `
    <section class="chat-layout ilm-chat ${chatThreadOpen && activeRoom ? "thread-open" : ""}">
      <aside class="chat-sidebar" data-filter="${activeFilter}">
        <header class="ilm-chat-title"><h2>Chatlar</h2></header>
        <label class="ilm-room-search"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>
          <input id="chatRoomSearch" class="ilm-chat-search" type="search" aria-label="Chatlarni qidirish" placeholder="Chatlarni qidirish" oninput="filterChatList(this)"></label>
        <div class="ilm-chat-filters" role="group" aria-label="Chat turi">${filters.map(([key,label]) => 
          `<button type="button" data-filter="${key}" aria-pressed="${key===activeFilter}" onclick="filterChatList(this)">${label}${counts[key] ? ` <span>${counts[key]}</span>` : ""}</button>`).join("")}</div>
        <div class="chat-list">
          ${rooms.map(r => {
            const person = peer(r), name = person?.name || r.name;
            const last = (DB.messages[r.id] || []).at(-1);
            const roomDraft = readChatDraft(r.id).trim();
            return `<button type="button" data-kind="${chatRoomType(r)}" data-search="${safeText(String(name || "").toLocaleLowerCase("uz"))}" class="ilm-room ${r.id===activeRoomId ? "selected" : ""}" data-id="${safeText(r.id)}" onclick="selectRoom(this.dataset.id)">
              ${person ? renderAvatarHTML(person,42,16,false) : `<span class="ilm-room-icon">${safeText(name?.trim().charAt(0) || "#")}</span>`}
              <span class="ilm-room-copy"><strong>${safeText(name)}</strong><small><span data-draft-preview ${roomDraft ? "" : "hidden"}><b class="ilm-draft-label">Qoralama</b> · <span>${safeText(roomDraft)}</span></span><span data-last-preview ${roomDraft ? "hidden" : ""}>${safeText(last?.text || kind(r))}</span></small></span>
              <time>${safeText(last?.time)}</time></button>`;
          }).join("")}
          <p class="ilm-no-matches" role="status" hidden></p>
        </div>
        <button type="button" class="ilm-chat-fab" aria-label="Yangi suhbat ochish" title="Yangi suhbat ochish" aria-haspopup="dialog" onclick="openChatCreateMenu()"><svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></button>
      </aside>
      <div class="chat-main">
        ${activeRoom ? `
          <header class="chat-header">
            <button type="button" class="ilm-chat-back" aria-label="Suhbatlar ro‘yxatiga qaytish" onclick="chatThreadOpen=false;renderChats(document.getElementById('mainContent'))">‹</button>
            <div class="ilm-thread-title"><strong>${contact ? memberLink(contact.id,contact.name) : safeText(activeRoom.name)}</strong>
              <small>${kind(activeRoom)}${activeRoom.type==="direct" ? "" : " · "+(activeRoom.id==="r_general" ? DB.users.length : activeRoom.members?.length || 0)+" a’zo"}${activeRoom.desc && activeRoom.desc !== kind(activeRoom) ? " · "+safeText(activeRoom.desc) : ""}</small></div>
            <details class="ilm-chat-menu"><summary aria-label="Suhbat amallari">⋮</summary><div>
              <button data-id="${safeText(activeRoom.id)}" onclick="viewRoomMembers(this.dataset.id)">A’zolar</button><button onclick="openPollModal()">So‘rovnoma</button>
            </div></details>
          </header>
          ${activeRoom.pinned ? `
            <div class="ilm-pinned">
              <strong>Mahkamlangan xabar</strong> ${safeText(activeRoom.pinned)}
            </div>
          ` : ''}

          <div id="chatMsgList" class="chat-messages">
            ${msgs.map(m => {
              const ajoyibUsers = (m.reactedBy && Array.isArray(m.reactedBy["Ajoyib"])) ? m.reactedBy["Ajoyib"] : [];
              const foydaliUsers = (m.reactedBy && Array.isArray(m.reactedBy["Foydali"])) ? m.reactedBy["Foydali"] : [];
              const hasAjoyib = ajoyibUsers.includes(currentUser.id);
              const hasFoydali = foydaliUsers.includes(currentUser.id);
              const ajoyibCount = m.reactedBy ? ajoyibUsers.length : (m.reactions?.["Ajoyib"] || 0);
              const foydaliCount = m.reactedBy ? foydaliUsers.length : (m.reactions?.["Foydali"] || 0);

              return `
              <div class="msg-bubble ${m.senderId === currentUser.id ? 'mine' : ''}">
                <div class="msg-meta">
                  <span>${memberLink(m.senderId,m.senderName)}</span>
                  <span style="color:var(--muted);font-weight:500;">${safeText(m.time)}</span>
                </div>
                ${m.replyTo ? `<div style="font-size:11.5px;background:rgba(37,99,235,0.05);padding:4px 9px;border-left:2.5px solid var(--primary);margin-bottom:6px;border-radius:6px;color:var(--muted);">Javob: ${safeText(m.replyTo)}</div>` : ''}
                ${m.mediaType === 'image' ? `<img src="${safeText(m.mediaUrl)}" style="max-width:220px;border-radius:10px;margin-bottom:6px;display:block;" />` : ''}
                ${m.mediaType === 'audio' ? `<audio controls src="${safeText(m.mediaUrl)}" style="max-width:220px;margin-bottom:6px;display:block;"></audio>` : ''}
                ${m.mediaType === 'video' ? `<video controls src="${safeText(m.mediaUrl)}" style="max-width:220px;border-radius:10px;margin-bottom:6px;display:block;"></video>` : ''}
                <div class="ilm-chat-text">${safeText(m.text)}</div>
                <details class="ilm-msg-options"><summary>Xabar amallari</summary><div class="msg-actions">
                  <button class="react-btn ${hasAjoyib ? 'reacted' : ''}" onclick="reactMsg('${m.id}', 'Ajoyib')">Ajoyib (${ajoyibCount})</button>
                  <button class="react-btn ${hasFoydali ? 'reacted' : ''}" onclick="reactMsg('${m.id}', 'Foydali')">Foydali (${foydaliCount})</button>
                  <button class="react-btn" data-text="${safeText(m.text)}" onclick="setReply(this.dataset.text)">Javob</button>
                  <button class="react-btn" data-text="${safeText(m.text)}" onclick="pinMsg(this.dataset.text)">Mahkamlash</button>
                  ${(m.senderId === currentUser.id || currentUser.role === 'admin') ? `<button class="react-btn" style="color:#E11D48;" onclick="deleteMsg('${m.id}')">O'chirish</button>` : ''}
                </div></details>
              </div>
            `;
            }).join("") || '<p class="ilm-chat-empty">Hozircha xabar yo‘q.</p>'}
          </div>

          <div id="replyBar" class="hidden" style="background:#F8FAFC;padding:6px 14px;font-size:12px;display:flex;justify-content:space-between;border-top:1px solid var(--border);">
            <span id="replyText" style="color:var(--muted);"></span>
            <button onclick="clearReply()" style="background:none;font-weight:700;color:var(--muted);">✕</button>
          </div>

          <form class="chat-input-bar" onsubmit="sendMessage(event)">
            <details class="ilm-chat-menu ilm-attach"><summary aria-label="Fayl biriktirish">＋</summary><div>
              ${[["image","Rasm"],["audio","Audio"],["video","Video"]].map(([type,label])=>`<label>${label}<input type="file" aria-label="${label}" accept="${type}/*" onchange="sendMediaFile(event,'${type}')"></label>`).join("")}
            </div></details>
            <input type="text" id="chatInput" oninput="updateChatDraft(this)" data-room="${safeText(activeRoomId)}" aria-label="Xabar matni" placeholder="Xabar yozing…" />
            <button type="submit" class="ilm-send" aria-label="Xabarni yuborish">➤</button>
          </form>
        ` : ''}
      </div>
    </section>
  `;
  const input = box.querySelector("#chatInput");
  if (input) {
    input.value = draft;
    input.form.querySelector(".ilm-send").disabled = !draft.trim();
    if (typing) {
      input.focus({preventScroll:true});
      input.setSelectionRange(oldInput.selectionStart,oldInput.selectionEnd);
    }
    if (replyTarget) setReply(replyTarget);
  }
  const search = box.querySelector("#chatRoomSearch");
  search.value = query;
  filterChatList(search);
  const filterBar = box.querySelector(".ilm-chat-filters");
  filterBar.scrollLeft = filterScroll;
  if (focusedFilter) filterBar.querySelector(`[data-filter="${focusedFilter}"]`)?.focus({preventScroll:true});
  if (searching && search.getClientRects().length) search.focus({preventScroll:true});
  box.querySelector(".chat-list").scrollTop = sideScroll;
  const list = document.getElementById("chatMsgList");
  if (list) list.scrollTop = scrollTop ?? list.scrollHeight;
}

function selectRoom(id) { if (id !== activeRoomId) replyTarget = null; chatThreadOpen = true; activeRoomId = id; renderChats(document.getElementById("mainContent")); }

function sendMessage(e) {
  e.preventDefault();
  const inp = document.getElementById("chatInput");
  const txt = inp.value.trim();
  if (!txt) return;
  inp.value = "";
  updateChatDraft(inp);
  if (!DB.messages[activeRoomId]) DB.messages[activeRoomId] = [];
  DB.messages[activeRoomId].push({
    id: "m_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
    senderId: currentUser.id,
    senderName: currentUser.name,
    text: txt,
    time: new Date().toTimeString().slice(0,5),
    reactions: { "Ajoyib": 0, "Foydali": 0 },
    reactedBy: { "Ajoyib": [], "Foydali": [] },
    replyTo: replyTarget
  });
  replyTarget = null;
  saveDB();
  renderChats(document.getElementById("mainContent"));
}

function sendMediaFile(e, type) {
  const file = e.target.files[0];
  if (!file) return;
  const roomId = activeRoomId;
  const senderId = currentUser.id;
  const reader = new FileReader();
  reader.onload = function(ev) {
    if (currentUser?.id !== senderId) return;
    if (!DB.messages[roomId]) DB.messages[roomId] = [];
    DB.messages[roomId].push({
      id: "m_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
      senderId: currentUser.id,
      senderName: currentUser.name,
      text: file.name,
      mediaType: type,
      mediaUrl: ev.target.result,
      time: new Date().toTimeString().slice(0,5),
      reactions: { "Ajoyib": 0, "Foydali": 0 },
      reactedBy: { "Ajoyib": [], "Foydali": [] },
      replyTo: null
    });
    saveDB();
    notify("Media fayl yuborildi", "success");
    if (currentView === "chats") renderChats(document.getElementById("mainContent"));
  };
  reader.readAsDataURL(file);
}

function reactMsg(msgId, key) {
  const msg = (DB.messages[activeRoomId] || []).find(m => m.id === msgId);
  if (!msg) return;
  if (!msg.reactions) msg.reactions = {};
  if (!msg.reactedBy) msg.reactedBy = {};
  if (!Array.isArray(msg.reactedBy[key])) msg.reactedBy[key] = [];

  const idx = msg.reactedBy[key].indexOf(currentUser.id);
  if (idx === -1) {
    msg.reactedBy[key].push(currentUser.id);
  } else {
    msg.reactedBy[key].splice(idx, 1);
  }
  msg.reactions[key] = msg.reactedBy[key].length;

  saveDB();
  renderChats(document.getElementById("mainContent"));
}

function setReply(txt) {
  replyTarget = txt;
  document.getElementById("replyBar").classList.remove("hidden");
  document.getElementById("replyText").textContent = "Javob: " + txt;
}
function clearReply() {
  replyTarget = null;
  document.getElementById("replyBar").classList.add("hidden");
}
function pinMsg(txt) {
  const room = DB.rooms.find(r => r.id === activeRoomId);
  if (room) {
    room.pinned = txt;
    saveDB();
    notify("Xabar yuqoriga mahkamlandi", "success");
    renderChats(document.getElementById("mainContent"));
  }
}
function deleteMsg(msgId) {
  DB.messages[activeRoomId] = (DB.messages[activeRoomId] || []).filter(m => m.id !== msgId);
  saveDB();
  notify("Xabar o'chirildi");
  renderChats(document.getElementById("mainContent"));
}

function openCreateRoomModal(type = "group") {
  openModal(`
    <h3 style="margin-bottom:14px;color:var(--text);">Yangi Guruh yoki Kanal</h3>
    <div class="form-group"><label>Nomi</label><input id="newRoomName" placeholder="Masalan: 9-sinf Fizika klubi" /></div>
    <div class="form-group"><label>Turi</label>
      <select id="newRoomType">
        <option value="group">Guruh</option>
        <option value="channel" ${type === "channel" ? "selected" : ""}>Kanal</option>
      </select>
    </div>
    <div class="form-group"><label>Tavsif</label><input id="newRoomDesc" placeholder="Guruh haqida qisqacha" /></div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="createRoom()">Yaratish</button>
    </div>
  `);
}

function createRoom() {
  const name = document.getElementById("newRoomName").value.trim();
  if (!name) return;
  const id = "r_" + Date.now();
  DB.rooms.push({
    id, name,
    type: document.getElementById("newRoomType").value,
    desc: document.getElementById("newRoomDesc").value.trim(),
    creatorId: currentUser.id, creator: currentUser.name,
    members: DB.users.map(u => u.id),
    pinned: ""
  });
  DB.messages[id] = [];
  revealCreatedChat(document.getElementById("newRoomType").value);
  activeRoomId = id;
  chatThreadOpen = true;
  replyTarget = null;
  saveDB();
  closeModal();
  notify(`"${name}" yaratildi!`, "success");
  renderChats(document.getElementById("mainContent"));
}

function openDirectChatModal() {
  const others = DB.users.filter(u => u.id !== currentUser.id);
  openModal(`
    <h3 style="margin-bottom:6px;color:var(--text);">Shaxsiy Chat Boshlash</h3>
    <p style="font-size:13px;color:var(--muted);margin-bottom:14px;">Sinfdoshlar yoki o'qituvchilar bilan 1-ga-1 muloqot</p>
    ${others.length === 0 ? '<p style="font-size:13px;">Hozircha boshqa foydalanuvchilar ro\'yxatdan o\'tmagan.</p>' : others.map(u => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--border-soft);">
        <div style="display:flex;align-items:center;gap:10px;">
          ${renderAvatarHTML(u, 34, 13)}
          <div><strong style="font-size:13.5px;">${memberLink(u.id, u.name)}</strong> <span class="badge">${u.role === 'student' ? u.grade : u.subject || u.role}</span></div>
        </div>
        <button class="btn-primary" style="width:auto;margin:0;padding:7px 14px;font-size:12px;" onclick="startDirectChat('${u.id}')">Yozish</button>
      </div>
    `).join("")}
    <div style="margin-top:14px;text-align:right;"><button class="btn-secondary" onclick="closeModal()">Yopish</button></div>
  `);
}

function startDirectChat(targetId) {
  const target = DB.users.find(u => u.id === targetId);
  if (!target) return;
  const pairId = "dm_" + [currentUser.id, targetId].sort().join("_");
  if (!DB.rooms.some(r => r.id === pairId)) {
    DB.rooms.push({
      id: pairId,
      name: `${currentUser.name} & ${target.name}`,
      type: "direct",
      desc: "Shaxsiy suhbat",
      creatorId: currentUser.id, creator: currentUser.name,
      members: [currentUser.id, targetId],
      pinned: ""
    });
    DB.messages[pairId] = [];
  }
  revealCreatedChat("direct");
  activeRoomId = pairId;
  chatThreadOpen = true;
  replyTarget = null;
  saveDB();
  closeModal();
  navigate("chats", true);
}

function viewRoomMembers(roomId) {
  const room = DB.rooms.find(r => r.id === roomId);
  const members = room.id === "r_general" ? DB.users : DB.users.filter(u => room.members.includes(u.id));
  openModal(`
    <h3 style="margin-bottom:12px;color:var(--text);">${room.name} (${members.length} a'zo)</h3>
    ${members.map(m => `
      <div style="padding:9px 0;border-bottom:1px solid var(--border-soft);display:flex;justify-content:space-between;align-items:center;">
        <div style="display:flex;align-items:center;gap:10px;">
          ${renderAvatarHTML(m, 32, 13)}
          <strong style="font-size:13.5px;">${memberLink(m.id, m.name)}</strong>
        </div>
        <span class="badge">${m.role === 'student' ? m.grade : m.subject || m.role}</span>
      </div>
    `).join("")}
    <div style="margin-top:14px;text-align:right;"><button class="btn-secondary" onclick="closeModal()">Yopish</button></div>
  `);
}

function openPollModal() {
  openModal(`
    <h3 style="margin-bottom:12px;color:var(--text);">So'rovnoma Yaratish</h3>
    <div class="form-group"><label>Savol matni</label><input id="pollQ" placeholder="Masalan: Ertaga qo'shimcha dars soat nechada bo'lsin?" /></div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="postPoll()">Yuborish</button>
    </div>
  `);
}

function postPoll() {
  const q = document.getElementById("pollQ").value.trim();
  if (!q) return;
  if (!DB.messages[activeRoomId]) DB.messages[activeRoomId] = [];
  DB.messages[activeRoomId].push({
    id: "m_" + Date.now(),
    senderId: currentUser.id,
    senderName: currentUser.name,
    text: `SO'ROVNOMA: ${q}`,
    time: new Date().toTimeString().slice(0,5),
    reactions: { "Ajoyib": 0, "Foydali": 0 },
    reactedBy: { "Ajoyib": [], "Foydali": [] },
    replyTo: null
  });
  saveDB();
  closeModal();
  notify("So'rovnoma yuborildi", "success");
  renderChats(document.getElementById("mainContent"));
}

/* ================= 3. VAZIFALAR ================= */
function renderTasks(box) {
  const canCreate = currentUser.role === "teacher" || currentUser.role === "homeroom" || currentUser.role === "admin";
  box.innerHTML = `
    <header class="ilm-page-head">
      <div>
        <h2 class="page-title">${ICONS.task} Vazifalar</h2>
        <p class="page-sub" style="margin:0;">${canCreate ? "Topshiriqlar va topshirilgan ishlar" : "Topshiriq sharti, muddati va natijasi"}</p>
      </div>
      ${canCreate ? `<button class="btn-primary" style="width:auto;margin:0;" onclick="openCreateTaskModal()">+ Vazifa Berish</button>` : ''}
    </header>

    ${DB.tasks.length === 0 ? `<div class="card"><p style="color:var(--muted);font-size:13.5px;">Hozircha faol vazifalar mavjud emas.</p></div>` : DB.tasks.map(t => {
      const mySub = t.submissions.find(s => s.studentId === currentUser.id);
      return `
        <article class="card ilm-task" id="home-task-${safeText(t.id)}" tabindex="-1" aria-label="${safeText(t.title)}">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <div>
              <span class="badge badge-blue">${t.subject}</span>
              <span class="badge badge-gold">Max: ${t.maxPoints} ball</span>
              <h3 style="margin-top:8px;color:var(--text);font-size:16px;">${safeText(t.title)}</h3>
            </div>
            <div style="font-size:12px;color:var(--muted);">
              <div><strong>Ustoz:</strong> ${memberLink(t.teacherId,t.teacherName)}</div>
              <div>Muddat: ${t.deadline}</div>
            </div>
          </div>
          <p class="ilm-body-copy">${safeText(t.desc)}</p>

          ${currentUser.role === "student" ? `
            ${mySub ? `
              <div class="ilm-submission">
                <strong>Yuborilgan javob:</strong> ${safeText(mySub.answer)}<br/>
                <strong>Natija:</strong> ${mySub.grade !== null ? `+${mySub.grade} ball berildi` : "Ustoz tekshirmoqda..."}
              </div>
            ` : `
              <div class="ilm-task-submit">
                <input data-task-draft="${t.id}" id="ans_${t.id}" placeholder="Javobingizni yozing..." aria-label="Vazifaga javob" />
                <button class="btn-primary" style="width:auto;margin:0;" onclick="submitTask('${t.id}')">Topshirish</button>
              </div><small aria-live="polite" class="draft-status"></small>
            `}
          ` : `
            <div style="margin-top:12px;border-top:1px solid var(--border-soft);padding-top:10px;">
              <strong style="font-size:12.5px;color:var(--muted);">Topshirilgan ishlar (${t.submissions.length}):</strong>
              ${t.submissions.map(s => `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border-soft);gap:8px;flex-wrap:wrap;">
                  <div style="font-size:13px;"><strong>${memberLink(s.studentId,s.studentName)}:</strong> ${safeText(s.answer)}</div>
                  ${s.grade !== null ? `<span class="badge badge-green">${s.grade} ball</span>` : `
                    <div style="display:flex;gap:6px;align-items:center;">
                      <input type="number" id="grd_${t.id}_${s.studentId}" min="0" max="${t.maxPoints}" placeholder="0-${t.maxPoints}" style="width:85px;padding:7px;" />
                      <button class="btn-primary" style="width:auto;margin:0;padding:7px 12px;" onclick="gradeTask('${t.id}', '${s.studentId}')">Baholash</button>
                    </div>
                  `}
                </div>
              `).join("")}
            </div>
          `}
        </article>
      `;
    }).join("")}
  `;
  for (const input of box.querySelectorAll("[data-task-draft]")) {
    const key = taskDraftKey(input.dataset.taskDraft);
    const status = input.parentElement.nextElementSibling;
    try {
      input.value = localStorage.getItem(key) || "";
      if (input.value) status.textContent = "Qoralama tiklandi.";
    } catch {
      status.textContent = "Brauzer qoralamani saqlay olmayapti.";
    }
    input.addEventListener("input", () => {
      try {
        if (input.value) localStorage.setItem(key, input.value);
        else localStorage.removeItem(key);
        status.textContent = input.value ? "Qoralama shu qurilmada saqlandi." : "";
      } catch {
        status.textContent = "Qoralama saqlanmadi.";
      }
    });
  }
}

function taskDraftKey(taskId) {
  return "mos_task_draft:" + JSON.stringify([currentUser.id, taskId]);
}

function openCreateTaskModal() {
  const defaultSubj = currentUser.role === "teacher" ? currentUser.subject : SUBJECTS[0];
  openModal(`
    <h3 style="margin-bottom:12px;color:var(--text);">Yangi Vazifa Berish</h3>
    <div class="form-group"><label>Fan</label>
      <select id="taskSubj" ${currentUser.role === 'teacher' ? 'disabled' : ''}>
        ${SUBJECTS.map(s => `<option value="${s}" ${s === defaultSubj ? 'selected' : ''}>${s}</option>`).join("")}
      </select>
    </div>
    <div class="form-group"><label>Mavzu</label><input id="taskTitle" placeholder="Vazifa nomi" /></div>
    <div class="form-group"><label>Sharti</label><textarea id="taskDesc" rows="3" placeholder="Batafsil topshiriq..."></textarea></div>
    <div class="form-group"><label>Maksimal Ball (1 - 60)</label><input type="number" id="taskMax" value="60" min="5" max="60" /></div>
    <div class="form-group"><label>Muddat</label><input type="date" id="taskDate" value="2026-12-01" /></div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="createTask()">Saqlash</button>
    </div>
  `);
}

function createTask() {
  const title = document.getElementById("taskTitle").value.trim();
  const desc = document.getElementById("taskDesc").value.trim();
  let maxPoints = parseInt(document.getElementById("taskMax").value, 10) || 60;
  if (maxPoints > 60) maxPoints = 60;
  if (!title) return;

  DB.tasks.unshift({
    id: "t_" + Date.now(),
    subject: document.getElementById("taskSubj").value,
    title, desc, maxPoints,
    deadline: document.getElementById("taskDate").value,
    teacherId: currentUser.id,
    teacherName: currentUser.name,
    submissions: []
  });
  saveDB();
  closeModal();
  notify("Yangi vazifa e'lon qilindi!", "success");
  renderTasks(document.getElementById("mainContent"));
}

function submitTask(taskId) {
  const ans = document.getElementById("ans_" + taskId).value.trim();
  if (!ans) return;
  const task = DB.tasks.find(t => t.id === taskId);
  if (!task || task.submissions.some(s => s.studentId === currentUser.id)) return;
  task.submissions.push({ studentId: currentUser.id, studentName: currentUser.name, answer: ans, grade: null });
  saveDB();
  try { localStorage.removeItem(taskDraftKey(taskId)); } catch {}
  notify("Javobingiz ustozga yuborildi!", "success");
  renderTasks(document.getElementById("mainContent"));
}

function gradeTask(taskId, studentId) {
  const task = DB.tasks.find(t => t.id === taskId);
  const sub = task.submissions.find(s => s.studentId === studentId);
  let val = parseInt(document.getElementById(`grd_${taskId}_${studentId}`).value, 10);
  if (isNaN(val) || val < 0) val = 0;
  if (val > task.maxPoints) val = task.maxPoints;

  sub.grade = val;
  const st = DB.users.find(u => u.id === studentId);
  if (st) {
    st.points += val;
    st.weeklyPoints = (st.weeklyPoints || 0) + val;
  }
  saveDB();
  notify(`O'quvchiga +${val} ball berildi!`, "success");
  renderTasks(document.getElementById("mainContent"));
}

/* ================= 4. FAN TESTLARI (5–10 BALL) ================= */
let filterTestGrade = "9-sinf";
let filterTestSubj = "Matematika";

function renderTests(box) {
  const canCreate = ["teacher","homeroom","admin"].includes(currentUser.role);
  const tests = getAllTests().filter(t => t.grade === filterTestGrade && t.subject === filterTestSubj);
  const solved = currentUser.solvedTests || [];
  const options = (items,selected) => items.map(item => `<option ${item === selected ? "selected" : ""}>${safeText(item)}</option>`).join("");
  box.innerHTML = `<section class="ilm-tests">
    <header class="ilm-test-head"><div><h2>Fan testlari</h2><p>Har bir to‘g‘ri javob uchun murakkabligiga qarab 5–10 ball</p></div>
      ${canCreate ? '<button class="ilm-gold" onclick="openCreateTestModal()">+ Test tuzish</button>' : ""}</header>
    <div class="ilm-filters">
      <label>Sinf<select onchange="filterTestGrade=this.value;renderTests(document.getElementById('mainContent'))">${options(CLASSES,filterTestGrade)}</select></label>
      <label>Fan<select onchange="filterTestSubj=this.value;renderTests(document.getElementById('mainContent'))">${options(SUBJECTS,filterTestSubj)}</select></label>
    </div>
    <div class="ilm-list-heading"><h3>${safeText(filterTestSubj)}</h3><span>${tests.length} ta test${canCreate ? "" : ` · ${tests.filter(t=>solved.includes(t.id)).length} ta yechilgan`}</span></div>
    ${tests.map(t=>{
      const done=solved.includes(t.id), misses=currentUser.testMistakes?.[t.id]?.length || 0;
      return `<article class="ilm-test-row"><div><h4>${safeText(t.title)}</h4>
        <p>${t.questions.length} ta savol · ${testPoints(t.questions)} ballgacha</p>
        ${t.authorName ? `<p>Ustoz · ${memberLink(t.authorId,t.authorName)}</p>` : ""}</div>
        ${canCreate ? "" : done && !misses ? '<span class="ilm-done">✓ Yechilgan</span>' :
          `<button class="ilm-gold" data-id="${safeText(t.id)}" onclick="startTestModal(this.dataset.id, ${done})">${done ? `Xatolarni yechish (${misses})` : "Boshlash"}</button>`}</article>`;
    }).join("") || '<p class="ilm-empty">Bu sinf va fan uchun hali test yo‘q. Boshqa fan yoki sinfni tanlang.</p>'}
  </section>`;
}

function startTestModal(testId, practice = false) {
  const test = getAllTests().find(t => t.id === testId);
  if (!test || currentUser.role !== "student") return;
  const solved = (currentUser.solvedTests || []).includes(testId);
  const indices = practice ? currentUser.testMistakes?.[testId] : test.questions.map((_, i) => i);
  if (solved !== practice || !indices?.length) return;
  openModal(`<div class="ilm-quiz"><header class="ilm-test-head"><div><h3>${safeText(test.title)}</h3>
    <p>${practice ? "Xatolar ustida mashq · Ball o‘zgarmaydi" : "Har bir to‘g‘ri javob uchun murakkabligiga qarab 5–10 ball · Bir marta topshiriladi"}</p></div></header>
    ${indices.map((idx,order)=>{
      const question=test.questions[idx];
      return `<fieldset class="ilm-question"><legend>${order+1}. ${safeText(question.q)} · ${questionPoints(question)} ball</legend>
        ${question.options.map((opt,i)=>`<label><input type="radio" name="q_${idx}" value="${i}"><span>${safeText(opt)}</span></label>`).join("")}</fieldset>`;
    }).join("")}
    <div class="ilm-quiz-actions"><button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="ilm-gold" data-id="${safeText(test.id)}" onclick="finishTest(this.dataset.id, ${practice})">Yakunlash</button></div></div>`);
}

function finishTest(testId, practice = false) {
  const test = getAllTests().find(t => t.id === testId);
  if (!test || currentUser.role !== "student") return;
  const solved = currentUser.solvedTests ||= [];
  if (solved.includes(testId) !== practice) return;
  const mistakes = currentUser.testMistakes ||= {};
  const indices = practice ? mistakes[testId] : test.questions.map((_, i) => i);
  if (!indices?.length) return;
  const missed = indices.filter(i => {
    const selected = document.querySelector(`input[name="q_${i}"]:checked`);
    return !selected || Number(selected.value) !== test.questions[i].correct;
  });
  mistakes[testId] = missed;
  const correct = indices.length - missed.length;
  const earned = indices.reduce((sum,i) => sum + (missed.includes(i) ? 0 : questionPoints(test.questions[i])), 0);
  if (!practice) {
    solved.push(testId);
    currentUser.points += earned;
    currentUser.weeklyPoints = (currentUser.weeklyPoints || 0) + earned;
  }
  saveDB();
  navigate("tests");
  openModal(`<div class="ilm-quiz"><header class="ilm-test-head"><div><h3>${practice ? "Mashq natijasi" : "Test natijasi"}</h3><p>${safeText(test.title)}</p></div></header>
    <div class="ilm-score"><strong>${correct} / ${indices.length}</strong><span>To‘g‘ri javoblar</span><b>${practice ? "Ball o‘zgarmadi" : "+" + earned + " ball"}</b></div>
    <div class="ilm-quiz-actions"><button class="btn-secondary" onclick="closeModal()">Yopish</button>${missed.length ? `<button class="ilm-gold" data-id="${safeText(testId)}" onclick="startTestModal(this.dataset.id,true)">Xatolarni yechish (${missed.length})</button>` : ""}</div></div>`);
}

function openCreateTestModal() {
  const defaultSubj = currentUser.role === "teacher" ? currentUser.subject : SUBJECTS[0];
  openModal(`
    <h3 style="margin-bottom:12px;color:var(--text);">Yangi test · 10 ta savol</h3>
    <div class="form-group"><label>Sinf</label>
      <select id="ctGrade">${CLASSES.map(c => `<option value="${c}">${c}</option>`).join("")}</select>
    </div>
    <div class="form-group"><label>Fan</label>
      <select id="ctSubj" ${currentUser.role === 'teacher' ? 'disabled' : ''}>
        ${SUBJECTS.map(s => `<option value="${s}" ${s === defaultSubj ? 'selected' : ''}>${s}</option>`).join("")}
      </select>
    </div>
    <div class="form-group"><label>Test Nomi</label><input id="ctTitle" placeholder="Test sarlavhasi" /></div>
    ${Array.from({length:10},(_,i)=>`<fieldset class="ilm-question" data-teacher-question><legend>${i+1}-savol</legend>
      <label>Savol matni<input data-prompt required></label>
      <label>To‘g‘ri javob<input data-answer required></label>
      <label>Noto‘g‘ri variant 1<input data-answer required></label>
      <label>Noto‘g‘ri variant 2<input data-answer required></label>
      <label>Murakkablik<select data-weight>${["5 · Oson","6 · Oson","7 · O‘rtacha","8 · O‘rtacha","9 · Qiyin","10 · Qiyin"].map(label=>`<option value="${parseInt(label)}">${label} (ball)</option>`).join("")}</select></label>
    </fieldset>`).join("")}
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="saveTeacherTest()">Saqlash</button>
    </div>
  `);
}

function saveTeacherTest() {
  const title = document.getElementById("ctTitle").value.trim();
  if (!title) return notify("Test nomini kiriting.", "error");
  const questions = [];
  for (const field of document.querySelectorAll("[data-teacher-question]")) {
    const q = field.querySelector("[data-prompt]").value.trim();
    const options = Array.from(field.querySelectorAll("[data-answer]"), input => input.value.trim());
    const points = Number(field.querySelector("[data-weight]").value);
    if (!q || options.some(option => !option) || new Set(options).size !== options.length) {
      field.scrollIntoView({block:"center"});
      return notify((questions.length + 1) + "-savol matni va uchta turli javobni kiriting.", "error");
    }
    const correct = Math.floor(Math.random() * options.length);
    [options[0], options[correct]] = [options[correct], options[0]];
    questions.push({q, options, correct, points});
  }
  if (questions.length !== 10) return notify("Testda 10 ta savol bo‘lishi kerak.", "error");

  if (!DB.customTests) DB.customTests = [];
  DB.customTests.unshift({
    id: "tch_t_" + Date.now(),
    subject: document.getElementById("ctSubj").value,
    grade: document.getElementById("ctGrade").value,
    title,
    authorId: currentUser.id,
    authorName: currentUser.name,
    maxPoints: testPoints(questions),
    questions
  });
  saveDB();
  closeModal();
  notify("Mualliflik testi muvaffaqiyatli qo'shildi!", "success");
  renderTests(document.getElementById("mainContent"));
}

/* ================= 5. AI USTOZ ================= */
function renderAI(box) {
  box.innerHTML = `
    <header class="ilm-page-head"><div><h2 class="page-title">${ICONS.ai} AI ustoz</h2>
    <p class="page-sub">IlmNuri platformasi bo‘yicha yordamchi · Faqat saytga oid savollar.</p></div></header>
    <div class="card">
      <div class="ai-topics" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
        ${AI_TOPICS.map(topic => `<button type="button" class="react-btn">${safeText(topic.title)}</button>`).join("")}
      </div>
      <div id="aiHistory" class="ilm-ai-thread" role="log" aria-label="Yordamchi bilan suhbat" aria-live="polite">
        <div class="msg-bubble"><div class="msg-meta"><span>IlmNuri</span></div>
        <div>Assalomu alaykum, ${safeText(currentUser.name)}! IlmNuri bo‘yicha savol bering: vazifalar, reyting, ballar, profil yoki sozlamalar.</div></div>
      </div>
      <form onsubmit="askAI(event)" style="display:flex;gap:8px;">
        <input aria-label="IlmNuri bo‘yicha savol" id="aiPrompt" maxlength="500" placeholder="IlmNuri haqida so‘rang…" required />
        <button type="submit" class="btn-primary" style="width:auto;margin:0;">So‘rash</button>
      </form>
    </div>`;
  box.querySelector(".ai-topics").addEventListener("click", event => {
    const button = event.target.closest("button");
    if (button) showTutorAnswer(button.textContent);
  });
}

function tutorAnswer(question){
 const q=String(question).toLowerCase().replace(/['‘’ʻʼ`]/g,"").trim();
 if(/^(salom|assalomu alaykum|rahmat)[!?. ]*$/.test(q))return "IlmNuri bo‘yicha yordam berishga tayyorman.";
 if(/maxfiy|api.?key|token|parol.*(boshqa|hamma|admin)/.test(q))return "Maxfiy ma’lumotlar va boshqa foydalanuvchilarning parollarini ko‘rsatmayman.";
 if(/mening|menda|qancha|nechta|qoldi/.test(q)&&currentUser){
  if(/ball|balans/.test(q))return "Joriy balansingiz: "+(currentUser.points||0)+" ball. Haftalik ball: "+(currentUser.weeklyPoints||0)+".";
  if(/sertifikat/.test(q))return "Sertifikatlaringiz: "+DB.certificates.filter(c=>c.studentId===currentUser.id).length+" ta.";
  if(/foydalanuvchi|oquvchi/.test(q)&&currentUser.role==="admin")return "Jami "+DB.users.length+" foydalanuvchi.";
 }
 if(/admin|boshqaruv panel/.test(q))return currentUser?.role==="admin"?"Boshqaruv panelida foydalanuvchilar, vazifalar, e’lonlar, sertifikatlar va chatlarni boshqaring.":"Boshqaruv paneli faqat administratorlar uchun.";
 const topic=AI_TOPICS.find(t=>t.matches.test(q));
 return topic?topic.answer:"Men faqat IlmNuri platformasi va uning funksiyalari haqida javob beraman. Savolingizni sayt bo‘limiga bog‘lab yozing.";
}
function showTutorAnswer(question) {
  const history = document.getElementById("aiHistory");
  const answer = tutorAnswer(question);
  for (const [label, text, style] of [["Siz",question," mine"],["IlmNuri",answer,""]]) {
    history.insertAdjacentHTML("beforeend", `<div class="msg-bubble${style}"><div class="msg-meta"><span>${label}</span></div><div style="white-space:pre-line">${safeText(text)}</div></div>`);
  }
  history.scrollTop = history.scrollHeight;
}

function askAI(event) {
  event.preventDefault();
  const input = document.getElementById("aiPrompt");
  const question = input.value.trim();
  if (!question) return;
  showTutorAnswer(question);
  input.value = "";
}

/* ================= 6. TOP REYTING ================= */
function animateRankingScores(panel, formatter) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const counters = Array.from(panel.querySelectorAll("[data-ranking-score]"), node => ({
    node, target:Number(node.dataset.rankingScore), value:0
  })).filter(counter => Number.isFinite(counter.target) && counter.target !== 0);
  if (!counters.length) return;
  for (const {node} of counters) node.textContent = "0 ball";
  const start = performance.now();
  function tick(now) {
    if (!panel.isConnected) return;
    const progress = Math.min(1, Math.max(0, (now - start) / 1000));
    const eased = 1 - (1 - progress) ** 3;
    for (const counter of counters) {
      const value = progress === 1 ? counter.target : Math.trunc(counter.target * eased);
      if (value !== counter.value) {
        counter.value = value;
        counter.node.textContent = formatter.format(value) + " ball";
      }
    }
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function rosterVersion() {
  return JSON.stringify(DB.users.map(u=>[u.id,u.name,u.role,u.grade,u.points,u.weeklyPoints,u.spentPoints,u.banned,u.activeFrame,u.activeTitle]));
}

function renderRanking(box) {
  box.dataset.roster = rosterVersion();
  const weekly = rankingTab === "weekly";
  const entries = DB.users.filter(user => user.role === "student")
    .map(user => ({user, score:weekly ? user.weeklyPoints || 0 : getTotalEarnedPoints(user)}))
    .sort((a,b) => b.score - a.score || a.user.name.localeCompare(b.user.name,"uz"));
  const number = new Intl.NumberFormat("uz-UZ");
  box.innerHTML = `<section class="ilm-ranking">
    <header class="ilm-ranking-head"><h2>Maktab reytingi</h2><p>${weekly ? "Haftalik" : "Jami"} yig‘ilgan ball · ${entries.length} o‘quvchi</p></header>
    <nav class="ilm-ranking-period" aria-label="Reyting davri">${[["weekly","Haftalik"],["all","Umumiy"]].map(([period,label]) =>
      `<button type="button" aria-pressed="${rankingTab === period}" onclick="rankingTab='${period}';renderRanking(document.getElementById('mainContent'))">${label}</button>`).join("")}</nav>
    ${entries.length ? `<ol class="ilm-podium" aria-label="Birinchi uch o‘rin">${entries.slice(0,3).map(({user,score},i) =>
      `<li class="ilm-medal medal-${i+1}" aria-label="${i+1}-o‘rin">
        ${i===0 ? '<svg class="ilm-crown" viewBox="0 0 24 18" aria-hidden="true"><path fill="currentColor" d="m2 3 6 4 4-7 4 7 6-4-3 12H5zM5 16h14v2H5z"/></svg>' : ""}
        <div class="ilm-medal-avatar">${renderAvatarHTML(user,i===0?62:50,20)}<b aria-hidden="true">${i+1}</b></div>
        <div class="ilm-medal-name">${memberLink(user.id,user.name)}</div>
        <strong data-ranking-score="${Number(score)}">${number.format(score)} ball</strong><small>${safeText(user.grade || "")}</small>
        <div class="ilm-medal-step" aria-hidden="true">${i+1}</div>
      </li>`).join("")}</ol>` : "<p>Hozircha reytingda o‘quvchilar yo‘q.</p>"}
    ${entries.length>3 ? `<ol class="ilm-ranking-list" start="4">${entries.slice(3).map(({user,score},i) =>
      `<li><span class="ilm-place">${i+4}</span>${renderAvatarHTML(user,36,14)}
        <div class="ilm-rank-name">${memberLink(user.id,user.name)}<small>${[user.grade,user.activeTitle].filter(Boolean).map(safeText).join(" · ")}</small></div>
        <strong class="ilm-rank-score" data-ranking-score="${Number(score)}">${number.format(score)} ball</strong></li>`).join("")}</ol>` : ""}
  </section>`;
  animateRankingScores(box.firstElementChild, number);
}

/* ================= 7. MUKOFOTLAR DO'KONI ================= */
function renderStore(box) {
  const certs = STORE_CATALOG.filter(i => i.type === "certificate");
  const frames = STORE_CATALOG.filter(i => i.type === "frame");
  const titles = STORE_CATALOG.filter(i => i.type === "title");

  box.innerHTML = `
    <header class="ilm-page-head">
      <div>
        <h2 class="page-title">${ICONS.store} Mukofotlar do‘koni</h2>
        <p class="page-sub" style="margin:0;">Ballaringizga rasmiy PDF sertifikatlar, ramkalar va unvonlar oling</p>
      </div>
      <div class="badge badge-gold">Balansingiz: ${currentUser.points} ball</div>
    </header>

    <h3 class="ilm-category">${ICONS.cert} Rasmiy PDF Sertifikatlar (1200 ball)</h3>
    <div class="grid-2">
      ${certs.map(item => {
        const isOwned = (currentUser.owned || []).includes(item.id);
        return `
          <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <span class="badge badge-gold">${item.tier}</span>
                <strong style="color:var(--gold);font-size:14px;">1200 ball</strong>
              </div>
              <h3 style="color:var(--text);margin-bottom:6px;font-size:16px;">${item.name}</h3>
              <p style="font-size:12.5px;color:var(--muted);margin-bottom:14px;">${item.desc}</p>
            </div>
            ${isOwned
              ? `<button class="btn-secondary" style="width:100%;" disabled>Olingan</button>`
              : `<button class="btn-gold" style="width:100%;padding:11px;" onclick="buyItem('${item.id}')">Sotib Olish (1200 ball)</button>`
            }
          </div>
        `;
      }).join("")}
    </div>

    <h3 class="ilm-category">Ramkalar</h3>
    <div class="grid-3">
      ${frames.map(item => {
        const isOwned = (currentUser.owned || []).includes(item.id);
        const previewUser = { ...currentUser, activeFrame: item.gifKey };
        return `
          <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:18px;margin-bottom:14px;padding-top:4px;">
              ${renderAvatarHTML(previewUser, 48, 18, false)}
              <div>
                <h4 style="color:var(--text);font-size:14.5px;">${item.name}</h4>
                <div style="font-weight:700;color:var(--gold);font-size:12.5px;">${item.price} ball</div>
              </div>
            </div>
            <p style="font-size:12px;color:var(--muted);margin-bottom:12px;">${item.desc}</p>
            ${isOwned
              ? `<button class="btn-secondary" style="width:100%;" disabled>Olingan</button>`
              : `<button class="btn-primary" style="margin:0;" onclick="buyItem('${item.id}')">Olish (${item.price} ball)</button>`
            }
          </div>
        `;
      }).join("")}
    </div>

    <h3 class="ilm-category">Maxsus Unvonlar</h3>
    <div class="grid-3">
      ${titles.map(item => {
        const isOwned = (currentUser.owned || []).includes(item.id);
        return `
          <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <span class="badge badge-blue">Unvon</span>
              <h4 style="color:var(--text);margin:8px 0 4px;font-size:15px;">${item.name}</h4>
              <p style="font-size:12px;color:var(--muted);margin-bottom:10px;">${item.desc}</p>
            </div>
            <div>
              <div style="font-weight:700;color:var(--gold);margin-bottom:8px;font-size:13px;">${item.price} ball</div>
              ${isOwned
                ? `<button class="btn-secondary" style="width:100%;" disabled>Olingan</button>`
                : `<button class="btn-primary" style="margin:0;" onclick="buyItem('${item.id}')">Olish (${item.price} ball)</button>`
              }
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function buyItem(itemId) {
  const item = STORE_CATALOG.find(i => i.id === itemId);
  if (!item) return;
  if (currentUser.points < item.price) {
    notify(`Ballaringiz yetarli emas! ${item.price} ball kerak (Sizda: ${currentUser.points} ball).`, "error");
    return;
  }
  currentUser.points -= item.price;
  currentUser.spentPoints = calculateSpentPoints(currentUser) + item.price;
  if (!currentUser.owned) currentUser.owned = [];
  currentUser.owned.push(item.id);

  if (item.type === "frame") currentUser.activeFrame = item.gifKey;
  if (item.type === "title") currentUser.activeTitle = item.name;
  if (item.type === "certificate") {
    const certRecord = {
      id: "IN-" + (crypto.randomUUID ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2,"0")).join("")),
      studentId: currentUser.id,
      studentName: currentUser.name,
      grade: currentUser.grade,
      title: item.name,
      tier: item.tier,
      date: new Date().toISOString().slice(0, 10),
      delivered: false
    };
    DB.certificates.unshift(certRecord);
    DB.messages["r_general"].push({
      id: "m_" + Date.now(),
      senderId: "u_admin",
      senderName: "IlmNuri Tizimi",
      text: `YANGI SERTIFIKAT! ${currentUser.grade} o'quvchisi ${currentUser.name} 1200 ball evaziga "${item.name}" rasmiy sertifikatini qo'lga kiritdi (ID: ${certRecord.id}).`,
      time: new Date().toTimeString().slice(0,5),
      reactions: { "Ajoyib": 1, "Foydali": 0 },
      reactedBy: { "Ajoyib": ["u_admin"], "Foydali": [] }
    });
  }

  saveDB();
  updateTopbar();
  notify(`"${item.name}" olindi!`, "success");
  renderStore(document.getElementById("mainContent"));
}

/* ================= 8. PROFIL ================= */
function switchProfileSection(id) {
  document.querySelectorAll("[data-profile-section]").forEach(panel => { panel.hidden = panel.dataset.profileSection !== id; });
  document.querySelectorAll("[data-profile-choice]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.profileChoice === id)));
}

function renderProfile(box) {
  const active = box.querySelector(".account-profile")?.dataset.owner === String(currentUser.id)
    ? box.querySelector('[data-profile-choice][aria-pressed="true"]')?.dataset.profileChoice : null;
  const extras = ownProfileExtras();
  const ownedFrames = STORE_CATALOG.filter(i => i.type === "frame" && (currentUser.owned || []).includes(i.id));
  const ownedTitles = STORE_CATALOG.filter(i => i.type === "title" && (currentUser.owned || []).includes(i.id));
  const myCerts = DB.certificates.filter(c => c.studentId === currentUser.id);
  const myAllItems = STORE_CATALOG.filter(i => (currentUser.owned || []).includes(i.id));

  const roles = {student:"O‘quvchi", teacher:"O‘qituvchi", homeroom:"Sinf rahbari", admin:"Administrator"};
  const rows = [
    ["Foydalanuvchi nomi", "@" + currentUser.login],
    ["Vazifasi", roles[currentUser.role]],
    ["Sinf", currentUser.grade],
    ["Fan", currentUser.subject],
    ...extraProfileFields.map(([key, label]) => [label, extras[key]]),
    ...profileFields.map(([key, label]) => [label, currentUser.profileInfo?.[key]])
  ];
  box.innerHTML = `
    <article class="account-profile" data-owner="${safeText(currentUser.id)}">
      <header class="profile-summary">
        <div class="profile-heading">
          <div class="profile-brand"><img src="./assets/icon-48.png" width="24" height="24" alt="">IlmNuri</div>
          <label class="profile-camera" title="Profil rasmini almashtirish">${ICONS.camera}<span>Rasm</span>
            <input type="file" aria-label="Profil rasmini tanlash" accept="image/*" onchange="uploadProfilePhoto(event)">
          </label>
        </div>
        <div class="profile-idline">
          <div class="profile-portrait">${renderAvatarHTML(currentUser,72,27)}</div>
          <div class="profile-name"><p>${[roles[currentUser.role],currentUser.grade || currentUser.subject].filter(Boolean).map(safeText).join(" · ")}</p>
            <h2>${safeText(currentUser.name)}</h2>
            ${currentUser.activeTitle ? `<small>${safeText(currentUser.activeTitle)}</small>` : ""}</div>
        </div>
        <div class="profile-actions">
          <button type="button" class="profile-tile" onclick="openEditProfileModal()"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5 4 4M4 20l4.5-1 12-12a2.8 2.8 0 0 0-4-4l-12 12z"/></svg><span>Tahrirlash</span></button>
          <button type="button" class="profile-tile" aria-expanded="false" aria-controls="profileSettings" onclick="toggleProfileSettings(this)"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.5 3 .5-1h4l.7 2.4 1.7 1 2.4-.6 2 3.5-1.7 1.8v2.2l1.7 1.8-2 3.5-2.4-.6-1.7 1-.7 2.4h-4L9.3 18l-1.7-1-2.4.6-2-3.5 1.7-1.8v-2.2L3.2 8.3l2-3.5 2.4.6 1.7-1z"/><circle cx="12" cy="11.3" r="3"/></svg><span>Sozlamalar</span></button>
        </div>
      </header>
      ${currentUser.role === "student" ? `<div class="profile-points"><span>O‘quv balansi</span><strong>${Number(currentUser.points)||0} ball</strong></div>` : ""}
      <section id="profileSettings" class="account-panel" hidden><h3>Sozlamalar</h3>
        <fieldset class="profile-sharing"><legend>Boshqalarga profilda ko‘rsatish</legend>
          ${extraProfileFields.map(([key,label]) => `<label><span>${label}</span><input type="checkbox" ${Object.hasOwn(currentUser.sharedExtras || {},key) ? "checked" : ""} onchange="setExtraVisibility('${key}',this)"></label>`).join("")}
        </fieldset>
        <button type="button" class="account-action" id="profileNightMode" aria-pressed="${document.documentElement.dataset.theme === 'dark'}" onclick="document.getElementById('themeToggleBtn').click()">
          <span class="account-icon"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.7 13A9 9 0 0 1 11 3.3 9 9 0 1 0 20.7 13Z"/></svg></span>Tungi rejim<span class="profile-switch" aria-hidden="true"></span>
        </button>
        <button class="account-action" id="profileInstallBtn" onclick="installMaktabApp()" ${appInstalled() ? "disabled" : ""}>
          <span class="account-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg></span>
          <span>${appInstalled() ? "Ilova o‘rnatilgan" : "Ilovani o‘rnatish"}</span>
        </button>
        ${currentUser.avatarImg ? '<button class="account-action" onclick="removeProfilePhoto()">Profil rasmini o‘chirish</button>' : ""}
        <button type="button" class="account-action" onclick="logout()">
          <span class="account-icon" aria-hidden="true"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5m5-13 5 5-5 5m5-5H9"/></svg></span>
          <span>Tizimdan chiqish</span>
        </button>
      </section>
      ${currentUser.role === "student" ? `<nav class="profile-sections" aria-label="Profil bo‘limlari">
        ${[["info","Ma’lumotlar"],["awards","Mukofotlar"],["certs","Sertifikatlar"]].map(([key,label]) => `<button type="button" data-profile-choice="${key}" aria-pressed="${key === "info"}" onclick="switchProfileSection('${key}')">${label}</button>`).join("")}
      </nav>` : ""}
      <section data-profile-section="info" class="account-panel profile-details" aria-label="Profil ma’lumotlari">
        <dl>${rows.filter(([, value]) => value).map(([label, value]) => `<div><dt>${label}</dt><dd>${safeText(value)}</dd></div>`).join("")}</dl>
      </section>
      ${currentUser.role === "student" ? `
        <div class="card" data-profile-section="awards" hidden>
          <h3 style="margin-bottom:12px;color:var(--text);font-size:16px;">Ramkalar va unvonlar</h3>
          <div style="margin-bottom:14px;">
            <strong style="font-size:11px;color:var(--muted);">Ramkalar</strong>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">
              <button class="btn-secondary" onclick="equipFrame('')">Oddiy</button>
              ${ownedFrames.map(f => `
                <button class="btn-secondary" style="${currentUser.activeFrame === f.gifKey ? 'border:1.5px solid var(--primary);background:#EFF6FF;color:var(--primary);' : ''}" onclick="equipFrame('${f.gifKey}')">
                  ${f.name}
                </button>
              `).join("")}
            </div>
          </div>

          <div>
            <strong style="font-size:11px;color:var(--muted);">UNVONLAR:</strong>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">
              <button class="btn-secondary" onclick="equipTitle('')">Unvonsiz</button>
              ${ownedTitles.map(t => `
                <button class="btn-secondary" style="${currentUser.activeTitle === t.name ? 'border:1.5px solid var(--primary);background:#EFF6FF;color:var(--primary);' : ''}" onclick="equipTitle('${t.name}')">
                  ${t.name}
                </button>
              `).join("")}
            </div>
          </div>
        </div>
      ` : ''}

    ${currentUser.role === "student" ? `
      <div class="card" data-profile-section="certs" hidden style="margin-bottom:16px;">
        <h3 style="color:var(--text);font-size:16px;margin-bottom:4px;display:flex;align-items:center;gap:8px;">${ICONS.cert} PDF Sertifikatlarim (${myCerts.length})</h3>
        <p style="font-size:12.5px;color:var(--muted);margin-bottom:14px;">Rasmiy hujjatlarni PDF formatda yuklab oling</p>
        ${myCerts.length === 0 ? `<p style="font-size:13px;color:var(--muted);">Hali sertifikat olmadingiz. 1200 ball yig'ib Mukofotlar do'konidan oling.</p>` : `
          <div class="grid-2" style="margin-bottom:0;">
            ${myCerts.map(c => `
              <div style="padding:14px;border-radius:14px;border:1px solid #FDE68A;background:#FFFDF5;">
                <span class="badge ${c.delivered ? 'badge-green' : 'badge-gold'}">${c.delivered ? 'Ustoz topshirgan' : 'Ustozga yuborilgan'}</span>
                <h4 style="margin:8px 0 4px;color:var(--text);">${c.title}</h4>
                <div style="font-size:12px;color:var(--muted);margin-bottom:10px;">ID: ${c.id} • Sana: ${c.date}</div>
                <button class="btn-gold" style="width:100%;" onclick="openCertPdfModal('${c.id}')">PDF Sertifikatni Ochish / Yuklash</button>
              </div>
            `).join("")}
          </div>
        `}
      </div>

      <div class="card" data-profile-section="awards" hidden>
        <h3 style="color:var(--text);font-size:16px;margin-bottom:10px;">Sotib Olingan Mukofotlarim (${myAllItems.length})</h3>
        ${myAllItems.length === 0 ? `<p style="font-size:13px;color:var(--muted);">Hozircha mukofotlar sotib olinmagan.</p>` : `
          <div class="grid-3" style="margin-bottom:0;">
            ${myAllItems.map(it => `
              <div style="padding:12px;border-radius:12px;background:#F8FAFC;border:1px solid var(--border-soft);">
                <strong style="font-size:13.5px;color:var(--text);">${it.name}</strong>
                <div style="font-size:12px;color:var(--muted);margin-top:4px;">${it.desc}</div>
              </div>
            `).join("")}
          </div>
        `}
      </div>
    ` : ''}
    </article>
  `;
  if (active && currentUser.role === "student") switchProfileSection(active);
}

function toggleProfileSettings(button) {
  const panel = document.getElementById("profileSettings");
  panel.hidden = !panel.hidden;
  button.setAttribute("aria-expanded", String(!panel.hidden));
}

function uploadProfilePhoto(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    currentUser.avatarImg = ev.target.result;
    saveDB();
    updateTopbar();
    notify("Profil rasmi yangilandi!", "success");
    renderProfile(document.getElementById("mainContent"));
  };
  reader.readAsDataURL(file);
}

function removeProfilePhoto() {
  currentUser.avatarImg = "";
  saveDB();
  updateTopbar();
  notify("Profil rasmi olib tashlandi");
  renderProfile(document.getElementById("mainContent"));
}

function equipFrame(gifKey) {
  currentUser.activeFrame = gifKey;
  saveDB();
  updateTopbar();
  notify("Ramka almashtirildi!", "success");
  renderProfile(document.getElementById("mainContent"));
}
function equipTitle(titleName) {
  currentUser.activeTitle = titleName;
  saveDB();
  updateTopbar();
  notify("Profil unvoni yangilandi!", "success");
  renderProfile(document.getElementById("mainContent"));
}

function openEditProfileModal() {
  const extras = ownProfileExtras();
  const today = new Date();
  const lastDate = new Date(today.getTime() - today.getTimezoneOffset()*60000).toISOString().slice(0,10);
  openModal(`
    <h3 style="margin-bottom:12px;color:var(--text);">Profil Ma'lumotlarini O'zgartirish</h3>
    <p class="page-sub">Tug‘ilgan kun, tillar va to‘garak ixtiyoriy. Ular shu qurilmada saqlanadi. Boshqalarga ko‘rsatish uchun profil sozlamalaridan foydalaning.</p>
    ${extraProfileFields.map(([key,label,type]) => `<div class="form-group"><label for="extra-${key}">${label}</label><input id="extra-${key}" type="${type}" ${type === "date" ? 'max="'+lastDate+'"' : 'maxlength="100"'} value="${safeText(extras[key] || "")}"></div>`).join("")}
    ${profileFields.map(([k,label]) => `<div class="form-group"><label for="profile-${k}">${label}</label><textarea rows="2" maxlength="320" id="profile-${k}">${safeText(currentUser.profileInfo?.[k])}</textarea></div>`).join("")}
    <div class="form-group"><label>Ism va Familiya</label><input id="edName" value="${safeText(currentUser.name)}" /></div>
    <div class="form-group"><label>Login</label><input id="edLogin" value="${safeText(currentUser.login)}" /></div>
    <div class="form-group"><label>Yangi Parol</label><input id="edPass" type="password" autocomplete="new-password" placeholder="O‘zgartirish uchun kiriting" /></div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="saveProfileEdit()">Saqlash</button>
    </div>
  `);
}

function saveProfileEdit() {
  const n = document.getElementById("edName").value.trim();
  const l = document.getElementById("edLogin").value.trim();
  const p = document.getElementById("edPass").value.trim();
  if (l && DB.users.some(u => u.id !== currentUser.id && u.login === l)) return notify("Bu login band.", "error");
  const extras = {};
  for (const [key] of extraProfileFields) {
    const input = document.getElementById("extra-" + key);
    if (!input.reportValidity()) return;
    extras[key] = input.value.trim();
  }
  try { localStorage.setItem("ilmnuri.profile." + currentUser.id, JSON.stringify(extras)); }
  catch { return notify("Qurilmaga saqlab bo‘lmadi.", "error"); }
  currentUser.sharedExtras = Object.fromEntries(Object.keys(currentUser.sharedExtras || {}).map(key => [key,extras[key] || ""]));
  if (n) currentUser.name = n;
  if (l) currentUser.login = l;
  if (p) currentUser.pass = p;
  currentUser.profileInfo = Object.fromEntries(profileFields.map(([k]) => [k, document.getElementById("profile-" + k).value.trim()]));
  Object.assign(DB.users.find(u => u.id === currentUser.id), currentUser);
  saveDB();
  closeModal();
  updateTopbar();
  notify("Profil ma'lumotlari saqlandi!", "success");
  navigate("profile");
}

/* ================= PDF SERTIFIKAT MODAL ================= */
function certificateVerifyUrl(id) {
  const url = new URL("./", location.href);
  url.searchParams.set("verify", id);
  return url.href;
}

async function showCertificateVerification(id) {
  const screen = document.createElement("main");
  screen.className = "ilm-public-verify";
  screen.innerHTML = '<h1>IlmNuri</h1><h2>Sertifikatni tekshirish</h2><p role="status">Ma’lumotlar tekshirilmoqda…</p><a href="./">Bosh sahifa</a>';
  document.getElementById("authScreen").classList.add("hidden");
  document.getElementById("appScreen").classList.add("hidden");
  document.body.appendChild(screen);
  const status = screen.querySelector('[role="status"]');
  try {
    const endpoint = CLOUD_DB_URL.replace(/\.json$/, "/certificates.json");
    let response = await fetch(endpoint + "?orderBy=" + encodeURIComponent(JSON.stringify("id")) + "&equalTo=" + encodeURIComponent(JSON.stringify(id)), {cache:"no-store"});
    // Existing Firebase configuration may not index certificate IDs.
    if (response.status === 400) response = await fetch(endpoint, {cache:"no-store"});
    if (!response.ok) throw new Error("Server");
    const data = await response.json();
    const cert = Object.values(data || {}).find(c => c && c.id === id);
    if (!cert) { status.textContent = "Sertifikat serverda topilmadi."; return; }
    status.textContent = "Sertifikat IlmNuri bazasida mavjud.";
    const details = document.createElement("dl");
    for (const [label,value] of [["Sertifikat turi",cert.title],["Daraja",cert.tier],["Berilgan sana",cert.date],["Seriya raqami",cert.id]]) {
      const dt=document.createElement("dt"),dd=document.createElement("dd");
      dt.textContent=label;dd.textContent=value || "—";details.append(dt,dd);
    }
    status.after(details);
  } catch (err) { status.textContent = "Server orqali tekshirib bo‘lmadi. Keyinroq qayta urinib ko‘ring."; }
}

function openCertPdfModal(certId) {
  const cert = DB.certificates.find(c => c.id === certId);
  if (!cert) return;
  const kind = cert.title || "Faxriy sertifikat";
  const heading = /diplom/i.test(kind) ? "DIPLOM" : /tashakkur/i.test(kind) ? "TASHAKKURNOMA" : /yorliq/i.test(kind) ? "FAXRIY YORLIQ" : "SERTIFIKAT";
  openModal(`
    <div class="ilm-cert-scroll">
      <article id="certPrintArea" class="ilm-cert-paper" aria-label="IlmNuri sertifikati">
        <div class="ilm-cert-border">
          <header class="ilm-cert-head">
            <img src="./assets/icon-192.png" alt="" width="52" height="52">
            <div class="ilm-cert-brand">IlmNuri</div>
            <div class="ilm-cert-sub">TA’LIM PLATFORMASI</div>
          </header>
          <h1>${heading}</h1>
          <div class="ilm-cert-tier">${safeText(cert.tier || "Akademik yutuq")}</div>
          <p class="ilm-cert-intro">USHBU HUJJAT BILAN TAQDIRLANADI</p>
          <div class="ilm-cert-name">${safeText(cert.studentName)}</div>
          <div class="ilm-cert-grade">${safeText(cert.grade || "")}</div>
          <p class="ilm-cert-description">IlmNuri platformasida erishgan yutuqlari va ta’limdagi faolligi uchun <strong>«${safeText(kind)}»</strong> bilan taqdirlanadi.</p>
          <footer class="ilm-cert-footer">
            <div class="ilm-cert-meta"><span>BERILGAN SANA</span><strong>${safeText(cert.date)}</strong><div class="ilm-cert-sign"><div></div><strong>F.I.Sh.</strong><small>Maktab direktori</small></div></div>
            <div class="ilm-cert-stamp"><div aria-label="Haqiqiy muhr uchun bo‘sh joy"></div><small>Muhr uchun joy</small></div>
            <div class="ilm-cert-meta"><div class="ilm-cert-verify"><a id="certQrLink" href="${safeText(certificateVerifyUrl(cert.id))}" target="_blank" rel="noopener" aria-label="Sertifikatni tekshirish"><span id="certQrCode"></span></a><div><span>SERTIFIKAT RAQAMI</span><strong>${safeText(cert.id)}</strong></div></div><div class="ilm-cert-sign"><div></div><strong>Imzo</strong><small>Mas’ul shaxs</small></div></div>
          </footer>
        </div>
      </article>
    </div>
    <div class="ilm-cert-actions">
      <button class="btn-secondary" onclick="closeModal()">Yopish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="window.print()">PDF saqlash / Chop etish</button>
    </div>
  `);
  const target=document.getElementById("certQrCode");
  if (target && typeof QRCode === "function") {
    new QRCode(target,{text:certificateVerifyUrl(cert.id),width:108,height:108,colorDark:"#14283f",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.M});
  } else if (target) { target.textContent="QR yuklanmadi"; }
}

/* ================= 9. O'QITUVCHI UCHUN O'QUVCHILAR SERTIFIKATLARI ================= */
function renderStudentCertsForTeacher(box) {
  box.innerHTML = `
    <header class="ilm-page-head"><div><h2 class="page-title">${ICONS.cert} O‘quvchilar sertifikatlari</h2>
    <p class="page-sub">1200 ball to'plab sertifikat olgan o'quvchilar ro'yxati</p></div></header>
    <div class="card">
      ${DB.certificates.length === 0 ? `<p style="color:var(--muted);font-size:13.5px;">Hozircha sertifikat olgan o'quvchilar yo'q.</p>` : DB.certificates.map(c => `
        <div class="ilm-work-row">
          <div>
            <strong>${memberLink(c.studentId,c.studentName)}</strong> (${c.grade}) — <span style="color:var(--primary);font-weight:700;">${c.title}</span>
            <div style="font-size:12px;color:var(--muted);">Sana: ${c.date} • ID: ${c.id}</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <button class="btn-secondary" onclick="openCertPdfModal('${c.id}')">PDF Ko'rish</button>
            ${c.delivered
              ? `<span class="badge badge-green">Topshirilgan</span>`
              : `<button class="btn-primary" style="width:auto;margin:0;padding:8px 12px;" onclick="markCertDelivered('${c.id}')">Topshirildi</button>`
            }
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function markCertDelivered(certId) {
  const c = DB.certificates.find(x => x.id === certId);
  if (c) {
    c.delivered = true;
    saveDB();
    notify("Sertifikat topshirildi deb belgilandi!", "success");
    renderStudentCertsForTeacher(document.getElementById("mainContent"));
  }
}

/* ================= 10. MAKTAB E'LONLARI ================= */
function renderAnnouncements(box) {
  const canManage = currentUser.role === "teacher" || currentUser.role === "homeroom" || currentUser.role === "admin";
  let changed = false;
  DB.announcements.forEach(a => {
    if (!a.views.includes(currentUser.id)) { a.views.push(currentUser.id); changed = true; }
  });
  if (changed) saveDB();

  box.innerHTML = `
    <header class="ilm-page-head">
      <div>
        <h2 class="page-title">${ICONS.news} Maktab e’lonlari</h2>
        <p class="page-sub" style="margin:0;">Rasmiy xabarlar va ko'rishlar statistikasi</p>
      </div>
      <button class="btn-secondary" onclick="configurePhoneAlerts()">${localStorage.getItem("mos_phone_" + currentUser.id) ? "Telefon xabarlarini o‘chirish" : "Telefonda xabar olish"}</button>
      ${canManage ? `<button class="btn-primary" style="width:auto;margin:0;" onclick="openAnnModal()">+ E'lon Qo'shish</button>` : ''}
    </header>

    ${DB.announcements.map(a => `
      <article class="card ilm-notice">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
          <div>
            <h3 style="color:var(--text);font-size:16px;">${safeText(a.title)}</h3>
            <div style="font-size:12px;color:var(--muted);margin-top:2px;">Muallif: ${memberLink(a.authorId,a.author)} • ${a.date}</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="badge">Ko'rildi: ${a.views.length} kishi</span>
            ${canManage ? `
              <button class="btn-secondary" style="padding:6px 10px;font-size:12px;" onclick="openAnnModal('${a.id}')">Tahrirlash</button>
              <button class="btn-accent" style="padding:6px 10px;font-size:12px;" onclick="deleteAnn('${a.id}')">O'chirish</button>
            ` : ''}
          </div>
        </div>
        <p class="ilm-body-copy">${safeText(a.body)}</p>
      </article>
    `).join("") || '<p class="card">Hozircha e’lon yo‘q.</p>'}
  `;
}

function openAnnModal(editId = null) {
  const item = editId ? DB.announcements.find(a => a.id === editId) : null;
  openModal(`
    <h3 style="margin-bottom:12px;color:var(--text);">${item ? "E'lonni Tahrirlash" : "Yangi E'lon"}</h3>
    <div class="form-group"><label>Sarlavha</label><input id="annTitle" value="${item ? item.title : ''}" /></div>
    <div class="form-group"><label>Matn</label><textarea id="annBody" rows="4">${item ? item.body : ''}</textarea></div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="saveAnn('${editId || ''}')">Saqlash</button>
    </div>
  `);
}

function saveAnn(editId) {
  const title = document.getElementById("annTitle").value.trim();
  const body = document.getElementById("annBody").value.trim();
  if (!title || !body) return;
  if (editId) {
    const item = DB.announcements.find(a => a.id === editId);
    item.title = title; item.body = body;
  } else {
    DB.announcements.unshift({
      id: "ann_" + Date.now(), title, body,
      authorId: currentUser.id, author: currentUser.name, date: new Date().toISOString().slice(0,10),
      views: [currentUser.id]
    });
  }
  saveDB();
  closeModal();
  notify("E'lon saqlandi!", "success");
  renderAnnouncements(document.getElementById("mainContent"));
}

function deleteAnn(id) {
  DB.announcements = DB.announcements.filter(a => a.id !== id);
  saveDB();
  notify("E'lon o'chirildi");
  renderAnnouncements(document.getElementById("mainContent"));
}

/* ================= 11. SUPER ADMIN PANELI ================= */
function filterAdminUsers(input) {
  adminSearch = input.value;adminPage=1;
  const cursor = input.selectionStart;
  const box = document.getElementById("mainContent");
  renderAdmin(box);
  const field = box.querySelector("[oninput='filterAdminUsers(this)']");
  if (field) {
    field.focus({preventScroll:true});
    field.setSelectionRange(cursor,cursor);
  }
}

function renderAdmin(box) {
  if(currentUser?.role!=="admin")return;
  box.dataset.roster = rosterVersion();
  box.dataset.liveVersion=viewDataVersion("admin");
  const studentsCount = DB.users.filter(u => u.role === "student").length;
  const teachersCount = DB.users.filter(u => u.role === "teacher" || u.role === "homeroom").length;
  const bannedCount = DB.users.filter(u => u.banned).length;

  const filteredUsers = DB.users.filter(u => {
    const matchesSearch = [u.name,u.login,u.grade].some(v=>String(v||"").toLowerCase().includes(adminSearch.toLowerCase()));
    const matchesRole = adminRoleFilter === "all" || u.role === adminRoleFilter;
    return matchesSearch && matchesRole && (adminStatusFilter==="all"||(adminStatusFilter==="banned")===Boolean(u.banned));
  }).sort((a,b)=>adminSort==="points"?(b.points||0)-(a.points||0):String(a.name).localeCompare(String(b.name),"uz"));
  const totalPages=Math.max(1,Math.ceil(filteredUsers.length/25));adminPage=Math.min(adminPage,totalPages);
  const pageUsers=filteredUsers.slice((adminPage-1)*25,adminPage*25);
  box.innerHTML = `
    <header class="ilm-page-head">
      <div>
        <h2 class="page-title">${ICONS.admin} Boshqaruv paneli</h2>
        <p class="page-sub" style="margin:0;">Barcha foydalanuvchilar, ballar va tizim boshqaruvi</p><span id="adminLiveStatus" class="ilm-admin-live" role="status"></span>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn-secondary" onclick="manualCloudPull()">Yangilash</button>
        <button class="btn-gold" onclick="openAdminCreateUserModal()">+ Yangi Foydalanuvchi</button>
        <button class="btn-primary" style="width:auto;margin:0;" onclick="openAdminBroadcastModal()">Ommaviy E'lon</button>
      </div>
    </header>

    <div class="grid-3">
      <div class="card">
        <div class="stat-label">Jami Foydalanuvchilar</div>
        <div class="stat-val">${DB.users.length} nafar</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px;">${studentsCount} o'quvchi • ${teachersCount} ustoz • ${bannedCount} bloklangan</div>
      </div>
      <div class="card">
        <div class="stat-label">Tizim Faolligi</div>
        <div class="stat-val">${DB.rooms.length} kanal / ${DB.tasks.length} vazifa</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px;">Testlar bazasi: ${getAllTests().length} ta</div>
      </div>
      <div class="card">
        <div class="stat-label">Tezkor Amallar</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
          <button class="btn-secondary" style="font-size:12px;padding:7px 10px;" onclick="confirmResetWeekly()">Haftalikni 0 qilish</button>
          <button class="btn-secondary" style="font-size:12px;padding:7px 10px;" onclick="exportDatabaseBackup()">Zaxira (JSON)</button>
        </div>
      </div>
    </div>

    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
      <button class="${adminTab === 'users' ? 'btn-primary' : 'btn-secondary'}" style="width:auto;margin:0;" onclick="adminTab='users';renderAdmin(document.getElementById('mainContent'))">Foydalanuvchilar (${DB.users.length})</button>
      <button class="${adminTab === 'rooms' ? 'btn-primary' : 'btn-secondary'}" style="width:auto;margin:0;" onclick="adminTab='rooms';renderAdmin(document.getElementById('mainContent'))">Guruh va Kanallar (${DB.rooms.length})</button>
      <button class="${adminTab === 'certs' ? 'btn-primary' : 'btn-secondary'}" style="width:auto;margin:0;" onclick="adminTab='certs';renderAdmin(document.getElementById('mainContent'))">Sertifikatlar (${DB.certificates.length})</button>
      <button class="${adminTab === 'tasks' ? 'btn-primary' : 'btn-secondary'}" style="width:auto;margin:0;" onclick="adminTab='tasks';renderAdmin(document.getElementById('mainContent'))">Vazifalar (${DB.tasks.length})</button>
    </div>

    ${adminTab === 'users' ? `
      <div class="card" style="margin-bottom:14px;display:flex;gap:10px;flex-wrap:wrap;">
        <input type="text" placeholder="Ism yoki login bo'yicha qidirish..." aria-label="Foydalanuvchini qidirish" value="${safeText(adminSearch)}" oninput="filterAdminUsers(this)" style="flex:2;min-width:200px;" />
        <select onchange="adminRoleFilter=this.value;adminPage=1;renderAdmin(document.getElementById('mainContent'))" style="flex:1;min-width:150px;">
          <option value="all" ${adminRoleFilter === 'all' ? 'selected' : ''}>Barcha rollar</option><option value="admin" ${adminRoleFilter==="admin"?"selected":""}>Administratorlar</option>
          <option value="student" ${adminRoleFilter === 'student' ? 'selected' : ''}>O'quvchilar</option>
          <option value="teacher" ${adminRoleFilter === 'teacher' ? 'selected' : ''}>Fan o'qituvchilari</option>
          <option value="homeroom" ${adminRoleFilter === 'homeroom' ? 'selected' : ''}>Sinf rahbarlari</option>
        </select>
      </div>

      <div class="ilm-admin-filters"><select aria-label="Hisob holati" onchange="adminStatusFilter=this.value;adminPage=1;renderAdmin(document.getElementById('mainContent'))">${[["all","Barcha holatlar"],["active","Faol"],["banned","Bloklangan"]].map(([k,v])=>`<option value="${k}" ${adminStatusFilter===k?"selected":""}>${v}</option>`).join("")}</select><select aria-label="Saralash" onchange="adminSort=this.value;adminPage=1;renderAdmin(document.getElementById('mainContent'))">${[["name","Ism bo‘yicha"],["points","Ball bo‘yicha"]].map(([k,v])=>`<option value="${k}" ${adminSort===k?"selected":""}>${v}</option>`).join("")}</select><span>${filteredUsers.length} natija</span><button class="btn-secondary" onclick="exportAdminUsers()">CSV hisobot</button></div>
      <div class="card" style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:13px;text-align:left;min-width:760px;">
          <thead>
            <tr style="border-bottom:1.5px solid var(--border);color:var(--muted);font-size:12px;">
              <th style="padding:10px;">Foydalanuvchi</th>
              <th style="padding:10px;">Rol / Sinf</th>
              <th style="padding:10px;">Login</th>
              <th style="padding:10px;">Balans / Jami</th>
              <th style="padding:10px;">Holat</th>
              <th style="padding:10px;">Boshqaruv</th>
            </tr>
          </thead>
          <tbody>
            ${pageUsers.map(u => `
              <tr style="border-bottom:1px solid var(--border-soft);${u.banned ? 'background:#FFF1F2;' : ''}">
                <td style="padding:10px;display:flex;align-items:center;gap:8px;">
                  ${renderAvatarHTML(u, 32, 12)}
                  <div>
                    <strong>${memberLink(u.id, u.name)}</strong>
                    ${u.activeTitle ? `<div style="font-size:10px;color:var(--gold);font-weight:700;">${u.activeTitle}</div>` : ''}
                  </div>
                </td>
                <td style="padding:10px;">${u.role} ${u.grade || u.subject || ''}</td>
                <td style="padding:10px;"><code>${safeText(u.login)}</code></td>
                <td style="padding:10px;"><strong>${u.points}</strong> / ${getTotalEarnedPoints(u)}</td>
                <td style="padding:10px;">
                  ${u.banned ? `<span class="badge badge-red">Bloklangan</span>` : `<span class="badge badge-green">Faol</span>`}
                </td>
                <td style="padding:10px;display:flex;gap:5px;flex-wrap:wrap;">
                  <button class="btn-secondary" style="padding:6px 9px;" onclick="openAdminEditUserModal('${u.id}')">Tahrirlash</button>
                  ${u.role === 'student' ? `
                    <button class="btn-secondary" style="padding:6px 9px;" onclick="openAdminPointsModal('${u.id}')">Ball</button>
                    <button class="btn-gold" style="padding:6px 9px;" onclick="openAdminGrantCertModal('${u.id}')">+Sertifikat</button>
                  ` : ''}
                  ${u.id !== 'u_admin' ? `
                    <button class="btn-secondary" style="padding:6px 9px;" onclick="toggleUserBan('${u.id}')">${u.banned ? 'Ochish' : 'Bloklash'}</button>
                    <button class="btn-accent" style="padding:6px 9px;" data-user-id="${safeText(u.id)}" onclick="confirmDeleteUser(this.dataset.userId)">O'chirish</button>
                  ` : ''}
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    ` : ''}

    ${adminTab==="users"?`<div class="ilm-admin-paging"><button class="btn-secondary" ${adminPage===1?"disabled":""} onclick="adminPage--;renderAdmin(document.getElementById('mainContent'))">Oldingi</button><span>${adminPage} / ${totalPages} sahifa</span><button class="btn-secondary" ${adminPage===totalPages?"disabled":""} onclick="adminPage++;renderAdmin(document.getElementById('mainContent'))">Keyingi</button></div>`:""}
    ${adminTab === 'rooms' ? `
      <div class="card">
        <h3 style="color:var(--text);font-size:16px;margin-bottom:12px;">Barcha Guruh va Kanallar</h3>
        ${DB.rooms.map(r => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border-soft);flex-wrap:wrap;gap:8px;">
            <div>
              <strong>${r.name}</strong> <span class="badge">${r.type}</span>
              <div style="font-size:12px;color:var(--muted);">Yaratuvchi: ${memberLink(r.creatorId,r.creator)} • A'zolar: ${r.id === 'r_general' ? DB.users.length : r.members.length} nafar</div>
            </div>
            ${r.id !== 'r_general' ? `<button class="btn-accent" onclick="adminDeleteRoom('${r.id}')">O'chirish</button>` : `<span class="badge badge-green">Asosiy kanal</span>`}
          </div>
        `).join("")}
      </div>
    ` : ''}

    ${adminTab === 'certs' ? `
      <div class="card">
        <h3 style="color:var(--text);font-size:16px;margin-bottom:12px;">Barcha Sertifikatlar</h3>
        ${DB.certificates.length === 0 ? `<p style="color:var(--muted);font-size:13.5px;">Hozircha sertifikatlar yo'q.</p>` : DB.certificates.map(c => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border-soft);flex-wrap:wrap;gap:8px;">
            <div>
              <strong>${memberLink(c.studentId,c.studentName)}</strong> (${c.grade}) — <strong>${c.title}</strong>
              <div style="font-size:12px;color:var(--muted);">ID: ${c.id} • Sana: ${c.date}</div>
            </div>
            <div style="display:flex;gap:6px;">
              <button class="btn-secondary" onclick="openCertPdfModal('${c.id}')">Ko'rish</button>
              <button class="btn-accent" onclick="adminDeleteCert('${c.id}')">Bekor qilish</button>
            </div>
          </div>
        `).join("")}
      </div>
    ` : ''}

    ${adminTab === 'tasks' ? `
      <div class="card">
        <h3 style="color:var(--text);font-size:16px;margin-bottom:12px;">Barcha Berilgan Vazifalar</h3>
        ${DB.tasks.length === 0 ? `<p style="color:var(--muted);font-size:13.5px;">Hozircha vazifalar yo'q.</p>` : DB.tasks.map(t => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border-soft);flex-wrap:wrap;gap:8px;">
            <div>
              <strong>${t.title}</strong> <span class="badge">${t.subject}</span>
              <div style="font-size:12px;color:var(--muted);">Ustoz: ${memberLink(t.teacherId,t.teacherName)} • Topshirdi: ${t.submissions.length} o'quvchi</div>
            </div>
            <button class="btn-accent" onclick="adminDeleteTask('${t.id}')">O'chirish</button>
          </div>
        `).join("")}
      </div>
    ` : ''}
  `;
  updateAdminSyncStatus();
}

function exportAdminUsers(){
 if(currentUser?.role!=="admin")return;
 const csv=v=>'"'+String(v??"").replace(/^[=+@-]/,"'function openAdminCreateUserModal() {").replace(/"/g,'""')+'"';
 const rows=[["Ism","Login","Rol","Sinf","Ball","Holat"],...DB.users.map(u=>[u.name,u.login,u.role,u.grade,u.points,u.banned?"Bloklangan":"Faol"])];
 const url=URL.createObjectURL(new Blob(["\uFEFF"+rows.map(row=>row.map(csv).join(";")).join("\r\n")],{type:"text/csv;charset=utf-8"}));const link=document.createElement("a");link.href=url;link.download="IlmNuri-foydalanuvchilar.csv";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function openAdminCreateUserModal() {
  openModal(`
    <h3 style="color:var(--text);margin-bottom:12px;">Yangi Foydalanuvchi Qo'shish</h3>
    <div class="form-group"><label>Ism va Familiya</label><input id="admNewName" placeholder="To'liq ism" /></div>
    <div class="form-group"><label>Maqomi</label>
      <select id="admNewRole">
        <option value="student">O'quvchi</option>
        <option value="teacher">Fan O'qituvchisi</option>
        <option value="homeroom">Sinf Rahbari</option>
      </select>
    </div>
    <div class="form-group"><label>Sinf (O'quvchi / Sinf rahbari uchun)</label>
      <select id="admNewGrade">${CLASSES.map(c => `<option value="${c}">${c}</option>`).join("")}</select>
    </div>
    <div class="form-group"><label>Fan (O'qituvchi uchun)</label>
      <select id="admNewSubj">${SUBJECTS.map(s => `<option value="${s}">${s}</option>`).join("")}</select>
    </div>
    <div class="form-group"><label>Login</label><input id="admNewLogin" placeholder="Login" /></div>
    <div class="form-group"><label>Parol</label><input id="admNewPass" placeholder="Parol" /></div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="adminCreateUser()">Yaratish</button>
    </div>
  `);
}

function adminCreateUser() {
  const name = document.getElementById("admNewName").value.trim();
  const role = document.getElementById("admNewRole").value;
  const grade = document.getElementById("admNewGrade").value;
  const subject = document.getElementById("admNewSubj").value;
  const login = document.getElementById("admNewLogin").value.trim();
  const pass = document.getElementById("admNewPass").value.trim();
  if (!name || !login || !pass) return;
  if (DB.users.some(u => u.login.toLowerCase() === login.toLowerCase())) {
    notify("Bu login tizimda mavjud!", "error");
    return;
  }
  const newU = {
    id: "u_" + Date.now() + "_" + Math.floor(Math.random() * 1000), name, login, pass, role,
    grade: role !== "teacher" ? grade : "",
    subject: role === "teacher" ? subject : "",
    points: 0, spentPoints: 0, weeklyPoints: 0, streak: 1, lastLoginDate: "",
    avatarImg: "", owned: [], activeFrame: "", activeTitle: "", solvedTests: [], claimedMissions: [], banned: false
  };
  pendingUserIds.add(newU.id);
  DB.users.push(newU);
  if (!DB.rooms[0].members.includes(newU.id)) DB.rooms[0].members.push(newU.id);
  saveDB();
  closeModal();
  notify(`${name} muvaffaqiyatli qo'shildi!`, "success");
  renderAdmin(document.getElementById("mainContent"));
}

function openAdminEditUserModal(uid) {
  const u = DB.users.find(x => x.id === uid);
  if (!u) return;
  openModal(`
    <h3 style="color:var(--text);margin-bottom:12px;">Foydalanuvchini Tahrirlash</h3>
    <div class="form-group"><label>Ism Familiya</label><input id="admEdName" value="${safeText(u.name)}" /></div>
    <div class="form-group"><label>Login</label><input id="admEdLogin" value="${safeText(u.login)}" /></div>
    <div class="form-group"><label>Parol</label><input id="admEdPass" type="password" autocomplete="new-password" placeholder="Yangi parol (ixtiyoriy)" /></div>
    ${u.role !== 'admin' ? `
      <div class="form-group"><label>Sinf</label>
        <select id="admEdGrade">${CLASSES.map(c => `<option value="${c}" ${c === u.grade ? 'selected' : ''}>${c}</option>`).join("")}</select>
      </div>
      <div class="form-group"><label>Fan</label>
        <select id="admEdSubj">${SUBJECTS.map(s => `<option value="${s}" ${s === u.subject ? 'selected' : ''}>${s}</option>`).join("")}</select>
      </div>
    ` : ''}
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="adminSaveUserEdit('${u.id}')">Saqlash</button>
    </div>
  `);
}

function adminSaveUserEdit(uid) {
  const u = DB.users.find(x => x.id === uid);
  if (!u) return;
  u.name = document.getElementById("admEdName").value.trim() || u.name;
  u.login = document.getElementById("admEdLogin").value.trim() || u.login;
  u.pass = document.getElementById("admEdPass").value.trim() || u.pass;
  if (u.role !== 'admin') {
    if (u.role !== 'teacher') u.grade = document.getElementById("admEdGrade").value;
    if (u.role === 'teacher') u.subject = document.getElementById("admEdSubj").value;
  }
  saveDB();
  closeModal();
  notify("Foydalanuvchi ma'lumotlari yangilandi!", "success");
  renderAdmin(document.getElementById("mainContent"));
}

function openAdminPointsModal(uid) {
  const u = DB.users.find(x => x.id === uid);
  if (!u) return;
  openModal(`
    <h3 style="color:var(--text);margin-bottom:8px;">Ballarni Boshqarish: ${u.name}</h3>
    <p style="font-size:13px;color:var(--muted);margin-bottom:12px;">Hozirgi balans: <strong>${u.points} ball</strong></p>
    <div class="form-group"><label>Qo'shish (+) yoki ayirish (-) miqdori</label><input type="number" id="admPtsDelta" value="200" /></div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="applyAdminPoints('${u.id}')">Qo'llash</button>
    </div>
  `);
}

function applyAdminPoints(uid) {
  const delta = parseInt(document.getElementById("admPtsDelta").value, 10) || 0;
  const u = DB.users.find(x => x.id === uid);
  if (u) {
    u.points = Math.max(0, u.points + delta);
    u.weeklyPoints = Math.max(0, (u.weeklyPoints || 0) + delta);
    saveDB();
    closeModal();
    notify(`${u.name}: ${delta >= 0 ? '+' + delta : delta} ball o'zgartirildi`, "success");
    renderAdmin(document.getElementById("mainContent"));
  }
}

function openAdminGrantCertModal(uid) {
  const u = DB.users.find(x => x.id === uid);
  const certs = STORE_CATALOG.filter(i => i.type === "certificate");
  openModal(`
    <h3 style="color:var(--text);margin-bottom:8px;">Sertifikat Taqdim Etish</h3>
    <p style="font-size:13px;color:var(--muted);margin-bottom:12px;">O'quvchi: <strong>${memberLink(u.id, u.name)}</strong> (${u.grade})</p>
    <div class="form-group"><label>Sertifikat turini tanlang</label>
      <select id="admCertSelect">
        ${certs.map(c => `<option value="${c.id}">${c.name}</option>`).join("")}
      </select>
    </div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-gold" onclick="adminGrantCert('${u.id}')">Sertifikatni Berish</button>
    </div>
  `);
}

function adminGrantCert(uid) {
  const u = DB.users.find(x => x.id === uid);
  const certId = document.getElementById("admCertSelect").value;
  const item = STORE_CATALOG.find(i => i.id === certId);
  if (!u || !item) return;

  if (!u.owned) u.owned = [];
  if (!u.owned.includes(item.id)) u.owned.push(item.id);

  const certRecord = {
    id: "IN-" + (crypto.randomUUID ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2,"0")).join("")),
    studentId: u.id,
    studentName: u.name,
    grade: u.grade,
    title: item.name,
    tier: item.tier,
    date: new Date().toISOString().slice(0, 10),
    delivered: true
  };
  DB.certificates.unshift(certRecord);
  saveDB();
  closeModal();
  notify(`${u.name} ga "${item.name}" taqdim etildi!`, "success");
  renderAdmin(document.getElementById("mainContent"));
}

function toggleUserBan(uid) {
  const u = DB.users.find(x => x.id === uid);
  if (!u) return;
  u.banned = !u.banned;
  saveDB();
  notify(u.banned ? `${u.name} bloklandi` : `${u.name} blokdan chiqarildi`, u.banned ? "error" : "success");
  renderAdmin(document.getElementById("mainContent"));
}

function openAdminBroadcastModal() {
  openModal(`
    <h3 style="color:var(--text);margin-bottom:8px;">Barcha Kanallarga Ommaviy Xabar</h3>
    <p style="font-size:12px;color:var(--muted);margin-bottom:12px;">Ushbu xabar tizimdagi barcha guruh va kanallarga bir vaqtda yuboriladi</p>
    <div class="form-group"><label>Xabar matni</label><textarea id="admBroadMsg" rows="3" placeholder="Muhim xabar matnini yozing..."></textarea></div>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="sendAdminBroadcast()">Barchaga Yuborish</button>
    </div>
  `);
}

function sendAdminBroadcast() {
  const txt = document.getElementById("admBroadMsg").value.trim();
  if (!txt) return;
  DB.rooms.forEach(r => {
    if (!DB.messages[r.id]) DB.messages[r.id] = [];
    DB.messages[r.id].push({
      id: "m_" + Date.now() + Math.random(),
      senderId: currentUser.id,
      senderName: "Bosh Administrator (Rasmiy)",
      text: txt,
      time: new Date().toTimeString().slice(0,5),
      reactions: { "Ajoyib": 0, "Foydali": 0 },
      reactedBy: { "Ajoyib": [], "Foydali": [] }
    });
  });
  saveDB();
  closeModal();
  notify("Xabar barcha guruh va kanallarga yuborildi!", "success");
}

function adminDeleteRoom(rid) {
  DB.rooms = DB.rooms.filter(r => r.id !== rid);
  delete DB.messages[rid];
  saveDB();
  notify("Guruh o'chirildi");
  renderAdmin(document.getElementById("mainContent"));
}

function adminDeleteCert(cid) {
  DB.certificates = DB.certificates.filter(c => c.id !== cid);
  saveDB();
  notify("Sertifikat bekor qilindi");
  renderAdmin(document.getElementById("mainContent"));
}

function adminDeleteTask(tid) {
  DB.tasks = DB.tasks.filter(t => t.id !== tid);
  saveDB();
  notify("Vazifa o'chirildi");
  renderAdmin(document.getElementById("mainContent"));
}

function exportDatabaseBackup() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(DB, null, 2));
  const dl = document.createElement("a");
  dl.setAttribute("href", dataStr);
  dl.setAttribute("download", `IlmNuri_Backup_${new Date().toISOString().slice(0,10)}.json`);
  document.body.appendChild(dl);
  dl.click();
  dl.remove();
  notify("Tizim zaxira fayli yuklab olindi!", "success");
}

function confirmResetWeekly() {
  openModal(`
    <h3 style="color:var(--text);margin-bottom:8px;">Haftalik Reytingni Yangilash</h3>
    <p style="font-size:14px;color:var(--muted);margin-bottom:16px;">Barcha o'quvchilarning haftalik ballarini 0 ga tushirmoqchimisiz? Umumiy ballar saqlanib qoladi.</p>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-primary" style="width:auto;margin:0;" onclick="executeResetWeekly()">Tasdiqlash</button>
    </div>
  `);
}

function executeResetWeekly() {
  DB.users.forEach(u => { u.weeklyPoints = 0; });
  pushToCloud(true);
  closeModal();
  notify("Haftalik reyting 0 dan boshlandi!", "success");
  renderAdmin(document.getElementById("mainContent"));
}

function confirmDeleteUser(uid) {
  const user = DB.users.find(u => u.id === uid);
  if (currentUser?.role !== "admin" || !user || uid === currentUser.id || uid === "u_admin") return;
  openModal(`
    <h3 style="color:var(--accent);margin-bottom:8px;">Foydalanuvchini O'chirish</h3>
    <p style="font-size:14px;color:var(--muted);margin-bottom:16px;"><strong>${safeText(user.name)}</strong> hisobini tizimdan butunlay o'chirmoqchimisiz?</p>
    <div style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn-secondary" onclick="closeModal()">Bekor qilish</button>
      <button class="btn-accent" data-user-id="${safeText(uid)}" onclick="executeDeleteUser(this.dataset.userId, this)">O'chirish</button>
    </div>
  `);
}

async function executeDeleteUser(uid, button) {
  const adminId = currentUser?.id;
  if (currentUser?.role !== "admin" || uid === adminId || uid === "u_admin" || button.disabled) return;
  button.disabled = true;
  button.textContent = "O‘chirilmoqda…";
  const saved = await updateCloud(remote => {
    const users = Object.values(remote?.users || {}).filter(Boolean);
    if (currentUser?.id !== adminId || !users.some(u => u.id === adminId && u.role === "admin" && !u.banned && !u.deleted)) return null;
    return {...remote, users:[...users.filter(u => u.id !== uid), deletedUserRecord(uid)]};
  }, acceptCloudSnapshot);
  if (currentUser?.id !== adminId) return;
  if (!saved) {
    button.disabled = false;
    button.textContent = "Qayta urinish";
    notify("O‘chirish serverda tasdiqlanmadi. Ulanishni tekshirib, qayta urining.", "error");
    return;
  }
  if (button.isConnected) closeModal();
  notify("Foydalanuvchi o‘chirildi.", "success");
  if (currentView === "admin") renderAdmin(document.getElementById("mainContent"));
}

/* Modal Helpers */
function openModal(html) {
  document.getElementById("modalCard").innerHTML = html;
  document.getElementById("modalBackdrop").classList.remove("hidden");
}
function closeModal() { document.getElementById("modalBackdrop").classList.add("hidden"); }
function closeModalOnBg(e) { if (e.target.id === "modalBackdrop") closeModal(); }

/* IlmNuri premium theme switch */
(function(){
 const root=document.documentElement;
 function paint(btn){
  const dark=root.dataset.theme==="dark";
  btn.innerHTML='<span class="theme-toggle-icon" aria-hidden="true">'+(dark?'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>':'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z"/></svg>')+'</span><span class="theme-toggle-copy"><strong>'+(dark?'Yorug‘ rejim':'Tungi rejim')+'</strong><small>'+(dark?'Kunduzgi ko‘rinishga o‘tish':'Tungi ko‘rinishga o‘tish')+'</small></span><span class="theme-toggle-track" aria-hidden="true"><i></i></span>';
  btn.setAttribute("aria-label",dark?"Yorug‘ rejimga o‘tish":"Tungi rejimga o‘tish");
  btn.setAttribute("aria-pressed",dark?"true":"false");
  btn.title=dark?"Yorug‘ rejimga o‘tish":"Tungi rejimga o‘tish";
 }
 function mount(){
  const topbar=document.querySelector(".topbar"),right=topbar&&topbar.lastElementChild;
  if(!right||document.getElementById("themeToggleBtn"))return;
  const btn=document.createElement("button");
  btn.type="button";btn.id="themeToggleBtn";btn.className="theme-toggle";
  paint(btn);
  btn.addEventListener("click",function(){
   const next=root.dataset.theme==="dark"?"light":"dark";
   root.dataset.theme=next;
   try{localStorage.setItem("maktabos_theme_v1",next);}catch(e){}
   paint(btn);
   document.getElementById("profileNightMode")?.setAttribute("aria-pressed", String(next === "dark"));
  });
  right.insertBefore(btn,right.firstChild);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();
